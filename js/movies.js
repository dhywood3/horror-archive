fetch("/movies")
    .then(response => response.json())
    .then(data => {

        const table =
            document.getElementById("movieTable");

        data.forEach(movie => {

            table.innerHTML += `
                <tr>
                    <td>
                        <img src="${movie.poster}"
                             class="poster"
                             alt="${movie.title}">
                    </td>

                    <td>${movie.year}</td>

                    <td>${movie.title}</td>

                    <td>${movie.genre}</td>

                    <td>
                        <a href="${movie.link}"
                           target="_blank">
                           View Movie
                        </a>
                    </td>
                </tr>
            `;
        });

    })
    .catch(error => {
        console.error(error);
    });