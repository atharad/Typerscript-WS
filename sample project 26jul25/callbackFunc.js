// console.log("1.start")
// setTimeout(() => {
// console.log('2.Inside SetTimeout.(runs later)')
// }, 2000)
// console.log('3.End')
function fetchData(callback) {
    setTimeout(function () {
        console.log('Data Fetched)');
        callback();
    }, 2000);
}
fetchData(function () {
    console.log('Now continue after data fetch...');
});
console.log('End');
