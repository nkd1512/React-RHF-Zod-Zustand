// src/components/CourseDropButton.js
import React from 'react';
import useCourseStore from '../store/courseStore';

const CourseDropButton = ({ id }) => {
  const dropCourse = useCourseStore((state) => state.dropCourse);
  return (
    <button onClick={() => dropCourse(id)}>ถอนวิชา</button>
  );
};
export default CourseDropButton;