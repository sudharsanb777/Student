import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, GraduationCap } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar" style={{
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            padding: '1rem',
            boxShadow: 'var(--shadow-md)'
        }}>
            <div className="container flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2" style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>
                    <GraduationCap size={28} />
                    <span>SARA</span>
                </Link>

                {user ? (
                    <div className="flex items-center gap-4">
                        <span className="text-sm">Welcome, {user.name} ({user.role})</span>
                        <button
                            onClick={handleLogout}
                            className="btn btn-outline"
                            style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)', padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}
                        >
                            <LogOut size={16} style={{ marginRight: '0.5rem' }} />
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex gap-4">
                        <Link to="/login" style={{ color: 'white', textDecoration: 'underline' }}>Login</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
