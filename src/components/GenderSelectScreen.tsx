import { useState } from 'react'
import styles from './GenderSelectScreen.module.css'
import registerBg from '../assets/images/RegisterBG.png'
import boyImage from '../assets/images/boy.png'
import girlImage from '../assets/images/girl.png'
import nextBtn from '../assets/images/NextBtn.png'

interface GenderSelectScreenProps {
  onSelect: (gender: 'boy' | 'girl', name: string) => void
  onBack: () => void
}

function GenderSelectScreen({ onSelect, onBack }: GenderSelectScreenProps) {
  const [selected, setSelected] = useState<'boy' | 'girl' | null>(null)
  const [phase, setPhase] = useState<'gender' | 'name'>('gender')
  const [playerName, setPlayerName] = useState('')

  const handleGenderConfirm = () => {
    if (selected) {
      setPhase('name')
    }
  }

  const handleNameConfirm = () => {
    if (selected && playerName.trim()) {
      onSelect(selected, playerName.trim())
    }
  }

  const handleBackFromName = () => {
    setPhase('gender')
  }

  // Name input phase
  if (phase === 'name' && selected) {
    return (
      <div className={styles.container}>
        {/* Background */}
        <img 
          src={registerBg} 
          alt="Ranch Background" 
          className={styles.background}
        />
        
        {/* Back button */}
        <button className={styles.backButton} onClick={handleBackFromName}>
          ← Back
        </button>
        
        {/* Content */}
        <div className={styles.content}>
          <h1 className={styles.title}>Choose Your Character</h1>
          <p className={styles.subtitle}>Who will run the ranch?</p>
          
          {/* Selected character card - enlarged with animation */}
          <div className={styles.selectedCharacterCard}>
            <div className={styles.selectedImageWrapper}>
              <img 
                src={selected === 'boy' ? boyImage : girlImage} 
                alt={selected === 'boy' ? 'Boy' : 'Girl'} 
                className={styles.selectedCharacterImage} 
              />
            </div>
            <span className={styles.namePromptLabel}>
              {selected === 'boy' ? 'His' : 'Her'} name
            </span>
          </div>
          
          {/* Name input */}
          <input
            type="text"
            className={styles.nameInput}
            placeholder="Enter name..."
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            maxLength={20}
            autoFocus
          />
          
          {/* Confirm button */}
          <button 
            className={`${styles.confirmButton} ${styles.confirmButtonAnimated}`}
            onClick={handleNameConfirm}
            disabled={!playerName.trim()}
            aria-label="Next"
          >
            <img src={nextBtn} alt="Next" className={styles.confirmButtonImage} />
          </button>
        </div>
      </div>
    )
  }

  // Gender selection phase
  return (
    <div className={styles.container}>
      {/* Background */}
      <img 
        src={registerBg} 
        alt="Ranch Background" 
        className={styles.background}
      />
      
      {/* Back button */}
      <button className={styles.backButton} onClick={onBack}>
        ← Back
      </button>
      
      {/* Content */}
      <div className={styles.content}>
        <h1 className={styles.title}>Choose Your Character</h1>
        <p className={styles.subtitle}>Who will run the ranch?</p>
        
        {/* Character selection */}
        <div className={styles.charactersContainer}>
          {/* Boy option */}
          <button 
            className={`${styles.characterCard} ${selected === 'boy' ? styles.selected : ''}`}
            onClick={() => setSelected('boy')}
          >
            <div className={styles.characterImageWrapper}>
              <img src={boyImage} alt="Boy" className={styles.characterImage} />
            </div>
            <span className={styles.characterLabel}>Boy</span>
          </button>
          
          {/* Girl option */}
          <button 
            className={`${styles.characterCard} ${selected === 'girl' ? styles.selected : ''}`}
            onClick={() => setSelected('girl')}
          >
            <div className={styles.characterImageWrapper}>
              <img src={girlImage} alt="Girl" className={styles.characterImage} />
            </div>
            <span className={styles.characterLabel}>Girl</span>
          </button>
        </div>
        
        {/* Confirm button */}
        <button 
          className={styles.confirmButton}
          onClick={handleGenderConfirm}
          disabled={!selected}
          aria-label="Next"
        >
          <img src={nextBtn} alt="Next" className={styles.confirmButtonImage} />
        </button>
      </div>
    </div>
  )
}

export default GenderSelectScreen
