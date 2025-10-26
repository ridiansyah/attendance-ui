// useWorkingTime.ts
import { useEffect, useMemo, useRef, useState } from "react";

type Activity = { check_in: string | null; check_out: string | null };

type Options = {
  /**
   * Interval update dalam ms (default: 1000).
   */
  tickMs?: number;
  /**
   * Jika true, anggap check_out yang < check_in berarti lewat tengah malam (overnight).
   * Contoh: check_in "22:00" → check_out "06:00" (besok).
   * Default: true.
   */
  allowOvernight?: boolean;
};

type Result = {
  formatted: string; // "HH:mm:ss" atau "--:--:--"
  totalSeconds: number; // 0 jika invalid
};

export function useWorkingTime(
  today_activity: Activity,
  opts: Options = {}
): Result {
  const { tickMs = 1000, allowOvernight = true } = opts;
  const [now, setNow] = useState<Date>(() => new Date());
  const timerRef = useRef<number | null>(null);

  const compute = useMemo(() => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    const toDate = (hhmm: string, base: Date) => {
      const [h, m] = hhmm.split(":").map(Number);
      const d = new Date(base);
      d.setHours(h ?? 0, m ?? 0, 0, 0);
      return d;
    };

    const { check_in, check_out } = today_activity;

    if (!check_in) {
      return { formatted: "--:--:--", totalSeconds: 0 };
    }

    // Tentukan start & end
    const start = toDate(check_in, now);
    let end: Date;

    if (check_out) {
      end = toDate(check_out, now);
      // Overnight handling: check_out "lebih kecil" dari check_in → tambah 1 hari
      if (allowOvernight && end.getTime() < start.getTime()) {
        end.setDate(end.getDate() + 1);
      }
    } else {
      end = now;
      // Kalau user check-in kemarin malam dan belum check-out, juga dukung overnight
      if (allowOvernight && end.getTime() < start.getTime()) {
        end.setDate(end.getDate() + 1);
      }
    }

    const diffMs = end.getTime() - start.getTime();
    if (diffMs < 0 || Number.isNaN(diffMs)) {
      return { formatted: "--:--:--", totalSeconds: 0 };
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const formatted = `${pad(h)}:${pad(m)}:${pad(s)}`;

    return { formatted, totalSeconds };
  }, [today_activity, now, allowOvernight]);

  // Interval updater
  useEffect(() => {
    // Kalau tidak ada check_in, tidak perlu interval
    if (!today_activity.check_in) return;

    // Jika sudah ada check_out, cukup hitung sekali dan tidak perlu interval
    if (today_activity.check_out) return;

    timerRef.current = window.setInterval(() => {
      setNow(new Date());
    }, tickMs) as unknown as number;

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [today_activity.check_in, today_activity.check_out, tickMs]);

  return compute;
}
