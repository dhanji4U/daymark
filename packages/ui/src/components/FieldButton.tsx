import { composeRenderProps, Button as RACButton, ButtonProps as RACButtonProps } from 'react-aria-components';
import { tv } from 'tailwind-variants';
import { focusRing } from '../lib/utils';

export interface ButtonProps extends RACButtonProps {
    /** @default 'primary' */
    variant?: 'primary' | 'secondary' | 'destructive' | 'icon'
}

let button = tv({
    extend: focusRing,
    base: 'relative inline-flex items-center border-0 font-sans text-sm text-center transition rounded-md cursor-default p-1 flex items-center justify-center text-subtle bg-transparent hover:bg-surface-raised pressed:bg-surface-raised disabled:bg-transparent [-webkit-tap-highlight-color:transparent]',
    variants: {
        isDisabled: {
            true: 'bg-surface-raised text-subtle forced-colors:text-[GrayText] border-black/5 dark:border-white/5'
        }
    }
});

export function FieldButton(props: ButtonProps) {
    return (
        <RACButton
            {...props}
            className={composeRenderProps(
                props.className,
                (className, renderProps) => button({ ...renderProps, className })
            )}
        >
            {props.children}
        </RACButton>
    );
}
