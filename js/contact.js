const form = document.getElementById('formSection');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    const charCounter = document.getElementById('charactersLeft');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    messageInput.addEventListener('input', () => {
        const len = messageInput.value.length;
        charCounter.textContent = `Characters: ${len}/300`;
        charCounter.style.color = len > 300 ? "red" : "#666";
    });

    form.addEventListener('submit', (e) => {
        let valid = true;
        emailError.textContent = "";
        messageError.textContent = "";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailError.textContent = "Invalid email address.";
            emailError.style.color = "#a94442";
            valid = false;
        }

        if (messageInput.value.length > 300) {
            messageError.textContent = "Message too long";
            messageError.style.color = "#a94442";
            valid = false;
        } else if (messageInput.value.trim() === "") {
            messageError.textContent = "Message cannot be empty.";
            messageError.style.color = "#a94442";
            valid = false;
        }

        if (!valid) e.preventDefault();
    });