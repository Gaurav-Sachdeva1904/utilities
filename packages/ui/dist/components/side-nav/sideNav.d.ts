import { default as React } from 'react';
import { IconName } from '../icon';
export type SideNavItem = {
    key: string;
    label: string;
    icon: IconName;
    /** Renders a link; without it the item is a button that reports to onSelect. */
    href?: string;
};
export type SideNavProps = {
    title: string;
    items: SideNavItem[];
    activeKey?: string;
    onSelect?: (key: string) => void;
    /** Adds a button that narrows the panel to its icons. */
    collapsible?: boolean;
    className?: string;
};
declare function SideNav({ title, items, activeKey, onSelect, collapsible, className }: SideNavProps): React.JSX.Element;
export default SideNav;
