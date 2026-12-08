export {};

/*
 * Rest Parameters
 *
 *  - A rest parameter allows a function to accept an arbitrary number of arguments.
 *  - The arguments are collected into an array inside the function.
 *  - A function can have only one rest parameter, and it must be the last parameter.
 */

function logSum(...nums: number[]): void {
    // nums is a regular number[] array inside the function.
    console.log(nums);
    console.log(nums.reduce((a, b) => a + b, 0));
}

logSum();
// Output (nums): []
// Output (sum):  0
logSum(1, 2, 3);
// Output (nums): [ 1, 2, 3 ]
// Output (sum):  6

// x is mandatory; nums can contain zero or more numbers
function logSumXAndAll(x: number, ...nums: number[]): void {
    console.log(x + nums.reduce((a, b) => a + b, 0));
}

logSumXAndAll(13); // Output: 13
logSumXAndAll(13, 1, 2, 3); // Output: 19

// Error: A rest parameter must be last in a parameter list
// function bad(...nums: number[], x: number) {} // ❌ not allowed
