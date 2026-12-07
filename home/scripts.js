async function getQuote(){
    const url = "https://zenquotes.io/api/random"
    const res = await fetch(url);

    var target = await res.json();
    var output = target[0]["q"];

    document.getElementById("quote").innerHTML = output;
}

getQuote()