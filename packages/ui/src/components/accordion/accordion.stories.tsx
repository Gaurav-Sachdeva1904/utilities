import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Accordion from '@components/accordion';

const meta: Meta<typeof Accordion> = {
    title: 'Components/Accordion',
    component: Accordion,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Single: Story = {
    args: {
        items: [
            { value: 'one', title: 'What is this?', content: 'A shared component library.' },
            { value: 'two', title: 'Is it accessible?', content: 'Keyboard and ARIA support.' },
            { value: 'three', title: 'Disabled section', content: '', disabled: true },
        ],
    },
};

export const Multiple: Story = {
    args: {
        multiple: true,
        defaultValue: ['one', 'two'],
        items: [
            { value: 'one', title: 'What is this?', content: 'A shared component library.' },
            { value: 'two', title: 'Is it accessible?', content: 'Keyboard and ARIA support.' },
            { value: 'three', title: 'Disabled section', content: '', disabled: true },
        ],
    },
};
