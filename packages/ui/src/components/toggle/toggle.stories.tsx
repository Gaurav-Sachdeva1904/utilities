import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Toggle from '@components/toggle';

const meta: Meta<typeof Toggle> = {
    title: 'Components/Toggle',
    component: Toggle,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
    args: { label: 'Pin', icon: 'tag' },
};
