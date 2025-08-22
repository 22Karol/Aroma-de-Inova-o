"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Coffee,
  Snowflake,
  Cookie,
  Sandwich,
  Star,
  Leaf,
  ShoppingCart,
  Plus,
  Minus,
  X,
  MapPin,
  Phone,
  Clock,
  Instagram,
  WheatIcon,
  MilkIcon,
  SproutIcon,
  CreditCard,
  Smartphone,
  Store,
  Check,
  Truck,
  Calendar,
  ArrowLeft,
  Package,
  MessageSquare,
} from "lucide-react"
import Image from "next/image"

const menuCategories = [
  {
    id: "cafes-classicos",
    title: "Cafés Clássicos",
    icon: Coffee,
    items: [
      {
        name: "Espresso",
        description:
          "Café puro e intenso extraído sob pressão perfeita. Nosso blend exclusivo de grãos arábica do Sul de Minas resulta em uma bebida encorpada com crema dourada persistente. Ideal para quem aprecia a essência pura do café, com amargor equilibrado e final prolongado.",
        origin: "Grãos do Sul de Minas",
        notes: "Notas de chocolate amargo e caramelo",
        roast: "Torra média",
        price: "R$ 9",
        size: "30ml",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop",
        allergens: ["lactose-free", "strong-coffee"],
      },
      {
        name: "Cappuccino",
        description:
          "A harmonia perfeita entre espresso intenso e leite vaporizado cremoso. Preparado com técnica italiana tradicional, coroado com espuma de leite sedosa e polvilhado com cacau em pó. A temperatura ideal realça os aromas e proporciona uma experiência reconfortante a cada gole.",
        price: "R$ 14",
        size: "180ml",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
      {
        name: "Latte",
        description:
          "Bebida suave e aveludada que combina espresso duplo com generosa quantidade de leite vaporizado. Finalizado com arte latte personalizada, criando uma experiência visual única. O sabor equilibrado torna esta bebida perfeita para qualquer momento do dia, especialmente para quem prefere cafés mais suaves.",
        price: "R$ 14",
        size: "240ml",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
      {
        name: "Mocha",
        description:
          "Indulgente fusão de espresso encorpado com chocolate belga 70% cacau e leite cremoso vaporizado. Finalizado com chantilly artesanal e raspas de chocolate. Uma sobremesa líquida que desperta os sentidos, combinando a intensidade do café com a doçura sedutora do chocolate premium.",
        price: "R$ 16",
        size: "240ml",
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Café Gelado",
        description:
          "Refrescante versão do nosso espresso clássico, servido com gelo e leite gelado. Preparado com extração a frio para preservar os sabores mais delicados e reduzir a acidez. Perfeito para dias quentes, mantém toda a complexidade do café com a refrescância que você precisa.",
        price: "R$ 12",
        size: "300ml",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
      {
        name: "Flat White",
        description:
          "Café australiano com duplo espresso e microespuma de leite vaporizado. Textura aveludada e sabor intenso do café, com proporção perfeita entre café e leite. Servido em xícara menor que o latte, concentrando os sabores. Ideal para quem busca intensidade com cremosidade.",
        origin: "Técnica australiana tradicional",
        notes: "Sabor intenso com textura sedosa",
        price: "R$ 15",
        size: "160ml",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop",
        allergens: ["milk", "strong-coffee"],
      },
      {
        name: "Macchiato",
        description:
          "Espresso 'manchado' com uma colherada de espuma de leite quente. Bebida tradicional italiana que preserva a intensidade do café com apenas um toque de suavidade láctea. Servido em xícara pequena, é perfeito para quem quer saborear o café puro com um leve contraste cremoso.",
        price: "R$ 11",
        size: "60ml",
        image: "https://images.unsplash.com/photo-1497636577773-f1231844b336?w=400&h=300&fit=crop",
        allergens: ["milk", "strong-coffee"],
      },
      {
        name: "Affogato",
        description:
          "Sobremesa italiana que combina espresso quente despejado sobre sorvete de baunilha artesanal. O contraste entre o café amargo e quente com o sorvete doce e gelado cria uma experiência sensorial única. Servido imediatamente para apreciar o derretimento gradual do sorvete.",
        price: "R$ 18",
        size: "120ml",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
    ],
  },
  {
    id: "bebidas-geladas",
    title: "Bebidas Geladas & Especiais",
    icon: Snowflake,
    items: [
      {
        name: "Frappé Clássico",
        description:
          "Bebida cremosa e refrescante preparada com café espresso, leite integral, gelo e um toque de açúcar mascavo. Batido até atingir a consistência perfeita e finalizado com chantilly caseiro. A textura aveludada e o sabor equilibrado fazem desta bebida a escolha ideal para momentos de prazer.",
        price: "R$ 18",
        size: "400ml",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
      {
        name: "Chai Gelado",
        description:
          "Exótica mistura de chá preto indiano com especiarias aromáticas: cardamomo, canela, gengibre, cravo e anis estrelado. Servido gelado com leite de coco cremoso e adoçado com mel orgânico. Uma viagem sensorial que aquece o coração mesmo sendo gelado, perfeito para adventureiros do paladar.",
        price: "R$ 16",
        size: "350ml",
        image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop",
        allergens: ["vegan", "lactose-free"],
      },
      {
        name: "Suco Natural",
        description:
          "Sucos 100% naturais extraídos na hora de frutas selecionadas: laranja pêra doce, abacaxi pérola ou limão siciliano. Sem adição de açúcar, conservantes ou corantes artificiais. Rico em vitaminas e minerais, oferece o sabor autêntico da fruta com toda sua frescura e propriedades nutritivas.",
        price: "R$ 12",
        size: "300ml",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop",
        allergens: ["vegan", "lactose-free"],
      },
      {
        name: "Cold Brew",
        description:
          "Método de extração lenta e a frio durante 12 horas, utilizando grãos especiais do Cerrado brasileiro. Processo que resulta em bebida naturalmente doce, com baixa acidez e sabor complexo. Servido puro ou com gelo, revela notas frutadas e florais únicas, proporcionando experiência refinada aos apreciadores.",
        origin: "Grãos especiais do Cerrado",
        notes: "Notas de frutas vermelhas e mel",
        price: "R$ 15",
        size: "250ml",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
        allergens: ["lactose-free"],
      },
      {
        name: "Matcha Latte Gelado",
        description:
          "Bebida japonesa refrescante com matcha premium importado do Japão, leite de amêndoas cremoso e um toque de mel de acácia. Rico em antioxidantes e com sabor herbáceo único. A cor verde vibrante e o sabor terroso proporcionam uma experiência zen e energizante.",
        price: "R$ 17",
        size: "300ml",
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=300&fit=crop",
        allergens: ["vegan", "lactose-free"],
      },
      {
        name: "Bubble Tea",
        description:
          "Bebida taiwanesa com chá preto aromático, leite cremoso e as famosas pérolas de tapioca (boba) que estouram na boca. Servido gelado com canudo especial para as pérolas. Sabores disponíveis: taro, morango ou chocolate. Uma experiência divertida e saborosa que conquista todos os idades.",
        price: "R$ 19",
        size: "450ml",
        image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
      {
        name: "Limonada Suíça",
        description:
          "Refrescante limonada preparada com limões sicilianos frescos, leite condensado cremoso e gelo. A combinação do cítrico com o doce lácteo cria um sabor único e viciante. Servida bem gelada com rodelas de limão e hortelã fresca. Perfeita para dias quentes e momentos de descontração.",
        price: "R$ 13",
        size: "350ml",
        image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
    ],
  },
  {
    id: "doces-artesanais",
    title: "Doces Artesanais",
    icon: Cookie,
    items: [
      {
        name: "Brownie da Casa",
        description:
          "Brownie artesanal com textura úmida e sabor intenso, preparado com chocolate belga 70% cacau e nozes pecã torradas. Massa densa e fudgy, assada no ponto exato para manter o centro cremoso. Acompanha uma pitada de flor de sal que realça o sabor do chocolate. Irresistível para os amantes de chocolate.",
        price: "R$ 14",
        size: "120g",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Bolo de Cenoura",
        description:
          "Receita tradicional da vovó com cenouras frescas raladas na massa, resultando em textura macia e sabor caseiro autêntico. Cobertura cremosa de chocolate amargo 60% cacau, aplicada ainda morna para criar aquela casquinha brilhante. Cada fatia traz memórias afetivas e o conforto dos doces de família.",
        price: "R$ 11",
        size: "150g",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Cheesecake",
        description:
          "Sobremesa cremosa e sofisticada com base crocante de biscoito e recheio de cream cheese premium. Textura sedosa e sabor equilibrado entre doce e levemente ácido. Cobertura de calda de frutas vermelhas frescas (morango, framboesa e mirtilo) que adiciona frescor e contraste visual deslumbrante.",
        price: "R$ 18",
        size: "140g",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Cookie GIGANTE",
        description:
          "Cookie artesanal de proporções generosas, com massa amanteigada e crocante por fora, macia por dentro. Recheado com Nutella cremosa e pedaços de chocolate meio amargo que derretem na boca. Assado diariamente em pequenos lotes, garantindo frescor e qualidade. Perfeito para compartilhar ou não!",
        price: "R$ 15",
        size: "200g",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Tiramisu Artesanal",
        description:
          "Clássico italiano com camadas de biscoito champagne embebido em café espresso, creme mascarpone sedoso e cacau em pó polvilhado. Preparado com receita tradicional e descanso de 24 horas para desenvolver todos os sabores. Textura cremosa e sabor equilibrado entre doce e amargo.",
        price: "R$ 20",
        size: "130g",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Torta de Limão",
        description:
          "Torta com massa quebrada crocante, recheio cremoso de limão siciliano e merengue dourado maçaricado. O contraste entre a acidez refrescante do limão e a doçura do merengue cria uma sobremesa equilibrada e sofisticada. Finalizada com raspas de limão e hortelã fresca.",
        price: "R$ 16",
        size: "160g",
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Macarons Franceses",
        description:
          "Delicados macarons franceses com casquinha crocante e recheio cremoso. Sabores disponíveis: chocolate, baunilha, morango, pistache e café. Preparados com técnica francesa tradicional, resultando em textura perfeita e sabores intensos. Vendidos em caixinha com 6 unidades sortidas.",
        price: "R$ 22",
        size: "6 unidades",
        image: "https://images.unsplash.com/photo-1558312657-b2dead03d494?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
    ],
  },
  {
    id: "salgados-lanches",
    title: "Salgados & Lanches",
    icon: Sandwich,
    items: [
      {
        name: "Croissant de Queijo",
        description:
          "Autêntico croissant francês com massa folhada artesanal, preparada com técnica tradicional de laminação. Recheado com queijo minas artesanal curado, que derrete criando textura cremosa contrastante com a crocância da massa. Assado até dourar, resultando em camadas delicadas e sabor amanteigado irresistível.",
        price: "R$ 12",
        size: "80g",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&auto=format",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Quiche de Alho Poró",
        description:
          "Quiche francesa com massa quebrada crocante e recheio cremoso de ovos frescos, creme de leite e alho poró refogado com manteiga. Textura sedosa e sabor delicado, servida aquecida para realçar os aromas. Acompanha mix de folhas verdes temperadas com vinagrete de ervas finas.",
        price: "R$ 14",
        size: "180g",
        image: "https://images.unsplash.com/photo-1619096252214-ef06c45683e3?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Pão de Queijo Artesanal",
        description:
          "Receita mineira tradicional com polvilho doce e azedo, queijo minas curado ralado na hora e ovos caipiras. Massa elástica e sabor marcante do queijo, com textura característica: crocante por fora e macio por dentro. Naturalmente sem glúten, assado em pequenos lotes para garantir frescor.",
        price: "R$ 7",
        size: "50g",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten-free"],
      },
      {
        name: "Sanduíche Natural",
        description:
          "Opção saudável em pão integral artesanal com sementes. Versão tradicional: peito de frango desfiado temperado com ervas, alface americana, tomate cereja e maionese caseira. Versão vegana: homus de grão-de-bico com tahine, cenoura ralada, rúcula e tomate seco. Ambas nutritivas e saborosas.",
        price: "R$ 16",
        size: "220g",
        image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=400&h=300",
        allergens: ["gluten"],
      },
      {
        name: "Wrap Mediterrâneo",
        description:
          "Tortilla integral recheada com homus cremoso, queijo feta, azeitonas kalamata, tomate cereja, pepino, cebola roxa e rúcula fresca. Temperado com azeite extra virgem e orégano. Sabores frescos e mediterrâneos em uma opção prática e nutritiva.",
        price: "R$ 17",
        size: "250g",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
      {
        name: "Focaccia Italiana",
        description:
          "Pão italiano artesanal com massa aerada e crocante, coberto com azeite extra virgem, alecrim fresco, tomate cereja e flor de sal. Assado em forno a lenha para desenvolver sabores únicos. Pode ser servido simples ou recheado com presunto parma e mussarela de búfala.",
        price: "R$ 15",
        size: "150g",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=300&fit=crop",
        allergens: ["gluten"],
      },
      {
        name: "Empada Gourmet",
        description:
          "Empada artesanal com massa amanteigada e recheios especiais: frango com catupiry, camarão com cream cheese ou palmito com queijo. Massa crocante e recheio cremoso, assada até dourar. Receita familiar que combina tradição com ingredientes premium.",
        price: "R$ 13",
        size: "90g",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
        allergens: ["milk", "gluten"],
      },
    ],
  },
  {
    id: "especiais-casa",
    title: 'Especiais da Casa - "Aroma Exclusivo"',
    icon: Star,
    items: [
      {
        name: "Café do Mês - Catuaí Amarelo",
        description:
          "Edição limitada de grão especial da variedade Catuaí Amarelo, cultivado na Fazenda Santa Ines em altitude de 1.200m. Processo de fermentação controlada e secagem ao sol realçam características únicas. Torra artesanal realizada em nosso laboratório, resultando em perfil sensorial complexo e equilibrado. Uma experiência única para conhecedores.",
        origin: "Fazenda Santa Ines - Sul de Minas",
        notes: "Notas de chocolate ao leite, caramelo e amêndoas",
        roast: "Torra média-clara",
        price: "R$ 19",
        special: true,
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=300&fit=crop",
        allergens: ["lactose-free"],
      },
      {
        name: "Café Invertido",
        description:
          "Criação exclusiva da casa que desafia a gravidade e surpreende o paladar. Leite vaporizado na base do copo, seguido por espresso duplo que flutua delicadamente na superfície, criando camadas visuais impressionantes. Técnica especial de densidade permite que os sabores se misturem gradualmente a cada gole.",
        price: "R$ 16",
        special: true,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
        allergens: ["milk"],
      },
      {
        name: "Latte de Lavanda",
        description:
          "Bebida aromática e relaxante que combina espresso suave com leite vaporizado infusionado com essência natural de lavanda francesa. Adoçado com mel de flores silvestres que complementa perfeitamente o perfil floral. Finalizado com pétalas de lavanda comestíveis. Uma experiência sensorial que acalma e desperta os sentidos simultaneamente.",
        price: "R$ 19",
        special: true,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk"],
      },
    ],
  },
  {
    id: "opcoes-saudaveis",
    title: "Opções Saudáveis / Veganas",
    icon: Leaf,
    items: [
      {
        name: "Smoothie Verde",
        description:
          "Poderoso blend detox com couve orgânica, abacaxi doce, maçã verde, gengibre fresco e água de coco natural. Rico em vitaminas A, C, K e minerais essenciais. Sabor refrescante e levemente picante do gengibre, equilibrado pela doçura natural das frutas. Ideal para energizar o corpo e mente de forma saudável.",
        price: "R$ 15",
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop",
        allergens: ["vegan", "lactose-free"],
      },
      {
        name: "Bolo Vegano de Chocolate",
        description:
          "Bolo 100% vegetal preparado com cacau em pó premium, farinha de amêndoas, leite de aveia e adoçado com tâmaras. Sem glúten, lactose ou ingredientes de origem animal, mas com todo o sabor e textura de um bolo tradicional. Cobertura de ganache vegana com chocolate 70% cacau e leite de coco.",
        price: "R$ 13",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        allergens: ["vegan"],
      },
      {
        name: "Sanduíche Vegano",
        description:
          "Pão integral artesanal com homus cremoso de grão-de-bico temperado com tahine, limão e cominho. Recheado com cenoura roxa ralada, rúcula fresca, tomate seco italiano e brotos de alfalfa. Combinação nutritiva e saborosa que prova que alimentação vegana pode ser deliciosa e satisfatória.",
        price: "R$ 16",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        allergens: ["vegan"],
      },
      {
        name: "Açaí Bowl",
        description:
          "Açaí orgânico batido com banana e guaraná natural, servido em tigela e coberto com granola artesanal, frutas frescas (morango, banana, kiwi), coco ralado e mel. Rico em antioxidantes e energia natural. Opção nutritiva e refrescante que combina sabor e saúde.",
        price: "R$ 18",
        image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop",
        allergens: ["vegan"],
      },
      {
        name: "Chia Pudding",
        description:
          "Pudim de chia preparado com leite de coco, sementes de chia orgânicas e adoçado com agave. Deixado descansar por 12 horas para desenvolver textura cremosa. Coberto com frutas vermelhas frescas, castanhas e um fio de mel. Rico em ômega-3, fibras e proteínas vegetais.",
        price: "R$ 14",
        image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400&h=300&fit=crop",
        allergens: ["vegan"],
      },
    ],
  },
]

const combos = [
  {
    name: "Café + Brownie",
    description:
      "Combinação perfeita entre nosso espresso encorpado e o brownie da casa com chocolate belga. O amargor equilibrado do café realça a doçura intensa do brownie, criando harmonia de sabores que desperta todos os sentidos. Ideal para uma pausa indulgente.",
    price: "R$ 20",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
    allergens: ["milk", "gluten"],
  },
  {
    name: "Latte + Sanduíche Natural",
    description:
      "Dupla saudável e equilibrada: latte cremoso com arte personalizada acompanhado de sanduíche natural em pão integral. Combinação nutritiva que oferece energia sustentada, perfeita para almoços leves ou lanches da tarde que nutrem corpo e alma.",
    price: "R$ 26",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    allergens: ["milk", "gluten"],
  },
  {
    name: "Combo Matinal (até 11h)",
    description:
      "Café da manhã completo e econômico: pão de queijo artesanal quentinho, suco natural da fruta de sua escolha e café pequeno preparado na hora. Combinação tradicional brasileira que oferece energia e sabor para começar o dia com o pé direito.",
    price: "R$ 19",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop",
    allergens: ["milk"],
  },
  {
    name: "Combo Doce",
    description:
      "Indulgência completa: cappuccino cremoso com arte latte acompanhado de tiramisu artesanal e macarons franceses (2 unidades). Perfeito para momentos especiais ou para compartilhar. Uma experiência gastronômica sofisticada que combina tradição italiana e francesa.",
    price: "R$ 35",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
    allergens: ["milk", "gluten"],
  },
  {
    name: "Combo Saudável",
    description:
      "Opção nutritiva e energizante: smoothie verde detox, açaí bowl com frutas frescas e chia pudding. Rico em vitaminas, antioxidantes e fibras. Ideal para quem busca alimentação saudável sem abrir mão do sabor. Perfeito para o pós-treino ou café da manhã nutritivo.",
    price: "R$ 32",
    image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400&h=300&fit=crop",
    allergens: ["vegan"],
  },
]

const testimonials = [
  {
    text: "O melhor café da região! O atendimento é excepcional e o ambiente é acolhedor.",
    author: "Maria Silva",
    rating: 5,
  },
  {
    text: "Adoro o Café do Mês! Sempre uma surpresa deliciosa. Recomendo muito!",
    author: "João Santos",
    rating: 5,
  },
  {
    text: "Opções veganas incríveis! Finalmente um lugar que se preocupa com todos.",
    author: "Ana Costa",
    rating: 5,
  },
]

interface CartItem {
  id: string
  name: string
  price: string
  quantity: number
  image: string
}

export default function Menu() {
  const [order, setOrder] = useState<CartItem[]>([])
  const [isOrderOpen, setIsOrderOpen] = useState(false)
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<string>("")
  const [deliveryOption, setDeliveryOption] = useState<string>("")
  const [address, setAddress] = useState({
    street: "",
    number: "",
    complement: "",
  })
  const [isReservationOpen, setIsReservationOpen] = useState(false)
  const [selectedMeetingType, setSelectedMeetingType] = useState<string>("")
  const [reservationData, setReservationData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    specialRequests: "",
  })
  const [isBulkOrderOpen, setIsBulkOrderOpen] = useState(false)
  const [bulkOrderData, setBulkOrderData] = useState({
    eventType: "",
    eventDate: "",
    eventTime: "",
    guestCount: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    items: "",
    specialRequests: "",
  })
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)
  const [feedbackData, setFeedbackData] = useState({
    name: "",
    rating: 5,
    comment: "",
    email: "",
  })

  const addToOrder = (item: any, categoryId: string, isCombo = false) => {
    const itemId = isCombo ? `combo-${item.name}` : `${categoryId}-${item.name}`
    const existingItem = order.find((orderItem) => orderItem.id === itemId)

    if (existingItem) {
      setOrder(
        order.map((orderItem) =>
          orderItem.id === itemId ? { ...orderItem, quantity: orderItem.quantity + 1 } : orderItem,
        ),
      )
    } else {
      setOrder([
        ...order,
        {
          id: itemId,
          name: item.name,
          price: item.price,
          quantity: 1,
          image: item.image || "/placeholder.svg",
        },
      ])
    }
  }

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setOrder(order.filter((item) => item.id !== id))
    } else {
      setOrder(order.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const getSubtotal = () => {
    return order.reduce((total, item) => {
      const price = Number.parseFloat(item.price.replace("R$ ", "").replace(",", "."))
      return total + price * item.quantity
    }, 0)
  }

  const getTotal = () => {
    const itemsTotal = getSubtotal()

    const deliveryFee = deliveryOption === "delivery" ? 10.0 : 0
    return itemsTotal + deliveryFee
  }

  const getTotalItems = () => {
    return order.reduce((total, item) => total + item.quantity, 0)
  }

  const clearOrder = () => {
    setOrder([])
    setIsPaymentOpen(false)
    setPaymentMethod("")
    setDeliveryOption("")
    setAddress({ street: "", number: "", complement: "" })
  }

  const handlePayment = (method: string) => {
    setPaymentMethod(method)
  }

  const confirmOrder = () => {
    alert(
      `Pedido confirmado!\n\nForma de pagamento: ${paymentMethod}\nEntrega: ${
        deliveryOption === "delivery" ? `Rua ${address.street}, ${address.number}` : "Retirada no balcão"
      }`,
    )
    clearOrder()
    setIsOrderOpen(false)
  }

  const handleBulkOrderSubmit = () => {
    alert(
      `Encomenda recebida!\n\nTipo: ${bulkOrderData.eventType}\nData: ${bulkOrderData.eventDate}\nHorário: ${bulkOrderData.eventTime}\nConvidados: ${bulkOrderData.guestCount}\nContato: ${bulkOrderData.contactName}\nTelefone: ${bulkOrderData.contactPhone}\nEmail: ${bulkOrderData.contactEmail}\n\nEntraremos em contato em até 24 horas para confirmar os detalhes e valores.`,
    )
    setIsBulkOrderOpen(false)
    setBulkOrderData({
      eventType: "",
      eventDate: "",
      eventTime: "",
      guestCount: "",
      contactName: "",
      contactPhone: "",
      contactEmail: "",
      items: "",
      specialRequests: "",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige via-cream to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-dark-brown via-caramel/80 to-dark-brown backdrop-blur-sm border-b border-gold/30 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-6">
          <div className="text-center">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-beige mb-2">Aroma de Inovação</h1>
            <p className="text-beige/90 text-sm sm:text-lg mb-4 font-sans px-2">
              Explore sabores, descubra novidades e viva a experiência completa
            </p>

            <div className="max-w-2xl mx-auto mb-4 sm:mb-6 px-2">
              <p className="text-xs sm:text-sm text-beige/80 italic font-sans">
                "Aroma de Inovação nasceu com o propósito de reinventar a experiência do café. Com grãos selecionados,
                ambiente acolhedor e um toque criativo em cada receita, queremos que cada visita seja memorável."
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 sm:gap-4 mt-4 sm:mt-6 px-2">
              <Button
                onClick={() => setIsBulkOrderOpen(true)}
                className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-700 hover:from-purple-700 hover:via-purple-600 hover:to-purple-800 text-white font-black text-sm sm:text-lg px-4 sm:px-6 py-3 sm:py-3 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-purple-400/50 hover:border-purple-400 rounded-xl transform hover:scale-105 w-full sm:w-auto"
                size="lg"
              >
                <Package className="h-4 w-4 sm:h-5 sm:w-5 mr-2 drop-shadow-lg" />
                <span className="drop-shadow-lg">Encomendas</span>
              </Button>

              <Button
                onClick={() => setIsReservationOpen(true)}
                className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 text-white font-black text-sm sm:text-lg px-4 sm:px-6 py-3 sm:py-3 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-orange-400/50 hover:border-orange-400 rounded-xl transform hover:scale-105 w-full sm:w-auto"
                size="lg"
              >
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 mr-2 drop-shadow-lg" />
                <span className="drop-shadow-lg">Agendar Mesa</span>
              </Button>

              <Button
                onClick={() => setIsFeedbackOpen(true)}
                className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 hover:from-teal-700 hover:via-teal-600 hover:to-cyan-600 text-white font-black text-sm sm:text-lg px-4 sm:px-6 py-3 sm:py-3 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-teal-400/50 hover:border-teal-400 rounded-xl transform hover:scale-105 w-full sm:w-auto"
                size="lg"
              >
                <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5 mr-2 drop-shadow-lg" />
                <span className="drop-shadow-lg">Deixe sua Opinião</span>
              </Button>

              <Button
                onClick={() => setIsOrderOpen(true)}
                className={`bg-gradient-to-r from-gold via-gold/90 to-caramel hover:from-gold hover:via-gold hover:to-caramel/80 text-dark-brown font-black text-sm sm:text-lg px-4 sm:px-6 py-3 sm:py-3 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-gold/50 hover:border-gold rounded-xl transform hover:scale-105 w-full sm:w-auto ${
                  getTotalItems() > 0 ? "animate-pulse ring-4 ring-gold/30" : ""
                }`}
                size="lg"
              >
                <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5 mr-2 drop-shadow-lg" />
                <span className="drop-shadow-lg">Pedido ({getTotalItems()})</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Content */}
      <main className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="space-y-8 sm:space-y-12">
          {menuCategories.map((category) => {
            const IconComponent = category.icon
            return (
              <section key={category.id} className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-3 mb-4 sm:mb-6 px-2">
                  <div className="p-2 sm:p-3 bg-gradient-to-br from-gold/20 to-gold/10 rounded-xl border border-gold/30">
                    <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 text-gold" />
                  </div>
                  <h2 className="text-xl sm:text-3xl font-serif font-bold text-dark-brown">{category.title}</h2>
                </div>

                <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item, index) => (
                    <Card
                      key={index}
                      className="hover:shadow-xl transition-all duration-300 bg-white/98 backdrop-blur-sm overflow-hidden group border border-caramel/20"
                    >
                      <div className="relative h-40 sm:h-48 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {item.special && (
                          <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                            <Badge className="bg-gold text-dark-brown font-semibold shadow-md">Especial</Badge>
                          </div>
                        )}
                      </div>

                      <CardContent className="p-3 sm:p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-serif font-semibold text-base sm:text-lg text-dark-brown pr-2">
                            {item.name}
                          </h3>
                          <div className="flex gap-1 flex-shrink-0">
                            {item.allergens?.map((allergen, idx) => (
                              <AllergenIcon key={idx} type={allergen} />
                            ))}
                          </div>
                        </div>
                        <p className="text-dark-brown/60 text-xs sm:text-sm mb-3 leading-relaxed font-sans">
                          {item.description}
                        </p>

                        {(item.origin || item.notes || item.roast) && (
                          <div className="text-xs text-dark-brown/50 mb-3 space-y-1 font-sans">
                            {item.origin && (
                              <p>
                                <strong className="text-gold">Origem:</strong> {item.origin}
                              </p>
                            )}
                            {item.notes && (
                              <p>
                                <strong className="text-gold">Notas:</strong> {item.notes}
                              </p>
                            )}
                            {item.roast && (
                              <p>
                                <strong className="text-gold">Torra:</strong> {item.roast}
                              </p>
                            )}
                          </div>
                        )}

                        <div className="flex justify-between items-center gap-2">
                          <span className="text-lg sm:text-xl font-bold text-gold font-serif">{item.price}</span>
                          <Button
                            onClick={() => addToOrder(item, category.id)}
                            size="lg"
                            className={`${getButtonColor(category.id)} text-white font-black text-sm sm:text-xl px-4 sm:px-8 py-3 sm:py-4 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 rounded-xl transform hover:scale-110 hover:rotate-1 min-h-[44px]`}
                          >
                            <Plus className="h-4 w-4 sm:h-6 sm:w-6 mr-1 sm:mr-3 drop-shadow-lg" />
                            <span className="drop-shadow-lg">Adicionar</span>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )
          })}

          {/* Combos Section */}
          <section className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3 mb-4 sm:mb-6 px-2">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-gold/20 to-gold/10 rounded-xl border border-gold/30">
                <Star className="h-5 w-5 sm:h-6 sm:w-6 text-gold" />
              </div>
              <h2 className="text-xl sm:text-3xl font-serif font-bold text-dark-brown">Combos & Promoções</h2>
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {combos.map((combo, index) => (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-gold/5 to-gold/10 border-gold/30 overflow-hidden group"
                >
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <Image
                      src={combo.image || "/placeholder.svg"}
                      alt={combo.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                      <Badge variant="outline" className="border-gold text-gold bg-white/90 font-semibold">
                        Combo
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-3 sm:p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif font-semibold text-base sm:text-lg text-dark-brown pr-2">
                        {combo.name}
                      </h3>
                      <div className="flex gap-1 flex-shrink-0">
                        {combo.allergens?.map((allergen, idx) => (
                          <AllergenIcon key={idx} type={allergen} />
                        ))}
                      </div>
                    </div>
                    <p className="text-dark-brown/60 text-xs sm:text-sm mb-3 leading-relaxed font-sans">
                      {combo.description}
                    </p>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-lg sm:text-xl font-bold text-gold font-serif">{combo.price}</span>
                      <Button
                        onClick={() => addToOrder(combo, "combos", true)}
                        size="lg"
                        className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-400 hover:from-indigo-700 hover:via-indigo-600 hover:to-indigo-500 text-white font-black text-sm sm:text-xl px-4 sm:px-8 py-3 sm:py-4 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-indigo-400 hover:border-indigo-300 rounded-xl transform hover:scale-110 hover:rotate-1 min-h-[44px]"
                      >
                        <Plus className="h-4 w-4 sm:h-6 sm:w-6 mr-1 sm:mr-3 drop-shadow-lg" />
                        <span className="drop-shadow-lg">Adicionar</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="space-y-4 sm:space-y-6">
            <div className="text-center">
              <h2 className="text-xl sm:text-3xl font-serif font-bold text-dark-brown mb-4 sm:mb-6">
                O que nossos clientes dizem
              </h2>
              <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-3">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="bg-white/98 backdrop-blur-sm border border-caramel/20">
                    <CardContent className="p-3 sm:p-6 text-center">
                      <div className="flex justify-center mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 fill-gold text-gold" />
                        ))}
                      </div>
                      <p className="text-dark-brown/60 italic mb-3 font-sans">"{testimonial.text}"</p>
                      <p className="font-serif font-semibold text-dark-brown">- {testimonial.author}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-12 sm:mt-16 py-6 sm:py-8 border-t border-caramel/30">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div>
              <div className="flex justify-center items-center gap-2 mb-4">
                <Coffee className="h-5 w-5 text-gold" />
                <span className="text-lg font-serif font-semibold text-dark-brown">Aroma de Inovação</span>
              </div>
              <p className="text-dark-brown/60 text-sm font-sans px-4 sm:px-0">
                Reinventando a experiência do café com grãos selecionados e receitas criativas.
              </p>
            </div>

            <div>
              <h3 className="font-serif font-semibold text-dark-brown mb-3">Contato</h3>
              <div className="space-y-2 text-sm text-dark-brown/60 font-sans">
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="h-4 w-4 text-gold" />
                  <span>Rua das Flores, 123 - Centro</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Phone className="h-4 w-4 text-gold" />
                  <span>(11) 99999-9999</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Instagram className="h-4 w-4 text-gold" />
                  <span>@aromadeinovacao</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif font-semibold text-dark-brown mb-3">Funcionamento</h3>
              <div className="space-y-1 text-sm text-dark-brown/60 font-sans">
                <div className="flex items-center justify-center gap-2">
                  <Clock className="h-4 w-4 text-gold" />
                  <span>Seg-Sex: 7h às 19h</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="h-4 w-4 text-gold" />
                  <span>Sáb-Dom: 8h às 18h</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-caramel/30">
            <p className="text-dark-brown/60 text-sm font-sans">Cardápio digital atualizado • Acesse via QR Code</p>
            <p className="text-xs text-dark-brown/50 mt-2 font-sans">
              #CardápioDigital #AromaDeInovação #CaféComEstilo
            </p>

            <div className="mt-4 text-xs text-dark-brown/50 font-sans">
              <p className="mb-2">Legenda de Alergênicos:</p>
              <div className="flex justify-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <WheatIcon className="h-3 w-3 text-orange-600" />
                  <span>Glúten</span>
                </div>
                <div className="flex items-center gap-1">
                  <MilkIcon className="h-3 w-3 text-blue-600" />
                  <span>Lactose</span>
                </div>
                <div className="flex items-center gap-1">
                  <SproutIcon className="h-3 w-3 text-green-600" />
                  <span>Vegano</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="text-xs bg-green-100 text-green-800 px-1 rounded">SL</div>
                  <span>Sem Lactose</span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Order Modal */}
      {isOrderOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md sm:max-w-2xl max-h-[90vh] overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-caramel/30 bg-gradient-to-r from-gold/10 to-caramel/10">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-dark-brown">Seu Pedido</h2>
                <Button
                  onClick={() => setIsOrderOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="text-dark-brown hover:bg-caramel/20 p-2"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="overflow-y-auto max-h-[60vh] sm:max-h-[70vh]">
              {order.length === 0 ? (
                <div className="p-6 sm:p-8 text-center">
                  <ShoppingCart className="h-12 w-12 sm:h-16 sm:w-16 text-caramel/50 mx-auto mb-4" />
                  <p className="text-dark-brown/60 text-sm sm:text-base">Seu pedido está vazio</p>
                </div>
              ) : (
                <div className="p-4 sm:p-6 space-y-4">
                  {/* Refactored order items to use index as key and added removeFromOrder function */}
                  {order.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gradient-to-r from-beige/30 to-cream/30 rounded-lg border border-caramel/20"
                    >
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif font-semibold text-dark-brown text-sm sm:text-base truncate">
                          {item.name}
                        </h4>
                        <p className="text-gold font-bold text-sm sm:text-base">{item.price}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          size="sm"
                          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-black px-2 sm:px-3 py-1 sm:py-2 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blue-400 hover:border-blue-300 rounded-lg transform hover:scale-110 min-h-[36px] min-w-[36px]"
                        >
                          <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                        <span className="font-bold text-dark-brown text-sm sm:text-base min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        <Button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          size="sm"
                          className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-black px-2 sm:px-3 py-1 sm:py-2 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blue-400 hover:border-blue-300 rounded-lg transform hover:scale-110 min-h-[36px] min-w-[36px]"
                        >
                          <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                        <Button
                          onClick={() => updateQuantity(item.id, 0)}
                          size="sm"
                          className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-black px-2 sm:px-3 py-1 sm:py-2 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-red-400 hover:border-red-300 rounded-lg transform hover:scale-110 min-h-[36px] min-w-[36px]"
                        >
                          <X className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  {/* Added subtotal calculation */}
                  <div className="py-3 sm:py-4 border-t border-b border-caramel/30">
                    <div className="flex justify-between items-center font-semibold text-dark-brown">
                      <span>Subtotal:</span>
                      <span>R$ {getSubtotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-6 border-t border-caramel/30 bg-gradient-to-r from-gold/5 to-caramel/5">
              {order.length > 0 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <Button
                      onClick={() => setDeliveryOption("pickup")}
                      className={`p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 text-sm sm:text-base ${
                        deliveryOption === "pickup"
                          ? "border-gold bg-gold/10 text-dark-brown"
                          : "border-caramel/30 bg-white text-dark-brown/60 hover:border-gold/50"
                      }`}
                    >
                      <Store className="h-4 w-4 sm:h-5 sm:w-5 mx-auto mb-2" />
                      <div className="text-center">
                        <div className="font-semibold">Retirada</div>
                        <div className="text-xs sm:text-sm opacity-75">Sem taxa</div>
                      </div>
                    </Button>

                    <Button
                      onClick={() => setDeliveryOption("delivery")}
                      disabled={getSubtotal() < 30}
                      className={`p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 text-sm sm:text-base ${
                        deliveryOption === "delivery"
                          ? "border-gold bg-gold/10 text-dark-brown"
                          : getSubtotal() < 30
                            ? "border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "border-caramel/30 bg-white text-dark-brown/60 hover:border-gold/50"
                      }`}
                    >
                      <Truck className="h-4 w-4 sm:h-5 sm:w-5 mx-auto mb-2" />
                      <div className="text-center">
                        <div className="font-semibold">Entrega</div>
                        <div className="text-xs sm:text-sm opacity-75">R$ 10,00</div>
                        {getSubtotal() < 30 && (
                          <div className="text-xs text-red-500 mt-1">
                            Mín. R$ 30,00 (falta R$ {(30 - getSubtotal()).toFixed(2)})
                          </div>
                        )}
                      </div>
                    </Button>
                  </div>

                  {/* Added total calculation and payment button */}
                  <div className="py-3 sm:py-4 border-t border-b border-caramel/30">
                    <div className="flex justify-between items-center font-semibold text-dark-brown">
                      <span>Taxa de entrega:</span>
                      <span>R$ {deliveryOption === "delivery" ? "10.00" : "0.00"}</span>
                    </div>
                    <div className="flex justify-between items-center font-semibold text-dark-brown">
                      <span>Total:</span>
                      <span>R$ {getTotal().toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                    <Button
                      onClick={() => setIsPaymentOpen(true)}
                      className="bg-gradient-to-r from-gold via-gold/90 to-caramel hover:from-gold hover:via-gold hover:to-caramel/80 text-dark-brown font-black text-sm sm:text-xl px-4 sm:px-8 py-3 sm:py-4 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-gold/50 hover:border-gold rounded-xl transform hover:scale-105 flex-1"
                    >
                      <CreditCard className="h-4 w-4 sm:h-6 sm:w-6 mr-2 drop-shadow-lg" />
                      <span className="drop-shadow-lg">Finalizar Pedido</span>
                    </Button>
                    <Button
                      onClick={clearOrder}
                      className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-black text-sm sm:text-xl px-4 sm:px-8 py-3 sm:py-4 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-red-400 hover:border-red-300 rounded-xl transform hover:scale-105"
                    >
                      <X className="h-4 w-4 sm:h-6 sm:w-6 mr-2 drop-shadow-lg" />
                      <span className="drop-shadow-lg">Cancelar</span>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Payment Options Modal */}
      {isPaymentOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md sm:max-w-lg max-h-[90vh] overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-caramel/30 bg-gradient-to-r from-gold/10 to-caramel/10">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-dark-brown">Pagamento</h2>
                <Button
                  onClick={() => setIsPaymentOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="text-dark-brown hover:bg-caramel/20 p-2"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
              {/* Added payment options */}
              <Button
                onClick={() => handlePayment("pix")}
                className={`w-full p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 flex items-center gap-3 ${
                  paymentMethod === "pix"
                    ? "border-gold bg-gold/10 text-dark-brown"
                    : "border-caramel/30 bg-white text-dark-brown/60 hover:border-gold/50"
                }`}
              >
                <Smartphone className="h-4 w-4 sm:h-5 sm:w-5" />
                <div className="flex-1 text-left">
                  <div className="font-semibold">PIX</div>
                  <div className="text-xs sm:text-sm opacity-75">Pagamento instantâneo</div>
                </div>
                {paymentMethod === "pix" && <Check className="h-4 w-4 sm:h-5 sm:w-5" />}
              </Button>

              <Button
                onClick={() => handlePayment("card")}
                className={`w-full p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 flex items-center gap-3 ${
                  paymentMethod === "card"
                    ? "border-gold bg-gold/10 text-dark-brown"
                    : "border-caramel/30 bg-white text-dark-brown/60 hover:border-gold/50"
                }`}
              >
                <CreditCard className="h-4 w-4 sm:h-5 sm:w-5" />
                <div className="flex-1 text-left">
                  <div className="font-semibold">Cartão de Crédito/Débito</div>
                  <div className="text-xs sm:text-sm opacity-75">Pague com seu cartão</div>
                </div>
                {paymentMethod === "card" && <Check className="h-4 w-4 sm:h-5 sm:w-5" />}
              </Button>

              {deliveryOption === "pickup" && (
                <Button
                  onClick={() => handlePayment("cash")}
                  className={`w-full p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 flex items-center gap-3 ${
                    paymentMethod === "cash"
                      ? "border-gold bg-gold/10 text-dark-brown"
                      : "border-caramel/30 bg-white text-dark-brown/60 hover:border-gold/50"
                  }`}
                >
                  <CreditCard className="h-4 w-4 sm:h-5 sm:w-5" />
                  <div className="flex-1 text-left">
                    <div className="font-semibold">Dinheiro</div>
                    <div className="text-xs sm:text-sm opacity-75">Pague na retirada</div>
                  </div>
                  {paymentMethod === "cash" && <Check className="h-4 w-4 sm:h-5 sm:w-5" />}
                </Button>
              )}

              {/* Added address form for delivery */}
              {deliveryOption === "delivery" && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-dark-brown">Endereço de Entrega</h3>
                  <input
                    type="text"
                    placeholder="Rua"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  />
                  <input
                    type="text"
                    placeholder="Número"
                    value={address.number}
                    onChange={(e) => setAddress({ ...address, number: e.target.value })}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  />
                  <input
                    type="text"
                    placeholder="Complemento (opcional)"
                    value={address.complement}
                    onChange={(e) => setAddress({ ...address, complement: e.target.value })}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  />
                </div>
              )}

              {/* Added confirm and cancel buttons */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <Button
                  onClick={confirmOrder}
                  disabled={deliveryOption === "delivery" && (!address.street || !address.number)}
                  className="bg-gradient-to-r from-gold via-gold/90 to-caramel hover:from-gold hover:via-gold hover:to-caramel/80 text-dark-brown font-black text-sm sm:text-xl px-4 sm:px-8 py-3 sm:py-4 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-gold/50 hover:border-gold rounded-xl transform hover:scale-105 flex-1"
                >
                  Confirmar
                </Button>
                <Button
                  onClick={() => setIsPaymentOpen(false)}
                  className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-black text-sm sm:text-xl px-4 sm:px-8 py-3 sm:py-4 shadow-2xl hover:shadow-3xl transition-all duration-300 border-3 border-red-400 hover:border-red-300 rounded-xl transform hover:scale-105"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isReservationOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-caramel/30 bg-gradient-to-r from-caramel to-dark-brown">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-serif font-bold text-white">Agendar Mesa</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsReservationOpen(false)
                    setSelectedMeetingType("")
                    setReservationData({
                      name: "",
                      phone: "",
                      date: "",
                      time: "",
                      guests: 2,
                      specialRequests: "",
                    })
                  }}
                  className="text-white hover:bg-white/20"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {!selectedMeetingType ? (
                <div>
                  <h3 className="text-2xl font-serif font-bold text-dark-brown mb-6 text-center">
                    Escolha o Tipo de Encontro
                  </h3>
                  <div className="grid gap-4">
                    {[
                      {
                        type: "encontro-xicara",
                        title: "Encontro na Xícara",
                        description: "Ambiente intimista para conversas especiais",
                        icon: "☕",
                        color: "from-purple-500 to-pink-500",
                      },
                      {
                        type: "romantico",
                        title: "Encontro Romântico",
                        description: "Mesa reservada com decoração especial",
                        icon: "💕",
                        color: "from-pink-400 to-rose-500",
                      },
                      {
                        type: "amigos",
                        title: "Com Amigos",
                        description: "Espaço descontraído para grupos",
                        icon: "👥",
                        color: "from-blue-400 to-indigo-500",
                      },
                      {
                        type: "familia",
                        title: "Em Família",
                        description: "Mesa ampla e ambiente acolhedor",
                        icon: "👨‍👩‍👧‍👦",
                        color: "from-green-400 to-emerald-500",
                      },
                    ].map((meeting) => (
                      <button
                        key={meeting.type}
                        onClick={() => setSelectedMeetingType(meeting.type)}
                        className={`p-6 rounded-xl bg-gradient-to-r ${meeting.color} text-white hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-left`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-4xl">{meeting.icon}</span>
                          <div>
                            <h4 className="text-xl font-serif font-bold">{meeting.title}</h4>
                            <p className="text-white/90 font-sans">{meeting.description}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedMeetingType("")}
                      className="text-dark-brown hover:bg-caramel/10"
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <h3 className="text-2xl font-serif font-bold text-dark-brown">
                      {selectedMeetingType === "encontro-xicara" && "Encontro na Xícara"}
                      {selectedMeetingType === "romantico" && "Encontro Romântico"}
                      {selectedMeetingType === "amigos" && "Com Amigos"}
                      {selectedMeetingType === "familia" && "Em Família"}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-dark-brown mb-2">Nome</label>
                        <input
                          type="text"
                          value={reservationData.name}
                          onChange={(e) => setReservationData({ ...reservationData, name: e.target.value })}
                          className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                          placeholder="Seu nome completo"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-dark-brown mb-2">Telefone</label>
                        <input
                          type="tel"
                          value={reservationData.phone}
                          onChange={(e) => setReservationData({ ...reservationData, phone: e.target.value })}
                          className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-dark-brown mb-2">Data</label>
                        <input
                          type="date"
                          value={reservationData.date}
                          onChange={(e) => setReservationData({ ...reservationData, date: e.target.value })}
                          className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-dark-brown mb-2">Horário</label>
                        <select
                          value={reservationData.time}
                          onChange={(e) => setReservationData({ ...reservationData, time: e.target.value })}
                          className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                        >
                          <option value="">Selecione o horário</option>
                          <option value="07:00">07:00</option>
                          <option value="08:00">08:00</option>
                          <option value="09:00">09:00</option>
                          <option value="10:00">10:00</option>
                          <option value="11:00">11:00</option>
                          <option value="12:00">12:00</option>
                          <option value="13:00">13:00</option>
                          <option value="14:00">14:00</option>
                          <option value="15:00">15:00</option>
                          <option value="16:00">16:00</option>
                          <option value="17:00">17:00</option>
                          <option value="18:00">18:00</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-2">Número de Pessoas</label>
                      <select
                        value={reservationData.guests}
                        onChange={(e) =>
                          setReservationData({ ...reservationData, guests: Number.parseInt(e.target.value) })
                        }
                        className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "pessoa" : "pessoas"}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-2">Observações Especiais</label>
                      <textarea
                        value={reservationData.specialRequests}
                        onChange={(e) => setReservationData({ ...reservationData, specialRequests: e.target.value })}
                        className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold h-24 resize-none"
                        placeholder="Alguma preferência especial, aniversário, comemoração..."
                      />
                    </div>

                    <Button
                      onClick={() => {
                        alert(
                          `Agendamento confirmado!\n\nTipo: ${selectedMeetingType === "encontro-xicara" ? "Encontro na Xícara" : selectedMeetingType === "romantico" ? "Encontro Romântico" : selectedMeetingType === "amigos" ? "Com Amigos" : "Em Família"}\nNome: ${reservationData.name}\nData: ${reservationData.date}\nHorário: ${reservationData.time}\nPessoas: ${reservationData.guests}\n\nEntraremos em contato para confirmar!`,
                        )
                        setIsReservationOpen(false)
                        setSelectedMeetingType("")
                        setReservationData({
                          name: "",
                          phone: "",
                          date: "",
                          time: "",
                          guests: 2,
                          specialRequests: "",
                        })
                      }}
                      disabled={
                        !reservationData.name ||
                        !reservationData.phone ||
                        !reservationData.date ||
                        !reservationData.time
                      }
                      className="w-full bg-gradient-to-r from-gold to-caramel hover:from-gold/90 hover:to-caramel/90 text-dark-brown font-bold text-lg py-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Calendar className="h-6 w-6 mr-3" />
                      Confirmar Agendamento
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isBulkOrderOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-serif font-bold text-dark-brown">Encomendas Especiais</h2>
                <Button
                  onClick={() => setIsBulkOrderOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="text-dark-brown hover:bg-beige"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>

              <p className="text-dark-brown/70 mb-6 font-sans">
                Para eventos, festas corporativas, aniversários ou qualquer ocasião especial. Pedidos a partir de 20
                pessoas com desconto especial!
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-dark-brown font-semibold mb-2">Tipo de Evento</label>
                  <select
                    value={bulkOrderData.eventType}
                    onChange={(e) => setBulkOrderData({ ...bulkOrderData, eventType: e.target.value })}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  >
                    <option value="">Selecione o tipo de evento</option>
                    <option value="corporativo">Evento Corporativo</option>
                    <option value="aniversario">Aniversário</option>
                    <option value="casamento">Casamento</option>
                    <option value="formatura">Formatura</option>
                    <option value="reuniao">Reunião de Trabalho</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-dark-brown font-semibold mb-2">Data do Evento</label>
                    <input
                      type="date"
                      value={bulkOrderData.eventDate}
                      onChange={(e) => setBulkOrderData({ ...bulkOrderData, eventDate: e.target.value })}
                      className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                    />
                  </div>
                  <div>
                    <label className="block text-dark-brown font-semibold mb-2">Horário</label>
                    <input
                      type="time"
                      value={bulkOrderData.eventTime}
                      onChange={(e) => setBulkOrderData({ ...bulkOrderData, eventTime: e.target.value })}
                      className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-dark-brown font-semibold mb-2">Número de Convidados</label>
                  <input
                    type="number"
                    min="20"
                    placeholder="Mínimo 20 pessoas"
                    value={bulkOrderData.guestCount}
                    onChange={(e) => setBulkOrderData({ ...bulkOrderData, guestCount: e.target.value })}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-dark-brown font-semibold mb-2">Nome do Responsável</label>
                    <input
                      type="text"
                      placeholder="Seu nome completo"
                      value={bulkOrderData.contactName}
                      onChange={(e) => setBulkOrderData({ ...bulkOrderData, contactName: e.target.value })}
                      className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                    />
                  </div>
                  <div>
                    <label className="block text-dark-brown font-semibold mb-2">Telefone</label>
                    <input
                      type="tel"
                      placeholder="(11) 99999-9999"
                      value={bulkOrderData.contactPhone}
                      onChange={(e) => setBulkOrderData({ ...bulkOrderData, contactPhone: e.target.value })}
                      className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-dark-brown font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    value={bulkOrderData.contactEmail}
                    onChange={(e) => setBulkOrderData({ ...bulkOrderData, contactEmail: e.target.value })}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  />
                </div>

                <div>
                  <label className="block text-dark-brown font-semibold mb-2">Itens Desejados</label>
                  <textarea
                    placeholder="Descreva os itens que gostaria de encomendar (ex: 50 cafés, 30 salgados variados, 20 doces...)"
                    value={bulkOrderData.items}
                    onChange={(e) => setBulkOrderData({ ...bulkOrderData, items: e.target.value })}
                    rows={4}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  />
                </div>

                <div>
                  <label className="block text-dark-brown font-semibold mb-2">Observações Especiais</label>
                  <textarea
                    placeholder="Alguma observação especial, restrições alimentares, preferências..."
                    value={bulkOrderData.specialRequests}
                    onChange={(e) => setBulkOrderData({ ...bulkOrderData, specialRequests: e.target.value })}
                    rows={3}
                    className="w-full p-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-caramel focus:border-caramel"
                  />
                </div>

                <div className="bg-beige/50 p-4 rounded-lg">
                  <h3 className="font-semibold text-dark-brown mb-2">Informações Importantes:</h3>
                  <ul className="text-sm text-dark-brown/70 space-y-1">
                    <li>• Pedidos mínimos de 20 pessoas</li>
                    <li>• Desconto especial para pedidos acima de 50 pessoas</li>
                    <li>• Prazo mínimo de 48 horas para encomendas</li>
                    <li>• Entraremos em contato em até 24 horas</li>
                  </ul>
                </div>

                <Button
                  onClick={handleBulkOrderSubmit}
                  disabled={
                    !bulkOrderData.eventType ||
                    !bulkOrderData.eventDate ||
                    !bulkOrderData.contactName ||
                    !bulkOrderData.contactPhone
                  }
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Package className="h-5 w-5 mr-2" />
                  Enviar Solicitação de Encomenda
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isFeedbackOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif font-bold text-dark-brown">Deixe sua Opinião</h2>
                <Button
                  onClick={() => setIsFeedbackOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="text-dark-brown hover:bg-caramel/20"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-2">Nome</label>
                  <input
                    type="text"
                    value={feedbackData.name}
                    onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold/50 focus:border-gold"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-2">Email (opcional)</label>
                  <input
                    type="email"
                    value={feedbackData.email}
                    onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold/50 focus:border-gold"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-2">Avaliação</label>
                  <div className="flex gap-2 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setFeedbackData({ ...feedbackData, rating: star })}
                        className="transition-colors"
                      >
                        <Star
                          className={`h-8 w-8 ${star <= feedbackData.rating ? "fill-gold text-gold" : "text-gray-300"}`}
                        />
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-dark-brown/60">
                    {feedbackData.rating === 1 && "Muito insatisfeito"}
                    {feedbackData.rating === 2 && "Insatisfeito"}
                    {feedbackData.rating === 3 && "Neutro"}
                    {feedbackData.rating === 4 && "Satisfeito"}
                    {feedbackData.rating === 5 && "Muito satisfeito"}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-2">Comentário</label>
                  <textarea
                    value={feedbackData.comment}
                    onChange={(e) => setFeedbackData({ ...feedbackData, comment: e.target.value })}
                    className="w-full px-4 py-3 border border-caramel/30 rounded-lg focus:ring-2 focus:ring-gold/50 focus:border-gold h-24 resize-none"
                    placeholder="Conte-nos sobre sua experiência..."
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setIsFeedbackOpen(false)}
                    variant="outline"
                    className="flex-1 border-caramel/30 text-dark-brown hover:bg-caramel/10"
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={() => {
                      // Here you would typically send the feedback to your backend
                      alert(
                        `Obrigado ${feedbackData.name}! Sua avaliação de ${feedbackData.rating} estrelas foi enviada com sucesso.`,
                      )
                      setIsFeedbackOpen(false)
                      setFeedbackData({ name: "", rating: 5, comment: "", email: "" })
                    }}
                    className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white"
                    disabled={!feedbackData.name || !feedbackData.comment}
                  >
                    Enviar Opinião
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function AllergenIcon({ type }: { type: string }) {
  switch (type) {
    case "gluten":
      return <WheatIcon className="h-4 w-4 text-orange-600" title="Gluten" />
    case "milk":
      return <MilkIcon className="h-4 w-4 text-blue-600" title="Lactose" />
    case "vegan":
      return <SproutIcon className="h-4 w-4 text-green-600" title="Vegano" />
    case "lactose-free":
      return (
        <div className="text-xs bg-green-100 text-green-800 px-1 rounded" title="Sem Lactose">
          SL
        </div>
      )
    case "strong-coffee":
      return (
        <div className="text-xs bg-red-100 text-red-800 px-1 rounded" title="Café Forte">
          CF
        </div>
      )
    default:
      return null
  }
}

function getButtonColor(categoryId: string) {
  switch (categoryId) {
    case "cafes-classicos":
      return "bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 hover:from-emerald-700 hover:via-emerald-600 hover:to-emerald-500 text-white border-emerald-400 hover:border-emerald-300"
    case "bebidas-geladas":
      return "bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-400 hover:from-cyan-700 hover:via-cyan-600 hover:to-cyan-500 text-white border-cyan-400 hover:border-cyan-300"
    case "doces-artesanais":
      return "bg-gradient-to-r from-pink-600 via-pink-500 to-pink-400 hover:from-pink-700 hover:via-pink-600 hover:to-pink-500 text-white border-pink-400 hover:border-pink-300"
    case "salgados-lanches":
      return "bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 hover:from-orange-700 hover:via-orange-600 hover:to-orange-500 text-white border-orange-400 hover:border-orange-300"
    case "especiais-casa":
      return "bg-gradient-to-r from-purple-600 via-purple-500 to-purple-400 hover:from-purple-700 hover:via-purple-600 hover:to-purple-500 text-white border-purple-400 hover:border-purple-300"
    case "opcoes-saudaveis":
      return "bg-gradient-to-r from-green-600 via-green-500 to-green-400 hover:from-green-700 hover:via-green-600 hover:to-green-500 text-white border-green-400 hover:border-green-300"
    default:
      return "bg-gradient-to-r from-gold via-gold/90 to-gold/70 hover:from-gold hover:via-gold hover:to-caramel text-dark-brown border-gold/50 hover:border-gold"
  }
}
