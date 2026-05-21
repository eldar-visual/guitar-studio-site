import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      <section className={styles.heroSection}>
        
        {/* שכבת דקורציה מוזיקלית נושמת */}
        <div className={styles.bgDecoration}>
          {/* חמשה */}
          <svg className={styles.staffLines} viewBox="0 0 1920 1080" fill="none">
            <path d="M-100,300 C400,150 700,500 1200,350 C1700,200 1900,400 2100,350 M-100,325 C400,175 700,525 1200,375 M-100,350 C400,200 700,550 1200,400 M-100,375 C400,225 700,575 1200,425 M-100,400 C400,250 700,600 1200,450" stroke="var(--color-primary)" strokeWidth="1.5" />
          </svg>

          {/* תווים (9 אלמנטים) */}
          {[1,2,3,4,5,6,7,8,9].map(num => (
            <svg key={`n${num}`} className={`${styles.floatingElement} ${styles[`note${num}`]}`} viewBox="0 0 60 100" fill="var(--color-primary)">
              <ellipse cx="20" cy="80" rx="15" ry="10" transform="rotate(-25 20 80)" />
              <rect x="30" y="20" width="4" height="60" />
              {num % 2 === 0 && <path d="M34,20 C45,20 55,28 55,42 C55,36 45,28 34,28 Z" />}
            </svg>
          ))}

          {/* אקורדים (10 אלמנטים) */}
          {[1,2,3,4,5,6,7,8,9,10].map(num => (
            <svg key={`c${num}`} className={`${styles.floatingElement} ${styles[`chord${num}`]}`} viewBox="0 0 50 65" fill="none">
              <line x1="5" y1="10" x2="45" y2="10" stroke="var(--color-primary)" strokeWidth="2.5" />
              <path d="M5 10 v45 M13 10 v45 M21 10 v45 M29 10 v45 M37 10 v45 M45 10 v45 M5 25 h40 M5 40 h40 M5 55 h40" stroke="var(--color-primary)" strokeWidth="1" />
              <circle cx="21" cy="32.5" r="3" fill="var(--color-primary)" />
              <circle cx="37" cy="17.5" r="3" fill="var(--color-primary)" />
              {num > 5 && <rect x="5" y="15" width="40" height="4" fill="var(--color-primary)" opacity="0.6"/>}
            </svg>
          ))}
        </div>

        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>Boutique Guitar Lessons</span>
            <h1 className={styles.heroTitle}>
              לנגן עם <span className={styles.accentText}>נשמה.</span><br />
              ליצור מתוך <span className={styles.accentText}>הבנה.</span>
            </h1>
            <p className={styles.heroSubtitle}>
              מסע מוזיקלי מותאם אישית בסטודיו מקצועי ומאובזר. נפתח יחד את הטכניקה, השמיעה והסגנון הייחודי שלך.
            </p>
            <div className={styles.heroActions}>
              <a href="#contact" className="btn-premium">לתיאום שיעור היכרות</a>
              <a href="#services" className={styles.secondaryLink}>מסלולי הלימוד</a>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.imageFrame}>
              {/* שימוש בתגית img יציבה למניעת מריחה */}
              <img 
                src="learn-guitar.png" 
                alt="גיטרה אקוסטית בסטודיו" 
                className={styles.heroImage} 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}