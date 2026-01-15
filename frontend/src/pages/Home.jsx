import { useEffect, useState } from 'react';
import { getHealthStatus } from '../services/api';

const Home = () => {
  const [status, setStatus] = useState('Loading...');

  useEffect(() => {
    getHealthStatus()
      .then(data => setStatus(data.status))
      .catch(() => setStatus('Backend not reachable ❌'));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">{status}</h1>
    </div>
  );
};

export default Home;
