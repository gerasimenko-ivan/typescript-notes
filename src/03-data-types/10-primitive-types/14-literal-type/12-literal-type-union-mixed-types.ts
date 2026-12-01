export {};

/*
 * Literal Union Type (Mixed Types)
 *
 * A union of mixed literal types allows a variable
 * to accept only a predefined set of values of different types.
 */

let answer: 0 | 1 | true | false | 'Yes' | 'No' = 0;

console.log(answer);

answer = true;

console.log(answer);

/*
 * Error:
 * Type "Y" is not assignable to type boolean | 0 | 1 | "Yes" | "No"
 * Note: TypeScript treats 'true | false' as boolean
 */
// answer = 'Y'; // ❌ not allowed

answer = 'No';

console.log(answer);

/*
Output:
0
true
No
 */
