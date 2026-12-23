import React from 'react';
import classNames from 'classnames';
import { ToggleGroup as RadixToggleGroup } from 'radix-ui';
import Icon, { IconName } from '@components/icon';
import { Orientation, Size } from '@interface/index';

import '@components/toggle/toggle.scss';
import '@components/toggle-group/toggleGroup.scss';

export type ToggleGroupItem = {
    value: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    icon?: IconName;
    disabled?: boolean;
};

type BaseToggleGroupProps = {
    items: ToggleGroupItem[];
    size?: Size;
    orientation?: Orientation;
    ariaLabel?: string;
    disabled?: boolean;
    className?: string;
};

export type SingleToggleGroupProps = BaseToggleGroupProps & {
    multiple?: false;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
};

export type MultipleToggleGroupProps = BaseToggleGroupProps & {
    multiple: true;
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
};

export type ToggleGroupProps = SingleToggleGroupProps | MultipleToggleGroupProps;

function ToggleGroup(props: ToggleGroupProps) {
    const { items, size = 'M', orientation = 'horizontal', ariaLabel, disabled, className } = props;
    const sharedProps = {
        className: classNames('ui-toggle-group', className),
        orientation,
        disabled,
        'aria-label': ariaLabel,
    };

    const children = items.map(item => (
        <RadixToggleGroup.Item
            key={item.value}
            className={classNames('ui-toggle', `ui-toggle-size--${size}`)}
            value={item.value}
            aria-label={item.ariaLabel}
            disabled={item.disabled}>
            {item.icon && <Icon name={item.icon} size={size} color="currentColor" />}
            {item.label}
        </RadixToggleGroup.Item>
    ));

    if (props.multiple) {
        return (
            <RadixToggleGroup.Root
                type="multiple"
                value={props.value}
                defaultValue={props.defaultValue}
                onValueChange={props.onChange}
                {...sharedProps}>
                {children}
            </RadixToggleGroup.Root>
        );
    }

    return (
        <RadixToggleGroup.Root
            type="single"
            value={props.value}
            defaultValue={props.defaultValue}
            onValueChange={props.onChange}
            {...sharedProps}>
            {children}
        </RadixToggleGroup.Root>
    );
}

export default ToggleGroup;
