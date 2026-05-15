const createStatementData = require("./createStatementData");
const { PlainTextRenderer, HTMLRenderer, createCurrency } = require("./renderers");

exports.printTheBillText = function(invoice, plays, currencyType = "USD"){
    const data = createStatementData(invoice, plays);
    const currency = createCurrency(currencyType);
    const renderer = new PlainTextRenderer(currency);
    return renderer.render(data);
}

exports.htmlStatement = function(invoice, plays, currencyType = "USD"){
    const data = createStatementData(invoice, plays);
    const currency = createCurrency(currencyType);
    const renderer = new HTMLRenderer(currency);
    return renderer.render(data);
}