import { useMemo } from 'react';

export function useStats(text: string) {
  const stats = useMemo(() => {
    const charCount = text.length;
    const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    return { charCount, wordCount };
  }, [text]);

  return stats;
}
