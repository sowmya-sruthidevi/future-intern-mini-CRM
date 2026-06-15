import { NavLink } from 'react-router-dom';
import { FiHome, FiUsers, FiTrello, FiSettings, FiTarget } from 'react-icons/fi';
import { useState } from 'react';
import { HiMenuAlt2, HiX } from 'react-icons/hi';

const links = [
  { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
  { to: '/leads', icon: FiUsers, label: 'Leads' },
  { to: '/kanban', icon: FiTrello, label: 'Kanban' },
  { to: '/settings', icon: FiSettings, label: 'Settings' }
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="lg:hidden fixed top-4 left-4 z-30 btn-ghost">
        <HiMenuAlt2 size={22} />
      </button>
      {open && <div className="lg:hidden fixed inset-0 bg-black/30 z-30" onClick={() => setOpen(false)} />}
      <aside className={`fixed top-0 left-0 h-screen w-64 z-40 glass m-3 lg:m-4 p-5 transition-transform ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary-600 text-white grid place-items-center"><FiTarget /></div>
            <div className="font-bold text-lg">Mini CRM</div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden btn-ghost p-1"><HiX /></button>
        </div>
        <nav className="flex flex-col gap-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${isActive ? 'bg-primary-600 text-white' : 'hover:bg-primary-100 dark:hover:bg-slate-800'}`
              }>
              <l.icon /> {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 text-xs text-primary-400">
          v1.0 · Mini CRM</div>
      </aside>
    </>
  );
}
