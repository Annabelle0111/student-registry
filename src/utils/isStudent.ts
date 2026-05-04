import type { Student } from '../types';

export const isStudent = (value: unknown): value is Student => {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        'fullName' in value &&
        'email' in value
    );
};