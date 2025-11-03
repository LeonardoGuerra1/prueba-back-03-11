import express from "express"
import cors from "cors"
import { mysqlConfig } from "./config.js"
import mysql from "mysql2"

const app = express()
const contactos = [
  {
    id: 1,
    nombre: "Uno",
    telefono: "987987987",
    correo: "uno@gmail.com",
    foto: "uno.jpg"
  },
  {
    id: 2,
    nombre: "Dos",
    telefono: "987987987",
    correo: "dos@gmail.com",
    foto: "dos.jpg"
  },
  {
    id: 3,
    nombre: "Tres",
    telefono: "987987987",
    correo: "tres@gmail.com",
    foto: "tres.jpg"
  },
  {
    id: 4,
    nombre: "Cuatro",
    telefono: "987987987",
    correo: "cuatro@gmail.com",
    foto: "cuatro.jpg"
  },
];

app.use(cors())
app.use(express.json())

const connection = mysql.createConnection(mysqlConfig);
connection.connect();

app.get("/contactos", (req, res) => {
  const { search } = req.query

  try {
    let query = "SELECT id, nombre, telefono, correo, foto FROM contactos";
    if (search) {
      query += ` WHERE nombre LIKE '%${search}%'`;
    }
    
    connection.query(query, (error, rows, fields) => {
      if (error) {
        res.status(500).send({ error, rows, fields});
        return;
      }
    
      res.send({ contactos: rows })
    })
  } catch (error) {
    console.log(error);
    res.status(500).send({
      error
    })
  }
});

app.post("/contactos", (req, res) => {
  const { nombre, telefono, correo, foto } = req.body;
  
  if (!nombre || !telefono || !correo || !foto) {
    return res.status(400).send({
      mensaje: "Todos los campos son requeridos."
    })
  }

  try {
    const query = "INSERT INTO contactos (nombre, telefono, correo, foto) values (?, ?, ?, ?)";
    const values = [nombre, telefono, correo, foto];
    const result = connection.execute(query, values);

    return res.status(201).send({ ok: true })

  } catch (error) {
    return res.status(500).send({
      error: error,
      mensaje: "Algo salió mal."
    })
  }
});

app.put("/contactos/:id", (req, res) => {
  const { id } = req.params
  const { nombre, telefono, correo, foto } = req.body;
  
  if (!id || !nombre || !telefono || !correo || !foto) {
    return res.status(400).send({
      mensaje: "Todos los campos son requeridos."
    })
  }

  try {
    const query = "UPDATE contactos SET nombre = ?, telefono = ?, correo = ?, foto = ? WHERE id = ?";
    const values = [nombre, telefono, correo, foto, id];
    const result = connection.execute(query, values);

    return res.status(200).send({ ok: true })

  } catch (error) {
    return res.status(500).send({
      error: error,
      mensaje: "Algo salió mal."
    })
  }
})

app.delete("/contactos/:id", (req, res) => {
  const { id } = req.params
  
  if (!id) {
    return res.status(400).send({
      mensaje: "El id es requerido."
    })
  }

  try {
    const query = "DELETE FROM contactos WHERE id = ? LIMIT 1";
    const values = [id];
    const result = connection.execute(query, values);

    return res.status(200).send({ ok: true })

  } catch (error) {
    return res.status(500).send({
      error: error,
      mensaje: "Algo salió mal."
    })
  }
})



app.listen(3000, () => {
  "Server listening";
})