export {};

/*
 * String Literal Type
 *
 * A string literal type represents a type with a single specific string value.
 *
 * In practice, a union of literal types is used to provide
 * a specific set of values.
 *
 *   * For more union examples, see:
 *     src/03-data-types/50-type-composition/51-union-type
 */

let name: string = 'John';  // general string type
let direction: 'up' = 'up'; // string literal type

console.log(name);

// can be assigned any string value
name = 'Ben'; // name can be assigned with any string value

/*
 * Type "down" is not assignable to type "up"
 */
// direction = 'down'; // ❌ not allowed

console.log(name);
console.log(direction);

/*
Output:
John
Ben
up
 */
