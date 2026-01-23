import React from 'react';
import { composeRenderProps, Button as RACButton, ButtonProps as RACButtonProps } from 'react-aria-components';
import { tv } from 'tailwind-variants';
import { focusRing } from '../lib/utils';

export interface ButtonProps extends RACButtonProps {
  /** @default 'primary' */
  variant?: 'primary' | 'secondary' | 'destructive' | 'quiet'
}

let button = tv({
  extend: focusRing,
  base: 'relative inline-flex items-center justify-center gap-2 border border-transparent h-9 box-border px-3.5 py-0 [&:has(>svg:only-child)]:px-0 [&:has(>svg:only-child)]:h-8 [&:has(>svg:only-child)]:w-8 font-body text-sm text-center transition rounded-lg cursor-pointer [-webkit-tap-highlight-color:transparent]',
  variants: {
    variant: {
      primary: 'bg-brand-500 hover:bg-brand-600 pressed:bg-brand-700 text-white',
      secondary: 'border-border bg-surface-raised hover:bg-surface-overlay pressed:bg-neutral-700 text-foreground',
      destructive: 'bg-error-600 hover:bg-error-700 pressed:bg-error-800 text-white',
      quiet: 'border border-border bg-transparent hover:bg-surface-raised pressed:bg-surface-overlay text-foreground'
    },
    isDisabled: {
      true: 'border-transparent bg-surface-raised text-foreground-subtle forced-colors:text-[GrayText]'
    },
    isPending: {
      true: 'text-transparent'
    }
  },
  defaultVariants: {
    variant: 'primary'
  },
  compoundVariants: [
    {
      variant: 'quiet',
      isDisabled: true,
      class: 'bg-transparent'
    }
  ]
});

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
  return (
    <RACButton
      {...props}
      ref={ref}
      className={composeRenderProps(
        props.className,
        (className, renderProps) => button({ ...renderProps, variant: props.variant, className })
      )}
    >
      {composeRenderProps(props.children, (children, { isPending }) => (
        <>
          {children}
          {isPending && (
            <span aria-hidden className="flex absolute inset-0 justify-center items-center">
              <svg className="w-4 h-4 text-white animate-spin" viewBox="0 0 24 24" stroke={props.variant === 'secondary' || props.variant === 'quiet' ? 'currentColor' : 'white'}>
                <circle cx="12" cy="12" r="10" strokeWidth="4" fill="none" className="opacity-25" />
                <circle cx="12" cy="12" r="10" strokeWidth="4" strokeLinecap="round" fill="none" pathLength="100" strokeDasharray="60 140" strokeDashoffset="0" />
              </svg>
            </span>
          )}
        </>
      ))}
    </RACButton>
  );
});
