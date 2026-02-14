import { Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import ReadinessBadge from './ReadinessBadge';

const StudentTable = ({ students }) => {
    return (
        <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Name</th>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Department</th>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Year</th>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>GPA</th>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Att. %</th>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Readiness</th>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Status</th>
                        <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr
                            key={student.id}
                            style={{
                                borderBottom: '1px solid var(--color-border)',
                                backgroundColor: student.readinessLevel === 'At Risk' ? '#FEF2F2' : 'transparent'
                            }}
                        >
                            <td style={{ padding: '1rem', fontWeight: '500' }}>{student.name}</td>
                            <td style={{ padding: '1rem' }}>{student.department}</td>
                            <td style={{ padding: '1rem' }}>{student.year}</td>
                            <td style={{ padding: '1rem' }}>{student.gpa}</td>
                            <td style={{ padding: '1rem' }}>{student.attendance}%</td>
                            <td style={{ padding: '1rem' }}>{student.readinessScore}</td>
                            <td style={{ padding: '1rem' }}>
                                <ReadinessBadge status={student.readinessLevel} />
                            </td>
                            <td style={{ padding: '1rem' }}>
                                <Link to={`/readiness-report/${student.id}`} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem' }}>
                                    <Eye size={16} />
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentTable;
