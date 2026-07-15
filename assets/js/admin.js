let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = null;
const productForm = document.getElementById("productForm");
const productsTable = document.getElementById("productsTable");
const submitBtn = document.getElementById("submitBtn");
function displayProducts() {
    productsTable.innerHTML = "";
    products.forEach((product,index) => {
        productsTable.innerHTML += `
        <tr id="product-${index}">
        <td><img src="${product.image}" width="60"></td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price}</td>
        <td>
        <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
        <button class ="delete-btn" onclick="deleteProduct(${index})">Delete</button>
        </td>
        </tr>`;
    });
}
function addProduct(event) {
    event.preventDefault();
    const newProduct = {
        image: document.getElementById("image").value,
        name: document.getElementById("name").value,
        category: document.getElementById("category").value,
        price: Number(document.getElementById("price").value)
    };
    const updateIndex = editIndex;
    if (editIndex === null) {
        products.push(newProduct);
    } else {
        products[editIndex] = newProduct;
        editIndex = null;
        submitBtn.textContent = "Add Product";
    }
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
    if(updateIndex !== null) {
        document.getElementById(`product-${updateIndex}`).scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
    productForm.reset();
}
function deleteProduct(index) {
    products.splice(index, 1);
    localStorage.setItem("products",JSON.stringify(products));
    displayProducts();
    editIndex = null;
    submitBtn.textContent = "Add Product";
    productForm.reset();
}
function editProduct(index) {
    document.getElementById("name").value = products[index].name;
    document.getElementById("price").value = products[index].price;
    document.getElementById("category").value = products[index].category;
    document.getElementById("image").value = products[index].image;
    editIndex = index;
    submitBtn.textContent = "Update Product";
    document.querySelector(".form-section").scrollIntoView({
        behavior: "smooth"
    });
}
displayProducts();
productForm.addEventListener("submit",addProduct);