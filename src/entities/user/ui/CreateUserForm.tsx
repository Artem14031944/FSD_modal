'use client';

import { useAppForm } from '@/shared/lib/form/withForm';
import { Input } from '@/shared/ui/input/Input';
import { Label } from '@/shared/ui/label/Label';

export const CreateUserForm = () => {
  const { register, formState } = useAppForm();

  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" {...register('name')} />
        {formState.errors.name && (
          <p className="text-sm text-red-500">
            {formState.errors.name.message}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register('email')} />
        {formState.errors.email && (
          <p className="text-sm text-red-500">
            {formState.errors.email.message}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="age">Age</Label>
        <Input
          id="age"
          type="number"
          {...register('age', { valueAsNumber: true })}
        />
        {formState.errors.age && (
          <p className="text-sm text-red-500">{formState.errors.age.message}</p>
        )}
      </div>
    </div>
  );
};
