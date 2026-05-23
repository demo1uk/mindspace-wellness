// ================= MOTIVATIONAL QUOTE GENERATOR =================

function generateQuote(){

    let quotes = [

        "Your mental health is just as important as your grades.",

        "Small progress is still progress.",

        "Take breaks. Rest improves productivity.",

        "Believe in yourself even on difficult days.",

        "Healthy habits create a healthy mind.",

        "Growth begins when you start caring for yourself.",

        "You are stronger than your stress.",

        "A calm mind improves focus and creativity.",

        "Self-care is productive.",

        "Every day is a fresh start."

    ];

    let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    document.getElementById("quote").innerHTML = randomQuote;

}



// ================= CONTACT FORM VALIDATION =================

let contactForm = document.querySelector("form");

if(contactForm){

    contactForm.addEventListener("submit", function(event){

        event.preventDefault();

        let name = document.querySelector("input[type='text']").value;

        let email = document.querySelector("input[type='email']").value;

        let message = document.querySelector("textarea").value;

        if(name === "" || email === "" || message === ""){

            alert("Please fill in all fields.");

        }

        else{

            alert("Thank you! Your message has been submitted.");

            contactForm.reset();

        }

    });

}



// ================= SMOOTH SCROLL EFFECT =================

let navLinks = document.querySelectorAll("a[href^='#']");

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        let target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});



// ================= BUTTON HOVER EFFECT =================

let buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("mouseover", function(){

        this.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseout", function(){

        this.style.transform = "scale(1)";

    });

});



// ================= GALLERY IMAGE ANIMATION =================

let galleryImages = document.querySelectorAll(".gallery-container img");

galleryImages.forEach(image => {

    image.addEventListener("click", function(){

        this.classList.toggle("active-image");

    });

});



// ================= PAGE LOAD ANIMATION =================

window.addEventListener("load", function(){

    document.body.style.opacity = "1";

});



