import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Button from '@components/button';
import ToastProvider, { useToast } from '@components/toast';

const meta: Meta<typeof ToastProvider> = {
    title: 'Components/Toast',
    component: ToastProvider,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ToastProvider>;

function Demo() {
    const { toast } = useToast();

    return (
        <div style={{ display: 'flex', gap: 8 }}>
            {(['info', 'success', 'warning', 'error'] as const).map(variant => (
                <Button
                    key={variant}
                    label={variant}
                    onClick={() =>
                        toast({
                            variant,
                            title: `${variant} toast`,
                            description: 'Closes on its own.',
                        })
                    }
                />
            ))}
        </div>
    );
}

export const Default: Story = {
    render: () => <Demo />,
};
