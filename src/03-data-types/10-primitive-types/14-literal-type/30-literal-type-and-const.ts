export {};

/*
 * Const Assertions
 *
 * A const declaration preserves literal types for primitive values.
 *
 * An 'as const' assertion prevents literal widening and makes
 * object properties readonly and array literals readonly tuples.
 *
 * readonly means the property cannot be reassigned at all,
 * even to the same value.
 */

/*
 * Inferred type: "active", because it is a const declaration
 * and reassignment is impossible
 */
const status1 = 'active';
// status1 = 'active'; // ❌ not allowed

console.log(status1);

/*
 * Inferred type: string, because let declaration allows to reassign value
 */
let status2 = 'active';

console.log(status2);

status2 = 'pending'; // ✅ valid

console.log(status2);

/*
 * Inferred property type: string
 */
const status3 = {
    status: 'active',
};

console.log(status3);

/*
 * Important: const before status3 does not make object's properties readonly
 */
status3.status = 'inactive'; // ✅ valid

/*
 * Inferred property type: "active", readonly
 */
const status4 = {
    status: 'active',
} as const;

// status4.status = 'active'; // ❌ not allowed
// status4.status = 'inactive'; // ❌ not allowed

console.log(status1, status2, status3, status4);

/*
Output:
active
active
pending
{ status: 'active' }
active pending { status: 'inactive' } { status: 'active' }
 */
