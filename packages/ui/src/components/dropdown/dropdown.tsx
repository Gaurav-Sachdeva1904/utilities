import React from 'react';
import { DropdownMenu as RadixDropdown } from 'radix-ui';
import { DropdownContext } from '@components/dropdown/dropdownContext';
import { useInitialHighlightSuppression } from '@hooks/initialHighlight';

export type DropdownProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    onSelect?: (value: string) => void;
    children: React.ReactNode;
};

export function Dropdown({ open, onOpenChange, onSelect, children }: DropdownProps) {
    const { suppressInitialHighlight, handleOpenChange, releaseInitialHighlight } =
        useInitialHighlightSuppression();

    const value = React.useMemo(
        () => ({ onSelect, suppressInitialHighlight, releaseInitialHighlight }),
        [onSelect, releaseInitialHighlight, suppressInitialHighlight],
    );

    return (
        <DropdownContext.Provider value={value}>
            <RadixDropdown.Root
                open={open}
                onOpenChange={nextOpen => {
                    handleOpenChange(nextOpen);
                    onOpenChange?.(nextOpen);
                }}>
                {children}
            </RadixDropdown.Root>
        </DropdownContext.Provider>
    );
}
