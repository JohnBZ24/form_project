import { useState, type ChangeEvent } from "react";
import { loginUser } from "../api/axios";

type Props = {
  onLoginSuccess: () => void;
};

export function LoginForm({ onLoginSuccess }: Props) {
  const [inputEmail, setInputEmail] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const [error, setError] = useState("");

  const saveEmail = (e: ChangeEvent<HTMLInputElement>) => {
    setInputEmail(e.target.value);
  };
  const savePassword = (e: ChangeEvent<HTMLInputElement>) => {
    setInputPassword(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const payload = {
      name: "",
      email: inputEmail,
      password: inputPassword,
    };
    try {
      await loginUser(payload);
      setInputEmail("");
      setInputPassword("");
      onLoginSuccess();
    } catch (err) {
      console.error(err);
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <>
      <div className="flex justify-center mt-6 mb-6">
        <form
          className="bg-black rounded-md px-2 m-3 py-2"
          onSubmit={handleSubmit}
        >
          <h3 className="text-2xl font-bold mb-4 text-center text-white">
            enter your login credentials
          </h3>
          {error && (
            <p className="text-red-400 text-sm mb-2 text-center">{error}</p>
          )}
          <label
            htmlFor="inputemail"
            className="block mb-2 font-semibold text-gray-200"
          >
            enter your email
          </label>
          <input
            id="inputemail"
            className="w-full p-2 rounded text-black border-none focus:ring-2 focus:ring-gray-400 outline-none"
            onChange={saveEmail}
            value={inputEmail}
          ></input>
          <label
            htmlFor="inputpassword"
            className="block mb-2 font-semibold text-gray-200 "
          >
            enter your password
          </label>
          <input
            onChange={savePassword}
            id="inputpassword"
            type="password"
            value={inputPassword}
            className="w-full p-2 rounded text-black border-none focus:ring-2 focus:ring-gray-400 outline-none"
          ></input>
          <button
            className="mt-6 bg-white text-black font-bold py-2 rounded hover:bg-gray-200 transition-colors duration-200 w-full"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
