import { UserForm } from "./UserForm";
import { useState } from "react";
export const CreateButton = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <>
      <button
        className="px-2 py-1 text-white bg-black rounded-md mt-2 ml-2"
        onClick={() => setShowForm(!showForm)}
      >
        Add User{" "}
      </button>
      {showForm && <UserForm />}
    </>
  );
};
