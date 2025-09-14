let msg = "hello welcome"
console.log(msg)

let age = 22
console.log (age)

//expliciting annotation
let greetings : string = "welcome to typescript session"

greetings = "modified my string"

const msgOne : string = "course starts on 26-jul"
// msgOne= 'postponed to 27th'

let employeeName: string = 'john smith'
let deptname: string = 'finance'
let esult: boolean = true

function display (ename,dept) {
    let describeEmp = `${ename} works in the ${dept} department`
console.log (describeEmp)
}
display (employeeName, deptname)

const empNames: string[] = ['John', 'peter', 'nanacy']
console.log(empNames)
empNames.push("bruce")
console.log("After adding" + empNames)
console.log(empNames[3])
let result: string | boolean 
result = 'pass'
result = true

enum days {
    day1 = 'sunday',
    day2 = 'monday',
    day3 = 'tuesday'
}
console.log (days.day1, days.day2)

function displaystr(ename,dept): void {
let describeEmp = `${ename} works in the ${dept}department`
console.log(describeEmp)

}

let printStr = displaystr(employeeName,deptName)