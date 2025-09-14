

import { Dept } from './Dept'
export class Employee {
empCode: number
empName: string
department: Dept
constructor(empCode: number, empName: string, Dept: Dept){
    this.empCode = empCode
    this.empName = empName
    this.department = Dept
}
displayEmployee(){
    console.log(`Emp Name....', ${this.empCode}`)
    console.log(`Department name.....', ${this.department.deptCode}`)
}
}
let emp = new Employee(2222, 'Peter', new Dept(44, 'HR'))
emp.displayEmployee()