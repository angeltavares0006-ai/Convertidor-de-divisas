class Convertidor {
  constructor() {
    this.tasas = { usd: 18.5, eur: 19.8, jpy: 0.13, gbp: 23.4 };
  }

  convertirDesdePesos(pesos, moneda) {
    return pesos / this.tasas[moneda];
  }
}

const conv = new Convertidor();

const btn = document.getElementById('btnConvertir');
btn.addEventListener('click', function() {
  const txt = document.getElementById('cantidad').value;
  const cantidad = parseFloat(txt);
  const moneda = document.getElementById('moneda').value;
  const out = document.getElementById('resultado');

  if (!cantidad || cantidad <= 0) {
    out.textContent = "Por favor pon un número mayor a 0";
    return;
  }

  const res = conv.convertirDesdePesos(cantidad, moneda);

  let s = '';
  if (moneda === 'usd') ;
  if (moneda === 'eur') ;
  if (moneda === 'jpy') ;
  if (moneda === 'gbp') ;


  out.textContent = 'Resultado: ' + s + ' ' + res.toFixed(2) + ' (' + moneda.toUpperCase() + ')';
});
