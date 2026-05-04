import { useState } from 'react';
import type { Level } from '../types';

interface FormData {
    fullName: string;
    email: string;
    level: Level;
    score: number;
}

interface Props {
    onSubmit: (data: FormData) => void;
}

const StudentForm = ({ onSubmit }: Props) => {
    const [form, setForm] = useState<FormData>({
        fullName: '',
        email: '',
        level: 'beginner',
        score: 0
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ): void => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: name === 'score' ? Number(value) : value
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="fullName" onChange={handleChange} />
            <input name="email" onChange={handleChange} />

            <select name="level" onChange={handleChange}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
            </select>

            <input name="score" type="number" onChange={handleChange} />

            <button type="submit">Add</button>
        </form>
    );
};

export default StudentForm;