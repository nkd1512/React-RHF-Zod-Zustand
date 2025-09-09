// src/components/CourseList.js
import React from 'react';
import useCourseStore from '../store/courseStore';
import CourseDropButton from './CourseDropButton';

const CourseList = () => {
  const courses = useCourseStore((state) => state.courses);
  return (
    <div>
      <h2>รายการวิชาที่ลงทะเบียน</h2>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <strong>{course.name}</strong> ({course.code}) - {course.credits} หน่วยกิต, เกรด {course.grade}
            <CourseDropButton id={course.id} />
          </li>
        ))}
      </ul>
    </div>
  );
};
export default CourseList;