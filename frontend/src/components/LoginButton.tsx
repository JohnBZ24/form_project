import { useState } from "react";
import { LoginForm } from "./LoginForm";

type Props = {
  onLoginSuccess: () => void;
};

export function LoginButton({ onLoginSuccess }: Props) {
  const [showForm, setForm] = useState(false);

  return (
    <>
      <button
        onClick={() => {
          setForm(!showForm);
        }}
        className="px-3 py-1 text-white bg-black font-sans m-2 rounded-md"
      >
        Login
      </button>
      {showForm && (
        <LoginForm
          onLoginSuccess={() => {
            setForm(false);
            onLoginSuccess();
          }}
        />
      )}
    </>
  );
}

