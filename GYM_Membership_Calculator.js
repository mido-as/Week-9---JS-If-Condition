

function gymMembershipCalculator() {
  console.log("-----------GYM Membership Calculator---------");

  let months = prompt("ENTER NUMBER OF MONTHS:");
  let membershipCost = months * 350;

  if (months < 6) {
    console.log("You Subscribed to " + months + " Months");
  }
  if (months >= 6 && months < 12) {
    console.log("You Subscribed to " + months + " Months");
    membershipCost = membershipCost - (10 / 100) * membershipCost;
  }
  if (months >= 12) {
    console.log("You Subscribed to " + months + " Months");
    membershipCost = membershipCost - (15 / 100) * membershipCost;
  }

  let PT = confirm("Do You Want A Personal Training?");
  if (PT == true) {
    console.log("You added personal training for 200 LE");
    membershipCost = membershipCost + 200;
  }

  let VAT = (14 / 100) * membershipCost;
  membershipCost = membershipCost + VAT;
  console.log("14% VAT ( " + VAT + " ) Added to your subscription");

  console.log("Your Memebership Costs ( " + membershipCost + ")");
  console.log("------------------------------------------");
}
