import styles from './EnvelopScreen.module.css'
import clinkaBg from '../assets/images/ClinkaBG.png'
import nextBtn from '../assets/images/NextBtn.png'
import envelop from '../assets/images/Envelop.png'

interface EnvelopScreenProps {
  playerName: string
  playerGender: 'boy' | 'girl'
  onNext: () => void
}

function EnvelopScreen({ playerName, playerGender, onNext }: EnvelopScreenProps) {
  return (
    <div className={styles.container}>
      {/* Background */}
      <img 
        src={clinkaBg} 
        alt="Ranch Porch" 
        className={styles.background}
      />
      
      {/* Content overlay */}
      <div className={styles.content}>
        {/* Envelope in center */}
        <div className={styles.envelopContainer}>
          <img src={envelop} alt="Letter" className={styles.envelop} />
          <div className={styles.letterContent}>
            <p>Hi, Sweetheart, long time no see.</p>
            <p>I was wanting to go on a trip. But my horse ranch needed someone to look after my horses.</p>
            <p>There are already one foal there waiting for you.</p>
            <p>Hope you will have a good time there.</p>
            <p>Remember Amy, she will help you get started.</p>
            <p className={styles.signature}>From your most loved aunt, Clinka.</p>
            <p className={styles.signature}>Bye!</p>
          </div>
        </div>
        
        {/* Next button */}
        <button 
          className={styles.nextButton}
          onClick={onNext}
          aria-label="Next"
        >
          <img src={nextBtn} alt="Next" className={styles.nextButtonImage} />
        </button>
      </div>
    </div>
  )
}

export default EnvelopScreen
