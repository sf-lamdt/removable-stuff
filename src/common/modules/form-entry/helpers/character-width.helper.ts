/**
 * CHARACTER WIDTH CONVERSION HELPER (P-08-01, FR38)
 *
 * Auto-converts full-width ↔ half-width characters on blur:
 * - Full-width alphanumeric (Ａ-Ｚ, ０-９) → half-width (A-Z, 0-9)
 * - Half-width katakana → full-width katakana
 */

/** Full-width uppercase A-Z range */
const FW_UPPER_START = 0xff21 // 'Ａ'
const FW_UPPER_END = 0xff3a // 'Ｚ'
const HW_UPPER_START = 0x41 // 'A'
const HW_UPPER_OFFSET = FW_UPPER_START - HW_UPPER_START

/** Full-width lowercase a-z range */
const FW_LOWER_START = 0xff41 // 'ａ'
const FW_LOWER_END = 0xff5a // 'ｚ'
const HW_LOWER_START = 0x61 // 'a'
const HW_LOWER_OFFSET = FW_LOWER_START - HW_LOWER_START

/** Full-width digits ０-９ */
const FW_DIGIT_START = 0xff10 // '０'
const FW_DIGIT_END = 0xff19 // '９'
const HW_DIGIT_START = 0x30 // '0'
const HW_DIGIT_OFFSET = FW_DIGIT_START - HW_DIGIT_START

/** Half-width katakana range (ァ-ヶ) */
const HW_KATAKANA_START = 0xff66 // 'ｦ'
const HW_KATAKANA_END = 0xff9f // 'ﾟ'
// Half-width to Full-width katakana offset
const HW_KATAKANA_OFFSET = 0xff - 0x66 // 0x9f + 0x01f = 0xbe

// Half-width katakana to full-width katakana conversion table
const HW_KANA_TO_FW_KANA: Record<number, string> = {
  0xff66: 'ヲ', // ｦ
  0xff67: 'ァ', // ｧ
  0xff68: 'ィ', // ｨ
  0xff69: 'ゥ', // ｩ
  0xff6a: 'ェ', // ｪ
  0xff6b: 'ォ', // ｫ
  0xff6c: 'ャ', // ｬ
  0xff6d: 'ュ', // ｭ
  0xff6e: 'ョ', // ｮ
  0xff6f: 'ッ', // ｯ
  0xff70: 'ー', // ｰ
  0xff71: 'ア', // ｱ
  0xff72: 'イ', // ｲ
  0xff73: 'ウ', // ｳ
  0xff74: 'エ', // ｴ
  0xff75: 'オ', // ｵ
  0xff76: 'カ', // ｶ
  0xff77: 'キ', // ｷ
  0xff78: 'ク', // ｸ
  0xff79: 'ケ', // ｹ
  0xff7a: 'コ', // ｺ
  0xff7b: 'サ', // ｻ
  0xff7c: 'シ', // ｼ
  0xff7d: 'ス', // ｽ
  0xff7e: 'セ', // ｾ
  0xff7f: 'ソ', // ｿ
  0xff80: 'タ', // ﾀ
  0xff81: 'チ', // ﾁ
  0xff82: 'ツ', // ﾂ
  0xff83: 'テ', // ﾃ
  0xff84: 'ト', // ﾄ
  0xff85: 'ナ', // ﾅ
  0xff86: 'ニ', // ﾆ
  0xff87: 'ヌ', // ﾇ
  0xff88: 'ネ', // ﾈ
  0xff89: 'ノ', // ﾉ
  0xff8a: 'ハ', // ﾊ
  0xff8b: 'ヒ', // ﾋ
  0xff8c: 'フ', // ﾌ
  0xff8d: 'ヘ', // ﾍ
  0xff8e: 'ホ', // ﾎ
  0xff8f: 'マ', // ﾏ
  0xff90: 'ミ', // ﾐ
  0xff91: 'ム', // ﾑ
  0xff92: 'メ', // ﾒ
  0xff93: 'モ', // ﾓ
  0xff94: 'ヤ', // ﾔ
  0xff95: 'ユ', // ﾭ
  0xff96: 'ヨ', // ﾖ
  0xff97: 'ラ', // ﾗ
  0xff98: 'リ', // ﾘ
  0xff99: 'ル', // ﾙ
  0xff9a: 'レ', // ﾚ
  0xff9b: 'ロ', // ﾛ
  0xff9c: 'ワ', // ﾜ
  0xff9d: 'ン', // ﾝ
  0xff9e: '゙', // ﾟ (半濁点)
  0xff9f: '゚' // ﾟ (半濁点 - some mappings use this)
}

/**
 * Convert a full-width character to its half-width equivalent.
 * Returns null if the character is not a full-width alphanumeric.
 */
function fullWidthToHalfWidth(char: string): string | null {
  const code = char.charCodeAt(0)

  // Full-width uppercase A-Z → half-width
  if (code >= FW_UPPER_START && code <= FW_UPPER_END) {
    return String.fromCharCode(code - HW_UPPER_OFFSET)
  }

  // Full-width lowercase a-z → half-width
  if (code >= FW_LOWER_START && code <= FW_LOWER_END) {
    return String.fromCharCode(code - HW_LOWER_OFFSET)
  }

  // Full-width digits ０-９ → half-width
  if (code >= FW_DIGIT_START && code <= FW_DIGIT_END) {
    return String.fromCharCode(code - HW_DIGIT_OFFSET)
  }

  return null
}

/**
 * Convert a half-width katakana character to its full-width equivalent.
 * Returns null if the character is not a half-width katakana.
 */
function halfWidthKatakanaToFullWidth(char: string): string | null {
  const code = char.charCodeAt(0)

  // Check if it's a half-width katakana
  if (code >= HW_KATAKANA_START && code <= HW_KATAKANA_END) {
    // Handle special cases for dakuten/handakuten
    return HW_KANA_TO_FW_KANA[code] ?? null
  }

  return null
}

/**
 * Convert full-width alphanumeric to half-width (FR38).
 * Also converts half-width katakana to full-width katakana.
 *
 * @param value - The input string to convert
 * @returns Converted string with width normalization applied
 *
 * @example
 * convertCharacterWidth('ＡＢＣ１２３') // → 'ABC123'
 * convertCharacterWidth('ｶﾀｶﾅ') // → 'カタカナ'
 */
export function convertCharacterWidth(value: string): string {
  if (!value) return value

  let result = ''

  for (const char of value) {
    // Try full-width alphanumeric → half-width
    const hw = fullWidthToHalfWidth(char)
    if (hw !== null) {
      result += hw
      continue
    }

    // Try half-width katakana → full-width
    const fwKana = halfWidthKatakanaToFullWidth(char)
    if (fwKana !== null) {
      result += fwKana
      continue
    }

    // Keep character as-is
    result += char
  }

  return result
}

/**
 * Apply character width conversion on blur.
 * Convenience function for use in field blur handlers.
 */
export function onBlurConvertWidth(value: string): string {
  return convertCharacterWidth(value)
}
