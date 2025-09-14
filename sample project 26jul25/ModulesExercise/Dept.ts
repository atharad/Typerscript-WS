export class Dept{
    deptCode: number
    deptName: string
    constructor (deptCode: number, deptName: string){
        this.deptCode = deptCode
        this.deptName = deptName
    }
    displayDept(){
        console.log(`Department IDL ${this.deptCode}, Department Name, ${this.deptName}`)
    }
}