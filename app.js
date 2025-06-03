const express = require("express");
const bodyParser = require("body-parser");
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');


const app = express();
const port = 3000 ;

//middleware
app.use(bodyParser.json())
app.use(express.json());


app.listen( port, ()=>{
    console.log("Servidor corriendo en el puerto", port);
})

// Configuración de Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ApiRest',
      version: '1.0.0',
      description: 'API REST con Express y FireBase',
      contact: {
        name: 'Angel Samudio - Jesus Polo',
      }
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: 'Servidor de desarrollo'
      }
    ]
  },
  apis: ['./routes/routes.js'] // Ruta donde se encuentran los comentarios de Swagger
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Rutas
app.use('/api', require('./routes/routes'));

// Ruta de inicio
app.get('/', (req, res) => {
  res.send('ApiRest Books');
});

module.exports = app;