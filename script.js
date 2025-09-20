document.addEventListener('DOMContentLoaded', () => {
    const allCards = document.querySelectorAll('.poem-card, .museum-card');

    allCards.forEach(card => {
        card.addEventListener('click', () => {
            // Close any other cards that are currently flipped
            allCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.classList.remove('is-flipped');
                    otherCard.setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle the 'is-flipped' class on the clicked card
            card.classList.toggle('is-flipped');
            const isFlipped = card.classList.contains('is-flipped');
            card.setAttribute('aria-expanded', isFlipped);
        });

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault(); // Prevent scrolling when pressing space
                card.click(); // Trigger the click event to flip the card
            }
        });
        card.setAttribute('tabindex', '0'); // Make cards focusable
        card.setAttribute('role', 'button'); // Indicate that cards are interactive buttons
        card.setAttribute('aria-expanded', 'false'); // Initial state
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const contactMessageBox = document.getElementById('contact-message-box');
    const emailPoemBtn = document.getElementById('email-poem-btn');
    const sendToEtherBtn = document.getElementById('send-to-ether-btn');
    const yourPoemTextarea = document.getElementById('your-poem');
    const friendEmailInput = document.getElementById('friend-email');
    const poemMessageBox = document.getElementById('poem-message-box');
    const etherModal = document.getElementById('ether-modal');
    const modalPoemContent = document.getElementById('modal-poem-content');

    // Function to show a message in a message box
    function showMessage(messageBox, message, isSuccess = false) {
        messageBox.textContent = message;
        messageBox.className = 'message-box show';
        if (isSuccess) {
            messageBox.classList.add('success');
        } else {
            messageBox.classList.remove('success');
        }
        setTimeout(() => {
            messageBox.className = 'message-box';
        }, 5000);
    }

    // Handle main contact form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            showMessage(contactMessageBox, 'Please fill in all fields.');
            return;
        }
        
        // Here you would typically send the data to a server
        console.log('Form Submitted!', { name, email, message });
        
        // Show a success message
        showMessage(contactMessageBox, 'Your message has been sent to the Muses!', true);
        
        // Reset the form
        contactForm.reset();
    });

    // Handle "Send to a Friend" button click
    emailPoemBtn.addEventListener('click', () => {
        const poem = yourPoemTextarea.value;
        const email = friendEmailInput.value;

        if (poem.trim() === '' || email.trim() === '') {
            showMessage(poemMessageBox, 'Please write a poem and provide a friend\'s email.');
            return;
        }

        const subject = encodeURIComponent('A Poem from Sappho\'s Muses');
        const body = encodeURIComponent(`Hello,\n\nSomeone wanted to share this poem with you from the Sappho portfolio:\n\n---\n${poem}\n---`);
        const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;

        window.location.href = mailtoLink;
    });

    // Handle "Send to the Ether" button click
    sendToEtherBtn.addEventListener('click', () => {
        const poem = yourPoemTextarea.value;
        if (poem.trim() === '') {
            showMessage(poemMessageBox, 'Please write a poem before sending it to the ether.');
            return;
        }

        // Display the poem in the modal
        modalPoemContent.textContent = poem;
        
        // Show the modal
        etherModal.style.display = 'block';

        // Hide the modal after 15 seconds
        setTimeout(() => {
            etherModal.style.display = 'none';
        }, 15000);

        // Hide modal when clicking anywhere outside of it
        window.addEventListener('click', (event) => {
            if (event.target === etherModal) {
                etherModal.style.display = 'none';
            }
        });

        // Hide modal when pressing the Escape key
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                etherModal.style.display = 'none';
            }
        });
    });
});
