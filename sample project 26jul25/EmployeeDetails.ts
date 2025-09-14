class Employee {
public empCode: number
    public empName: string
    protected depCode: number
    
    constructor(empCode: number, empName: string, depCode: number){
        this.empCode = empCode
        this.empName = empName
        this.depCode = depCode

    }
    assignDepartment(depCode: number){
        this.depCode = depCode
    }

printDetails(): string{
    return `Employee code: ${this.empCode}, Name: ${this.empName}, Depatment ${this.depCode}`
}
}
const emp1 = new Employee(101, 'Peter', 11)
console.log(emp1.printDetails())
const emp2 = new Employee(102, 'John',22)
console.log(emp2.printDetails())

class SalesEmployee extends Employee{
private    baseSalary: number = 30000
static readonly phoneNumber: 878787666
    constructor(empCode: number, empName: string, depCode: number){
        super(empCode, empName, depCode)
    }
assignDepartment(depCode: number){
    this.depCode = depCode
console.log(`Name of Sales Engineer is ....${this.empName}`)
}}


class ProductEngineer extends Employee{
    private baseSalary: number = 40000
    constructor(empCode: number, empName: string, depCode: number){
        super(empCode, empName, depCode)
    }
assignDepartment(depCode: number){
    this.depCode = depCode
console.log(`Name of Sales Engineer is ....${this.empName}`)
}
calculateSalary(allowances: number){
    return this.baseSalary + allowances
}}

class EmployeeDriver {
    employees: Employee [] = [];
    addEmployee(): void{
        let salesEmp = new SalesEmployee(101, 'peter', 111)
        console.log('Basic Salary of Sales Eng...',salesEmp.baseSalary);
        let productEng = new ProductEngineer(102, 'John', 22)
        this.employees.push(salesEmp)
        this.employees.push(productEng)
    }

printAllEmployees(): void{
    this.employees.forEach(emp => {
        console.log(emp.printDetails())
        console.log(emp.assignDepartment)
        console.log('Employee code :',emp.empCode)
        console.log('Employee Name :',emp.depCode)
        // depcode is protected.
        console.log('Basic Salary of Sales Eng...',phoneNumber)

})
}}

let empDetails = new EmployeeDriver()
empDetails