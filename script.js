const searchInput = document.getElementById('search-input');
const resultArtist = document.getElementById("result-artist");
const resultPlaylist = document.getElementById('result-playlists');

function requestApi(searchTerm) {
    // O caminho para o seu arquivo JSON local
    const url = 'artists.json'; 
    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            const filteredArtists = data.artists.filter(artist => artist.name.toLowerCase().includes(searchTerm));
            displayResults(filteredArtists);
        })
}

function displayResults(result) {
    resultPlaylist.classList.add("hidden");
    const artistContainer = document.getElementById("result-artist");
    artistContainer.innerHTML = ''; // Limpa resultados anteriores

    result.forEach(element => {
        const artistCard = document.createElement('div');
        artistCard.classList.add('artist-card');

        artistCard.innerHTML = `
            <div class="card-img">
                <img src="${element.urlImg}" class="artist-img" />
                <div class="play">
                    <span class="fa fa-solid fa-play"></span>
                </div>
            </div>
            <div class="card-text">
                <a title="${element.name}" class="artist-name" href="" style="color: #fff;">${element.name}</a>
                <span class="artist-categorie">${element.genre}</span>
            </div>
        `;
        artistContainer.appendChild(artistCard);
    });

    artistContainer.classList.remove('hidden');
}

document.addEventListener('input', function () {
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm === '') {
        resultPlaylist.classList.remove('hidden');
        resultArtist.classList.add('hidden');
        return
    }
    
    requestApi(searchTerm);
})