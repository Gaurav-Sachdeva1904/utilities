import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Progress from '@components/progress';

const meta: Meta<typeof Progress> = {
    title: 'Components/Progress',
    component: Progress,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
    args: { label: 'Uploading', value: 60, showValue: true },
};

export const Indeterminate: Story = {
    args: { label: 'Loading' },
};

export const Variants: Story = {
    render: () => (
        <div style={{ display: 'grid', gap: 12 }}>
            <Progress value={25} variant="info" />
            <Progress value={50} variant="success" />
            <Progress value={75} variant="warning" />
            <Progress value={100} variant="error" />
        </div>
    ),
};
