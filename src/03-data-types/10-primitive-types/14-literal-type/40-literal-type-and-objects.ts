export {};

/*
 * Literal Types in Objects (Discriminated Unions)
 *
 * When an object property uses a literal type (like 'circle' or 'square'),
 * it acts as a "discriminant" (a tag).
 *
 * TypeScript uses this tag to automatically narrow down the type,
 * allowing you to safely access properties that belong only to
 * a specific shape.
 */

interface Circle {
    kind: 'circle'; // Literal type (discriminant)
    radius: number;
}

interface Square {
    kind: 'square'; // Literal type (discriminant)
    sideLength: number;
}

// A union of object types
type Shape = Circle | Square;

function getArea(shape: Shape): number {
    /*
     * TypeScript looks at the literal `kind` property to narrow the type.
     * Inside this `if` block, TypeScript KNOWS `shape` is a Circle.
     */
    if (shape.kind === 'circle') {
        return Math.PI * shape.radius ** 2;
    }

    /*
     * Inside this `if` block, TypeScript KNOWS `shape` is a Square.
     */
    if (shape.kind === 'square') {
        return shape.sideLength ** 2;
    }

    /*
     * Throwing Error instead of if-else statement is used because
     * it provides protections against scenario:
     *  1) new shape introduced
     *  2) getArea is not updated
     *  3) calculation is made wrong for new shape
     */
    throw new Error(`Unsupported shape: ${shape}`);
}

const myCircle: Shape = { kind: 'circle', radius: 10 };
const mySquare: Shape = { kind: 'square', sideLength: 5 };

console.log(`Circle Area: ${getArea(myCircle)}`);
console.log(`Square Area: ${getArea(mySquare)}`);

/*
 * Error: Type '"triangle"' is not assignable to type '"circle" | "square"'.
 */
// const myTriangle: Shape = { kind: 'triangle', base: 10, height: 5 }; // ❌ not allowed

/*
Output:
Circle Area: 314.1592653589793
Square Area: 25
 */