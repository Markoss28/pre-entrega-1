const express = require('express');
const ProductManager = require('../managers/ProductManager');

const router = express.Router();
const productManager = new ProductManager();

// GET / - Listar todos los productos
router.get('/', async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.json({
      status: 'success',
      data: products
    });
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// GET /:pid - Obtener producto por ID
router.get('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await productManager.getProductById(pid);
    res.json({
      status: 'success',
      data: product
    });
  } catch (error) {
    if (error.message === 'Producto no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    } else {
      console.error('Error obteniendo producto:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

// POST / - Agregar nuevo producto
router.post('/', async (req, res) => {
  try {
    const productData = req.body;
    const newProduct = await productManager.addProduct(productData);
    res.status(201).json({
      status: 'success',
      message: 'Producto agregado exitosamente',
      data: newProduct
    });
  } catch (error) {
    if (error.message.includes('es requerido') || error.message.includes('Ya existe un producto')) {
      res.status(400).json({
        status: 'error',
        message: error.message
      });
    } else {
      console.error('Error agregando producto:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

// PUT /:pid - Actualizar producto
router.put('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const updateData = req.body;
    const updatedProduct = await productManager.updateProduct(pid, updateData);
    res.json({
      status: 'success',
      message: 'Producto actualizado exitosamente',
      data: updatedProduct
    });
  } catch (error) {
    if (error.message === 'Producto no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    } else {
      console.error('Error actualizando producto:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

// DELETE /:pid - Eliminar producto
router.delete('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const deletedProduct = await productManager.deleteProduct(pid);
    res.json({
      status: 'success',
      message: 'Producto eliminado exitosamente',
      data: deletedProduct
    });
  } catch (error) {
    if (error.message === 'Producto no encontrado') {
      res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    } else {
      console.error('Error eliminando producto:', error);
      res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor'
      });
    }
  }
});

module.exports = router;
