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
    base: 'underline underline-offset-4 transition cursor-pointer font-body',
    variants: {
        variant: {
            default: 'text-brand-500 hover:text-brand-600',
            muted: 'text-foreground-muted hover:text-foreground',
            danger: 'text-error-500 hover:text-error-600'
        },
        isDisabled: {
            true: 'text-foreground-subtle cursor-not-allowed no-underline'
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
