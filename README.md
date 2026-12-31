# Checkout Money

Convert a price copied from a storefront into integer cents for a test assertion.
A French narrow space or an Arabic decimal mark can silently break parseFloat.
This parser requires the caller to specify the format and rejects malformed groups.

    import { parsePrice } from './index.js'
    parsePrice('١٬٢٣٤٫٥٦', 'ar-EG') // 123456
    parsePrice('1 234,56', 'fr-FR') // 123456
    parsePrice('19.95', 'en-US') // 1995
    parsePrice('19.95', 'zh-CN') // 1995

Run npm test on Node 22+. No dependencies. Pass the numeric text only.
Supports nonnegative whole amounts or exactly two fractional digits.
Remove currency symbols separately. No exchange rates, negative refunds,
mixed currency handling or automatic locale detection. Results can be used
in the unit, subtotal, tax and total fields of Checkout Audit.

For a new format, include a valid and malformed example, plus a test for
ambiguous separators. Use synthetic data. MIT licensed, AI-assisted.
