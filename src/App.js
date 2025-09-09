// src/App.js
import React from 'react';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import CourseDrop from './components/CourseDrop';
import useCourseStore from './store/courseStore';

const App = () => {
  const gpa = useCourseStore((state) => state.calculateGPA());
  return (
    <div>
      <h1>ระบบจัดการวิชาเรียน</h1>
      <CourseForm />
      <CourseList />
      <h2>GPA รวม: {gpa}</h2>
      <hr />
      <CourseDrop />
    </div>
  );
};
export default App;