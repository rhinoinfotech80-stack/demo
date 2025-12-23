let slides=document.querySelectorAll(".slide");
let i=0;
setInterval(()=>{
slides[i].classList.remove("active");
i=(i+1)%slides.length;
slides[i].classList.add("active");
},4000);

let cart=[];
function addToCart(name,price){
cart.push({name,price});
localStorage.setItem("cart",JSON.stringify(cart));
alert("Added to cart");
}

function loadCart(){
cart=JSON.parse(localStorage.getItem("cart"))||[];
document.getElementById("cart").innerHTML=
cart.map(i=>i.name+" ₹"+i.price).join("<br>");
}
