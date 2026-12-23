import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import AlertDialog from '@components/alert-dialog';
import Button from '@components/button';

const meta: Meta<typeof AlertDialog> = {
    title: 'Components/AlertDialog',
    component: AlertDialog,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof AlertDialog>;

export const Destructive: Story = {
    args: {
        title: 'Delete transaction?',
        description: 'This cannot be undone.',
        confirmLabel: 'Delete',
        destructive: true,
        trigger: <Button variant="negative" label="Delete" />,
    },
};
