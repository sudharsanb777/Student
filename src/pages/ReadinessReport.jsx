import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import Sidebar from '../components/Sidebar';
import ChartComponent from '../components/ChartComponent';
import ReadinessBadge from '../components/ReadinessBadge';
import { ArrowLeft, Download, AlertTriangle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ReadinessReport = () => {
    const { studentId } = useParams();
    const { user } = useAuth();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudent = async () => {
            try {
                // If studentId param exists (faculty view), use it. Else use logged in user id (student view).
                const id = studentId ? parseInt(studentId) : user.id;
                const data = await api.getStudentProfile(id);
                setStudent(data);
            } catch (error) {
                console.error("Failed to load report", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStudent();
    }, [studentId, user]);

    if (loading) return <div>Loading report...</div>;
    if (!student) return <div>Student not found.</div>;

    return (
        <div className="flex">
            <Sidebar role={user.role} />

            <main className="flex-1 p-8" style={{ backgroundColor: 'var(--color-bg)', minHeight: 'calc(100vh - 64px)' }}>
                <div className="max-w-4xl mx-auto">
                    <Link to={user.role === 'faculty' ? "/faculty-dashboard" : "/student-dashboard"} className="flex items-center gap-2 mb-4 text-muted hover:text-primary">
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </Link>

                    <header className="flex justify-between items-start mb-8">
                        <div>
                            <h1 className="text-3xl font-bold">Readiness Report</h1>
                            <p className="text-muted text-lg mt-1">{student.name} — {student.department}</p>
                        </div>
                        <button className="btn btn-outline gap-2">
                            <Download size={18} />
                            Export PDF
                        </button>
                    </header>

                    <section className="card mb-8">
                        <div className="flex justify-between items-center border-b pb-6 mb-6" style={{ borderColor: 'var(--color-border)' }}>
                            <div>
                                <h2 className="text-muted uppercase text-sm font-bold tracking-wide">Overall Score</h2>
                                <div className="flex items-baseline gap-4 mt-2">
                                    <span className="text-5xl font-bold text-primary" style={{ color: 'var(--color-primary)' }}>{student.readinessScore}</span>
                                    <span className="text-muted">/ 100</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <h2 className="text-muted uppercase text-sm font-bold tracking-wide mb-2">Readiness Level</h2>
                                <ReadinessBadge status={student.readinessLevel} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h3 className="font-bold mb-4 flex items-center gap-2">
                                    <AlertTriangle className={student.gpa < 3.0 ? "text-danger" : "text-muted"} size={20} />
                                    Academic Performance
                                </h3>
                                <div className="flex justify-between items-center p-3 bg-gray-50 rounded mb-2">
                                    <span>GPA</span>
                                    <span className="font-bold">{student.gpa}</span>
                                </div>
                                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600"
                                        style={{ width: `${(student.gpa / 4) * 100}%`, backgroundColor: 'var(--color-primary)' }}
                                    />
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold mb-4 flex items-center gap-2">
                                    <CheckCircle className={student.attendance < 75 ? "text-danger" : "text-success"} size={20} />
                                    Attendance Record
                                </h3>
                                <div className="flex justify-between items-center p-3 bg-gray-50 rounded mb-2">
                                    <span>Attendance Rate</span>
                                    <span className="font-bold">{student.attendance}%</span>
                                </div>
                                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className="h-full"
                                        style={{
                                            width: `${student.attendance}%`,
                                            backgroundColor: student.attendance < 75 ? 'var(--color-danger)' : 'var(--color-accent)'
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="mb-8 h-96">
                        <ChartComponent data={student.history} title="Academic Progress History" />
                    </section>

                    <section className="card bg-gray-50 border-none">
                        <h3 className="font-bold mb-4">Instructor Comments</h3>
                        <p className="text-muted italic">
                            "Student shows strong potential but needs to improve attendance in morning classes.
                            Academic performance in non-core subjects is excellent."
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default ReadinessReport;
