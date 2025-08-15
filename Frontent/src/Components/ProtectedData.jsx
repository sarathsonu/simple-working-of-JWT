import React, { useState } from 'react';
import axios from 'axios';

const ProtectedData = ({ token }) => {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/protected/data', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(res.data);
    } catch (err) {
      setData({ error: err.response?.data?.error || 'Error fetching data' });
    }
  };

  return (
    <div>
      <button onClick={fetchData}>Get Protected Data</button>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default ProtectedData;