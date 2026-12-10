export {};

/*
 * Tuple with Optional Elements
 *
 *  - Optional elements must be the last elements of tuple
 *  - Reason: a required element cannot follow an optional one,
 *    there is no way to decide which element the caller omitted.
 */

// Optional elements go at the END
type OptionalTuple = [string, number?];
const a: OptionalTuple = ['hello'];     // ✅ valid
const b: OptionalTuple = ['hello', 42]; // ✅ valid
console.log(a); // Output: [ 'hello' ]
console.log(b); // Output: [ 'hello', 42 ]

// ❌ Error: A required element cannot follow an optional element.
// type OptionalTuple2 = [string?, number];


type OptionalTuple3 = [string, number?, boolean?];
const x: OptionalTuple3 = ['a'];          // ✅ valid
const y: OptionalTuple3 = ['a', 1];       // ✅ valid
const z: OptionalTuple3 = ['a', 1, true]; // ✅ valid

// ❌ Error: Type `boolean` is not assignable to type `number | undefined`
// const w: OptionalTuple3 = ['a', true];

console.log(x); // Output: [ 'a' ]
console.log(y); // Output: [ 'a', 1 ]
console.log(z); // Output: [ 'a', 1, true ]
