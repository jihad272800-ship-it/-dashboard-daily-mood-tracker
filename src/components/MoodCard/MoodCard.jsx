import { useState } from "react";
import styles from "./MoodCard.module.css";
import { moodOptions, moodDescriptions, scoreLabels } from "../../data/moodData";

function MoodCard({ todayEntry, onSave }) {
  const [selected, setSelected] = useState(
    todayEntry ? moodOptions.find((m) => m.mood === todayEntry.mood) || moodOptions[0] : null
  );
  const [note, setNote] = useState(todayEntry?.note || "");
  const [saved, setSaved] = useState(!!todayEntry);
  const [editing, setEditing] = useState(!todayEntry);

  const handleSelect = (option) => {
    if (!editing) return;
    setSelected(option);
  };

  const handleSubmit = () => {
    if (!selected) return;
    onSave({ ...selected, note: note.trim() });
    setSaved(true);
    setEditing(false);
  };

  const handleEdit = () => {
    setEditing(true);
    setSaved(false);
  };

  const displayMood = selected || moodOptions[0];
  const description = moodDescriptions[displayMood.mood];

  return (
    <div className={styles.card} style={{ "--mood-color": selected ? selected.color : "#475569" }}>
      {/* Header */}
      <div className={styles.cardHeader}>
        <span className={styles.label}>
          {saved ? "✅ Mood Hari Ini" : "🎯 Bagaimana Perasaanmu?"}
        </span>
        {saved && (
          <button className={styles.editBtn} onClick={handleEdit}>
            ✏️ Ubah
          </button>
        )}
      </div>

      {/* Mood Picker */}
      <div className={styles.moodPicker}>
        {moodOptions.map((option) => (
          <button
            key={option.mood}
            className={`${styles.moodOption} ${selected?.mood === option.mood ? styles.moodSelected : ""} ${!editing ? styles.moodDisabled : ""}`}
            onClick={() => handleSelect(option)}
            style={selected?.mood === option.mood ? {
              borderColor: option.color,
              background: `${option.color}18`,
              boxShadow: `0 0 14px ${option.color}33`,
            } : {}}
            title={option.mood}
            disabled={!editing}
          >
            <span className={styles.moodOptionEmoji}>{option.emoji}</span>
            <span className={styles.moodOptionLabel}>{option.mood}</span>
          </button>
        ))}
      </div>

      {/* Selected Mood Display */}
      {selected && (
        <div className={styles.selectedDisplay}>
          <div className={styles.emojiWrapper}>
            <span className={styles.emoji}>{selected.emoji}</span>
            <div
              className={styles.emojiGlow}
              style={{ background: `radial-gradient(circle, ${selected.color}44 0%, transparent 70%)` }}
            />
          </div>
          <div className={styles.moodInfo}>
            <div className={styles.moodNameRow}>
              <h2 className={styles.moodName} style={{ color: selected.color }}>
                {selected.mood}
              </h2>
              <span
                className={styles.badge}
                style={{ background: `${selected.color}22`, color: selected.color, border: `1px solid ${selected.color}44` }}
              >
                {scoreLabels[selected.score]}
              </span>
            </div>
            <p className={styles.moodDescription}>{description}</p>
            {/* Score Bar */}
            <div className={styles.scoreBar}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`${styles.barSegment} ${i <= selected.score ? styles.barActive : ""}`}
                  style={i <= selected.score ? { background: selected.color } : {}}
                />
              ))}
              <span className={styles.scoreValue}>{selected.score}/5</span>
            </div>
          </div>
        </div>
      )}

      {/* Note Input */}
      <div className={styles.noteSection}>
        <label className={styles.noteLabel}>
          💬 Catatan hari ini
          {!editing && <span className={styles.noteLabelHint}>(klik "Ubah" untuk edit)</span>}
        </label>
        <textarea
          className={styles.noteInput}
          placeholder="Ceritakan hari kamu... (opsional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          disabled={!editing}
          rows={3}
          maxLength={200}
        />
        {editing && (
          <span className={styles.charCount}>{note.length}/200</span>
        )}
      </div>

      {/* Save Button */}
      {editing && (
        <button
          className={styles.saveBtn}
          onClick={handleSubmit}
          disabled={!selected}
          style={selected ? { background: `linear-gradient(135deg, ${selected.color}cc, ${selected.color}88)` } : {}}
        >
          {saved ? "💾 Simpan Perubahan" : "💾 Simpan Mood Hari Ini"}
        </button>
      )}

      {saved && !editing && (
        <div className={styles.savedNote}>
          <span>✔ Tersimpan — kamu sudah mencatat moodmu hari ini 🎉</span>
        </div>
      )}
    </div>
  );
}

export default MoodCard;
