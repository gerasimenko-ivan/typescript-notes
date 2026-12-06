export {};

/*
 * Comparison: Arrow Function vs Function Expression
 *
 * Both forms can be:
 *  - assigned to a variable (named, reusable)
 *  - passed inline as an argument (anonymous callback)
 *
 * The results are identical; the difference is syntax and
 * (outside the scope of this file) `this` binding and hoisting.
 */

const numbers = [1, 2, 3, 4];

/*
 * 1) arrow function assigned to a const (most explicit):
 *    - no contextual type, so `n` must be annotated
 *    - return type could be inferred, but is explicit for consistency
 */
const isOdd1 = (n: number): boolean => n % 2 === 1;
const odds1 = numbers.filter(isOdd1);

/*
 * 2) arrow function passed directly as an argument (most inferred):
 *    - `filter` supplies the callback type, so `n` and the return are inferred
 */
const odds2 = numbers.filter((n) => n % 2 === 1);

console.log(odds1); // Output: [ 1, 3 ]
console.log(odds2); // Output: [ 1, 3 ]

/*
 * 3) function expression assigned to a const (most explicit):
 *    - function expressions always use a block body (no expression-body shorthand)
 *    - no contextual type, so `n` must be annotated
 *    - return type could be inferred, but is explicit for consistency
 */
const isOdd3 = function (n: number): boolean {
    return n % 2 === 1;
};
const odds3 = numbers.filter(isOdd3);

/*
 * 4) function expression passed directly as an argument (most inferred):
 *    - `filter` supplies the callback type, so `n` and the return are inferred
 */
const odds4 = numbers.filter(function (n) {
    return n % 2 === 1;
});

console.log(odds3); // Output: [ 1, 3 ]
console.log(odds4); // Output: [ 1, 3 ]
