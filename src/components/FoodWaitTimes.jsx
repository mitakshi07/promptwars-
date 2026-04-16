import React, { useState } from 'react';
import { Utensils, ShoppingBag } from 'lucide-react';

export default function FoodWaitTimes({ foodOutlets }) {
  const [ordered, setOrdered] = useState(null);

  const getStatusColor = (status) => {
    switch(status) {
      case 'normal': return 'var(--status-green)';
      case 'busy': return 'var(--status-yellow)';
      case 'very-busy': return 'var(--status-red)';
      default: return 'var(--status-green)';
    }
  };

  const handlePreOrder = (id) => {
    setOrdered(id);
    alert('Mock Pre-order placed successfully from your seat!');
    setTimeout(() => setOrdered(null), 3000);
  };

  return (
    <div className="glass-panel animate-fade-in">
      <h2 className="section-header">
        <Utensils size={24} /> Food Court Live Tracker
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
        Live queues updated based on foot traffic. Order to your seat!
      </p>

      <div className="grid-2">
        {foodOutlets.map(outlet => (
          <div key={outlet.id} style={{
            background: 'var(--bg-color)',
            border: `1px solid var(--panel-border)`,
            borderRadius: '12px',
            padding: '16px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '1.05rem', display: 'flex', alignItems: 'center' }}>
                <span className={`status-indicator status-${getStatusColor(outlet.status) === 'var(--status-green)' ? 'green' : getStatusColor(outlet.status) === 'var(--status-yellow)' ? 'yellow' : 'red'}`} />
                {outlet.name}
              </h3>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: getStatusColor(outlet.status) }}>
                  {outlet.waitMin}m
                </span>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>wait time</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Queue: {outlet.queue} people
              </span>
              <button 
                className="btn-primary" 
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                onClick={() => handlePreOrder(outlet.id)}
              >
                {ordered === outlet.id ? 'Ordered!' : <><ShoppingBag size={14} /> Pre-order</>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
