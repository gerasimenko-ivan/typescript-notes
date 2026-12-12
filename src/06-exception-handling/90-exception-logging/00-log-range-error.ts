/**
 * Logs a RangeError's name+message; re-throws anything that isn't a RangeError
 * so genuine bugs aren't silently swallowed.
 *
 * Note: this is "log and continue" — appropriate for these demo scripts where
 * we want to *show* that a call throws and keep running. In production, you'd
 * usually also surface the error to the caller (re-throw, return a Result, etc.)
 * rather than only logging it.
 */
export function logRangeError(error: unknown) {
    if (error instanceof RangeError) {
        console.error(`${error.name}: ${error.message}`);
    } else {
        throw error;
    }
}
