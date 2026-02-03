const productList=document.querySelector("#product-list");

let cart=JSON.parse(localStorage.getItem("cart")) || [];

const products = [
  { id: 1, name: "Running Shoes", price: 2500, img: "https://picsum.photos/300?random=1" },
  { id: 2, name: "Casual Sneakers", price: 3000, img: "https://picsum.photos/300?random=2" },
  { id: 3, name: "Leather Sandals", price: 1800, img: "https://picsum.photos/300?random=3" },
  { id: 4, name: "Formal Shoes", price: 4200, img: "https://picsum.photos/300?random=4" },
  { id: 5, name: "Sports T-Shirt", price: 1200, img: "https://picsum.photos/300?random=5" },
  { id: 6, name: "Hoodie", price: 3500, img: "https://picsum.photos/300?random=6" },
  { id: 7, name: "Jeans", price: 2800, img: "https://picsum.photos/300?random=7" },
  { id: 8, name: "Chinos", price: 2600, img: "https://picsum.photos/300?random=8" },
  { id: 9, name: "Backpack", price: 2200, img: "https://picsum.photos/300?random=9" },
  { id: 10, name: "Laptop Bag", price: 4000, img: "https://picsum.photos/300?random=10" },
  { id: 11, name: "Smart Watch", price: 8500, img: "https://picsum.photos/300?random=11" },
  { id: 12, name: "Wireless Earbuds", price: 5500, img: "https://picsum.photos/300?random=12" },
  { id: 13, name: "Baseball Cap", price: 900, img: "https://picsum.photos/300?random=13" },
  { id: 14, name: "Sunglasses", price: 1700, img: "https://picsum.photos/300?random=14" },
  { id: 15, name: "Leather Belt", price: 1100, img: "https://picsum.photos/300?random=15" },
  { id: 16, name: "Wallet", price: 1500, img: "https://picsum.photos/300?random=16" },
  { id: 17, name: "Sports Bottle", price: 800, img: "https://picsum.photos/300?random=17" },
  { id: 18, name: "Gym Gloves", price: 1300, img: "https://picsum.photos/300?random=18" },
  { id: 19, name: "Bluetooth Speaker", price: 6200, img: "https://picsum.photos/300?random=19" },
  { id: 20, name: "Power Bank", price: 4500, img: "https://picsum.photos/300?random=20" }
];




function productRender() {
    if (!productList) return;

    console.log("in the fun")
    productList.innerHTML=products.map(items=>{
       return `
            <div class="product-item">
                    <h3>${items.name}</h3>
                    <img src=${items.img} alt=${items.name}>
                    <p>${items.price} Birr</p>
                    <button class="addtocart" onclick="addToCart(${items.id})">Add to Cart</button>
            </div>
        `
        console.log("in the map")
    }).join("");
    console.log("finsihed the fun")
}

productRender();

function addToCart(id) {
    const product=products.find(item=>item.id===id);
    const existing=cart.find(items=>items.id===id);

    if (existing) {
        existing.quantity+=1;
    } else {
        cart.push({...product,quantity:1})
    }
   
    cart=localStorage.setItem("cart",JSON.stringify(cart))
}