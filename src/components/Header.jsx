import { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { UserContext } from "./userContext/Userprovider";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const Header = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const { user, setUser } = useContext(UserContext);
  useEffect(() => {
    setUser(user);
  }, []);
  const username = user?.username || "Guest";
  const email = user?.email || "";
  const role = user?.role || "";
  const image = user?.image || "";
  const navigate = useNavigate();
  useEffect(() => {
    const onDocMouseDown = (e) => {
      if (!open) return;
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) setOpen(false);
    };

    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [open]);

  const handlelogout = async () => {
    const response = await axios.post(
      "http://localhost:3000/api/auth/logout",
      {},
      { withCredentials: true },
    );

    setUser(null);
    navigate("/");
    toast.success(response.data.message);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-800">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          to="/"
          className="text-2xl sm:text-3xl font-extrabold italic tracking-wide font-serif bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-400 text-transparent bg-clip-text drop-shadow"
        >
          SoundWave
        </Link>

        <div className="flex items-center gap-3" ref={menuRef}>
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-white text-emerald-900"
                  : "text-white/90 hover:bg-white/10"
              }`
            }
          >
            Music
          </NavLink>

          {role === "artist" && (
            <NavLink
              to="/artist"
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-emerald-900"
                    : "text-white/90 hover:bg-white/10"
                }`
              }
            >
              Create a music
            </NavLink>
          )}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="h-10 w-10 overflow-hidden rounded-full ring-2 ring-white/25 transition hover:ring-white/40"
              aria-label="Open user menu"
            >
              {image ? (
                <img
                  src={image}
                  alt={username}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-white/10 text-sm font-semibold text-white">
                  {username.slice(0, 1).toUpperCase()}
                </div>
              )}
            </button>

            {open ? (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-white/15 bg-emerald-950/90 p-3 text-white shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15">
                    {image ? (
                      <img
                        src={image}
                        alt={username}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-white">
                        {username.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-lg uppercase font-semibold mt-1">
                      {username}
                    </div>
                    <div className="truncate text-sm text-white/70 mt-1">
                      {email || "Not logged in"}
                    </div>
                    {role ? (
                      <div className="truncate text-xs text-white/70 mt-1">
                        Role : {role}
                      </div>
                    ) : null}
                    {user && (
                      <button
                        onClick={handlelogout}
                        className="mt-2 text-red-600"
                      >
                        Logout
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
