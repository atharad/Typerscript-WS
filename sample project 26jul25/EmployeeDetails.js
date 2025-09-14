var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Employee = /** @class */ (function () {
    function Employee(empCode, empName, depCode) {
        this.empCode = empCode;
        this.empName = empName;
        this.depCode = depCode;
    }
    Employee.prototype.assignDepartment = function (depCode) {
        this.depCode = depCode;
    };
    Employee.prototype.printDetails = function () {
        return "Employee code: ".concat(this.empCode, ", Name: ").concat(this.empName, ", Depatment ").concat(this.depCode);
    };
    return Employee;
}());
var emp1 = new Employee(101, 'Peter', 11);
console.log(emp1.printDetails());
var emp2 = new Employee(102, 'John', 22);
console.log(emp2.printDetails());
var SalesEmployee = /** @class */ (function (_super) {
    __extends(SalesEmployee, _super);
    function SalesEmployee(empCode, empName, depCode) {
        var _this = _super.call(this, empCode, empName, depCode) || this;
        _this.baseSalary = 30000;
        return _this;
    }
    SalesEmployee.prototype.assignDepartment = function (depCode) {
        this.depCode = depCode;
        console.log("Name of Sales Engineer is ....".concat(this.empName));
    };
    return SalesEmployee;
}(Employee));
var ProductEngineer = /** @class */ (function (_super) {
    __extends(ProductEngineer, _super);
    function ProductEngineer(empCode, empName, depCode) {
        var _this = _super.call(this, empCode, empName, depCode) || this;
        _this.baseSalary = 40000;
        return _this;
    }
    ProductEngineer.prototype.assignDepartment = function (depCode) {
        this.depCode = depCode;
        console.log("Name of Sales Engineer is ....".concat(this.empName));
    };
    ProductEngineer.prototype.calculateSalary = function (allowances) {
        return this.baseSalary + allowances;
    };
    return ProductEngineer;
}(Employee));
var EmployeeDriver = /** @class */ (function () {
    function EmployeeDriver() {
        this.employees = [];
    }
    EmployeeDriver.prototype.addEmployee = function () {
        var salesEmp = new SalesEmployee(101, 'peter', 111);
        console.log('Basic Salary of Sales Eng...,salesEmp.baseSalary');
        var productEng = new ProductEngineer(102, 'John', 22);
        this.employees.push(salesEmp);
        this.employees.push(productEng);
    };
    EmployeeDriver.prototype.printAllEmployees = function () {
        this.employees.forEach(function (emp) {
            console.log(emp.printDetails());
            console.log('Employee code :', emp.empCode);
            console.log('Employee Name :', emp.empCode);
            console.log('Employee Name :', emp.empCode);
        });
    };
    return EmployeeDriver;
}());
var empDetails = new EmployeeDriver();
empDetails;
