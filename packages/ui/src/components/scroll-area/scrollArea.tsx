import React from 'react';
import classNames from 'classnames';
import { ScrollArea as RadixScrollArea } from 'radix-ui';

import '@components/scroll-area/scrollArea.scss';

export type ScrollAreaProps = {
    children: React.ReactNode;
    height?: number | string;
    maxHeight?: number | string;
    horizontal?: boolean;
    ariaLabel?: string;
    className?: string;
};

function ScrollArea({
    children,
    height,
    maxHeight,
    horizontal,
    ariaLabel,
    className,
}: ScrollAreaProps) {
    return (
        <RadixScrollArea.Root className={classNames('ui-scroll-area', className)} type="auto">
            <RadixScrollArea.Viewport
                className="ui-scroll-area-viewport"
                style={{ height, maxHeight }}
                tabIndex={0}
                role={ariaLabel ? 'region' : undefined}
                aria-label={ariaLabel}>
                {children}
            </RadixScrollArea.Viewport>
            <RadixScrollArea.Scrollbar className="ui-scroll-area-bar" orientation="vertical">
                <RadixScrollArea.Thumb className="ui-scroll-area-thumb" />
            </RadixScrollArea.Scrollbar>
            {horizontal && (
                <RadixScrollArea.Scrollbar className="ui-scroll-area-bar" orientation="horizontal">
                    <RadixScrollArea.Thumb className="ui-scroll-area-thumb" />
                </RadixScrollArea.Scrollbar>
            )}
            <RadixScrollArea.Corner />
        </RadixScrollArea.Root>
    );
}

export default ScrollArea;
