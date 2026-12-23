import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import asyncHandler from '../packages/server/src/async';
import {
    AuthError,
    BaseError,
    ResourceError,
    ValidationError,
    errorFactory,
    mapPostgresError,
} from '../packages/server/src/error';

describe('error classes', () => {
    it('carry their status and code', () => {
        const cases = [
            [new BaseError('x'), 500, 'INTERNAL_ERROR', 'BaseError'],
            [new AuthError(), 401, 'UNAUTHORIZED', 'AuthError'],
            [new ValidationError('x'), 400, 'VALIDATION_ERROR', 'ValidationError'],
            [new ResourceError('x'), 404, 'RESOURCE_NOT_FOUND', 'ResourceError'],
        ] as const;
        for (const [error, status, code, name] of cases) {
            assert.deepEqual([error.status, error.code, error.name], [status, code, name]);
            assert.ok(error instanceof BaseError && error instanceof Error);
        }
    });
});

describe('PostgreSQL error mapping', () => {
    it('handles values that are not database errors', () => {
        for (const value of [undefined, null, 'boom', 42, {}, { code: '' }]) {
            const error = mapPostgresError(value);
            assert.deepEqual([error.status, error.message], [500, 'Unknown database error']);
        }
    });

    it('names a duplicate value when the detail has one', () => {
        const error = mapPostgresError({
            code: '23505',
            detail: 'Key (name)=(Food) already exists.',
        });
        assert.deepEqual([error.status, error.message], [409, '"Food" already exists.']);
    });

    it('falls back when the duplicate detail is missing', () => {
        const error = mapPostgresError({ code: '23505' });
        assert.deepEqual([error.status, error.detail], [409, 'DUPLICATE_KEY']);
    });

    it('maps constraint violations and hides other codes', () => {
        assert.equal(mapPostgresError({ code: '23503' }).status, 400);
        assert.equal(mapPostgresError({ code: '23502' }).status, 400);
        const other = mapPostgresError({ code: '42P01', detail: 'relation "users" is missing' });
        assert.deepEqual(
            [other.status, other.message, other.detail],
            [500, 'Database error', 'PG_42P01'],
        );
    });
});

describe('errorFactory', () => {
    it('keeps known errors and wraps the rest', () => {
        const known = new ValidationError('bad');
        assert.equal(errorFactory(known), known);
        assert.equal(errorFactory(new Error('boom')).message, 'boom');
        assert.equal(errorFactory('boom').message, 'Unknown error');
        assert.equal(errorFactory({ code: '23503' }).status, 400);
    });
});

describe('asyncHandler', () => {
    const run = async (handler: () => Promise<unknown>) => {
        const passed: unknown[] = [];
        asyncHandler(handler)({} as never, {} as never, (error?: unknown) => passed.push(error));
        await new Promise(resolve => setImmediate(resolve));
        return passed;
    };

    it('passes a rejection to next', async () => {
        const failure = new Error('boom');
        assert.deepEqual(await run(() => Promise.reject(failure)), [failure]);
    });

    it('leaves next alone on success', async () => {
        assert.deepEqual(await run(async () => 'ok'), []);
    });
});
