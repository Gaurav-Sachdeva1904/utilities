import { default as React } from 'react';
import { IconName } from '../icon';
export type ContextMenuEntry = {
    type?: 'item';
    value: string;
    label: React.ReactNode;
    icon?: IconName;
    disabled?: boolean;
    destructive?: boolean;
} | {
    type: 'label';
    label: React.ReactNode;
} | {
    type: 'separator';
};
export type ContextMenuProps = {
    items: ContextMenuEntry[];
    children: React.ReactElement;
    className?: string;
    onSelect?: (value: string) => void;
    onOpenChange?: (open: boolean) => void;
};
declare function ContextMenu({ items, children, className, onSelect, onOpenChange }: ContextMenuProps): React.JSX.Element;
export default ContextMenu;
