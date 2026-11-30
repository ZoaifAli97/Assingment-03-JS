// Q:01
// var amount = +prompt("Enter your shopping amount:");
// var discount = 0;

// if (amount >= 10000) {
//     discount = amount * 0.20;
// }
// else if (amount >= 5000) {
//     discount = amount * 0.10;
// }
// else {
//     discount = 0;
// }

// var finalAmount = amount - discount;

// alert("Original Amount: Rs. " + amount +
//     "\nDiscount: Rs. " + discount +
//     "\nFinal Amount: Rs. " + finalAmount);

// Q:02
// var units = +prompt("Enter electricity units:");
// var bill = 0;

// if (units <= 100) {
//     bill = units * 10;
// }
// else if (units <= 200) {
//     bill = (100 * 10) + ((units - 100) * 15);
// }
// else {
//     bill = (100 * 10) + (100 * 15) + ((units - 200) * 20);
// }

// alert("Total Electricity Bill: Rs. " + bill);

// Q:03
// var english = +prompt("Enter English marks:");
// var math = +prompt("Enter Mathematics marks:");
// var computer = +prompt("Enter Computer Science marks:");

// var total = english + math + computer;
// var percentage = (total / 300) * 100;
// var grade;

// if (english < 40 || math < 40 || computer < 40) {
//     grade = "Fail";
// }
// else if (percentage >= 90) {
//     grade = "A+";
// }
// else if (percentage >= 80) {
//     grade = "A";
// }
// else if (percentage >= 70) {
//     grade = "B";
// }
// else if (percentage >= 60) {
//     grade = "C";
// }
// else if (percentage >= 50) {
//     grade = "D";
// }
// else {
//     grade = "Fail";
// }

// alert("Total Marks: " + total +
//     "\nPercentage: " + percentage + "%" +
//     "\nGrade: " + grade);

// Q:04
// var balance = 50000;
// var amount = +prompt("Enter withdrawal amount:");

// if (amount > balance) {
//     alert("Insufficient Balance");
// }
// else if (amount <= 0) {
//     alert("Invalid Amount");
// }
// else {
//     if (amount % 500 === 0) {
//         balance = balance - amount;

//         alert("Withdrawal Successful" +
//             "\nRemaining Balance: Rs. " + balance);
//     }
//     else {
//         alert("Please enter an amount in multiples of 500");
//     }
// }

 Q:05
 var bill = +prompt("Enter your restaurant bill:");
var membership = prompt("Do you have a membership card? (yes/no)");
var discount = 0;

if (bill >= 2000) {
    if (bill > 5000) {
        discount = bill * 0.15;
    }

    if (membership === "yes") {
        discount = discount + (bill * 0.05);
    }
}
else {
    discount = 0;
}

var finalBill = bill - discount;

alert("Original Bill: Rs. " + bill +
    "\nDiscount: Rs. " + discount +
    "\nFinal Bill: Rs. " + finalBill);

  
 Q:06
 var age = +prompt("Enter your age:");
var day = prompt("Enter the day of the week:");
var price;

if (age < 5) {
    price = 0;
}
else if (age < 12) {
    price = 300;
}
else if (age < 60) {
    price = 600;
}
else {
    price = 400;
}

if (day.toLowerCase() === "wednesday" && age >= 5) {
    price = price - (price * 0.20);
}

alert("Final Ticket Price: Rs. " + price);


 Q:07
 var data = +prompt("How much data do you need in GB?");

if (data <= 5 && data > 0) {
    alert("Package: Basic" +
        "\nData: 5 GB" +
        "\nPrice: Rs. 300");
}
else if (data <= 15 && data > 5) {
    alert("Package: Standard" +
        "\nData: 15 GB" +
        "\nPrice: Rs. 600");
}
else if (data <= 30 && data > 15) {
    alert("Package: Premium" +
        "\nData: 30 GB" +
        "\nPrice: Rs. 1000");
}
else {
    alert("No available package");
}


 Q:08
 var salary = +prompt("Enter your salary:");
var experience = +prompt("Enter your years of experience:");
var bonus = 0;

if (salary < 30000) {
    bonus = 0;
}
else if (experience >= 5) {
    bonus = salary * 0.20;
}
else if (experience >= 3) {
    bonus = salary * 0.10;
}
else {
    bonus = salary * 0.05;
}

var finalSalary = salary + bonus;

alert("Bonus: Rs. " + bonus +
    "\nFinal Salary: Rs. " + finalSalary);

 Q:09
 var order = +prompt("Enter your order amount:");
var city = prompt("Enter your city:");
var delivery = 0;

if (order > 5000) {
    delivery = 0;
}
else if (order >= 2000) {
    delivery = 150;
}
else {
    delivery = 250;
}

if (city.toLowerCase() === "karachi") {
    delivery = delivery - 50;

    if (delivery < 0) {
        delivery = 0;
    }
}

var total = order + delivery;

alert("Order Amount: Rs. " + order +
    "\nDelivery Charges: Rs. " + delivery +
    "\nTotal Payable: Rs. " + total);

 Q:010
 var age = +prompt("Enter your age:");
var salary = +prompt("Enter your monthly salary:");
var experience = +prompt("Enter your job experience in years:");

if (age < 21) {
    alert("Rejected: Minimum age is 21 years.");
}
else if (salary < 50000) {
    alert("Rejected: Minimum salary is Rs. 50,000.");
}
else if (experience < 2) {
    alert("Rejected: Minimum job experience is 2 years.");
}
else {
    if (salary > 100000) {
        alert("Eligible for Rs. 1,000,000 loan.");
    }
    else {
        alert("Eligible for Rs. 500,000 loan.");
    }
}    

 Q:011
 var costPrice = 45000;
var sellingPrice = 52000;

var profit = sellingPrice - costPrice;
var profitPercentage = (profit / costPrice) * 100;

alert("Profit: Rs. " + profit +
    "\nProfit Percentage: " + profitPercentage + "%");

   
 Q:012
 var money = 5000;

var food = money * 0.25;
var transport = money * 0.15;

var totalExpenses = food + transport;
var remaining = money - totalExpenses;

alert("Food: Rs. " + food +
    "\nTransport: Rs. " + transport +
    "\nTotal Expenses: Rs. " + totalExpenses +
    "\nRemaining Money: Rs. " + remaining);

 Q:013
    var distance = 180;
var time = 3;

var speed = distance / time;

alert("Average Speed: " + speed + " km/h");

 Q:014
 var age = +prompt("Enter your current age:");

var futureAge = age + 15;

alert("Your age after 15 years will be: " + futureAge);

 Q:015
var stock = 100;

stock = stock - 5;
stock = stock - 5;
stock = stock - 5;
stock = stock - 5;
stock = stock - 5;
stock = stock - 5;
stock = stock - 5;

alert("Remaining Products: " + stock);

 Q:016
 var num = +prompt("Enter a number:");

if (num > 0) {
    alert("Positive Number");
}
else if (num < 0) {
    alert("Negative Number");
}
else {
    alert("Zero");
}
