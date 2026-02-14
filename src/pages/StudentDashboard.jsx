import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import ChartComponent from '../components/ChartComponent';
import ReadinessBadge from '../components/ReadinessBadge';
import { GraduationCap, Percent, TrendingUp, AlertCircle } from 'lucide-react';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await api.getStudentProfile(user.id);
                setStudent(data);
            } catch (error) {
                console.error('Failed to fetch student data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user]);

    if (loading) {
        return <div className="text-center p-8">Loading dashboard...</div>;
    }

    if (!student) {
        return <div className="text-center p-8">Unable to load student profile.</div>;
    }

    return (
        <div className="flex">
            <Sidebar role="student" />

            <main className="flex-1 p-8" style={{ backgroundColor: 'var(--color-bg)', minHeight: 'calc(100vh - 64px)' }}>
                <div className="mb-6">
                    <h1 className="text-xl font-bold">Hello, {student.name}</h1>
                    <p className="text-muted">Here is your academic readiness overview.</p>
                </div>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                    <DashboardCard
                        title="Current GPA"
                        value={student.gpa}
                        icon={GraduationCap}
                        color="#DBEAFE"
                        trend={{ value: '+0.2', isPositive: true }}
                    />
                    <DashboardCard
                        title="Attendance"
                        value={`${student.attendance}%`}
                        icon={Percent}
                        color="#DCFCE7"
                        trend={{ value: '+2%', isPositive: true }}
                    />
                    <DashboardCard
                        title="Readiness Score"
                        value={student.readinessScore}
                        icon={TrendingUp}
                        color="#FEF3C7"
                    />
                    <div className="card flex flex-col justify-center items-center">
                        <h3 className="text-sm text-muted mb-2">Readiness Level</h3>
                        <ReadinessBadge status={student.readinessLevel} />
                    </div>
                </div>

                {/* Main Content Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>

                    {/* Chart Section */}
                    <div>
                        <ChartComponent data={student.history} title="GPA Trend" />

                        <div className="card mt-6">
                            <h3 className="text-lg font-bold mb-4">Current Semester Courses</h3>
                            <table style={{ width: '100%', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                                        <th className="p-2 text-sm text-muted">Course</th>
                                        <th className="p-2 text-sm text-muted">Grade</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {student.courses.map((course, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                            <td className="p-2 font-medium">{course.name}</td>
                                            <td className="p-2">{course.grade}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recommendations / Sidebar Content */}
                    <div className="flex flex-col gap-6">
                        <div className="card" style={{ backgroundColor: 'var(--color-surface)', height: 'fit-content' }}>
                            <h3 className="text-lg font-bold mb-4">Risk Analysis</h3>
                            {student.riskFactors.length > 0 ? (
                                <ul className="flex flex-col gap-2">
                                    {student.riskFactors.map((risk, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-danger)' }}>
                                            <AlertCircle size={16} />
                                            {risk}
                                        </li>
                                    ))}
                                    <li className="mt-4 text-sm text-muted">
                                        We recommend scheduling a meeting with your advisor.
                                    </li>
                                </ul>
                            ) : (
                                <p className="text-sm text-muted">Great job! No significant risk factors identified.</p>
                            )}
                        </div>

                        <div className="card">
                            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                            <div className="flex flex-col gap-2">
                                <button className="btn btn-primary w-full text-sm">Download Transcript</button>
                                <button className="btn btn-outline w-full text-sm">Contact Advisor</button>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
