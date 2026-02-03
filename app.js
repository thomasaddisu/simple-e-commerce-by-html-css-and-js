const cartItems=document.querySelector("#cart-items");
const totalPrice=document.querySelector("#total-price")


let cart=JSON.parse(localStorage.getItem("cart")) || [];


function addToCart(id) {
    const product=products.find(item=>item.id===id);
    const existing=cart.find(items=>items.id===id);

    if (existing) {
        existing.quantity+=1;
    } else {
        cart.push({...product,quantity:1})
    }
    cartRender();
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
