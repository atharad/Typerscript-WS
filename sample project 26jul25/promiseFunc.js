function fetchData(){
    return new Promise((resolve, reject)=>{
        setTimeout(() =>{
            console.log('Data Fetched')
                resolve('Result from Promise')
            }, 2000)
    })
}

console.log ('start....')
// fetchData().then((result) => {
//     console.log(result)
//     console.log('Now continue after Promise')
// })

async function run(){
    const result = await fetchData ()
    console.log(result)
    console.log('Now continue after await...')
}
run()
console.log('End...')