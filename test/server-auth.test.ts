import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import jwt from 'jsonwebtoken';
import {
    getTokenExpiresInSeconds,
    signAccessToken,
    signRefreshToken,
    verifyAccessToken,
    verifyRefreshToken,
} from '../packages/server/src/auth';

const user = { userId: 'u1', username: 'asha' };
const KEYS = ['NODE_ENV', 'JWT_SECRET', 'REFRESH_JWT_SECRET'];
const saved = KEYS.map(key => [key, process.env[key]] as const);

afterEach(() => {
    for (const [key, value] of saved) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
    }
});

describe('tokens', () => {
    it('round-trips each kind of token', () => {
        assert.deepEqual(verifyAccessToken(signAccessToken(user)), user);
        assert.deepEqual(verifyRefreshToken(signRefreshToken(user)), user);
    });

    it('does not accept one kind as the other, even with a shared secret', () => {
        process.env.JWT_SECRET = process.env.REFRESH_JWT_SECRET = 'same';
        assert.throws(() => verifyAccessToken(signRefreshToken(user)), /Invalid token type/);
        assert.throws(() => verifyRefreshToken(signAccessToken(user)), /Invalid token type/);
    });

    it('rejects expired, altered, unsigned and foreign tokens', () => {
        process.env.JWT_SECRET = 'right';
        const claims = { ...user, tokenType: 'access' };
        for (const token of [
            jwt.sign(claims, 'right', { expiresIn: -1 }),
            `${signAccessToken(user)}x`,
            jwt.sign(claims, '', { algorithm: 'none' }),
            jwt.sign(claims, 'wrong'),
            'not-a-token',
            '',
        ]) {
            assert.throws(() => verifyAccessToken(token));
        }
    });

    it('refuses the built-in secrets in production', () => {
        process.env.NODE_ENV = 'production';
        delete process.env.JWT_SECRET;
        delete process.env.REFRESH_JWT_SECRET;
        assert.throws(() => signAccessToken(user), /JWT_SECRET must be configured/);
        assert.throws(() => signRefreshToken(user), /REFRESH_JWT_SECRET must be configured/);
    });

    it('reports a lifetime only when the token has one', () => {
        assert.equal(getTokenExpiresInSeconds(signAccessToken(user)), 3600);
        assert.throws(() => getTokenExpiresInSeconds(jwt.sign(user, 's')), /expiry missing/);
        assert.throws(() => getTokenExpiresInSeconds('garbage'), /expiry missing/);
    });
});
