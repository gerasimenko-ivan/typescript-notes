export {};

/*
 * Function Declaration
 *
 *  - Starts with the `function` keyword
 *  - Must have a name (right after the `function` keyword)
 *  - Can have parameters and/or a return value
 */

/*
 * Function declaration
 * No parameters, no return value
 * `: void` means this function returns nothing
 */
function helloWorld(): void {
    console.log('Hello World');
}

// Call of the function
helloWorld(); // Output: Hello World


/*
 * Function declaration
 * One parameter, one return value
 */
function sayHelloTo(name: string): string {
    return `Hello, ${name}!`;
}

/*
 * Call of the function and logging its return value to console
 */
console.log(sayHelloTo('World')); // Output: Hello, World!
console.log(sayHelloTo('Moon'));  // Output: Hello, Moon!
