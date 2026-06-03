import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../redux/authSlice";
import { toggleTheme } from "../redux/themeSlice";
import { FiLogOut, FiSun, FiMoon } from "react-icons/fi";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <div className="sticky top-0 z-50 bg-gray-100 text-black px-6 py-4 flex justify-between items-center border-b border-gray-300 shadow-sm">
      <h1 className="text-xl font-bold">Todo App</h1>

      <div className="flex items-center gap-6">

        {user && (
          <div className="text-right leading-tight">
            <p className="font-medium">{user.fullName}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        )}

        <button
          onClick={() => dispatch(toggleTheme())}
          className="flex items-center gap-2 text-sm hover:opacity-80"
        >
          {theme === "dark" ? (
            <>
              <FiSun className="text-yellow-500" />
              Light
            </>
          ) : (
            <>
              <FiMoon className="text-blue-500" />
              Dark
            </>
          )}
        </button>

        {/* Logout / Login */}
        {user ? (
          <button
            onClick={() => dispatch(logout())}
            className="flex items-center gap-2 text-red-500 hover:text-red-600"
          >
            <FiLogOut />
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="text-blue-600 hover:underline"
          >
            Login
          </Link>
        )}

      </div>
    </div>
  );
}

export default Navbar;