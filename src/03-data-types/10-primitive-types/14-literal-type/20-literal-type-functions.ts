export {};

/*
 * Literal Types with Functions
 *
 * Literal types can restrict the values
 * accepted and/or returned by function.
 */

function setStatus(status: 'active' | 'inactive'): 0 | 1 {
    console.log(`Status: ${status}`);

    if (status === 'active') {
        return 1;
    } else if (status === 'inactive') {
        return 0;
    }

    // TypeScript knows this is unreachable (status is type 'never' here),
    // but we need it to satisfy the return type contract.
    throw new Error(`Unexpected status: ${status}`);
}

console.log(setStatus('active'));
console.log(setStatus('inactive'));

/*
 * Error:
 * Argument of type "pending" is not assignable to
 * parameter of type "active" | "inactive"
 */
// setStatus('pending'); // ❌ not allowed

/*
Output:
Status: active
1
Status: inactive
0
 */
