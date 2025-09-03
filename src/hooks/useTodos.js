import { useState, useEffect } from 'react';
import { fetchTodos } from '../services/todoService';

const useTodos = (limit = 10) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [skip, setSkip] = useState(0);

  const fetchMoreTodos = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTodos(limit, skip);
      if (data.todos.length === 0) {
        setHasMore(false);
        return;
      }
      setTodos((prev) => {
        // Avoid duplicates by filtering out existing IDs
        const newTodos = data.todos.filter(
          (newTodo) => !prev.some((todo) => todo.id === newTodo.id)
        );
        return [...prev, ...newTodos];
      });
      setSkip((prevSkip) => prevSkip + limit); // Increment skip for next batch
      setHasMore(data.todos.length === limit);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoreTodos();
  }, []);

  return { todos, loading, error, hasMore, fetchMoreTodos };
};

export default useTodos;