 /**
* Oblicza cenę produktu po uwzględnieniu rabatu.
* @param {number} price - Cena produktu
* @param {number} discount - Rabat w procentach (0-100)
* @returns {number} Cena po rabacie
*/
function calculateDiscount(price, discount) {
    if (typeof price !== "number" || !Number.isFinite(price)) {
    throw new Error("Cena musi być liczbą.");
    }
    if(discount == "STUDENT20"){
        discount = 20;
    }
    else if (typeof discount !== "number" || !Number.isFinite(discount)) {
    throw new Error("Rabat musi być liczbą.");
    }
    if (price < 0) {
    throw new Error("Cena nie może być ujemna.");
    }
    if (discount < 0 || discount > 100) {
    throw new Error("Rabat musi być z zakresu 0-100.");
    }
    const result = price * (1 - discount / 100);
    return Math.round(result * 100) / 100;
}

function calculateVAT(price) {
    if (typeof price !== "number" || !Number.isFinite(price)) {
    throw new Error("Cena musi być liczbą.");
    }
    if (price < 0) {
    throw new Error("Cena nie może być ujemna.");
    }
    if (price == null) {
    throw new Error("Cena nie może być pusta");
    }
    if (price == undefined) {
    throw new Error("Cena została nie znaleziona");
    }
    if (price == Infinity) {
    throw new Error("Cena nie może być nieskończona");
    }

    const tax = 0.23;
    let newPrice = (price * tax).toFixed(2);
    let nwePriceInt = parseFloat(newPrice)
    return nwePriceInt;
}

function calculateBMI(height, mass){
    if (typeof height !== "number" || !Number.isFinite(height)) {
    throw new Error("Wysokość musi być liczbą.");
    }
    if (height < 0) {
    throw new Error("Wysokość nie może być ujemna.");
    }
    if (height == null) {
    throw new Error("Wysokość nie może być pusta");
    }
    if (height == undefined) {
    throw new Error("Wysokość została nie znaleziona");
    }
    if (height == Infinity) {
    throw new Error("Wysokość nie może być nieskończona");
    }
    
    if (typeof mass !== "number" || !Number.isFinite(mass)) {
    throw new Error("Masa musi być liczbą.");
    }
    if (mass <= 0) {
    throw new Error("Masa nie może być ujemna ani zerowa.");
    }
    if (mass == null) {
    throw new Error("Masa nie może być pusta");
    }
    if (mass == undefined) {
    throw new Error("Masa została nie znaleziona");
    }
    if (mass == Infinity) {
    throw new Error("Masa nie może być nieskończona");
    }

    let BMI = mass/(height * height);
    return BMI;
}

module.exports = { calculateDiscount, calculateVAT, calculateBMI};
