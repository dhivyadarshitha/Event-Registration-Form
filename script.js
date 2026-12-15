
const form = document.getElementById("registrationForm");

const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    year: document.getElementById("year"),
    terms: document.getElementById("terms")
};

const confirmation = document.getElementById("confirmation");

function showError(id, message) {
    document.getElementById(id + "Error").textContent =
        message ? "⚠ " + message : "";
}

function validateName() {
    const valid = fields.name.value.trim() !== "";
    showError("name", valid ? "" : "Please enter your name.");
    return valid;
}

function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valid = emailPattern.test(fields.email.value.trim());
    showError("email", valid ? "" : "Please enter a valid email address.");
    return valid;
}

function validatePhone() {
    const phonePattern = /^\d{10}$/;
    const valid = phonePattern.test(fields.phone.value.trim());
    showError("phone", valid ? "" : "Phone number must contain exactly 10 digits.");
    return valid;
}

function validateYear() {
    const valid = fields.year.value !== "";
    showError("year", valid ? "" : "Please select your year of study.");
    return valid;
}

function validateWorkshop() {
    const selected = document.querySelector('input[name="workshop"]:checked');
    showError("workshop", selected ? "" : "Please select a workshop.");
    return Boolean(selected);
}

function validateTerms() {
    const valid = fields.terms.checked;
    showError("terms", valid ? "" : "Please accept the terms and conditions.");
    return valid;
}

// Clear each error when the user corrects the field
fields.name.addEventListener("input", validateName);
fields.email.addEventListener("input", validateEmail);
fields.phone.addEventListener("input", validatePhone);
fields.year.addEventListener("change", validateYear);
fields.terms.addEventListener("change", validateTerms);

document.querySelectorAll('input[name="workshop"]').forEach(radio => {
    radio.addEventListener("change", validateWorkshop);
});

// Validate all fields when submitted
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const results = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateYear(),
        validateWorkshop(),
        validateTerms()
    ];

    if (results.every(Boolean)) {
        const selectedWorkshop =
            document.querySelector('input[name="workshop"]:checked').value;

        confirmation.hidden = false;
        confirmation.innerHTML = `
            <h2>✓ Registration Successful!</h2>
            <p><strong>Name:</strong> ${escapeHTML(fields.name.value.trim())}</p>
            <p><strong>Email:</strong> ${escapeHTML(fields.email.value.trim())}</p>
            <p><strong>Phone:</strong> ${escapeHTML(fields.phone.value.trim())}</p>
            <p><strong>Year:</strong> ${escapeHTML(fields.year.value)}</p>
            <p><strong>Workshop:</strong> ${escapeHTML(selectedWorkshop)}</p>
        `;

        form.hidden = true;
    } else {
        const firstInvalid = document.querySelector(
            ".error:not(:empty)"
        );
        if (firstInvalid) {
            const field = document.getElementById(
                firstInvalid.id.replace("Error", "")
            );
            if (field) field.focus();
            else document.querySelector('input[name="workshop"]').focus();
        }
    }
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
