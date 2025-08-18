import { useTheme } from "@/hooks/use-theme";

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

export default function Header({ setSidebarOpen }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  const toggleSidebar = () => {
    setSidebarOpen(true);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
            data-testid="button-sidebar-toggle"
          >
            <i className="fas fa-bars"></i>
          </button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white ml-2">
            Maktab Boshqaruv Tizimi
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
            data-testid="button-theme-toggle"
          >
            <i className={theme === "light" ? "fas fa-moon" : "fas fa-sun"}></i>
          </button>

          {/* Admin Contact */}
          <a
            href="https://t.me/m_kimyonazarov"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white text-sm font-medium rounded-lg transition-colors"
            data-testid="link-admin-contact"
          >
            <i className="fab fa-telegram mr-2"></i>
            Admin Bilan Bog'lanish
          </a>
        </div>
      </div>
    </header>
  );
}
