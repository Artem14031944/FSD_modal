'use client';

import { createContext, useContext } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, UseFormReturn } from 'react-hook-form';
import {
  createUserSchema,
  type CreateUserFormValues,
} from '@/entities/user/model/schema';

const FormContext = createContext<UseFormReturn<CreateUserFormValues> | null>(
  null
);

export const useAppForm = () => {
  const context = useContext(FormContext);
  if (!context)
    throw new Error('useAppForm must be used within WithFormProvider');
  return context;
};

type WithFormProviderProps = {
  children: (form: UseFormReturn<CreateUserFormValues>) => React.ReactNode;
  onSubmit: (values: CreateUserFormValues) => void;
};

export const WithFormProvider = ({ children }: WithFormProviderProps) => {
  const form = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    mode: 'onSubmit',
    defaultValues: {
      name: '',
      email: '',
      age: 18,
    },
  });

  return (
    <FormContext.Provider value={form}>{children(form)}</FormContext.Provider>
  );
};
