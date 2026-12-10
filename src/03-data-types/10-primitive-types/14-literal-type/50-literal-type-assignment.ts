export {};

/*
 * Literal Type Assignment
 *
 *  - Literal type is a TS-only concept:
 *  - There is no runtime distinction between 'up', 'down', or string
 *  - Runtime typeof is always "string" for any string, etc.
 */

const directionUp: 'up' | 'down' = 'up';
const directionDown: 'up' | 'down' = 'down';

/*
 * A widening assignment:
 * a narrower type `'up' | 'down'` is assignable to a wider type `string`
 */
const direction: string = directionUp;

console.log(direction);          // Output: up
console.log(typeof direction);   // Output: string
console.log(typeof directionUp); // Output: string // Why?

// ❌ Type-checking error: Type `'down'` is not assignable to type `'DOWN'`:
// const newDirectionDown1: 'DOWN' = directionDown;
// TypeScript allows this assignment because `'down'` is a member of the union `'up' | 'down'`
const newDirectionDown2: 'down' = directionDown;

console.log(newDirectionDown2);        // Output: down
console.log(typeof newDirectionDown2); // Output: string // Why?
console.log(typeof directionDown);     // Output: string // Why?


const one: 1 | 2 = 1;
console.log(one);        // Output: 1
console.log(typeof one); // Output: number
