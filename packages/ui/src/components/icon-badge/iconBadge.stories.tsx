import type { Meta, StoryObj } from '@storybook/react';
import IconBadge from '@components/icon-badge';

const meta: Meta<typeof IconBadge> = {
    title: 'Components/IconBadge',
    component: IconBadge,
    tags: ['autodocs'],
    args: { icon: 'plus' },
};

export default meta;

type Story = StoryObj<typeof IconBadge>;

export const Accent: Story = {};

export const Success: Story = { args: { tone: 'success' } };

export const Danger: Story = { args: { icon: 'minus', tone: 'danger' } };
