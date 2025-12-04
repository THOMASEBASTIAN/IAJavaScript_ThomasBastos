async function searchCharacters(query) {
  const url = `https://rickandmortyapi.com/api/character?name=${encodeURIComponent(query)}`;
  
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    
    const data = await res.json();
    return data.results || [];
  } catch (err) {
    return [];
  }
}

function renderCharacters(characters) {
  const container = document.getElementById("results");
  container.innerHTML = "";

  if (characters.length === 0) {
    container.innerHTML = "<p>No se encontraron personajes.</p>";
    return;
  }

  characters.forEach(char => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${char.image}" alt="${char.name}">
      <h3>${char.name}</h3>
      <p><strong>Estado:</strong> ${char.status}</p>
    `;

    container.appendChild(card);
  });
}

const btn = document.getElementById("btnSearch");
const searchInput = document.getElementById("search");

btn.addEventListener("click", async () => {
  const query = searchInput.value.trim();

  if (query === "") {
    document.getElementById("results").innerHTML = "<p>Escribe algo para buscar.</p>";
    return;
  }

  const results = await searchCharacters(query);
  renderCharacters(results);
});
