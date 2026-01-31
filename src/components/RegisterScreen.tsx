import { useState } from 'react'
import styles from './RegisterScreen.module.css'
import registerBg from '../assets/images/RegisterBG.png'
import registerBtn from '../assets/images/RegisterBtn.png'

interface RegisterScreenProps {
  onRegister: () => void
  onBack: () => void
}

function RegisterScreen({ onRegister, onBack }: RegisterScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [codeSent, setCodeSent] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const handleSendCode = () => {
    if (phoneNumber.length < 10) {
      alert('Please enter a valid phone number')
      return
    }
    
    // Generate mock verification code (6 digits)
    const mockCode = Math.floor(100000 + Math.random() * 900000).toString()
    
    // Simulate sending verification code
    setCodeSent(true)
    setCountdown(60)
    
    // Auto-fill the verification code after a short delay (simulating receiving SMS)
    setTimeout(() => {
      setVerificationCode(mockCode)
    }, 1500)
    
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleRegister = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      alert('Please enter a valid phone number')
      return
    }
    if (!verificationCode || verificationCode.length < 4) {
      alert('Please enter the verification code')
      return
    }
    
    // Simulate registration success
    onRegister()
  }

  return (
    <div className={styles.container}>
      {/* Background */}
      <img 
        src={registerBg} 
        alt="Ranch Porch View" 
        className={styles.background}
      />
      
      {/* Back button */}
      <button className={styles.backButton} onClick={onBack}>
        ← Back
      </button>
      
      {/* Registration form */}
      <div className={styles.formContainer}>
        <h1 className={styles.title}>Welcome to HorseHeave</h1>
        <p className={styles.subtitle}>Register to start your journey</p>
        
        {/* Phone number input */}
        <div className={styles.inputGroup}>
          <label className={styles.label}>Phone Number</label>
          <div className={styles.phoneInputRow}>
            <input
              type="tel"
              className={styles.input}
              placeholder="Enter your phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
              maxLength={15}
            />
            <button 
              className={styles.sendCodeButton}
              onClick={handleSendCode}
              disabled={countdown > 0}
            >
              {countdown > 0 ? `${countdown}s` : 'Send Code'}
            </button>
          </div>
        </div>
        
        {/* Verification code input */}
        <div className={styles.inputGroup}>
          <label className={styles.label}>Verification Code</label>
          <input
            type="text"
            className={styles.input}
            placeholder="Enter verification code"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
            maxLength={6}
          />
          {codeSent && (
            <p className={styles.hint}>A verification code has been sent to your phone</p>
          )}
        </div>
        
        {/* Register button */}
        <button 
          className={styles.registerButton}
          onClick={handleRegister}
          aria-label="Register"
        >
          <img 
            src={registerBtn} 
            alt="Register" 
            className={styles.registerButtonImage}
          />
        </button>
      </div>
    </div>
  )
}

export default RegisterScreen
