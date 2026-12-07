const apiKey = "GboHvk1joHe5FJZ5S0W284Rh93gFn_s3";

function format(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`
}

async function getStocksAggregates() {
    var stocksTicker = document.getElementById("ticker").value.trim().toUpperCase();
    
    var today = new Date();
    var target_date = new Date(today);
    target_date.setDate(today.getDate() - 30);
    
    var from = format(target_date);
    var to = format(today);

    const url = `https://api.massive.com/v2/aggs/ticker/${stocksTicker}/range/1/day/${from}/${to}?adjusted=true&sort=asc&limit=120&apiKey=${apiKey}`
    
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    console.log('Response:', response);
    
    var target = await response.json();
    
    console.log('raw:', target);

    return target;
}

function drawGraph(){
    var stockData = getStocksAggregates();

    const labels = stockData.results.map(stock =>
        new Date(stock.t).toLocaleDateString()
    );

    const closingPrices = stockData.results.map(stock => stock.c);

    
}

