import styles from "./Header.module.css";

function Header() {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = today.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🧠</span>
          <div>
            <h1 className={styles.title}>MoodTrack</h1>
            <p className={styles.subtitle}>Daily Mood Dashboard</p>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.dateBox}>
          <span className={styles.dateIcon}>📅</span>
          <div className={styles.dateText}>
            <span className={styles.date}>{formattedDate}</span>
            <span className={styles.time}>{formattedTime}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
