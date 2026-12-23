import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import ScrollArea from '@components/scroll-area';

const meta: Meta<typeof ScrollArea> = {
    title: 'Components/ScrollArea',
    component: ScrollArea,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ScrollArea>;

export const Default: Story = {
    args: {
        maxHeight: 160,
        ariaLabel: 'Rows',
        children: Array.from({ length: 30 }, (_, index) => <div key={index}>Row {index + 1}</div>),
    },
};
