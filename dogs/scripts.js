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

async function listDogBreeds(){
    const res = await fetch("https://dogapi.dog/api/v2/breeds?page%5Bnumber%5D=1&page%5Bsize%5D=10&filter%5Bhas_images%5D=1");
    const data = await res.json();
    const breeds = data["data"].slice(0, 10);

    const breed_container = document.getElementById("breeds");

    for (const breed of breeds){
        const button = document.createElement("button");

        button.textContent = breed.attributes.name;
        button.className = "breed_button";
        button.role = "button";
        button.id = breed["id"];
        button.addEventListener("click", async () => {
            console.log(breed["id"]);
            showDogInfo(breed["id"]);
        });
        breed_container.appendChild(button);
    }
}

async function showDogInfo(dog_id){
    const res = await fetch(`https://dogapi.dog/api/v2/breeds/${dog_id}`);
    const data = await res.json();
    const detail = data["data"];
    
    const info_container = document.getElementById("info_container")
    if (info_container.children.length == 0){
        const name = document.createElement("li");
        name.id = "name";
        info_container.appendChild(name);

        const description = document.createElement("li");
        description.id = "description";
        info_container.appendChild(description);

        const min_life = document.createElement("li");
        min_life.id = "min_life";
        info_container.appendChild(min_life);
        
        const max_life = document.createElement("li");
        max_life.id = "max_life";
        info_container.appendChild(max_life);
    }

    document.getElementById("name").textContent = detail["attributes"]["name"];
    document.getElementById("description").textContent = detail["attributes"]["description"];
    document.getElementById("min_life").textContent = detail["attributes"]["life"]["min"];
    document.getElementById("max_life").textContent = detail["attributes"]["life"]["max"];
}

async function getIdByName(name){
    const res = await fetch("https://dogapi.dog/api/v2/breeds?page%5Bnumber%5D=1&page%5Bsize%5D=10&filter%5Bhas_images%5D=1");
    const data = await res.json();
    const breeds = data["data"];

    for (const breed of breeds){
        if (breed.attributes.name.toLowerCase() == name.toLowerCase()){
            return breed.id;
        }
    }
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

const commands = {
    'Load Dog Breed *name': async (name) => {
        const target = name.trim().toLowerCase();
        console.log(`Looking breed: ${target}`); 
        showDogInfo(await getIdByName(target));
    }
};

// Add our commands to annyang
annyang.addCommands(commands);


loadRandomDogImages();
listDogBreeds();