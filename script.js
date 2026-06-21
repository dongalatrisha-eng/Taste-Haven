/* ============================================
   TASTE HAVEN - JAVASCRIPT FUNCTIONALITY
   Form Validation & Dynamic Gallery
   ============================================ */

/* ============================================
   1. FORM VALIDATION - CONTACT FORM
   ============================================ */

// Initialize form when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeContactForm();
    initializeGallery();
});

// Contact Form Initialization
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission
            
            // Validate form and show messages
            if (validateContactForm()) {
                submitForm();
            }
        });

        // Real-time validation on input
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', function() {
                // Remove error styling as user types
                this.classList.remove('error');
                const errorSpan = document.getElementById(this.id + 'Error');
                if (errorSpan) {
                    errorSpan.classList.remove('show');
                }
            });
        });
    }
}

// Main Form Validation Function
function validateContactForm() {
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Clear previous error messages
    clearErrorMessages();

    let isValid = true;

    // Validate Full Name
    if (fullName === '') {
        showError('fullName', 'Full name is required');
        isValid = false;
    } else if (fullName.length < 3) {
        showError('fullName', 'Full name must be at least 3 characters');
        isValid = false;
    }

    // Validate Email
    if (email === '') {
        showError('email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate Phone Number
    if (phone === '') {
        showError('phone', 'Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone)) {
        showError('phone', 'Phone number must be at least 10 digits');
        isValid = false;
    }

    // Validate Subject
    if (subject === '') {
        showError('subject', 'Subject is required');
        isValid = false;
    } else if (subject.length < 5) {
        showError('subject', 'Subject must be at least 5 characters');
        isValid = false;
    }

    // Validate Message
    if (message === '') {
        showError('message', 'Message is required');
        isValid = false;
    } else if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
}

// Email Validation (Regular Expression)
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone Number Validation
function isValidPhone(phone) {
    // Remove all non-digit characters
    const digitsOnly = phone.replace(/\D/g, '');
    // Check if at least 10 digits
    return digitsOnly.length >= 10;
}

// Show Error Message
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + 'Error');

    if (field && errorSpan) {
        field.classList.add('error');
        errorSpan.textContent = message;
        errorSpan.classList.add('show');
    }
}

// Clear All Error Messages
function clearErrorMessages() {
    const errorSpans = document.querySelectorAll('.error-message');
    errorSpans.forEach(span => {
        span.classList.remove('show');
        span.textContent = '';
    });

    const fields = document.querySelectorAll('.form-group input, .form-group textarea');
    fields.forEach(field => {
        field.classList.remove('error');
    });
}

// Individual Field Validation (Real-time)
function validateField(e) {
    const field = e.target;
    const fieldId = field.id;

    switch(fieldId) {
        case 'fullName':
            if (field.value.trim().length < 3) {
                showError('fullName', 'Full name must be at least 3 characters');
            } else {
                clearFieldError('fullName');
            }
            break;

        case 'email':
            if (!isValidEmail(field.value.trim())) {
                showError('email', 'Please enter a valid email address');
            } else {
                clearFieldError('email');
            }
            break;

        case 'phone':
            const digitsOnly = field.value.replace(/\D/g, '');
            if (digitsOnly.length < 10) {
                showError('phone', 'Phone number must be at least 10 digits');
            } else {
                clearFieldError('phone');
            }
            break;

        case 'subject':
            if (field.value.trim().length < 5) {
                showError('subject', 'Subject must be at least 5 characters');
            } else {
                clearFieldError('subject');
            }
            break;

        case 'message':
            if (field.value.trim().length < 10) {
                showError('message', 'Message must be at least 10 characters');
            } else {
                clearFieldError('message');
            }
            break;
    }
}

// Clear Single Field Error
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + 'Error');

    if (field && errorSpan) {
        field.classList.remove('error');
        errorSpan.classList.remove('show');
        errorSpan.textContent = '';
    }
}

// Form Submission Handler
function submitForm() {
    const messageContainer = document.getElementById('messageContainer');
    
    if (messageContainer) {
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = '✓ Message sent successfully! Thank you for contacting Taste Haven. We\'ll get back to you soon.';
        
        messageContainer.innerHTML = '';
        messageContainer.appendChild(successMessage);

        // Reset form
        document.getElementById('contactForm').reset();

        // Hide success message after 5 seconds
        setTimeout(function() {
            successMessage.style.display = 'none';
        }, 5000);
    }
}

/* ============================================
   2. DYNAMIC GALLERY - DOM MANIPULATION
   ============================================ */

// Default food items
const defaultFoodItems = [
    { 
        name: 'Premium Margherita Pizza 🍕', 
        imageUrl: 'https://images.unsplash.com/photo-1590080876/pizza-with-fresh-basil?w=600&h=500&fit=crop', 
        desc: 'Wood-fired perfection with fresh mozzarella, San Marzano tomatoes, and basil' 
    },
    { 
        name: 'Gourmet Burger 🍔', 
        imageUrl: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&h=500&fit=crop', 
        desc: 'Wagyu beef patty with caramelized onions and aged cheddar' 
    },
    { 
        name: 'Authentic Pasta Carbonara 🍝', 
        imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221fcf2f?w=600&h=500&fit=crop', 
        desc: 'Creamy Italian classic with guanciale, Pecorino Romano, and organic eggs' 
    },
    { 
        name: 'Hyderabadi Biryani 🍛', 
        imageUrl: 'https://images.unsplash.com/photo-1645112411341-6c4ee64fb912?w=600&h=500&fit=crop', 
        desc: 'Traditional Hyderabadi biryani with fragrant Basmati rice and tender meat' 
    },
    { 
        name: 'Decadent Chocolate Dessert 🍰', 
        imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=500&fit=crop', 
        desc: 'Molten chocolate lava cake with vanilla bean ice cream and gold leaf' 
    },
    { 
        name: 'Indian Cuisine Platter 🍲', 
        imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=500&fit=crop', 
        desc: 'Assorted curries with traditional spices and freshly baked naan' 
    },
    { 
        name: 'Healthy Gourmet Salad 🥗', 
        imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=500&fit=crop', 
        desc: 'Organic greens with quinoa, roasted vegetables, and truffle vinaigrette' 
    }
];

// Initialize Gallery
function initializeGallery() {
    const gallery = document.getElementById('foodGallery');
    
    if (gallery) {
        // Load items from localStorage or use defaults
        let foodItems = JSON.parse(localStorage.getItem('foodItems')) || defaultFoodItems;
        
        // Render gallery
        renderGallery(foodItems);
    }
}

// Render Gallery Items
function renderGallery(foodItems) {
    const gallery = document.getElementById('foodGallery');
    
    if (!gallery) return;

    // Clear existing items
    gallery.innerHTML = '';

    if (foodItems.length === 0) {
        gallery.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 2rem;">No food items yet. Add one to get started!</p>';
        return;
    }

    // Create food cards
    foodItems.forEach((item, index) => {
        const foodCard = createFoodCard(item, index);
        gallery.appendChild(foodCard);
    });
}

// Create Food Card Element
function createFoodCard(item, index) {
    const card = document.createElement('div');
    card.className = 'food-card';
    card.id = `food-item-${index}`;

    const imageHtml = item.imageUrl 
        ? `<img src="${item.imageUrl}" alt="${item.name}" onerror="this.parentElement.innerHTML='<span style=&quot;font-size: 3rem&quot;>🍽️</span>'">` 
        : `<span style="font-size: 3rem">🍽️</span>`;

    card.innerHTML = `
        <div class="food-image">${imageHtml}</div>
        <div class="food-info">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <button class="remove-btn" onclick="removeFoodItem(${index})">Remove Item</button>
        </div>
    `;

    return card;
}

// Add New Food Item
function addFoodItem() {
    const nameInput = document.getElementById('foodName');
    const imageUrlInput = document.getElementById('foodImageUrl');
    const descInput = document.getElementById('foodDesc');

    const name = nameInput.value.trim();
    const imageUrl = imageUrlInput.value.trim();
    const desc = descInput.value.trim();

    // Validation
    if (name === '' || imageUrl === '' || desc === '') {
        alert('Please fill in all fields (Name, Image URL, and Description)!');
        return;
    }

    if (name.length < 3) {
        alert('Food name must be at least 3 characters!');
        return;
    }

    if (!imageUrl.startsWith('http://') && !imageUrl.startsWith('https://')) {
        alert('Please enter a valid image URL (starting with http:// or https://)!');
        return;
    }

    if (desc.length < 5) {
        alert('Description must be at least 5 characters!');
        return;
    }

    // Create new item
    const newItem = {
        name: name,
        imageUrl: imageUrl,
        desc: desc
    };

    // Get existing items
    let foodItems = JSON.parse(localStorage.getItem('foodItems')) || defaultFoodItems;

    // Add new item
    foodItems.push(newItem);

    // Save to localStorage
    localStorage.setItem('foodItems', JSON.stringify(foodItems));

    // Re-render gallery
    renderGallery(foodItems);

    // Clear inputs
    nameInput.value = '';
    imageUrlInput.value = '';
    descInput.value = '';

    // Focus on name input
    nameInput.focus();

    // Show success feedback
    showGalleryFeedback('✓ Food item added successfully!', 'success');
}

// Remove Food Item
function removeFoodItem(index) {
    if (!confirm('Are you sure you want to remove this item?')) {
        return;
    }

    // Get existing items
    let foodItems = JSON.parse(localStorage.getItem('foodItems')) || defaultFoodItems;

    // Remove item
    const removedItem = foodItems[index];
    foodItems.splice(index, 1);

    // Save to localStorage
    localStorage.setItem('foodItems', JSON.stringify(foodItems));

    // Re-render gallery
    renderGallery(foodItems);

    // Show feedback
    showGalleryFeedback(`✓ "${removedItem.name}" removed!`, 'success');
}

// Show Gallery Feedback Message
function showGalleryFeedback(message, type) {
    const container = document.querySelector('.gallery-controls');
    
    if (!container) return;

    const feedback = document.createElement('div');
    feedback.className = type === 'success' ? 'success-message' : 'error-message';
    feedback.textContent = message;
    feedback.style.margin = '1rem 0';
    feedback.style.textAlign = 'center';

    const existingFeedback = container.querySelector('.success-message, .error-message');
    if (existingFeedback) {
        existingFeedback.remove();
    }

    container.appendChild(feedback);

    // Remove feedback after 3 seconds
    setTimeout(function() {
        feedback.remove();
    }, 3000);
}

/* ============================================
   3. UTILITY FUNCTIONS
   ============================================ */

// Smooth Scrolling for CTA Buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-button')) {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('http') === false) {
            e.preventDefault();
            const section = document.querySelector(href);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// Add active class to current nav link
window.addEventListener('load', function() {
    const currentLocation = location.pathname + location.search;
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentLocation.includes(href) && href !== '#') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements on page load
window.addEventListener('load', function() {
    const elements = document.querySelectorAll('.featured-card, .team-member, .menu-item, .food-card, .reason');
    elements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

console.log('✓ Taste Haven JavaScript loaded successfully!');
console.log('✓ Form validation active');
console.log('✓ Dynamic gallery initialized');
