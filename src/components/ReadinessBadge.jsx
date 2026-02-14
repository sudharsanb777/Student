const ReadinessBadge = ({ status }) => {
    let bgColor = 'var(--color-bg)';
    let textColor = 'var(--color-text-main)';

    // status can be "Ready", "Moderate", "At Risk"
    switch (status?.toLowerCase()) {
        case 'ready':
            bgColor = '#DCFCE7'; // Green-100
            textColor = '#166534'; // Green-800
            break;
        case 'moderate':
            bgColor = '#FEF3C7'; // Yellow-100
            textColor = '#92400E'; // Yellow-800
            break;
        case 'at risk':
            bgColor = '#FEE2E2'; // Red-100
            textColor = '#991B1B'; // Red-800
            break;
        default:
            break;
    }

    return (
        <span style={{
            display: 'inline-block',
            padding: '0.25rem 0.75rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.75rem',
            fontWeight: '600',
            backgroundColor: bgColor,
            color: textColor,
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        }}>
            {status}
        </span>
    );
};

export default ReadinessBadge;
