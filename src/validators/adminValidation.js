export const validateAdmin = (formData) => {
    if (!formData.name.trim()) {
        return { field: "name", message: "Name is required" };
    }

    if (!/^[A-Za-z ]+$/.test(formData.name.trim())) {
        return { field: "name", message: "Name should contain only letters and spaces" };
    }

    if (!formData.email.trim()) {
        return { field: "email", message: "Email is required" };

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        return { field: "email", message: "Please enter a valid email" };
    }

    if (!formData.password || formData.password.length < 8) {
        return { field: "password", message: "Password must be at least 8 characters" };
    }
}