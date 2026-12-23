import { default as React } from 'react';
import { Align, Side } from '../../interface/index';
export type DropdownContentProps = {
    children: React.ReactNode;
    className?: string;
    side?: Side;
    align?: Align;
    sideOffset?: number;
};
export declare function DropdownContent({ children, className, side, align, sideOffset, }: DropdownContentProps): React.JSX.Element;
