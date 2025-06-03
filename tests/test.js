const request = require('supertest');
const app = require('../app');

describe('Books API', () => {
  let bookId;

  const sampleBook = {
    autor: "Test Author",
    categoria: "Test",
    descripcion: "Libro de prueba",
    fechaPublicacion: "2011-07-31",
    stock: 10,
    titulo: "Test Book"    
  };

  test('GET /api/books - Debe obtener todos los libros', async () => {
    const response = await request(app)
      .get('/api/')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test('POST /api/books - Debe crear un nuevo libro', async () => {
    const response = await request(app)
      .post('/api/')
      .send(sampleBook)
      .expect(201);

    console.log("Respuesta POST:", response.body);

    expect(response.body.success).toBe(true);
    expect(response.body.data.titulo).toBe(sampleBook.titulo);
    
    bookId = response.body.data.id;
    console.log("Book ID :", bookId);
  });

  test('PUT /api/books/:id - Debe actualizar un libro', async () => {
    const updatedData = { ...sampleBook, titulo: "Updated Test Book" };
    
    console.log("Book ID en la prueba:", bookId);
    const response = await request(app)
      .put(`/api/${bookId}`)
      .send(updatedData)
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.titulo).toBe("Updated Test Book");
  });

  test('DELETE /api/books/:id - Debe eliminar un libro', async () => {
    const response = await request(app)
      .delete(`/api/${bookId}`)
      .expect(200);

    expect(response.body.success).toBe(true);
  });

});