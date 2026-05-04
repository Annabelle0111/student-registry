import { useState } from 'react';
import type { Student } from '../types';

export const useStudents = () => {
    const [students, setStudents] = useState<Student[]>([]);

    const addStudent = (student: Student): void => {
        setStudents(prev => [...prev, student]);
    };

    const removeStudent = (id: string): void => {
        setStudents(prev => prev.filter(s => s.id !== id));
    };

    const updateScore = (id: string, score: number): void => {
        setStudents(prev =>
            prev.map(s =>
                s.id === id ? { ...s, score } : s
            )
        );
    };

    return { students, addStudent, removeStudent, updateScore };
};