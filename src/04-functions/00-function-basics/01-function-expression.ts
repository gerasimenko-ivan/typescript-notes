export {};

/*
 * Function Expression
 *
 *  - The function is created as an expression and assigned to a variable
 *    (const sayHelloTo)
 *  - The function itself can be anonymous (the variable `sayHelloTo` gives it a name)
 *  - The variable holds a reference to the function and is used to invoke it.
 *  - Is NOT hoisted (cannot be called before its definition line)
 */

const sayHelloTo = function (name: string): string {
    return `Hello, ${name}!`;
};

console.log(sayHelloTo('World')); // Output: Hello, World!
console.log(sayHelloTo('Moon'));  // Output: Hello, Moon!
