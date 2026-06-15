import { useEffect, useState } from "react";
import api from "../../api";
import "./HealthWake.css";

export default function HealthWake({ children }) {
  const [ready, setReady] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let mounted = true;

    const ping = async () => {
      try {
        await api.get("/api/filter-categories", { timeout: 5000 });
        if (mounted) setReady(true);
      } catch (err) {
        if (!mounted) return;
        setAttempt((a) => a + 1);
        setTimeout(ping, 2500);
      }
    };

    ping();

    return () => {
      mounted = false;
    };
  }, []);

  if (ready) return children;

  return (
    <div className="healthwake-root">
      <div className="hw-overlay">
        <div className="hw-card">
          <div className="hw-spinner" />
          <h3>Starting backend server…</h3>
          <p className="hw-sub">
            Waiting for PolBuzzX backend to wake up. This may take a moment.
          </p>
          <span className="hw-attempt">Retry attempt {attempt + 1}</span>
        </div>
      </div>
    </div>
  );
}
