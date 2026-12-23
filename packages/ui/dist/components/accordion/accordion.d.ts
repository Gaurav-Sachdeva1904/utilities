import { default as React } from 'react';
import { Size } from '../../interface/index';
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
declare function Accordion(props: AccordionProps): React.JSX.Element;
export default Accordion;
