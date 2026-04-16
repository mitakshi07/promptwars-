import React, { useState } from 'react';
import { Ticket, Bell, Film } from 'lucide-react';

export default function MovieTimelineSync({ movies }) {
  const [syncedTicket, setSyncedTicket] = useState(null);

  const handleSync = (mId) => {
    setSyncedTicket(mId);
    // Simulate push notification logic
    if ("Notification" in window && Notification.permission !== "denied") {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          new Notification("Ticket Synced!", { body: "We'll notify you 15m and 5m before the movie starts." });
        }
      });
    } else {
      alert("Ticket Synced! (Push notifications mocked)");
    }
  };

  return (
    <div className="glass-panel animate-fade-in">
      <h2 className="section-header">
        <Film size={24} /> Movie Timeline Sync
      </h2>
      
      {!syncedTicket ? (
        <>
          <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>Sync your ticket for a personalized timeline and reminders.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {movies.map(movie => (
              <div key={movie.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1rem' }}>{movie.title} • {movie.screen}</h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{movie.time} • Starts in {Math.round(movie.minutesUntil)} mins</span>
                </div>
                <button className="btn-outline" onClick={() => handleSync(movie.id)}>
                  Sync Ticket
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <Ticket size={48} color="var(--accent-color)" style={{ marginBottom: '16px' }} />
          <h3 style={{ marginBottom: '8px' }}>Ticket Synced Successfully!</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Your personalized itinerary is ready. We'll track your timing.
          </p>
          
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px', textAlign: 'left' }}>
            {movies.filter(m => m.id === syncedTicket).map(movie => (
              <div key={movie.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <strong>{movie.title} - {movie.screen}</strong>
                  <span style={{ color: 'var(--accent-color)' }}>{movie.status}</span>
                </div>
                
                <div style={{ position: 'relative', borderLeft: '2px solid var(--panel-border)', paddingLeft: '16px', marginLeft: '8px' }}>
                  <div style={{ position: 'absolute', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-color)', left: '-6px', top: '0' }} />
                  <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem' }}>Now: Relax in the lounge or grab food.</p>
                  
                  {movie.minutesUntil > 15 && (
                    <>
                      <div style={{ position: 'absolute', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--text-secondary)', left: '-6px', top: '40px' }} />
                      <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>In {Math.max(0, Math.round(movie.minutesUntil - 15))} mins: 15m Reminder</p>
                    </>
                  )}
                  
                  <div style={{ position: 'absolute', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--status-red)', left: '-6px', bottom: '0' }} />
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>In {Math.max(0, Math.round(movie.minutesUntil))} mins: Movie Starts</p>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-outline" style={{ marginTop: '20px' }} onClick={() => setSyncedTicket(null)}>Change Ticket</button>
        </div>
      )}
    </div>
  );
}
