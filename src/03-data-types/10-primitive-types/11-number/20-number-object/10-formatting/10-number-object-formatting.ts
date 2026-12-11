export {};

/*
 * Number Object. Formatting Methods
 *
 *  - toFixed()
 *  - toPrecision()
 *  - toExponential()
 *  - toString()
 */

const n = 1234.5678;

console.log(n.toFixed(2));       // Output: '1234.57'   fixed decimal places
console.log(n.toPrecision(2));      // Output: '1.2e+3'    fixed significant digits
console.log(n.toExponential(2)); // Output: '1.23e+3'   forced exponential
console.log(n.toString(16));           // Output: '4d2.9157…' base 16
