export {};

/*
 * Labeled Tuples
 *
 *  - Labels make the tuple self-documenting.
 *  - Labels appear in IDE tooltips and error messages.
 *  - Labels are purely documentation: they do NOT affect assignability.
 *    `[a: number, b: number]` and `[x: number, y: number]` are the same type.
 */

type Point = [x: number, y: number];
type Range = [start: number, end: number];
type HttpEntry = [statusCode: number, message: string];

const point: Point = [10, 20];
const range: Range = [0, 100];
const http404: HttpEntry = [404, 'Not Found'];

console.log(point);   // Output: [ 10, 20 ]
console.log(range);   // Output: [ 0, 100 ]
console.log(http404); // Output: [ 404, 'Not Found' ]


/*
 * Labels appear in IDE tooltips and error messages:
 * ❌ Error:
 * Type `[number, number, number]` is not assignable to type `Point`.
 * Source has 3 element(s) but target allows only 2.
 */
// const bad: Point = [10, 20, 30];


// Note: labels are purely for documentation, they don't affect assignability.
const alsoPoint: [a: number, b: number] = point; // ✅ valid
console.log(alsoPoint); // Output: [ 10, 20 ]

const backToPoint: Point = alsoPoint; // ✅ valid (reverse direction too)
console.log(backToPoint); // Output: [ 10, 20 ]
