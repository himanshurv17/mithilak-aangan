// ==========================================
// MITHILAK ANGAN WEBSITE
// script.js
// ==========================================

// ================================
// Sticky Navbar
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("sticky");

    }

    else{

        header.classList.remove("sticky");

    }

});


// ================================
// Smooth Scroll
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});



// ================================
// Scroll Reveal Animation
// ================================

const reveals=document.querySelectorAll(

".about,.achievement,.gallery,.contact,.card,.gallery-grid img"

);

function reveal(){

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight;

let revealTop=reveals[i].getBoundingClientRect().top;

let revealPoint=120;

if(revealTop<windowHeight-revealPoint){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll",reveal);

reveal();



// ================================
// Counter Animation
// ================================

const counters = document.querySelectorAll(".card h1");

counters.forEach(counter => {

    const target = Number(counter.dataset.target);

    if (!target) return; // Skip Pan India

    let count = 0;

    const updateCounter = () => {

        const increment = Math.ceil(target / 100);

        count += increment;

        if (count >= target) {
            count = target;
        }

        if (target === 800) {
            counter.innerHTML = count + "+";
        }
        else if (target === 500000) {
            counter.innerHTML = (count / 100000).toFixed(1).replace(".0","") + " Lakh+";
        }
        else if (target === 10) {
            counter.innerHTML = count + " Lakh+";
        }

        if (count < target) {
            requestAnimationFrame(updateCounter);
        }

    };

    updateCounter();

});


// ================================
// Gallery Lightbox
// ================================

const galleryImages=document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

const lightbox=document.createElement("div");

lightbox.id="lightbox";

document.body.appendChild(lightbox);

const img=document.createElement("img");

img.src=image.src;

lightbox.appendChild(img);

lightbox.addEventListener("click",()=>{

lightbox.remove();

});

});

});




// ================================
// Active Menu Highlight
// ================================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});




// ================================
// Contact Form Validation
// ================================

// ======================================
// WhatsApp Contact Form
// ======================================

const whatsappForm = document.getElementById("whatsappForm");

if (whatsappForm) {

    whatsappForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        const whatsappNumber = "916299339592"; // +91 6299339592

        const text =
`🌸 *New Inquiry - Mithilak Angan*

👤 Name: ${name}

📧 Email: ${email}

📞 Phone: ${phone}

💬 Message:
${message}`;

        const url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

    });

}




// ================================
// Back To Top Button
// ================================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});




// ================================
// Hero Fade Animation
// ================================

const hero=document.querySelector(".hero-content");

window.addEventListener("load",()=>{

hero.style.opacity="0";

hero.style.transform="translateY(40px)";

setTimeout(()=>{

hero.style.transition="1.2s";

hero.style.opacity="1";

hero.style.transform="translateY(0px)";

},300);

});




// ================================
// Loading Screen
// ================================

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},600);

}

});




// ================================
// Image Hover Animation
// ================================

galleryImages.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.05) rotate(1deg)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1) rotate(0deg)";

});

});




// ================================
// Typing Effect
// ================================

const title=document.querySelector(".hero h3");

if(title){

const text=title.innerHTML;

title.innerHTML="";

let i=0;

function typing(){

if(i<text.length){

title.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,80);

}

}

typing();

}



// ================================
// End
// ================================