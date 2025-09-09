// src/CourseItem.js

import React from 'react';
import useCourseStore from './store/courseStore';

const CourseItem = ({ course }) => {
  const removeCourse = useCourseStore((state) => state.removeCourse);

  return (
    <li>
      <div>
        <strong>{course.name}</strong> ({course.code})
      </div>
      <div>
        หน่วยกิต: {course.credits} | เกรด: {course.grade} | อาจารย์: {course.instructor}
      </div>
      <button onClick={() => removeCourse(course.id)}>ลบ</button>
    </li>
  );
};

export default CourseItem;