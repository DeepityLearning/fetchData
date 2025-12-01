// console.log("Hello, world!");

// function manageResponse(response) {
//     const jsonResult = response.json();
//     return jsonResult;
    
// }

// function manageResult(result) {
//     console.log(result);
// }
// fetch("./assets/data.json").then(manageResponse).then(manageResult);

// fetch("./assets/data.json")
// .then(response => response.json())
// .then(result => console.log(result))
// .catch(err => console.error(err));


// fetch("./assets/data.json")
// .then(response => response.json()).then(dataCallback).catch(err => console.error(err));

// const bookCont = document.getElementById("book-container");

// function dataCallback(dataIn) {
//     console.log(dataIn);
//    for (const book of dataIn) {
//     console.log(book.title + " " + book.author);
//     bookCont.innerHTML += "<p>Title: " + book.tilte + "Author: " + book.author + "</p>";
//    }
// }

// fetch("https://pokeapi.co/api/v2/pokemon/")
// .then(response => response.json()).then(pokemonCallback).catch(err => console.error(err));

// function pokemonCallback(pokemonData) {
//     const pokemons = pokemonData.results;
//     const pokeContainer = document.getElementById("pokemon-container");
//     for (const pokemon of pokemons) {
//         const pokeP = document.createElement("p");
//         pokeP.appendChild(document.createTextNode(pokemon.name));
//         pokeContainer.appendChild(pokeP);
//     }
//     console.log(pokemons);
// }

fetch ("https://db.ygoprodeck.com/api/v7/cardinfo.php?num=100&offset=0")
.then(response => response.json()).then(yugiCallback).catch(err => console.error(err));

function yugiCallback(yugiData) {
    const cardinfo = yugiData.data;
    const yugiContainer = document.getElementById("yugi-container");
    for (const card of cardinfo) {
        const yugiCardP = `
                           <div class="card-yugi">

                           <div class="name-card"> <p> ${card.name} </p> </div>
                           <div class="type-card">${card.type}</div>
                           <div class="img-container">
                           <image src="${card.card_images[0].image_url_cropped}" alt="${card.name}">
                           </div>
                           <div class="desc">${card.desc}</div>
                           </div>
                           `;
                          
        yugiContainer.innerHTML += yugiCardP;   
    }

}
