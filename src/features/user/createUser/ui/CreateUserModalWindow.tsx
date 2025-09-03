'use client';

import { Modal } from '@/shared/ui/modal/Modal';
import { Button } from '@/shared/ui/button/Button';
import { WithFormProvider } from '@/shared/lib/form/withForm';
import { CreateUserForm } from '@/entities/user/ui/CreateUserForm';
import { CreateUserFormValues } from '@/entities/user/model/schema';

export const CreateUserModalWindow = () => {
  const handleSubmit = (values: CreateUserFormValues) => {
    console.log('User created:', values);
  };

  return (
    <Modal trigger={<Button variant="outline">Create User</Button>}>
      {(modal) => (
        <Modal.Content>
          <Modal.Title>Create User</Modal.Title>
          <WithFormProvider onSubmit={handleSubmit}>
            {(form) => (
              <form onSubmit={form.handleSubmit(handleSubmit)}>
                <div className="space-y-6">
                  <CreateUserForm />
                </div>
                <div className="flex justify-end gap-2 mt-6">
                  <Button variant="outline" type="button" onClick={modal.close}>
                    Cancel
                  </Button>
                  <Button
                    className="bg-gray-200"
                    type="submit"
                    variant="secondary"
                    disabled={form.formState.isSubmitting}
                  >
                    {form.formState.isSubmitting ? 'Creating...' : 'Create'}
                  </Button>
                </div>
              </form>
            )}
          </WithFormProvider>
        </Modal.Content>
      )}
    </Modal>
  );
};
