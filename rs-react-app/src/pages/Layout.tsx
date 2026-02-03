import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      <Outlet />
    </div>
  );
}
