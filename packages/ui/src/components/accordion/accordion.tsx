import React from 'react';
import classNames from 'classnames';
import { Accordion as RadixAccordion } from 'radix-ui';
import Icon from '@components/icon';
import { Size } from '@interface/index';

import '@components/accordion/accordion.scss';

export type AccordionItem = {
    value: string;
    title: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
};

type BaseAccordionProps = {
    items: AccordionItem[];
    size?: Size;
    disabled?: boolean;
    className?: string;
};

export type SingleAccordionProps = BaseAccordionProps & {
    multiple?: false;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
};

export type MultipleAccordionProps = BaseAccordionProps & {
    multiple: true;
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
};

export type AccordionProps = SingleAccordionProps | MultipleAccordionProps;

function Accordion(props: AccordionProps) {
    const { items, size = 'M', disabled, className } = props;
    const rootClassName = classNames('ui-accordion', `ui-accordion-size--${size}`, className);

    const children = items.map(item => (
        <RadixAccordion.Item
            key={item.value}
            className="ui-accordion-item"
            value={item.value}
            disabled={item.disabled}>
            <RadixAccordion.Header className="ui-accordion-header">
                <RadixAccordion.Trigger className="ui-accordion-trigger">
                    {item.title}
                    <Icon
                        className="ui-accordion-chevron"
                        name="chevronDown"
                        color="currentColor"
                    />
                </RadixAccordion.Trigger>
            </RadixAccordion.Header>
            <RadixAccordion.Content className="ui-accordion-content">
                <div className="ui-accordion-body">{item.content}</div>
            </RadixAccordion.Content>
        </RadixAccordion.Item>
    ));

    if (props.multiple) {
        return (
            <RadixAccordion.Root
                type="multiple"
                className={rootClassName}
                value={props.value}
                defaultValue={props.defaultValue}
                disabled={disabled}
                onValueChange={props.onChange}>
                {children}
            </RadixAccordion.Root>
        );
    }

    return (
        <RadixAccordion.Root
            type="single"
            collapsible
            className={rootClassName}
            value={props.value}
            defaultValue={props.defaultValue}
            disabled={disabled}
            onValueChange={props.onChange}>
            {children}
        </RadixAccordion.Root>
    );
}

export default Accordion;
