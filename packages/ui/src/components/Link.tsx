import {
    Link as RACLink,
    LinkProps as RACLinkProps,
    composeRenderProps
} from 'react-aria-components';
import { tv } from 'tailwind-variants';
import { focusRing } from '../lib/utils';

export interface LinkProps extends RACLinkProps {
    /** @default 'default' */
    variant?: 'default' | 'muted' | 'danger';
}

const link = tv({
    extend: focusRing,
    base: 'transition cursor-pointer font-body',
    variants: {
        variant: {
            default: 'text-primary hover:text-primary-600',
            muted: 'text-muted hover:text-foreground',
            danger: 'text-error-500 hover:text-error-600'
        },
        isDisabled: {
            true: 'text-subtle cursor-not-allowed'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});

export function Link(props: LinkProps) {
    return (
        <RACLink
            {...props}
            className={composeRenderProps(
                props.className,
                (className, renderProps) =>
                    link({
                        ...renderProps,
                        variant: props.variant,
                        className
                    })
            )}
        />
    );
}
