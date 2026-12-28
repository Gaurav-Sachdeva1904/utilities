import type { Meta, StoryObj } from '@storybook/react';
import StatCard from '@components/stat-card';

const meta: Meta<typeof StatCard> = {
    title: 'Components/StatCard',
    component: StatCard,
    tags: ['autodocs'],
    args: { label: 'Total Income', value: '₹ 85,000.00' },
};

export default meta;

type Story = StoryObj<typeof StatCard>;

export const Accent: Story = {};

export const Success: Story = { args: { tone: 'success' } };

export const Danger: Story = { args: { tone: 'danger' } };
