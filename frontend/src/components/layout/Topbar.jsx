import { FiSun, FiMoon, FiLogOut } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function Topbar() {
  const { dark, toggle } = useTheme();
  const { user, logout } = useAuth();
  return (
    <header className="flex items-center justify-end gap-3 p-4 lg:px-8 lg:pt-6">
      <button onClick={toggle} className="btn-ghost rounded-full">{dark ? <FiSun /> : <FiMoon />}</button>
      <div className="text-sm hidden md:block">
        <div className="font-medium">{user?.name}</div>
        <div className="text-slate-400 text-xs">{user?.email}</div>
      </div>
      <button onClick={logout} className="btn-ghost"><FiLogOut /> Logout</button>
    </header>
  );
}
