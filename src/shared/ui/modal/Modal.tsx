import * as Dialog from '@radix-ui/react-dialog';
import { Cross2Icon } from '@radix-ui/react-icons';
import * as React from 'react';

import { cn } from '@/shared/lib/utils';

const ModalContext = React.createContext<() => void>(() => {});

export const useModal = () => {
  const close = React.useContext(ModalContext);
  if (!close) throw new Error('useModal must be used within Modal');
  return close;
};

type ModalProps = {
  children: (props: { close: () => void }) => React.ReactNode;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const Modal = ({ children, trigger, open }: ModalProps) => {
  const [isOpen, setIsOpen] = React.useState(open ?? false);

  React.useEffect(() => {
    if (open !== undefined) {
      setIsOpen(open);
    }
  }, [open]);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      {typeof children === 'function'
        ? children({ close: () => setIsOpen(false) })
        : children}
    </Dialog.Root>
  );
};

Modal.Overlay = React.forwardRef<HTMLDivElement, Dialog.DialogOverlayProps>(
  ({ className, ...props }, ref) => (
    <Dialog.Overlay
      ref={ref}
      className={cn(
        'fixed inset-0 z-40 bg-black/25 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        className
      )}
      {...props}
    />
  )
);
Modal.Overlay.displayName = Dialog.Overlay.displayName;

Modal.Content = React.forwardRef<HTMLDivElement, Dialog.DialogContentProps>(
  ({ className, children, ...props }, ref) => (
    <Dialog.Portal>
      <Modal.Overlay />
      <Dialog.Content
        ref={ref}
        className={cn(
          'fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg',
          className
        )}
        {...props}
      >
        {children}
        <Dialog.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <Cross2Icon className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  )
);
Modal.Content.displayName = Dialog.Content.displayName;

Modal.Title = Dialog.Title;
Modal.Description = Dialog.Description;
