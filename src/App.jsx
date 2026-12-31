import { useState, useEffect } from 'react'

import './App.css'
import Register from './features/auth/pages/Register';

function App() {
  const [message, setMessage] = useState(null)
  const [error, setError] = useState('')

  const [isLoading, setIsLoading] = useState(false)

  const getData = async (signal) => {
    setIsLoading(true);
    setError('')
    try {
      const res = await fetch('http://localhost:5001/', { signal: signal });
      if (!res.ok) {
        throw new Error(res.status + 'request failed')
      }
      const data = await res.json();
      setMessage(data);

    } catch (er) {
      if (er.name === 'AbortError') {
        return
      }
      setError(er.message)
    } finally {
      if (!signal.aborted) {
        setIsLoading(false);
      }
    }

  }

  useEffect(() => {
    const controller = new AbortController();
    getData(controller.signal)
    // fetch('http://localhost:5001').then(
    //   res=> res.json()).then(data=> setMessage(data))
    return () => {
      controller.abort()
    }
  }, [])
  return (
    <>
      {isLoading ? 'loading' : ''}
      <h1>Heelo {message?.name}</h1>
      <p>{error}</p>
      <Register />
    </>
  )
}

export default App
