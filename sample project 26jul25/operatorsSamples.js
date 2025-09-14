var a = 10;
var b = 30;
var c = 50;
if (a < c) {
    console.log('A is less thanC');
}
else {
    console.log('A is greater than C');
}
a < b ? console.log('A is greater thn B') : console.log('Bis greater than A');
if ((a < c) || (a > b)) {
    console.log("Ais greater");
}
else if (a < b) {
    console.log('A is the smallest');
}
var d = 40;
if (c != d) {
    'c and d are not equal';
}
var day = 5;
switch (day) {
    case 1:
        console.log('sunday');
        break;
    case 2:
        console.log('Monday');
        break;
    case 3:
        console.log('Tuesday');
        break;
    default:
        console.log('invalid day');
}
