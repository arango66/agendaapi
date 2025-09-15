// app.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const personas = [
  { id: 1, identificacion: '123456', nombres: 'Writer Samuel', telefono: '3111234567', correo: 'writer@mail.com', fechaNacimiento: '1990-05-10', sexo: 'F' },
  { id: 2, identificacion: '654321', nombres: 'Lucho argentino', telefono: '3109876543', correo: 'luchet@.com', fechaNacimiento: '1985-08-20', sexo: 'M' },
  { id: 3, identificacion: '11111', nombres: 'Pedro Navaja', telefono: '3131111111', correo: 'marta@mail.com', fechaNacimiento: '1992-07-15', sexo: 'F' },
  { id: 4, identificacion: '22222', nombres: 'Andrea Mejía', telefono: '3122222222', correo: 'carlos@mail.com', fechaNacimiento: '1980-01-05', sexo: 'M' },
  { id: 5, identificacion: '33333', nombres: 'Lucía Torres', telefono: '3143333333', correo: 'lucia@mail.com', fechaNacimiento: '1995-12-12', sexo: 'F' },
  { id: 6, identificacion: '44444', nombres: 'Jorge Herrera', telefono: '3154444444', correo: 'jorge@mail.com', fechaNacimiento: '1988-09-09', sexo: 'M' },
  { id: 7, identificacion: '55555', nombres: 'Diomedez Díaz', telefono: '3165555555', correo: 'cacique@mail.com', fechaNacimiento: '1991-11-30', sexo: 'F' },
  { id: 8, identificacion: '66666', nombres: 'Poncho Zuleta', telefono: '3176666666', correo: 'poncho@mail.com', fechaNacimiento: '1979-03-17', sexo: 'M' },
  { id: 9, identificacion: '77777', nombres: 'Diana López', telefono: '3187777777', correo: 'diana@mail.com', fechaNacimiento: '1993-06-22', sexo: 'F' },
  { id: 10, identificacion: '88888', nombres: 'Ricardo Silva', telefono: '3198888888', correo: 'ricardo@mail.com', fechaNacimiento: '1987-10-25', sexo: 'M' }
];

// endpoint de búsqueda
app.get('/persona', (req, res) => {
    const dato = req.query.dato?.toLowerCase() || ''; 
    const resultados = personas.filter(p =>
      p.identificacion.includes(dato) || p.nombres.toLowerCase().includes(dato)
    );
    res.json(resultados);
});

// levantar servidor
app.listen(5000, () => {
    console.log("Servidor corriendo en http://localhost:5000");
});
