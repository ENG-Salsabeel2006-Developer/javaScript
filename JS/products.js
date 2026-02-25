let productsInCart = localStorage.getItem("productsInCart")
let allProducts = document.querySelector(".products")

if (productsInCart) {
    let item = JSON.parse(productsInCart)
    drawCartProducts(item)
}
function drawCartProducts(products) {
    let y = products.map((item) => {
        return`
<div class="card" style="width:400px">
  <img class="card-img-top" src="${item.image}" width="180px" height="280px">
  <div class="card-body">
    <h4 class="card-title">${item.title}</h4>
    <p class="card-text">${item.price}</p>
    <p class="card-text">${item.category}</p>
    <a href="#" class="btn btn-primary" onclick="removedFromCart(${item.id})" >Remove From Cart</a>
  </div>
</div>
        `
    })
    allProducts.innerHTML = y
}