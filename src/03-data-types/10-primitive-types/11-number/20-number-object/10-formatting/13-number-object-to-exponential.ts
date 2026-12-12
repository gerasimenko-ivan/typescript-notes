import { logRangeError } from '../../../../../06-exception-handling/90-exception-logging/00-log-range-error.ts';

export {};

/*
 * Number Object. Formatting. toExponential()
 *
 *  - toExponential() converts a number to exponential notation
 *    and returns a string.
 *  - fractionDigits specifies the number of digits
 *    after the decimal point in the mantissa.
 *
 * 1.23456 - mantissa (significand)
 * e+2 - exponent (power of 10)
 */

const value: number = 123.456;

// all significand digits in mantissa:
console.log(value.toExponential()); // Output: '1.23456e+2'

// rounding:
console.log(value.toExponential(3)); // Output: '1.235e+2'
console.log(value.toExponential(2)); // Output: '1.23e+2'
console.log(value.toExponential(0)); // Output: '1e+2'

// additional zeros at the end:
console.log((0.00042).toExponential(3)); // Output: '4.200e-4'

// negative number:
console.log((-123.456).toExponential(3)); // Output: '-1.235e+2'

// zero:
console.log((0).toExponential()); // Output: '0e+0'
console.log((0).toExponential(1)); // Output: '0.0e+0'

// RangeError (argument should be integer in range [0; 100]:
try { (123).toExponential(101); } catch (e) { logRangeError(e) }
try { (123).toExponential(-1); }  catch (e) { logRangeError(e) }

// No error (result is the same as .toExponential(100)):
console.log((123).toExponential(100.999));
// Output: '1.2300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000e+2'
