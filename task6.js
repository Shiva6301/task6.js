
/*function scope(){
    if(true){
    let employeid = 101
    const password = "Shivasai@123";
}
}
var companyname = "stackly"
scope()*/


// Task 2

/*console.log(accountBalance);

var accountBalance = 5000;
// undefined



console.log(accountBalance);

let accountBalance = 5000;
//ReferenceError: Cannot access 'accountBalance' before initialization


console.log(accountBalance);

const accountBalance = 5000;
//ReferenceError: Cannot access 'accountBalance' before initialization*/

// Task 3

/*function orderFood(foodName) {
    console.log("Order Placed : " + foodName);
}

orderFood("Chicken Biryani");*/

// Task 4
/*let updateStatus = function(status) {
    console.log("Status Updated : " + status);
};

updateStatus("Busy in Meeting");*/

// Task 5

// 5. Weather App - Arrow Function

/*let weather = (city, temperature) => {
    console.log(city + " Temperature is " + temperature + "°C");
};

weather("Chennai", 36);



// 6. Flipkart Offer - IIFE

(function() {
    console.log("Today's Offer");
    console.log("Flat 60% Discount");
})();*/



// TASK 7

/*function makePayment(callback) {
    console.log("Payment Processing...");
    callback();
}

function paymentSuccess() {
    console.log("Payment Successful");
}

makePayment(paymentSuccess);*/




// TASK 8

/*function* playlist() {
    yield "Video 1";
    yield "Video 2";
    yield "Video 3";
    yield "Video 4";
    return "Playlist Completed";
}

let videos = playlist();

console.log(videos.next().value);
console.log(videos.next().value);
console.log(videos.next().value);
console.log(videos.next().value);
console.log(videos.next().value);*/



// TASK 9

/*function calculateTotal() {
    return 485;
}

let totalMarks = calculateTotal();

console.log("Total Marks : " + totalMarks);*/




// TASK 10

/*function cartTotal(price1, price2, price3) {
    return price1 + price2 + price3;
}

let totalAmount = cartTotal(500, 300, 200);

console.log("Total Amount : " + totalAmount);*/



// Task 11 

/*function salary(basic, hra, bonus) {
    console.log("Total Salary : " + (basic + hra + bonus));
}

salary(40000, 10000, 8000);*/



// Task 12

/*function foodBill(food) {
    return function(drinks) {
        return function(dessert) {
            return food + drinks + dessert;
        };
    };
}

console.log(foodBill(200)(100)(80));*//*




//  Task 13

/*function* couponGenerator() {
    yield "WELCOME10";
    yield "SAVE20";
    yield "SUPER30";
    yield "MEGA50";
    return "No More Coupons";
}

let coupons = couponGenerator();

console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);*/



// Task 14

/*function withdraw(callback) {
    console.log("Processing...");
    callback();
}

function transactionSuccess() {
    console.log("Transaction Successful");
}

withdraw(transactionSuccess);*/





// Task 15

/*function employeeProfile() {
    if (true) {
        var company = "Stackly";
        let designation = "MERN Developer";
        const salary = 50000;
    }

    console.log(company);
    console.log(designation);
    console.log(salary);
}

employeeProfile();*/
