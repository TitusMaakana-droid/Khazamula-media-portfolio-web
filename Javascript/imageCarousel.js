// 1.Array of image paths for the carousel
const carouselImages = [
  '../Assets/images/Asset 1.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ102025IMG_6366.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ112025IMG_6382.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ12025IMG_6231.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ122025IMG_6432.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ132025IMG_6472.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ152025IMG_6500.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ182025IMG_6518.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ192025IMG_6543.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ212025IMG_6595.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ22025IMG_6237.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ252025IMG_6670.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ272025IMG_6698.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ32025IMG_6241.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ342025IMG_6819.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ352025IMG_6844.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ372025IMG_6858.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ392025IMG_6865.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ52025IMG_6279.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Tuks vs UJ/Varsity cup-Tuks VS UJ92025IMG_6362.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ102025IMG_8990.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ112025IMG_9006.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ122025IMG_9028.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ132025IMG_9034.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ152025IMG_9046.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ172025IMG_9054.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ182025IMG_9066.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ192025IMG_9070.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ22025IMG_8828.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ242025IMG_9129.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ282025IMG_9188.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ32025IMG_8844.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ322025IMG_9215.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ52025IMG_8888.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ72025IMG_8901.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/UJ vs Maties/Varsity cup-Maties VS UJ82025IMG_8948.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ102025IMG_9407.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ12025IMG_9296.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ132025IMG_9445.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ172025IMG_9461.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ182025IMG_9462.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ192025IMG_9474.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ22025IMG_9299.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ222025IMG_9484.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ252025IMG_9496.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ32025IMG_9301.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ332025IMG_9562.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ42025IMG_9312.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ52025IMG_9331.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ72025IMG_9392.jpg',
  '../Assets/images/Photos to print/Sports/Varsity Cup Portfolio-Titus Maakana/Wits VS UJ/Varsity cup-Wits VS UJ82025IMG_9402.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-2.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-20.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-21.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-22.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-23.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-25.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-26.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-4.jpg',
  '../Assets/images/Photos to print/Urban photography/Titus Maakana 2801622sammm-7.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution12.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution13.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution3-2.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution4-2.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution5-2.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution6.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution7-2.jpg',
  '../Assets/images/Photos to print/potraits/BL mabena gradution8.jpg',
  '../Assets/images/Photos to print/potraits/M.I shadowing.jpg',
  '../Assets/images/Photos to print/potraits/MS BL Mabena Gradution20260513-18.jpg',
  '../Assets/images/Photos to print/potraits/MS BL Mabena Gradution20260513-21.jpg',
  '../Assets/images/Photos to print/potraits/MS BL Mabena Gradution20260513-22.jpg',
  '../Assets/images/Photos to print/potraits/MS BL Mabena Gradution20260513-24.jpg',
  '../Assets/images/Photos to print/potraits/MS BL Mabena Gradution20260513-25.jpg',
  '../Assets/images/Photos to print/potraits/MS BL Mabena Gradution20260513-27.jpg',
  '../Assets/images/Photos to print/potraits/MS BL Mabena Gradution20260513-9.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD12.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD13.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD14.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD15.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD16.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD17.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD18.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD19.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD20.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD21.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD26.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD28.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD30.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD32.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD33.jpg',
  '../Assets/images/Photos to print/potraits/Ramatjies MD34.jpg',
];

let currentIndex = 0; // 2. Track the current index of the carousel


// 3. Grab the DOM elements
const carouselContainer = document.querySelector(".PhotographyCarousel-container");
const carouselImg = document.getElementById("carousel-track");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");

// 4. Function to update the DOM with the current item's data
function updateCarousel() {
  const currentItem = carouselImages[currentIndex];

  carouselImg.innerHTML = `<img class="carousel-image is-visible" src="${currentItem}" alt="Carousel image ${currentIndex + 1}">`;
}

// 5. Event Listeners for the buttons on the DOM
nextBtn.addEventListener("click", () => {
  // Move forward. If at the end, loop back to 0
  currentIndex = (currentIndex + 1) % carouselImages.length;
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  // Move backward. If at 0, loop to the last item
  currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
  updateCarousel();
});

// 6. Initialize the carousel on page load
updateCarousel();
