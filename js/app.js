"use strict";

let shopping = document.querySelector(".fa-bag-shopping");
let cartbox = document.querySelector(".cartBox");
let close = document.querySelector(".closeOpenLeft");
let product = document.querySelectorAll(".product");
let productsPreview = document.querySelector(".products-preview");
let preview = document.querySelectorAll(".preview");
let faTimes = document.querySelectorAll(".fa-times");
let cart = document.querySelectorAll(".cart");
let trash = document.querySelectorAll(".fa-trash");
let cartQuantity = document.querySelectorAll(".cart-quantity");

shopping.addEventListener("click", (e) => {
  cartbox.classList.add("active");
});

close.addEventListener("click", (e) => {
  cartbox.classList.remove("active");
});

for (let i = 0; i < product.length; i++) {
  product[i].onclick = (e) => {
    productsPreview.style.display = "flex";
    preview[i].classList.add("active");
  };
  faTimes[i].onclick = (e) => {
    productsPreview.style.display = "none";
    preview[i].classList.remove("active");
  };
}

for (let i = 0; i < cart.length; i++) {
  cart[i].onclick = () => {
    let cartParent = cart[i].parentElement.parentElement;
    let Name = cartParent.querySelector("h3").textContent;
    let Img = cartParent.querySelector("img").src;
    let Price = cartParent.querySelector(".price").textContent;
    let cartContent = document.querySelector(".cart-content");
    let boxCart = document.createElement("div");
    boxCart.classList.add("cart-box");
    boxCart.innerHTML += `
            <img src="${Img}" alt="" class="cart-img" />
                <div class="detail-box">
               <div class="cart-product-title">${Name}</div>
               <div class="cart-price">${Price}</div>
               <input type="number" value="1" class="cart-quantity" />
            </div>
            <i class="fa-solid fa-trash"></i>
        `;
        let cartTitle = document.getElementsByClassName("cart-product-title");
    for (let i = 0; i < cartTitle.length; i++) {
      if (cartTitle[i].textContent == Name) {
        alert("You have allready added");
        return;
      }
    }
    cartContent.appendChild(boxCart);
    preview[i].classList.remove("active");
    productsPreview.style.display = "none";
    cartbox.classList.add("active");
    boxCart.querySelector(".cart-quantity").addEventListener("change", cartQuantityValue);
    boxCart.querySelector(".fa-trash").addEventListener("click", trashRemove);

    totalMath();
  };
}

for (let i = 0; i < trash.length; i++) {
  trash[i].addEventListener("click", trashRemove);
  totalMath();
}
function trashRemove(e) {
  console.log(e.target.parentElement);
  e.target.parentElement.remove();
  totalMath();
}
for (let i = 0; i < cartQuantity.length; i++) {
  cartQuantity[i].addEventListener("change", cartQuantityValue);
}
function cartQuantityValue(e) {
  console.log(e.target.value);
  if (e.target.value < 1) {
    e.target.value = 1;
  }
  totalMath();
}

function totalMath() {
  let cartContent = document.querySelector(".cart-content");
  let cartBoxes = cartContent.querySelectorAll(".cart-box");

  let total = 0;

  for (let i = 0; i < cartBoxes.length; i++) {
    let cartBox = cartBoxes[i];
    let price = cartBox.getElementsByClassName("cart-price")[0];
    let quantity = cartBox.getElementsByClassName("cart-quantity")[0];
    let priceMath = parseFloat(price.innerText.replace("$", ""));
    let quantityValue = quantity.value;
    total = total + priceMath * quantityValue;
  }

  total = Math.round(total * 100) / 100;
  document.getElementsByClassName("total-price")[0].innerText = "$" + total;
}
totalMath();
