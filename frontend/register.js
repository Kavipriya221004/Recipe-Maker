document.getElementById('form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm_password').value;
    const userName = username;
    const Email = email;
    const Password = password;
    const Cpassword = confirmPassword;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    const uregData = {
        username : userName,
    email : Email,
    password : Password,
    confirm_password : Cpassword,
    };

    console.log(uregData);

    try {
        const response = await fetch("http://localhost:4000/auth/register", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(uregData)
        });

        if (response.status === 200) {
            const responseData = await response.json();
            sessionStorage.setItem('loggedInUser', JSON.stringify(responseData));
            alert('Registration successful');
            window.location.href = 'login.html'; // Redirect to login page after registration
        } else {
            const errorData = await response.json();
            alert(errorData.message || 'Registration failed. Please try again.');
        }
    } catch (error) {
        alert('An error occurred during registration.');
        console.error('Registration error:', error);
    }
});