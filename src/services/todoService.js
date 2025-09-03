
export const fetchTodos = async (limit, skip) => {
  try {
    const response = await fetch(`https://dummyjson.com/todos?limit=${limit}&skip=${skip}`);
    if (!response.ok) {
      throw new Error('Failed to fetch todos');
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message);
  }
};