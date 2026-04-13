const form = document.querySelector('#coin-form-2');
const coin = document.querySelector('#coin');
const crypto = document.querySelector('#crypto');
const amount = document.querySelector('#amount');
const coinInfo = document.querySelector('#coin-info')

form.addEventListener('submit', async event =>{
    event.preventDefault();
    const coinSelected = [...coin.children].find(coin => coin.selected).value;
    const cryptoSelected = [...crypto.children].find(crypto => crypto.selected).value;
    const amountValue = amount.value;

    try {

        coinInfo.innerHTML = `<div id="coin-info"></div>`;


        const reponse = await(await fetch(`https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${cryptoSelected}&tsyms=${coinSelected}`)).json();
        console.log(reponse.DISPLAY[cryptoSelected][coinSelected]);

        const price = reponse.DISPLAY[cryptoSelected][coinSelected].PRICE;
        const princeHigh = reponse.DISPLAY[cryptoSelected][coinSelected].HIGH24HOUR;
        const priceLow = reponse.DISPLAY[cryptoSelected][coinSelected].LOW24HOUR;
        const variation = reponse.DISPLAY[cryptoSelected][coinSelected].CHANGEPCT24HOUR;
        const priceNumber = reponse.RAW[cryptoSelected][coinSelected].PRICE;

    } catch (error) {
        console.log(error)
    }


    
});
