import { PrismaClient } from '@prisma/client';
import { hashSync } from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const adminName  = process.env.NAME_ADMIN!;
  const adminEmail = process.env.EMAIL_ADMIN!;
  const adminPass  = process.env.PASS_ADMIN!;

  if (!adminName || !adminEmail || !adminPass) {
    throw new Error('NAME_ADMIN, EMAIL_ADMIN e PASS_ADMIN devem estar definidos no .env');
  }

  await prisma.user.upsert({
    where:  { email: adminEmail },
    update: {},
    create: {
      name:     adminName,
      email:    adminEmail,
      password: hashSync(adminPass, 10),
      role:     'ADMIN',
    },
  });
  console.log(`✓ Admin criado/verificado: ${adminEmail}`);

  // ── Categorias de afiliados ────────────────────────────────────────────────
  const categories = [
    { id: 'a1f17e3f-a082-4302-b193-5fe8b3a1f069', name: 'Livros',                      slug: 'livros'                    },
    { id: 'b2b8d25d-79b8-4354-9da5-e2e87229ce98', name: 'Renda Extra',                  slug: 'renda-extra'               },
    { id: 'c5561237-a156-4138-9c01-f98199d5458b', name: 'Caixinhas de Metas Físicas',   slug: 'caixinhas-de-metas-fisicas'},
    { id: 'd2b06b5e-11ab-462d-8b25-0f910cf0d9fa', name: 'Organização Financeira',        slug: 'organizacao-financeira'    },
  ];

  for (const cat of categories) {
    await prisma.affiliateCategory.upsert({
      where:  { id: cat.id },
      update: { name: cat.name, slug: cat.slug },
      create: cat,
    });
  }
  console.log(`✓ ${categories.length} categorias criadas/verificadas`);

  // ── Produtos de afiliados ──────────────────────────────────────────────────
  const LIVROS = 'a1f17e3f-a082-4302-b193-5fe8b3a1f069';
  const RENDA  = 'b2b8d25d-79b8-4354-9da5-e2e87229ce98';
  const CAIXA  = 'c5561237-a156-4138-9c01-f98199d5458b';
  const ORG    = 'd2b06b5e-11ab-462d-8b25-0f910cf0d9fa';

  const products = [
    // ── Livros ──────────────────────────────────────────────────────────────
    {
      id: 'fdc295b7-5b51-4f4a-b096-09b1ccc7b780',
      name: 'A arte de gastar dinheiro',
      slug: 'a-arte-de-gastar-dinheiro-1777561219694',
      description: 'Escolhas simples para uma vida equilibrada',
      imageUrl: 'https://m.media-amazon.com/images/I/71Vdrh5nzWL._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/490TemY',
      displayPrice: 36.05,
      categoryId: LIVROS,
    },
    {
      id: 'a3ff80fe-4c0c-4b8c-9458-924aaf7f1a60',
      name: 'A Psicologia Financeira',
      slug: 'a-psicologia-financeira-1777560534547',
      description: 'Lições atemporais sobre fortuna, ganância e felicidade',
      imageUrl: 'https://m.media-amazon.com/images/I/71vZp6yONLL._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/4cIWRAq',
      displayPrice: 31.49,
      categoryId: LIVROS,
    },
    {
      id: '8f031f82-a44d-404e-8306-8ef8767d9ce6',
      name: 'Casais Inteligentes Enriquecem Juntos',
      slug: 'casais-inteligentes-enriquecem-juntos-1777562667267',
      description: 'Finanças para casais',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-820lk-mmz71n7fg0zof5.webp',
      affiliateUrl: 'https://s.shopee.com.br/8KlzC70FoY',
      displayPrice: 27.00,
      categoryId: LIVROS,
    },
    {
      id: 'bbff5f07-8aef-4b78-a0be-7e49a4f5b245',
      name: 'Comece pelo Porquê',
      slug: 'comece-pelo-porque-1777562352379',
      description: 'Como grandes líderes inspiram pessoas e equipes a agir',
      imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_821345-MLU72521942736_102023-F.webp',
      affiliateUrl: 'https://meli.la/1edcM3G',
      displayPrice: 46.26,
      categoryId: LIVROS,
    },
    {
      id: 'd2c250d9-f70e-45e3-a3ac-d2f0b69c931a',
      name: 'Deixe de ser pobre',
      slug: 'deixe-de-ser-pobre-1777560683191',
      description: 'Os segredos para você sair da pindaíba e conquistar sua independência financeira',
      imageUrl: 'https://m.media-amazon.com/images/I/71YZZH8Yb7L._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/3QGt0jo',
      displayPrice: 21.96,
      categoryId: LIVROS,
    },
    {
      id: '3fb7ada6-de72-417a-8a3e-3788e90c56d7',
      name: 'Dinheiro é emocional',
      slug: 'dinheiro-e-emocional-1777560465493',
      description: 'Saúde emocional para ter paz financeira',
      imageUrl: 'https://m.media-amazon.com/images/I/61ycEh7GpvL._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/4cVGaQO',
      displayPrice: 27.89,
      categoryId: LIVROS,
    },
    {
      id: '57a29d83-3a2d-4065-aca3-e679b7a3bf49',
      name: 'Educação Financeira em 9 Passos',
      slug: 'educacao-financeira-em-9-passos-1777560749986',
      description: 'Guia Prático de Finanças Pessoais',
      imageUrl: 'https://m.media-amazon.com/images/I/61g2bE2kfXL._SL1280_.jpg',
      affiliateUrl: 'https://amzn.to/4uf6IUf',
      displayPrice: 39.90,
      categoryId: LIVROS,
    },
    {
      id: 'a667906b-e40e-445f-a760-83b76b221892',
      name: 'Finanças para iniciantes',
      slug: 'financas-para-iniciantes-1777563106282',
      description: 'Entenda os fundamentos de contabilidade de forma clara e objetiva, apresentando os principais termos e conceitos da área.',
      imageUrl: 'https://m.media-amazon.com/images/I/51Y986eFCEL._SL1000_.jpg',
      affiliateUrl: 'https://amzn.to/422d0L4',
      displayPrice: 26.43,
      categoryId: LIVROS,
    },
    {
      id: '0d399c5f-cab9-4488-b83c-a088f55fa37b',
      name: 'O homem mais rico da Babilônia',
      slug: 'o-homem-mais-rico-da-babilonia-1777560622346',
      description: 'Baseando-se nos segredos de sucesso dos antigos babilônicos.',
      imageUrl: 'https://m.media-amazon.com/images/I/81ehX6Quw2L._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/4cY9C8U',
      displayPrice: 19.65,
      categoryId: LIVROS,
    },
    {
      id: '0ebb4d3b-1584-4773-a0d7-9fa791cb885b',
      name: 'O Poder Criativo de Deus para as Finanças',
      slug: 'o-poder-criativo-de-deus-para-as-financas-1777561678997',
      description: 'A série O Poder Criativo de Deus vendeu mais de 3 milhões de cópias, e agora você também pode mudar suas finanças através do poder da Palavra de Deus.',
      imageUrl: 'https://down-aka-br.img.susercontent.com/4174c3b51ebee33e66ce9ad5662a1108.webp',
      affiliateUrl: 'https://s.shopee.com.br/4LFqPaRRLC',
      displayPrice: 15.90,
      categoryId: LIVROS,
    },
    {
      id: '4b040e7c-49e4-44f8-b14c-0e4b423f98a9',
      name: 'O Poder Da Autorresponsabilidade',
      slug: 'o-poder-da-autorresponsabilidade-1777563987265',
      description: 'A autorresponsabilidade é a chave para iniciar um grande processo de transformação em tudo o que precisa ser mudado em sua vida.',
      imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_736888-MLA110059833349_042026-F.webp',
      affiliateUrl: 'https://meli.la/19uDqAK',
      displayPrice: 19.99,
      categoryId: LIVROS,
    },
    {
      id: 'c7f7804c-0b35-4882-84dd-e9aa81393bc6',
      name: 'Riqueza diária',
      slug: 'riqueza-diaria-1777562784446',
      description: '365 dias para enriquecer',
      imageUrl: 'https://m.media-amazon.com/images/I/71dkYovljNL._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/42DSOiH',
      displayPrice: 59.90,
      categoryId: LIVROS,
    },
    // ── Renda Extra ──────────────────────────────────────────────────────────
    {
      id: 'be42021d-f3f2-4b51-8993-ca1e0de7cddc',
      name: 'Curso de Vendas Populares',
      slug: 'curso-de-vendas-populares-1777563411601',
      description: 'Renda extra, negócios e inventos',
      imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_882350-CBT84666235314_052025-F.webp',
      affiliateUrl: 'https://meli.la/2fCf22U',
      displayPrice: 232.19,
      categoryId: RENDA,
    },
    {
      id: '47045622-b3dc-4296-aea9-7ead4e309c8b',
      name: 'Dicas Para Gerar Renda Extra',
      slug: 'dicas-para-gerar-renda-extra-1777562102288',
      description: 'Sabe aquele momento que você que pega pensando na vida? Quando faz uma retrospectiva de tudo oque já fez e ainda poderá fazer...Eu estava exatamente assim quando pensei nesse livro. A necessidade de ajudar com as despesas em casa fizeram com que eu começasse trabalhar muito cedo...',
      imageUrl: 'https://m.media-amazon.com/images/I/61X6wJVwMvL._SL1360_.jpg',
      affiliateUrl: 'https://amzn.to/4mXSnJu',
      displayPrice: 14.28,
      categoryId: RENDA,
    },
    {
      id: '55fd6d3a-f700-4cf8-b36e-496b62a53d26',
      name: 'Do Atacado Ao Lucro',
      slug: 'do-atacado-ao-lucro-1777562527638',
      description: 'Guia Completo Para Criar Um Negócio De Sucesso Vendendo.',
      imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_917599-MLB108817310418_032026-F.webp',
      affiliateUrl: 'https://meli.la/1Zwvbmy',
      displayPrice: 73.47,
      categoryId: RENDA,
    },
    {
      id: '98fee700-5a59-4c3a-a75e-e7a5bb336482',
      name: 'Projeto Renda Extra',
      slug: 'projeto-renda-extra-1777561769412',
      description: 'Renda extra é sinônimo de conforto e segurança. Com mais dinheiro no bolso, você vive melhor agora e consegue poupar mais para o futuro.',
      imageUrl: 'https://m.media-amazon.com/images/I/81RG+sk8OhL._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/4dhuARq',
      displayPrice: 44.16,
      categoryId: RENDA,
    },
    {
      id: '9aeb19a9-69de-4158-acff-637404397fdc',
      name: 'Renda extra',
      slug: 'renda-extra-1777561845308',
      description: 'Como ganhar dinheiro com o próprio negócio',
      imageUrl: 'https://m.media-amazon.com/images/I/61bvskgJhqL._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/3QFqaLA',
      displayPrice: 19.90,
      categoryId: RENDA,
    },
    {
      id: '682d89a4-d291-43bb-96f7-af10c2403d5b',
      name: 'Renda Extra',
      slug: 'renda-extra-1777562182276',
      description: 'Um guia para conceitos econômicos, finanças pessoais e saúde financeira',
      imageUrl: 'https://m.media-amazon.com/images/I/61-R01OJw3L._SL1360_.jpg',
      affiliateUrl: 'https://amzn.to/4eSNoaY',
      displayPrice: 47.27,
      categoryId: RENDA,
    },
    {
      id: 'f5516a66-7e4c-444c-b59f-c1c9599f1d85',
      name: 'Renda Extra na Internet',
      slug: 'renda-extra-na-internet-1777561941114',
      description: '10 formas reais de começar do zero!',
      imageUrl: 'https://m.media-amazon.com/images/I/61bjn13vwBL._SL1499_.jpg',
      affiliateUrl: 'https://amzn.to/4ukUTMs',
      displayPrice: 79.09,
      categoryId: RENDA,
    },
    {
      id: '3f06f3d2-3368-46e3-9a31-b7e117583419',
      name: 'Renda Extra Para Quem Trabalha o Dia Inteiro',
      slug: 'renda-extra-para-quem-trabalha-o-dia-inteiro-1777561996028',
      description: 'Ideias reais para ganhar mais mesmo com pouco tempo e energia',
      imageUrl: 'https://m.media-amazon.com/images/I/814dBi6mr0L._SL1500_.jpg',
      affiliateUrl: 'https://amzn.to/498eDuv',
      displayPrice: 1.99,
      categoryId: RENDA,
    },
    // ── Caixinhas de Metas Físicas ───────────────────────────────────────────
    {
      id: 'f37b169d-0c8c-4ba6-8c08-bb788df7f270',
      name: 'Desafio dos 1.000 Reais',
      slug: 'desafio-dos-1000-reais-1777560981244',
      description: 'Cresça dando um passo de cada vez. Adquira já sua caixinha!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/sg-11134201-8261l-mlzcjmx2u7m080.webp',
      affiliateUrl: 'https://s.shopee.com.br/5L8NacmA37',
      displayPrice: 15.84,
      categoryId: CAIXA,
    },
    {
      id: 'e94b56c3-a3dd-4a96-b834-97092ef523e5',
      name: 'Desafio dos 10.000 Reais',
      slug: 'desafio-dos-10000-reais-1777561117223',
      description: 'Continue alcançando seus sonhos através de nossas caixinhas físicas!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/sg-11134201-822x0-mi5b49rrsbgidb.webp',
      affiliateUrl: 'https://s.shopee.com.br/2VoCDf8YWW',
      displayPrice: 12.90,
      categoryId: CAIXA,
    },
    {
      id: '837e74b6-7816-46fc-ab2a-dc024f34cf6c',
      name: 'Desafio dos 100 Depósitos',
      slug: 'desafio-dos-100-depositos-1777560852254',
      description: 'Se desafie a crescer financeiramente com as Caixinhas Metas Físicas!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/sg-11134201-825zo-mkkc4qr0idc16a.webp',
      affiliateUrl: 'https://s.shopee.com.br/6fdlAvSZWR',
      displayPrice: 19.99,
      categoryId: CAIXA,
    },
    // ── Organização Financeira ───────────────────────────────────────────────
    {
      id: '44cd52a2-9021-48d9-b0ff-302138b305d9',
      name: 'Bloco de Controle Financeiro',
      slug: 'bloco-de-controle-financeiro-1777562602419',
      description: 'Organize suas contas da maneira certa!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-7r98o-lkwmubt6n4vm6f.webp',
      affiliateUrl: 'https://s.shopee.com.br/4AwQENhMie',
      displayPrice: 24.90,
      categoryId: ORG,
    },
    {
      id: '1dfaf9ef-6b7e-4848-b6a6-a926ae1ace8a',
      name: 'Bloco de Controle Financeiro',
      slug: 'bloco-de-controle-financeiro-1777561489897',
      description: 'Adquira já seu Planner de Controle Financeiro!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-7r98s-llcorrsliuja03.webp',
      affiliateUrl: 'https://s.shopee.com.br/7ppiZqE5gB',
      displayPrice: 18.15,
      categoryId: ORG,
    },
    {
      id: 'be6ab589-0c90-4711-9bd8-f0770bff603f',
      name: 'Caderno de Finanças Masculino',
      slug: 'caderno-de-financas-masculino-1777561422167',
      description: 'Adquira já o seu!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-7r98o-lz8zxhixk9sl81.webp',
      affiliateUrl: 'https://s.shopee.com.br/6L0un0hoqX',
      displayPrice: 34.71,
      categoryId: ORG,
    },
    {
      id: '1b1b9723-e53a-4524-a14a-3614a9df3e62',
      name: 'Caderno Minhas Finanças',
      slug: 'caderno-minhas-financas-1777561349330',
      description: 'Adquira seu caderno de Finanças e se organize como nunca na vida!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-7r98o-m6phws1ahbuv79.webp',
      affiliateUrl: 'https://s.shopee.com.br/4fsgnsODFh',
      displayPrice: 38.70,
      categoryId: ORG,
    },
    {
      id: 'e08a8b12-0c08-4e81-9f21-50b8b6439c0a',
      name: 'Caderno Personalizado de Finanças',
      slug: 'caderno-personalizado-de-financas-1777561567204',
      description: 'Adquira já o seu caderno personalizado de finanças!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-7r98o-m76p6sowr2oaf6.webp',
      affiliateUrl: 'https://s.shopee.com.br/1BIodh5ufO',
      displayPrice: 19.90,
      categoryId: ORG,
    },
    {
      id: '4355c5f1-1b35-45f7-95d5-87d9f1263e92',
      name: 'Planejador Financeiro',
      slug: 'planejador-financeiro-1777563200342',
      description: 'Mantenha-se no controle de suas finanças!',
      imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_2X_765478-MLB110028572035_042026-F-planejador-financeiro-minhas-contas-organizadas-capa-dura.webp',
      affiliateUrl: 'https://meli.la/29FHonf',
      displayPrice: 28.40,
      categoryId: ORG,
    },
    {
      id: 'b8c44a85-846e-4ccc-8a8a-6543a8b6f7d4',
      name: 'Planner Financeiro',
      slug: 'planner-financeiro-1777562267971',
      description: 'Organização e Controle para as suas finanças!',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-7r98o-m5t6r79f7x3k96.webp',
      affiliateUrl: 'https://s.shopee.com.br/9AL6BBPqSV',
      displayPrice: 37.90,
      categoryId: ORG,
    },
    {
      id: 'a81650de-9bb3-4509-864c-c22318c3119d',
      name: 'Planner Financeiro Mensal',
      slug: 'planner-financeiro-mensal-1777562721238',
      description: 'Agenda Financeira Mensal Permanente',
      imageUrl: 'https://down-aka-br.img.susercontent.com/br-11134207-7r98o-lpnx1061388cf9.webp',
      affiliateUrl: 'https://s.shopee.com.br/9zuDBEdvRR',
      displayPrice: 11.99,
      categoryId: ORG,
    },
  ];

  for (const p of products) {
    await prisma.affiliateProduct.upsert({
      where:  { id: p.id },
      update: {
        name:         p.name,
        slug:         p.slug,
        description:  p.description,
        imageUrl:     p.imageUrl,
        affiliateUrl: p.affiliateUrl,
        displayPrice: p.displayPrice,
        categoryId:   p.categoryId,
        isActive:     true,
      },
      create: {
        id:           p.id,
        name:         p.name,
        slug:         p.slug,
        description:  p.description,
        imageUrl:     p.imageUrl,
        affiliateUrl: p.affiliateUrl,
        displayPrice: p.displayPrice,
        categoryId:   p.categoryId,
        isActive:     true,
      },
    });
  }
  console.log(`✓ ${products.length} produtos criados/verificados`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
