export {};

/*
 * Literal Union Type (Numbers)
 *
 * A union of number literal types allows a variable
 * to accept only a predefined set of numeric values.
 *
 * Why use this?
 * If statusCode were just `number`, `statusCode = 999` would compile
 * just fine, even if 999 isn't a valid HTTP status for your API.
 */

let statusCode: 200 | 400 | 501 = 400;

console.log(statusCode);

// ✅ valid: can be assigned one of the allowed literal values
statusCode = 501;

/*
 * Error: Type 404 is not assignable to type 200 | 400 | 501
 */
// statusCode = 404; // ❌ not allowed

console.log(statusCode);

/*
Output:
400
501
 */
