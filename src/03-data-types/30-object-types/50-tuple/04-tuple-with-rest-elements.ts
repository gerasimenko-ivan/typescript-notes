export {};

/*
 * Tuple with Rest Elements (Variadic Tuples)
 *
 *  - Rest elements can be anywhere in the tuple.
 *  - Only one rest element (hence: no rest follows a rest,
 *    directly or after required elements).
 */

// Rest elements in the end (TS 4.0+)
type StringsAndNumbers = [string, ...number[]];
const a: StringsAndNumbers = ['first'];          // ✅ valid
const b: StringsAndNumbers = ['first', 1, 2, 3]; // ✅ valid
// const bad: StringsAndNumbers = [1, 2, 3];     // ❌ Type 'number' is not assignable to type 'string'
console.log(a); // Output: [ 'first' ]
console.log(b); // Output: [ 'first', 1, 2, 3 ]

// Rest in the middle (TS 4.2+)
type Mid = [string, ...number[], boolean];
const c: Mid = ['a', true];          // ✅ valid
const d: Mid = ['a', 1, 2, 3, true]; // ✅ valid
console.log(c); // Output: [ 'a', true ]
console.log(d); // Output: [ 'a', 1, 2, 3, true ]

// Rest in the first position (TS 4.2+)
type First = [...number[], boolean];
const e: First = [true];          // ✅ valid
const f: First = [1, 2, 3, true]; // ✅ valid
console.log(e); // Output: [ true ]
console.log(f); // Output: [ 1, 2, 3, true ]

// Rest of the same type as the required element:
type NumberAndNumber = [...number[], number]; // ✅ valid
const g: NumberAndNumber = [99];              // ✅ valid
const h: NumberAndNumber = [1, 2, 3, 99];     // ✅ valid
// const bad: NumberAndNumber = []; // ❌ Source has 0 element(s) but target requires 1
console.log(g); // Output: [ 99 ]
console.log(h); // Output: [ 1, 2, 3, 99 ]

// Restrictions:
// type Bad1 = [...string[], ...number[]]; // ❌ A rest element cannot follow another rest element.
// Even a required element between them doesn't help:
// type Bad2 = [...string[], boolean, ...number[]]; // ❌ A rest element cannot follow another rest element.
