// Primero crear la base de datos
db = db.getSiblingDB('botiga');

// Creamos la collection
db.createCollection('productes');

// Creamos 5 productos
db.productes.insertMany([
    {
        nom: "Guitarra electrica", 
        preu: 20.45, 
        categoria: "electrònica",
        estoc: 10, 
        valoracio: 4.9, 
        actiu: true, 
        etiquetes: ["instrument", "cordes"],
        creat_el: new Date(2006,5,7)
    },
    {
        nom: "Camiseta", 
        preu: 13.63, 
        categoria: "ropa",
        estoc: 0, 
        valoracio: 3.6, 
        actiu: true, 
        etiquetes: ["textil", "ropa"],
        creat_el: new Date(2026,0,1)
    },
    {
        nom: "Auriculares Bluetooth",
        preu: 59.99,
        categoria: "electrònica",
        estoc: 25,
        valoracio: 4.7,
        actiu: true,
        etiquetes: ["audio", "inalámbrico", "tech"],
        creat_el: new Date(2025, 10, 15)
    },
    {
        nom: "Teclado mecánico",
        preu: 89.90,
        categoria: "electrònica",
        estoc: 12,
        valoracio: 4.8,
        actiu: true,
        etiquetes: ["gaming", "pc", "periféricos"],
        creat_el: new Date(2024, 6, 2)
    },
    {
        nom: "Zapatillas deportivas",
        preu: 45.00,
        categoria: "ropa",
        estoc: 30,
        valoracio: 4.2,
        actiu: true,
        etiquetes: ["calzado", "deporte"],
        creat_el: new Date(2023, 3, 20)
    }
]);

// Creamos la colección clientes
db.createCollection('clients');

db.clients.insertMany([
    {
        _id: 1,
        nom: "Joan",
        email: "joan@gmail.com",
        telefon: "672345678",
        adreca: {
            carrer: "Carrer Major",
            ciutat: "Barcelona",
            codi_postal: "08001"
        },
        data_registro: new Date(),
    },
    {
        _id: 2,
        nom: "Dariella",
        email: "dariella@gmail.com",
        telefon: "672345678",
        adreca: {
            carrer: "Carrer Major",
            ciutat: "Barcelona",
            codi_postal: "08001"
        },
        data_registro: new Date(),
    },
    {
        _id: 3,
        nom: "Camille",
        email: "camille@gmail.com",
        telefon: "672345678",
        adreca: {
            carrer: "Carrer Major",
            ciutat: "Barcelona",
            codi_postal: "08001"
        },
        data_registro: new Date(),
    },
    {
        _id: 4,
        nom: "Reyna",
        email: "reyna@gmail.com",
        telefon: "672345678",
        adreca: {
            carrer: "Carrer Major",
            ciutat: "Barcelona",
            codi_postal: "08001"
        },
        data_registro: new Date(),
    },
    {
        _id: 5,
        nom: "Roser",
        email: "roser@gmail.com",
        telefon: "672345678",
        adreca: {
            carrer: "Carrer Major",
            ciutat: "Barcelona",
            codi_postal: "08001"
        },
        data_registro: new Date(),
    },
]);

// Creamos la coleccion de pedidos
db.createCollection('comandes');

db.comandes.insertMany([
  {
    _id: 1,
    client_id: 1,
    productes: [
      { producte_id: 1, quantitat: 2, preu_unitari: 20.45 },
      { producte_id: 3, quantitat: 1, preu_unitari: 59.99 }
    ],
    data: new Date(),
    total: 100.89
  },
  {
    _id: 2,
    client_id: 2,
    productes: [
      { producte_id: 2, quantitat: 1, preu_unitari: 13.63 },
      { producte_id: 4, quantitat: 2, preu_unitari: 89.90 }
    ],
    data: new Date(),
    total: 193.43
  },
  {
    _id: 3,
    client_id: 3,
    productes: [
      { producte_id: 5, quantitat: 1, preu_unitari: 45.00 },
      { producte_id: 1, quantitat: 1, preu_unitari: 20.45 }
    ],
    data: new Date(),
    total: 65.45
  },
  {
    _id: 4,
    client_id: 4,
    productes: [
      { producte_id: 3, quantitat: 2, preu_unitari: 59.99 },
      { producte_id: 2, quantitat: 1, preu_unitari: 13.63 }
    ],
    data: new Date(),
    total: 133.61
  },
  {
    _id: 5,
    client_id: 5,
    productes: [
      { producte_id: 4, quantitat: 1, preu_unitari: 89.90 },
      { producte_id: 5, quantitat: 2, preu_unitari: 45.00 }
    ],
    data: new Date(),
    total: 179.90
  }
]);