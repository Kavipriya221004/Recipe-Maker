document.getElementById('loginform').addEventListener('submit', async function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const userName = username;
    const Password = password;
    

    if (!userName  && !Password ) {
        alert('Passwords do not match!');
        return;
    }

    const uregData = {
        username : userName,
        password : Password,
    };

    console.log(uregData);

    try {
        const response = await fetch("http://localhost:4000/auth/login", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(uregData)
        });

        if (response.status === 200) {
            const responseData = await response.json();
            sessionStorage.setItem('loggedInUser', JSON.stringify(responseData));
            alert('Login successful');
            window.location.href = 'recipeoption.html'; 
        } else {
            const errorData = await response.json();
            alert(errorData.message || 'Login failed. Please try again.');
        }
    } catch (error) {
        alert('An error occurred during login.');
        console.error('login error:', error);
    }
});