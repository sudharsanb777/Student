import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import StudentTable from '../components/StudentTable';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Search, Filter } from 'lucide-react';

const FacultyDashboard = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');

    const { user } = useAuth();

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const data = await api.getAllStudents();
                setStudents(data);
                setFilteredStudents(data);
            } catch (error) {
                console.error("Failed to fetch students", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    useEffect(() => {
        let result = students;

        // Filter by search
        if (searchTerm) {
            result = result.filter(student =>
                student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.department.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by status
        if (filterType !== 'all') {
            result = result.filter(student => student.readinessLevel.toLowerCase().replace(' ', '') === filterType);
        }

        setFilteredStudents(result);
    }, [searchTerm, filterType, students]);

    return (
        <div className="flex">
            <Sidebar role="faculty" />

            <main className="flex-1 p-8" style={{ backgroundColor: 'var(--color-bg)', minHeight: 'calc(100vh - 64px)' }}>
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold">Student Overview</h1>
                        <p className="text-muted">Manage and monitor student readiness.</p>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex items-center gap-2" style={{ backgroundColor: 'white', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                            <Search size={18} className="text-muted" />
                            <input
                                type="text"
                                placeholder="Search student..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ border: 'none', outline: 'none' }}
                            />
                        </div>

                        <div className="flex items-center gap-2" style={{ backgroundColor: 'white', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                            <Filter size={18} className="text-muted" />
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                style={{ border: 'none', outline: 'none', background: 'transparent' }}
                            >
                                <option value="all">All Status</option>
                                <option value="ready">Ready</option>
                                <option value="moderate">Moderate</option>
                                <option value="atrisk">At Risk</option>
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div>Loading students...</div>
                ) : (
                    <>
                        <div className="flex gap-4 mb-6">
                            <div className="card text-center p-4 flex-1">
                                <h3 className="text-sm text-muted uppercase">Total Students</h3>
                                <p className="text-2xl font-bold">{students.length}</p>
                            </div>
                            <div className="card text-center p-4 flex-1">
                                <h3 className="text-sm text-muted uppercase">At Risk</h3>
                                <p className="text-2xl font-bold text-danger" style={{ color: 'var(--color-danger)' }}>
                                    {students.filter(s => s.readinessLevel === 'At Risk').length}
                                </p>
                            </div>
                            <div className="card text-center p-4 flex-1">
                                <h3 className="text-sm text-muted uppercase" style={{ color: 'var(--color-accent)' }}>Ready</h3>
                                <p className="text-2xl font-bold" style={{ color: 'var(--color-accent)' }}>
                                    {students.filter(s => s.readinessLevel === 'Ready').length}
                                </p>
                            </div>
                        </div>

                        <StudentTable students={filteredStudents} />
                    </>
                )}
            </main>
        </div>
    );
};

export default FacultyDashboard;
