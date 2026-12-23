import React, { useEffect } from 'react';
import classNames from 'classnames';
import { Tabs as RadixTabs } from 'radix-ui';
import Icon, { IconName } from '@components/icon';
import { Orientation, Size } from '@interface/index';

import '@components/tabs/tabs.scss';

export type TabItem = {
    key: string;
    value: string;
    icon?: IconName;
    content?: React.ReactNode;
    disabled?: boolean;
};

export type TabsProps = {
    tabs: TabItem[];
    value?: string;
    defaultValue?: string;
    size?: Size;
    orientation?: Orientation;
    ariaLabel?: string;
    className?: string;
    onSelect?: (value: string) => void;
};

function Tabs(props: TabsProps) {
    const {
        tabs,
        value,
        defaultValue,
        size = 'M',
        orientation = 'horizontal',
        ariaLabel = 'Tabs',
        className,
        onSelect,
    } = props;
    const isControlled = Object.prototype.hasOwnProperty.call(props, 'value');
    const enabledTabs = tabs.filter(tab => !tab.disabled);
    const fallbackTab = enabledTabs.find(tab => tab.value === defaultValue) ?? enabledTabs[0];
    const fallbackValue = fallbackTab?.value ?? '';
    const [internalValue, setInternalValue] = React.useState(value ?? fallbackValue);
    const selectedValue = isControlled ? (value ?? fallbackValue) : internalValue;

    useEffect(() => {
        if (isControlled) {
            return;
        }

        const nextTabExists = tabs.some(tab => tab.value === internalValue && !tab.disabled);
        if (!nextTabExists) {
            setInternalValue(fallbackValue);
        }
    }, [fallbackValue, internalValue, isControlled, tabs]);

    const handleValueChange = (nextValue: string) => {
        if (!isControlled) {
            setInternalValue(nextValue);
        }
        onSelect?.(nextValue);
    };

    return (
        <RadixTabs.Root
            className={classNames('ui-tabs', `ui-tabs-size--${size}`, className)}
            orientation={orientation}
            value={selectedValue}
            onValueChange={handleValueChange}>
            <RadixTabs.List className="ui-tabs-list" aria-label={ariaLabel}>
                {tabs.map(tab => (
                    <RadixTabs.Trigger
                        key={tab.value}
                        className="ui-tabs-trigger"
                        value={tab.value}
                        disabled={tab.disabled}>
                        {tab.icon && <Icon name={tab.icon} size="XS" color="currentColor" />}
                        {tab.key}
                    </RadixTabs.Trigger>
                ))}
            </RadixTabs.List>
            {tabs.map(tab =>
                tab.content === undefined ? null : (
                    <RadixTabs.Content
                        key={tab.value}
                        className="ui-tabs-content"
                        value={tab.value}>
                        {tab.content}
                    </RadixTabs.Content>
                ),
            )}
        </RadixTabs.Root>
    );
}

export default Tabs;
