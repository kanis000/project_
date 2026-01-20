const form = document.getElementById('contact-form');
const status = document.getElementById('status');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    
    status.innerText = "Sending...";

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            status.innerHTML = "Success! I will get back to you soon.";
            status.style.color = "black";
            form.reset();
        } else {
            status.innerHTML = "Error sending message.";
            status.style.color = "red";
        }
    } catch (error) {
        status.innerHTML = "Something went wrong.";
        status.style.color = "red";
    }
});