let str: string = "hello, Typescript! Welcome to the world of programming"
console.log('original string: ',str);
let slicestr = str.slice(7,18);
console.log('slice (7, 18): ' +slicestr);
let splitstr = str.split (' ')
console.log ('split string by spaces: ', splitstr);
let replacedstr =str.replace ("programming, "coding)
console.log ('str replce programming')
let charAtIndex = str.