import { default as React } from 'react';
export type DropdownProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    onSelect?: (value: string) => void;
    children: React.ReactNode;
};
export declare function Dropdown({ open, onOpenChange, onSelect, children }: DropdownProps): React.JSX.Element;
