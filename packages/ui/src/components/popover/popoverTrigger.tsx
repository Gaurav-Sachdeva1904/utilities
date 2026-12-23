import React from 'react';
import { Popover as RadixPopover } from 'radix-ui';

export type PopoverTriggerProps = {
    children: React.ReactElement;
};

export function PopoverTrigger({ children }: PopoverTriggerProps) {
    return (
        <RadixPopover.Trigger asChild className="popover-trigger">
            {children}
        </RadixPopover.Trigger>
    );
}
