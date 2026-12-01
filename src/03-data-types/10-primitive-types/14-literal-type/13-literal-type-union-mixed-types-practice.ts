export {};

/*
 * Literal Union Type (Mixed Types)
 *
 * Practical examples:
 */

// A toggle that can be on, off, or uninitialized
let toggle: true | false | null = null;

console.log(toggle);

toggle = false;

console.log(toggle);

// Or a survey answer that can be a number (1-5) or "Prefer not to say"
let rating: 1 | 2 | 3 | 4 | 5 | 'Prefer not to say' = 3;

console.log(rating);

rating = 'Prefer not to say';

console.log(rating);

/*
Output:
null
false
3
Prefer not to say
 */
