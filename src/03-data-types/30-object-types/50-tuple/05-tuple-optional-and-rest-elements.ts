export {};

/*
 * Tuple: Optional and Rest Elements
 *
 *  - An optional element may precede a rest element, but not follow it.
 *  - Rationale: a rest can absorb all remaining slots, so a trailing
 *    optional's presence would be ambiguous.
 */

// Optional before rest: allowed
type OptionalAndRest = [string?, ...number[]];

const a: OptionalAndRest = [];             // ✅ valid
const b: OptionalAndRest = ['A'];          // ✅ valid
const c: OptionalAndRest = ['A', 1, 2, 3]; // ✅ valid

// The optional is positional: a leading number collides with the `string?`
// slot rather than falling into `...number[]`.
// const d: OptionalAndRest = [1, 2]; // ❌ Type `number` is not assignable to type `string`

console.log(a); // Output: []
console.log(b); // Output: [ 'A' ]
console.log(c); // Output: [ 'A', 1, 2, 3 ]

// Optional after rest: not allowed
// type RestAndStringOptional = [...number[], string?]; // ❌ An optional element cannot follow a rest element.
