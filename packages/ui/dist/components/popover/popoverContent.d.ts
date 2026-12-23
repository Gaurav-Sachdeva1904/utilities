import { default as React } from 'react';
import { Align, Side } from '../../interface/index';
export type PopoverContentProps = {
    children: React.ReactNode;
    className?: string;
    side?: Side;
    align?: Align;
    sideOffset?: number;
    alignOffset?: number;
    collisionPadding?: number | Partial<Record<Side, number>>;
    ariaLabel?: string;
    onOpenAutoFocus?: (event: Event) => void;
    onCloseAutoFocus?: (event: Event) => void;
};
export declare function PopoverContent({ children, className, side, align, sideOffset, alignOffset, collisionPadding, ariaLabel, onOpenAutoFocus, onCloseAutoFocus, }: PopoverContentProps): React.JSX.Element;
