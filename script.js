document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero__slide');
    const nextBtn = document.querySelector('.hero__btn--next');
    const prevBtn = document.querySelector('.hero__btn--prev');
    const dots = document.querySelectorAll('.hero__dot');
    const heroContainer = document.querySelector('.hero__container');
    
    let currentSlide = 0;
    let slideInterval;
    let isPaused = false;

    // --- NAVBAR SCROLL LOGIC ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        // User has scrolled down -> Add class
        navbar.classList.add('scrolled');
    } else {
        // User is at the top -> Remove class (Back to big logo)
        navbar.classList.remove('scrolled');
    }
    
});
    // Function to change slide
    function goToSlide(index) {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('hero__slide--active');
        slides[currentSlide].classList.add('hero__slide--exit'); // Move it to left
        dots[currentSlide].classList.remove('hero__dot--active');

        // Update index
        currentSlide = (index + slides.length) % slides.length;

        // Add active class to new slide
        slides[currentSlide].classList.remove('hero__slide--exit');
        slides[currentSlide].classList.add('hero__slide--active');
        dots[currentSlide].classList.add('hero__dot--active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // --- 1. Auto Play ---
    function startAutoPlay() {
        slideInterval = setInterval(() => {
            if (!isPaused) {
                nextSlide();
            }
        }, 4000); // 4 seconds
    }

    function resetAutoPlay() {
        clearInterval(slideInterval);
        startAutoPlay();
    }

    startAutoPlay();

    // --- 2. Button Events ---
    nextBtn.addEventListener('click', () => 
        {
        nextSlide();
        resetAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    // --- 3. Pause on Hover ---
    heroContainer.addEventListener('mouseenter', () => {
        isPaused = true;
    });

    heroContainer.addEventListener('mouseleave', () => {
        isPaused = false;
    });

    // --- 4. Swipe Support (Touch) ---
    let touchStartX = 0;
    let touchEndX = 0;

    heroContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    heroContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide(); // Swipe Left
            resetAutoPlay();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide(); // Swipe Right
            resetAutoPlay();
        }
    }
});
const logoTracks = document.querySelectorAll('.logos__track');

logoTracks.forEach(track => {
    const list = track.querySelector('.logos__list');
    // Clone the list
    const clone = list.cloneNode(true);
    // Mark as decorative for screen readers
    clone.setAttribute('aria-hidden', 'true');
    // Append to track
    track.appendChild(clone);
});

/* --- CHOOSE SCHOOL SLIDER LOGIC (MOBILE ONLY) --- */

const schoolTrack = document.getElementById('choose-school-track');
const schoolDots = document.querySelectorAll('.choose-school__dot');
let schoolCurrentIndex = 0;
let schoolTouchStartX = 0;
let schoolTouchEndX = 0;

// Function to update slide position based on index
const updateSchoolSlider = (index) => {
    // Only run if we are in mobile view (screen width < 992px)
    if (window.innerWidth > 992) {
        schoolTrack.style.transform = 'none'; // Reset for desktop
        return; 
    }
    
    const width = schoolTrack.clientWidth; // Get container width
    schoolTrack.style.transform = `translateX(-${index * width}px)`;
    
    // Update Dots
    schoolDots.forEach(dot => dot.classList.remove('choose-school__dot--active'));
    schoolDots[index].classList.add('choose-school__dot--active');
    
    schoolCurrentIndex = index;
};

// 1. Handle Dots Click
schoolDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updateSchoolSlider(index);
    });
});

// 2. Handle Swipe (Touch)
schoolTrack.addEventListener('touchstart', (e) => {
    schoolTouchStartX = e.changedTouches[0].screenX;
});

schoolTrack.addEventListener('touchend', (e) => {
    schoolTouchEndX = e.changedTouches[0].screenX;
    handleSchoolSwipe();
});

const handleSchoolSwipe = () => {
    // Only swipe if screen is small
    if (window.innerWidth > 992) return;

    if (schoolTouchEndX < schoolTouchStartX - 50) {
        // Swipe Left (Next)
        if (schoolCurrentIndex < schoolDots.length - 1) {
            updateSchoolSlider(schoolCurrentIndex + 1);
        }
    }
    if (schoolTouchEndX > schoolTouchStartX + 50) {
        // Swipe Right (Prev)
        if (schoolCurrentIndex > 0) {
            updateSchoolSlider(schoolCurrentIndex - 1);
        }
    }
};

// 3. Reset on Resize (Fix layout bugs when switching desktop <-> mobile)
window.addEventListener('resize', () => {
    // If we go back to desktop, reset styles
    if (window.innerWidth > 992) {
        schoolTrack.style.transform = 'none';
    } else {
        // If we go to mobile, snap to current slide
        updateSchoolSlider(schoolCurrentIndex);
    }
});
/* --- EXHIBITION SLIDER LOGIC --- */

const exhibitionTrack = document.getElementById('exhibition-track');
const exNextBtn = document.querySelector('.exhibition__btn--next');
const exPrevBtn = document.querySelector('.exhibition__btn--prev');
// Select all cards to know how many we have
const exCards = document.querySelectorAll('.exhibition__card');

// Configuration
let exCurrentIndex = 0;

// Calculate how many cards are visible at once based on screen width
const getVisibleCards = () => {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
};

const updateExhibitionSlider = () => {
    if (exCards.length === 0) return;
    
    const cardWidth = exCards[0].offsetWidth; // Get width of one card
    const gap = 20; // Gap defined in CSS
    const moveAmount = (cardWidth + gap) * exCurrentIndex;
    
    exhibitionTrack.style.transform = `translateX(-${moveAmount}px)`;
};

const moveExhibitionNext = () => {
    const visibleCards = getVisibleCards();
    const maxIndex = exCards.length - visibleCards;
    
    if (exCurrentIndex < maxIndex) {
        exCurrentIndex++;
    } else {
        exCurrentIndex = 0; // Loop back to start
    }
    updateExhibitionSlider();
};

const moveExhibitionPrev = () => {
    const visibleCards = getVisibleCards();
    const maxIndex = exCards.length - visibleCards;

    if (exCurrentIndex > 0) {
        exCurrentIndex--;
    } else {
        exCurrentIndex = maxIndex; // Loop to end
    }
    updateExhibitionSlider();
};

// Event Listeners for Buttons
if(exNextBtn && exPrevBtn) {
    exNextBtn.addEventListener('click', () => {
        moveExhibitionNext();
        resetAutoPlay(); // Reset timer when user interacts
    });
    exPrevBtn.addEventListener('click', () => {
        moveExhibitionPrev();
        resetAutoPlay();
    });
}

// Auto-Play Logic
let exAutoPlay;

const startExAutoPlay = () => {
    exAutoPlay = setInterval(moveExhibitionNext, 4000); // 4 Seconds
}

const resetAutoPlay = () => {
    clearInterval(exAutoPlay);
    startExAutoPlay();
}

// Pause on Hover (Requirement)
const exContainer = document.querySelector('.exhibition__slider-container');
if(exContainer) {
    exContainer.addEventListener('mouseenter', () => clearInterval(exAutoPlay));
    exContainer.addEventListener('mouseleave', startExAutoPlay);
}

// Initialize AutoPlay
startExAutoPlay();

// Handle Resize (Recalculate positions)
window.addEventListener('resize', () => {
    // Reset to index 0 to avoid layout breaking on resize
    exCurrentIndex = 0; 
    updateExhibitionSlider();
});