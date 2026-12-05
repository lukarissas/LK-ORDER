import test from 'node:test';import assert from 'node:assert/strict';import{total,advance,pay,split,stationAdvance}from '../src/engine.mjs';const o={items:[{price:5,qty:2,station:'Cocina'},{price:2,qty:1,station:'Barra'}],paid:0,status:'Nuevo'};test('total',()=>assert.equal(total(o.items),12));test('estado',()=>assert.equal(advance(o).status,'Preparando'));test('pago parcial',()=>assert.equal(pay(o,4).paid,4));test('rechaza exceso',()=>assert.throws(()=>pay(o,13)));test('divide centavos',()=>assert.deepEqual(split(10,3),[3.34,3.33,3.33]));test('estaciones independientes',()=>{const x=stationAdvance(o,'Cocina');assert.equal(x.states.Cocina,'Preparando');assert.equal(x.status,'Nuevo')});

import { prepareCheckout } from '../src/engine.mjs';
import { catalog } from '../src/profiles.mjs';

test('Food Court separa pedidos por restaurante y usa el catálogo vigente', () => {
  const products = catalog('Food Court');
  const [burger, fries] = products;
  const pizza = products.find(product => product.merchant === 'Forno Pizza');
  const current = products.map(product => product.id === burger.id ? { ...product, price: 12, stock: 3 } : product);
  const cart = [{ ...burger, qty: 2 }, { ...pizza, qty: 1 }, { ...fries, qty: 1 }];
  const result = prepareCheckout(cart, current, true, []);
  assert.deepEqual(result.groups.map(items => items.map(item => item.merchant)), [
    ['Urban Burger', 'Urban Burger'], ['Forno Pizza'],
  ]);
  assert.equal(total(result.groups[0]), 28);
  assert.equal(result.products[0].stock, 1);
  assert.equal(current[0].stock, 3);
  assert.throws(() => prepareCheckout(cart, current, true, ['Forno Pizza']), /disponibilidad/);
});

test('cada modalidad tiene catálogo y los pedidos fuera de Food Court quedan juntos', () => {
  for (const mode of ['Restaurants', 'Nightlife', 'Hospitality', 'Express']) {
    const products = catalog(mode);
    const result = prepareCheckout(products.map(product => ({ id: product.id, qty: 1 })), products, false, []);
    assert.equal(result.groups.length, 1);
    assert.equal(result.groups[0].length, products.length);
  }
});

test('la plazoleta puede incorporar un comercio y rechaza nombres duplicados o reservados', async () => {
  const { createMerchant } = await import('../src/engine.mjs');
  const { merchants } = await import('../src/profiles.mjs');
  const entry = createMerchant(merchants, '  Café   del Patio  ', ' Bebidas ');
  assert.deepEqual(entry, ['Café del Patio', 'Bebidas', '🍽️']);
  assert.throws(() => createMerchant([...merchants, entry], 'CAFÉ DEL PATIO', 'Bebidas'), /existe/);
  assert.throws(() => createMerchant(merchants, 'Todos', 'Especialidades'), /reservado/);
  const coffee = { id: 'coffee', merchant: entry[0], price: 5, stock: 1 };
  assert.equal(prepareCheckout([{ id: coffee.id, qty: 1 }], [coffee], true, []).groups[0][0].merchant, entry[0]);
  assert.throws(() => prepareCheckout([{ id: coffee.id, qty: 1 }], [coffee], true, [entry[0]]), /disponibilidad/);
});
