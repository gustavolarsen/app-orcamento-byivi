# Sistema de solicitação de orçamento para customização de bonecas pela artista Ivi Dias Weber

## Sobre o projeto

Sistema e formato de Wizard para que o cliente selecione algumas opções de como deseja que a customização da sua boneca seja feita.

### Área do cliente (Não é necessário login)

1- Nome*, e-mail*, WhatsApp*,* perfil do Instagram
\*=obrigatorios

2- Se o cliente vai enviar a boneca SIM, enviarei minha boneca ou NÃO, vou adquirir com a artista;

2.1- Se a resposta anterior foi SIM

2.1.1- Perguntar se a boneca já é customizada (SIM/NAO)

2.1.2- Opção a seção para selecionar o tipo de boneca que a cliente esta enviando, se é:

- Blythe Original,
- Middie Blythe
- Pop Mart Blythe,
- Petit Blythe,
- TBL - Blythe réplica,
- BJD,

  2.1.3- Disponibilizar um campo para anexar a fota da sua boneca (obrigatório)

  2.2- Se a resposta anterior foi NÃO então as opções devem ser:

- TBL - Blythe réplica,
- Ivizinha

5- Itens que o cliente quer customizar

- Makeup,
- Carving,
- Boca com dentinho;
- Cílios, (cliente pode optar por enviar os seus)
- Pullring, (cliente pode optar por enviar os seus)
- Eyechips, (Deve informar quantos pares deseja (máximo 4), e quais cores)
- Sardas,
- Pintinhas,
- Orelhas,
- Pescoço articUlado;
- Palpebras, (se quer lisa, qual cor?, realista ou com imagem (opção para enviar imagem))
- Blackpalte (Deve escolher se quer com o aplicação de tatuagem com desenho e informar o tema. (opção para enviar imagem que quer tatuar))

  5.1 - Sessao para anexar aqrquivos de iamgem de referencia do intes que quer customizar. Maximo 5 arquivos limitar a tipo de arquivo de imagem e tamanho

6- Perguntar se o cliente deseja adquirir junto com a customização alguma roupa ou acessório para a boneca produzidos pela artista. Cliente pode ver os itens no perfil do Instagram da artista @ivi.dias.weber
Permitir que o cliente adicione as url dos links dos posts (sem integração, o próprio cliente vai copiar e colar)
Pode ser 1 ou mais links

7- Pode me contar em poucas palavras como o cliente imagina a boneca, tema e detalhes específicos

8- Revisão do pedido

9- Itens importantes que cliente de saber antes de contratar o serviço:

Termo: (monte um texto abaixo em formato de termos de aceite)
Não faço cópias, as fotos usadas são apenas referencias para inspiração;
As fotos de referência devem ser do meu trabalho, não envie fotos de outros artistas;
A customização é manual, nenhuma boneca fica igual a outra;
Elas possuem "imperfeições" assim como nós, os dois lados não são idênticos e a pele não é extremamente lisa;
Os envios serão feitos SEMPRE com seguro. Em caso de extravio dos correios, o valor será usar para ressarcir o cliente;
O pagamento deverá ser feito ANTES do início do trabalho. As opções e regras de pagamento serão enviadas juntamente como orçamento.
O serviço de customização será agendando, onde deverá ser feito um pegamento de um valor para compra dos materiais. Esse valor será descontando depois no pagamento final.

Em caso de desistência esse valor NÃO SERÁ REEMBOLSADO;
Se você optou por enviar a sua boneca, envie-a com 2 meses de antecedência;

(O Cliente só poderá finalizar o orçamento se marcar que Leu e concorda com os termos;)

### Área do artista (área acessada apenas como autenticação)

Área ade login (usuário e senha)
Deve conter uma pagina com a listagem dos orçamentos;
deve ter uma pagiana com os detalhes do orçamento enviados pelo cliente para que o artista possa analisar;
Separar orçamentos por: analisar, aguardando aprovação, aprovado, recusado

Não é necessário simular valores pelos itens escolhidos. Os valores do orçamento serão passados ao cliente após a artista analisar as informações enviadas;

## Stack

- React Vite
- SQLite como banco de dados
- Autenticação com usuário e senha (apenas para o artista)
- UI com MUI para componentes de tela
- Moeda em BRL R$, datas no formato dd/mm/yyyy

## Estrutura

- Mobile first
- Feature-based

## Regras

- Haverão duas áreas separadas (área do artista e área do cliente)
- Apenas as rotas da area do artista devem ser protegidas por login
- Validar inputs nas APIs
- UI responsiva, Mobile First
- Criar seeds de dados fictícios para testar
- As imagens envidas no orçamento não serão salvas em banco, no BD será salva apenas a referencia da imagem que devera ser carregada na área do artistas

## Comandos

npm run dev - desenvolvimento
npm run seed - popular banco com dados de teste
