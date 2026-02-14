// Mock API Service for Student Academic Readiness Analyzer
import axios from 'axios';

// Mock Data
const users = [
    { id: 1, email: 'student@example.com', password: 'password', role: 'student', name: 'Alex Johnson' },
    { id: 2, email: 'faculty@example.com', password: 'password', role: 'faculty', name: 'Dr. Sarah Smith' },
    { id: 3, email: 'admin@example.com', password: 'password', role: 'admin', name: 'Admin User' }
];

const students = [
    {
        id: 1,
        name: 'Alex Johnson',
        email: 'student@example.com',
        gpa: 3.8,
        attendance: 92,
        readinessScore: 88,
        readinessLevel: 'Ready', // Ready, Moderate, At Risk
        department: 'Computer Science',
        year: 'Senior',
        riskFactors: [],
        history: [
            { semester: 'Sem 1', gpa: 3.5 },
            { semester: 'Sem 2', gpa: 3.6 },
            { semester: 'Sem 3', gpa: 3.9 },
            { semester: 'Sem 4', gpa: 3.8 },
        ],
        courses: [
            { name: 'Data Structures', grade: 'A' },
            { name: 'Algorithms', grade: 'A-' },
            { name: 'Database Systems', grade: 'B+' },
        ]
    },
    {
        id: 2,
        name: 'Michael Brown',
        email: 'michael@example.com',
        gpa: 2.1,
        attendance: 65,
        readinessScore: 45,
        readinessLevel: 'At Risk',
        department: 'Mechanical Engineering',
        year: 'Junior',
        riskFactors: ['Low Attendance', 'Declining GPA'],
        history: [
            { semester: 'Sem 1', gpa: 2.8 },
            { semester: 'Sem 2', gpa: 2.5 },
            { semester: 'Sem 3', gpa: 2.2 },
            { semester: 'Sem 4', gpa: 2.1 },
        ],
        courses: [
            { name: 'Thermodynamics', grade: 'C-' },
            { name: 'Fluid Mechanics', grade: 'D' },
            { name: 'Calculus II', grade: 'C' },
        ]
    },
    {
        id: 3,
        name: 'Emily Davis',
        email: 'emily@example.com',
        gpa: 3.2,
        attendance: 85,
        readinessScore: 72,
        readinessLevel: 'Moderate',
        department: 'Electrical Engineering',
        year: 'Sophomore',
        riskFactors: ['Inconsistent Grades'],
        history: [
            { semester: 'Sem 1', gpa: 3.0 },
            { semester: 'Sem 2', gpa: 3.4 },
            { semester: 'Sem 3', gpa: 3.2 },
        ],
        courses: [
            { name: 'Circuits I', grade: 'B' },
            { name: 'Digital logic', grade: 'B+' },
            { name: 'Physics II', grade: 'B-' },
        ]
    }
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
    login: async (email, password, role) => {
        await delay(800);
        const user = users.find(u => u.email === email && u.password === password && u.role === role);
        if (user) {
            return { token: 'mock-jwt-token', user: { id: user.id, name: user.name, email: user.email, role: user.role } };
        }
        throw new Error('Invalid credentials');
    },

    getStudentProfile: async (id) => {
        await delay(500);
        // For demo purposes, we usually fetch the logged-in student. 
        // If id is provided, fetch specific, else default to first student for "student" role demo
        const student = students.find(s => s.id === id) || students[0];
        return student;
    },

    getAllStudents: async () => {
        await delay(600);
        return students;
    },

    updateStudent: async (id, data) => {
        await delay(500);
        console.log(`Updated student ${id}`, data);
        return { success: true };
    }
};
