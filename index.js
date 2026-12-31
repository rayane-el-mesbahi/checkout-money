// Deliberately strict. Reject ambiguous grouping instead of guessing the price.
const formats = {
  'en-US': [',', '.'], 'zh-CN': [',', '.'], 'fr-FR': [' ', ','],
  'ar-EG': ['٬', '٫']
}
export function parsePrice(text, locale) {
  if (!Object.hasOwn(formats, locale) || typeof text !== 'string')
    throw new TypeError('Expected a price string and a supported locale')
  const [group, decimal] = formats[locale]
  let s = text.trim().replace(/[\u00a0\u202f]/gu, ' ')
  if (locale === 'ar-EG') s = s.replace(/[٠-٩]/gu, c => String(c.charCodeAt(0)-1632))
  const parts = s.split(decimal)
  const [whole, fraction = '00'] = parts
  const groups = whole.split(group)
  if (parts.length > 2 || !/^\d{2}$/.test(fraction) ||
      !/^\d+$/.test(groups[0]) ||
      (groups.length > 1 && (groups[0].length > 3 || groups.slice(1).some(g => !/^\d{3}$/.test(g)))))
    throw new RangeError('Invalid price for '+locale)
  const cents = Number(groups.join('') + fraction)
  if (!Number.isSafeInteger(cents)) throw new RangeError('Price too large')
  return cents
}
