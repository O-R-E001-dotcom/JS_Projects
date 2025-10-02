
    // Load menu or defaults
    let menuItems = JSON.parse(localStorage.getItem("menuItems")) || [
      {
        name: "Cappuccino", 
        price: 3.5, 
        description: "Rich espresso with steamed milk", 
        category: "Drinks", 
        image:"images/cappuccino.jpg"},
      {name: "Milkshake", price: 7000, description: "Milky drink", category: "Drinks", image:"images/milkshake.jpg"},
      {name: "Rice and Chicken", price: 9000, description: "Delicious basmati rice with Chicken", category: "Food", image:"images/rice.jpg"},
      {name: "Pasta", price: 12000, description: "Creamy Alfredo pasta", category: "Food", image:"images/pasta.jpg"},
      {name: "Velvet Cake", price: 2500, description: "Classic velvet cake", category: "Desserts", image:"images/cake.jpg"},
    ];

    let cartData = localStorage.getItem("cart")
    let cart = JSON.parse(cartData)|| [];
    let currentCategory = "All";
    let searchQuery = "";

    function displayMenu() {
      let menuDiv = document.getElementById("menu");
      menuDiv.innerHTML = "";

      let filteredItems = menuItems.filter(item =>
        (currentCategory === "All" || item.category === currentCategory) &&
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

    filteredItems.forEach(item => {
    // Create a card container
      let card = document.createElement("div");
      card.classList.add("menu-card");

    // Fill card with content
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" width="150">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p><strong>₦${item.price}</strong></p>
        <button onclick="addToCart('${item.name}')">Add to Cart</button>
      `;

      // Append card to menu container
      menuDiv.appendChild(card);
    });
    
      if (filteredItems.length === 0) {
        menuDiv.innerHTML = "<p>No items match your search.</p>";
      }
    }

    function filterMenu(category) {
      currentCategory = category;
      document.querySelectorAll("#filters button").forEach(btn => btn.classList.remove("active"));
      [...document.querySelectorAll("#filters button")].find(b => b.textContent === category).classList.add("active");
      displayMenu();
    }

    function searchMenu() {
      searchQuery = document.getElementById("searchBar").value;
      displayMenu();
    }

    function addToCart(index) {
      cart.push(menuItems[index]);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCart();
    }

    function updateCart() {
      let cartDiv = document.getElementById("cart");
      cartDiv.innerHTML = "<h3>Your Cart</h3>";
      let total = 0;
      cart.forEach((item, i) => {
        total += item.price;
        cartDiv.innerHTML += `
          <p>
            ${item.name} - #${item.price.toFixed(2)}
            <button  class= "resetBtn" onclick="removeFromCart(${i})">Remove</button>
          </p>
        `;
      });
      cartDiv.innerHTML += `<p><b>Total: #${total.toFixed(2)}</b></p>`;
      document.getElementById("cartCount").textContent = cart.length;
      localStorage.setItem("cart", JSON.stringify(cart));
    }
    function removeFromCart(index) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCart();
    }
    function checkout() {
      let name = document.getElementById("custName").value;
      let table = document.getElementById("tableNo").value;
      if (!name || !table) {
        alert("Please fill in all checkout details.");
        return;
      }
      alert(`Thank you ${name}! Your order has been placed for Table ${table}.`);
      cart = [];
      localStorage.removeItem("cart");
      updateCart();
    }
    document.getElementById("cartIcon").addEventListener("click", function() {
      document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("logoutBtn").addEventListener("click", function() {
      alert("Thank you for visiting FreshBite Café!");
      window.location.href = "index.html";
    });
    displayMenu();
    updateCart();