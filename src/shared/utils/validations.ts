export const validateEmail = (email: string): string => {
    if (!email.trim()) {
        return 'Email is required'

    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return 'Please enter a valid email'

    }
    return '';
}

export const validatePassword = (password: string): string => {
    if (!password.trim()) {
        return 'Please enter your password';
    }

    return '';
};