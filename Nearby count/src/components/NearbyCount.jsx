import React, { useState, useEffect } from 'react';
import useGeolocation from '../hooks/useGeolocation';
import getNearbyItems from '../utils/getNearbyItems';

const NearbyCount = ({ items = [], radiusKm = 2 }) => {
  const { coords, error, loading } = useGeolocation();
  const [nearbyCount, setNearbyCount] = useState(0);

  useEffect(() => {
    if (coords && items.length > 0) {
      const nearby = getNearbyItems(items, coords, radiusKm);
      setNearbyCount(nearby.length);
    } else {
      setNearbyCount(0);
    }
  }, [coords, items, radiusKm]);

  const styles = {
    card: {
      padding: '16px',
      borderRadius: '8px',
      backgroundColor: '#f9fafb',
      border: '1px solid #e5e7eb',
      textAlign: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    number: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    label: {
      fontSize: '0.875rem',
      color: '#6b7280',
      margin: '4px 0 0 0'
    },
    text: {
      fontSize: '0.875rem',
      color: '#4b5563',
      margin: 0
    }
  };

  if (loading) return <div style={styles.card}><p style={styles.text}>Locating you...</p></div>;
  if (error) return <div style={styles.card}><p style={styles.text}>Enable location to see nearby count</p></div>;

  return (
    <div style={styles.card}>
      <h2 style={styles.number}>{nearbyCount}</h2>
      <p style={styles.label}>donations within {radiusKm}km of you</p>
    </div>
  );
};

export default NearbyCount;
