
function coffeeShopBill() {
    
    let message = ""
    let targetElement = document.getElementById("displayOutput");
    
    let price = 0;
    console.log("---------------Coffee_shop_bill----------------------");
    message += ("---------------Coffee_shop_bill---------------------- \n \n");
    let cup_size = prompt(
        "Please Choose The Cup Size : sm, md, lg (Small-45, Medium-55, Large-65)",
    );
    if (cup_size == "sm") {
        price = 45;
        console.log("Coffee - Small Size (" + price + ") LE");
        message +=("Coffee - Small Size (" + price + ") LE \n");
    }
    if (cup_size == "md") {
        price = 55;
        console.log("Coffee - Medium Size (" + price + ") LE");
        message +=("Coffee - Medium Size (" + price + ") LE \n");
        
    }
    if (cup_size == "lg") {
        price = 65;
        console.log("Coffee - Large Size (" + price + ") LE");
        message +=("Coffee - Large Size (" + price + ") LE \n");
    }

    let extra_milk = confirm("Do You want Extra Milk?");
    if (extra_milk == true) {
        price = price + 5;
        console.log("Extra Milk (5) LE");
        message +=("Extra Milk (5) LE \n");
    }
    let extra_syrup = confirm("Do You want Extra Syrup?");
    if (extra_syrup == true) {
        price = price + 7;
        console.log("Extra Syrup (7) LE");
        message +=("Extra Syrup (7) LE \n");
    }
    let extra_shot = confirm("Do You want Extra Shot?");
    if (extra_syrup == true) {
        price = price + 10;
        console.log("Extra Shot (10) LE");
        message +=("Extra Shot (10) LE \n");
    }

    let student = confirm("Are You Student?");
    if (student == true) {
        student_discount = (20 / 100) * price;
        price = price - student_discount;
        console.log("student_discount ( - " + student_discount + ") LE");
        message +=("student_discount ( - " + student_discount + ") LE \n");
    }

    let VAT = (14 / 100) * price;
    price = price + VAT;
    console.log("VAT(14%) _ ( " + VAT + ") LE");
    message +=("VAT(14%) _ ( " + VAT + ") LE \n");

    console.log("Total Price (" + price + ") LE");
    message +=("Total Price (" + price + ") LE \n \n");
    console.log("----------------------------------------------------");
    message +=("----------------------------------------------------");

    targetElement.textContent = message;
}
// ---------------------------
function gymMembershipCalculator() {
    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------GYM Membership Calculator--------- ");
    message +=("-----------GYM Membership Calculator--------- \n \n");

    let months = prompt("ENTER NUMBER OF MONTHS:");
    let membershipCost = months * 350;

    if (months < 6) {
        console.log("You Subscribed to " + months + " Months");
        message +=("You Subscribed to " + months + " Months \n");
    }
    if (months >= 6 && months < 12) {
        console.log("You Subscribed to " + months + " Months");
        message +=("You Subscribed to " + months + " Months \n");
        membershipCost = membershipCost - (10 / 100) * membershipCost;
    }
    if (months >= 12) {
        console.log("You Subscribed to " + months + " Months");
        message +=("You Subscribed to " + months + " Months \n");
        membershipCost = membershipCost - (15 / 100) * membershipCost;
    }

    let PT = confirm("Do You Want A Personal Training?");
    if (PT == true) {
        console.log("You added personal training for 200 LE");
        message +=("You added personal training for 200 LE \n");
        membershipCost = membershipCost + 200;
    }

    let VAT = (14 / 100) * membershipCost;
    membershipCost = membershipCost + VAT;
    console.log("14% VAT ( " + VAT + " ) Added to your subscription");
    message +=("14% VAT ( " + VAT + " ) Added to your subscription \n");

    console.log("Your Memebership Costs ( " + membershipCost + ")");
    message +=("Your Memebership Costs ( " + membershipCost + ") \n \n");
    console.log("------------------------------------------");
    message +=("----------------------------------------------------");

    targetElement.textContent = message;
}
// ------------------------
function simpleCheckout(){
    let message = ""
    let targetElement = document.getElementById("displayOutput");
    
    console.log("----------------Simple Checkout-------------")
    message +=("----------------Simple Checkout------------- \n \n")

    let unitPrice = prompt("Plaese Enter The Price")
    let quantity = prompt("Plaese Enter The quantity")
    let finalPrice = unitPrice * quantity

    console.log("You ordered ("+ quantity + ") pieces .. and the unit price is (" + unitPrice + ") LE")
    message +=("You ordered ("+ quantity + ") pieces .. and the unit price is (" + unitPrice + ") LE \n ")

    if (finalPrice < 1000){
        finalPrice += 60
        console.log("Shipping Fees (60) LE")
        message +=("Shipping Fees (60) LE \n")
    }

    let coupon = +prompt("Please Enter discount coupon")
    if (coupon > 0){
        let discount = (coupon / 100)*finalPrice
        finalPrice -= discount
        console.log("you saved (" + discount + ") LE.. using (" + coupon +"%) discount copoun")
        message +=("you saved (" + discount + ") LE.. using (" + coupon +"%) discount copoun \n")
    }

    let VAT = (14/100)*finalPrice
    finalPrice += VAT
    console.log("14% ("+VAT+" LE) VAT added to your bill")
    message +=("14% ("+VAT+" LE) VAT added to your bill \n")

    console.log("Your Checkout Bill Is " + finalPrice + " LE")
    message +=("Your Checkout Bill Is " + finalPrice + " LE \n \n")

    console.log("------------------------------------------")
    message +=("------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function taxiFareEstimator(){
    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("----------------TAXI Fare Estimator-------------")
    message +=("----------------TAXI Fare Estimator-------------\n \n")
    let base = 20
    let fare = base

    let distance = prompt("How Long The Distance (KM)?")
    fare = fare + (distance * 6.5)

    let isNight = confirm("Is It A Night Trip?")
    if (isNight == true){
        fare = fare +  (10/100) * fare
        console.log("10% add to your fare for night trip")
        message +=("10% add to your fare for night trip \n")
    }

    let promoCode = prompt("Please Enter Promo Code")
    if(promoCode == "night"){
        fare = fare -  (10/100) * fare
        console.log("you saved 10% using 'NIGHT' promo code")
        message +=("you saved 10% using 'NIGHT' promo code \n")
    }
    else{
        console.log("the promo code is not valid")
        message +=("the promo code is not valid \n")
    }

    let VAT = (14/100)*fare
    fare = fare + VAT
    console.log("14% VAT added to your fare")
    message +=("14% VAT added to your fare \n")


    console.log("total fare is _ (" + fare + " LE)")
    message +=("total fare is _ (" + fare + " LE) \n \n")

    console.log("------------------------------------------")
    message +=("------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function restaurantSplitBill(){

    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Restaurant Split Bill---------------")
    message +=("-----------Restaurant Split Bill---------------\n \n")

    totalBill = +prompt("Please Enter The Total Bill")
    numerOfPeople = +prompt("Please Enter The Number Of People")
    console.log("your total bill Is (" + totalBill +" LE ) ")
    message += ("your total bill Is (" + totalBill +" LE )  \n")

    let serviceCharge = (12/100)*totalBill
    console.log("12% (" + serviceCharge +" LE) service charge added to your bill")
    message +=("12% (" + serviceCharge +" LE) service charge added to your bill \n")

    let VAT = (14/100)*totalBill
    console.log("14% (" + VAT +" LE) VAT added to your bill")
    message +=("14% (" + VAT +" LE) VAT added to your bill \n")

    let totalBillCost = totalBill + serviceCharge + VAT
    let splitBill = totalBillCost / numerOfPeople 
    
    console.log("your Split bill Is (" + splitBill +" LE ) each")
    message +=("your Split bill Is (" + splitBill +" LE ) each \n \n")
    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function cinemaTicket(){
    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Cinema Ticket---------------")
    message +=("-----------Cinema Ticket---------------\n \n")

    let ticketPrice = 100
    let isStudent = confirm("Are You Student?")
    
    if(isStudent == true){
        let discount = (15/100)*ticketPrice
        console.log("You Got 15% ("+ discount +" LE) Student discount ")
        message +=("You Got 15% ("+ discount +" LE) Student discount \n")
        ticketPrice -= discount
    }

    let glasses = confirm("Do you want a 3D Glasses?")

    if(glasses == true){
        let glassesPrice = 20
        console.log("("+ glassesPrice +" LE) added to your ticket for 3D Glasses")
        message +=("("+ glassesPrice +" LE) added to your ticket for 3D Glasses \n")
        ticketPrice += glassesPrice
    }

    console.log("Your Ticket Price is ("+ ticketPrice +") LE")
    message += ("Your Ticket Price is ("+ ticketPrice +") LE \n \n")

    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function electricityBill(){
    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Electricity Bill---------------")
    message +=("-----------Electricity Bill---------------\n \n")


    let totalElectricityBill = 0
    let KWH = +prompt("Enter how many KWH you consumed")

    if (KWH <= 100){
        totalElectricityBill += (KWH * 0.75)
        console.log("You consumed ("+ KWH +")KWH (0.75/KWH)")
        message +=("You consumed ("+ KWH +")KWH (0.75/KWH)\n")
    }else{
        totalElectricityBill += (KWH * 1.20)
        console.log("You consumed ("+ KWH +")KWH (1.20/KWH)")
        message +=("You consumed ("+ KWH +")KWH (1.20/KWH) \n")
    }
    
    let optionalService = confirm("Do you want to add optional service for 5 LE?")
    if (optionalService == true){
        totalElectricityBill += 5
        console.log("5 LE added to your bill for optional service")
        message +=("5 LE added to your bill for optional service \n")
    }

    console.log("You Total Electricity Bill is ("+totalElectricityBill+") LE")
    message +=("You Total Electricity Bill is ("+totalElectricityBill+") LE \n \n")

    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function examGrader() {
    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Exam Grader---------------")
    message +=("-----------Exam Grader---------------\n \n")

    let score = +prompt("Enter Your Score (from 0 to 100)");
    let grade = "";
    let status = "";

    if (score >= 0 && score <= 100) {

        let attendanceBonus = confirm("Do you have Good attendance rate?");
        if (attendanceBonus == true) {
            score += 3;
            console.log("3 points added to your score for good attendance");
            message +=("3 points added to your score for good attendance \n");
        }

        if (score >= 50) {
            status = "Pass";
            console.log("Your Score Is ("+ score +")");
            message +=("Your Score Is ("+ score +")\n");
            console.log("Your Status : pass");
            message +=("Your Status : pass \n");
        } else {
            status = "Failed";
            console.log("Your Score Is ("+ score +")");
            message +=("Your Score Is ("+ score +") \n");
            console.log("Your Status : Failed");
            message +=("Your Status : Failed \n");
        }

        if (score < 50) {
            grade = "F";
            console.log("Your Grade Is ("+ grade +")");
            message +=("Your Grade Is ("+ grade +") \n");
        } else if (score >= 50 && score < 62.5) {
            grade = "D";
            console.log("Your Grade Is ("+ grade +")");
            message +=("Your Grade Is ("+ grade +")\n");
        } else if (score >= 62.5 && score < 75) {
            grade = "C";
            console.log("Your Grade Is ("+ grade +")");
            message +=("Your Grade Is ("+ grade +" \n");
        } else if (score >= 75 && score < 87.5) {
            grade = "B";
            console.log("Your Grade Is ("+ grade +")");
            message +=("Your Grade Is ("+ grade +")\n");
        } else if (score >= 87.5 && score < 100) {
            grade = "A";
            console.log("Your Grade Is ("+ grade +")");
            message +=("Your Grade Is ("+ grade +")\n");
        }
    }else{
        console.log("Please Enter Valid number (from 0 to 100)")
        message +=("Please Enter Valid number (from 0 to 100)\n \n")
    }

    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function mobileRecharge(){
    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Mobile Recharge---------------")
    message +=("-----------Mobile Recharge---------------\n \n")

    let amount = +prompt("Please Enter Amount to charge")
    console.log("Your charge amount is ("+ amount +" LE)")
    message +=("Your charge amount is ("+ amount +" LE) \n")

    let serviceFee = (2/100)*amount
    amount += serviceFee
    console.log(serviceFee +" LE (2%) service fee Added to your bill")
    message +=(serviceFee +" LE (2%) service fee Added to your bill \n")

    let VAT = (14/100)*amount
    console.log(VAT +" LE (14%) VAT Added to your bill")
    message +=(VAT +" LE (14%) VAT Added to your bill \n")

    let totalCost = amount + VAT
    console.log("Your Toatal bill Cost is ("+ totalCost +" LE)")
    message +=("Your Toatal bill Cost is ("+ totalCost +" LE) \n \n")

    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;

}
// ------------------------
function fuelCost(){

    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Fuel Cost---------------")
    message +=("-----------Fuel Cost---------------\n \n")

    let fuelToatlCost = 0

    let LtrAmount = +prompt("Plaese Enter How many liters")
    console.log("you enter (" +LtrAmount+ ") Liters, and the Liter costs (12 LE)")
    message +=("you enter (" +LtrAmount+ ") Liters, and the Liter costs (12 LE) \n")
    fuelToatlCost += (LtrAmount * 12)
    
    let isCash = confirm("will you pay in Cash ?")
    if(isCash == true){
        let discount = (5/100)*fuelToatlCost
        fuelToatlCost -= discount
        console.log("You Saved " + discount + " LE (5%) for paying in cash")
       message +=("You Saved " + discount + " LE (5%) for paying in cash \n")
    }

    let VAT = (14/100)*fuelToatlCost
    console.log(VAT + " LE (14%) added to your bill")
    message +=(VAT + " LE (14%) added to your bill \n")

    fuelToatlCost += VAT
    console.log("Your Fuel Total Cost Is (" + fuelToatlCost + " LE)")
    message +=("Your Fuel Total Cost Is (" + fuelToatlCost + " LE) \n \n")

    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function currencyExchange(){
    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Currency Exchange---------------")
    message +=("-----------Currency Exchange---------------\n \n")

    let currencyAmount = +prompt("Enter USD amount")
    console.log("You Entered (" + currencyAmount + " USD), and the Exchange rate is (1 USD = 48 EGP)")
    message +=("You Entered (" + currencyAmount + " USD), and the Exchange rate is (1 USD = 48 EGP) \n")

    let amountInLE = currencyAmount * 48

    let commission = (3/100)*amountInLE
    console.log(commission + " LE (3%) substracted from you amount for commission")
    message +=(commission + " LE (3%) substracted from you amount for commission \n")
    amountInLE -= commission
    

    console.log("Your Toatal Amount In EGP Is (" + amountInLE + " LE)")
    message +=("Your Toatal Amount In EGP Is (" + amountInLE + " LE) \n \n")

    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;
}
// ------------------------
function parkingFee(){

    let message = ""
    let targetElement = document.getElementById("displayOutput");

    console.log("-----------Parking Fee---------------")
    message +=("-----------Parking Fee---------------\n \n")

    let totalParkingFee = 0
    let period = +prompt("How long you parked?")

    if(period > 0 && period <= 2){
        totalParkingFee = 10 * period
        console.log("You parked for (" + period + ") Hours")
        message +=("You parked for (" + period + ") Hours \n")
    }else{
        totalParkingFee = 10 + (5 * period)
        console.log("You parked for (" + period + ") Hours")
        message +=("You parked for (" + period + ") Hours \n")
    }

    let VAT = (14/100)* totalParkingFee
    totalParkingFee += VAT
    console.log(VAT + " LE (14%) VAT added to your bill")
    message +=(VAT + " LE (14%) VAT added to your bill \n")

    console.log("your total parking fees is (" + totalParkingFee + ") LE")
    message +=("your total parking fees is (" + totalParkingFee + ") LE \n \n")

    console.log("-----------------------------------------------")
    message +=("-----------------------------------------------")

    targetElement.textContent = message;

}
