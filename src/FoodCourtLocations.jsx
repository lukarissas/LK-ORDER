import React from 'react'
import { createMerchant, total } from './engine.mjs'

export default function FoodCourtLocations({ merchants, closed, orders, addMerchant, toggleMerchant, openMerchant, notify }) {
  function register(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    try {
      const entry = createMerchant(merchants, fields.get('name'), fields.get('category'))
      addMerchant(entry)
      form.reset()
      notify('Restaurante agregado. Ya puedes cargar sus productos.')
    } catch (error) {
      notify(error.message)
    }
  }

  return <>
    <form className="merchant-form" onSubmit={register}>
      <label>Nombre del restaurante <input name="name" maxLength={80} required /></label>
      <label>Categoría <input name="category" maxLength={60} required /></label>
      <button type="submit">Agregar restaurante</button>
    </form>
    <section className="grid" aria-label="Restaurantes de la plazoleta">
      {merchants.map(([name, type, emoji]) => {
        const own = orders.filter(order => order.items.some(item => item.merchant === name))
        const paid = own.reduce((amount, order) => amount + order.paid, 0)
        const outstanding = own.reduce((amount, order) => amount + total(order.items) - order.paid, 0)
        const inactive = closed.includes(name)
        return <article key={name}>
          <div className="emoji" aria-hidden="true">{emoji}</div>
          <h3>{name}</h3>
          <p>{type} · {inactive ? 'Inactivo' : 'Activo'}</p>
          <p>Pedidos: {own.length} · Cobrado: ${paid.toFixed(2)} · Pendiente: ${outstanding.toFixed(2)}</p>
          <div className="merchant-actions">
            <button type="button" onClick={() => toggleMerchant(name)}>{inactive ? 'Activar' : 'Desactivar'}</button>
            <button type="button" onClick={() => openMerchant(name, 'Menú')} disabled={inactive}>Ver menú</button>
            <button type="button" onClick={() => openMerchant(name, 'Pedidos')}>Ver pedidos</button>
            <button type="button" onClick={() => openMerchant(name, 'Productos')}>Agregar producto</button>
          </div>
        </article>
      })}
    </section>
  </>
}
