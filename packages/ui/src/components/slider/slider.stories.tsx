import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Slider from '@components/slider';

const meta: Meta<typeof Slider> = {
    title: 'Components/Slider',
    component: Slider,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
    args: { label: 'Volume', defaultValue: [40], showValue: true },
};

export const Range: Story = {
    args: {
        label: 'Price',
        defaultValue: [20, 80],
        thumbLabels: ['Minimum', 'Maximum'],
        showValue: true,
    },
};
