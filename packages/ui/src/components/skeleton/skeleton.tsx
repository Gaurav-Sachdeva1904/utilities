import React from 'react';
import classNames from 'classnames';

import '@components/skeleton/skeleton.scss';

export type SkeletonProps = {
    width?: number | string;
    height?: number | string;
    className?: string;
};

/** One shimmering placeholder block. Decorative: announce loading with SkeletonGroup. */
export function Skeleton({ width, height, className }: SkeletonProps) {
    return (
        <span
            aria-hidden="true"
            className={classNames('ui-skeleton', className)}
            style={{ width, height }}
        />
    );
}

export type SkeletonGroupProps = {
    /** Ghost cards in a grid, rows of a list or table, or one large block such as a chart. */
    variant?: 'cards' | 'rows' | 'block';
    /** Number of cards or rows. */
    count?: number;
    /** What is loading, read out by screen readers. */
    label?: string;
    className?: string;
};

const DEFAULT_COUNT = { cards: 3, rows: 5, block: 1 };

export function SkeletonGroup({
    variant = 'rows',
    count = DEFAULT_COUNT[variant],
    label = 'Loading',
    className,
}: SkeletonGroupProps) {
    return (
        <div
            role="status"
            aria-label={label}
            className={classNames('ui-skeleton-group', `ui-skeleton-group--${variant}`, className)}>
            {Array.from({ length: count }, (_, index) =>
                variant === 'cards' ? (
                    <div key={index} className="ui-skeleton-card">
                        <Skeleton width="60%" />
                        <Skeleton width="40%" height={24} />
                    </div>
                ) : (
                    <Skeleton key={index} />
                ),
            )}
        </div>
    );
}
