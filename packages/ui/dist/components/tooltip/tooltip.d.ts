import { default as React } from 'react';
import { Align, Side } from '../../interface/index';
export type TooltipProps = Omit<React.HTMLAttributes<HTMLElement>, 'content' | 'children'> & {
    content: React.ReactNode;
    children: React.ReactElement;
    side?: Side;
    align?: Align;
    delay?: number;
    open?: boolean;
    defaultOpen?: boolean;
    ref?: React.Ref<HTMLButtonElement>;
    onOpenChange?: (open: boolean) => void;
};
declare function Tooltip({ content, children, side, align, delay, open, defaultOpen, className, onOpenChange, ...triggerProps }: TooltipProps): React.JSX.Element;
export default Tooltip;
