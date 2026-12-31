import test from 'node:test'
import assert from 'node:assert/strict'
import {parsePrice} from './index.js'
for (const [locale, input, expected] of [
  ['fr-FR','1 234,56',123456], ['fr-FR','12 345,00',1234500],
  ['en-US','1,234.56',123456], ['zh-CN','0.09',9],
  ['ar-EG','١٬٢٣٤٫٥٦',123456],['en-US','123',12300]
]) test(locale+' '+input,()=>assert.equal(parsePrice(input,locale),expected))
for (const input of ['1,23','', '12.3','3.123','1.00.00','1234,000','-12','NaN','99999999999999999','$4.00'])
  test('reject '+input,()=>assert.throws(()=>parsePrice(input,'en-US')))
test('unsupported locale',()=>assert.throws(()=>parsePrice('0','unknown')))
