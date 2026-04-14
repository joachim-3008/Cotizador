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
        const priceHigh = reponse.DISPLAY[cryptoSelected][coinSelected].HIGH24HOUR;
        const priceLow = reponse.DISPLAY[cryptoSelected][coinSelected].LOW24HOUR;
        const variation = reponse.DISPLAY[cryptoSelected][coinSelected].CHANGEPCT24HOUR;

        if (amountValue !== '') {
            const result = Number(amountValue / reponse.RAW[cryptoSelected][coinSelected].PRICE);

            coinInfo.innerHTML = `
                 <p class="info">El precio es: <span class="price">${price}</span></p>
                 <p class="info">El precio mas alto es: <span class="price">${priceHigh}</span></p>
                 <p class="info">El precio mas bajo es: <span class="price">${priceLow}</span></p>
                 <p class="info">Variacion 24H: <span class="price">${variation}%</span></p>
                 <p class="info">Cuantos puedo comprar <span class="price">${result.toFixed(4)} ${cryptoSelected}</span></p>        
            `;
            coinInfo.classList.add('border-info')
            
        }else{
            coinInfo.innerHTML = `            
                 <p class="info">El precio es: <span class="price">${price}</span></p>
                 <p class="info">El precio mas alto es: <span class="price">${priceHigh}</span></p>
                 <p class="info">El precio mas bajo es: <span class="price">${priceLow}</span></p>
                 <p class="info">Variacion 24H: <span class="price">${variation}</span></p>             
            `;
            coinInfo.classList.add('border-info')
        }


    } catch (error) {
        console.log(error)
    }


    
});
