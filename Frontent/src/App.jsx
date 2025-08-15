import { useState } from 'react'

import './App.css'
import AuthForm  from './Components/AutForm'
import ProtectedData from './Components/ProtectedData';

function App() {
  const [token, setToken] = useState(null);


  return (
    <>
      <h1>MERN JWT Auth Demo</h1>
      {!token ? <AuthForm setToken={setToken} /> : <ProtectedData token={token} />}

    </>
  )
}

export default App
