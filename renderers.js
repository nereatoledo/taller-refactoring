class StatementRenderer {
    constructor(currency){
        this.currency = currency;
    }
    render(data){
        throw new Error("No se implementa acá.");
    }
    format(aNumber){
        return this.currency.format(aNumber);
    }
}

class PlainTextRenderer extends StatementRenderer {
    render(data){
        let result = `Statement for ${data.customer}\n`;

        for (let perf of data.performances) {
            // Se quitaron los dos espacios al principio de esta línea
            result += `${perf.play.name}: ${this.format(perf.amount / 100)} (${perf.audience} seats)\n`;
        }
        result += `Amount owed is ${this.format(data.totalAmount / 100)}\n`;
        result += `You earned ${data.totalVolumeCredits} credits\n`;
        return result;
    }
}

class HTMLRenderer extends StatementRenderer {
    render(data){
        let result = `<h1>Statement for ${data.customer}</h1>\n`;
        result += "<table>\n";
        result += "<tr><th>play</th><th>seats</th><th>cost</th></tr>\n";
        for (let perf of data.performances) {
            result += `<tr><td>${perf.play.name}</td><td>${perf.audience}</td>`;
            result += `<td>${this.format(perf.amount / 100)}</td></tr>\n`;
        }
        result += "</table>\n";
        result += `<p>Amount owed is <em>${this.format(data.totalAmount / 100)}</em></p>\n`;
        result += `<p>You earned <em>${data.totalVolumeCredits}</em> credits</p>\n`;
        return result;
    }
}

class Currency {
    format(aNumber){
        throw new Error("No se implementa acá.");
    }
}

class USDCurrency extends Currency {
    format(aNumber){
        return new Intl.NumberFormat("en-US",
            {
                style: "currency", currency: "USD",
                minimumFractionDigits: 2
            }).format(aNumber);
    }
}

class ARSCurrency extends Currency {
    format(aNumber){
        return new Intl.NumberFormat("es-AR",
            {
                style: "currency", currency: "ARS",
                minimumFractionDigits: 2
            }).format(aNumber).replace(/[\u00A0\u202F]/g, ' ');
    }
}

function createCurrency(type){
    const currencies = {
        "USD": new USDCurrency(),
        "ARS": new ARSCurrency()
    }
    const result = currencies[type];
    if(!result){
        throw new Error(`Moneda no aceptada: ${type}`);
    }
    return result;
}

module.exports = { 
    StatementRenderer, 
    PlainTextRenderer, 
    HTMLRenderer,
    createCurrency
};