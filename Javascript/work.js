const videographyItems = [
  {
    title: "Xihlovo xa torha",
    channel: "Khazamula Media",
    description:
      "A mining documentary about acid mine drainage and the tension between industrialisation and agriculture.",
    href: "https://youtu.be/M2c9HodPd78?si=Qte_2H6txBSHqvgu",
    thumbnail: "https://i.ytimg.com/vi/M2c9HodPd78/maxresdefault.jpg",
  },
];

const soundItems = [
  "Psalm 43 by Olebogeng Mlangeni",
  "Mogopolo osa Feleng Lehlogonolo Maphutha",
  "Freres et hommes by Thomas Oats",
  "Tides by Lehlogonolo Maphutha",
  "The Colour of Absence by Tessa Horn-Botha",
  "Drifting Memory by Thomas Oats",
  "1622 & Spiritual Harmony Itebogeng Machobane",
];

function createVideoCard(item) {
  const card = document.createElement("article");
  card.className = "video-card";
  card.innerHTML = `
    <div class="video-card-media">
      <img src="${item.thumbnail}" alt="${item.title} thumbnail">
    </div>
    <div class="video-card-content">
      <h3>${item.title}</h3>
      <p class="video-card-channel">By ${item.channel}</p>
      <p>${item.description}</p>
      <a class="video-card-link" href="${item.href}" target="_blank" rel="noreferrer">Watch Film</a>
    </div>
  `;
  return card;
}

function renderVideography() {
  const container = document.getElementById("video-container");
  if (!container) return;

  container.innerHTML = "";
  videographyItems.forEach((item) => {
    container.appendChild(createVideoCard(item));
  });
}

function createSoundCard(track, index) {
  const card = document.createElement("article");
  card.className = "sound-card";
  card.innerHTML = `
    <div class="sound-card-inner">
      <span class="sound-card-index">${index + 1}</span>
      <h3>${track}</h3>
    </div>
  `;
  return card;
}

function renderSoundCards() {
  const container = document.querySelector(".sound-track");
  if (!container) return;

  container.innerHTML = "";
  soundItems.forEach((track, index) => {
    container.appendChild(createSoundCard(track, index));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderVideography();
  renderSoundCards();
});
