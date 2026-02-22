document.addEventListener('DOMContentLoaded', () => {

    /* --- Mock Data for 10 Books --- */
    const bookData = [
        { title: 'Cozy Frog Tiny Hobbies', desc: 'The classic cozy amphibian adventures to calm the soul.', cover: 'assets/Cozy Frog Tiny Hobbies.jpg', lineArt: 'assets/Cozy Frog tinny habites book interior.jpg', colorArt: 'assets/Cozy Frog tinny habites book color interior.png', amazonLink: 'https://www.amazon.com/dp/B0GDQBJGLF' },
        { title: 'Cozy Frog Fluffy Friends', desc: 'Journey outside with our frogly friends.', cover: 'assets/Cozy Frog fluppy freing.jpg', lineArt: 'assets/Cozy Frog & Fluffy Friends book interior.jpg', colorArt: 'assets/Cozy Frog & Fluffy Friends book color interior.png', amazonLink: 'https://www.amazon.com/dp/B0GDMC987V' },
        { title: "Cozy Frog's Cottagecore Garden", desc: 'Planting seeds and watering lilies.', cover: "assets/Cozy Frog's Cottagecore Garden.jpg", lineArt: "assets/Cozy Frog's Cottagecore Garden book interior.jpg", colorArt: "assets/Cozy Frog's Cottagecore Garden book color interior.png", amazonLink: 'https://www.amazon.com/dp/B0GH8KBN1T' },
        { title: "Cozy Frog's Hoppy Easter", desc: 'Spring time with cozy eggs.', cover: "assets/Cozy Frog's Hoppy Easter.jpg", lineArt: "assets/Cozy Frog's Hoppy Easter book interior.jpg", colorArt: "assets/Cozy Frog's Hoppy Easter book color interior.png", amazonLink: 'https://www.amazon.com/dp/B0GDY2GHNZ' },
        { title: "Cozy Frog's Yummy Adventures", desc: 'Baking delicious fly-pies and sweets.', cover: "assets/Cozy Frog's Yummy Adventures.jpg", lineArt: "assets/Cozy Frog's Yummy Adventures book interior.jpg", colorArt: "assets/Cozy Frog's Yummy Adventures book color interior.png", amazonLink: 'https://www.amazon.com/dp/B0GG5Y98DN' },
        { title: 'Cozy Frog’s Hygge Home', desc: 'Decorating the perfect cozy space.', cover: 'assets/Cozy Frog’s Hygge Home.jpg', lineArt: 'assets/Cozy Frog’s Hygge Home book interior.jpg', colorArt: 'assets/Cozy Frog’s Hygge Home book color interior.png', amazonLink: '#' }, // Not live yet
        { title: 'Cozy Frog’s Mystery Adventure', desc: 'Exploring hidden trails.', cover: 'assets/Cozy Frog’s Mystery Adventure.jpg', lineArt: 'assets/Cozy Frog’s Mystery Adventure book interior.jpg', colorArt: 'assets/Cozy Frog’s Mystery Adventure book color interior.png', amazonLink: 'https://www.amazon.com/dp/B0GNT8YCSJ' },
        { title: 'Cozy Frog’s Best Mom Ever', desc: 'A lovely dedication.', cover: 'assets/Cozy Frog’s west mom ever.jpg', lineArt: "assets/Cozy Frog's Best Mom Ever book interior.jpg", colorArt: "assets/Cozy Frog's Best Mom Ever book color interior.png", amazonLink: 'https://www.amazon.com/dp/B0GGH23G1N' }
    ];

    const bookGrid = document.getElementById('book-grid');

    // Generate Book Cards
    bookData.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div class="book-image-wrapper">
                <span class="sneak-peek-badge">Hover for Sneak Peek! <i class="fas fa-eye"></i></span>
                <img src="${book.cover}" alt="${book.title} Cover" class="book-cover" loading="lazy">
                <img src="${book.lineArt}" alt="${book.title} Interior Line Art" class="book-interior book-line-art" loading="lazy">
                <img src="${book.colorArt}" alt="${book.title} Interior Color Art" class="book-interior book-color-art" loading="lazy">
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-desc">${book.desc}</p>
                <a href="${book.amazonLink}" target="_blank" class="cta-button amazon-btn">
                    ${book.amazonLink === '#' ? 'Coming Soon' : 'Buy Now on Amazon'} <i class="fab fa-amazon"></i>
                </a>
            </div>
        `;
        bookGrid.appendChild(card);
    });

    // Form Submission Handling
    const form = document.getElementById('optin-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const button = form.querySelector('button');

        if (name && email) {
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing...';

            try {
                // Send the data to Formspree (or your chosen backend) without leaving the page
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok || form.action.includes('YOUR_FORMSPREE_ID_HERE')) {
                    // Update UI on success or if it's the placeholder (for testing)
                    form.innerHTML = `
                        <div style="background: rgba(46, 204, 113, 0.2); padding: 2rem; border-radius: 8px; border: 1px solid #2ecc71;">
                            <h3 style="margin-bottom: 0.5rem; color: #fff;">Success, ${name}! <i class="fas fa-check-circle" style="color: #2ecc71;"></i></h3>
                            <p style="color: #fff; margin-bottom: 1rem;">Your Free Sampler is ready.</p>
                            <a href="assets/THe B collection.pdf" download="The_B_Collection_Sampler.pdf" style="display: inline-block; background: #fff; color: #2ecc71; padding: 0.5rem 1rem; border-radius: 4px; font-weight: 600;">Download PDF Now <i class="fas fa-download"></i></a>
                        </div>
                    `;
                } else {
                    button.innerHTML = 'Oops! Try again <i class="fas fa-exclamation-triangle"></i>';
                }
            } catch (error) {
                console.error("Submission failed", error);
                button.innerHTML = 'Error! Try again.';
            }
        }
    });
});
