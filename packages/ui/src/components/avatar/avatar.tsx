import { Avatar as RadixAvatar } from 'radix-ui';
import { Size } from '@interface/index';

import '@components/avatar/avatar.scss';
import classNames from 'classnames';

type Props = {
    src?: string;
    alt?: string;
    fallback: {
        color?: string;
        bgColor?: string;
        text?: string;
    };
    size?: Size;
};

const Avatar = ({ src, alt, fallback: { color, bgColor, text } = {}, size = 'M' }: Props) => (
    <>
        <RadixAvatar.Root
            className={classNames('avatar', { [`avatar-size--${size}`]: size })}
            style={{ color, backgroundColor: bgColor }}>
            <RadixAvatar.Image className="avatar-image" src={src} alt={alt} />
            <RadixAvatar.Fallback className="avatar-fallback">{text}</RadixAvatar.Fallback>
        </RadixAvatar.Root>
    </>
);

export default Avatar;
