import { expect } from 'chai';
import { beforeEach, describe, it } from 'mocha';
import { validatePromoCode } from '../src/validatePromoCode.js';

describe('validatePromoCode', () => {
  describe('Smoke testing', () => {
    it('accepts a valid promo code', () => {
      expect(validatePromoCode('SUMMER25')).to.be.true;
    });

    it('rejects a lowercase promo code', () => {
      expect(validatePromoCode('summer25')).to.be.false;
    });

    it('rejects a short promo code', () => {
      expect(validatePromoCode('VIP1')).to.be.false;
    });
  });

  describe('Domain testing', () => {
    describe('Positive testing', () => {
      it('accepts a promo code containing only digits', () => {
        expect(validatePromoCode('12345678')).to.be.true;
      });

      it('accepts a promo code with separated hyphens', () => {
        expect(validatePromoCode('SALE-20-26')).to.be.true;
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
        }
      ];

      testCases.forEach(({ name, change }) => {
        it(name, () => {
          promoCode = change(promoCode);
          expect(validatePromoCode(promoCode)).to.be.false;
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
        { name: 'an array', value: ['SALE2026'] }
      ];

      testCases.forEach(({ name, value }) => {
        it(`rejects ${name}`, () => {
          expect(validatePromoCode(value)).to.be.false;
        });
      });
    });
  });
});
