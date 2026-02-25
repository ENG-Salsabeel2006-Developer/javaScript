// localStorage.setItem("stu1" , "Salsasbeel Naem")
// console.log(localStorage.getItem("stu1"))
// localStorage.removeItem("stu1")
// localStorage.clear() // حذف الكل
/////////////////////////////////////////////////
let links = document.querySelector(".link")
let userLog = document.querySelector(".Logout")
let userName = document.querySelector("#userName")
if(localStorage.getItem("fName")) {
    links.remove()
    userLog.classList.remove("d-none")
    userName.innerHTML = `Hello, ${localStorage.getItem("fName")}`
}

let allProducts = document.querySelector(".products")
let products = [
    {
        id:1,
        title:"Golden Watch",
        price:"Price: $400",
        category:"Category: Watches",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 183341.png",
        btn:"Add to cart"
    },
    {
        id:2,
        title:"Silver Necklace",
        price:"Price: $150",
        category:"Category: Necklace",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 183404.png",
        btn:"Add to cart"
    },
    {
        id:3,
        title:"Black Watch",
        price:"Price: $350",
        category:"Category: Watches",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 184954.png",
        btn:"Add to cart"
    },
    {
        id:4,
        title:"Silver Set Rings",
        price:"Price: $580",
        category:"Category: Rings",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 185004.png",
        btn:"Add to cart"
    },
    {
        id:5,
        title:"Silver Necklace",
        price:"Price: $150",
        category:"Category: Necklace",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 185014.png",
        btn:"Add to cart"
    },
    {
        id:6,
        title:"Black bracelet",
        price:"Price: $100",
        category:"Category: Bracelet",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 185928.png",
        btn:"Add to cart"
    },
    {
        id:7,
        title:"Set Necklace",
        price:"Price: $500",
        category:"Category: Necklace",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 185922.png",
        btn:"Add to cart"
    },
    {
        id:8,
        title:"Golden Earrings",
        price:"Price: $200",
        category:"Category: Earrings",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 190239.png",
        btn:"Add to cart"
    },
    {
        id:9,
        title:"Golden set bracelet",
        price:"Price: $300",
        category:"Category: Bracelet",
        icon:`<i class="fa-solid fa-heart"></i>`,
        image:"images/Annotation 2026-01-27 190245.png",
        btn:"Add to cart"
    },
]
function drawItem(item){
    let y = products.map((item) => {
        return`
<div class="card" style="width:400px">
  <img class="card-img-top" src="${item.image}" width="180px" height="280px">
  <div class="card-body">
    <h4 class="card-title">${item.title}</h4>
    <p class="card-text">${item.price}</p>
    <p class="card-text">${item.category}</p>
    <i class="fa-solid fa-heart"></i> <a href="#" class="btn btn-primary" onclick="addToCart(${item.id})" >Add to cart</a>
  </div>
</div>
        `
    })
    allProducts.innerHTML = y;
}
drawItem()

let cartProductDiv = document.querySelector(".cartsProducts div")
let iconNumber = document.querySelector(".icon-number")
let addedItem = []

if (localStorage.getItem("fName")) {
    function addToCart(id){
    let chooseItem = products.find((item) => item.id === id)
    cartProductDiv.innerHTML += `<p>${chooseItem.title}</p>`

    addedItem = [...addedItem , chooseItem]
    localStorage.setItem("productsInCart" , JSON.stringify(addedItem))
    

    let cartProductDivLength = document.querySelectorAll(".cartsProducts div p")
    iconNumber.classList.remove("d-none")
    iconNumber.innerHTML = cartProductDivLength.length
}
} 
// else {
//     window.location="login.html"
// }
let logOutBtn = document.querySelector(".logout")
logOutBtn.addEventListener("click" , function (){
    localStorage.clear()
    setTimeout(() => {
        window.location = "login.html"
    } , 1500)
})


let shoppingCartIcon = document.querySelector("#shoppingIcon")
let carts_products = document.querySelector(".cartsProducts")
shoppingCartIcon.addEventListener("click" , openCart)
function openCart() {
    if (cartProductDiv.innerHTML!="") {
        if (carts_products.style.display=="block") {
            carts_products.style.display="none"
        } else {
            carts_products.style.display="block"
        }
    }
}