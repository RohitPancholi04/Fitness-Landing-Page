const testimonials = [
  `"This program changed my life! Highly recommended." - Rohit`,
  `"Great trainers and amazing results!" - Ram`,
  `"I feel stronger and more confident than ever." - Mohit`,
];

let index = 0;

function nextTestimonial() {
  index = (index + 1) % testimonials.length;
  document.getElementById("testimonialBox").innerHTML =
    `<p>${testimonials[index].split(" - ")[0]}</p><span>- ${testimonials[index].split(" - ")[1]}</span>`;
}


function openForm() {
  document.getElementById("formModal").style.display = "block";
}

function closeForm() {
  document.getElementById("formModal").style.display = "none";
}

function submitForm(e) {
  e.preventDefault(); // Prevent page reload
  alert("Thank you for joining! We'll contact you soon.");
  document.getElementById("joinForm").reset();
  closeForm();
}         
