import { default as React, ReactNode } from 'react';
import { Accent } from '../../interface/index';
type Props = {
    theme: 'light' | 'dark';
    accent?: Accent;
    classname?: string;
    children: ReactNode;
    root?: boolean;
};
declare const StyleProvider: React.ForwardRefExoticComponent<Props & React.RefAttributes<HTMLDivElement>>;
export default StyleProvider;
