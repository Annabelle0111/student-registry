import type { Student } from '../types'

interface Props {
    student: Student;
    onDelete: (id: string) => void;
} 

const StudentCard = ({ student, onDelete }: Props) => {
    return (
        <div>
            <h3>{student.fullName}</h3>
            <p>{student.email}</p>
            <p>{student.level}</p>
            <p><strong>Score:</strong>{student.score}</p>

            <button onClick={() => onDelete(student.id)}>Delete</button>
        </div>
    );
};

export default StudentCard;