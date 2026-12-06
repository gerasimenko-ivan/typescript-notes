export {};

/*
 * Arrow Function Callbacks
 *
 *  - An arrow function can be passed as an argument to another function
 *    (functions are values)
 *  - This is the main real-world use of arrow functions
 */

const numbers = [1, 2, 3, 4];

// Parameter is contextually typed as number; return type is inferred as number:
// (n: number): number => ...
const doubled = numbers.map((n) => n * 2);

console.log(doubled); // Output: [ 2, 4, 6, 8 ]

// Parameter is contextually typed as number; return type is inferred as boolean:
// (n: number): boolean => ...
const evens = numbers.filter((n) => n % 2 === 0);

console.log(evens); // Output: [ 2, 4 ]
