// MATH METHODS
// Question NO 1
let a = +prompt("Enter Any Number");
document.writeln(a + "<br><br>");
let b = 3.45214;         
document.writeln("number: " + b + "<br>");
c = Math.round(b);
document.writeln("round off value: " + c + "<br>");
d = Math.floor(b);
document.writeln("floor value: " + d + "<br>");
e = Math.ceil(b);
document.writeln("ceil value: " + e + "<br><br>");

// Question NO 2
let f = +prompt("Enter Any Negative Number like -2, -10, -9.5");
document.writeln(f + "<br><br>");
let g = -2.673;         
document.writeln("number: " + g + "<br>");
h = Math.round(g);
document.writeln("round off value: " + h + "<br>");
i = Math.floor(g);
document.writeln("floor value: " + i + "<br>");
j = Math.ceil(g);
document.writeln("ceil value: " + j + "<br><br>");

// Question NO 3
let k = -4;
let l = Math.abs(k);
document.writeln("The absolute value of " + k + " is " + l + "<br><br>");

// Question NO 4
let m = Number();
let n = Math.random(m);
let o = Math.floor(n * 4) + 1;
let p = Number();
let q = Math.random(p);
let r = Math.floor(q * 6) + 1;
document.writeln("random dice value: " + o + "<br>");
document.writeln("random dice value: " + r + "<br><br>");

// Question NO 5
let s = Number();
let t = Math.random(s);
let u = Math.floor(t * 6) + 1;
let v = Number();
let w = Math.random(v);
let x = Math.floor(w * 4) + 1;
document.writeln("random dice value: " + u + "<br>");
document.writeln("random dice value: " + x + "<br><br>");

// Question NO 6
let num1 = Number();
let num2 = Math.random(num1);
let num3 = Math.floor(num2 * 100) + 1;
document.writeln("random number between 1 and 100: " + num3 + "<br><br>");

// Question NO 7
let weight = +prompt("Enter your weight in number only");
document.writeln("The weight of user is " + weight + " kilograms<br><br>");

// Question NO 8
let y = 3;
let z = +prompt("Enter a number between 1 to 10");
if (z === y) {
    alert("Congratulations, you entered the correct number");
}else{
    alert("Try Again")
    +prompt("Enter a number between 1 to 10 again");
};

// DATE METHODS
// Question NO 1
let all = new Date();
document.writeln(all + "<br><br>");

// Question NO 2
let mon = ["January","Febuary","March","April","May","June","July","August","September","October","November","December"];
let check = all.getMonth();
let allow = mon[check];
document.writeln("Current month: " + allow + "<br><br>");

// Question NO 3
let day = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
let contain = all.getDay();
let answer = day[contain];
document.writeln("Today is " + answer + "<br><br>");

// Question NO 4
let task = all.getDay();
if (task === 0 || task === 6) {
    document.writeln("It's Fun day<br><br>");
};

// Question NO 5
let given = all.getDate();
if (given < 16) {
    document.writeln("First fifteen days of the month<br><br>");
}else{
    document.writeln("Last days of the month<br><br>");
};

// Question NO 7
let change = all.getHours();
if (change < 12) {
    document.writeln("It's AM<br><br>");
}else{
    document.writeln("It's PM<br><br>");
};

// Question NO 8
let laterDate = new Date(2020, 11, 31);
document.writeln("Later date: " + laterDate + "<br><br>");

// Question NO 12
let time = new Date();
time.setFullYear(time.getFullYear() - 100);
alert("100 years back, it was " + time);

// Question NO 13
let ask = +prompt("Enter Your Age");
document.writeln("Your age is " + ask + "<br>");
let auto = all.getFullYear();
let okay = auto - ask;
document.writeln("Your birth year is " + okay + "<br><br>");