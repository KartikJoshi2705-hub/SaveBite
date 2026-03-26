/* LOAD FROM STORAGE */
let products = JSON.parse(localStorage.getItem("products")) || [];

/* ROLE */
function showRole(role){

document.getElementById("roleSelection").style.display = "none";

document.getElementById("ownerSection").style.display = "none";
document.getElementById("customerSection").style.display = "none";
document.getElementById("ngoSection").style.display = "none";

if(role === "owner"){
document.getElementById("ownerSection").style.display = "block";
}
else if(role === "customer"){
document.getElementById("customerSection").style.display = "block";
displayCustomer();
}
else{
document.getElementById("ngoSection").style.display = "block";
displayNGO();
}

}

/* BACK */
function goBack(){

document.getElementById("ownerSection").style.display = "none";
document.getElementById("customerSection").style.display = "none";
document.getElementById("ngoSection").style.display = "none";

document.getElementById("roleSelection").style.display = "block";

}

/* SAVE DATA */
function saveData(){
localStorage.setItem("products", JSON.stringify(products));
}

/* ADD PRODUCT */
function addProduct(){

let name = document.getElementById("name").value;
let price = parseFloat(document.getElementById("price").value);
let expiry = parseInt(document.getElementById("expiry").value);

if(!name || isNaN(price) || isNaN(expiry)){
alert("Fill all fields properly");
return;
}

let discount = getDiscount(expiry);
let newPrice = price - (price * discount / 100);

products.push({name, price, expiry, discount, newPrice});

saveData();
updateUI();

}

/* DISCOUNT */
function getDiscount(expiry){
if(expiry <= 1) return 50;
else if(expiry <= 3) return 30;
else if(expiry <= 5) return 20;
else return 10;
}

/* UPDATE UI */
function updateUI(){
displayProducts();
displayCustomer();
displayNGO();
showImpact();
}

/* DASHBOARD */
function displayProducts(){

let table = document.getElementById("tableData");
table.innerHTML = "";

products.forEach(p => {

table.innerHTML += `
<tr>
<td>${p.name}</td>
<td>₹${p.price}</td>
<td>${p.expiry}</td>
<td>${p.discount}%</td>
<td>₹${p.newPrice}</td>
</tr>
`;

});

}

/* CUSTOMER */
function displayCustomer(){

let view = document.getElementById("customerView");
view.innerHTML = "";

products.forEach(p => {

if(p.discount >= 20){

let color = "green";
let message = "";

if(p.expiry <= 1){
color = "red";
message = "⚠️ Hurry! Last Day!";
}
else if(p.expiry <= 3){
color = "orange";
message = "🔥 Selling Fast!";
}

view.innerHTML += `
<div class="productCard">
<h3>${p.name}</h3>
<p class="discount">${p.discount}% OFF</p>
<p>₹${p.price} → ₹${p.newPrice}</p>
<p style="color:${color}">Expires in ${p.expiry} days</p>
<p style="color:red">${message}</p>

<p style="color:green">Available Now</p>

<button onclick="buy('${p.name}')">Buy Now</button>
</div>
`;

}

});

if(view.innerHTML === ""){
view.innerHTML = "<p>No discounted items available</p>";
}

}

/* NGO */
function displayNGO(){

let ngo = document.getElementById("ngoView");
ngo.innerHTML = "";

products.forEach(p => {

if(p.expiry <= 1){

ngo.innerHTML += `
<div class="productCard">
<h3>${p.name}</h3>
<p style="color:red;">Expires Today</p>
<button onclick="claim('${p.name}')">
Donate to NGO
</button>
</div>
`;

}

});

if(ngo.innerHTML === ""){
ngo.innerHTML = "<p>No items for donation yet</p>";
}

}

/* ACTIONS */
function buy(name){
alert(name + " purchased successfully!");
}

function claim(name){
alert(name + " sent to nearby NGO!");
}

/* IMPACT */
function showImpact(){
document.getElementById("impact").innerHTML =
products.length + " items saved from waste 🌱";
}

/* NOTIFICATION */
function notifyUser(){

alert("🔥 Discount Alert!");

if(Notification.permission === "granted"){
new Notification("🔥 Discount Alert!", {
body: "Check SaveBite for latest deals"
});
}
else{
Notification.requestPermission();
}

}

/* AUTO EXPIRY */
setInterval(() => {

products.forEach(p => {

if(p.expiry > 0){
p.expiry -= 1;
p.discount = getDiscount(p.expiry);
p.newPrice = p.price - (p.price * p.discount / 100);
}

});

saveData();
updateUI();

}, 30000);

/* INITIAL LOAD */
updateUI();