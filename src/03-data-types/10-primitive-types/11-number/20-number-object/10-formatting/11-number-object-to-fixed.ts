export {};

/*
 * Number Object. Formatting. toFixed()
 *
 * toFixed() rounds half away from zero
 * (half-up for positives, half-down for negatives),
 * returns this value as a string.
 *
 * But be careful because the input is a binary float,
 * not the decimal you typed.
 */

const value: number = 123.456;

// toFixed: returns a string
console.log(typeof value.toFixed(0)); // Output: string

// toFixed: returns string representation of a number with fixed number of decimals
console.log(value.toFixed(0)); // Output: 123
console.log(value.toFixed(2)); // Output: 123.46
console.log(value.toFixed(4)); // Output: 123.4560

/*
 * toFixed: rounds half away from zero
 * but binary floating-point precision can affect the result
 */
console.log((2.499).toFixed(0)); // Output: '2'
console.log((2.5).toFixed(0));   // Output: '3'
console.log((-2.49).toFixed(0)); // Output: '-2'
console.log((-2.5).toFixed(0));  // Output: '-3'  (half away from zero, not banker's rounding)

console.log((1.005).toFixed(2));   // Output: '1.00' (not '1.01'!) — 1.005 is really 1.00499...
console.log((-0.0001).toFixed(2)); // Output: '-0.00'  (surprise negative zero)
