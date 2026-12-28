import type { Meta, StoryObj } from '@storybook/react';
import SideNav from '@components/side-nav';

const meta: Meta<typeof SideNav> = {
    title: 'Components/SideNav',
    component: SideNav,
    tags: ['autodocs'],
    args: {
        title: 'Expenses',
        activeKey: 'dashboard',
        items: [
            { key: 'dashboard', label: 'Dashboard', icon: 'home' },
            { key: 'reports', label: 'Reports', icon: 'report' },
        ],
    },
};

export default meta;

type Story = StoryObj<typeof SideNav>;

export const Default: Story = {};

export const Collapsible: Story = { args: { collapsible: true } };
