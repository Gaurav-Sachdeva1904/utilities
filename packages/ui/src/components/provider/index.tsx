import React, { ReactNode, useRef } from 'react';
import ToastProvider from '@components/toast';
import StyleProvider from '@components/provider/styleProvider';
import { DialogContainer } from '@components/dialog';
import { Accent, Theme } from '@interface/index';

type Props = {
    theme: Theme;
    /** Opts into the accented theme. Without it, components keep their neutral look. */
    accent?: Accent;
    classname?: string;
    children: ReactNode;
    root?: boolean;
};

function Provider({ theme, accent, children, classname, root }: Props) {
    const uiRef = useRef(null);
    return (
        <>
            <StyleProvider
                classname={classname}
                ref={uiRef}
                theme={theme}
                accent={accent}
                root={root}>
                <ToastProvider>
                    <DialogContainer>{children}</DialogContainer>
                </ToastProvider>
            </StyleProvider>
        </>
    );
}

export default Provider;
