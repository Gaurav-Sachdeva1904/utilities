import { default as React } from 'react';
import { IconName } from '../icon';
import { Orientation, Size } from '../../interface/index';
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
declare function Tabs(props: TabsProps): React.JSX.Element;
export default Tabs;
