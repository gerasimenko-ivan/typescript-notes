export {};

/*
 * Tuple for Destructuring
 *
 *  - Destructuring preserves positional types.
 *  - Tuples make ideal return types for "multiple values."
 */

// Array destructuring keeps positional types
const rgb: [number, number, number] = [255, 128, 0];
const [red, green, blue] = rgb; // red: number, green: number, blue: number
console.log(red, green, blue); // Output: 255 128 0

/*
 * Useful for function return values (the classic useState pattern).
 * Function below returns tuple of boolean and function semantics.
 */
function initToggle(): [boolean, () => boolean] {
    let state = false;
    const toggle = () => { state = !state; return state; };
    return [state, toggle];
}

let [isOn, toggle] = initToggle();     // isOn: boolean, toggle: () => boolean
console.log(`isOn: ${isOn}`); // Output: isOn: false
console.log(toggle);                   // Output: [Function: toggle]

isOn = toggle();
console.log(`isOn: ${isOn}`);   // Output: isOn: true

let [isOn2, toggle2] = initToggle();
console.log(`isOn: ${isOn}`);   // Output: isOn: true
console.log(`isOn2: ${isOn2}`); // Output: isOn2: false


let first = 1, second = 2;
console.log(first, second); // Output: 1 2

/*
 * Swapping variables without a temp variable
 * This is array destructuring — a tuple type isn't required.
 */
[first, second] = [second, first];
console.log(first, second); // Output: 2 1
