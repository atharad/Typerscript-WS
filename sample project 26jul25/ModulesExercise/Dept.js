"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dept = void 0;
var Dept = /** @class */ (function () {
    function Dept(deptCode, deptName) {
        this.deptCode = deptCode;
        this.deptName = deptName;
    }
    Dept.prototype.displayDept = function () {
        console.log("Department IDL ".concat(this.deptCode, ", Department Name, ").concat(this.deptName));
    };
    return Dept;
}());
exports.Dept = Dept;
