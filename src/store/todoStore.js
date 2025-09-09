// todoStore.js

import { create } from 'zustand';

// สร้าง Store โดยใช้ create() จาก zustand
const useTodoStore = create((set) => ({
  // กำหนด State เริ่มต้น
  todos: [],
  
  // สร้างฟังก์ชันสำหรับเพิ่ม Todo
  addTodo: (text) => set((state) => ({
    todos: [...state.todos, { id: Date.now(), text, isCompleted: false }]
  })),

  // สร้างฟังก์ชันสำหรับลบ Todo
  removeTodo: (id) => set((state) => ({
    todos: state.todos.filter((todo) => todo.id !== id)
  })),

  // สร้างฟังก์ชันสำหรับสลับสถานะ (เสร็จสิ้นหรือไม่)
  toggleTodo: (id) => set((state) => ({
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    )
  })),
}));

export default useTodoStore;