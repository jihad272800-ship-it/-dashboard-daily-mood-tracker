import styles from "./MoodStats.module.css";

function computeStats(history) {
  if (!history.length) return null;

  const avgScore = (history.reduce((s, h) => s + h.score, 0) / history.length).toFixed(1);

  // Mood paling sering muncul
  const moodCount = {};
  history.forEach((h) => { moodCount[h.mood] = (moodCount[h.mood] || 0) + 1; });
  const topMood = Object.entries(moodCount).sort((a, b) => b[1] - a[1])[0];

  // Hari terbaik (score tertinggi)
  const best = [...history].sort((a, b) => b.score - a.score)[0];

  // Streak hari dengan score >= 4
  const sorted = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
  let streak = 0;
  for (const h of sorted) {
    if (h.score >= 4) streak++;
    else break;
  }

  return [
    { label: "Hari Terbaik",    value: best.day,               emoji: "🌟" },
    { label: "Mood Terbanyak",  value: topMood ? topMood[0] : "-", emoji: "😄" },
    { label: "Rata-rata Score", value: `${avgScore}/5`,        emoji: "📊" },
    { label: "Streak Positif",  value: `${streak} Hari`,       emoji: "🔥" },
  ];
}

function MoodStats({ history }) {
  const last7 = [...history]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(-7);

  const stats = computeStats(last7);
  const maxScore = 5;

  return (
    <div className={styles.wrapper}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>📊 Statistik Minggu Ini</h2>
        <span className={styles.sectionSub}>{last7.length} hari tercatat</span>
      </div>

      {/* Stat Cards */}
      {stats ? (
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <span className={styles.statEmoji}>{stat.emoji}</span>
              <div>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Belum ada data mood.</p>
      )}

      {/* Weekly Bar Chart */}
      <div className={styles.chartCard}>
        <p className={styles.chartTitle}>Grafik Mood Mingguan</p>
        {last7.length > 0 ? (
          <div className={styles.chart}>
            {last7.map((item) => {
              const heightPercent = (item.score / maxScore) * 100;
              return (
                <div key={item.id} className={styles.barGroup}>
                  <span className={styles.barEmoji}>{item.emoji}</span>
                  <div className={styles.barWrapper}>
                    <div
                      className={styles.bar}
                      style={{
                        height: `${heightPercent}%`,
                        background: `linear-gradient(180deg, ${item.color}, ${item.color}88)`,
                        boxShadow: `0 0 10px ${item.color}44`,
                      }}
                    >
                      <span className={styles.barScore}>{item.score}</span>
                    </div>
                  </div>
                  <span className={styles.barDay}>{item.day.slice(0, 3)}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className={styles.empty}>Belum ada data untuk ditampilkan.</p>
        )}
      </div>
    </div>
  );
}

export default MoodStats;
