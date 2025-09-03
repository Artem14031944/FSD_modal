export type FormProps<TValues> = {
  onSubmit: (values: TValues) => void;
  children: (helpers: {
    isSubmitting: boolean;
    isValid: boolean;
  }) => React.ReactNode;
};
