import type { Meta, StoryObj } from '@storybook/react';
import { SkeletonGroup } from '@components/skeleton';

const meta: Meta<typeof SkeletonGroup> = {
    title: 'Components/Skeleton',
    component: SkeletonGroup,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof SkeletonGroup>;

export const Rows: Story = { args: { variant: 'rows' } };

export const Cards: Story = { args: { variant: 'cards' } };

export const Block: Story = { args: { variant: 'block' } };
