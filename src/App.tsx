import { useState } from 'react'
import LaunchScreen from './components/LaunchScreen'
import RegisterScreen from './components/RegisterScreen'
import GenderSelectScreen from './components/GenderSelectScreen'
import EnvelopScreen from './components/EnvelopScreen'

function App() {
  const [currentScreen, setCurrentScreen] = useState<'launch' | 'register' | 'genderSelect' | 'intro' | 'game' | 'credits'>('launch')
  const [playerGender, setPlayerGender] = useState<'boy' | 'girl' | null>(null)
  const [playerName, setPlayerName] = useState<string>('')

  const handleStart = () => {
    setCurrentScreen('register')
  }

  const handleRegister = () => {
    setCurrentScreen('genderSelect')
  }

  const handleGenderSelect = (gender: 'boy' | 'girl', name: string) => {
    setPlayerGender(gender)
    setPlayerName(name)
    setCurrentScreen('intro')
  }

  const handleIntroNext = () => {
    setCurrentScreen('game')
  }

  const handleCredits = () => {
    setCurrentScreen('credits')
  }

  const handleBack = () => {
    setCurrentScreen('launch')
  }

  const handleBackToRegister = () => {
    setCurrentScreen('register')
  }

  if (currentScreen === 'launch') {
    return <LaunchScreen onStart={handleStart} onCredits={handleCredits} />
  }

  if (currentScreen === 'register') {
    return <RegisterScreen onRegister={handleRegister} onBack={handleBack} />
  }

  if (currentScreen === 'genderSelect') {
    return <GenderSelectScreen onSelect={handleGenderSelect} onBack={handleBackToRegister} />
  }

  if (currentScreen === 'intro') {
    return (
      <EnvelopScreen 
        playerName={playerName} 
        playerGender={playerGender!} 
        onNext={handleIntroNext} 
      />
    )
  }

  if (currentScreen === 'credits') {
    return (
      <div style={{ 
        width: '100%', 
        height: '100%', 
        background: '#2a1810',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#f5deb3'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Credits</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Cayla Presents 2026</p>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Made with love for horses</p>
        <button 
          onClick={handleBack}
          style={{
            padding: '1rem 2rem',
            fontSize: '1.2rem',
            background: '#8b4513',
            border: '3px solid #5c3317',
            borderRadius: '8px',
            color: '#f5deb3',
            cursor: 'pointer'
          }}
        >
          Back
        </button>
      </div>
    )
  }

  // Game screen placeholder
  return (
    <div style={{ 
      width: '100%', 
      height: '100%', 
      background: '#87ceeb',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <h1>Game Screen</h1>
      <p>Welcome, {playerName}!</p>
      <p>{playerGender === 'boy' ? 'Cowboy' : 'Cowgirl'} of HorseHeave Ranch</p>
      <p>Coming soon...</p>
      <button 
        onClick={handleBack}
        style={{
          marginTop: '2rem',
          padding: '1rem 2rem',
          fontSize: '1.2rem',
          cursor: 'pointer'
        }}
      >
        Back to Menu
      </button>
    </div>
  )
}

export default App
