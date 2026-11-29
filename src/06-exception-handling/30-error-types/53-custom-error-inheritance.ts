export {};
/*
 * Custom Error Inheritance
 *
 * Custom error classes can inherit from another
 * custom error class.
 *
 * This allows related errors to share common properties
 * and be handled through their parent class.
 */
type AppErrorCodes = 'USER_NOT_FOUND' | 'INVALID_USER_ID';

interface AppErrorParams {
    code: AppErrorCodes;
    message: string;
}

interface UserErrorParams extends AppErrorParams {
    userId: number;
}

class AppError extends Error {
    public readonly code: AppErrorCodes;

    constructor(params: AppErrorParams) {
        super(params.message);

        this.code = params.code;
        this.name = new.target.name;
    }
}

class UserError extends AppError {
    public userId: number;

    constructor(params: UserErrorParams) {
        super(params);
        this.userId = params.userId;
    }
}

class UserNotFoundError extends UserError {
    constructor(userId: number) {
        super({
            code: 'USER_NOT_FOUND',
            message: `User id=${userId} was not found`,
            userId: userId,
        });
    }
}

class InvalidUserIdError extends UserError {
    constructor(userId: number) {
        super({
            code: 'INVALID_USER_ID',
            message: `Invalid user id=${userId}`,
            userId: userId,
        });
    }
}

function displayUserError(error: UserError): void {
    // Core display for all UserError
    console.error('Error name:', error.name);
    console.error('Error code:', error.code);
    console.error('User ID:', error.userId);
    console.error(error.message);

    // Specific addition for a type of UserError - InvalidUserIdError
    if (error instanceof InvalidUserIdError) {
        console.error('Hint: user IDs must be positive integers.');
    }
    console.log(); // new line
}

function fetchUser(id: number): string {
    if (!Number.isInteger(id) || id <= 0) {
        throw new InvalidUserIdError(id);
    }

    if (id !== 12) {
        throw new UserNotFoundError(id);
    }

    return 'Tom';
}

function displayUser(id: number): void {
    try {
        const user = fetchUser(id);
        console.log(`Welcome, ${user}!`);
        console.log(); // new line
    } catch (error) {
        if (error instanceof UserError) {
            displayUserError(error); // handles any UserError uniformly
        } else {
            throw error;
        }
    }
}

displayUser(12);  // Successful execution
displayUser(-1);  // InvalidUserIdError
displayUser(1.2); // InvalidUserIdError
displayUser(13);  // UserNotFoundError

/*
Output:
Welcome, Tom!

Error name: InvalidUserIdError
Error code: INVALID_USER_ID
User ID: -1
Invalid user id=-1
Hint: user IDs must be positive integers.

Error name: InvalidUserIdError
Error code: INVALID_USER_ID
User ID: 1.2
Invalid user id=1.2
Hint: user IDs must be positive integers.

Error name: UserNotFoundError
Error code: USER_NOT_FOUND
User ID: 13
User id=13 was not found
 */