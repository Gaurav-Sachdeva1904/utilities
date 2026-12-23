import { default as React } from 'react';
import { Size } from '../../interface/index';
export type CheckedState = boolean | 'indeterminate';
export type CheckboxProps = {
    id?: string;
    name?: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    className?: string;
    value?: CheckedState;
    defaultValue?: CheckedState;
    disabled?: boolean;
    required?: boolean;
    size?: Size;
    onChange?: (value: boolean) => void;
};
declare function Checkbox({ id, name, label, ariaLabel, className, value, defaultValue, disabled, required, size, onChange, }: CheckboxProps): React.JSX.Element;
export default Checkbox;
