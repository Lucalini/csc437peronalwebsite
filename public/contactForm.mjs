function isValidEmail(stringToTest) {
    const emailRegex =
        /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_'+\-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;
    return emailRegex.test(stringToTest);
}

function clearErrors(form) {
    form.querySelectorAll(".form-error").forEach((el) => el.remove());
    form.querySelectorAll("[aria-invalid]").forEach((el) => {
        el.removeAttribute("aria-invalid");
        el.removeAttribute("aria-describedby");
    });
}

function showInputError(input, message, errorId) {
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", errorId);

    const errorEl = document.createElement("p");
    errorEl.id = errorId;
    errorEl.className = "form-error";
    errorEl.innerText = message;

    input.after(errorEl);
}

function showCheckboxError(checkboxes, fieldset, message, errorId) {
    for (const cb of checkboxes) {
        cb.setAttribute("aria-invalid", "true");
        cb.setAttribute("aria-describedby", errorId);
    }

    const errorEl = document.createElement("p");
    errorEl.id = errorId;
    errorEl.className = "form-error";
    errorEl.innerText = message;

    fieldset.append(errorEl);
}

const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", (event) => {
        clearErrors(form);

        let firstInvalidElement = null;

        const emailInput = form.querySelector("#email");
        if (!isValidEmail(emailInput.value)) {
            showInputError(
                emailInput,
                "Please enter a valid email address",
                "email-error"
            );
            firstInvalidElement = emailInput;
        }

        const checkboxes = form.querySelectorAll('input[name="role"]');
        const anyChecked = Array.from(checkboxes).some((cb) => cb.checked);
        if (!anyChecked) {
            const fieldset = form.querySelector("fieldset");
            showCheckboxError(
                checkboxes,
                fieldset,
                "Please select at least one option",
                "role-error"
            );
            if (!firstInvalidElement) {
                firstInvalidElement = checkboxes[0];
            }
        }

        if (firstInvalidElement) {
            event.preventDefault();
            firstInvalidElement.focus();
        }
    });
}
