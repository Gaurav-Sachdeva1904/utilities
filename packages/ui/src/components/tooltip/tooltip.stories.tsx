import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Tooltip from '@components/tooltip';
import Button from '@components/button';

const meta: Meta<typeof Tooltip> = {
    title: 'Components/Tooltip',
    component: Tooltip,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
    args: {
        content: 'Settings',
        children: <Button icon="settings" iconOnly ariaLabel="Settings" />,
    },
};
