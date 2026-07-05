import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    sessionStorage.clear();

    navigate("/login", { replace: true });

    window.history.pushState(null, "", "/login");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm">

      {/* Company Name */}
      <h1 className="text-xl font-bold text-blue-600">
        SkillSphere HRMS
      </h1>

      <div className="flex items-center gap-4">

        {/* Notification */}
        <div className="relative">

          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
          >
            <Bell size={20} />

            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-72 rounded-xl border bg-white shadow-xl z-50">

              <div className="border-b p-3 font-semibold">
                Notifications
              </div>

              <div className="p-3 text-sm text-slate-600">
                No new notifications.
              </div>

            </div>
          )}

        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          Logout
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
            A
          </div>

          <div>
            <p className="font-semibold">Admin</p>
            <p className="text-xs text-slate-500">
              HR Manager
            </p>
          </div>

        </div>

      </div>

    </header>
  );
};

export default Header;