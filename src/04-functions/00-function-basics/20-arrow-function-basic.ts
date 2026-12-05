export {};

/*
 * Arrow Function (Basic Examples)
 *
 *  - Uses the `=>` syntax instead of the `function` keyword
 *  - Is always a function expression (assigned to a variable or passed inline)
 *  - Is not hoisted: cannot be called before its definition line
 *  - Has no own `this` (unlike `function`, see the classes/this example)
 */

/*
 * No params, no return (block body `{...}`)
 */
const helloWorld = (): void => {
    console.log('Hello World');
};

helloWorld(); // Output: Hello World


/*
 * One param, one return
 * expression body, implicit return
 * (no `return` command before returned value `Hello, ${name}!`)
 */
const sayHelloTo = (name: string): string => `Hello, ${name}!`;

console.log(sayHelloTo('World')); // Output: Hello, World!


/*
 * Two params, block body, explicit return
 */
const sum = (a: number, b: number): number => {
    return a + b;
};

console.log(sum(1, 2));  // Output: 3
