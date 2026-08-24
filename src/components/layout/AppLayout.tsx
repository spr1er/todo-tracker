import { Outlet } from 'react-router';
import Sidebar from '@/components/layout/Sidebar';

const AppLayout = () => {
  return (
    <div className='flex min-h-screen'>
      <Sidebar />

      <main className='flex-1'>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
