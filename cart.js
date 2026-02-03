const cartItems=document.querySelector("#cart-items");
const totalPrice=document.querySelector("#total-price")


let cart=JSON.parse(localStorage.getItem("cart")) || [];

cartRender()

function cartRender() {
    cartItems.innerHTML=cart.map(items=>{
        return`
            <div class="cart-item">
                <span>${items.name}</span>

                <div class="quantity">
                    <button class="change" onclick="decrease(${items.id})" >-</button>
                    <span >${items.quantity}</span>
                    <button class="change"  onclick="increase(${items.id})" >+</button>
                </div>

                <img src=${items.img} alt=${items.name}>
                <span>${items.price * items.quantity} Birr</span>
                <button  onclick="removeFromCart(${items.id})">❌</button>
            </div>
        `
    }).join("");
    
    const total=cart.reduce((sum,item)=>sum + (item.price*item.quantity),0)
    totalPrice.textContent=total;

    localStorage.setItem("cart",JSON.stringify(cart))
}



function removeFromCart(id) {
    cart=cart.filter(items=>items.id!==id);
    cartRender();
}

function decrease(id) {
    const product=cart.find(items=>items.id===id);

    if (!product) {
        return
    }
    product.quantity > 1 ? product.quantity-- : removeFromCart(id);
    cartRender();
}

function increase(id) {
    const product=cart.find(items=>items.id===id);
    if (!product) {
        return
    }
     product.quantity++;
    cartRender();
}


// ----------------Registration part


