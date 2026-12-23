import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Collapsible from '@components/collapsible';

const meta: Meta<typeof Collapsible> = {
    title: 'Components/Collapsible',
    component: Collapsible,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Collapsible>;

export const Default: Story = {
    args: { title: 'Advanced options', children: 'Hidden until expanded.' },
};
