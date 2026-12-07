export {};

/*
 * Optional Parameter
 *
 *  - Can be omitted in the function call
 *  - Inside the function, its type is the declared type plus `undefined`
 *    (`name?: string` becomes `name: string | undefined`)
 *  - Must come after all required parameters
 */

function greet(name?: string): string {
    // `name` is `string | undefined` inside the function
    if (name === undefined) {
        return `Hello!`;
    }
    return `Hello, ${name}!`;
}
console.log(greet()); // Output: Hello!
console.log(greet('World')); // Output: Hello, World!

// Error: A required parameter cannot follow an optional parameter
// function bad(a?: number, b: number) {} // ❌ not allowed
