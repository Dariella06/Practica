// Conectarse a  la base de datos
db = db.getSiblingDB('botiga')

// --------- CONSULTAS AVANZADAS ---------
// Utilitza $and per cercar productes actius amb preu entre 20 € i 100 €
db.productes.find({$and: [{actiu: true}, {preu: {$gt: 20, $lt: 100}}]})

// Utilitza $or per cercar productes de categoria 'electrònica' o valoració >= 4.5
db.productes.find({$or: [{categoria: "electrònica"}, {valoracio: {$gte: 4.5}}]})

// Utilitza $regex per cercar productes el nom dels quals contingui una paraula clau
db.productes.find({nom: {$regex: "aur", $options: "i"}})

// Ordena els productes per preu descendent i limita el resultat a 5 (sort + limit)
db.productes.find().sort({preu: -1}).limit(5)

// Compta quants productes hi ha per categoria ($group de l'agregació)
db.productes.aggregate([{ $group: { _id: "$categoria", total: { $sum: 1 } } }])

// Calcula el preu mitjà per categoria amb $group i $avg
db.productes.aggregate([{ $group: { _id: "$categoria", MediaPreu: { $avg: "$preu" } } }])

// Calcula el total de consum per client (quan s’ha gastat cada client).
db.comandes.aggregate([
  { $unwind: "$productes" },
  {
    $group: {
      _id: "$client_id",
      totalGastat: {
        $sum: {
          $multiply: [
            "$productes.quantitat",
            "$productes.preu_unitari"
          ]
        }
      }
    }
  }
])

// ------------- INDICES --------------------
// Crea un índex simple al camp categoria
db.productes.createIndex({categoria: 1})

// Crea un índex compost per (categoria, preu)
db.productes.createIndex({categoria: 1, preu: -1})

// Crea un índex de text al camp nom per permetre cerques full-text
db.productes.createIndex({nom: "text"})

// Elimino el indice
db.productes.dropIndex("categoria_1")

// Utilitza explain('executionStats') per comparar una consulta sense índex i amb índex.
//SIN INDICE
db.productes.find({categoria: "ofertes"}).explain('executionStats')

// Creamos de nuevo el índice
db.productes.createIndex({categoria: 1})

// CON INDICE
db.productes.find({categoria: "ofertes"}).explain('executionStats')

// Llista tots els índexs de la col·lecció amb getIndexes()
db.productes.getIndexes()