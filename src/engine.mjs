export const modes=["Restaurants","Nightlife","Food Court","Hospitality","Express"];export const stages=["Nuevo","Preparando","Listo","Entregado"];export const cents=n=>Math.round(n*100);export const total=items=>items.reduce((s,p)=>s+cents(p.price)*p.qty,0)/100;export function advance(o){return {...o,status:stages[Math.min(stages.indexOf(o.status)+1,3)]}}export function pay(o,amount){if(!Number.isFinite(amount)||cents(amount)<=0||cents(amount)>cents(total(o.items))-cents(o.paid))throw Error("Importe inválido");return {...o,paid:(cents(o.paid)+cents(amount))/100}}export function stationAdvance(o,s){const states={...o.states,[s]:advance({status:o.states?.[s]||o.status}).status};const status=stages[Math.min(...[...new Set(o.items.map(p=>p.station))].map(k=>Math.max(0,stages.indexOf(states[k]||o.status))))];return {...o,states,status}}export function split(amount,n){if(!Number.isInteger(n)||n<1||n>100)throw Error("Número inválido");const c=cents(amount);return Array.from({length:n},(_,i)=>(Math.floor(c/n)+(i<c%n?1:0))/100)}

export function prepareCheckout(cart, products, foodCourt, closedMerchants) {
  const catalog = new Map(products.map(product => [product.id, product]));
  const quantities = new Map();
  for (const item of cart) {
    quantities.set(item.id, (quantities.get(item.id) ?? 0) + item.qty);
  }
  const groups = new Map();
  for (const [id, qty] of quantities) {
    const product = catalog.get(id);
    if (!product || product.available === false || (product.stock != null && product.stock < qty)
      || (foodCourt && closedMerchants.includes(product.merchant))) {
      throw Error('Revisa disponibilidad del carrito');
    }
    const merchant = foodCourt ? product.merchant || 'Principal' : 'Principal';
    if (!groups.has(merchant)) groups.set(merchant, []);
    groups.get(merchant).push({ ...product, qty });
  }
  return {
    groups: [...groups.values()],
    products: products.map(product => product.stock == null || !quantities.has(product.id)
      ? product
      : { ...product, stock: product.stock - quantities.get(product.id) }),
  };
}

export function createMerchant(merchants, rawName, rawCategory) {
  const name = rawName.trim().replace(/\s+/g, ' ');
  const category = rawCategory.trim();
  if (!name || !category || name.length > 80 || category.length > 60) {
    throw Error('Escribe un nombre y una categoría válidos.');
  }
  const key = name.toLocaleLowerCase('es');
  if (['todos', 'principal'].includes(key) || merchants.some(([existing]) => existing.toLocaleLowerCase('es') === key)) {
    throw Error('Ya existe un restaurante con ese nombre o el nombre está reservado.');
  }
  return [name, category, '🍽️'];
}
