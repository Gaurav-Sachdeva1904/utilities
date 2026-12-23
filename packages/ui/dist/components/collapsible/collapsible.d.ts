import { default as React } from 'react';
export type CollapsibleProps = {
    title: React.ReactNode;
    children: React.ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    disabled?: boolean;
    className?: string;
    onOpenChange?: (open: boolean) => void;
};
declare function Collapsible({ title, children, open, defaultOpen, disabled, className, onOpenChange, }: CollapsibleProps): React.JSX.Element;
export default Collapsible;
