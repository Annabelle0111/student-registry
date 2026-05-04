import { useState } from 'react'
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';
import { useStudents } from './hooks/useStudents';
import { sortBy } from './utils/helpers';

import './App.css'

const App = () => {
  const { students, addStudent, removeStudent } = useStudents();

  return (
    <>
      <StudentForm onSubmit={(data) => {
        addStudent({
          ...data,
          id: crypto.randomUUID(),
          joinedAt: new Date(),
          tags: []
        });
      }} />

      {sortBy(students, 'score').map(student => (
        <StudentCard
          key={student.id}
          student={student}
          onDelete={removeStudent}
        />
      ))}
    </>
  );
};

export default App;
