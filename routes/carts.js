const express = require('express');
const CartManager = require('../managers/CartManager');
const ProductManager = require('../managers/ProductManager');

const router = express.Router();
const cartManager = new CartManager();
const productManager = new ProductManager();

// POST / - Crear nuevo carrito
router.post('/', async (req, res) => {
  try {
    const newCart = await cartManager.createCart();
    res.status(201).json({
      status: 'success',
      message: 'Carrito creado exitosamente',
      data: newCart
    });
  } catch (error) {
    console.error('Error creando carrito:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// GET /:cid - Obtener carrito por ID
router.get('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await cartManager.getCartById(cid);
    
    // Obtener información completa de los productos
    const productsWithDetails = [];
    
    for (const item of cart.products) {
      try {
        const product = await productManager.getProductById(item.product);
        productsWithDetails.push({
          ...item,
          productDetails: product
        });
      } catch (error) {
        // Si el producto no existe, agregarlo con información básica
        productsWithDetails.push({
          ...item,
          productDetails: {
            id: item.product,
            title: 'Producto no encontrado',
            description: 'Este producto ya no está disponible',
            price: 0,
            status: false
          }
        });
      }
    }
    
    const cartWithProductDetails = {
      ...cart,
      products: productsWithDetails
    };
    
    res.json({
      status: 'success',
      data: cartWithProductDetails
    });
  } catch (error) {
    if (error.message === 'Carrito no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    } else {
      console.error('Error obteniendo carrito:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

// POST /:cid/product/:pid - Agregar producto al carrito
router.post('/:cid/product/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity = 1 } = req.body;
    
    // Verificar que el producto existe
    try {
      await productManager.getProductById(pid);
    } catch (error) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }
    
    const updatedCart = await cartManager.addProductToCart(cid, pid, parseInt(quantity));
    res.json({
      status: 'success',
      message: 'Producto agregado al carrito exitosamente',
      data: updatedCart
    });
  } catch (error) {
    if (error.message === 'Carrito no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    } else {
      console.error('Error agregando producto al carrito:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

// PUT /:cid/product/:pid - Actualizar cantidad de producto en el carrito
router.put('/:cid/product/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;
    
    if (quantity === undefined || quantity < 0) {
      return res.status(400).json({
        status: 'error',
        message: 'La cantidad debe ser un número mayor o igual a 0'
      });
    }
    
    const updatedCart = await cartManager.updateProductQuantity(cid, pid, parseInt(quantity));
    res.json({
      status: 'success',
      message: 'Cantidad actualizada exitosamente',
      data: updatedCart
    });
  } catch (error) {
    if (error.message === 'Carrito no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    } else if (error.message === 'Producto no encontrado en el carrito') {
      res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado en el carrito'
      });
    } else {
      console.error('Error actualizando cantidad:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

// DELETE /:cid/product/:pid - Eliminar producto del carrito
router.delete('/:cid/product/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const updatedCart = await cartManager.removeProductFromCart(cid, pid);
    res.json({
      status: 'success',
      message: 'Producto eliminado del carrito exitosamente',
      data: updatedCart
    });
  } catch (error) {
    if (error.message === 'Carrito no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    } else if (error.message === 'Producto no encontrado en el carrito') {
      res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado en el carrito'
      });
    } else {
      console.error('Error eliminando producto del carrito:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

// DELETE /:cid - Vaciar carrito
router.delete('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const updatedCart = await cartManager.clearCart(cid);
    res.json({
      status: 'success',
      message: 'Carrito vaciado exitosamente',
      data: updatedCart
    });
  } catch (error) {
    if (error.message === 'Carrito no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    } else {
      console.error('Error vaciando carrito:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

module.exports = router;
