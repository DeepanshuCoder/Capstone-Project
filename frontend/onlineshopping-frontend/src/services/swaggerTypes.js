/**
 * This file is a lightweight placeholder for "swagger-generated" types.
 * Replace with real OpenAPI-generated models (e.g., using openapi-generator or swagger-codegen).
 *
 * Exported shapes are plain JS constructors / JSDoc typedefs for developer convenience.
 */

/**
 * @typedef {Object} UserDTO
 * @property {number} id
 * @property {string} name
 * @property {string} email
 * @property {'CUSTOMER'|'ADMIN'} role
 * @property {string} [address]
 * @property {string} [phone]
 */

/**
 * @typedef {Object} CategoryDTO
 * @property {number} id
 * @property {string} name
 * @property {string} [description]
 */

/**
 * @typedef {Object} ProductDTO
 * @property {number} id
 * @property {string} name
 * @property {string} [description]
 * @property {number} price
 * @property {number} stock
 * @property {CategoryDTO} [category]
 * @property {string} [imageUrl]
 */

/**
 * @typedef {Object} CartItemDTO
 * @property {number} id
 * @property {number} quantity
 * @property {ProductDTO} product
 */

/**
 * @typedef {Object} OrderDTO
 * @property {number} id
 * @property {UserDTO} user
 * @property {number} totalAmount
 * @property {'PENDING'|'CONFIRMED'|'SHIPPED'|'DELIVERED'|'CANCELLED'} status
 * @property {string} orderDate
 * @property {Array<{product:ProductDTO, quantity:number, price:number}>} items
 */

/**
 * Export basic factory helpers to create objects (optional).
 */
export const factories = {
  user: (partial = {}) => ({ id: null, name: '', email: '', role: 'CUSTOMER', address: '', phone: '', ...partial }),
  category: (partial = {}) => ({ id: null, name: '', description: '', ...partial }),
  product: (partial = {}) => ({ id: null, name: '', description: '', price: 0, stock: 0, category: null, imageUrl: '', ...partial })
}

export default {
  factories
}
