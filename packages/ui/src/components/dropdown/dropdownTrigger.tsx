import React from 'react';
import { DropdownMenu as RadixDropdown } from 'radix-ui';

export type DropdownTriggerProps = {
    children: React.ReactElement;
};

export function DropdownTrigger({ children }: DropdownTriggerProps) {
    return (
        <RadixDropdown.Trigger asChild className="dropdown-trigger">
            {children}
        </RadixDropdown.Trigger>
    );
}
