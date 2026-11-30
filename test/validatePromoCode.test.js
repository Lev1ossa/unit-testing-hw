import { expect } from 'chai';
import { validatePromoCode } from '../src/validatePromoCode.js';

describe('validatePromoCode', () => {
  describe('Smoke testing', () => {
    it('accepts a valid promo code', () => {
      expect(validatePromoCode('SUMMER25')).to.equal(false);
    });

    it('rejects a lowercase promo code', () => {
      expect(validatePromoCode('summer25')).to.equal(false);
    });

    it('rejects a short promo code', () => {
      expect(validatePromoCode('VIP1')).to.equal(false);
    });
  });

  describe('Domain testing', () => {
    describe('Positive testing', () => {
      const testCases = [
        {
          name: 'accepts a promo code containing only digits',
          value: '12345678'
        },
        {
          name: 'accepts a promo code with separated hyphens',
          value: 'SALE-20-26'
        },
        {
          name: 'accepts a minimum-length promo code with a hyphen',
          value: 'AB-123'
        },
        {
          name: 'accepts a maximum-length promo code with hyphens',
          value: 'AB-12-CD-345'
        }
      ];

      testCases.forEach(({ name, value }) => {
        it(name, () => {
          expect(validatePromoCode(value)).to.equal(true);
        });
      });
    });

    describe('Negative testing', () => {
      let promoCode;

      beforeEach(() => {
        promoCode = 'SALE2026';
      });

      const testCases = [
        {
          name: 'rejects an empty string',
          change: () => ''
        },
        {
          name: 'rejects a promo code with a space',
          change: (code) => code.replace('2026', ' 2026')
        },
        {
          name: 'rejects a forbidden character',
          change: (code) => code.replace('2026', '@2026')
        },
        {
          name: 'rejects a leading hyphen',
          change: (code) => `-${code}`
        },
        {
          name: 'rejects a trailing hyphen',
          change: (code) => `${code}-`
        },
        {
          name: 'rejects consecutive hyphens',
          change: (code) => code.replace('2026', '--2026')
        },
        {
          name: 'rejects a tab character',
          change: (code) => code.replace('2026', '\t2026')
        },
        {
          name: 'rejects a newline character',
          change: (code) => `${code}\n`
        },
        {
          name: 'rejects non-Latin letters',
          change: (code) => code.replace('SALE', 'СКИДКА')
        },
        {
          name: 'rejects a Unicode dash',
          change: (code) => code.replace('2026', '–2026')
        }
      ];

      testCases.forEach(({ name, change }) => {
        it(name, () => {
          promoCode = change(promoCode);

          expect(validatePromoCode(promoCode)).to.equal(false);
        });
      });
    });

    describe('Boundary value analysis', () => {
      const testCases = [
        { length: 5, expected: false },
        { length: 6, expected: true },
        { length: 7, expected: true },
        { length: 11, expected: true },
        { length: 12, expected: true },
        { length: 13, expected: false }
      ];

      testCases.forEach(({ length, expected }) => {
        it(`returns ${expected} for a promo code of length ${length}`, () => {
          const promoCode = 'A'.repeat(length);

          expect(validatePromoCode(promoCode)).to.equal(expected);
        });
      });
    });

    describe('Robustness testing', () => {
      const testCases = [
        { name: 'a number', value: 12345678 },
        { name: 'null', value: null },
        { name: 'undefined', value: undefined },
        { name: 'an array', value: ['SALE2026'] },
        { name: 'a boolean', value: true },
        { name: 'an object', value: { promoCode: 'SALE2026' } },
        { name: 'a bigint', value: 12345678n },
        { name: 'a symbol', value: Symbol('SALE2026') }
      ];

      testCases.forEach(({ name, value }) => {
        it(`rejects ${name}`, () => {
          expect(validatePromoCode(value)).to.equal(false);
        });
      });
    });
  });
});
