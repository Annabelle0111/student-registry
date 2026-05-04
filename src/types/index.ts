export type Level = 'begineer' | 'intermidiate' | 'advanced';

export interface Student {
    id: string;
    fullName: string;
    email: string;
    level: Level;
    score: number;
    joinedAt: Date;
    tags: string[];
}


export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message: string;
}

export type studentPreview = Pick<Student, 'id' | 'fullName' | 'level'>;
export type NewStudent = Omit<Student, 'id' | 'joinedAt'>;
export type UpdateStudent = Partial<Student>;