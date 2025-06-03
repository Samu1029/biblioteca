const { getBook, addBook, updateBook, deleteBook } = require("../controllers/controller");
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       required:
 *         - titulo
 *         - autor
 *         - categoria
 *         - stock
 *       properties:
 *         id:
 *           type: string
 *           description: ID único del libro
 *         titulo:
 *           type: string
 *           description: Título del libro
 *         autor:
 *           type: string
 *           description: Autor del libro
 *         categoria:
 *           type: string
 *           description: Categoría del libro
 *         stock:
 *           type: integer
 *           description: Cantidad disponible
 *         descripcion:
 *           type: string
 *           description: Descripción del libro
 *         fechaPublicacion:
 *           type: string
 *           format: date
 *           description: Fecha de publicación
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Obtener todos los libros
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: Lista de libros obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Book'
 */
// Obtener todos los libros
router.get("/", getBook);
/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Crear un nuevo libro
 *     tags: [Books]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Libro creado exitosamente
 *       400:
 *         description: Datos inválidos
 */
// Crear un nuevo libro
router.post("/", addBook);
/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Actualizar libro
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       200:
 *         description: Libro actualizado exitosamente
 *       404:
 *         description: Libro no encontrado
 */
// Actualizar libro
router.put("/:id", updateBook);
/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Eliminar libro
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Libro eliminado exitosamente
 *       404:
 *         description: Libro no encontrado
 */
// Eliminar Libro
router.delete("/:id", deleteBook);

module.exports = router;