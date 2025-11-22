import { useEffect } from "react";

export default function BouquetsLoader({ mesBouquets, setMesBouquets }) {
  useEffect(() => {
    const KEY = "mesBouquets";

    const ensureLikedFlag = (arr) =>
      Array.isArray(arr)
        ? arr.map((b) => ({ ...b, liked: typeof b.liked === "boolean" ? b.liked : false }))
        : [];

    const fromLocal = () => {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        const withLiked = ensureLikedFlag(parsed);
        setMesBouquets(withLiked);
        return withLiked;
      } catch (_) {
        return null;
      }
    };

    const toLocal = (arr) => {
      try {
        localStorage.setItem(KEY, JSON.stringify(arr));
      } catch (_) {}
    };

    const fetchFromApi = async () => {
      try {
        const res = await fetch("/api/bouquets");
        if (!res.ok) throw new Error("Bad response");
        const data = await res.json();

        // Build a map of existing likes from localStorage
        let likedMap = new Map();
        try {
          const raw = localStorage.getItem(KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              parsed.forEach((b) => {
                if (b && typeof b.id !== "undefined") {
                  likedMap.set(b.id, !!b.liked);
                }
              });
            }
          }
        } catch (_) {}

        // Merge likes into the fresh data
        const merged = Array.isArray(data)
          ? data.map((b) => ({ ...b, liked: likedMap.has(b.id) ? likedMap.get(b.id) : false }))
          : [];

        const withLiked = ensureLikedFlag(merged);
        setMesBouquets(withLiked);
        toLocal(withLiked);
      } catch (_) {
        // keep current state as-is on failure
      }
    };

    fromLocal();
    fetchFromApi();
  }, [setMesBouquets]);

  return null;
}
