gsap.registerPlugin(ScrollTrigger);

let sections = gsap.utils.toArray(".section");

sections.forEach((section, index) => {

  // Skip last section (footer)
  if(index !== sections.length - 1){

    let tl = gsap.timeline({
      scrollTrigger:{
        trigger: section,
        start:"top top",
        end:"+=100%",
        scrub:true,
        pin:true,
        pinSpacing:false
      }
    });

    tl.to(section, {
      scale:0.8,
      opacity:0.3
    });

  }

  // Background zoom effect
  gsap.to(section.querySelector(".bg"), {
    scale:1,
    scrollTrigger:{
      trigger:section,
      start:"top bottom",
      end:"bottom top",
      scrub:true
    }
  });

});

gsap.from(".about-left", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 80%"
  },
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

gsap.from(".about-right img", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 80%"
  },
  x: 100,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

const slides = document.querySelectorAll(".bugatti-slide");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    const video = slide.querySelector("video");
    video.pause();
    video.currentTime = 0;
  });

  slides[index].classList.add("active");
  const activeVideo = slides[index].querySelector("video");
  activeVideo.play();
}

function nextSlide() {
  currentSlide++;
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  showSlide(currentSlide);
}

showSlide(currentSlide);
setInterval(nextSlide, 7000);


// Accordion
document.querySelectorAll(".footer-title").forEach(title => {
  title.addEventListener("click", () => {
    if (window.innerWidth <= 900) {
      title.parentElement.classList.toggle("active");
    }
  });
});

// GSAP Reveal
gsap.from(".footer-newsletter", {
  opacity: 0,
  y: 60,
  duration: 1,
  scrollTrigger: {
    trigger: ".footer-newsletter",
    start: "top 80%"
  }
});

gsap.from(".footer-col", {
  opacity: 0,
  y: 40,
  stagger: 0.2,
  duration: 1,
  scrollTrigger: {
    trigger: ".footer-links",
    start: "top 80%"
  }
});

const megaMenu = document.getElementById("megaMenu");
const closeMenu = document.getElementById("closeMenu");

document.querySelectorAll(".open-menu").forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault(); // stops page jump
    megaMenu.classList.add("active");
  });
});

closeMenu.addEventListener("click", () => {
  megaMenu.classList.remove("active");
});

