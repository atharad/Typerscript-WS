function add(a: number, b: number): number;
function add(a: string,B: string): string;

function add(a: any, b: any): any{
    if (typeof a ==='number' && typeof b ==='number'){
        return a + b
    }
    else if (typeof a ==='string'&& typeof b ==='string'){
        return a.concat(b)
    }
}
console.log(add(10,20))
console.log(add('Hello','WElcome...'))