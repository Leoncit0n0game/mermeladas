import { db, collection, addDoc } from "./firebase.js";

let cart = [];

let total = 0;

function addToCart(name, price){

  cart.push({
    name: name,
    price: price
  });

  total += price;

  updateCart();

}

function updateCart(){

  const cartItems = document.getElementById("cart-items");

  cartItems.innerHTML = "";

  cart.forEach(item => {

    cartItems.innerHTML += `

      <div class="cart-item">

        <p>${item.name}</p>

        <p>$${item.price}</p>

      </div>

    `;

  });

  document.getElementById("total").innerText = total;

  document.getElementById("cart-count").innerText = cart.length;

}

function toggleCart(){

  document.getElementById("cart").classList.toggle("active");

}

async function buyNow(){

  if(cart.length === 0){

    alert("Tu carrito está vacío");

    return;

  }

  try{

    await addDoc(collection(db, "pedidos"), {

      productos: cart,

      total: total,

      fecha: new Date()

    });

    alert("Pedido guardado en Firebase 🔥");

  }catch(error){

    console.log(error);

    alert("Error al guardar pedido");

  }

  let message = "Hola, quiero comprar:%0A";

  cart.forEach(item => {

    message += `- ${item.name} ($${item.price})%0A`;

  });

  message += `%0ATotal: $${total} MXN`;

  window.open(
    `https://wa.me/525523197872?text=${message}`
  );

  document.getElementById("cart").classList.remove("active");

  cart = [];

  total = 0;

  updateCart();

}
window.addToCart = addToCart;
window.toggleCart = toggleCart;
window.buyNow = buyNow;