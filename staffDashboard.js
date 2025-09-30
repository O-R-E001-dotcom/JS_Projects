
// Session check
    if (localStorage.getItem("isStaffLoggedIn") !== "true") {
      alert("Please login first!");
      window.location.href = "stafflogin.html";
    }

    let menuItems = JSON.parse(localStorage.getItem("menuItems")) && [];
    function saveMenu() {
        let menuData = JSON.stringify(menuItems);
        localStorage.setItem("menuItems", menuData);
        localStorage.getItem("menuItems");

        let mD = JSON.parse(localStorage.getItem("menuItems"));
        console.log(mD);
    }

    //  let menuItems = JSON.parse(localStorage.getItem("menuItems")) || [];
    // function saveMenu() {
    //   localStorage.setItem("menuItems", JSON.stringify(menuItems));
    // }
    
    function displayMenu() {
        let theMenu = document.getElementById("menuList");
        theMenu.innerHTML = "";
        menuItems.forEach((item, index) => {
        theMenu.innerHTML += `
          <div class="menu-item">
            <b>${item.name}</b> - #${item.price} <br>
            ${item.description} <br>
            Category: ${item.category} <br>
            <button onclick="editPrice(${index})">Edit Price</button>
            <button onclick="removeMenuItem(${index})">Remove</button>
          </div>
        `;
        });
    }

    function addMenuItem() {
      let name = document.getElementById("itemName").value;
      let price = parseFloat(document.getElementById("itemPrice").value);
      let description = document.getElementById("itemDesc").value;
      let category = document.getElementById("itemCategory").value;
      if (!name || !price || !description || !category) {
        alert("Please fill all fields");
        return;
      }
      menuItems.push({ name, price, description, category });
      saveMenu();
      displayMenu();
    }

    function removeMenuItem(index) {
      menuItems.splice(index, 1);
      saveMenu();
      displayMenu();
    }

    function editPrice(index) {
      let newPrice = prompt("Enter new price:", menuItems[index].price);
      if (newPrice && !isNaN(newPrice)) {
        menuItems[index].price = parseFloat(newPrice);
        saveMenu();
        displayMenu();
      }
    }
    document.getElementById("logoutBtn").addEventListener("click", function() {
      localStorage.removeItem("isStaffLoggedIn");
      alert("Logged out successfully!");
      window.location.href = "landingPage.html";
    });
    displayMenu();

    