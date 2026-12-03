export {};

/*
 * Named Function Expression
 *
 * This file adds input validation and a `safe` wrapper that catches
 * the thrown errors and logs them instead of crashing the program.
 */

const nFactorial = function factorial(n: number): number {
    // The first two checks guard against unsupported input:
    // floating point numbers and negative numbers.
    if (!Number.isInteger(n)) {
        throw new Error('Not implemented for floating-point number');
    }
    if (n < 0) {
        throw new RangeError('Factorial is not defined for negative numbers');
    }
    if (n < 1) {
        return 1;
    }
    return n * factorial(n - 1);
};

function tryNFactorial(n: number): void {
    try {
        console.log(nFactorial(n));
    } catch (e) {
        if (e instanceof Error) {
            console.error(e.message);
        } else {
            console.error(e);
        }
    }
}

tryNFactorial(-1); // Output: Factorial is not defined for negative numbers
tryNFactorial(0); // Output: 1
tryNFactorial(1); // Output: 1
tryNFactorial(2); // Output: 2
tryNFactorial(3); // Output: 6
tryNFactorial(3.3); // Output: Not implemented for floating-point number
