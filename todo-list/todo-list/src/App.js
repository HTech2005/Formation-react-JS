import { useState, useEffect } from "react";

const FILTERS = ["Tout", "À faire", "Terminées"];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("Tout");
  const [shake, setShake] = useState(false);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setTasks([
      { id: Date.now(), text: trimmed, done: false },
      ...tasks,
    ]);
    setInput("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const filtered = tasks.filter((t) => {
    if (filter === "À faire") return !t.done;
    if (filter === "Terminées") return t.done;
    return true;
  });

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.emoji}>✦</span>
          <h1 style={styles.title}>Ma Todo List</h1>
          <p style={styles.subtitle}>
            {remaining === 0
              ? "Tout est fait 🎉"
              : `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`}
          </p>
        </div>

        <div style={{ ...styles.inputRow, ...(shake ? styles.shake : {}) }}>
          <input
            style={styles.input}
            placeholder="Nouvelle tâche…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button style={styles.addBtn} onClick={addTask}>
            +
          </button>
        </div>

        <div style={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                ...styles.filterBtn,
                ...(filter === f ? styles.filterActive : {}),
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <ul style={styles.list}>
          {filtered.length === 0 && (
            <li style={styles.empty}>Aucune tâche ici.</li>
          )}
          {filtered.map((task) => (
            <li key={task.id} style={styles.item}>
              <button
                style={{
                  ...styles.check,
                  ...(task.done ? styles.checkDone : {}),
                }}
                onClick={() => toggleTask(task.id)}
              >
                {task.done ? "✓" : ""}
              </button>
              <span
                style={{
                  ...styles.taskText,
                  ...(task.done ? styles.taskDone : {}),
                }}
              >
                {task.text}
              </span>
              <button
                style={styles.deleteBtn}
                onClick={() => deleteTask(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {tasks.length > 0 && (
          <button
            style={styles.clearBtn}
            onClick={() => setTasks(tasks.filter((t) => !t.done))}
          >
            Effacer les terminées
          </button>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0d0d0d; }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%,60% { transform: translateX(-6px); }
          40%,80% { transform: translateX(6px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0d0d0d",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "48px 16px",
    fontFamily: "'DM Sans', sans-serif",
  },
  card: {
    background: "#141414",
    border: "1px solid #2a2a2a",
    borderRadius: "20px",
    padding: "36px 32px",
    width: "100%",
    maxWidth: "520px",
    boxShadow: "0 0 60px rgba(255,220,80,0.05)",
  },
  header: {
    marginBottom: "28px",
    textAlign: "left",
  },
  emoji: {
    fontSize: "22px",
    color: "#f5c518",
    display: "block",
    marginBottom: "6px",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "32px",
    color: "#f0f0f0",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    marginTop: "6px",
    color: "#666",
    fontSize: "14px",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  shake: {
    animation: "shake 0.4s ease",
  },
  input: {
    flex: 1,
    background: "#1e1e1e",
    border: "1px solid #333",
    borderRadius: "10px",
    padding: "12px 16px",
    color: "#f0f0f0",
    fontSize: "15px",
    outline: "none",
    fontFamily: "'DM Sans', sans-serif",
  },
  addBtn: {
    background: "#f5c518",
    border: "none",
    borderRadius: "10px",
    width: "46px",
    height: "46px",
    fontSize: "24px",
    fontWeight: 700,
    color: "#0d0d0d",
    cursor: "pointer",
    flexShrink: 0,
  },
  filters: {
    display: "flex",
    gap: "8px",
    marginBottom: "24px",
  },
  filterBtn: {
    background: "transparent",
    border: "1px solid #2a2a2a",
    borderRadius: "999px",
    padding: "6px 16px",
    color: "#666",
    fontSize: "13px",
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
  },
  filterActive: {
    background: "#f5c518",
    borderColor: "#f5c518",
    color: "#0d0d0d",
    fontWeight: 600,
  },
  list: {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    minHeight: "60px",
  },
  empty: {
    color: "#444",
    textAlign: "center",
    padding: "24px 0",
    fontSize: "14px",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#1a1a1a",
    border: "1px solid #242424",
    borderRadius: "12px",
    padding: "12px 14px",
    animation: "slideIn 0.2s ease",
  },
  check: {
    width: "24px",
    height: "24px",
    borderRadius: "6px",
    border: "2px solid #333",
    background: "transparent",
    cursor: "pointer",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    color: "#0d0d0d",
    fontWeight: 700,
  },
  checkDone: {
    background: "#f5c518",
    borderColor: "#f5c518",
  },
  taskText: {
    flex: 1,
    fontSize: "15px",
    color: "#d0d0d0",
  },
  taskDone: {
    textDecoration: "line-through",
    color: "#444",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    color: "#444",
    fontSize: "14px",
    cursor: "pointer",
    padding: "4px",
    borderRadius: "6px",
    flexShrink: 0,
  },
  clearBtn: {
    marginTop: "20px",
    background: "transparent",
    border: "1px solid #2a2a2a",
    color: "#555",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "12px",
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    width: "100%",
  },
};