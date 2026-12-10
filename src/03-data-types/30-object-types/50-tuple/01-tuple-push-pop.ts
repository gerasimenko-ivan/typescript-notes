export {};

/*
 * Push-Pop on Tuples
 *
 *  - push/pop are inherited from Array
 *  - push/pop are a hole in TypeScript's tuple safety.
 *  - They are allowed by the type system, but
 *    they silently break the tuple's length guarantee.
 *  - This is why readonly tuples exist.
 *
 * Key idea is not "push works", it's "this is why `readonly` tuples exist."
 */

const userLocation: [string, number, number] = ['Guest 1', 13.5, -4.0];

console.log(userLocation.pop());  // Output: -4
console.log(userLocation);        // Output: [ 'Guest 1', 13.5 ]
console.log(userLocation.pop());  // Output: 13.5
console.log(userLocation);        // Output: [ 'Guest 1' ]
console.log(userLocation.pop());  // Output: Guest 1
console.log(userLocation);        // Output: []

// Type still says 3 elements, runtime says 0:
console.log(userLocation.length); // Output: 0

// But type is still the same
type UserLocation = typeof userLocation;
/*
 * ❌ Error:
 * Type `[]` is not assignable to type `[string, number, number]`
 * Source has `0` element(s) but target requires `3`
 */

// const userLocation2: UserLocation = [];
const userLocation3: UserLocation = ['Guest 3', 1.2, 5.6];
console.log(userLocation3); // Output: [ 'Guest 3', 1.2, 5.6 ]

/*
 * ❌ Error: Argument of type `boolean` is not assignable
 * to parameter of type `string | number`
 */
// userLocation.push(true);
userLocation.push(-9);
userLocation.push(3.3);
userLocation.push('Guest 2');
userLocation.push('What is going on?');
console.log(userLocation); // Output: [ -9, 3.3, 'Guest 2', 'What is going on?' ]

// Type still says 3 elements, runtime says 4:
console.log(userLocation.length); // Output: 4
