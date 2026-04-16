import React from 'react';
import { Clock, Info } from 'lucide-react';

export default function VenueStatus({ venue }) {
  const { hours, closingMinutes } = venue;
  
  const formatCountdown = (mins) => {
    if (mins <= 0) return 'Closed';
    const h = Math.floor(mins / 60);
    const m = Math.floor(mins % 60);
    if (h > 0) return `${h}h ${m}m until close`;
    return `${m}m until close`;
  };

  const isUrgent = closingMinutes < 30;

  return (
    <div className="glass-panel" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Clock color={isUrgent ? 'var(--status-red)' : 'var(--accent-color)'} />
        <div>
          <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Venue Status</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Hours: {hours.open} - {hours.close}
          </p>
        </div>
      </div>
      
      <div style={{ textAlign: 'right' }}>
        <div 
          style={{ 
            fontSize: '1.2rem', 
            fontWeight: '600',
            color: isUrgent ? 'var(--status-red)' : 'var(--text-primary)',
            animation: isUrgent ? 'pulse 2s infinite' : 'none'
          }}
        >
          {formatCountdown(closingMinutes)}
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
          <Info size={12} /> Last order in {Math.max(0, Math.floor(closingMinutes - 15))}m
        </div>
      </div>
    </div>
  );
}
