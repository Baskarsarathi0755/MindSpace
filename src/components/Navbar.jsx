
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const userName = user?.displayName || user?.email || "User";

  return (
    <div className="account-navigation">
      <div className="account-welcome">
        <span className="welcome-label">YOUR PERSONAL SPACE</span>
        <span className="welcome-name">
          Hello, {userName.split("@")[0]}
        </span>
      </div>

      <div className="profile">
        <div className="avatar">
          {userName.charAt(0).toUpperCase()}
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}

export default Navbar;
