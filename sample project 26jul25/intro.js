var msg = "hello welcome";
console.log(msg);
var age = 22;
console.log(age);
//expliciting annotation
var greetings = "welcome to typescript session";
greetings = "modified my string";
var msgOne = "course starts on 26-jul";
// msgOne= 'postponed to 27th'
var employeeName = 'john smith';
var deptname = 'finance';
var esult = true;
function display(ename, dept) {
    var describeEmp = "".concat(ename, " works in the ").concat(dept, " department");
    console.log(describeEmp);
}
display(employeeName, deptname);
var empNames = ['John', 'peter', 'nanacy'];
console.log(empNames);
empNames.push("bruce");
console.log("After adding" + empNames);
console.log(empNames[3]);
var result;
result = 'pass';
result = true;
var days;
(function (days) {
    days["day1"] = "sunday";
    days["day2"] = "monday";
    days["day3"] = "tuesday";
})(days || (days = {}));
console.log(days.day1, days.day2);
function display(ename, dept) {
    var describeEmp = "".concat(ename, " works in the ").concat(dept, "department");
    console.log(describeEmp);
}
