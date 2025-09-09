// TodoForm.js

import React, { useState } from 'react';
import useTodoStore from './store/todoStore';

function TodoForm() {
  const [text, setText] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText(''); // ล้าง input หลังจากเพิ่มเสร็จ
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="พิมพ์ Todo ใหม่"
      />
      <button type="submit">เพิ่ม</button>
    </form>
  );
}

export default TodoForm;