import { default as React } from 'react';
import { Size } from '../../interface/index';
export type SwitchProps = {
    id?: string;
    name?: string;
    className?: string;
    label?: React.ReactNode;
    ariaLabel?: string;
    size?: Size;
    value?: boolean;
    defaultValue?: boolean;
    disabled?: boolean;
    onChange?: (value: boolean) => void;
};
declare function Switch({ id, name, label, ariaLabel, className, size, value, defaultValue, disabled, onChange, }: SwitchProps): React.JSX.Element;
export default Switch;
