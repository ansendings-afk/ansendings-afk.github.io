    const quoteList = [
        "挫其锐，解其纷，和其光，同其尘。",
        "直面恐惧，创造未来。",
        "凡事预则立，不预则废。",
        "天地合而万物生，阴阳接而变化起。",
        "莫视他人之得为自己之失，莫视他人之失为自己之得。",
        "悟已往之不谏，知来者之可追。"
    ];
    const randomIndex = Math.floor(Math.random() * quoteList.length);
    const randomQuote = quoteList[randomIndex];
    document.getElementById("randomQuote").innerText = randomQuote;