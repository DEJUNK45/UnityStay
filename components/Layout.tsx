import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarRange, 
  Brush, 
  Users, 
  Wallet, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  Moon,
  Sun,
  User,
  Settings,
  HelpCircle,
  Check
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/bookings', icon: CalendarRange, label: 'Bookings' },
    { path: '/housekeeping', icon: Brush, label: 'Housekeeping', badge: 3 },
  ];

  // Mock Notifications
  const notifications = [
    { id: 1, title: "New booking from Sarah", time: "2 min ago", unread: true },
    { id: 2, title: "Room 102 marked clean", time: "1 hour ago", unread: false },
    { id: 3, title: "Monthly revenue report ready", time: "3 hours ago", unread: false },
  ];

  const getPageTitle = () => {
    if (location.pathname === '/employees') return 'Employees';
    const current = menuItems.find(item => item.path === location.pathname);
    return current ? current.label : 'Dashboard';
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex h-screen bg-slate-50/50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 selection:bg-indigo-100 selection:text-indigo-700 overflow-hidden transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {!sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(true)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 z-30 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-all duration-300 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 shadow-2xl shadow-slate-200/50 dark:shadow-none`}>
        <div className="p-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-indigo-500/30">U</div>
            <h1 className="font-bold text-2xl tracking-tight text-slate-800 dark:text-white">UnityStay<span className="text-indigo-600 dark:text-indigo-400">.</span></h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-slate-800 dark:hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <p className="px-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">Main Menu</p>
          
          {menuItems.map((item) => (
            <NavLink 
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 group
                ${isActive ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'}
              `}
            >
              {({ isActive }) => (
                <>
                  <item.icon size={20} className={isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'} /> 
                  {item.label}
                  {item.badge && <span className="ml-auto bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-[10px] px-2 py-0.5 rounded-full font-bold">{item.badge}</span>}
                </>
              )}
            </NavLink>
          ))}

          <p className="px-4 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 mt-8">Management</p>
          
          <NavLink 
            to="/employees"
            className={({ isActive }) => `
              w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 group
              ${isActive ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'}
            `}
          >
            {({ isActive }) => (
              <>
                <Users size={20} className={isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'} /> 
                Employees
              </>
            )}
          </NavLink>

          <button className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 transition-all">
            <Wallet size={20} className="text-slate-400 dark:text-slate-500"/> Finance
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button className="flex items-center gap-3 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 text-sm font-bold w-full px-4 py-3 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-all">
            <LogOut size={20} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-8 z-10 sticky top-0 transition-colors duration-300">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">
              <Menu size={24} />
            </button>
            <div>
                <h2 className="text-slate-800 dark:text-slate-100 font-bold text-lg hidden md:block capitalize transition-colors">{getPageTitle()}</h2>
                <p className="text-slate-400 dark:text-slate-500 text-xs hidden md:block">Today, {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <button 
                onClick={toggleTheme}
                className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
             >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             
             {/* Notification Bell */}
             <div className="relative" ref={notificationRef}>
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`p-2 rounded-xl transition-all relative ${showNotifications ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                >
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                </button>

                {/* Notification Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-fade-in z-50">
                    <div className="p-4 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
                      <h3 className="font-bold text-slate-800 dark:text-white text-sm">Notifications</h3>
                      <button className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">Mark all read</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map(notif => (
                        <div key={notif.id} className={`p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer border-b border-slate-50 dark:border-slate-800 last:border-0 ${notif.unread ? 'bg-indigo-50/30 dark:bg-indigo-900/10' : ''}`}>
                          <div className="flex gap-3">
                             <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${notif.unread ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
                             <div>
                               <p className={`text-sm ${notif.unread ? 'font-bold text-slate-800 dark:text-slate-200' : 'text-slate-600 dark:text-slate-400'}`}>{notif.title}</p>
                               <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{notif.time}</p>
                             </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/50 text-center border-t border-slate-100 dark:border-slate-800">
                      <button className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">View All Notifications</button>
                    </div>
                  </div>
                )}
             </div>

             <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>

             {/* Admin User Profile */}
             <div className="relative" ref={profileRef}>
               <div 
                  className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
               >
                 <div className="text-right hidden md:block">
                   <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Admin User</p>
                   <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Manager</p>
                 </div>
                 <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold border-2 border-white dark:border-slate-800 shadow-md ring-2 ring-indigo-50 dark:ring-indigo-900/20">AD</div>
               </div>

               {/* Profile Dropdown */}
               {showProfileMenu && (
                 <div className="absolute right-0 top-full mt-4 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-fade-in z-50">
                    <div className="p-4 border-b border-slate-50 dark:border-slate-800">
                      <p className="text-sm font-bold text-slate-800 dark:text-white">Admin User</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">admin@unitystay.com</p>
                    </div>
                    <div className="p-2">
                       <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
                          <User size={16} /> My Profile
                       </button>
                       <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
                          <Settings size={16} /> Settings
                       </button>
                       <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
                          <HelpCircle size={16} /> Help & Support
                       </button>
                    </div>
                    <div className="p-2 border-t border-slate-50 dark:border-slate-800">
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 font-bold rounded-xl transition-colors">
                          <LogOut size={16} /> Sign Out
                       </button>
                    </div>
                 </div>
               )}
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8 bg-slate-50/50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;