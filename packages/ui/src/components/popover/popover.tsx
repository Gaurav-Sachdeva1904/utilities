import React from 'react';
import { Popover as RadixPopover } from 'radix-ui';

export type PopoverProps = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (value: boolean) => void;
    onClose?: (value: string) => void;
    children: React.ReactNode;
};

export function Popover({ children, onClose, open, defaultOpen, onOpenChange }: PopoverProps) {
    return (
        <RadixPopover.Root
            open={open}
            defaultOpen={defaultOpen}
            onOpenChange={nextOpen => {
                onOpenChange?.(nextOpen);
                if (!nextOpen) {
                    onClose?.('');
                }
            }}>
            {children}
        </RadixPopover.Root>
    );
}
