const form = document.getElementById('formSection');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    const charCounter = document.getElementById('charactersLeft');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    emailInput.addEventListener('input', () => {
        emailError.textContent = "";
        
        if (emailInput.value.trim() !== "") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                emailError.textContent = "Invalid email address.";
                emailError.style.color = "#a94442";
            } else {
                emailError.textContent = "Valid email ✓";
                emailError.style.color = "#5cb85c";
            }
        }
    });

    messageInput.addEventListener('input', () => {
        const len = messageInput.value.length;
        charCounter.textContent = `Characters: ${len}/300`;
        charCounter.style.color = len > 300 ? "red" : "#666";
        
        messageError.textContent = "";
        if (len > 300) {
            messageError.textContent = "Message too long";
            messageError.style.color = "#a94442";
        } else if (messageInput.value.trim() === "") {
            messageError.textContent = "";
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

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

        if (valid) {
            alert("Message sent successfully!");
            form.reset();
            charCounter.textContent = `Characters: 0/300`;
            charCounter.style.color = "#666";
        }
    });