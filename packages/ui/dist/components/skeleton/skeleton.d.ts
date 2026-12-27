import { default as React } from 'react';
export type SkeletonProps = {
    width?: number | string;
    height?: number | string;
    className?: string;
};
/** One shimmering placeholder block. Decorative: announce loading with SkeletonGroup. */
export declare function Skeleton({ width, height, className }: SkeletonProps): React.JSX.Element;
export type SkeletonGroupProps = {
    /** Ghost cards in a grid, rows of a list or table, or one large block such as a chart. */
    variant?: 'cards' | 'rows' | 'block';
    /** Number of cards or rows. */
    count?: number;
    /** What is loading, read out by screen readers. */
    label?: string;
    className?: string;
};
export declare function SkeletonGroup({ variant, count, label, className, }: SkeletonGroupProps): React.JSX.Element;
