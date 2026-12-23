import React from 'react';
import classNames from 'classnames';
import { Collapsible as RadixCollapsible } from 'radix-ui';
import Icon from '@components/icon';

import '@components/collapsible/collapsible.scss';

export type CollapsibleProps = {
    title: React.ReactNode;
    children: React.ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    disabled?: boolean;
    className?: string;
    onOpenChange?: (open: boolean) => void;
};

function Collapsible({
    title,
    children,
    open,
    defaultOpen,
    disabled,
    className,
    onOpenChange,
}: CollapsibleProps) {
    return (
        <RadixCollapsible.Root
            className={classNames('ui-collapsible', className)}
            open={open}
            defaultOpen={defaultOpen}
            disabled={disabled}
            onOpenChange={onOpenChange}>
            <RadixCollapsible.Trigger className="ui-collapsible-trigger">
                <Icon className="ui-collapsible-chevron" name="chevronRight" color="currentColor" />
                {title}
            </RadixCollapsible.Trigger>
            <RadixCollapsible.Content className="ui-collapsible-content">
                {children}
            </RadixCollapsible.Content>
        </RadixCollapsible.Root>
    );
}

export default Collapsible;
