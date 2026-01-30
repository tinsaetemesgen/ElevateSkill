const form = document.getElementById('RegForm');
const email = form.email;

form.addEventListener('submit', function(event) {
    if(!form.checkValidity()) {
        event.preventDefault();
        alert('Please fill the form correctly!');
    } else {
        const userData = {
            username: form.username.value,
            email: form.email.value,
            password: form.password.value
        }
        localStorage.setItem('userData', JSON.stringify(userData));
        alert('Registration successful!');
    }
});
