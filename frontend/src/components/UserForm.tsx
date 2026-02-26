import { useState, type ChangeEvent } from "react";
import { createUser } from "../api/axios";

export const UserForm = () => {
  const [inputName, setInputName] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [inputPassword, setInputPassword] = useState("");

  

  const saveName = (e: ChangeEvent<HTMLInputElement>) => {
    setInputName(e.target.value);
  }
  const saveEmail = (e: ChangeEvent<HTMLInputElement>) => {
    setInputEmail(e.target.value);
  }
  const savePassword = (e: ChangeEvent<HTMLInputElement>) => {
    setInputPassword(e.target.value);
  }
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      name: inputName,
      email: inputEmail,
      password: inputPassword

    }
    try {
      createUser(payload);

      setInputName("");
      setInputEmail("");
      setInputPassword("");
    } catch (error) {
      console.error(error);
    };
  }
  return (
    <div className="flex justify-center mt-6 mb-6">
      <form onSubmit={handleSubmit} className="bg-black text-white p-8 rounded-lg shadow-xl w-full max-w-lg flex flex-col gap-4">
        <h2 className="text-2xl font-bold mb-4 text-center">Add New User</h2>

        <div>
          <label className="block mb-2 font-semibold text-gray-200" htmlFor="name">Name</label>
          <input
            className="w-full p-2 rounded text-black border-none focus:ring-2 focus:ring-gray-400 outline-none"
            id="Name"
            type="text"
            placeholder="Enter user name"
            value={inputName}
            onChange={saveName}
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-gray-200" htmlFor="email">Email</label>
          <input
            className="w-full p-2 rounded text-black border-none focus:ring-2 focus:ring-gray-400 outline-none"
            id="email"
            type="email"
            placeholder="Enter user email"
            value={inputEmail}
            onChange={saveEmail}
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-gray-200" htmlFor="password">Password</label>
          <input
            className="w-full p-2 rounded text-black border-none focus:ring-2 focus:ring-gray-400 outline-none"
            id="password"
            type="password"
            placeholder="Enter user password"
            value={inputPassword}
            onChange={savePassword}
          />
        </div>

        <button
          className="mt-6 bg-white text-black font-bold py-2 rounded hover:bg-gray-200 transition-colors duration-200"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
}