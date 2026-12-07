class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) {
    return false;
  }

  const freq: Record<string, number> = {};

  for (let i = 0; i < s.length; i++) {
    if (!freq[s[i]]) {
      freq[s[i]] = 0;
    }
    if (!freq[t[i]]) {
      freq[t[i]] = 0;
    }

    freq[s[i]] += 1;
    freq[t[i]] -= 1;
  }

  for (const value of Object.values(freq)) {
    if (value !== 0) {
      return false;
    }
  }

  return true;

    }
}
