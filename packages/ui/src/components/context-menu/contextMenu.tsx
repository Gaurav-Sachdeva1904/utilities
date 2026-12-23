import React from 'react';
import classNames from 'classnames';
import { ContextMenu as RadixContextMenu } from 'radix-ui';
import Icon, { IconName } from '@components/icon';
import { useThemedPortal } from '@hooks/container';

import '@components/context-menu/contextMenu.scss';

export type ContextMenuEntry =
    | {
          type?: 'item';
          value: string;
          label: React.ReactNode;
          icon?: IconName;
          disabled?: boolean;
          destructive?: boolean;
      }
    | { type: 'label'; label: React.ReactNode }
    | { type: 'separator' };

export type ContextMenuProps = {
    items: ContextMenuEntry[];
    children: React.ReactElement;
    className?: string;
    onSelect?: (value: string) => void;
    onOpenChange?: (open: boolean) => void;
};

function ContextMenu({ items, children, className, onSelect, onOpenChange }: ContextMenuProps) {
    const container = useThemedPortal();

    return (
        <RadixContextMenu.Root onOpenChange={onOpenChange}>
            <RadixContextMenu.Trigger asChild>{children}</RadixContextMenu.Trigger>
            <RadixContextMenu.Portal container={container}>
                <RadixContextMenu.Content
                    className={classNames('ui-context-menu', 'ui-floating', className)}
                    collisionPadding={12}>
                    {items.map((item, index) => {
                        if (item.type === 'separator') {
                            return (
                                <RadixContextMenu.Separator
                                    key={index}
                                    className="ui-context-menu-separator"
                                />
                            );
                        }
                        if (item.type === 'label') {
                            return (
                                <RadixContextMenu.Label
                                    key={index}
                                    className="ui-context-menu-label">
                                    {item.label}
                                </RadixContextMenu.Label>
                            );
                        }
                        return (
                            <RadixContextMenu.Item
                                key={item.value}
                                className={classNames('ui-context-menu-item', {
                                    'ui-context-menu-item--destructive': item.destructive,
                                })}
                                disabled={item.disabled}
                                onSelect={() => onSelect?.(item.value)}>
                                {item.icon && (
                                    <Icon name={item.icon} size="XS" color="currentColor" />
                                )}
                                {item.label}
                            </RadixContextMenu.Item>
                        );
                    })}
                </RadixContextMenu.Content>
            </RadixContextMenu.Portal>
        </RadixContextMenu.Root>
    );
}

export default ContextMenu;
