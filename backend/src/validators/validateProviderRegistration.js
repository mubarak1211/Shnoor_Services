
const validateProviderRegistration = (req, res, next) => {
    const {
        full_name,
        email,
        phone,
        password,
        category_id,
        description,
        address,
        city,
        state,
        postal_code
    } = req.body;

    const errors = [];

    if (!full_name || full_name.trim().length < 3) {
        errors.push("Full name must contain at least 3 characters");
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Enter a valid email address");
    }

    if (!phone || !/^\+?[0-9]{10,15}$/.test(phone)) {
        errors.push("Enter a valid phone number");
    }

    if (!password || password.length < 8) {
        errors.push("Password must contain at least 8 characters");
    }

    if (!category_id || !Number.isInteger(Number(category_id)) || Number(category_id) <= 0) {
        errors.push("Select a valid service category");
    }

    if (!description || !description.trim()) {
        errors.push("Service description is required");
    }

    if (!address || !address.trim()) {
        errors.push("Address is required");
    }

    if (!city || !city.trim()) {
        errors.push("City is required");
    }

    if (!state || !state.trim()) {
        errors.push("State is required");
    }

    if (!postal_code || !/^[0-9]{6}$/.test(postal_code)) {
        errors.push("Enter a valid 6-digit postal code");
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    next();
};

module.exports = validateProviderRegistration;
