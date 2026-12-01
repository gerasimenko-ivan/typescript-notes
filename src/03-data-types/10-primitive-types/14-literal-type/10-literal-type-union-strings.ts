export {};

/*
 * Literal Union Type (Strings)
 *
 * A union of literal types allows a variable
 * to accept only a predefined set of values.
 *
 * Why use this?
 * If we just used `string`, a typo like `direction = 'rigth'` would
 * compile fine and fail at runtime. Literal unions catch typos
 * at compile time and provide IDE autocomplete.
 */

// union of string literal types
let direction: 'left' | 'right' = 'left';

console.log(direction);

// ✅ valid: can be assigned one of the allowed literal values
direction = 'right';

/*
 * Type "up" is not assignable to type "left" | "right"
 */
// direction = 'up'; // ❌ not allowed

console.log(direction);

/*
Output:
left
right
 */
