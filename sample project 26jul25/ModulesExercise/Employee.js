"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
var Dept_1 = require("./Dept");
var Employee = /** @class */ (function () {
    function Employee(empCode, empName, Dept) {
        this.empCode = empCode;
        this.empName = empName;
        this.department = Dept;
    }
    Employee.prototype.displayEmployee = function () {
        console.log("Emp Name....', ".concat(this.empCode));
        console.log("Department name.....', ".concat(this.department.deptCode));
    };
    return Employee;
}());
exports.Employee = Employee;
var emp = new Employee(2222, 'Peter', new Dept_1.Dept(44, 'HR'));
emp.displayEmployee();
