import { default as React } from 'react';
export type ScrollAreaProps = {
    children: React.ReactNode;
    height?: number | string;
    maxHeight?: number | string;
    horizontal?: boolean;
    ariaLabel?: string;
    className?: string;
};
declare function ScrollArea({ children, height, maxHeight, horizontal, ariaLabel, className, }: ScrollAreaProps): React.JSX.Element;
export default ScrollArea;
