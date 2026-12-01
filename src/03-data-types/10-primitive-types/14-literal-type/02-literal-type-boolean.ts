export {};

/*
 * Boolean Literal Type
 *
 * true and false can be used as individual literal types.
 */

let isActive: true = true;

/*
 * Error: Type 'false' is not assignable to type 'true'.
 */
// isActive = false; // ❌ not allowed

console.log(isActive);

/*
 * The boolean type is equivalent to the union of two boolean literal types:
 * true | false
 */
let isEnabled: true | false = true;
// Same as:
// let isEnabled: boolean = true;

console.log(isEnabled);

isEnabled = false;

console.log(isEnabled);

/*
Output:
true
true
false
 */