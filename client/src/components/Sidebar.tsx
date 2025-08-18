import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const [location] = useLocation();

  const navigationItems = [
    { name: "Dashboard", path: "/", icon: "fas fa-home" },
    { name: "Haqida", path: "/about", icon: "fas fa-info-circle" },
    { name: "Siniflar", path: "/classes", icon: "fas fa-users-class" },
    { name: "O'quvchilar", path: "/students", icon: "fas fa-user-graduate" },
  ];

  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-800 w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out lg:translate-x-0 transform lg:static absolute inset-y-0 left-0 z-50",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo/Brand */}
        <div className="flex items-center px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">
              <i className="fas fa-school text-white text-sm"></i>
            </div>
            <span className="ml-3 font-semibold text-gray-900 dark:text-white">
              Maktab Tizimi
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
            Bo'limlar
          </div>

          {navigationItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                location === item.path
                  ? "bg-violet-500 text-white"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              )}
              data-testid={`nav-${item.name.toLowerCase()}`}
            >
              <i className={`${item.icon} w-5 text-center mr-3`}></i>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <i className="fas fa-cog w-5 text-center mr-3"></i>
            Sozlamalar
          </button>
        </div>
      </div>
    </div>
  );
}
