import type { Meta, StoryObj } from '@storybook/react';
import ErrorState from '@components/error-state';

const meta: Meta<typeof ErrorState> = {
    title: 'Components/ErrorState',
    component: ErrorState,
    tags: ['autodocs'],
    args: { message: 'Unable to load transactions.' },
};

export default meta;

type Story = StoryObj<typeof ErrorState>;

export const Default: Story = {};

export const WithRetry: Story = { args: { onRetry: () => {} } };
