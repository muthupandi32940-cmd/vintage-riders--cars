

// Run overlay update on page load
document.addEventListener('DOMContentLoaded', function() {
  updateProfileOverlay();
});
// Show custom modal popup
function showLoginModal(message) {
  let modal = document.getElementById("loginModal");
  let modalMsg = document.getElementById("modalMsg");
  if (modal && modalMsg) {
    modalMsg.textContent = message || "Successfully login";
    modal.style.display = "flex";
    setTimeout(function() {
      modal.style.display = "none";
    }, 60000);
  }
}

// Close modal popup
function closeModal() {
  let modal = document.getElementById("loginModal");
  if (modal) modal.style.display = "none";
}

// Tab switching for login forms
function showTab(tab) {
  document.getElementById('userTab').classList.remove('active');
  document.getElementById('adminTab').classList.remove('active');
  document.getElementById('userForm').classList.add('hidden');
  document.getElementById('adminForm').classList.add('hidden');
  if (tab === 'user') {
    document.getElementById('userTab').classList.add('active');
    document.getElementById('userForm').classList.remove('hidden');
  } else {
    document.getElementById('adminTab').classList.add('active');
    document.getElementById('adminForm').classList.remove('hidden');
  }
}

// User login handler
function userLogin(e) {
  e.preventDefault();
  var name = document.getElementById("userName").value;
  var phone = document.getElementById("userPhone").value;
  var address = document.getElementById("userAddress").value;
  var email = document.getElementById("userEmail").value;
  fetch("/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, address, email })
  })
    .then(async res => {
      let data;
      try {
        data = await res.json();
      } catch (err) {
        alert("Server error: Invalid JSON response");
        return;
      }
      if (res.ok && data.success) {
        showLoginModal("Successfully login");
        document.getElementById("userForm").reset();
      } else {
        alert("Error: " + (data.error || "Unknown error"));
        if (data.details) alert("Details: " + data.details);
      }
    })
    .catch((err) => alert("Server error: " + err));
}

// Admin login handler
function adminLogin(e) {
  e.preventDefault();
  var username = document.getElementById("adminUsername").value;
  var password = document.getElementById("adminPassword").value;
  if (username === "admin" && password === "admin123") {
    window.location.href = "admin.html";
  } else {
    document.getElementById("adminError").style.display = "block";
  }
}
const cars = [
  { id: 1, name: "Mahindra XUV700", brand: "Mahindra", price: 1520000, image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/42355/xuv700-exterior-right-front-three-quarter-2.png?isig=0&q=80", page: "Mahindra XUV700.html" },
  { id: 2, name: "Audi R8", brand: "Audi", price: 1800000, image: "https://imgd.aeplcdn.com/640X480/vimages/202511/4226848_62319_1_1762259212899.jpg?qp=80&fit=true", page: "audiR8.html" },
  { id: 3, name: "Honda City", brand: "Honda", price: 1230000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/134287/city-exterior-right-front-three-quarter-2.png?isig=0&q=80", page: "Hondacity.html" },
  { id: 4, name: "Mercedes S-Class", brand: "Mercedes", price: 18000000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/48067/s-class-exterior-right-front-three-quarter-10.png?isig=0&q=80", page: "mercedes s class.html" },
  { id: 5, name: "BMW M8", brand: "BMW", price: 20500000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/47278/m8-exterior-right-front-three-quarter-3.png?isig=0&q=80", page: "BMW M8.html" },
  { id: 6, name: "Hyundai Creta", brand: "Hyundai", price: 1100000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-6.png?isig=0&q=80", page: "HYUNDAI creta.html" },
  { id: 7, name: "Tata Nexon", brand: "Tata", price: 950000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/141867/nexon-exterior-right-front-three-quarter-79.png?isig=0&q=80", page: "TATA nexon.html" },
  { id: 8, name: "Kia Seltos", brand: "Kia", price: 1200000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/174323/seltos-exterior-right-front-three-quarter-4.png?isig=0&q=80", page: "KIA seltos.html" },
  { id: 9, name: "Toyota Fortuner", brand: "Toyota", price: 3200000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/44709/fortuner-exterior-right-front-three-quarter-11.jpeg?isig=0&q=80", page: "TOYOTA fortuner.html" },
  { id: 10, name: "Maruti Swift", brand: "Maruti", price: 700000, image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/159099/swift-exterior-left-front-three-quarter-28.jpeg?isig=0&q=80", page: "MARUTI swift.html" },
  { id: 11, name: "Volkswagen Virtus", brand: "Volkswagen", price: 1400000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/144681/virtus-exterior-right-front-three-quarter-11.png?isig=0&q=80", page: "VOLKSWAGEN virtus.html" },
  { id: 12, name: "Skoda Slavia", brand: "Skoda", price: 1350000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/175951/slavia-exterior-right-front-three-quarter-10.png?isig=0&q=80", page: "SKODA slavia.html" },
  { id: 13, name: "MG Hector", brand: "MG", price: 1700000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/130583/hector-exterior-right-front-three-quarter-87.png?isig=0&q=80", page: "MG hector.html" },
  { id: 14, name: "Renault Kiger", brand: "Renault", price: 800000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/208550/kiger-exterior-right-front-three-quarter-30.png?isig=0&q=80", page: "RENAULT kiger.html" },
  { id: 15, name: "Jeep Compass", brand: "Jeep", price: 1850000, image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/47051/compass-exterior-right-front-three-quarter-83.jpeg?isig=0&q=80", page: "JEEP compass.html" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCars(list) {
  const carList = document.getElementById("carList");
  if (!carList) return;
  carList.innerHTML = "";

  list.forEach(car => {
    const card = document.createElement("div");
    card.classList.add("car-card");
    card.innerHTML = `
      <img src="${car.image}" alt="${car.name}" style="cursor:pointer" onclick="goToDetails(${car.id})">
      <h3>${car.name}</h3>
      <p class="price">₹${car.price.toLocaleString()}</p>
      <button onclick="addToCart(${car.id})" style="
        background: linear-gradient(90deg, #d32f2f 0%, #ff5252 100%);
        color: #fff;
        border: none;
        border-radius: 6px;
        padding: 10px 28px;
        font-size: 1.05rem;
        font-weight: 600;
        cursor: pointer;
        margin-top: 8px;
        box-shadow: 0 2px 8px #d32f2f33;
        transition: background 0.2s;
      " onmouseover="this.style.background='#b71c1c'" onmouseout="this.style.background='linear-gradient(90deg, #d32f2f 0%, #ff5252 100%)'">
        Add to Cart
      </button>
    `;
    carList.appendChild(card);
  });
}

// Updated: Each car goes to its own HTML page
function goToDetails(id) {
  const car = cars.find(c => c.id === id);
  if (car && car.page) {
    localStorage.setItem("selectedCarId", id);
    window.open(car.page, "_blank");
  }
}

function searchCars() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const filtered = cars.filter(car => car.name.toLowerCase().includes(searchValue));
  displayCars(filtered);
}

function filterCars() {
  const brand = document.getElementById("brandFilter").value;
  const price = document.getElementById("priceFilter").value;

  let filtered = cars;

  if (brand) {
    filtered = filtered.filter(car => car.brand === brand);
  }

  if (price) {
    filtered = filtered.filter(car => car.price <= parseInt(price));
  }

  displayCars(filtered);
}

function addToCart(id) {
  const car = cars.find(c => c.id === id);
  cart.push(car);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${car.name} added to cart!`);
}

function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.innerText = cart.length;
  }
}

function loadCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(car => {
      total += car.price;
      const item = document.createElement("div");
      item.classList.add("cart-item");
      item.innerHTML = `
        <img src="${car.image}" width="100" height="70" />
        <div class="cart-item-details">
          <h4>${car.name}</h4>
          <p>₹${car.price.toLocaleString()}</p>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${car.id})">Remove</button>
      `;
      cartItems.appendChild(item);
  });

  const totalPrice = document.getElementById("total-price");
  if (totalPrice) totalPrice.innerText = `Total: ₹${total.toLocaleString()}`;
  }

  function removeFromCart(id) {
    cart = cart.filter(car => car.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function makePayment() {
  let total = cart.reduce((sum, car) => sum + car.price, 0);
  if (total === 0) {
    alert("Your cart is empty!");
    return;
  }

  // GPay Deep Link
  const upiUrl = `upi://pay?pa=your-gpay-id@oksbi&pn=CarWala&am=${total}&cu=INR`;
  window.location.href = upiUrl;
}

// Load cars and cart when page opens
displayCars(cars);
updateCartCount();
loadCart();

// Show custom modal popup
function showLoginModal(message) {
  let modal = document.getElementById("loginModal");
  let modalMsg = document.getElementById("modalMsg");
  if (modal && modalMsg) {
    modalMsg.textContent = message || "Successfully login";
    modal.style.display = "flex";
  }
}

// Close modal popup
function closeModal() {
  let modal = document.getElementById("loginModal");
  if (modal) modal.style.display = "none";
}

function updateProfileOverlay() {
    var username = localStorage.getItem('username') || sessionStorage.getItem('username');
    var email = localStorage.getItem('userEmail') || sessionStorage.getItem('userEmail');
    var profileDetails = document.getElementById('profile-details');
    if (username) {
        profileDetails.innerHTML =
            '<p><strong>Username:</strong> ' + username + '</p>' +
            (email ? '<p><strong>Email:</strong> ' + email + '</p>' : '') +
            '<button id="overlayLogoutBtn" class="login-btn">Logout</button>';
        document.getElementById('overlayLogoutBtn').onclick = function() {
            localStorage.removeItem('username');
            localStorage.removeItem('userEmail');
            sessionStorage.removeItem('username');
            sessionStorage.removeItem('userEmail');
            updateProfileOverlay();
            location.reload();
        };
    } else {
        profileDetails.innerHTML =
            '<p><strong>User:</strong> Guest</p>' +
            '<button onclick="window.location.href=\'login.html\'" class="login-btn">Login Now</button>';
    }
}
updateProfileOverlay();