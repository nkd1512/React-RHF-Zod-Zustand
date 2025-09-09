// src/store/courseStore.js
import { create } from 'zustand';

// Function to convert grade to GPA points
const gradeToPoints = (grade) => {
  switch (grade.toUpperCase()) {
    case 'A': return 4.0;
    case 'B+': return 3.5;
    case 'B': return 3.0;
    case 'C+': return 2.5;
    case 'C': return 2.0;
    case 'D+': return 1.5;
    case 'D': return 1.0;
    case 'F': return 0.0;
    default: return 0.0;
  }
};

const useCourseStore = create((set, get) => ({
  courses: [],
  droppedCourses: [], // State for dropped courses
  
  // Add a new course
  addCourse: (course) => set((state) => ({
    courses: [...state.courses, { ...course, id: Date.now() }]
  })),

  // Move a course to the dropped list
  dropCourse: (id) => set((state) => {
    const courseToDrop = state.courses.find(course => course.id === id);
    if (!courseToDrop) return state;
    return {
      courses: state.courses.filter(course => course.id !== id),
      droppedCourses: [...state.droppedCourses, courseToDrop]
    };
  }),

  // Calculate GPA from current courses
  calculateGPA: () => {
    const { courses } = get();
    if (courses.length === 0) {
      return '0.00';
    }
    let totalPoints = 0;
    let totalCredits = 0;
    courses.forEach(course => {
      const credits = parseFloat(course.credits);
      const points = gradeToPoints(course.grade);
      if (!isNaN(credits) && credits > 0) {
        totalPoints += credits * points;
        totalCredits += credits;
      }
    });
    if (totalCredits === 0) {
      return '0.00';
    }
    const gpa = totalPoints / totalCredits;
    return gpa.toFixed(2);
  },
}));

export default useCourseStore;