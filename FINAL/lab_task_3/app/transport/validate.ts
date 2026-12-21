
export type FormData = {
    fullName: string;
    studentId: string;
    email: string;
    mobile: string;
    route: string;
    pickupSlot: string;
    months: string;
    password: string;
    confirmPassword: string;
    terms: boolean;
};

export type Errors = {
    fullName?: string;
    studentId?: string;
    email?: string;
    mobile?: string;
    route?: string;
    pickupSlot?: string;
    months?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
};

export function validate(data: FormData): Errors {

    const errors: Errors = {};

    // Full Name Validation
    if (!/^[A-Za-z ]{3,}$/.test(data.fullName.trim())) {
        errors.fullName = "Enter a valid full name (minimum 3 letters).";
    }

    // Student ID Validation
    if (!/^\d{2}-\d{5}-\d$/.test(data.studentId)) {
        errors.studentId = "Student ID must follow XX-XXXXX-X format.";
    }

    // Email Validation
    if (!/^[^\s@]+@student\.aiub\.edu$/.test(data.email)) {
        errors.email = "Use your AIUB student email address.";
    }

    // Mobile Validation
    if (!/^01[3-9]\d{8}$/.test(data.mobile)) {
        errors.mobile = "Enter a valid 11-digit mobile number.";
    }

    // Route Validation
    if (!data.route) {
        errors.route = "Please select a route.";
    }

    // Pickup Slot Validation
    if (!data.pickupSlot) {
        errors.pickupSlot = "Please select a pickup slot.";
    }

    // Months Validation
    const months = Number(data.months);

    if (!Number.isInteger(months) || months < 1 || months > 6) {
        errors.months = "Select a duration between 1 and 6 months.";
    }

    // Password Validation
    if (
        data.password.length < 8 ||
        !/[A-Z]/.test(data.password) ||
        !/[0-9]/.test(data.password)
    ) {
        errors.password =
            "Password must contain 8 characters, one uppercase letter and one number.";
    }

    // Confirm Password Validation
    if (data.confirmPassword !== data.password || !data.confirmPassword) {
        errors.confirmPassword = "Passwords do not match.";
    }

    // Terms Validation
    if (!data.terms) {
        errors.terms = "You must accept the terms and conditions.";
    }

    return errors;
}
