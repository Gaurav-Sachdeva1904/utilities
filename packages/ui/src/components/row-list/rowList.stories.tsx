import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RowList, RowListItem } from '@components/row-list';
import IconBadge from '@components/icon-badge';

const meta: Meta<typeof RowList> = {
    title: 'Components/RowList',
    component: RowList,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof RowList>;

export const Default: Story = {
    render: () => (
        <RowList>
            <RowListItem
                leading={<IconBadge icon="plus" tone="success" />}
                title="Salary"
                description="01 Jul 2026">
                <strong>+ ₹ 85,000</strong>
            </RowListItem>
            <RowListItem title="Cancelled trade" description="02 Jul 2026" struck />
        </RowList>
    ),
};
