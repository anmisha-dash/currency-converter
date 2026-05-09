const currencies = [
  'USD','EUR','GBP','INR','JPY','CAD','AUD','CHF',
  'CNY','SEK','NZD','MXN','SGD','HKD','NOK','KRW',
  'TRY','RUB','BRL','ZAR','AED','SAR','THB','MYR'
];

let rates = {};

async function loadRates() {
  try {
    const res  = await fetch('https://open.er-api.com/v6/latest/USD');
    const data = await res.json();
    rates = data.rates;

    const updated = new Date(data.time_last_update_utc);
    document.getElementById('updatedText').textContent =
      'Rates updated: ' + updated.toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      });

    populateSelects();
    convert();
  } catch (err) {
    document.getElementById('resultMain').textContent = 'Could not load rates';
  }
}

function populateSelects() {
  const from = document.getElementById('fromCurrency');
  const to   = document.getElementById('toCurrency');

  currencies.forEach(c => {
    from.innerHTML += `<option value="${c}">${c}</option>`;
    to.innerHTML   += `<option value="${c}">${c}</option>`;
  });

  from.value = 'USD';
  to.value   = 'INR';
}

function convert() {
  const amount = parseFloat(document.getElementById('amount').value) || 0;
  const from   = document.getElementById('fromCurrency').value;
  const to     = document.getElementById('toCurrency').value;

  if (!rates[from] || !rates[to]) return;

  const inUSD  = amount / rates[from];
  const result = inUSD * rates[to];
  const rate   = rates[to] / rates[from];

  document.getElementById('resultMain').textContent =
    `${amount.toLocaleString()} ${from} = ${result.toFixed(2)} ${to}`;
  document.getElementById('resultRate').textContent =
    `1 ${from} = ${rate.toFixed(4)} ${to}`;
}

function swapCurrencies() {
  const from = document.getElementById('fromCurrency');
  const to   = document.getElementById('toCurrency');
  const temp = from.value;
  from.value = to.value;
  to.value   = temp;
  convert();
}

function setAmount(val) {
  document.getElementById('amount').value = val;
  convert();
}

function setPair(from, to) {
  document.getElementById('fromCurrency').value = from;
  document.getElementById('toCurrency').value   = to;
  convert();
}

loadRates();