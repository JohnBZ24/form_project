import api from "./user.api";
type data = {
  name: string;
  email: string;
  password: string;
};

export const createUser = (payload: data) => {
  // endpoint now matches backend POST /api/users
  return api.post("/users", payload);
};
export const getUsers = async (pageNum: number) => {
  // backend route should be /users?page=... so include the resource path
  return api.get(`/users?page=${pageNum}`);
};
export const getEmailAscending = async (pageNum: number) => {
  return api.get(`/users/email/ascending?page=${pageNum}`);
};
export const getEmailDescending = async (pageNum: number) => {
  return api.get(`/users/email/descending?page=${pageNum}`);
};
export const getNameAscending = async (pageNum: number) => {
  return api.get(`/users/name/ascending?page=${pageNum}`);
};
export const getNameDescending = async (pageNum: number) => {
  return api.get(`/users/name/descending?page=${pageNum}`);
};
export const loginUser = async (payload: data) => {
  const res = await api.post("/users/login", payload, {
    withCredentials: true,
  });
  localStorage.setItem("access_token", res.data.access_token);
  return res;
};
export const logoutUser = async () => {
  localStorage.removeItem("access_token");
  return api.post("/users/logout", {}, { withCredentials: true });
};
export const refresh = async () => {
  const res = await api.post("/users/refresh", {}, { withCredentials: true });
  localStorage.setItem("access_token", res.data.access_token);
  return res.data.access_token;
};
