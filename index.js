// 

const cards = document.getElementById("cards");

async function dogsBreed() {

    try {

        const response = await fetch("https://dog.ceo/api/breeds/list/all");
        const data = await response.json();

        for (const [breed, subBreeds] of Object.entries(data.message)) {

            const imageResponse = await fetch(
                `https://dog.ceo/api/breed/${breed}/images/random`
            );

            const imageData = await imageResponse.json();

            let subBreedText = "";

            if (subBreeds.length > 0) {
                subBreeds.forEach(sub => {
                    subBreedText += `<p>${sub}</p>`;
                });
            } else {
                subBreedText = `<p></p>`;
            }

            cards.innerHTML += `
                <div class="card">
                    <img src="${imageData.message}" alt="${breed}">
                    <h2>${breed}</h2>
                    ${subBreedText}
                </div>
            `;
        }

    } catch (error) {
        console.log(error);
    }

}

dogsBreed();