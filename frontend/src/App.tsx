import { useState } from "react";
import { CreateButton } from "./components/CreateButton";
import { LoginButton } from "./components/LoginButton";
import { Users } from "./components/Users";
import { LogoutButton } from "./components/LogoutButton";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("access_token")
  );

  return (
    <>
      <div className="flex gap-2 p-2 items-center">
        {!isLoggedIn && (
          <LoginButton onLoginSuccess={() => setIsLoggedIn(true)} />
        )}
        {isLoggedIn && (
          <LogoutButton onLogoutSuccess={() => setIsLoggedIn(false)} />
        )}
        <CreateButton />
      </div>
      {isLoggedIn ? (
        <Users />
      ) : (
        <p className="text-center mt-10 text-gray-500">
          Please log in to view users.
        </p>
      )}
    </>
  );
}

export default App;
