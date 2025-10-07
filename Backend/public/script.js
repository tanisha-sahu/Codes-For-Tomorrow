document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reset-form');
    const messageArea = document.getElementById('message-area');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const path = window.location.pathname;
        
        if (password !== confirmPassword) {
            showMessage('Passwords do not match.', 'error');
            return;
        }

        if (password.length < 6) {
            showMessage('Password must be at least 6 characters long.', 'error');
            return;
        }

        try {
            const response = await fetch(path, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ password }),
            });

            const data = await response.json();
            console.log(data);

            if (response.ok && data.status === 'success') {
                showMessage('Your password has been reset successfully! You can now close this page and log in with your new password.', 'success');
                // Hide the form after success
                console.log("test1");
                form.style.display = 'none';
            } else {
                showMessage(data.message || 'An error occurred. The link may be expired or invalid.', 'error');
            }
        } catch (error) {
            showMessage('Failed to connect to the server. Please check your network connection.', 'error');
        }
    });

    function showMessage(message, type) {
        messageArea.textContent = message;
        console.log("test2= "+ message);
        messageArea.className = type === 'success' ? 'message-success' : 'message-error';
    }
});