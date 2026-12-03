export {};

/*
 * Named Function Expression
 *
 * A function expression can have an explicit name.
 * This name is only accessible inside the function body.
 *
 * Named function expressions are particularly useful for recursion.
 */

const nFactorial = function factorial(n: number): number {
    if (n < 1) {
        return 1;
    }
    // factorial() is only available inside the function body
    // it is used for recursion here
    return n * factorial(n - 1);
};

console.log(nFactorial(0)); // Output: 1
console.log(nFactorial(1)); // Output: 1
console.log(nFactorial(2)); // Output: 2
console.log(nFactorial(3)); // Output: 6
console.log(nFactorial(4)); // Output: 24

/*
 * Error: Cannot find name factorial
 * The inner name is not visible outside the function expression.
 */
// factorial(10); // ❌ not allowed
