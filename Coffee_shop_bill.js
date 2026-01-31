

function coffeeShopBill() {
  let price = 0;
  console.log("---------------Coffee_shop_bill----------------------");
  let cup_size = prompt(
    "Please Choose The Cup Size : Sm, Md, Lg (Small-45, Medium-55, Large-65)",
  );
  if (cup_size == "Sm") {
    price = 45;
    console.log("Coffee - Small Size (" + price + ") LE");
  }
  if (cup_size == "Md") {
    price = 55;
    console.log("Coffee - Medium Size (" + price + ") LE");
  }
  if (cup_size == "Lg") {
    price = 65;
    console.log("Coffee - Large Size (" + price + ") LE");
  }

  let extra_milk = confirm("Do You want Extra Milk?");
  if (extra_milk == true) {
    price = price + 5;
    console.log("Extra Milk (5) LE");
  }
  let extra_syrup = confirm("Do You want Extra Syrup?");
  if (extra_syrup == true) {
    price = price + 7;
    console.log("Extra Syrup (7) LE");
  }
  let extra_shot = confirm("Do You want Extra Shot?");
  if (extra_syrup == true) {
    price = price + 10;
    console.log("Extra Shot (10) LE");
  }

  let student = confirm("Are You Student?");
  if (student == true) {
    student_discount = (20 / 100) * price;
    price = price - student_discount;
    console.log("student_discount ( - " + student_discount + ") LE");
  }

  let VAT = (14 / 100) * price;
  price = price + VAT;
  console.log("VAT(14%) _ ( " + VAT + ") LE");

  console.log("Total Price (" + price + ") LE");
  console.log("----------------------------------------------------");
}
