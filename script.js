const products = [
{
id:1,
name:"Atomic Habits",
price:20,
category:"Self Help",
rating:4.9,
image:"https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
description: "Atomic Habits teaches how small daily improvements can lead to remarkable long-term success. James Clear explains practical strategies for building good habits, breaking bad ones, and creating systems for continuous growth." 
},
{
id:2,
name:"Deep Work",
price:18,
category:"Self Help",
rating:4.8,
image:"https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
description:"Deep Work explores the power of focused, distraction-free work. Cal Newport shares methods to improve productivity and achieve better results in less time."
},
{
id:3,
name:"Ikigai",
price:15,
category:"Self Help",
rating:4.7,
image:"https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
description:"Ikigai reveals the Japanese philosophy of finding purpose and happiness in life. The book explores habits and lifestyles that contribute to a long and meaningful life."
},
{
id:4,
name:"7 Habits",
price:17,
category:"Self Help",
rating:4.8,
image:"https://covers.openlibrary.org/b/isbn/9780743269513-L.jpg",
description:"Effective habits for success."
},
{
id:5,
name:"Rich Dad Poor Dad",
price:22,
category:"Business",
rating:4.9,
image:"https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
description:"Rich Dad Poor Dad challenges traditional views about money and investing. Robert Kiyosaki explains financial literacy, assets, liabilities, and wealth building."
},
{
id:6,
name:"Think and Grow Rich",
price:19,
category:"Business",
rating:4.7,
image:"https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
description:"Success mindset."
},
{
id:7,
name:"Psychology of Money",
price:24,
category:"Business",
rating:4.9,
image:"https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
description:"The Psychology of Money explains how emotions and behavior influence financial decisions. It shares timeless lessons about wealth, greed, and happiness."
},
{
id:8,
name:"Zero To One",
price:21,
category:"Business",
rating:4.6,
image:"https://covers.openlibrary.org/b/isbn/9780804139298-L.jpg",
description:"Building startups."
},
{
id:9,
name:"Harry Potter",
price:25,
category:"Fiction",
rating:5.0,
image:"https://covers.openlibrary.org/b/isbn/9780439708180-L.jpg",
description:"Harry Potter follows a young wizard who discovers his magical heritage and attends Hogwarts School of Witchcraft and Wizardry while facing powerful enemies."
},
{
id:10,
name:"The Alchemist",
price:18,
category:"Fiction",
rating:4.8,
image:"https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
description:"The Alchemist tells the story of Santiago, a shepherd who travels in search of treasure while discovering the importance of following dreams and listening to the heart."
},
{
id:11,
name:"Pride and Prejudice",
price:16,
category:"Fiction",
rating:4.7,
image:"https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
description:"Classic romance."
},
{
id:12,
name:"The Great Gatsby",
price:17,
category:"Fiction",
rating:4.6,
image:"https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
description:"American classic."
}
];

function displayProducts(data){

const container = document.getElementById("products");

if(!container) return;

container.innerHTML = "";

data.forEach(product=>{

container.innerHTML += `
<div class="card">

<img src="${product.image}" alt="${product.name}">

<h3>${product.name}</h3>

<p>💰 $${product.price}</p>

<p>⭐ ${product.rating}</p>

<p>${product.category}</p>

<button onclick="viewProduct(${product.id})">
View Details
</button>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>
`;

});

}

function viewProduct(id){

localStorage.setItem(
"selectedBook",
id
);

window.location.href =
"product.html";

}

function addToCart(id){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const product =
products.find(
p=>p.id===id
);

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

updateCartCount();

alert(product.name + " added to cart!");

}

function updateCartCount(){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const count =
document.getElementById("cart-count");

if(count){

count.innerText =
cart.length;

}

}

function removeItem(index){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

cart.splice(index,1);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

location.reload();

}

if(document.getElementById("products")){

displayProducts(products);

updateCartCount();

}

if(document.getElementById("product-detail")){

const id =
localStorage.getItem("selectedBook");

const product =
products.find(
p=>p.id == id
);

if(product){

document.getElementById(
"product-detail"
).innerHTML = `

<a href="index.html">⬅ Back To Store</a>

<div class="card">

<img src="${product.image}" width="250">

<h2>${product.name}</h2>

<h3>Author: BookVerse Collection</h3>

<p><strong>Category:</strong> ${product.category}</p>

<p><strong>Rating:</strong> ⭐ ${product.rating}/5</p>

<p><strong>Price:</strong> 💰 $${product.price}</p>

<h3>Story Overview</h3>

<p>${product.description}</p>

<p>
This book is available in our BookVerse library and is recommended for readers who enjoy ${product.category} books.
</p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

`;

}

}

if(document.getElementById("cart-items")){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const container =
document.getElementById("cart-items");

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

container.innerHTML += `

<div class="card">

<h3>${item.name}</h3>

<p>💰 $${item.price}</p>

<button onclick="removeItem(${index})">
Remove
</button>

</div>

`;

});

document.getElementById(
"total"
).innerText =
"Total Price: $" + total;

}

const categoryFilter =
document.getElementById("categoryFilter");

if(categoryFilter){

categoryFilter.addEventListener(
"change",
function(){

if(this.value==="all"){

displayProducts(products);

return;

}

const filtered =
products.filter(
book=>book.category===this.value
);

displayProducts(filtered);

});

}

const sortPrice =
document.getElementById("sortPrice");

if(sortPrice){

sortPrice.addEventListener(
"change",
function(){

let sorted = [...products];

if(this.value==="low-high"){

sorted.sort(
(a,b)=>a.price-b.price
);

}

if(this.value==="high-low"){

sorted.sort(
(a,b)=>b.price-a.price
);

}

displayProducts(sorted);

});

}