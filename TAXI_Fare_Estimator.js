


function taxiFareEstimator(){
    console.log("----------------TAXI Fare Estimator-------------")
let base = 20
let fare = base

let distance = prompt("How Long The Distance (KM)?")
fare = fare + (distance * 6.5)

let isNight = confirm("Is It A Night Trip?")
if (isNight == true){
    fare = fare +  (10/100) * fare
    console.log("10% add to your fare for night trip")
}

let promoCode = prompt("Please Enter Promo Code")
if(promoCode == "night"){
    fare = fare -  (10/100) * fare
    console.log("you saved 10% using 'NIGHT' promo code")
}
else{
    console.log("the promo code is not valid")
}

let VAT = (14/100)*fare
fare = fare + VAT
console.log("14% VAT added to your fare")


console.log("total fare is _ (" + fare + " LE)")

console.log("------------------------------------------")
}