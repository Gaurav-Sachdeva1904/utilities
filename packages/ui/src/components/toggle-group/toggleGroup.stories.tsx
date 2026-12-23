import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import ToggleGroup from '@components/toggle-group';

const meta: Meta<typeof ToggleGroup> = {
    title: 'Components/ToggleGroup',
    component: ToggleGroup,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ToggleGroup>;

export const Single: Story = {
    args: {
        ariaLabel: 'Period',
        defaultValue: 'month',
        items: [
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'year', label: 'Year' },
        ],
    },
};

export const Multiple: Story = {
    args: {
        multiple: true,
        ariaLabel: 'Views',
        items: [
            { value: 'home', icon: 'home', ariaLabel: 'Home' },
            { value: 'report', icon: 'report', ariaLabel: 'Report' },
        ],
    },
};
