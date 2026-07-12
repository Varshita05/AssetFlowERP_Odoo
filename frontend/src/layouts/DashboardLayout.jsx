import { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';

const navigation = [
  { name: 'Dashboard', to: '/dashboard' },

  {
    name: 'Organization',
    to: '/organization/departments',
    children: [
      { name: 'Departments', to: '/organization/departments' },
      { name: 'Employees', to: '/organization/employees' },
      { name: 'Categories', to: '/organization/categories' }
    ]
  },

  {
    name: 'Assets',
    to: '/assets/directory',
    children: [
      { name: 'Register Asset', to: '/assets/register' },
      { name: 'Asset Directory', to: '/assets/directory' }
    ]
  },

  {
    name: 'Allocation & Transfer',
    to: '/allocation/directory',
    children: [
      {
        name: 'Allocation Directory',
        to: '/allocation/directory'
      },
      {
        name: 'Allocate Asset',
        to: '/allocation/create'
      }
    ]
  },
  {
    name: "Resource Booking",
    to: "/booking/directory",
    children: [
      { name: "Book Resource", to: "/booking/create" },
      { name: "Booking Directory", to: "/booking/directory" }
    ]
  },
  {
    name: "Maintenance",
    to: "/maintenance/directory",
    children: [
      {
        name: "Create Ticket",
        to: "/maintenance/create"
      },
      {
        name: "Maintenance Directory",
        to: "/maintenance/directory"
      }
    ]
  },
  {
    name: "Audit",
    to: "/audit/directory",
    children: [
      {
        name: "Create Audit",
        to: "/audit/create"
      },
      {
        name: "Audit Directory",
        to: "/audit/directory"
      }
    ]
  },
  { name: 'Reports & Analytics', to: '/reports' },
  {
    name: "Notifications",
    to: "/notifications/directory",
    children: [
      {
        name: "Create Notification",
        to: "/notifications/create"
      },
      {
        name: "Notification Directory",
        to: "/notifications/directory"
      }
    ]
  },
  { name: 'Activity Logs', to: '/activity' }
  // Profile entry temporarily disabled while backend profile functionality is fixed
  // { name: 'Profile', to: '/profile' }
];

export default function DashboardLayout() {
  const location = useLocation();

  const [openMenus, setOpenMenus] = useState({
    Organization: true,
    Assets: true,
    Allocation: true,
    Booking: true,
    Maintenance: true,
    Audit: true,
    Notifications: true
  });

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800">

      <aside className="fixed h-full w-72 overflow-y-auto bg-[#1E293B] p-6 text-white shadow-xl">

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
            AssetFlow ERP
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Operations Center
          </h2>
        </div>

        <nav className="mt-8 space-y-2">

          {navigation.map((item) => (

            <div key={item.name}>

              {item.children ? (

                <>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-slate-800"
                  >
                    <span>{item.name}</span>

                    <span>
                      {openMenus[item.name] ? '▾' : '▸'}
                    </span>
                  </button>

                  {openMenus[item.name] && (

                    <div className="ml-3 mt-1 space-y-1">

                      {item.children.map((child) => (

                        <NavLink
                          key={child.name}
                          to={child.to}
                          className={({ isActive }) =>
                            `block rounded-lg px-3 py-2 text-sm transition ${
                              isActive
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`
                          }
                        >
                          {child.name}
                        </NavLink>

                      ))}

                    </div>

                  )}
                </>

              ) : (

                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center rounded-lg px-3 py-2.5 text-sm transition ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`
                  }
                >
                  {item.name}
                </NavLink>

              )}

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