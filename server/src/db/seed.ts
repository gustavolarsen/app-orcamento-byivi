import { db, withTransaction } from "./client.js";
import { migrate } from "./schema.js";

migrate();

const seeds = [
  {
    nome: "Marina Duarte",
    email: "marina.duarte@example.com",
    whatsapp: "(11) 98211-3344",
    instagram: "@marina.duarte",
    origem_boneca: "enviar",
    boneca_customizada: 0,
    tipo_boneca: "Blythe Original",
    itens_customizacao: JSON.stringify({
      makeup: {},
      eyechips: { pares: 2, cores: "verde musgo, mel" },
      sardas: {},
    }),
    roupas_acessorios: "nao",
    links_roupas: "[]",
    ideia: "Boneca de tons pastel, inspirada em jardim de inverno, cabelo lavanda.",
    termos_aceitos: 1,
    status: "analisar",
  },
  {
    nome: "Camila Rocha",
    email: "camila.rocha@example.com",
    whatsapp: "(21) 97654-2211",
    instagram: "@camila.rocha.arte",
    origem_boneca: "adquirir",
    boneca_customizada: null,
    tipo_boneca: "Ivizinha",
    itens_customizacao: JSON.stringify({
      carving: {},
      palpebras: { tipo: "Realista" },
      backplate: { tattoo: "Sim", tema: "borboletas e florzinhas de campo" },
    }),
    roupas_acessorios: "sim",
    links_roupas: JSON.stringify(["https://www.instagram.com/p/exemplo1/"]),
    ideia: "Tema floral romântico, cores rosé.",
    termos_aceitos: 1,
    status: "aguardando_aprovacao",
  },
  {
    nome: "Letícia Alves",
    email: "leticia.alves@example.com",
    whatsapp: "(31) 99988-1122",
    instagram: "",
    origem_boneca: "enviar",
    boneca_customizada: 1,
    tipo_boneca: "TBL — Blythe réplica",
    itens_customizacao: JSON.stringify({
      dente: {},
      cilios: { enviarMeus: true },
      pintinhas: {},
    }),
    roupas_acessorios: "nao",
    links_roupas: "[]",
    ideia: "",
    termos_aceitos: 1,
    status: "aprovado",
  },
  {
    nome: "Bruna Teixeira",
    email: "bruna.teixeira@example.com",
    whatsapp: "(41) 98123-4455",
    instagram: "@bruna.tx",
    origem_boneca: "adquirir",
    boneca_customizada: null,
    tipo_boneca: "TBL — Blythe réplica",
    itens_customizacao: JSON.stringify({
      orelhas: {},
      pescoco: {},
    }),
    roupas_acessorios: "nao",
    links_roupas: "[]",
    ideia: "Estilo dark, olhos vermelhos.",
    termos_aceitos: 1,
    status: "recusado",
  },
];

const insert = db.prepare(`
  INSERT INTO orcamentos (
    nome, email, whatsapp, instagram, origem_boneca, boneca_customizada,
    tipo_boneca, itens_customizacao, roupas_acessorios, links_roupas,
    ideia, termos_aceitos, status
  ) VALUES (
    @nome, @email, @whatsapp, @instagram, @origem_boneca, @boneca_customizada,
    @tipo_boneca, @itens_customizacao, @roupas_acessorios, @links_roupas,
    @ideia, @termos_aceitos, @status
  )
`);

const limpar = db.prepare(`DELETE FROM orcamentos`);

withTransaction(() => {
  limpar.run();
  for (const seed of seeds) insert.run(seed);
});

console.log(`Banco populado com ${seeds.length} orçamentos fictícios.`);
