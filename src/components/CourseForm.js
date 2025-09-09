// src/components/CourseForm.js
import React, { useState } from 'react';
import useCourseStore from '../store/courseStore';

const CourseForm = () => {
  const addCourse = useCourseStore((state) => state.addCourse);
  const [course, setCourse] = useState({ code: '', name: '', credits: 0, grade: '', instructor: '' });
  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (course.code && course.name) {
      addCourse(course);
      setCourse({ code: '', name: '', credits: 0, grade: '', instructor: '' });
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input name="code" value={course.code} onChange={handleChange} placeholder="รหัสวิชา" />
      <input name="name" value={course.name} onChange={handleChange} placeholder="ชื่อวิชา" />
      <input name="credits" type="number" value={course.credits} onChange={handleChange} placeholder="หน่วยกิต" />
      <input name="grade" value={course.grade} onChange={handleChange} placeholder="เกรด" />
      <input name="instructor" value={course.instructor} onChange={handleChange} placeholder="ชื่ออาจารย์" />
      <button type="submit">เพิ่มวิชา</button>
    </form>
  );
};
export default CourseForm;