import { useAuth } from '../../context/AuthContext.jsx';

const Navbar = () => {
  const { user } = useAuth();
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-800">Admin Panel</h1>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">{user?.name}</span>
        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
          {user?.name?.[0]}
        </div>
      </div>
    </header>
  );
};

export default Navbar;