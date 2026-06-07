
// Mobile navbar toggle
// Simple form validation
// Scroll button functionality

let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

if(menuToggle){
  menuToggle.addEventListener("click", ()=>{
    navLinks.classList.toggle("active");
  });
}

function joinNow(){
  alert("Welcome to FitForge Gym!");
}

const form = document.getElementById("contactForm");

if(form){
  form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
      alert("Please fill all fields.");
    }
    else{
      alert("Message sent successfully!");
      form.reset();
    }
  });
}

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", ()=>{

  if(topBtn){
    if(window.scrollY > 200){
      topBtn.style.display = "block";
    }
    else{
      topBtn.style.display = "none";
    }
  }
});

if(topBtn){
  topBtn.addEventListener("click", ()=>{
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
}

const testimonials = [
  '"Best gym atmosphere and trainers!"',
  '"Excellent equipment and friendly staff!"',
  '"Perfect place for fitness transformation!"'
];

let i = 0;

const testimonialText = document.getElementById("testimonialText");

if(testimonialText){
  setInterval(()=>{
    i = (i + 1) % testimonials.length;
    testimonialText.textContent = testimonials[i];
  },3000);
}
