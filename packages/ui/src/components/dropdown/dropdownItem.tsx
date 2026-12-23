import React from 'react';
import classNames from 'classnames';
import { DropdownMenu as RadixDropdown } from 'radix-ui';
import { useDropdownContext } from '@components/dropdown/dropdownContext';

export type DropdownItemProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> & {
    value: string;
    disabled?: boolean;
    textValue?: string;
    ref?: React.Ref<HTMLDivElement>;
    onSelect?: (event: Event) => void;
};

export function DropdownItem({ value, className, onSelect, ...props }: DropdownItemProps) {
    const { onSelect: parentOnSelect } = useDropdownContext();

    return (
        <RadixDropdown.Item
            {...props}
            className={classNames('dropdown-item', className)}
            onSelect={event => {
                onSelect?.(event);
                parentOnSelect?.(value);
            }}
        />
    );
}
