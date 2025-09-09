// TodoList.js

import React from 'react';
import useTodoStore from './store/todoStore'; 
import TodoItem from './TodoItem'; 

function TodoList() {
  const todos = useTodoStore((state) => state.todos);

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;