// Products list with 10 items and their images (Add your actual image paths!)
const products = [
  { id: 1, name: "Pizza", price: 299, img: "images/pizza.jpg" },
  { id: 2, name: "Burger", price: 149, img: "images/burger.jpg" },
  { id: 3, name: "Fries", price: 99, img: "images/fries.jpg" },
  { id: 4, name: "Sandwich", price: 129, img: "images/sandwich.jpg" },
  { id: 5, name: "Pasta", price: 199, img: "images/pasta.jpg" },
  { id: 6, name: "Noodles", price: 179, img: "images/noodles.jpg" },
  { id: 7, name: "Ice Cream", price: 89, img: "images/icecream.jpg" },
  { id: 8, name: "Brownie", price: 149, img: "images/brownie.jpg" },
  { id: 9, name: "Salad", price: 119, img: "images/salad.jpg" },
  { id: 10, name: "Coffee", price: 69, img: "images/coffee.jpg" }
];

// Save products for easy access on other pages
localStorage.setItem('menuItems', JSON.stringify(products));

// Display menu items with animation and action buttons
const menuSection = document.getElementById('menu-items');
if (menuSection) {
  menuSection.innerHTML = products
    .map(
      prod => `
      <div class="food-card animate-slide-up">
        <img src="${prod.img}" alt="${prod.name}" />
        <h3>${prod.name}</h3>
        <p>₹${prod.price}</p>
        <div class="card-actions">
          <button class="icon-btn order-btn" title="Order Now" onclick="addToOrder(${prod.id})">
            <i class="fa fa-shopping-cart"></i>
          </button>
          <button class="icon-btn share-btn" title="Share" onclick="shareProduct(${prod.id})">
            <i class="fa fa-share-alt"></i>
          </button>
          <button class="icon-btn wishlist-btn" title="Wishlist" onclick="addToWishlist(${prod.id})">
            <i class="fa fa-heart"></i>
          </button>
        </div>
      </div>`
    )
    .join('');
}

// Add to Order
window.addToOrder = function (id) {
  const order = JSON.parse(localStorage.getItem('order')) || [];
  if (!order.includes(id)) {
    order.push(id);
    localStorage.setItem('order', JSON.stringify(order));
    alert('Added to order!');
  } else {
    alert('Already in your order!');
  }
};

// Add to Wishlist
window.addToWishlist = function (id) {
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  if (!wishlist.includes(id)) {
    wishlist.push(id);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    alert('Added to wishlist!');
  } else {
    alert('Already in your wishlist!');
  }
};

// Share product with native share API or fallback alert
window.shareProduct = function (id) {
  const prod = products.find(p => p.id === id);
  if (navigator.share) {
    navigator
      .share({
        title: `Check out this food: ${prod.name}`,
        text: `Delicious ${prod.name} for just ₹${prod.price}!`,
        url: window.location.href,
      })
      .catch(() => alert(`Share this: ${prod.name} - ₹${prod.price}`));
  } else {
    alert(`Share this: ${prod.name} - ₹${prod.price}`);
  }
};
