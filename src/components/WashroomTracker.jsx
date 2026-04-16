import React, { useState } from 'react';
import { MapPin, BellRing } from 'lucide-react';

export default function WashroomTracker({ washrooms }) {
  const [notifyQueue, setNotifyQueue] = useState(null);

  const getStatusColor = (status) => {
    switch(status) {
      case 'green': return 'var(--status-green)';
      case 'yellow': return 'var(--status-yellow)';
      case 'red': return 'var(--status-red)';
      default: return 'var(--status-green)';
    }
  };

  const notifyMe = (id) => {
    if ("Notification" in window && Notification.permission !== "denied") {
      Notification.requestPermission();
    }
    setNotifyQueue(id);
    alert('Will notify you when wait drops below 5 mins!');
  };

  return (
    <div className="glass-panel animate-fade-in">
      <h2 className="section-header">
        <MapPin size={24} /> Washroom Availability
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
        Real-time occupancy tracking to help you avoid the lines.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px' }}>
        {washrooms.map(wr => (
          <div key={wr.id} style={{
            background: 'var(--bg-color)',
            borderLeft: `4px solid ${getStatusColor(wr.status)}`,
            borderRadius: '8px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>{wr.location}</h4>
                <span className={`status-indicator status-${wr.status}`} />
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Occupancy: {wr.occupied} / {wr.capacity}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                {wr.waitMin > 0 ? (
                  <span style={{ color: 'var(--status-red)', fontWeight: 'bold' }}>~{wr.waitMin}m wait</span>
                ) : (
                  <span style={{ color: 'var(--status-green)' }}>No wait</span>
                )}
              </div>
              
              {wr.waitMin >= 5 && (
                <button 
                  className="btn-outline" 
                  style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'flex', gap: '4px', alignItems: 'center' }}
                  onClick={() => notifyMe(wr.id)}
                >
                  {notifyQueue === wr.id ? 'Tracking...' : <><BellRing size={12}/> Notify</>}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
