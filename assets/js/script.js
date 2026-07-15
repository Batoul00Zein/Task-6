const searchInput = document.getElementById("search");
const categorySelector = document.getElementById("category");
const sortSelector = document.getElementById("sort");
const sliderTrack = document.querySelector(".slider-track");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let currentIndex = 0;
const cardsPerView = 3;
const productsData = [
    {
        name: "Shampoo",
        category: "hair",
        price: 10,
        image: "https://images.pexels.com/photos/13573922/pexels-photo-13573922.jpeg"
    },
    {
        name: "Conditioner",
        category: "hair",
        price: 14,
        image: "https://images.pexels.com/photos/16071964/pexels-photo-16071964.jpeg"
    },
    {
        name: "Hair Mask",
        category: "hair",
        price: 16,
        image: "https://images.pexels.com/photos/8467963/pexels-photo-8467963.jpeg"
    },
    {
        name: "Face Cream",
        category: "skin",
        price: 18,
        image: "https://images.pexels.com/photos/34544440/pexels-photo-34544440.jpeg"
    },
    {
        name: "Face Wash",
        category: "skin",
        price: 19,
        image: "https://images.pexels.com/photos/27272550/pexels-photo-27272550.jpeg"
    },
    {
        name: "Serum",
        category: "skin",
        price: 11,
        image: "https://images.pexels.com/photos/10825670/pexels-photo-10825670.jpeg"
    },
    {
        name: "Lipstick",
        category: "makeup",
        price: 6,
        image: "https://media.istockphoto.com/id/1458639401/photo/red-lipstick-close-up-on-pink-background.jpg"
    },
    {
        name: "Primer",
        category: "makeup",
        price: 16,
        image: "https://images.pexels.com/photos/32498633/pexels-photo-32498633.jpeg"
    },
    {
        name: "Foundation",
        category: "makeup",
        price: 20,
        image: "https://images.pexels.com/photos/20903473/pexels-photo-20903473.jpeg"
    },
    {
        name: "Perfume Oil",
        category: "perfume",
        price: 30,
        image: "https://images.pexels.com/photos/19086285/pexels-photo-19086285.jpeg"
    },
    {
        name: "Body Mist",
        category: "perfume",
        price: 22,
        image: "https://images.pexels.com/photos/5612317/pexels-photo-5612317.jpeg"
    },
    {
        name: "Body Splash",
        category: "perfume",
        price: 25,
        image: "https://images.pexels.com/photos/29022734/pexels-photo-29022734.jpeg"
    }
];
if (!localStorage.getItem("products")) {
    localStorage.setItem("products",JSON.stringify(productsData));
}
let products = JSON.parse(localStorage.getItem("products"));
let filteredProducts = [...products];
function displaySlider(data) {
    sliderTrack.innerHTML = "";
    const visibleProducts = data.slice(currentIndex, currentIndex + cardsPerView);
    visibleProducts.forEach(product => { sliderTrack.innerHTML += `<div class="product">
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p class="price">$${product.price}</p>
    <button>Add to Cart</button></div>`;
});
}
displaySlider(filteredProducts);
function filterProducts() {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categorySelector.value;
    const sortValue = sortSelector.value;
    filteredProducts = products.filter(product => {
        const searchMatch = product.name.toLowerCase().includes(searchValue);
        const categoryMatch = categoryValue === "all" || product.category === categoryValue;
        return searchMatch && categoryMatch;
    });
    if (sortValue === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    currentIndex = 0;
    displaySlider(filteredProducts);
}
searchInput.addEventListener("input", filterProducts);
categorySelector.addEventListener("change", filterProducts);
sortSelector.addEventListener("change", filterProducts);
prevBtn.addEventListener("click", () => {
    if (currentIndex >= cardsPerView) {
        currentIndex -= cardsPerView;
        displaySlider(filteredProducts);
    }
});
nextBtn.addEventListener("click", () => {
    if (currentIndex + cardsPerView < filteredProducts.length) {
        currentIndex += cardsPerView;
        displaySlider(filteredProducts);
    }
});
