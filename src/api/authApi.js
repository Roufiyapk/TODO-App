import baseApi from "./baseApi";

export const getUsers = async () => {
  const response = await baseApi.get("/users");
  return response.data;
};

export const checkEmailExists = async (email) => {
  const response = await baseApi.get(
    `/users?email=${email}`
  );

  return response.data;
};

export const registerUser = async (userData) => {
  const response = await baseApi.post(
    "/users",
    userData
  );

  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await baseApi.get(
    `/users?email=${email}&password=${password}`
  );

  return response.data;
};