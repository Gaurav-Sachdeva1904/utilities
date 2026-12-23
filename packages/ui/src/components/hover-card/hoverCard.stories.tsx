import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import HoverCard from '@components/hover-card';
import Button from '@components/button';

const meta: Meta<typeof HoverCard> = {
    title: 'Components/HoverCard',
    component: HoverCard,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof HoverCard>;

export const Default: Story = {
    args: {
        content: 'Extra detail shown on hover or keyboard focus.',
        children: <Button label="Hover me" />,
    },
};
