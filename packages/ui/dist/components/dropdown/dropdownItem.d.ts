import { default as React } from 'react';
export type DropdownItemProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> & {
    value: string;
    disabled?: boolean;
    textValue?: string;
    ref?: React.Ref<HTMLDivElement>;
    onSelect?: (event: Event) => void;
};
export declare function DropdownItem({ value, className, onSelect, ...props }: DropdownItemProps): React.JSX.Element;
