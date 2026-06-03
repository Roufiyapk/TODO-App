import baseApi from "./baseApi";

export const getTodos = async () => {
  const response = await baseApi.get("/todos");
  return response.data;
};

export const addTodo = async (todo) => {
  const response = await baseApi.post("/todos", todo);
  return response.data;
};

export const updateTodo = async (id, updatedTodo) => {
  const response = await baseApi.put(
    `/todos/${id}`,
    updatedTodo
  );
  return response.data;
};

export const deleteTodo = async (id) => {
  await baseApi.delete(`/todos/${id}`);
};

export const toggleTodoStatus = async (todo) => {
  const response = await baseApi.patch(
    `/todos/${todo.id}`,
    {
      status:
        todo.status === "Completed"
          ? "Pending"
          : "Completed",
    }
  );

  return response.data;
};