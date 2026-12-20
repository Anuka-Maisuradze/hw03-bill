// bills.js - split the bill between friends
const billText = "108";
const friends = 7;
const wallet = 20;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;

// Check whether the number of friends is even.
const friendsCountIsEven = friends % 2 === 0;

// Check whether the wallet can cover the bill.
const canPay = wallet >= bill && bill > 0;

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend's share:", share);
console.log("Leftover:", leftover);
console.log("Is the number of friends even?", friendsCountIsEven);
console.log("Can the wallet cover the bill?", canPay);

// Number("ten") returns NaN because "ten" is not a valid number.
console.log('Number("ten"):', Number("ten"));