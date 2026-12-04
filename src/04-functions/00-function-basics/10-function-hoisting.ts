export {};

/*
 * Function Hoisting
 *
 *  - Function declarations are hoisted and can be called before declaration.
 *  - Function expressions assigned to const/let variables cannot be called
 *    before the variable initialization.
 *    (calling it earlier throws: "used before its declaration")
 */

/*
 * Function `helloWorld` is called before its declaration
 */
helloWorld(); // Output: Hello World

function helloWorld(): void {
    console.log('Hello World');
}


/*
 * Error: Block-scoped variable helloMoon used before its declaration.
 */
// helloMoon(); // ❌ not allowed

const helloMoon = function (): void {
    console.log('Hello Moon');
};

/*
 * Function `helloMoon` is called after the assignment
 */
helloMoon(); // Output: Hello Moon
