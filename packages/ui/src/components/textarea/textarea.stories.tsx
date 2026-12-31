import type { Meta, StoryObj } from '@storybook/react';
import TextArea from './index';

const meta: Meta<typeof TextArea> = {
    title: 'Components/TextArea',
    component: TextArea,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'TextArea takes several lines of text, such as notes.',
            },
        },
    },
    args: {
        label: 'Notes',
        rows: 4,
    },
};

export default meta;

type Story = StoryObj<typeof TextArea>;

export const Default: Story = {};

export const WithError: Story = {
    args: { errorMessage: 'This cannot be empty.' },
};
