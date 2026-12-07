export {};

/*
 * Function Parameters and Arguments
 *
 *  - Parameters are the variables declared in the function signature:
 *    they describe what the function can accept.
 *  - Arguments are the values actually passed in the call:
 *    they are the input the function receives.
 *
 * The same function has parameters (in its definition)
 * and receives arguments (in each call).
 */

// `a` and `b` are parameters (in the declaration)
function sum(a: number, b: number): number {
    return a + b;
}

/*
 * `2` and `4` are arguments (in the call of `sum`)
 * The returned value of `sum(2, 4)` becomes the argument to `console.log`
 */
console.log(sum(2, 4)); // Output: 6
