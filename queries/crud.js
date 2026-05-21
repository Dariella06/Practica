db = db.getSiblingDB('botiga');

//Insereix un nou producte individual amb insertOne()
let insert = db.productes.insertOne({
    nom: "Bicicleta montaña",
    preu: 199.99,
    categoria: "esport",
    estoc: 5,
    valoracio: 4.6,
    actiu: true,
    etiquetes: ["outdoor", "deporte"],
    creat_el: new Date()
});
print("Insertar uno: " + insert.insertedId)

//Insereix 3 productes nous de la categoria 'ofertes' amb insertMany()
let insert2 = db.productes.insertMany([
    {
        nom: "Sudadera oversize",
        preu: 39.99,
        categoria: "ofertes",
        estoc: 12,
        valoracio: 4.4,
        actiu: true,
        etiquetes: ["moda", "invierno"],
        creat_el: new Date()
    },
    {
        nom: "Zapatillas running",
        preu: 79.90,
        categoria: "ofertes",
        estoc: 18,
        valoracio: 4.7,
        actiu: true,
        etiquetes: ["deporte", "running"],
        creat_el: new Date()
    },
    {
        nom: "Lámpara LED",
        preu: 15.90,
        categoria: "ofertes",
        estoc: 20,
        valoracio: 4.3,
        actiu: true,
        etiquetes: ["hogar", "iluminación"],
        creat_el: new Date()
    }
]);
print("Insertar 3: " + insert2.insertedIds)

//Llista tots els productes de la col·lecció mostrant tota la seva informació.
let info = db.productes.find();
print("Mostrar todos:")
printjson(info.toArray())

//Cerca tots els productes amb preu inferior a 50 €. Mostra tota la informació del producte.
let todosinferior = db.productes.find({ preu: {$lt: 50}})
print("Mostrar inferior de 50:")
printjson(todosinferior.toArray())

//Cerca productes d'una categoria específica amb estoc > 0. Mostra tota la informació del producte.
let estoc = db.productes.find({ categoria: "electrònica", estoc: {$gt: 0}})
print("Mostrar categoria especifica y mayor a 0:")
printjson(estoc.toArray())

//Cerca productes amb valoració >= 4.0, mostrant només nom, preu i valoració (projecció)
let valora = db.productes.find({valoracio: {$gte: 4.0}},{_id: 0, nom: 1, preu: 1, valoracio: 1})
print("Mostrar productos con valoracion mayor o igual a 4:")
printjson(valora.toArray())

//Cerca productes per etiqueta
let etiq = db.productes.find({etiquetes: "gaming"})
print("Mostrar productos por etiquetas:")
printjson(etiq.toArray())

// -------------- UPDATE -----------
//Actualitza el preu d'un producte específic amb updateOne()
let update = db.productes.updateOne({nom: "Guitarra electrica"}, {$set: {valoracio: 4.6} })
print("Actualizar un producto de valoracion: " + update.modifiedCount)

// Augmenta l'estoc de tots els productes d'una categoria en 10 unitats amb updateMany()
let update2 = db.productes.updateMany({categoria: "electrònica"}, {$inc: {estoc: 10} })
print("Actualizar un producto de categoria a 10 unidades: " + update2.modifiedCount)

// Afegeix una nova etiqueta a un producte existent
let update3 = db.productes.updateMany({nom: "Camiseta"}, {$addToSet: {etiquetes: "suave" } })
print("Agregar producto por etiqueta: " + update3.modifiedCount)

// Desactiva (actiu: false) tots els productes sense estoc amb updateMany()
let updat4 = db.productes.updateMany({estoc: 0}, {$set: {actiu: false} })
print("Actualizar un producto sin estoc: " + updat4.modifiedCount)


// -------------- DELETE -----------
//Elimina un producte pel seu nom.
let eliminar = db.productes.deleteOne({nom: "Camiseta"})
print("Eliminar por su nombre: " + eliminar.deletedCount)

//Elimina tots els productes de la categoria 'ofertes' que has creat anteriorment.
let eliminar2 = db.productes.deleteMany({categoria: "ofertes"})
print("Eliminar por su nombre: " + eliminar2.deletedCount)

