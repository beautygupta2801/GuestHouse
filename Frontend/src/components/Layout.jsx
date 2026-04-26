import { useNavigate, useLocation } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../api/auth";

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();

  function handleLogout() {
    logoutUser();
    navigate("/login", { replace: true });
  }

  const isAdmin = user?.role === "admin";

  const guestMenu = [
    { label: "Home", path: "/", icon: "🏠" },
    { label: "Book Guest House", path: "/book", icon: "📘" },
    { label: "My Booking Requests", path: "/my-bookings", icon: "📄" },
  ];

  const adminMenu = [
    { label: "Admin Dashboard", path: "/admin", icon: "🛠" },
  ];

  const menuItems = isAdmin ? adminMenu : guestMenu;

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex items-center justify-between bg-slate-950 px-6 py-4 text-white shadow">
        <div className="text-2xl font-semibold tracking-wide">
          ERP - NITJ
        </div>

        <div className="flex items-center gap-6 text-sm">
          <p className="text-slate-200">
            Welcome{" "}
            <span className="font-semibold text-yellow-300">
              {user?.name || "User"}
            </span>
          </p>

          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">
            {isAdmin ? "Admin" : "Guest"}
          </span>

          <button
            type="button"
            className="text-slate-200 transition hover:text-white"
            onClick={() => alert("Change Password feature can be added later")}
          >
            Change Password
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md bg-red-500 px-4 py-2 font-medium text-white transition hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="flex">
        <aside className="min-h-[calc(100vh-72px)] w-64 border-r border-slate-200 bg-slate-200 p-4">
          <div className="mb-4 rounded-md border border-slate-300 bg-slate-100 px-3 py-3">
            <h2 className="text-lg font-semibold text-slate-700">
              {isAdmin ? "Admin Menu" : "Guest House Menu"}
            </h2>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const active = location.pathname === item.path;

              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`flex w-full items-center gap-3 rounded-md px-4 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-blue-500 text-white shadow"
                      : "text-slate-800 hover:bg-blue-100"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

export default Layout;