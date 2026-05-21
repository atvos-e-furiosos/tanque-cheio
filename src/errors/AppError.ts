
export class AppError extends Error {
    public readonly statusCode: number;
    public readonly code: string;


    constructor(message: string, statusCode = 400, code = 'APP_ERROR') {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}


export class ValidationError extends AppError {
    constructor(message = 'Validation error') {
        super(message, 400, 'VALIDATION_ERROR');
    }
}


export class ConflictError extends AppError {
    constructor(message = 'Conflict') {
        super(message, 409, 'CONFLICT_ERROR');
    }
}
