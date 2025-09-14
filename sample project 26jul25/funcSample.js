function display(ename) {
    console.log('Welcome...');
}
function calculateSalary(bs, allow, deduction) {
    if (allow === void 0) { allow = 0.01; }
    var calSalary = bs + (bs * allow);
    if (deduction != undefined) {
        calSalary = bs + (bs * allow) - deduction;
    }
    return calSalary;
}
// function calculateTax (salary: number) : number{
//     return salary *.01
// }
// display('john')
var salaryBeforeTax = calculateSalary(50000, 0.02);
console.log('salary of an employee...' + salaryBeforeTax);
// console.log('tax calculated....'+ calculateTax(salaryBeforeTax))
salaryBeforeTax = calculateSalary(50000);
console.log('with default allowances.....' + salaryBeforeTax);
var calculateTax = function (salary) {
    return salary * .01;
};
//Arrow func
var getResult = function (username, points) {
    return "".concat(username, " scored ").concat(points, " points!");
};
console.log(getResult('peter', 60));
var printText = function () { return console.log('Hello Welcome.....'); };
printText();
function concatenateStrings() {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    return values.join(' ');
}
console.log(concatenateStrings('Hello', 'welcome'));
console.log(concatenateStrings('Hello', 'Welcome', 'to', 'Playwright course'));
