// Server-rendered checks: markup and accessibility attributes, not clicks or effects.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Button from '../packages/ui/src/components/button/button';
import IconBadge from '../packages/ui/src/components/icon-badge/iconBadge';
import { RowList, RowListItem } from '../packages/ui/src/components/row-list/rowList';
import SideNav from '../packages/ui/src/components/side-nav/sideNav';
import StatCard from '../packages/ui/src/components/stat-card/statCard';
import Pagination from '../packages/ui/src/components/pagination/pagination';
import Progress from '../packages/ui/src/components/progress/progress';
import Table from '../packages/ui/src/components/table/table';
import TextField from '../packages/ui/src/components/textfield/textfield';
import { safeCloneWithProps } from '../packages/ui/src/components/util/checks';
import { getSmallerSize } from '../packages/ui/src/components/util/size';
import { getColorFromUITheme } from '../packages/ui/src/utils/color';

const html = renderToStaticMarkup;

describe('helpers', () => {
    it('steps down one size and stops at the smallest', () => {
        assert.equal(getSmallerSize('M'), 'S');
        assert.equal(getSmallerSize('XS'), 'XS');
    });

    it('returns an unknown colour unchanged', () => {
        assert.equal(getColorFromUITheme('#123456', 'light'), '#123456');
        assert.equal(getColorFromUITheme('', 'dark'), '');
    });

    it('refuses to clone something that is not an element', () => {
        for (const value of ['text', null, 3]) {
            assert.throws(() => safeCloneWithProps(value, {}), /valid ReactElement/);
        }
    });
});

describe('Button', () => {
    it('is busy and disabled while loading', () => {
        const markup = html(<Button loading label="Save" />);
        assert.match(markup, /disabled=""/);
        assert.match(markup, /aria-busy="true"/);
        assert.doesNotMatch(markup, />Save</);
    });

    it('hides its children when it is icon only', () => {
        assert.doesNotMatch(
            html(
                <Button icon="chevronLeft" iconOnly>
                    Back
                </Button>,
            ),
            />Back</,
        );
    });
});

describe('Pagination', () => {
    const page = (currentPage: number, totalPages: number) =>
        html(
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={() => {}}
            />,
        );

    it('offers only the directions that exist', () => {
        assert.doesNotMatch(page(1, 3), /Previous page/);
        assert.match(page(1, 3), /Next page/);
        assert.match(page(3, 3), /Previous page/);
        assert.doesNotMatch(page(3, 3), /Next page/);
        assert.doesNotMatch(page(1, 1), /<button/);
    });
});

describe('Progress', () => {
    const shown = (value?: number, max?: number) =>
        html(<Progress value={value} max={max} showValue />);

    it('clamps the value to its range', () => {
        assert.match(shown(-5), />0%</);
        assert.match(shown(150), />100%</);
        assert.match(shown(1, 3), />33%</);
    });

    it('shows no percentage while indeterminate', () => {
        assert.doesNotMatch(shown(), /%/);
    });

    it('shows 0% when there is nothing to count towards', () => {
        for (const [value, max] of [
            [0, 0],
            [5, 0],
            [5, -10],
        ]) {
            assert.match(shown(value, max), />0%</, `value ${value}, max ${max}`);
        }
        assert.doesNotMatch(shown(undefined, 0), /%/);
    });
});

describe('TextField', () => {
    it('ties the label and error to the input', () => {
        const markup = html(
            <TextField id="mail" label="Email" errorMessage="Bad address" isRequired />,
        );
        assert.match(markup, /for="mail"/);
        assert.match(markup, /aria-invalid="true"/);
        assert.match(markup, /aria-describedby="mail-error"/);
        assert.match(markup, /id="mail-error" role="alert">Bad address</);
    });

    it('is not marked invalid before it is touched', () => {
        const markup = html(<TextField isRequired />);
        assert.doesNotMatch(markup, /aria-invalid|role="alert"/);
    });
});

describe('Table', () => {
    const columns = [{ header: 'Name', key: 'name' as const }];
    const data = [{ name: 'Food' }, { name: '<b>Rent</b>', disabled: true }];

    it('escapes cell text and marks disabled rows', () => {
        const markup = html(<Table data={data} columns={columns} allowSelection />);
        assert.match(markup, /&lt;b&gt;Rent/);
        assert.match(markup, /aria-disabled="true"/);
        assert.equal(markup.match(/tabindex="0"/g)?.length, 1);
    });

    it('is not focusable when rows cannot be selected', () => {
        assert.doesNotMatch(
            html(<Table data={data} columns={columns} />),
            /tabindex|aria-selected/,
        );
    });

    it('renders headers with no rows', () => {
        assert.match(html(<Table data={[]} columns={columns} />), /Name.*<tbody><\/tbody>/);
    });
});

describe('SideNav', () => {
    const markup = html(
        <SideNav
            title="Menu"
            activeKey="b"
            items={[
                { key: 'a', label: 'First', icon: 'home', href: '#/a' },
                { key: 'b', label: 'Second', icon: 'tag' },
            ]}
        />,
    );

    it('links items that have an address and makes buttons of the rest', () => {
        assert.match(markup, /<a href="#\/a"/);
        assert.match(markup, /<button type="button"/);
    });

    it('marks only the current page', () => {
        assert.equal(markup.match(/aria-current="page"/g)?.length, 1);
        assert.match(markup, /aria-current="page" aria-label="Second"/);
    });
});

describe('RowList', () => {
    it('shows a description only when given and marks a struck row', () => {
        const markup = html(
            <RowList>
                <RowListItem title="Kept" description="Today" />
                <RowListItem title="Voided" struck />
            </RowList>,
        );
        assert.equal(markup.match(/<li/g)?.length, 2);
        assert.equal(markup.match(/<span>/g)?.length, 1);
        assert.equal(markup.match(/ui-row-struck/g)?.length, 1);
    });
});

describe('StatCard and IconBadge', () => {
    it('carries the tone as a class', () => {
        assert.match(html(<StatCard label="In" value="1" tone="success" />), /--success/);
        assert.match(html(<IconBadge icon="plus" tone="danger" />), /ui-icon-badge--danger/);
    });
});
