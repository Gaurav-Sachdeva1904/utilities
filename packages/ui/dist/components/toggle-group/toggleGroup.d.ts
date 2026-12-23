import { default as React } from 'react';
import { IconName } from '../icon';
import { Orientation, Size } from '../../interface/index';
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
declare function ToggleGroup(props: ToggleGroupProps): React.JSX.Element;
export default ToggleGroup;
