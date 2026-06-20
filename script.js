const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const details = document.getElementById("details");

let allProducts = [];

fetch("https://dummyjson.com/products?limit=30")
  .then(response => response.json())
  .then(data => {
    allProducts = data.products;

    // Add categories to dropdown
    const categories = [...new Set(allProducts.map(product => product.category))];

    categories.forEach(category => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });

    displayProducts(allProducts);
  })
  .catch(error => console.log(error));

function displayProducts(products) {
  productsContainer.innerHTML = "";

  products.forEach(product => {
    const priceInRupees = Math.round(product.price * 85);

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>₹${priceInRupees}</p>
    `;

    card.addEventListener("click", () => {
      details.style.display = "block";

      details.innerHTML = `
        <h2>${product.title}</h2>
        <img src="${product.thumbnail}">
        <p><b>Description:</b> ${product.description}</p>
        <p><b>Brand:</b> ${product.brand}</p>
        <p><b>Price:</b> ₹${priceInRupees}</p>
        <p><b>Rating:</b> ⭐ ${product.rating}</p>
        <p><b>Category:</b> ${product.category}</p>
      `;

      details.scrollIntoView({ behavior: "smooth" });
    });

    productsContainer.appendChild(card);
  });
}

function filterProducts() {
  const searchValue = searchInput.value.toLowerCase();
  const selectedCategory = categorySelect.value;

  const filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(searchValue) &&
    (selectedCategory === "all" || product.category === selectedCategory)
  );

  displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);