async function loadRandomDogImages(){
    const parent = document.getElementById("images-wrapper");

    for (var i = 0; i < 10; i++){
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        slide.textContent = `Slide ${i+1}`;

        const image = document.createElement("img");
        image.src = await getDogUrl();

        slide.appendChild(image);
        parent.appendChild(slide);
    }

    swiper.update();
}

async function getDogUrl(){
    const res = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await res.json();
    return data["message"];
}



const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});

loadRandomDogImages();
