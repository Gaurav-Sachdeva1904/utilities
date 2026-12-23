import React from 'react';
import classNames from 'classnames';
import { DropdownMenu as RadixDropdown } from 'radix-ui';
import { useDropdownContext } from '@components/dropdown/dropdownContext';
import { useThemedPortal } from '@hooks/container';
import { Align, Side } from '@interface/index';

export type DropdownContentProps = {
    children: React.ReactNode;
    className?: string;
    side?: Side;
    align?: Align;
    sideOffset?: number;
};

export function DropdownContent({
    children,
    className,
    side = 'bottom',
    align,
    sideOffset = 4,
}: DropdownContentProps) {
    const container = useThemedPortal();
    const { suppressInitialHighlight, releaseInitialHighlight } = useDropdownContext();

    return (
        <RadixDropdown.Portal container={container}>
            <RadixDropdown.Content
                className={classNames('dropdown-content', className, {
                    'suppress-initial-highlight': suppressInitialHighlight,
                })}
                side={side}
                align={align}
                sideOffset={sideOffset}
                collisionPadding={12}
                onPointerMove={releaseInitialHighlight}
                onKeyDown={releaseInitialHighlight}>
                {children}
            </RadixDropdown.Content>
        </RadixDropdown.Portal>
    );
}
