import React, { useEffect, useState } from 'react';
import './index.css';
import { subscribeToVenueData } from './services/mockEngine';
import VenueStatus from './components/VenueStatus';
import MovieTimelineSync from './components/MovieTimelineSync';
import FoodWaitTimes from './components/FoodWaitTimes';
import WashroomTracker from './components/WashroomTracker';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToVenueData((newData) => {
      setData(newData);
    });
    return () => unsubscribe();
  }, []);

  if (!data) return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--accent-color)' }}>
      <h2>Initializing Venue Link...</h2>
    </div>
  );

  return (
    <div className="app-container">
      <header style={{ textAlign: 'center', padding: '20px 0', borderBottom: '1px solid var(--panel-border)', marginBottom: '10px' }}>
        <h1 style={{ color: 'var(--accent-color)', fontSize: '2.5rem', marginBottom: '8px' }}>NEON CINEMA</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome to the next-gen stadium experience.</p>
      </header>

      <VenueStatus venue={data.venue} />
      
      <MovieTimelineSync movies={data.movies} />
      
      <FoodWaitTimes foodOutlets={data.foodOutlets} />
      
      <WashroomTracker washrooms={data.washrooms} />

      <footer style={{ textAlign: 'center', padding: '30px 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        <p>Dynamic data updates every 10 seconds.</p>
        <p>Built with Google Antigravity</p>
      </footer>
    </div>
  );
}

export default App;
