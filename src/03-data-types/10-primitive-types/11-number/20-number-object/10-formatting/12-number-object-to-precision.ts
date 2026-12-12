import { logRangeError } from '../../../../../06-exception-handling/90-exception-logging/00-log-range-error.ts';

export {};

/*
 * Number Object. Formatting. toPrecision()
 *
 * toPrecision() returns a string representing a number
 * with a specified number of significant digits.
 *
 * FYI about significant digits:
 *  - 123.456 has 6 significant digits.
 *  - 0.00123 has 3 significant digits.
 *  - 1200 has 2, 3, or 4 significant digits depending on the intended precision
 *    (the trailing zeros are ambiguous without additional notation).
 */

const value: number = 123.456;

// toPrecision: returns a string
console.log(typeof value.toPrecision()); // Output: string

// toPrecision() with no argument is effectively toString()
console.log(value.toPrecision()); // Output: '123.456'

// toPrecision: returns total significant digits (integer + fraction)
console.log(value.toPrecision(1)); // Output: '1e+2'  — 1 sig fig
console.log(value.toPrecision(3)); // Output: '123'
console.log(value.toPrecision(4)); // Output: '123.5'
console.log(value.toPrecision(7)); // Output: '123.4560'

/*
 * toPrecision() switches to exponential notation when the internal
 * exponent e satisfies: e < -6 || e >= p
 * where p is the precision argument and e is the position of the
 * first significant digit (e.g., 123.456 → e = 2).
 */
console.log((0.00000123).toPrecision(3));  // Output: '0.00000123'
console.log((0.000000123).toPrecision(3)); // Output: '1.23e-7'
console.log((123).toPrecision(3));         // Output: '123'
console.log((1234).toPrecision(3));        // Output: '1.23e+3'

// Rounds to the requested number of significant digits
console.log((123.456).toPrecision(5)); // Output: '123.46'
console.log((123.456).toPrecision(4)); // Output: '123.5'

/*
 * toPrecision() for digits with zeros in the middle:
 * 123000789 has 9 significant digits: 1, 2, 3, 0, 0, 0, 7, 8, 9
 */
console.log((123000789).toPrecision(7)); // Output: '1.230008e+8'

// Trailing zeros are preserved to maintain precision:
console.log((1002).toPrecision(5));      // Output: '1002.0'
console.log((10002).toPrecision(4));      // Output: '1.000e+4'

// RangeError (argument should be integer in range [0; 100]:
try { (123).toPrecision(101); } catch (e) { logRangeError(e) }
try { (123).toPrecision(-1); }  catch (e) { logRangeError(e) }

// No error (result is the same as .toPrecision(100)):
console.log((123).toPrecision(100.999));
// Output: '123.0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000'
