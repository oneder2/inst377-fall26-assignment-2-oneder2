const apiKey = "GboHvk1joHe5FJZ5S0W284Rh93gFn_s3";

function format(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`
}

async function getStocksAggregates(
    span,
    stocksTicker) {    
    var today = new Date();
    var target_date = new Date(today);
    target_date.setDate(today.getDate() - span);
    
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

async function drawGraph(
        span = document.forms["stockForm"]["choice"].value,
        stocksTicker = document.getElementById("ticker").value.trim().toUpperCase()
    ){
    const stockData = await getStocksAggregates(span, stocksTicker);
    
    // New trick: here stock just like "for i in range(10)", the i, iterrated element.
    // We process the results, process them my same method, just like the map()
    // in python when we do LeetCode problems.
    const labels = stockData.results.map(
        stock => new Date(stock.t).toLocaleDateString()
    );

    const closingPrices = stockData.results.map(stock => stock.c);
    
    const existingChart = Chart.getChart("stockChart")
    if (existingChart) {
        existingChart.destroy();
    }

    new Chart(
        document.getElementById("stockChart"),
        {
            type: "line",
            data: {
                labels: labels,
                datasets: [
                    {
                        label: `${stockData.ticker} Closing Price`,
                        data: closingPrices,
                        fill: false,
                        borderColor: 'rgb(75, 192, 192)',
                        tension: 0.1
                    }
                ]
            }
        }
    );
}


async function topFiveOnReddit(){
    const url = "https://apewisdom.io/api/v1.0/filter/all-stocks/page/1";
    const res = await fetch(url);
    const target = await res.json()
    var table = document.getElementById("redditRank");
    
    for (const result of target["results"].slice(0, 5)){
        console.log(result);
        const tr = document.createElement("tr");

        const td_ticker = document.createElement("td");
        const link = document.createElement("a");
        link.textContent = result.ticker;
        link.href = `https://finance.yahoo.com/quote/${result.ticker}`
        td_ticker.appendChild(link);
        tr.appendChild(td_ticker);
        
        const td_comment_count = document.createElement("td");
        td_comment_count.textContent = result.mentions;
        tr.appendChild(td_comment_count);

        const td_sentiment = document.createElement("td");
        const img = document.createElement('img');
        if (result.upvotes > 1){
            img.src = './public/upvote.svg';
        }
        else{
            img.src = './public/downvote.svg';
        }
        img.height = 25
        img.width = 25
        td_sentiment.appendChild(img);
        tr.appendChild(td_sentiment);

        table.appendChild(tr)
    }
}

const commands = {
    'Lookup *stock': (stock) => {
        const target = stock.trim().toUpperCase();
        document.getElementById("ticker").value = target;
        
        drawGraph(30, target);
        console.log(`Lookup the stock: ${target}`); 
    }
};

// Add our commands to annyang
annyang.addCommands(commands);


topFiveOnReddit()