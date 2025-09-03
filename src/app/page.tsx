import { CreateUserModalWindow } from '@/features/user/createUser/ui/CreateUserModalWindow';
import './globals.css';

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-2xl mb-6">User Management</h1>
      <CreateUserModalWindow />
    </main>
  );
}
