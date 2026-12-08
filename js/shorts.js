fetch("/shorts")
    .then(response => response.json())
    .then(data => {

        const table =
            document.getElementById("shortTable");

        data.forEach(short => {

            table.innerHTML += `
                <tr>
                    <td>${short.year}</td>
                    <td>${short.title}</td>
                    <td>${short.runtime}</td>
                    <td>
                        <a href="${short.youtubeLink}"
                           target="_blank">
                           Watch Film
                        </a>
                    </td>
                </tr>
            `;
        });

    });