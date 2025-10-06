// --- IMPORTANT: SET YOUR LAUNCH DATE HERE --- //
// The format is: "Month Day, Year HH:MM:SS"
const launchDate = new Date("december 2, 2026 12:00:00").getTime();

// Get the HTML elements for the timer
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownEl = document.getElementById('countdown');

// Update the countdown every 1 second
const interval = setInterval(() => {
    // Get today's date and time (in milliseconds)
    const now = new Date().getTime();

    // Calculate the distance between now and the launch date
    const distance = launchDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Function to add a leading zero if the number is less than 10
    const formatTime = (time) => (time < 10 ? `0${time}` : time);

    // Display the results in the elements
    daysEl.innerHTML = formatTime(days);
    hoursEl.innerHTML = formatTime(hours);
    minutesEl.innerHTML = formatTime(minutes);
    secondsEl.innerHTML = formatTime(seconds);

    // If the countdown is finished, display a message
    if (distance < 0) {
        clearInterval(interval);
        countdownEl.innerHTML = '<h2 class="main-title">We Have Launched!</h2>';
    }
}, 1000);

// Handle form submission
const emailForm = document.getElementById('email-form');
emailForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents the page from reloading
    const emailInput = document.getElementById('email-input');
    const email = emailInput.value;
    
    // You can add your form submission logic here
    // For example, send the email to a service like Mailchimp or a backend server
    alert(`Thank you! We have received your email: ${email}. We will notify you at launch!`);
    
    emailInput.value = ''; // Clear the input field
});