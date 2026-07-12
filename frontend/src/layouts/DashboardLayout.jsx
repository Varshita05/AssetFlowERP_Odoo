import { Outlet, NavLink } from 'react-router-dom';

const navigation = [
  { name: 'Dashboard', to: '/dashboard' },
  { name: 'Organization', to: '/organization/departments', children: ['Departments', 'Categories', 'Employees'] },
  { name: 'Assets', to: '/assets/directory', children: ['Register Asset', 'Asset Directory'] },
  { name: 'Allocation & Transfer', to: '/allocation' },
  { name: 'Resource Booking', to: '/booking' },
  { name: 'Maintenance', to: '/maintenance' },
  { name: 'Audit', to: '/audit' },
  { name: 'Reports & Analytics', to: '/reports' },
  { name: 'Notifications', to: '/notifications' },
  { name: 'Activity Logs', to: '/activity' },
  { name: 'Profile', to: '/profile' }
];

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800">
      <aside className="w-72 bg-[#1E293B] text-white p-6 fixed h-full shadow-xl">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">AssetFlow ERP</p>
          <h2 className="mt-2 text-2xl font-semibold">Operations Center</h2>
        </div>
        <nav className="mt-8 space-y-1.5">
          {navigation.map((item) => (
            <div key={item.name}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition hover:bg-slate-800 ${isActive ? 'bg-slate-800 text-white' : 'text-slate-300'}`
                }
              >
                <span>{item.name}</span>
                {item.children ? <span className="text-xs text-slate-400">▾</span> : null}
              </NavLink>
              {item.children ? (
                <div className="ml-4 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <div key={child} className="rounded px-3 py-1.5 text-sm text-slate-400">
                      {child}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
      </aside>
      <main className="ml-72 p-8">
        <Outlet />
      </main>
    </div>
  );
}
