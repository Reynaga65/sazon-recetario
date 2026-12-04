// Datos del proyecto: edita CONFIG con los datos reales del equipo antes de entregar.
const CONFIG = {
  app: "Sazón",
  // Lista de integrantes (máximo 4). Cada uno debe hacer mínimo 2 commits reales.
  integrantes: [
    "Juan Manuel Ramos Reynaga"
  ],
  materia: "Desarrollo de Aplicaciones Web en la Nube y Móviles",
  profesor: "ZEUS EMANUEL GUTIERREZ COBIAN",
  calendario: "Ciclo escolar: 2026B"
};

const CATEGORIAS = ["Desayuno", "Plato fuerte", "Sopa", "Antojito", "Bebida", "Postre"];

// Recetas de ejemplo (datos simulados). Pueden agregarse más.
const RECETAS = [
  {
    id: "birria",
    nombre: "Birria de res",
    cat: "Plato fuerte",
    min: 180,
    porciones: 6,
    emoji: "🥘",
    ingredientes: [
      "1 kg de carne de res con hueso",
      "4 chiles guajillo",
      "2 chiles anchos",
      "4 dientes de ajo",
      "1 cucharadita de comino",
      "Sal y laurel al gusto"
    ],
    pasos: [
      "Hierve los chiles 10 minutos y lícualos con ajo y comino.",
      "Unta la carne con la salsa y deja reposar una hora.",
      "Cocina la carne en olla tapada a fuego bajo unos 150 minutos.",
      "Sirve con su caldo, cebolla, cilantro y limón."
    ]
  },
  {
    id: "torta-ahogada",
    nombre: "Torta ahogada",
    cat: "Antojito",
    min: 45,
    porciones: 4,
    emoji: "🥪",
    ingredientes: [
      "4 birotes",
      "500 g de carnitas",
      "6 jitomates",
      "4 chiles de árbol",
      "2 dientes de ajo",
      "Frijoles refritos"
    ],
    pasos: [
      "Licúa jitomate, ajo y sal; cuece la salsa 10 minutos.",
      "Prepara una salsa picante con los chiles de árbol y vinagre.",
      "Rellena los birotes con frijoles y carnitas.",
      "Báñalos con la salsa de jitomate y agrega la picante al gusto."
    ]
  },
  {
    id: "chilaquiles",
    nombre: "Chilaquiles verdes",
    cat: "Desayuno",
    min: 25,
    porciones: 2,
    emoji: "🍳",
    ingredientes: [
      "12 totopos",
      "6 tomates verdes",
      "2 chiles serranos",
      "Cilantro",
      "Crema y queso fresco",
      "1 huevo por persona (opcional)"
    ],
    pasos: [
      "Hierve los tomates con los chiles y lícualos con cilantro.",
      "Calienta la salsa y agrega los totopos 2 minutos.",
      "Sirve con crema, queso y huevo estrellado."
    ]
  },
  {
    id: "pozole",
    nombre: "Pozole rojo",
    cat: "Sopa",
    min: 150,
    porciones: 8,
    emoji: "🍲",
    ingredientes: [
      "1 kg de maíz cacahuazintle cocido",
      "700 g de cabeza de cerdo",
      "5 chiles guajillo",
      "Orégano",
      "Lechuga, rábano y limón"
    ],
    pasos: [
      "Cuece la carne con ajo y cebolla hasta que suavice.",
      "Agrega el maíz y la salsa de chiles colada.",
      "Hierve 30 minutos más con orégano.",
      "Sirve con lechuga, rábano y limón."
    ]
  },
  {
    id: "guacamole",
    nombre: "Guacamole",
    cat: "Antojito",
    min: 10,
    porciones: 4,
    emoji: "🥑",
    ingredientes: [
      "3 aguacates maduros",
      "1/2 cebolla",
      "1 jitomate",
      "Cilantro",
      "1 limón",
      "Sal"
    ],
    pasos: [
      "Machaca los aguacates con un tenedor.",
      "Pica cebolla, jitomate y cilantro.",
      "Mezcla todo con el jugo de limón y sal."
    ]
  },
  {
    id: "jamaica",
    nombre: "Agua de jamaica",
    cat: "Bebida",
    min: 20,
    porciones: 6,
    emoji: "🥤",
    ingredientes: [
      "1 taza de flor de jamaica",
      "2 litros de agua",
      "1/2 taza de azúcar",
      "Hielo"
    ],
    pasos: [
      "Hierve la jamaica en un litro de agua 10 minutos.",
      "Cuela, agrega el azúcar y el resto del agua fría.",
      "Sirve con hielo."
    ]
  },
  {
    id: "arroz-con-leche",
    nombre: "Arroz con leche",
    cat: "Postre",
    min: 50,
    porciones: 6,
    emoji: "🍚",
    ingredientes: [
      "1 taza de arroz",
      "1 litro de leche",
      "1 raja de canela",
      "3/4 taza de azúcar",
      "Pasitas (opcional)"
    ],
    pasos: [
      "Cuece el arroz en agua con canela hasta que esté suave.",
      "Agrega la leche y el azúcar; cocina a fuego bajo moviendo seguido.",
      "Retira cuando espese y sirve tibio o frío."
    ]
  },
  {
    id: "tacos-al-pastor",
    nombre: "Tacos al pastor",
    cat: "Antojito",
    min: 90,
    porciones: 8,
    emoji: "🌮",
    ingredientes: [
      "1 kg de carne de cerdo (pierna o lomo)",
      "3 chiles guajillo",
      "2 chiles anchos",
      "1/2 piña",
      "Cebolla, cilantro y limón",
      "Tortillas de maíz"
    ],
    pasos: [
      "Marina la carne con la salsa de chiles, ajo, especias y un poco de piña.",
      "Cocina a la plancha o en sartén hasta dorar.",
      "Corta en trozos pequeños y sirve en tortilla con piña, cebolla y cilantro."
    ]
  },
  {
    id: "mole-poblano",
    nombre: "Mole poblano (versión sencilla)",
    cat: "Plato fuerte",
    min: 120,
    porciones: 8,
    emoji: "🍗",
    ingredientes: [
      "1 pollo entero en piezas",
      "3 chiles mulato",
      "3 chiles ancho",
      "2 chiles pasilla",
      "Chocolate de mesa",
      "Ajonjolí, almendras y especias al gusto"
    ],
    pasos: [
      "Tuesta y remoja los chiles, luego lícualos con los ingredientes secos.",
      "Fríe la salsa y agrega caldo de pollo y el chocolate.",
      "Cocina a fuego bajo 40-50 minutos hasta espesar.",
      "Sirve sobre el pollo cocido con arroz y ajonjolí."
    ]
  }
];
