// Code Café - menu cards, search, category filter, and favorites (index.html)

// 1. Menu data: six items, each in the coffee or bakery category
const menuItems = [
  { id: 1, name: "Espresso", description: "Small cup, bold focus.", price: 2.0, category: "coffee", image: "images/menu-espresso.svg" },
  { id: 2, name: "Vanilla Latte", description: "Espresso, milk and vanilla.", price: 3.5, category: "coffee", image: "images/menu-latte.svg" },
  { id: 3, name: "Cookie", description: "A chocolate-chip study snack.", price: 1.25, category: "bakery", image: "images/menu-cookie.svg" },
  { id: 4, name: "Americano", description: "Espresso with hot water.", price: 2.5, category: "coffee", image: "images/menu-americano.svg" },
  { id: 5, name: "Mocha", description: "Coffee with milk and chocolate.", price: 3.75, category: "coffee", image: "images/menu-mocha.svg" },
  { id: 6, name: "Lemon Cookie", description: "A buttery cookie with lemon.", price: 1.5, category: "bakery", image: "images/menu-lemon-cookie.svg" }
];

// 2. Page elements
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const menuList = document.getElementById("menu-list");
const menuMessage = document.getElementById("menu-message");
const favCount = document.getElementById("fav-count");
const favNote = document.getElementById("fav-note");
const favEmpty = document.getElementById("fav-empty");
const favList = document.getElementById("fav-list");

// Favorites are kept only for the current page visit
let favorites = [];

function formatPrice(price) {
  return "$" + price.toFixed(2);
}

// 3. Build one menu card
function createCard(item) {
  const card = document.createElement("article");

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.name;
  image.width = 250;

  const title = document.createElement("h3");
  title.textContent = item.name;

  const description = document.createElement("p");
  description.textContent = item.description;

  const price = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = formatPrice(item.price);
  price.appendChild(strong);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "fav-btn";
  button.textContent = "Add to favorites";
  button.addEventListener("click", function () {
    addFavorite(item.id);
  });

  card.append(image, title, description, price, button);
  return card;
}

// 4. Show the items that match the search text AND the category
function renderMenu() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const matches = menuItems.filter(function (item) {
    const categoryOk = category === "all" || item.category === category;
    const nameOk = item.name.toLowerCase().includes(query);
    return categoryOk && nameOk;
  });

  menuList.textContent = "";
  matches.forEach(function (item) {
    menuList.appendChild(createCard(item));
  });

  menuMessage.hidden = matches.length > 0;
}

// 5. Favorites
function addFavorite(id) {
  const item = menuItems.find(function (menuItem) {
    return menuItem.id === id;
  });

  if (favorites.includes(id)) {
    favNote.textContent = item.name + " is already in your favorites.";
    return;
  }

  favorites.push(id);
  favNote.textContent = "";
  renderFavorites();
}

function removeFavorite(id) {
  favorites = favorites.filter(function (favId) {
    return favId !== id;
  });
  favNote.textContent = "";
  renderFavorites();
}

function renderFavorites() {
  favList.textContent = "";

  favorites.forEach(function (id) {
    const item = menuItems.find(function (menuItem) {
      return menuItem.id === id;
    });

    const li = document.createElement("li");

    const label = document.createElement("span");
    label.textContent = item.name + " - " + formatPrice(item.price);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-btn";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", "Remove " + item.name + " from favorites");
    removeButton.addEventListener("click", function () {
      removeFavorite(id);
    });

    li.append(label, removeButton);
    favList.appendChild(li);
  });

  favCount.textContent = favorites.length;
  favEmpty.hidden = favorites.length > 0;
}

// 6. Events
searchInput.addEventListener("input", renderMenu);
categorySelect.addEventListener("change", renderMenu);

renderMenu();
renderFavorites();
