import { default as React } from 'react';
import { IconName } from '../icon';
import { Size } from '../../interface/index';
export type ToggleProps = {
    pressed?: boolean;
    defaultPressed?: boolean;
    label?: React.ReactNode;
    ariaLabel?: string;
    icon?: IconName;
    size?: Size;
    disabled?: boolean;
    className?: string;
    onChange?: (pressed: boolean) => void;
};
declare function Toggle({ pressed, defaultPressed, label, ariaLabel, icon, size, disabled, className, onChange, }: ToggleProps): React.JSX.Element;
export default Toggle;
