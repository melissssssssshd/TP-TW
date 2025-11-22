import { useEffect } from "react";

export default function FleursLoader({ mesFleurs, setMesFleurs }) {
  useEffect(() => {
    const KEY = "mesFleurs";

    const fromLocal = () => {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setMesFleurs(parsed);
          return parsed;
        }
        return null;
      } catch (_) {
        return null;
      }
    };

    const toLocal = (arr) => {
      try {
        localStorage.setItem(KEY, JSON.stringify(Array.isArray(arr) ? arr : []));
      } catch (_) {}
    };

    const fetchFromApi = async () => {
      try {
        const res = await fetch("/api/fleurs");
        if (!res.ok) throw new Error("Bad response");
        const data = await res.json();
        if (Array.isArray(data)) {
          setMesFleurs(data);
          toLocal(data);
        }
      } catch (_) {
        // keep current state as-is on failure
      }
    };

    fromLocal();
    fetchFromApi();
  }, [setMesFleurs]);

  return null;
}
