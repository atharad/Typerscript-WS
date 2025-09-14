
import * as fs from 'fs';

function readFromFile(){
    try{
    fs.readFile('sample.json' , 'utf8', (err, data) => {
        if (err){
            console.log(err)
        } else{
            console.log(data)
        }
    })
}    catch (err){
    console.error('Error in reading file', err)
}
}
// readFromFile()
function writeToFile(){
    const data = JSON.stringify({
        users: [
            {id: 10, name: 'Test User', position: 'Test Engg'},
            
            {id: 11, name: 'Test User1', position: 'Test Lead'},
        ]
    }, null, 2)
    fs.writeFile('user.json',data, 'utf8', (err)=>{
        if (err){
            console.log(err)
        } else{
            console.log('File has to be written...')
        }
    })
}
writeToFile()