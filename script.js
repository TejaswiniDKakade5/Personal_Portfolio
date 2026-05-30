$(document).ready(function(){
    $(window).scroll(function(){
        // Only toggle sticky transparency if a home hero section exists
        if ($('.home').length > 0) {
            if(this.scrollY > 20){
                $('.navbar').addClass("sticky");
            }else{
                $('.navbar').removeClass("sticky");
            }
        } else {
            // Keep it solid/sticky on other subpages like about.html
            $('.navbar').addClass("sticky");
        }
    });

    // Trigger scroll event on load to set initial state correctly
    $(window).trigger('scroll');

    // Typewriter Animation Effect
    const words = ["Web Designer", "YouTuber", "Software Developer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingDelay = 120;
    const erasingDelay = 60;
    const newWordDelay = 1500; // Time before starting deletion
    const typingSpan = document.querySelector(".typing");

    function type() {
        if (!typingSpan) return;
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character
            typingSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Add character
            typingSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = typingDelay;

        if (isDeleting) {
            typeSpeed = erasingDelay;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            // Word fully typed - wait then start deleting
            typeSpeed = newWordDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next word
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing effect on load
    if (typingSpan) {
        setTimeout(type, 800);
    }
});
