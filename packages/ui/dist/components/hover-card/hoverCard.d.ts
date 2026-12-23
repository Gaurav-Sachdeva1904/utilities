import { default as React } from 'react';
import { Align, Side } from '../../interface/index';
export type HoverCardProps = {
    content: React.ReactNode;
    children: React.ReactElement;
    side?: Side;
    align?: Align;
    openDelay?: number;
    closeDelay?: number;
    open?: boolean;
    className?: string;
    onOpenChange?: (open: boolean) => void;
};
declare function HoverCard({ content, children, side, align, openDelay, closeDelay, open, className, onOpenChange, }: HoverCardProps): React.JSX.Element;
export default HoverCard;
