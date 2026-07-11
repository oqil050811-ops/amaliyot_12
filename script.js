let ism = prompt("Ismingiz:");
let familiya = prompt("Familiyangiz:");
let yosh = prompt("Yoshingiz:");
let id = prompt("ID raqamingiz:");
let yil = prompt("Tug'ilgan yilingiz:");

let davlat = prompt(`
1 - O'zbekiston
2 - Misrrr
3 - Dubay
4 - portugal

Qaysi davlatga bormoqchisiz?
`);

let rasm = "";

if (davlat == 1) {
    rasm = "toshkent.jpg";
} else if (davlat == 2) {
    rasm = "misr.jpg";
} else if (davlat == 3) {
    rasm = "dubay.jpg";
} else if (davlat == 4) {
    rasm = "portugal.webp";
}

document.getElementById("ism").textContent = ism;
document.getElementById("familiya").textContent = familiya;
document.getElementById("yosh").textContent = yosh;
document.getElementById("id").textContent = id;
document.getElementById("yil").textContent = yil;
document.getElementById("rasm").src = rasm;