import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import ContextMenu from '@components/context-menu';

const meta: Meta<typeof ContextMenu> = {
    title: 'Components/ContextMenu',
    component: ContextMenu,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ContextMenu>;

export const Default: Story = {
    args: {
        children: <div style={{ padding: 48, border: '1px dashed gray' }}>Right click here</div>,
        items: [
            { type: 'label', label: 'Transaction' },
            { value: 'edit', label: 'Edit', icon: 'edit' },
            { value: 'export', label: 'Export', disabled: true },
            { type: 'separator' },
            { value: 'delete', label: 'Delete', icon: 'trash', destructive: true },
        ],
    },
};
