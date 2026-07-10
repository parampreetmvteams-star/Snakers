const hamburger = document.querySelector(".hamburger");
const navList = document.querySelector(".mobile-view");
const crossIcon = document.querySelector(".cross-icon");
const imageSelect = document.querySelector(".image-select");
const heroImages = document.querySelector(".main-img");
const crossIconSecond = document.querySelector(".cross-icon2");
const quantityDecrease = document.querySelector(".quantity-decrease");
const quantityIncrease = document.querySelector(".quantity-increase");
const productQuantity = document.getElementById("product-quantity");
const cartOpenButton = document.getElementById("cart");
const cartPopup = document.querySelector("[data-cart-popup]");
const addToCartButton = document.querySelector("[data-add-to-cart]");
const cartContent = document.querySelector("[data-cart-content]");
const mainImg = document.getElementById("main-img2");
const imagesGallery = document.getElementById("image-gallery2");
const leftArrow = document.getElementById("left");
const rightArrow = document.getElementById("right");

const imageThumbnails = document.querySelectorAll("[data-img-btn]");
const mainImageContainer = document.querySelectorAll("[data-main-image]");


let cartQuantityAdded = 0;
let cartPrice = 125;
let index = 0;

hamburger.addEventListener("click", () => {
    navList.classList.toggle("active");
});

crossIcon.addEventListener("click", () => {
    navList.classList.toggle("active");
});

heroImages.addEventListener("click", () =>{
    imageSelect.style.display ="flex"; 
})

crossIconSecond.addEventListener("click", () =>{
    imageSelect.style.display ="none"; 
})

quantityIncrease.addEventListener("click", () => {
    let currentQuantity =  Number(productQuantity.textContent); 
    if(currentQuantity === 20) return;
    currentQuantity++;
    productQuantity.textContent = currentQuantity;
});
quantityDecrease.addEventListener("click", () => {
    let currentQuantity =  Number(productQuantity.textContent);
    if(currentQuantity === 1) return;
    currentQuantity--;
    productQuantity.textContent = currentQuantity;
});

cartOpenButton.addEventListener("click", () => {
    cartPopup.classList.toggle("show");
    updateCartContent();
});

addToCartButton.addEventListener("click", () => {
    cartPopup.classList.add("show");
    let currentQuantity =  Number(productQuantity.textContent); 
    cartQuantityAdded += currentQuantity;
    updateCartContent();
});

const removeFromCart = () => {
    cartQuantityAdded = 0;
    updateCartContent();
}


const updateImageGallery = () => {
    console.log("imageThumbnails[index]", imagesGallery);
    mainImageContainer.forEach((image) => {
        image.src = imageThumbnails[index].src;
    });
}


const updateCartContent = () => {
    if(cartQuantityAdded === 0){
        cartContent.innerHTML = `<p class=empty>Your cart is empty.</p>`;
    }else {
        cartContent.innerHTML = `<div class="cart-content">
            <div class="cart-img">
            <img src="images/shoes.jpeg" alt="shoes" />
            </div>
            <div class="cart-para">
            <p>Fall Limited Edition Sneakers</p>
            <p>$${cartPrice} x ${cartQuantityAdded} 
                <span>$${cartQuantityAdded * cartPrice}</span>  
            </p>
            </div>
            
            <button class="cart-delete">

            <svg
                fill="#8B8D92"
                height="20px"
                width="20px"
                version="1.1"
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 512 512"
                enable-background="new 0 0 512 512"
                xml:space="preserve"
                onclick="removeFromCart()"
            >
                <path
                d="M42.7,469.3c0,23.5,19.1,42.7,42.7,42.7h341.3c23.5,0,42.7-19.1,42.7-42.7V192H42.7V469.3z M362.7,256h42.7v192h-42.7V256z
                            M234.7,256h42.7v192h-42.7V256z M106.7,256h42.7v192h-42.7V256z M490.7,85.3h-128V42.7C362.7,19.1,343.5,0,320,0H192
                            c-23.5,0-42.7,19.1-42.7,42.7v42.7h-128C9.5,85.3,0,94.9,0,106.7V128c0,11.8,9.5,21.3,21.3,21.3h469.3c11.8,0,21.3-9.5,21.3-21.3
                            v-21.3C512,94.9,502.5,85.3,490.7,85.3z M320,85.3H192V42.7h128V85.3z"
                />
            </svg>
            </button>
        </div>
        <button class="checkout">Checkout</button>
                  
        `;
    }
}

const totalThumbnails = imageThumbnails.length / 2;

leftArrow.addEventListener("click", () => {
    if(index === 0){
        index = totalThumbnails - 1;
    } 
    index--;
    updateImageGallery();
});
rightArrow.addEventListener("click", () => {
    if(index === totalThumbnails - 0) {
        index = 0;
    }
    index++;
    updateImageGallery();
});

console.log("imageThumbnails", imageThumbnails);


imageThumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
        console.log("thumbnail", thumbnail);
        mainImageContainer.forEach((image) => {
            image.src = thumbnail.src
        });
    });
});






