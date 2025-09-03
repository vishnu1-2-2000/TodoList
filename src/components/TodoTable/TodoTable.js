
import React from 'react';
import PropTypes from 'prop-types';
import { todoPropTypes } from './TodoTable.propTypes';
import './TodoTable.css';

const TodoTable = ({ todos, lastTodoElementRef }) => {
  return (
    <div className="todo-table-container">
      <table className="todo-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Todo</th>
            <th>Completed</th>
            <th>User ID</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo, index) => (
            <tr
              key={todo.id}
              ref={todos.length === index + 1 ? lastTodoElementRef : null}
            >
              <td className="whitespace-nowrap">{todo.id}</td>
              <td>{todo.todo}</td>
              <td className="whitespace-nowrap">{todo.completed ? 'Yes' : 'No'}</td>
              <td className="whitespace-nowrap">{todo.userId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

TodoTable.propTypes = {
  todos: PropTypes.arrayOf(todoPropTypes).isRequired,
  lastTodoElementRef: PropTypes.func,
};

export default TodoTable;