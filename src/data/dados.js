
const bruxos = [
    {
        id: 1,
        nome: "Harry Potter",
        casa: "Grifinória",
        ano: 7,
        varinha: "Azevinho e pena de fênix, 28cm",
        mascote: "Coruja (Edwiges)",
        patrono: "Cervo",
        especialidade: "Sobreviver a Voldemort 😎",
    },
    {
        id: 2,
        nome: "Hermione Granger",
        casa: "Grifinória",
        ano: 7,
        varinha: "Videira e fibra de coração de dragão, 27cm",
        mascote: "Gato (Bichento)",
        patrono: "Lontra",
        especialidade: "Saber tudo de tudo",
    },
    {
        id: 3,
        nome: "Ron Weasley",
        casa: "Grifinória",
        ano: 7,
        varinha: "Salgueiro e crina de unicórnio, 35cm",
        mascote: "Rato (Perebas)",
        patrono: "Terrier Jack Russell",
        especialidade: "Xadrez Bruxo",
    },
    {
        id: 4,
        nome: "Draco Malfoy",
        casa: "Sonserina",
        ano: 7,
        varinha: "Espinheiro e crina de unicórnio, 25cm",
        mascote: "Coruja (não nomeada)",
        patrono: "Desconhecido",
        especialidade: "Ser irritante",
    },
    {
        id: 5,
        nome: "Luna Lovegood",
        casa: "Corvinal",
        ano: 6,
        varinha: "Madeira de cerejeira e núcleo desconhecido",
        mascote: "Nenhum",
        patrono: "Lebre",
        especialidade: "Ver criaturas imaginárias (ou não) 👻",
    },
    {
        id: 6,
        nome: "Vasconcelo de itajuba",
        casa: "Corvinal",
        ano: 7,
        varinha: "Madeira de bétula e cristal azul",
        mascote: "Pombo",
        patrono: "Pombo",
        especialidade: "Herbologia",
    },
    {
        id: 7,
        nome: "Aedes aegypti",
        casa: "corvinal",
        ano: 8,
        varinha: "Peixe ",
        mascote: "Tubarão",
        patrono: "Leviatãm",
        especialidade: "Sonegar imposto"
    },
    {
        id: 8,
        nome: "Cleber",
        casa: "Grifinoria",
        ano: 7,
        varinha: "Cabo de arvor",
        mascote: "Vaca",
        patrono: "Lobo",
        especialidade: "criar sites pirata",
    },
    {
        id: 9,
        nome: "Van auger",
        casa: "sonserina",
        ano: 8,
        varinha: "Abajur pequeno",
        mascote: "CAPIVARA",
        patrono: "CAPIVARA",
        especialidade: "FALAR COM CAPIVARAS"
    },
    {
        id: 10,
        nome: "rosa",
        casa: "sonserina",
        ano: 10,
        varinha: " cajado de fogo cravejado com cristais vermelhos",
        mascote: "salamandra",
        patrono: "dragão",
        especialidade: "assasina em serie e especialista em todos tipos de arma",
    },
    {
        id: 11,
        nome: "Zuleika Trovão",
        casa: "Corvinal",
        ano: 6,
        varinha: "Pena de fênix com cabo de raio petrificado",
        mascote: "Coruja ninja",
        patrono: "Pantera negra",
        especialidade: "Hackear redes mágicas secretas"
    },
    {
        id: 12,
        nome: "Tonho da Lua",
        casa: "Lufa-Lufa",
        ano: 5,
        varinha: "Galho de goiabeira com essência de mel",
        mascote: "Galinha filosófica",
        patrono: "Tamanduá-bandeira",
        especialidade: "Falar com objetos inanimados (e eles respondem)"
    },
    {
        id: 13,
        nome: "Mirabel Sangrenta",
        casa: "Sonserina",
        ano: 9,
        varinha: "Espinho de dragão negro",
        mascote: "Corvo albino",
        patrono: "Serpente alada",
        especialidade: "Necromancia e manipulação de sombras"
    },
    {
        id: 14,
        nome: "Jubileu",
        casa: "Grifinória",
        ano: 7,
        varinha: "Madeira de baobá com dente de leão encantado",
        mascote: "Burro de carga mágico",
        patrono: "Hipopótamo",
        especialidade: "Criar feitiços inúteis, porém hilários"
    },
    {
        id: 15,
        nome: "Catarina Pixel",
        casa: "Corvinal",
        ano: 8,
        varinha: "Chip de computador fundido com cristal lunar",
        mascote: "Gato digital (projetado em holograma)",
        patrono: "Falcão-cibernético",
        especialidade: "Programar inteligências artificiais mágicas"
    }
];

const varinhas = [
    {
        id: 1,
        material: "Azevinho",
        núcleo: "Pena de Fênix",
        comprimento: "28cm"

    },
    {
        id: 2,
        material: "Videira",
        núcleo: "Fibra de Coração de Dragão",
        comprimento: "27cm"

    },
    {
        id: 3,
        material: "Salgueiro",
        núcleo: "Pelo de Unicórnio",
        comprimento: "35cm"

    },
    {
        id: 4,
        material: "Carvalho Inglês",
        núcleo: "Pelo de Testrálio",
        comprimento: "32cm"

    }
];

const animais = [
    {
        id: 1,
        nome: "Coruja",
        tipo: "Correio/Companhia"
    },
    {
        id: 2,
        nome: "Gato",
        tipo: "Companhia"
    },
    {
        id: 3,
        nome: "Sapo",
        tipo: "Companhia"
    },
    {
        id: 4,
        nome: "Rato",
        tipo: "Companhia"
    }
]

const pocoes = [
    {
        id: 1,
        nome: "polissuco",
        efeito: "Transforma na aparência de outra pessoa"
    },
    {
        id: 2,
        nome: "Felix Felicis",
        efeito: "Sorte temporária"
    },
    {
        id: 3,
        nome: "Amortentia",
        efeito: "Poção do amor"
    },
    {
        id: 4,
        nome : "Veritaserum",
        efeito: "Força a dizer a verdade"
    }
];

export default {bruxos, varinhas, animais, pocoes}