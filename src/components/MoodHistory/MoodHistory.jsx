import styles from "./MoodHistory.module.css";

function MoodHistory({ history, onDelete }) {
  const todayStr = new Date().toISOString().slice(0, 10);

  // Urutkan dari terbaru
  const sorted = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className={styles.wrapper}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>🗂️ Riwayat Mood</h2>
        <span className={styles.sectionSub}>{history.length} entri</span>
      </div>

      {sorted.length === 0 ? (
        <div className={styles.empty}>
          <span>📭</span>
          <p>Belum ada riwayat mood. Catat moodmu sekarang!</p>
        </div>
      ) : (
        <div className={styles.historyList}>
          {sorted.map((item) => {
            const isToday = item.date === todayStr;
            return (
              <div
                key={item.id}
                className={`${styles.historyItem} ${isToday ? styles.todayItem : ""}`}
                style={{ "--item-color": item.color }}
              >
                <div className={styles.itemLeft}>
                  <div
                    className={styles.emojiCircle}
                    style={{ background: `${item.color}1a`, border: `1.5px solid ${item.color}44` }}
                  >
                    <span className={styles.itemEmoji}>{item.emoji}</span>
                  </div>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemTopRow}>
                      <span className={styles.itemMood} style={{ color: item.color }}>
                        {item.mood}
                      </span>
                      {isToday && <span className={styles.todayBadge}>Hari Ini</span>}
                    </div>
                    <span className={styles.itemNote}>
                      {item.note || <em className={styles.noNote}>Tidak ada catatan</em>}
                    </span>
                  </div>
                </div>

                <div className={styles.itemRight}>
                  <div className={styles.itemDate}>
                    <span className={styles.itemDay}>{item.day}</span>
                    <span className={styles.itemDateStr}>
                      {new Date(item.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                  <div className={styles.scoreChips}>
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`${styles.dot} ${dot <= item.score ? styles.dotActive : ""}`}
                        style={dot <= item.score ? { background: item.color } : {}}
                      />
                    ))}
                  </div>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => onDelete(item.id)}
                    title="Hapus entry ini"
                    aria-label="Hapus"
                  >
                    🗑
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MoodHistory;
