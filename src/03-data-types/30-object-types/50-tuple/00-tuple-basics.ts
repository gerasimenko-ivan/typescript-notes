export {};

/*
 * Tuple Basics
 *
 * A tuple is an array with a fixed number of elements
 * whose types are known at each position.
 */

// let: the tuple binding can be reassigned
let person: [string, number];

person = ['Alice', 30];   // ✅ valid
// person = [30, 'Alice']; // ❌ Error: Type 'number' is not assignable to type 'string'
// person = ['Alice'];     // ❌ Error: Source has 1 element(s), target requires 2
// person = ['Alice', 30, true]; // ❌ Error: Source has 3 element(s)

// Accessing by index gives you the exact type
const name: string = person[0];
const age: number = person[1];
// const oops: boolean = person[0]; // ❌ Error: Type 'string' is not assignable to type 'boolean'

console.log(name); // Output: Alice
console.log(age); // Output: 30

person[0] = 'Tom';
// person[0] = 10; // ❌ Error: Type number is not assignable to type string
console.log(person[0]); // Output: Tom

person = ['Jim', 15];
console.log(person); // Output: [ 'Jim', 15 ]


/*
 * 3 elements example.
 * const: the tuple binding cannot be reassigned, but its elements can.
 */
const userLocation: [string, number, number] = ['Guest 1', 13.5, -4.0];

console.log(userLocation); // Output: [ 'Guest 1', 13.5, -4 ]

// Although, userLocation is const, elements could be reassigned
userLocation[0] = 'Guest 2';
userLocation[2] = 7.3;

console.log(userLocation); // Output: [ 'Guest 2', 13.5, 7.3 ]

// ❌ Error: Cannot assign to `userLocation` because it is a constant
// userLocation = ['Guest 1', 13.5, -4.0];
