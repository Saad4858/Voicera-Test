import { Link, useLocation } from "react-router-dom";
import { Bell, ChevronDown, Settings, User } from "lucide-react";

const Header = () => {
  const location = useLocation();

  const navigationItems = [
    { path: "/", label: "Dashboard" },
    { path: "/bookings", label: "Bookings" },
    { path: "/call-logs", label: "Call Logs" },
  ];

  const getActiveNav = () => {
    if (location.pathname === "/") return "Dashboard";
    if (location.pathname.startsWith("/bookings")) return "Bookings";
    if (location.pathname.startsWith("/call-logs")) return "Call Logs";
    return "Dashboard";
  };

  return (
    <header className="w-full h-[92px] px-4 md:px-8 lg:px-16 py-4 bg-white border-b border-gray-200 flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center">
        <h1 className="text-2xl font-semibold text-black tracking-wide">
          Voicera AI
        </h1>
      </div>

      {/* Navigation Pills */}
      <div className="hidden md:flex items-center gap-3 px-2 py-2 bg-gray-100 rounded-full">
        {navigationItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`navigation-pill ${
              getActiveNav() === item.label ? "active" : "inactive"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Right side - Agent Live, Notifications, User */}
      <div className="flex items-center gap-4 md:gap-8">
        {/* Agent Live Status */}
        <div className="hidden lg:flex items-center gap-3 px-4 py-2 border border-gray-200 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <div className="w-6 h-6">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                d="M19 16V14C19 11.1716 19 9.75736 18.1213 8.87868C17.2426 8 15.8284 8 13 8H11C8.17157 8 6.75736 8 5.87868 8.87868C5 9.75736 5 11.1716 5 14V16C5 18.8284 5 20.2426 5.87868 21.1213C6.75736 22 8.17157 22 11 22H13C15.8284 22 17.2426 22 18.1213 21.1213C19 20.2426 19 18.8284 19 16Z"
                strokeLinejoin="round"
              />
              <path
                d="M19 18C20.4142 18 21.1213 18 21.5607 17.5607C22 17.1213 22 16.4142 22 15C22 13.5858 22 12.8787 21.5607 12.4393C21.1213 12 20.4142 12 19 12"
                strokeLinejoin="round"
              />
              <path
                d="M5 18C3.58579 18 2.87868 18 2.43934 17.5607C2 17.1213 2 16.4142 2 15C2 13.5858 2 12.8787 2.43934 12.4393C2.87868 12 3.58579 12 5 12"
                strokeLinejoin="round"
              />
              <path d="M13.5 3.5C13.5 4.32843 12.8284 5 12 5C11.1716 5 10.5 4.32843 10.5 3.5C10.5 2.67157 11.1716 2 12 2C12.8284 2 13.5 2.67157 13.5 3.5Z" />
              <path d="M12 5V8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 13V14" strokeLinecap="round" strokeLinejoin="round" />
              <path
                d="M15 13V14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 17.5C10 17.5 10.6667 18 12 18C13.3333 18 14 17.5 14 17.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="hidden xl:inline text-lg font-semibold text-black">
            Agent Live
          </span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <Bell className="w-6 h-6 text-gray-800" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></div>
        </div>

        {/* User Menu */}
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
            <span className="text-lg font-semibold text-gray-800">H</span>
          </div>
          <ChevronDown className="w-6 h-6 text-gray-800" />
        </div>
      </div>
    </header>
  );
};

export default Header;
