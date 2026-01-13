import { useEffect, useRef, useState } from "react";

type AutosaveFn = () => Promise<void>;

export function useAutosave(
  saveFn: AutosaveFn,
  deps: any[],
  delay = 1500
) {
  const [status, setStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");

  const timeoutRef = useRef<number | null>(null);
  const retryRef = useRef(0);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setStatus("saving");

    timeoutRef.current = window.setTimeout(async () => {
      try {
        await saveFn();
        retryRef.current = 0;
        setStatus("saved");
      } catch (err) {
        console.error("Autosave failed", err);

        // Retry up to 3 times
        if (retryRef.current < 3) {
          retryRef.current++;
          setStatus("saving");
        } else {
          setStatus("error");
        }
      }
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return status;
}
