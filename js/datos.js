// Proyectos de EJEMPLO: nombres y encuentros inventados para el boceto.
// Para sumar un proyecto real, copiá un bloque {...} y cambiá los datos.
// necesita: lo que se muestra en la tarjeta para donar ("Le vendría bien: ...").
const PROYECTOS = [
  {id:'patas-al-barro', nombre:'Patas al Barro', lugar:'Diamante', provincia:'Entre Ríos', ambiente:'Río', lat:-32.07, lng:-60.64, foto:'predelta', edades:'6 a 11 años', texto:'Una vez por mes, barro, diques y huellas en la costa del Paraná.', necesita:'lupas y botas de lluvia para prestar'},
  {id:'bichos-de-luz', nombre:'Bichos de Luz', lugar:'San Ignacio', provincia:'Misiones', ambiente:'Selva', lat:-27.26, lng:-55.54, foto:'selva', edades:'Desde 5 años', texto:'Caminatas al atardecer para escuchar y mirar la selva de noche.', necesita:'linternas y el traslado de los guías'},
  {id:'refugio-de-ramas', nombre:'Refugio de Ramas', lugar:'Capilla del Monte', provincia:'Córdoba', ambiente:'Monte', lat:-30.86, lng:-64.53, foto:'sendero', edades:'7 a 12 años', texto:'Construcción de refugios con lo que el monte deja en el suelo.', necesita:'sogas, guantes y un botiquín'},
  {id:'palmas-y-pastos', nombre:'Palmas y Pastos', lugar:'Ubajay', provincia:'Entre Ríos', ambiente:'Pastizal', lat:-31.79, lng:-58.31, foto:'palmar', edades:'4 a 10 años', texto:'Juego libre entre palmeras yatay, con los pastos más altos que uno.', necesita:'becas para chicos de Ubajay'},
  {id:'canoa-chica', nombre:'Canoa Chica', lugar:'Colonia Pellegrini', provincia:'Corrientes', ambiente:'Río', lat:-28.54, lng:-57.18, foto:'arroyo-chico', edades:'8 a 13 años', texto:'Aprender a mirar el agua desde la orilla y desde la canoa.', necesita:'chalecos salvavidas de talle chico'},
  {id:'pastizal-adentro', nombre:'Pastizal Adentro', lugar:'Tandil', provincia:'Buenos Aires', ambiente:'Pastizal', lat:-37.32, lng:-59.13, foto:'pastizal', edades:'6 a 12 años', texto:'Correr, perderse un rato y encontrar bichos en el pastizal serrano.', necesita:'guías de bichos y cuadernos'},
  {id:'quebrachitos', nombre:'Quebrachitos', lugar:'Miraflores', provincia:'Chaco', ambiente:'Monte', lat:-25.65, lng:-60.93, foto:'fogon', edades:'5 a 12 años', texto:'Fogón, relatos y juegos con las familias del monte chaqueño.', necesita:'ollas, mantas y leña para el fogón'},
  {id:'isla-de-juegos', nombre:'Isla de Juegos', lugar:'Tigre', provincia:'Buenos Aires', ambiente:'Río', lat:-34.38, lng:-58.62, foto:'delta', edades:'4 a 9 años', texto:'Un sábado de isla: muelle, agua marrón y árboles para trepar.', necesita:'pasajes de lancha para más familias'},
  {id:'yungas-chicas', nombre:'Yungas Chicas', lugar:'Vaqueros', provincia:'Salta', ambiente:'Selva', lat:-24.70, lng:-65.41, foto:'bosque', edades:'3 a 8 años', texto:'Paseos cortos para los más chicos, al ritmo de sus pies.', necesita:'mochilas y abrigo para los más chicos'}
];
const COLOR = {Monte:'#A8402B', 'Río':'#E3BE97', Pastizal:'#C3CF85', Selva:'#51733D'};

// Experiencias de EJEMPLO. Cada una pertenece a un proyecto de la lista de arriba (campo "proyecto").
// fecha: año-mes-día. edades: [mínima, máxima]. momentos: [hora, qué pasa].
const EXPERIENCIAS = [
  {id:'expedicion-al-barro', proyecto:'patas-al-barro', nombre:'Expedición al barro', tipo:'Juego libre', fecha:'2027-01-16', hora:'8:30 a 11:30', edades:[6,11], cupo:20, aporte:'A la gorra', foto:'barro', punto:'Costa del Paraná',
   texto:'Una mañana para embarrarse hasta las rodillas, seguir huellas y descubrir quién vive en la orilla del río. No hay consignas: los chicos eligen qué explorar y nosotros acompañamos de cerca.',
   momentos:[['8:30','Nos encontramos en ronda y cada chico elige su lupa.'],['9:00','Caminamos por el monte ribereño buscando huellas.'],['9:45','Juego libre en la orilla: barro, diques y bichos.'],['11:00','Compartimos la fruta y contamos lo que encontramos.']],
   llevar:'Ropa que se pueda ensuciar, una muda completa, calzado cerrado para el agua, gorro, repelente, agua y una fruta.', clima:'Si llueve o crece el río, pasamos al sábado siguiente.'},
  {id:'noche-de-bichos-de-luz', proyecto:'bichos-de-luz', nombre:'Noche de bichos de luz', tipo:'De noche', fecha:'2027-01-22', hora:'19:30 a 22:00', edades:[5,14], cupo:15, aporte:'$8.000 por familia', foto:'bichitos', punto:'Entrada al sendero de la selva',
   texto:'Apagamos las linternas y esperamos. La selva cambia cuando se va el sol: aparecen otros sonidos, otros olores y cientos de lucecitas.',
   momentos:[['19:30','Merienda compartida mientras baja el sol.'],['20:15','Caminata corta y en silencio.'],['20:45','Nos sentamos a mirar los bichos de luz.'],['21:30','Ronda de cuentos antes de volver.']],
   llevar:'Pantalón largo, calzado cerrado, abrigo liviano, repelente y una linterna por familia.', clima:'Si llueve, pasamos al viernes siguiente.'},
  {id:'refugios-de-ramas', proyecto:'refugio-de-ramas', nombre:'Refugios de ramas', tipo:'Construir', fecha:'2027-01-31', hora:'9:30 a 13:00', edades:[7,12], cupo:18, aporte:'A la gorra', foto:'sendero', punto:'Tranquera del monte',
   texto:'Juntamos ramas caídas y armamos refugios donde quepan todos. Aprendemos a mirar qué ofrece el monte sin cortar nada.',
   momentos:[['9:30','Recorremos el monte y buscamos ramas caídas.'],['10:15','Cada grupo elige un lugar y empieza a construir.'],['12:00','Visitamos los refugios de los demás.'],['12:30','Almuerzo a la sombra.']],
   llevar:'Ropa cómoda, calzado cerrado, guantes de jardín si tienen, gorro, agua y vianda.', clima:'Con viento fuerte se suspende y avisamos el día anterior.'},
  {id:'escondidas-en-el-palmar', proyecto:'palmas-y-pastos', nombre:'Escondidas en el palmar', tipo:'Juego libre', fecha:'2027-02-06', hora:'8:00 a 10:30', edades:[4,10], cupo:25, aporte:'A la gorra', foto:'palmar', punto:'Camino de tierra, frente al palmar',
   texto:'Pastos más altos que uno, palmeras para medir con abrazos y tiempo para jugar a lo que salga.',
   momentos:[['8:00','Llegamos con la fresca y acordamos hasta dónde ir.'],['8:30','Escondidas, carreras y juego libre.'],['10:00','Desayuno en el pasto y ronda de despedida.']],
   llevar:'Pantalón largo, calzado cerrado, gorro, protector solar, agua y algo para compartir.', clima:'Si llueve, pasamos al sábado siguiente.'},
  {id:'mirar-el-agua', proyecto:'canoa-chica', nombre:'Mirar el agua', tipo:'Explorar', fecha:'2027-02-13', hora:'7:30 a 10:30', edades:[8,13], cupo:12, aporte:'$12.000 por chico', foto:'arroyo-chico', punto:'Muelle del pueblo',
   texto:'Primero desde la orilla, después desde la canoa. Vamos despacio para ver qué se mueve abajo, arriba y alrededor.',
   momentos:[['7:30','Nos ponemos los chalecos y conocemos la canoa.'],['8:00','Salida por la laguna, en grupos con guía.'],['9:45','Dibujamos lo que vimos en un cuaderno compartido.']],
   llevar:'Ropa liviana, una muda, calzado que se pueda mojar, gorro y agua. Los chalecos los ponemos nosotros.', clima:'Con viento o tormenta no salimos al agua.'},
  {id:'fogon-de-cuentos', proyecto:'quebrachitos', nombre:'Fogón de cuentos', tipo:'De noche', fecha:'2027-02-20', hora:'19:00 a 21:30', edades:[5,12], cupo:30, aporte:'Gratis', foto:'fogon', punto:'Patio de la escuela rural',
   texto:'Las familias del monte cuentan historias alrededor del fuego y los chicos inventan las suyas.',
   momentos:[['19:00','Juntamos ramas secas y armamos la ronda.'],['19:45','Los adultos encienden el fogón.'],['20:00','Cuentos, adivinanzas y pan a las brasas.']],
   llevar:'Una manta, abrigo liviano, repelente y una historia para contar.', clima:'Si llueve, lo hacemos bajo techo, sin fuego.'},
  {id:'rastreadores-del-pastizal', proyecto:'pastizal-adentro', nombre:'Rastreadores del pastizal', tipo:'Explorar', fecha:'2027-02-28', hora:'9:00 a 12:00', edades:[6,12], cupo:20, aporte:'A la gorra', foto:'pastizal', punto:'Base del cerro',
   texto:'Buscamos plumas, cuevas, semillas y huellas entre los pastos de la sierra. Cada grupo arma su propio mapa.',
   momentos:[['9:00','Armamos grupos y repartimos lupas.'],['9:30','Salimos a rastrear por el pastizal.'],['11:15','Juntamos los hallazgos en un mapa grande.']],
   llevar:'Pantalón largo, calzado cerrado, gorro, protector solar, agua y una colación.', clima:'Si llueve, pasamos al domingo siguiente.'},
  {id:'sabado-de-isla', proyecto:'isla-de-juegos', nombre:'Sábado de isla', tipo:'Juego libre', fecha:'2027-03-06', hora:'10:00 a 16:00', edades:[4,9], cupo:16, aporte:'$15.000 por familia, con lancha', foto:'delta', punto:'Estación fluvial',
   texto:'Un día entero de muelle, agua marrón, sogas y árboles para trepar, con la lancha como parte del juego.',
   momentos:[['10:00','Salimos en lancha desde la estación.'],['11:00','Juego libre en la isla.'],['13:00','Almuerzo compartido.'],['15:15','Lancha de regreso.']],
   llevar:'Una muda, toalla, calzado que se pueda mojar, gorro, repelente, agua y vianda.', clima:'Con sudestada o tormenta se reprograma.'},
  {id:'barro-de-colores', proyecto:'yungas-chicas', nombre:'Barro de colores', tipo:'Construir', fecha:'2027-03-14', hora:'10:00 a 12:00', edades:[3,8], cupo:14, aporte:'A la gorra', foto:'plastilina', punto:'Plaza de Vaqueros',
   texto:'Juntamos tierras de distintos colores, las mezclamos con agua y amasamos animales, casas y lo que cada uno imagine.',
   momentos:[['10:00','Paseo corto para juntar tierras y hojas.'],['10:45','Amasamos y modelamos en ronda.'],['11:40','Muestra al sol y despedida.']],
   llevar:'Ropa que se pueda manchar, un trapo, gorro y agua.', clima:'Si llueve, lo hacemos en el salón de al lado.'}
];
