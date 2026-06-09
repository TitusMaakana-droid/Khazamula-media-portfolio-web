const clientTestimonials = [
  {
    "clientName": "Elena Rostova",
    "testimony": "Working together on our mini-documentary was an absolute dream. The team has a rare gift for finding the human heart in a story and bringing it to life on screen. They treated our subjects with immense respect, and the cinematography was breathtaking. The final cut exceeded every expectation we had.",
    "rating": 5
  },
  {
    "clientName": "Marcus Thorne",
    "testimony": "We hired them to shoot a high-end brand campaign, and they delivered cinematic gold. From pre-production planning to the final color grade, their attention to detail was flawless. They didn't just capture beautiful visuals; they perfectly translated our brand's voice into moving images. Highly recommended!",
    "rating": 5
  },
  {
    "clientName": "Aisha Mbatha",
    "testimony": "Absolute professionals. They captured our live-record session seamlessly without ever getting in the way of the performance. The editing pace, the sound design, and the lighting choices made the final video feel like a premium feature film. I will definitely be booking them for our next project.",
    "rating": 5
  }
];

const carouselContainer = document.getElementById("testimonial-container");

function createTestimonialCard(testimonial, index) {
  const card = document.createElement("article");
  card.className = "testimonial-card";
  card.innerHTML = `
    <div class="testimonial-card-inner">
      <span class="testimonial-card-index">${index + 1}</span>
      <h3>${testimonial.clientName}</h3>
      <p>${testimonial.testimony}</p>
      <div class="rating">
        ${"*".repeat(testimonial.rating)}
      </div>
    </div>
  `;
  return card;
}

function renderTestimonialCards() {
  if (!carouselContainer) return;
  carouselContainer.innerHTML = "";
  clientTestimonials.forEach((testimonial, index) => {
    carouselContainer.appendChild(createTestimonialCard(testimonial, index));
  });
}

document.addEventListener("DOMContentLoaded", renderTestimonialCards);
