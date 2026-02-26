import { useState } from "react";
import { logoutUser } from "../api/axios";

type Props = {
  onLogoutSuccess: () => void;
};

export function LogoutButton({ onLogoutSuccess }: Props) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await logoutUser();
      localStorage.removeItem("access_token");
      onLogoutSuccess();
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if the backend logout fails, clear local state
      localStorage.removeItem("access_token");
      onLogoutSuccess();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <button
      className="px-3 py-1 text-white bg-black font-sans m-2 rounded-md"
      onClick={handleLogout}
      disabled={isLoggingOut}
    >
      {isLoggingOut ? "Logging out..." : "Logout"}
    </button>
  );
}
