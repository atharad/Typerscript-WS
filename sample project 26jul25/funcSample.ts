function display (ename: string) {
    console.log('Welcome...')
}

function calculateSalary(bs: number, allow: number = 0.01, deduction?: number): number{
let calSalary: number = bs + (bs * allow)
    if (deduction != undefined) {
    calSalary = bs + (bs * allow) - deduction
}
    return calSalary
}
// function calculateTax (salary: number) : number{
//     return salary *.01
// }
// display('john')
let salaryBeforeTax = calculateSalary(50000, 0.02)
console.log('salary of an employee...'+ salaryBeforeTax)
// console.log('tax calculated....'+ calculateTax(salaryBeforeTax))
salaryBeforeTax = calculateSalary(50000)
console.log('with default allowances.....' + salaryBeforeTax)
let calculateTax = function(salary: number): number {
    return salary * .01
}
//Arrow func

let getResult = (username: string, points: number): string => {
    return `${username} scored ${points} points!`
}
console.log (getResult ('peter', 60))

let printText = () => console.log ('Hello Welcome.....')

printText ()

function concatenateStrings(...values: string[]): string{
return values.join(' ')
}
console.log(concatenateStrings('Hello','welcome'))
console.log(concatenateStrings('Hello', 'Welcome', 'to', 'Playwright course'))
