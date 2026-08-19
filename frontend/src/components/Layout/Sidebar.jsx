import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const Sidebar = () => {
  const { logout } = useAuth();
  const links = [
    { to: '/admin', label: 'Dashboard', icon: '📊' },
    { to: '/admin/services', label: 'Services', icon: '🛋️' },
    { to: '/admin/inquiries', label: 'Inquiries', icon: '📩' },
    { to: '/admin/customers', label: 'Customers', icon: '👥' },
    { to: '/admin/projects', label: 'Projects', icon: '📐' },
    { to: '/admin/team', label: 'Team', icon: '👷' },
    { to: '/admin/reports', label: 'Reports', icon: '📈' },
  ];

  return (
    <aside className="w-64 bg-dark text-white flex flex-col">
      <div className="p-4 text-2xl font-bold border-b border-gray-700">
        Interior Studio
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/admin'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${
                isActive ? 'bg-primary text-white' : 'hover:bg-gray-700'
              }`
            }
          >
            <span>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={logout}
        className="p-4 text-left hover:bg-gray-700 border-t border-gray-700"
      >
        🚪 Logout
      </button>
    </aside>
  );
};

export default Sidebar;