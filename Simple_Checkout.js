


function simpleCheckout(){
    
    console.log("----------------Simple Checkout-------------")

let unitPrice = prompt("Plaese Enter The Price")
let quantity = prompt("Plaese Enter The quantity")
let finalPrice = unitPrice * quantity

console.log("You ordered ("+ quantity + ") pieces .. and the unit price is (" + unitPrice + ") LE")

if (finalPrice < 1000){
    finalPrice += 60
    console.log("Shipping Fees (60) LE")
}

let coupon = +prompt("Please Enter discount coupon")
if (coupon > 0){
    let discount = (coupon / 100)*finalPrice
    finalPrice -= discount
    console.log("you saved (" + discount + ") LE.. using (" + coupon +"%) discount copoun")
}

let VAT = (14/100)*finalPrice
finalPrice += VAT
console.log("14% ("+VAT+" LE) VAT added to your bill")

console.log(finalPrice)

console.log("------------------------------------------")
}