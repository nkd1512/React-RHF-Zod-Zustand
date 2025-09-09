// src/components/CourseDrop.js
import React from 'react';
import useCourseStore from '../store/courseStore';

const CourseDrop = () => {
  const droppedCourses = useCourseStore((state) => state.droppedCourses);
  return (
    <div>
      <h2>วิชาที่ถูกถอน</h2>
      {droppedCourses.length === 0 ? (
        <p>ไม่มีวิชาที่ถูกถอน</p>
      ) : (
        <ul>
          {droppedCourses.map((course) => (
            <li key={course.id}>
              <strong>{course.name}</strong> ({course.code})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
export default CourseDrop;