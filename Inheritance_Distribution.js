function inheritanceDistribution() {
  console.log("------------Inheritance Distribution----------");

  let inhValue = prompt("Enter The Value Of Inheritance");
  let isWifeAlive = confirm("Is Wife Alive");
  let male = +prompt("Enter Number Of Male");
  let female = +prompt("Enter Number Of Female");

  console.log("Total Estate value is (" + inhValue + " LE)");

  if (isWifeAlive == true) {
    let wifeShare = inhValue / 8;
    inhValue = inhValue - wifeShare;
    console.log("The Wife's share is (" + wifeShare + ") LE");
  } else {
    console.log("The Wife is passed away .. RIP");
  }

  let maleShre = 0;
  let femalshre = 0;

  if (male > 0) {
    if (female > 0) {
      female = female / 2;
      maleShre = inhValue / (male + female);
      femalshre = maleShre / 2;
    } else {
      maleShre = inhValue / male;
    }
  } else {
    femalshre = inhValue / female;
  }

  console.log(
    "Number Of Male (" +
      male +
      "). & The Male's share is (" +
      maleShre +
      ") LE",
  );
  console.log(
    "Number Of female (" +
      female * 2 +
      "). & The Female's share is (" +
      femalshre +
      ") LE",
  );

  console.log("------------------------------------------");
}
