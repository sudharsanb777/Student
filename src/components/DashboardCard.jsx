const DashboardCard = ({ title, value, icon: Icon, trend, color }) => {
    return (
        <div className="card flex flex-col justify-between" style={{ minHeight: '140px' }}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-muted text-sm" style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{title}</h3>
                    <p className="text-xl font-bold" style={{ fontSize: '1.75rem' }}>{value}</p>
                </div>
                {Icon && (
                    <div style={{
                        padding: '0.75rem',
                        borderRadius: '50%',
                        backgroundColor: color || 'var(--color-bg)',
                        color: 'var(--color-primary-dark)'
                    }}>
                        <Icon size={24} />
                    </div>
                )}
            </div>

            {trend && (
                <div className="flex items-center gap-2 mt-4 text-sm">
                    <span style={{
                        color: trend.isPositive ? 'var(--color-accent)' : 'var(--color-danger)',
                        fontWeight: '600'
                    }}>
                        {trend.value}
                    </span>
                    <span className="text-muted">vs last semester</span>
                </div>
            )}
        </div>
    );
};

export default DashboardCard;
