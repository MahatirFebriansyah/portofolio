// Toggle & Responsive Navigation
const navSlide = () => {
  const burger = document.querySelector(".burger");
  const navLists = document.querySelector("nav");

  burger.addEventListener("click", () => {
    // Toggle nav list and burger class
    navLists.classList.toggle("nav-active");
    burger.classList.toggle("toggle-burger");
  });
};

navSlide();

// Clear form before unload
window.onbeforeunload = () => {
  for (const form of document.getElementsByTagName("form")) {
    form.reset();
  }
};

function openModal(button) {
  // Mengambil atribut data-* dari tombol yang diklik
  const title = button.getAttribute('data-title');
  const cover = button.getAttribute('data-cover');
  const description = button.getAttribute('data-description');
  const gallery = button.getAttribute('data-gallery') 
    ? button.getAttribute('data-gallery').split(',') 
    : [];

  // Mengisi konten modal secara dinamis
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalCover").src = cover;
  document.getElementById("modalText").innerText = description;

  // Mengisi galeri foto tambahan
  const galleryContainer = document.getElementById("modalGallery");
  galleryContainer.innerHTML = "";

  gallery.forEach(imgUrl => {
    const trimmedUrl = imgUrl.trim();
    if (trimmedUrl !== "") {
      const imgElem = document.createElement("img");
      imgElem.src = trimmedUrl;
      imgElem.alt = "Fitur Detail";
      galleryContainer.appendChild(imgElem);
    }
  });

  // Tampilkan modal
  document.getElementById("portfolioModal").style.display = "block";
}

function closeModal() {
  document.getElementById("portfolioModal").style.display = "none";
}

// Menutup modal jika area di luar kotak modal diklik
window.onclick = function(event) {
  const modal = document.getElementById("portfolioModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};