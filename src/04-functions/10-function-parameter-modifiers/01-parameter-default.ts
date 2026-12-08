export {};

/*
 * Default Parameter
 *
 *  - Uses a fallback value when no argument is provided
 *  - Inside the function, its type is the declared type
 *    (no `undefined` added, unlike an optional parameter)
 */

function greet(name = 'World'): string {
    // With a default, `name` is `string` inside the body (not `string | undefined`)
    return `Hello, ${name}!`;
}

console.log(greet()); // Output: Hello, World!
console.log(greet('Moon')); // Output: Hello, Moon!


let n = 1;
// Used below as an expression default
function getDefaultName(): string {
    return `Guest ${n++}`;
}

/*
 * Default can be an expression
 * Defaults are evaluated on every call, not once at definition:
 * (see different random numbers in the output)
 */
function greet2(name = getDefaultName()): string {
    return `Hello, ${name}!`;
}

console.log(greet2()); // Output: Hello, Guest 1!
console.log(greet2()); // Output: Hello, Guest 2!
console.log(greet2('Sun')); // Output: Hello, Sun!


/*
 * A parameter with a DEFAULT is allowed before a required one.
 * But the required parameter still must be supplied at the call site.
 */
function bad(a = 1, b: number) { return a + b; }

// Error: Expected 2 arguments, but got 1
// console.log(bad(2)); // ❌ not allowed

console.log(bad(2, 3));  // Output: 5
