import styles from './LaunchScreen.module.css'
import launchBg from '../assets/images/LaunchBG.png'
import launchIcon from '../assets/images/LaunchIcon.png'
import startBtn from '../assets/images/StartBtn.png'
import creditBtn from '../assets/images/CreditBtn.png'

interface LaunchScreenProps {
  onStart: () => void
  onCredits: () => void
}

function LaunchScreen({ onStart, onCredits }: LaunchScreenProps) {
  return (
    <div className={styles.container}>
      {/* Background */}
      <img 
        src={launchBg} 
        alt="HorseHeave Ranch Background" 
        className={styles.background}
      />
      
      {/* Content overlay */}
      <div className={styles.content}>
        {/* Logo */}
        <div className={styles.logoContainer}>
          <img 
            src={launchIcon} 
            alt="The Ranch of HorseHeave" 
            className={styles.logo}
          />
        </div>
        
        {/* Bottom section: Buttons + Footer */}
        <div className={styles.bottomSection}>
          {/* Buttons container */}
          <div className={styles.buttonsContainer}>
            {/* Start Button */}
            <button 
              className={styles.gameButton}
              onClick={onStart}
              aria-label="Start Game"
            >
              <img 
                src={startBtn} 
                alt="Start" 
                className={styles.buttonImage}
              />
            </button>
            
            {/* Credit Button */}
            <button 
              className={styles.gameButton}
              onClick={onCredits}
              aria-label="View Credits"
            >
              <img 
                src={creditBtn} 
                alt="Credits" 
                className={styles.creditButtonImage}
              />
            </button>
          </div>
          
          {/* Footer */}
          <div className={styles.footer}>
            Cayla Presents 2026
          </div>
        </div>
      </div>
    </div>
  )
}

export default LaunchScreen
