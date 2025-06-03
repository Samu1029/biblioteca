const admin = require("firebase-admin");
const { response, request } = require("express");

const serviceAccount = require("../conexion.json");
const { error } = require("console");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const database = admin.firestore();

const bibliotecaREF = database.collection("books");

const getBook = async ( req = request, res = response) => {
   
  try {
    const docRef = await bibliotecaREF.get();

    const books = [];
      
    docRef.forEach(doc => {
      books.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.status(200).json({
      success: true,
      data: books,
      total: books.length
    })
  } catch (error) {
     res.status(500).json({
      "msg":"Error al obtener los libro",
      error
     })
  }

}

const addBook = async ( req = request, res = response) => {
   
  try {
    const book = req.body; 
    const docRef = await bibliotecaREF.add(book);
    res.status(201).json({
      success: true,
      data: { id: docRef.id,
          ...book }
    })
  } catch (error) {
     res.status(500).json({
      "msg":"Error al añadir un libro",
      error
     })
  }

}

const updateBook = async ( req = request, res = response) => {
   
  try {
    const { id } = req.params;
    const updateData = req.body;

    const docRef = bibliotecaREF.doc(id);

    const docSnap = await docRef.get();

    if (!docSnap.exists) {
        return res.status(404).json({ msg: "El libro no existe." });
    }


    await docRef.update(updateData);

    // Obtener datos actualizados
    const updatedDocSnap = await docRef.get();
    const updatedData = updatedDocSnap.data();

    res.status(200).json({
      success: true,
      data: { id, ...updatedData }
    })
  } catch (error) {
      console.error("Error al actualizar el libro:", error);

      res.status(500).json({
       "msg":"Error al actualizar el libro.",
       error
      })
  }

}

const deleteBook = async ( req = request, res = response) => {
   
  try {
    const { id } = req.params;
    const updateData = req.body;

    const docRef = bibliotecaREF.doc(id);

    const docSnap = await docRef.get();

    if (!docSnap.exists) {
        return res.status(404).json({ msg: "El libro no existe." });
    }


    await docRef.delete();

    res.status(200).json({
      success: true,
      "msg":"Libro eliminado exitosamente.",
      id
    })
  } catch (error) {
      console.error("Error al actualizar el libro:", error);
    
      res.status(500).json({
       "msg":"Error al eliminar libro.",
       error
      })
  }

}

module.exports ={
  addBook, getBook, updateBook, deleteBook
}