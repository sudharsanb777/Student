import React from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { Users, Settings, Database, Activity } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useAuth();

    const stats = [
        { title: 'Total Users', value: '1,240', icon: Users, color: '#DBEAFE' },
        { title: 'System Health', value: '98%', icon: Activity, color: '#DCFCE7' },
        { title: 'Database Size', value: '4.2 GB', icon: Database, color: '#FEF3C7' },
    ];

    return (
        <div className="flex">
            <Sidebar role="admin" />

            <main className="flex-1 p-8" style={{ backgroundColor: 'var(--color-bg)', minHeight: 'calc(100vh - 64px)' }}>
                <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-muted mb-8">System management and configurations.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    {stats.map((stat, idx) => (
                        <div key={idx} className="card flex items-center gap-4">
                            <div style={{ padding: '1rem', borderRadius: '50%', backgroundColor: stat.color }}>
                                <stat.icon size={24} className="text-gray-700" />
                            </div>
                            <div>
                                <p className="text-muted text-sm">{stat.title}</p>
                                <p className="text-xl font-bold">{stat.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="card">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Settings size={20} />
                        System Configuration
                    </h2>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-3 border-b" style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <div>
                                <h3 className="font-medium">Registration Access</h3>
                                <p className="text-sm text-muted">Allow new students to register</p>
                            </div>
                            <button className="btn btn-outline text-sm">Enabled</button>
                        </div>

                        <div className="flex justify-between items-center py-3 border-b" style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <div>
                                <h3 className="font-medium">Maintenance Mode</h3>
                                <p className="text-sm text-muted">Take the system offline for updates</p>
                            </div>
                            <button className="btn btn-outline text-sm" style={{ borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }}>Disabled</button>
                        </div>

                        <div className="flex justify-between items-center py-3">
                            <div>
                                <h3 className="font-medium">Data Backup</h3>
                                <p className="text-sm text-muted">Last backup: 2 hours ago</p>
                            </div>
                            <button className="btn btn-primary text-sm">Run Backup Now</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
