document.addEventListener('DOMContentLoaded', function() {
  const mobileToggle = document.querySelector('.nav-mobile-toggle');
  const navMenu = document.querySelector('.desktop-nav');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });
  }
});
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let current = 0;

function showTestimonial(index) {
  testimonialCards.forEach((t, i) => {
    t.style.display = i === index ? 'block' : 'none';
    dots[i].classList.toggle('active', i === index);
  });
}

document.querySelector('.testimonial-arrow.next').onclick = function() {
  current = (current + 1) % testimonialCards.length;
  showTestimonial(current);
};
document.querySelector('.testimonial-arrow.prev').onclick = function() {
  current = (current - 1 + testimonialCards.length) % testimonialCards.length;
  showTestimonial(current);
};
dots.forEach((dot, i) => {
  dot.onclick = () => {
    current = i;
    showTestimonial(current);
  };
});

showTestimonial(current);
const testimonials = [
    {
      author: "Amanda T.",
      text: `"I am a high school science teacher, and while I do consider myself tech-savvy, I am not one to explore or experiment with different operating systems. I have been using Pop!_OS for several months now and I love it. It is very intuitive and user-friendly for the non-Linux user. Every tool I have needed has been available in the Pop Shop and those tools are easy to download, install, and use. Thank you for creating a Linux OS that is simple and approachable."`
    },
    {
      author: "Robert H. Stuart L.",
      text: `"When I first got my System76 laptop I decided I'd use Pop!_OS until it annoyed me, and would then switch to my distro-of-choice. Two years later not only am I still using it, it's become my distro-of-choice. It's radically cut how much time I spend hand-hacking configuration files, which gives me more time to spend on my projects."`
    },
    {
      author: "Robert T.",
      text: `"My favorite thing about Pop!_OS is that it literally gets out of your way and I can get so much work done without any problems. My favorite feature has to be the docker and the sweet animations!!"`
    },
    {
      author: "Anonymous",
      text: `"With minimal fiddling, Pop!_OS is a very capable, functional, and beautiful Linux distribution. It is still fully tweakable, but out of the box it just works. Really well!"`
    }
  ];

  let currentIndex = 0;

  const authorEl = document.getElementById("testimonial-author");
  const textEl = document.getElementById("testimonial-text");
  const dotsEl = document.getElementById("testimonial-dots");

  // Initialize dots
  function createDots() {
    dotsEl.innerHTML = "";
    testimonials.forEach((_, index) => {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (index === currentIndex) dot.classList.add("active");
      dot.addEventListener("click", () => {
        currentIndex = index;
        updateTestimonial();
      });
      dotsEl.appendChild(dot);
    });
  }

  function updateTestimonial() {
    const testimonial = testimonials[currentIndex];
    authorEl.textContent = testimonial.author;
    textEl.textContent = testimonial.text;

    // Update dots
    const dots = dotsEl.querySelectorAll(".dot");
    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentIndex].classList.add("active");
  }

  document.getElementById("next").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateTestimonial();
  });

  document.getElementById("prev").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
  });

  // Initialize
  createDots();
  updateTestimonial();
