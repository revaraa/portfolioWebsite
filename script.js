//navbar active
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

  link.addEventListener("click", function(){

    navLinks.forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");

  });

});


//scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e){

    e.preventDefault();

    const target = document.querySelector(
      this.getAttribute("href")
    );

    target.scrollIntoView({
      behavior:"smooth"
    });

  });

});


//card animation
const cards = document.querySelectorAll(".project-card");

window.addEventListener("scroll", () => {

  cards.forEach(card => {

    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 50){

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";

    }

  });

});


//card style
cards.forEach(card => {

  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "0.5s";

});

//navbar scroll
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;

    if(window.scrollY >= sectionTop){

      current = section.getAttribute("id");

    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(
      link.getAttribute("href") === `#${current}`
    ){

      link.classList.add("active");

    }

  });

});