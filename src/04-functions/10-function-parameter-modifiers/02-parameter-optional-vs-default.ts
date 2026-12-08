export {};

/*
 * Optional vs Default Function Parameter
 *
 *  - optional (`?`):  type is `T | undefined`; when omitted, it becomes `undefined`
 *  - default (`=`):   type is `T | undefined`; fallback applies when omitted or undefined,
 *                     and inside the body it is narrowed to `T`
 */

// name: string | undefined
function greetA(name?: string) {
    console.log(`A: Hello, ${name}!`);
}

// name: string
function greetB(name = 'World') {
    console.log(`B: Hello, ${name}!`);
}

greetA(); // Output: A: Hello, undefined!
greetA('Tom'); // Output: A: Hello, Tom!

greetB(); // Output: B: Hello, World!
greetB(undefined); // Output: B: Hello, World!
greetB('Jim'); // Output: B: Hello, Jim!

/*
 * A default is redundant if the parameter is already optional.
 * Error: Parameter cannot have question mark and initializer.
 */
// function greetC(name?: string = 'World') {} // ❌ not allowed

// Optional parameter must come after all required parameters
function greetD(name1: string, name2?: string) {
    const optionalPerson = name2 ? ` & ${name2}` : '';
    console.log(`D: Hello, ${name1}${optionalPerson}!`);
}

greetD('Ben'); // Output: D: Hello, Ben!
greetD('Ben', 'Sam'); // Output: D: Hello, Ben & Sam!

/*
 * Default parameter
 */
function greetE(name1: string, name2 = 'everybody') {
    console.log(`E: ${name1} says 'Hello!' to ${name2}`);
}

greetE('John'); // Output: E: John says 'Hello!' to everybody
greetE('Smit', 'Ray'); // Output: E: Smit says 'Hello!' to Ray

/*
 * A default parameter may also precede a required one; however,
 * the argument must always be provided in that case,
 * so the "default" actually applies only when argument is undefined.
 */
function greetF(name1 = 'Anonymous', name2: string) {
    console.log(`F: ${name1} & ${name2}`);
}

greetF(undefined, 'Sam'); // Output: F: Anonymous & Sam
// greetF('Sam');         // ❌ TS2554: Expected 2 arguments, but got 1
