import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import MoodCard from "./components/MoodCard/MoodCard";
import MoodStats from "./components/MoodStats/MoodStats";
import MoodHistory from "./components/MoodHistory/MoodHistory";
import QuoteCard from "./components/QuoteCard/QuoteCard";
import styles from "./App.module.css";
import { initialMoods } from "./data/moodData";

const STORAGE_KEY = "moodtrack_history";

function getDayName(dateStr) {
  const days = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  return days[new Date(dateStr).getDay()];
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function loadHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialMoods;
  } catch {
    return initialMoods;
  }
}

function App() {
  const [history, setHistory] = useState(loadHistory);

  // Cek apakah hari ini sudah ada entry
  const todayStr = getTodayStr();
  const todayEntry = history.find((h) => h.date === todayStr) || null;

  // Simpan ke localStorage setiap history berubah
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  // Callback dari MoodCard saat user submit mood hari ini
  const handleSaveMood = ({ mood, emoji, score, color, note }) => {
    const newEntry = {
      id: Date.now(),
      date: todayStr,
      day: getDayName(todayStr),
      mood,
      emoji,
      score,
      color,
      note,
    };

    setHistory((prev) => {
      // Ganti entry hari ini kalau sudah ada, atau tambah baru
      const filtered = prev.filter((h) => h.date !== todayStr);
      return [...filtered, newEntry];
    });
  };

  // Hapus satu entry dari history
  const handleDelete = (id) => {
    setHistory((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        {/* Row 1: Mood Input + Quote */}
        <div className={styles.topRow}>
          <div className={styles.moodCardCol}>
            <MoodCard todayEntry={todayEntry} onSave={handleSaveMood} />
          </div>
          <div className={styles.quoteCol}>
            <QuoteCard />
          </div>
        </div>

        {/* Row 2: Stats + History */}
        <div className={styles.bottomRow}>
          <div className={styles.statsCol}>
            <MoodStats history={history} />
          </div>
          <div className={styles.historyCol}>
            <MoodHistory history={history} onDelete={handleDelete} />
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>🧠 MoodTrack — Daily Mood Dashboard &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
