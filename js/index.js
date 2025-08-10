"use strict";

const products = [
  {
    id: 1,
    name: "Nike Pegasus Premium",
    price: 10.0,
    image: "image1.avif",
    quantity: 1,
  },
  {
    id: 2,
    name: "Nike Air Max Plus",
    price: 200.0,
    image: "image2.avif",
    quantity: 1,
  },
  {
    id: 3,
    name: "Nike Air Force 1 '07",
    price: 129.99,
    image: "image3.avif",
    quantity: 1,
  },
];

let cart = [];

const basket = document.querySelector(".basket");
const basketContent = document.querySelector(".basketContent");
const basketItems = document.querySelector(".basketItems");
const productList = document.querySelector(".productList");
const addToBasket = document.querySelector(".add");
const total = document.querySelector(".total");

basket.addEventListener("click", () => {
  if (basketContent.style.display === "none") {
    basketContent.style.display = "flex";
  } else {
    basketContent.style.display = "none";
  }
  basketContent.classList.toggle("active");
});

function writeProductList() {
  let productListHTML = "";
  products.forEach((product) => {
    productListHTML += `
    <div class="productItem">
      <img src="./assets/image/${product.image}" alt="${product.name}" />
      <div class="productItemInfo">
        <h3>${product.name}</h3>
        <p>${product.price} $</p>
        <div class="add" onclick="addToCart(${product.id})">Add to basket</div>

      </div>
    </div>
    `;
  });
  productList.innerHTML = productListHTML;
}

writeProductList();

function addToCart(id) {
  const itemExist = cart.find((item) => item.id === id);
  if (!itemExist) {
    const product = products.find((item) => item.id === id);
    cart.push(product);
  } else {
    itemExist.quantity++;
  }
  console.log(cart, "cart");
  writeCart();
  writeTotalPrice();
}

function writeTotalPrice() {
  let totalPrice = 0;
  cart.forEach((item) => {
    totalPrice += item.price * item.quantity;
  });
  total.innerHTML = `<p class="total">Total: ${totalPrice} $</p> `;
}

function removeCart(id) {
  cart = cart.filter((item) => {
    if (item.id === id) {
      return item.quantity--;
    }
    return item;
  });
  writeCart();
  writeTotalPrice();
}

function writeCart() {
  let basketItemsHTML = "";
  cart.forEach((item) => {
    basketItemsHTML += `<div class="basketItem">
                      <img src="./assets/image/${item.image}" alt="${item.name}" />
                      <div class="basketItemInfo">
                        <h3>${item.name}</h3>
                        <p>${item.price} $</p>
                        <p>Quantity: ${item.quantity}</p>
                      </div>
                        <div class="removeItem" onclick="removeCart(${item.id})">
                        <i class="fa-solid fa-trash"></i>
                      </div>
                    </div>
    `;
  });
  basketItems.innerHTML = basketItemsHTML;
}
