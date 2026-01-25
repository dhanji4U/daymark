import { Toaster as ReactHotToaster, ToasterProps } from 'react-hot-toast';

export { toast } from 'react-hot-toast';

export const Toaster = (props: ToasterProps) => {
    return (
        <ReactHotToaster
            position="bottom-center"
            toastOptions={{
                className: '',
                style: {
                    background: 'var(--color-surface-raised)',
                    color: 'var(--color-foreground)',
                    border: '1px solid var(--color-border)',
                    fontFamily: 'var(--font-body)',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    padding: '12px 24px',
                },
                success: {
                    iconTheme: {
                        primary: 'var(--color-primary)',
                        secondary: 'var(--color-surface-raised)',
                    },
                },
                ...props.toastOptions,
            }}
            {...props}
        />
    );
};
