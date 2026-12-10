export {};

/*
 * Readonly Tuple
 *
 *  - A `readonly` tuple cannot be mutated (no index assignment, no push/pop).
 *  - `readonly T[]` is assignable to `readonly U[]`, but NOT to mutable `U[]`.
 *    (Mutability is part of the type — you can't widen readonly → mutable.)
 */

const config: readonly [string, number] = ["port", 8080];

// config[0] = "host";   // ❌ Error: Cannot assign to `0` because it is a read-only property
// config.push("extra"); // ❌ Error: Property `push` does not exist on type `readonly [string, number]`
console.log(config); // Output: [ 'port', 8080 ]

// A `readonly` tuple is assignable to a `readonly` array, but NOT a mutable array
const asArr: readonly (string | number)[] = config; // ✅ OK
// const asMutable: (string | number)[] = config;   // ❌ Error:
// The type `readonly [string, number]` is readonly and
// cannot be assigned to the mutable type `(string | number)[]`

console.log(asArr); // Output: [ 'port', 8080 ]


// `as const` produces a readonly tuple
const literal = ["a", "b", 10] as const; // type: `readonly ["a", "b", 10]`

// literal.push("a"); // ❌ Error: Property push does not exist on type `readonly ["a", "b", 10]`
console.log(literal); // Output: [ 'a', 'b', 10 ]
