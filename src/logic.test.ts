import { describe, it, expect } from 'vitest';
import { useStats } from './hooks/useStats';
import { renderHook } from '@testing-library/react';

// Simplified Regex match test
// We can test the regex logic independently if we extracted it, 
// but here we will test the stats hook specifically.

describe('useStats Hook', () => {
  it('should count 0 words and chars for empty string', () => {
    const { result } = renderHook(() => useStats(''));
    expect(result.current.charCount).toBe(0);
    expect(result.current.wordCount).toBe(0);
  });

  it('should count words correctly', () => {
    const { result } = renderHook(() => useStats('Hello World'));
    expect(result.current.charCount).toBe(11);
    expect(result.current.wordCount).toBe(2);
  });

  it('should handle multiple spaces', () => {
    const { result } = renderHook(() => useStats('Hello   World'));
    expect(result.current.charCount).toBe(13);
    expect(result.current.wordCount).toBe(2);
  });
});

describe('Regex Logic', () => {
  it('should match headings', () => {
    const regex = /^((#+)\s+(.*))$/gm;
    const text = '# Heading 1';
    const match = regex.exec(text);
    expect(match).not.toBeNull();
    if (match) {
        expect(match[2]).toBe('#');
        expect(match[3]).toBe('Heading 1');
    }
  });

  it('should not match invalid headings', () => {
    const regex = /^((#+)\s+(.*))$/gm;
    const text = '#Invalid';
    const match = regex.exec(text);
    expect(match).toBeNull();
  });
});
