import React from 'react';
import TodoTable from '../components/TodoTable/TodoTable';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import useTodos from '../hooks/useTodos';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import '../assets/styles/global.css';

const TodoPage = () => {
  const { todos, loading, error, hasMore, fetchMoreTodos } = useTodos(10);
  const lastTodoElementRef = useInfiniteScroll(loading, hasMore, fetchMoreTodos);

  return (
    <div className="app-container">
      <h1 className="app-header">Todo List (Infinite Scroll)</h1>
      <ErrorMessage message={error} />
      <TodoTable todos={todos} lastTodoElementRef={lastTodoElementRef} />
      {loading && <LoadingSpinner />}
      {!hasMore && !loading && (
        <p className="app-no-more">No more todos to load.</p>
      )}
    </div>
  );
};

export default TodoPage;