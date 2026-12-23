import React from 'react';
import classNames from 'classnames';
import { DropdownMenu as RadixDropdown } from 'radix-ui';

export type DropdownSeparatorProps = {
    className?: string;
};

export function DropdownSeparator({ className }: DropdownSeparatorProps) {
    return <RadixDropdown.Separator className={classNames('dropdown-separator', className)} />;
}
