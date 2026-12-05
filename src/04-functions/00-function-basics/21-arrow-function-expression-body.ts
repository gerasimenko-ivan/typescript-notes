export {};

/*
 * Arrow Function Expression Body
 *
 *  - An expression body implicitly returns the result of the expression.
 *  - To implicitly return an object literal, wrap it in parentheses.
 *  - A block body requires an explicit return statement to return a value.
 */

/*
 * Implicit return of a single expression
 * (Inferred return type: number)
 */
const double = (n: number) => n * 2;

/*
 * Block body: explicit return
 * (Inferred return type: number)
 */
const square = (n: number) => {
    return n * n;
};

console.log(double(5)); // Output: 10
console.log(square(5)); // Output: 25

/*
 * Parentheses are used to implicitly return an object
 * (Inferred return type: { name: string }. An object is returned)
 */
const makeUser = (name: string) => ({ name });

/*
 * A block body requires an explicit return statement.
 * `{` at the start of the body is parsed as a BLOCK, not an object;
 * wrapping in parens forces it to be parsed as an EXPRESSION.
 * (Inferred return type: void; returns undefined at runtime)
 */
const broken = (name: string) => { name }; // block body {}, no explicit return

console.log(makeUser('John')); // Output: { name: 'John' }
console.log(broken('John'));   // Output: undefined
