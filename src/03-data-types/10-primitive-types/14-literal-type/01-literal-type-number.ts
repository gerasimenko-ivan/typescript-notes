export {};

/*
 * Number Literal Types
 *
 * A number literal type represents a type with one specific numeric value.
 */

let statusCode: 200 = 200;
let temperature36_6: 36.6 = 36.6;

/*
 * Error: Type '404' is not assignable to type '200'.
 */
// statusCode = 404; // ❌ not allowed

console.log(statusCode);
console.log(temperature36_6);

/*
Output:
200
36.6
 */
