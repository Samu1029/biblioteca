const admin = require("firebase-admin");
const serviceAccount = require("../conexion.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const database = admin.firestore();

const sampleBooks = [
  {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    categoria: "Literatura",
    stock: 5,
    descripcion: "Obra maestra del realismo mágico",
    fechaPublicacion: "1967-06-05"
  },
  {
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    categoria: "Literatura",
    stock: 3,
    descripcion: "Clásico de la literatura española",
    fechaPublicacion: "1605-01-16"
  },
  {
    titulo: "Algoritmos y Estructuras de Datos",
    autor: "Thomas H. Cormen",
    categoria: "Tecnología",
    stock: 8,
    descripcion: "Libro fundamental de algoritmos",
    fechaPublicacion: "2009-07-31"
  }
];

async function initializeData() {
  try {
    console.log('🔄 Inicializando datos de prueba...');

    // Insertar libros de muestra
    for (const book of sampleBooks) {
      await database.collection('books').add(book);
      console.log(`✅ Libro agregado: ${book.titulo}`);
    }

    console.log('🎉 Datos de prueba inicializados correctamente');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al inicializar datos:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  initializeData();
}

module.exports = { initializeData };