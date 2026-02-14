import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, User, Settings } from 'lucide-react';

const Sidebar = ({ role }) => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const linkStyle = (path) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius-md)',
        color: isActive(path) ? 'var(--color-primary)' : 'var(--color-text-main)',
        backgroundColor: isActive(path) ? 'var(--color-bg)' : 'transparent',
        fontWeight: isActive(path) ? '600' : '400',
        marginBottom: '0.5rem',
        transition: 'all 0.2s'
    });

    return (
        <aside style={{
            width: '250px',
            backgroundColor: 'var(--color-surface)',
            borderRight: '1px solid var(--color-border)',
            padding: '1.5rem',
            height: 'calc(100vh - 64px)', // Adjust based on navbar height
            position: 'sticky',
            top: '0'
        }}>
            <div className="flex flex-col">
                {role === 'student' && (
                    <>
                        <Link to="/student-dashboard" style={linkStyle('/student-dashboard')}>
                            <LayoutDashboard size={20} />
                            Dashboard
                        </Link>
                        <Link to="/readiness-report" style={linkStyle('/readiness-report')}>
                            <FileText size={20} />
                            Readiness Report
                        </Link>
                    </>
                )}

                {role === 'faculty' && (
                    <>
                        <Link to="/faculty-dashboard" style={linkStyle('/faculty-dashboard')}>
                            <User size={20} />
                            Students
                        </Link>
                    </>
                )}

                {role === 'admin' && (
                    <>
                        <Link to="/admin-dashboard" style={linkStyle('/admin-dashboard')}>
                            <Settings size={20} />
                            Admin
                        </Link>
                    </>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
