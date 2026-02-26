import { useEffect, useState, type ChangeEvent } from "react";
import {
  getUsers,
  getEmailAscending,
  getEmailDescending,
  getNameAscending,
  getNameDescending,
} from "../api/axios.ts";
import type { AxiosResponse } from "axios";

type props = {
  name: string;
  email: string;
  password: string;
};
type UserType = {
  id: number;
  name: string;
  email: string;
  password: string;
};

const User = ({ name, email }: props) => {
  return (
    <>
      <tr className="mt-2">
        <td className="px-2 py-1 bg-black rounded-md text-white mt-2 mb-2">
          {name}
        </td>
        <td className="px-2 py-1">{email}</td>
      </tr>
    </>
  );
};
export const Users = () => {
  const [users, setUsers] = useState<UserType[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        let response: AxiosResponse = await getUsers(page);
        if (selectedEvent === "name asc") {
          response = await getNameAscending(page);
        } else if (selectedEvent === "name desc") {
          response = await getNameDescending(page);
        } else if (selectedEvent === "email asc") {
          response = await getEmailAscending(page);
        } else if (selectedEvent === "email desc") {
          response = await getEmailDescending(page);
        }
        setUsers(response.data.data);
        setLastPage(response.data.last_page);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    };

    fetchUsers();
  }, [page, selectedEvent]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= lastPage) {
      setPage(newPage);
    }
  };

  const saveSelectedEvent = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedEvent(e.target.value);
  };
  return (
    <>
      <select
        name=""
        id=""
        className="ml-5 bg-black text-white rounded-md px-2 py-1"
        onChange={saveSelectedEvent}
      >
        <option>name asc</option>
        <option>name desc</option>
        <option>email asc</option>
        <option>email desc</option>
      </select>
      <div className="flex flex-col items-center p-4">
        <table className="border-separate border-spacing-0 border-spacing-x-6 border-spacing-y-2">
          <thead className="bg-black text-white rounded-md">
            <tr>
              <th className=" rounded-md px-2 py-1 text-left">name </th>
              <th className=" rounded-md px-2 py-1 text-left">email</th>
            </tr>
          </thead>
          <tbody className="">
            {users.map((element) => (
              <User
                key={element.id}
                name={element.name}
                email={element.email}
                password={element.password}
              />
            ))}
          </tbody>
        </table>

        <div className="flex gap-2 mt-8 flex-wrap justify-center">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className={`px-4 py-2 rounded-md ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-black text-white hover:bg-gray-800"}`}
          >
            Previous
          </button>

          {Array.from({ length: lastPage }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => handlePageChange(pageNum)}
              className={`px-4 py-2 rounded-md ${page === pageNum ? "bg-black text-white font-bold" : "bg-white text-black border border-gray-300 hover:bg-gray-100"}`}
            >
              {pageNum}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === lastPage}
            className={`px-4 py-2 rounded-md ${page === lastPage ? "bg-gray-300 cursor-not-allowed" : "bg-black text-white hover:bg-gray-800"}`}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
};
