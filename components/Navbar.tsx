
import React from 'react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const navItems = [
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Kinh nghiệm', href: '#experience' },
    { name: 'Kỹ năng', href: '#skills' },
    { name: 'Dự án', href: '#projects' },
    { name: 'Liên hệ', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-slate-900/80 border-slate-800 text-white' 
        : 'bg-white/80 border-slate-200 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 font-heading font-bold text-xl tracking-tighter">
            <span className="text-blue-500">TUE</span>.DEV
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-sm font-medium hover:text-blue-500 transition-colors ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {item.name}
              </a>
            ))}
            
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${
                isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-700'
              }`}
            >
              <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
             <button
              onClick={toggleTheme}
              className={`p-2 rounded-full ${
                isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-700'
              }`}
            >
              <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            {/* Mobile menu could be added here, for now keeping it simple */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
