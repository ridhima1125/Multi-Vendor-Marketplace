function showSection(section) {
  document.getElementById("vendors-section").classList.add("hidden");
  document.getElementById("orders-section").classList.add("hidden");
  document.getElementById("reviews-section").classList.add("hidden");
  document.getElementById(section + "-section").classList.remove("hidden");
}

// Product management
const vendorForm = document.getElementById("vendor-form");
const productList = document.getElementById("product-list");
let products = [];

vendorForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const vendor = document.getElementById("vendor-name").value;
  const name = document.getElementById("product-name").value;
  const price = document.getElementById("product-price").value;
  const desc = document.getElementById("product-desc").value;
  products.push({ vendor, name, price, desc });
  renderProducts();
  vendorForm.reset();
});

function renderProducts() {
  productList.innerHTML = "";
  products.forEach((p, i) => {
    productList.innerHTML += `
          <div class="product-card">
            <strong>${p.name}</strong> <span style="color:#9f86c0">$${p.price}</span>
            <br>Vendor: <b>${p.vendor}</b>
            <p>${p.desc}</p>
            <div class="actions">
              <button onclick="deleteProduct(${i})">Remove</button>
            </div>
          </div>
        `;
  });
}

function deleteProduct(idx) {
  products.splice(idx, 1);
  renderProducts();
}

// Reviews management
const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");
let reviews = [];

reviewForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const vendor = document.getElementById("review-vendor").value;
  const rating = document.getElementById("review-rating").value;
  const text = document.getElementById("review-text").value;
  reviews.push({ vendor, rating, text });
  renderReviews();
  reviewForm.reset();
});

function renderReviews() {
  reviewsList.innerHTML = "";
  reviews.forEach((r) => {
    reviewsList.innerHTML += `
          <div class="review-card">
            <b>${r.vendor}</b>
            <span class="stars">${"★".repeat(r.rating)}${"☆".repeat(
      5 - r.rating
    )}</span>
            <p>${r.text}</p>
          </div>
        `;
  });
}
