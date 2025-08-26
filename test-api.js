const axios = require('axios');

const BASE_URL = 'http://localhost:8080/api';

async function testAPI() {
  console.log('🧪 Iniciando pruebas de la API...\n');

  try {
    // Test 1: Verificar que el servidor está funcionando
    console.log('1. Verificando servidor...');
    const response = await axios.get('http://localhost:8080');
    console.log('✅ Servidor funcionando:', response.data.message);
    console.log('');

    // Test 2: Crear productos
    console.log('2. Creando productos...');
    const product1 = await axios.post(`${BASE_URL}/products`, {
      title: 'Laptop Gaming',
      description: 'Laptop para gaming de alto rendimiento',
      code: 'LAP001',
      price: 1500,
      stock: 5,
      category: 'Electrónicos',
      thumbnails: ['laptop1.jpg', 'laptop2.jpg']
    });
    console.log('✅ Producto 1 creado:', product1.data.data.title);

    const product2 = await axios.post(`${BASE_URL}/products`, {
      title: 'Mouse Inalámbrico',
      description: 'Mouse gaming inalámbrico con RGB',
      code: 'MOUSE001',
      price: 50,
      stock: 20,
      category: 'Accesorios',
      thumbnails: ['mouse1.jpg']
    });
    console.log('✅ Producto 2 creado:', product2.data.data.title);
    console.log('');

    // Test 3: Obtener todos los productos
    console.log('3. Obteniendo todos los productos...');
    const products = await axios.get(`${BASE_URL}/products`);
    console.log('✅ Productos obtenidos:', products.data.data.length, 'productos');
    console.log('');

    // Test 4: Obtener producto específico
    console.log('4. Obteniendo producto específico...');
    const product = await axios.get(`${BASE_URL}/products/1`);
    console.log('✅ Producto obtenido:', product.data.data.title);
    console.log('');

    // Test 5: Crear carrito
    console.log('5. Creando carrito...');
    const cart = await axios.post(`${BASE_URL}/carts`);
    console.log('✅ Carrito creado con ID:', cart.data.data.id);
    console.log('');

    // Test 6: Agregar productos al carrito
    console.log('6. Agregando productos al carrito...');
    await axios.post(`${BASE_URL}/carts/1/product/1`, { quantity: 2 });
    await axios.post(`${BASE_URL}/carts/1/product/2`, { quantity: 1 });
    console.log('✅ Productos agregados al carrito');
    console.log('');

    // Test 7: Obtener carrito con productos
    console.log('7. Obteniendo carrito con productos...');
    const cartWithProducts = await axios.get(`${BASE_URL}/carts/1`);
    console.log('✅ Carrito obtenido con', cartWithProducts.data.data.products.length, 'productos');
    console.log('');

    // Test 8: Actualizar cantidad de producto
    console.log('8. Actualizando cantidad de producto...');
    await axios.put(`${BASE_URL}/carts/1/product/1`, { quantity: 3 });
    console.log('✅ Cantidad actualizada');
    console.log('');

    // Test 9: Eliminar producto del carrito
    console.log('9. Eliminando producto del carrito...');
    await axios.delete(`${BASE_URL}/carts/1/product/2`);
    console.log('✅ Producto eliminado del carrito');
    console.log('');

    // Test 10: Actualizar producto
    console.log('10. Actualizando producto...');
    await axios.put(`${BASE_URL}/products/1`, { price: 1600, stock: 3 });
    console.log('✅ Producto actualizado');
    console.log('');

    // Test 11: Eliminar producto
    console.log('11. Eliminando producto...');
    await axios.delete(`${BASE_URL}/products/2`);
    console.log('✅ Producto eliminado');
    console.log('');

    console.log('🎉 ¡Todas las pruebas pasaron exitosamente!');
    console.log('La API está funcionando correctamente.');

  } catch (error) {
    console.error('❌ Error en las pruebas:', error.response?.data || error.message);
  }
}

// Ejecutar pruebas
testAPI();
