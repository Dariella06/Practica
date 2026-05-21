## Bloc 1
**1. Quina és la diferència entre docker run i docker compose up?**<br>
La difernecia ente docker run y docker compose up es que el docker run levanta solo un servicio, es manual, puedes levantar varios pero es mucho mas completo, mientars el docker compose up peude levantar varios servicos con el archivos docker-compose.yml configurandolo, con un solo comando. 

**2. Per a què serveix la instrucció depends_on? Garanteix que el servei dependent estigui completament operatiu?**<br>
depends_on sirve para que un servicio espere a que arranque su dependencia, es decir, si tenemos por ejemplo mongoexpress y ponemos ese comando hacia mongodb, el servidor mongoexpress no se levantara hasta que el mongodb se inicie, no hace flata que el mongdb en este caso este totalmente iniciado, puede iniciarse le mongoexpress sin necesidad de saber de que el mongodb este totalmente iniciado.

**3. Explica quina és la diferència entre una xarxa bridge per defecte i una xarxa personalitzada (amb nom) a Docker Compose.**<br>
Una red bridge por defecto, es una red que se cdomunica mediante IP automaticas, no suele ser lo mas seguro ya que al reiniciar el servicio puede cambiar la IP constantemente, mientras que la red personalizada, el usuario pone el nombre para que se comunique con los otros servicios medinate nombres, permite dns automatico entre contenedores, haciendo que si el servicio se reinicia sea le mismo nombre y más flexible.

## Bloc 2
**1. Què passaria si no definíssim cap volum al docker-compose.yml? Fes la prova idocumenta el resultat.**<br>
Lo que pasaria es que al reiniciar le servidor se borrarian esos datos y al no tener un volumen que haya guardado esos datos de manera persistente, el servicio de inicia sin datos.

**2. Explica la diferència entre un volum named (amb nom) i un bind mount (ruta del host). Quan convé usar cada un?**<br>
El volum named es un volumen que lo gestiona y lo crea automaticamente el Docker internamente, mientras que le bind mount crea el usuario una carpeta o agarra una existente vinculandolo al volemn de docker, docker ahi solo funciona de entrelazar esa carpeta y su volumen.
El named volume conviene usarlo cuando solo te importa que los datos persistan y no necesitas acceder a ellos directamente desde el host. El bind mount conviene cuando necesitas editar archivos desde tu máquina y que los cambios se reflejen al instante en el contenedor, como por ejemplo en desarrollo.

**3. Explica la diferència entre l’estratègia embedding i l’estratègia referència amb exemples. Cal que els exemples siguin diferents dels que s’exposen en aquest document.<br>**
La diferencia es que la estrategia embedding guarda todos los datos en un dolo documento, mientras la referencial los separa por documentos y luego en otro documento los referencia con su ID.

**Estrategia Embeding**
```
{
    nom: "Dariella",
    curso: 2,
    materias: [
        { nom: "Matematicas"},
        { nom: "Lengua"}
    ],
}
```

**Estrategia referencial**
```
{
    nom: "Dariella",
    curso: 2,
    materias: [1,2],
}
```

```
{
    _id: 1
    nom: Matematicas
},
{
    _id: 2
    nom: Lengua
}
```

**4. Explica quina estratègia o estratègies has fet servir en la col·lecció comandes i per quin motiu.**<br>
la estrategia que utilice son las dos, ya que junte todo en un documento pero hice las relaciones de productos y clientes.
Las use para poder combinar todo el contenido teniendo en un solo documento para consultarlo de forma mas directa, pero también las relacione para saber a que cliente y que productos va dirigido.

## Bloc 3
**1. Tal com has creat la col·lecció de productes, el seu nom és únic? Justifica la resposta.**<br>
No, no es uncio se puede crear otra coleción don el mismo nombre, ya que no esta especificado que sea unico, en caso de que queramos ponerlo deberiamos cerar un índice indicando que debe ser unico.

**2. Què significa el terme “projectar” en les consultes? Explica-ho amb un exemple diferent del d’aquest enunciat.**<br>
Significa que solo se vizualizara los campos que elegimos ver.

**Ejemplo:**
```
db.clientes.find({},{nom: 1, email: 1, _id: 0})
```

**3. Llista totes les funcions i operadors que hagis utilitzat en les consultes, explica el seu significat i descriu un exemple d’ús diferent dels exemples d’aquest enunciat.**<br>
### Funciones
- getSiblingDB(): Puede acceder o cambiar a otra base de datos.
```
db.getSiblingDB("botiga")
```

- insertOne(): Inserta un único documento en una colección.
```
db.clients.insertOne({
    _id: 4,
    nom: "Reyna",
    email: "reyna@gmail.com",
    telefon: "672345678",
    adreca: {
        carrer: "Carrer Major",
        ciutat: "Barcelona",
        codi_postal: "08001"
    },
    data_registro: new Date()
});
```

- insertMany(): Inserta varios documentos en una sola operación.
```
db.clients.insertMany([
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
        data_registro: new Date()
    },
    {
        _id: 5,
        nom: "Marc",
        email: "marc@gmail.com",
        telefon: "699000111",
        adreca: {
            carrer: "Carrer Nou",
            ciutat: "Tarragona",
            codi_postal: "43001"
        },
        data_registro: new Date()
    }
]);
```

- find(): Busca documentos dentro de una colección.
```
db.clients.find({ "adreca.ciutat": "Barcelona" });
```

- updateOne(): Actualiza un único documento.
```
db.clients.updateOne(
    { _id: 4 },
    { $set: { telefon: "600111222" } }
);
```

- updateMany(): Actualiza varios documentos a la vez.
```
db.clients.updateMany(
    { "adreca.ciutat": "Barcelona" },
    { $set: { "adreca.ciutat": "BCN" } }
);
```

- deleteOne(): Elimina un único documento.
```
db.clients.deleteOne({ _id: 4 });
```

- deleteMany(): Elimina varios documentos según una condición.
```
db.clients.deleteMany({ "adreca.ciutat": "Barcelona" });
```

- print(): Muestra texto por consola.
```
print("Client: ");
printjson(find1.toArray())
```

- printjson(): Muestra documentos JSON de forma estructurada.
```
printjson(find1.toArray());
```

- toArray(): Convierte el resultado de una consulta en un array.
```
printjson(find1.toArray())

```

- new Date(): Genera una fecha y hora.
```
{
    nom: "Guitarra electrica", 
    preu: 20.45, 
    categoria: "electrònica",
    estoc: 10, 
    valoracio: 4.9, 
    actiu: true, 
    etiquetes: ["instrument", "cordes"],
    creat_el: new Date()
},
```

### Operadores
- $lt: Busca valores menores que otro valor.
```
db.clients.find({ _id: { $lt: 4 } });
```

- $gt: Busca valores mayores que otro valor.
```
db.clients.find({ _id: { $gt: 4 } });
```

- $gte: Busca valores mayores o iguales que otro valor.
```
db.clients.find({ _id: { $gte: 4 } });
```

- $set: Modifica el valor de un campo.
```
db.clients.updateOne(
    { _id: 4 },
    { $set: { email: "reyna.nou@gmail.com" } }
);
```

- $inc: Incrementa o decrementa un valor numérico.
```
db.clients.updateOne(
    { _id: 4 },
    { $inc: { _id: 1 } }
);
```

- $addToSet: Añade un valor a un array evitando duplicados.
```
db.clients.updateOne(
    { _id: 4 },
    { $addToSet: { etiquetes: "VIP" } }
);
```

## Bloc 4
**1. Quan pot ser perjudicial tenir massa índexs en una col·lecció? Explica el compromís (trade-off) entre lectura i escriptura.**<br>
Es perjudicial cuando hay muchos índices y constantemente estás modificando los documentos, ya que cada vez que se escribe o modifica un documento, MongoDB tiene que actualizar también todos sus índices, lo que hace la escritura más lenta. Además, cada índice ocupa espacio en disco y en memoria. El compromiso es que los índices hacen la lectura mucho más rápida, pero a costa de penalizar la escritura y consumir más recursos.

**2. Llista totes les funcions i operadors que hagis utilitzat en les consultes, explica el seu significat i descriu un exemple d’ús diferent dels exemples d’aquest enunciat.**
### Consultas avanzadas

* $and: Busca clientes de Barcelona con _id mayor que 2.
```
db.clients.find({$and: [{_id: {$gt: 2}}, {"adreca.ciutat": "Barcelona"}]})
```

* $or: Busca clientes de Barcelona o con email de gmail.
```
db.clients.find({$or: [{"adreca.ciutat": "Barcelona"}, {email: {$regex: "gmail"}}]})
```

* $regex: Busca clientes cuyo nombre empiece por "R".
```
db.clients.find({nom: {$regex: "^R", $options: "i"}})
```

* sort() + limit(): Ordena los clientes por nombre alfabéticamente y muestra los 3 primeros.
```
db.clients.find().sort({nom: 1}).limit(3)
```

* $group + $sum: Cuenta cuántos clientes hay por ciudad.
```
db.clients.aggregate([{ $group: { _id: "$adreca.ciutat", total: { $sum: 1 } } }])
```

* $group + $avg: Calcula la media de _id por ciudad.
```
db.clients.aggregate([{ $group: { _id: "$adreca.ciutat", mediaId: { $avg: "$_id" } } }])
```

* $unwind + $multiply + $sum: Calcula el total gastado por cada cliente multiplicando cantidad por precio unitario.
```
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
```

### Índexos

* createIndex() simple: Crea un índice simple en el campo ciutat.
```
db.clients.createIndex({\"adreca.ciutat\": 1})
```

* createIndex() compost: Crea un índice compuesto por ciudad y nombre.
```
db.clients.createIndex({"adreca.ciutat": 1, nom: 1})
```

* createIndex() text: Crea un índice de texto en el campo email para búsquedas full-text.
```
db.clients.createIndex({email: "text"})
```

* dropIndex(): Elimina el índice creado en ciutat.
```
db.clients.dropIndex("adreca.ciutat_1")
```

* explain(): Compara el rendimiento de una consulta sin índice y con índice.
```
// Sin índice
db.clients.find({"adreca.ciutat": "Barcelona"}).explain('executionStats')

// Creem l'índex
db.clients.createIndex({"adreca.ciutat": 1})

// Con índice
db.clients.find({"adreca.ciutat": "Barcelona"}).explain('executionStats')
```

* getIndexes(): Lista todos los índices de la colección.
```
db.clients.getIndexes()
```
