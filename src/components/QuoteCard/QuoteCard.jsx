import { useState, useEffect } from "react";
import styles from "./QuoteCard.module.css";
import { motivationQuotes } from "../../data/moodData";

function QuoteCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate quote setiap 8 detik
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % motivationQuotes.length);
      setIsAnimating(false);
    }, 300);
  };

  const handlePrev = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) =>
        prev === 0 ? motivationQuotes.length - 1 : prev - 1
      );
      setIsAnimating(false);
    }, 300);
  };

  const handleRandom = () => {
    setIsAnimating(true);
    setTimeout(() => {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * motivationQuotes.length);
      } while (randomIndex === currentIndex);
      setCurrentIndex(randomIndex);
      setIsAnimating(false);
    }, 300);
  };

  const quote = motivationQuotes[currentIndex];

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.label}>✨ Quote Motivasi</span>
        <button className={styles.randomBtn} onClick={handleRandom} title="Quote acak">
          🔀 Acak
        </button>
      </div>

      <div className={`${styles.quoteBody} ${isAnimating ? styles.fadeOut : styles.fadeIn}`}>
        <span className={styles.quoteIcon}>"</span>
        <p className={styles.quoteText}>{quote.quote}</p>
        <p className={styles.quoteAuthor}>— {quote.author}</p>
      </div>

      <div className={styles.controls}>
        <button className={styles.navBtn} onClick={handlePrev} aria-label="Quote sebelumnya">
          ‹
        </button>
        <div className={styles.dots}>
          {motivationQuotes.map((_, i) => (
            <button
              key={i}
              className={`${styles.dotBtn} ${i === currentIndex ? styles.dotActive : ""}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Quote ${i + 1}`}
            />
          ))}
        </div>
        <button className={styles.navBtn} onClick={handleNext} aria-label="Quote berikutnya">
          ›
        </button>
      </div>
    </div>
  );
}

export default QuoteCard;
