// mockEngine.js generates realistic fake data for the venue
// and provides a polling mechanism for the React frontend.

function generateInitialData() {
  return {
    venue: {
      hours: { open: '09:00', close: '24:00' },
      isPeak: true,
      closingMinutes: 120, // dynamically changing
    },
    movies: [
      { id: 'm1', title: 'Cosmic Horizons 3D', time: '19:30', status: 'About to Start', minutesUntil: 12, screen: 'IMAX 1' },
      { id: 'm2', title: 'The Silent Code', time: '19:45', status: 'Seating', minutesUntil: 27, screen: 'Screen 4' },
      { id: 'm3', title: 'Neon Nights', time: '20:15', status: 'Upcoming', minutesUntil: 57, screen: 'Screen 2' },
    ],
    foodOutlets: [
      { id: 'f1', name: 'Pizza Station', waitMin: 12, queue: 8, status: 'busy' },
      { id: 'f2', name: 'Burger Joint', waitMin: 18, queue: 15, status: 'very-busy' },
      { id: 'f3', name: 'Popcorn & Soda', waitMin: 4, queue: 3, status: 'normal' },
      { id: 'f4', name: 'Nacho Stand', waitMin: 7, queue: 5, status: 'normal' },
    ],
    washrooms: [
      { id: 'w1', location: 'Near IMAX', status: 'red', waitMin: 6, capacity: 10, occupied: 10 },
      { id: 'w2', location: 'Near Screen 4', status: 'yellow', waitMin: 3, capacity: 8, occupied: 6 },
      { id: 'w3', location: 'Food Court Level', status: 'green', waitMin: 0, capacity: 15, occupied: 5 },
      { id: 'w4', location: 'Entrance Lobby', status: 'green', waitMin: 0, capacity: 20, occupied: 4 },
    ]
  };
}

let currentData = generateInitialData();

export const subscribeToVenueData = (callback) => {
  // Fire initially
  callback(currentData);

  // Poll every 10 seconds
  const interval = setInterval(() => {
    currentData = {
      ...currentData,
      foodOutlets: currentData.foodOutlets.map(outlet => {
        // Randomly fluctuate queue by -2 to +2
        let shift = Math.floor(Math.random() * 5) - 2;
        let newQueue = Math.max(0, outlet.queue + shift);
        let waitMin = Math.round(newQueue * 1.5);
        let status = waitMin < 8 ? 'normal' : waitMin < 15 ? 'busy' : 'very-busy';
        return { ...outlet, queue: newQueue, waitMin, status };
      }),
      washrooms: currentData.washrooms.map(wr => {
        let shift = Math.floor(Math.random() * 3) - 1;
        let newOccupied = Math.max(0, Math.min(wr.capacity, wr.occupied + shift));
        let occupancyRate = newOccupied / wr.capacity;
        let status = occupancyRate < 0.6 ? 'green' : occupancyRate < 0.9 ? 'yellow' : 'red';
        let waitMin = occupancyRate < 0.8 ? 0 : Math.round((newOccupied - wr.capacity) + 3);
        if(waitMin < 0) waitMin = 0;
        return { ...wr, occupied: newOccupied, status, waitMin };
      }),
      movies: currentData.movies.map(m => {
        let newMins = Math.max(-10, m.minutesUntil - 0.166); // drops ~1 min every 6 polls (60s)
        let status = newMins < -5 ? 'Started' : newMins <= 5 ? 'Final Call' : newMins <= 15 ? 'About to Start' : 'Seating';
        return { ...m, minutesUntil: newMins, status };
      }),
      venue: {
        ...currentData.venue,
        closingMinutes: Math.max(0, currentData.venue.closingMinutes - 0.166)
      }
    };
    callback({...currentData});
  }, 10000); // 10s updates

  return () => clearInterval(interval);
};
