"use strict";
emailjs.init({
    publicKey: "KjkoRLwmWiGwkE0dU",
});


/*=========================================
            SELECT ELEMENTS
=========================================*/

const header = document.querySelector(".header");

const menuToggle = document.querySelector(".menu-toggle");

const navMenu = document.querySelector(".nav-menu");

const overlay = document.querySelector(".overlay");

const navLinks = document.querySelectorAll(".nav-link");

const body = document.body;


/*=========================================
            HEADER SCROLL
=========================================*/

window.addEventListener("scroll",()=>{

    if(window.scrollY>40){

        header.classList.add("scroll-header");

    }

    else{

        header.classList.remove("scroll-header");

    }

});


/*=========================================
            OPEN MENU
=========================================*/

menuToggle.addEventListener("click",()=>{

    navMenu.classList.toggle("show");

    overlay.classList.toggle("show");

    body.classList.toggle("no-scroll");

    menuToggle.classList.toggle("active");

});


/*=========================================
            CLOSE MENU
=========================================*/

overlay.addEventListener("click",closeMenu);

navLinks.forEach(link=>{

    link.addEventListener("click",closeMenu);

});


function closeMenu(){

    navMenu.classList.remove("show");

    overlay.classList.remove("show");

    body.classList.remove("no-scroll");

    menuToggle.classList.remove("active");

}


/*=========================================
            HAMBURGER ANIMATION
=========================================*/

menuToggle.addEventListener("click",()=>{

    const bars=menuToggle.querySelectorAll("span");

    bars[0].classList.toggle("top");

    bars[1].classList.toggle("middle");

    bars[2].classList.toggle("bottom");

});
/*=========================================
        SCROLL REVEAL
=========================================*/

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},

{

threshold:0.15

}

);

reveals.forEach(item=>{

observer.observe(item);

});
/*=========================================
            HERO PARALLAX
=========================================*/

const heroImage = document.querySelector(".hero-image");

if(heroImage){

    document.addEventListener("mousemove",(e)=>{

        const x = (window.innerWidth / 2 - e.clientX) / 40;

        const y = (window.innerHeight / 2 - e.clientY) / 40;

        heroImage.style.transform = `translate(${x}px, ${y}px)`;

    });

}


/*=========================================
        FLOATING STATS COUNTER
=========================================*/

const counters = document.querySelectorAll(".stat-item h2");

const speed = 80;

const counterObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const text = counter.innerText;

            const number = parseInt(text);

            if(isNaN(number)) return;

            let count = 0;

            const update = ()=>{

                count += Math.ceil(number / speed);

                if(count < number){

                    counter.innerText = count + "+";

                    requestAnimationFrame(update);

                }

                else{

                    counter.innerText = text;

                }

            };

            update();

            counterObserver.unobserve(counter);

        }

    });

},
{
    threshold:.6
});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});


/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

const buttons = document.querySelectorAll(".primary-btn");

buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        ripple.style.left = e.clientX - rect.left + "px";
        ripple.style.top = e.clientY - rect.top + "px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});
/*=========================================
        TECHNOLOGY CARDS
=========================================*/

const techCards = document.querySelectorAll(".tech-card");

techCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - .5) * 18;

        const rotateX = ((y / rect.height) - .5) * -18;

        card.style.transform = `
            perspective(900px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="";

    });

});
/*=========================================
        OUR EXPERTISE
=========================================*/

const expertiseCards = document.querySelectorAll(".expertise-card");

/*=========================================
        3D TILT EFFECT
=========================================*/

expertiseCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        if(window.innerWidth <= 768) return;

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -10;
        const rotateY = ((x / rect.width) - 0.5) * 10;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/*=========================================
        ICON ANIMATION
=========================================*/

const expertiseObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const icon = entry.target.querySelector(".expertise-icon");

            if(icon){

                icon.classList.add("icon-pop");

            }

            expertiseObserver.unobserve(entry.target);

        }

    });

},{
    threshold:.3
});

expertiseCards.forEach(card=>{

    expertiseObserver.observe(card);

});


/*=========================================
        RIPPLE EFFECT
=========================================*/

expertiseCards.forEach(card=>{

    card.addEventListener("click",(e)=>{

        const ripple = document.createElement("span");

        ripple.classList.add("expertise-ripple");

        const rect = card.getBoundingClientRect();

        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";

        card.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },700);

    });

});
/*=========================================
            ABOUT SECTION
=========================================*/

const aboutImage = document.querySelector(".about-image");
const aboutCards = document.querySelectorAll(".achievement-card");
const aboutFeatures = document.querySelectorAll(".about-feature");


/*=========================================
        ABOUT IMAGE PARALLAX
=========================================*/

if (aboutImage && window.innerWidth > 768) {

    aboutImage.addEventListener("mousemove", (e) => {

        const rect = aboutImage.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 8;
        const rotateX = ((y / rect.height) - 0.5) * -8;

        aboutImage.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;

    });

    aboutImage.addEventListener("mouseleave", () => {

        aboutImage.style.transform = "";

    });

}


/*=========================================
        ACHIEVEMENT CARD ANIMATION
=========================================*/

const aboutObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show-card");

            aboutObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.2
});

aboutCards.forEach(card=>{

    aboutObserver.observe(card);

});


/*=========================================
        FEATURE HOVER EFFECT
=========================================*/

aboutFeatures.forEach(feature=>{

    feature.addEventListener("mouseenter",()=>{

        feature.style.transform="translateY(-6px) scale(1.02)";

    });

    feature.addEventListener("mouseleave",()=>{

        feature.style.transform="";

    });

});
/*=========================================
            SERVICES
=========================================*/

const serviceCards = document.querySelectorAll(".service-card");
const featuredService = document.querySelector(".featured-service");


/*=========================================
        FEATURED CARD TILT
=========================================*/

if(featuredService && window.innerWidth > 768){

    featuredService.addEventListener("mousemove",(e)=>{

        const rect = featuredService.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - .5) * 5;
        const rotateX = ((y / rect.height) - .5) * -5;

        featuredService.style.transform = `
        perspective(1200px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)
        `;

    });

    featuredService.addEventListener("mouseleave",()=>{

        featuredService.style.transform = "";

    });

}


/*=========================================
        SERVICE CARD TILT
=========================================*/

serviceCards.forEach(card=>{

    if(window.innerWidth <= 768) return;

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - .5) * 8;
        const rotateX = ((y / rect.height) - .5) * -8;

        card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "";

    });

});


/*=========================================
        INTERSECTION ANIMATION
=========================================*/

const serviceObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("service-show");

            serviceObserver.unobserve(entry.target);

        }

    });

},{
    threshold:.2
});


if(featuredService){

    serviceObserver.observe(featuredService);

}

serviceCards.forEach(card=>{

    serviceObserver.observe(card);

});
/*=========================================
        SCROLL REVEAL ANIMATION
=========================================*/


const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(
    (entries)=>{

        entries.forEach((entry)=>{


            if(entry.isIntersecting){

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }


        });


    },
    {
        threshold:0.15
    }
);



revealElements.forEach((element)=>{

    revealObserver.observe(element);

});
/*=========================================
        PORTFOLIO CARD EFFECT
=========================================*/


const portfolioCards = document.querySelectorAll(".portfolio-card");


portfolioCards.forEach((card)=>{


    card.addEventListener("mousemove",(e)=>{


        const rect = card.getBoundingClientRect();


        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;


        const centerX = rect.width / 2;

        const centerY = rect.height / 2;


        const rotateX = (y - centerY) / 25;

        const rotateY = (centerX - x) / 25;



        card.style.transform = 
        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)`;



    });



    card.addEventListener("mouseleave",()=>{


        card.style.transform = "translateY(0)";


    });


});
/*=========================================
        TESTIMONIAL SLIDER
=========================================*/


const testimonialTrack = document.querySelector(".testimonial-track");

const testimonialCards = document.querySelectorAll(".testimonial-card");

const nextBtn = document.querySelector(".testimonial-next");

const prevBtn = document.querySelector(".testimonial-prev");


let currentSlide = 0;



function getSlidesPerView(){

    if(window.innerWidth <= 768){

        return 1;

    }

    else if(window.innerWidth <= 1200){

        return 2;

    }

    else{

        return 3;

    }

}




function updateSlider(){


    const slidesPerView = getSlidesPerView();


    const cardWidth = testimonialCards[0].offsetWidth;

    const gap = 30;


    testimonialTrack.style.transform = 
    `translateX(-${currentSlide * (cardWidth + gap)}px)`;



}




nextBtn.addEventListener("click",()=>{


    const slidesPerView = getSlidesPerView();


    const maxSlide = testimonialCards.length - slidesPerView;



    if(currentSlide < maxSlide){

        currentSlide++;

    }

    else{

        currentSlide = 0;

    }



    updateSlider();


});





prevBtn.addEventListener("click",()=>{


    const slidesPerView = getSlidesPerView();


    const maxSlide = testimonialCards.length - slidesPerView;



    if(currentSlide > 0){

        currentSlide--;

    }

    else{

        currentSlide = maxSlide;

    }



    updateSlider();


});





window.addEventListener("resize",()=>{


    currentSlide = 0;

    updateSlider();


});
/*=========================================
        CONTACT FORM VALIDATION
=========================================*/


const contactForm = document.querySelector("#contact-form");


if(contactForm){

contactForm.addEventListener("submit", function(e){

    e.preventDefault();


    const name = contactForm.querySelector('input[name="name"]').value.trim();
    const email = contactForm.querySelector('input[name="email"]').value.trim();
    const subject = contactForm.querySelector('input[name="subject"]').value.trim();
    const message = contactForm.querySelector('textarea[name="message"]').value.trim();



    if(
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ){

        showFormMessage(
            "Please fill all fields.",
            "error"
        );

        return;

    }



    if(!email.includes("@")){

        showFormMessage(
            "Please enter a valid email address.",
            "error"
        );

        return;

    }



    emailjs.sendForm(
        "service_2xno4kh",
        "template_z02w54t",
        this
    )
    .then(()=>{

        showFormMessage(
            "Message sent successfully! We will contact you soon.",
            "success"
        );

        contactForm.reset();

    })
    .catch((error)=>{

        showFormMessage(
            "Message failed. Try again.",
            "error"
        );

        console.log(error);

    });


});

}
/*=========================================
        FORM MESSAGE
=========================================*/

function showFormMessage(message, type){

    let formMessage = document.querySelector(".form-message");


    if(!formMessage){

        formMessage = document.createElement("div");

        formMessage.className = "form-message";

        contactForm.appendChild(formMessage);

    }


    formMessage.textContent = message;


    formMessage.className = `form-message ${type}`;


    setTimeout(()=>{

        formMessage.textContent = "";

    },5000);


}
/*=========================================
            CTA SECTION ANIMATION
=========================================*/


const ctaSection = document.querySelector(".cta");


if(ctaSection){


    const ctaElements = ctaSection.querySelectorAll(".reveal");


    const ctaObserver = new IntersectionObserver((entries)=>{


        entries.forEach(entry=>{


            if(entry.isIntersecting){


                entry.target.classList.add("active");


                ctaObserver.unobserve(entry.target);


            }


        });


    },{


        threshold:0.2

    });



    ctaElements.forEach(element=>{


        ctaObserver.observe(element);


    });



}






/*=========================================
        CTA GLOW MOVEMENT
=========================================*/


const ctaGlow = document.querySelectorAll(".cta-bg span");


if(ctaGlow.length){


    document.addEventListener("mousemove",(e)=>{


        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;



        ctaGlow[0].style.transform = 
        `translate(${x * 40}px, ${y * 40}px)`;


        ctaGlow[1].style.transform = 
        `translate(${-x * 40}px, ${-y * 40}px)`;


    });


}
/*=========================================
            FOOTER ANIMATION
=========================================*/


const footerItems = document.querySelectorAll(".footer .reveal");


if(footerItems.length){


    const footerObserver = new IntersectionObserver((entries)=>{


        entries.forEach((entry,index)=>{


            if(entry.isIntersecting){


                setTimeout(()=>{

                    entry.target.classList.add("active");

                }, index * 150);


                footerObserver.unobserve(entry.target);


            }


        });


    },{

        threshold:0.2

    });



    footerItems.forEach(item=>{

        footerObserver.observe(item);

    });


}







/*=========================================
            AUTO YEAR
=========================================*/


const year = document.querySelector(".footer-year");


if(year){

    year.textContent = new Date().getFullYear();

}
menuBtn.addEventListener("click", ()=>{

    navLinks.classList.add("active");
    menuBtn.classList.add("hide");
    closeBtn.classList.add("show");

    document.body.classList.add("menu-open");

});
closeBtn.addEventListener("click", ()=>{

    navLinks.classList.remove("active");
    closeBtn.classList.remove("show");
    menuBtn.classList.remove("hide");

    document.body.classList.remove("menu-open");

});