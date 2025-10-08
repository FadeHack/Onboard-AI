// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [backendStatus, setBackendStatus] = useState('loading...');

  useEffect(() => {
    // The URL for the backend API endpoint.
    // The browser can access it via localhost because Docker maps the container's port.
    const apiUrl = 'http://localhost:8000/api/v1/health';

    axios.get(apiUrl)
      .then(response => {
        // On success, update the state with the message from the backend
        setBackendStatus(response.data.status);
      })
      .catch(error => {
        // On failure, display an error message
        console.error("Error fetching data from backend:", error);
        setBackendStatus('error');
      });
  }, []); // The empty array ensures this effect runs only once

  return (
    <>
      <h1>OnboardAI</h1>
      <h2>Backend Status: <span style={{ color: backendStatus === 'ok' ? 'green' : 'red' }}>{backendStatus}</span></h2>
    </>
  );
}

export default App;