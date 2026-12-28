import { default as React, ReactNode } from 'react';
import { Accent, Theme } from '../../interface/index';
type Props = {
    theme: Theme;
    /** Opts into the accented theme. Without it, components keep their neutral look. */
    accent?: Accent;
    classname?: string;
    children: ReactNode;
    root?: boolean;
};
declare function Provider({ theme, accent, children, classname, root }: Props): React.JSX.Element;
export default Provider;
