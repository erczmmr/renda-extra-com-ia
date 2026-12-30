// Textos do site Renda Extra com IA. Mudou algo aqui? Rode: node test.js && node build.js
// Preço e link de compra ficam só em `cursos`.
exports.cursos = [
  {
    id: 'equipe-ia', nome: 'Equipe de IA para Renda Extra', preco: 'R$ 24,90', compra: 'https://pay.kiwify.com.br/MIDM0xD', imagem: 'equipe-ia.webp',
    chamada: 'Para quem quer montar a própria automação, com os arquivos prontos.',
    resumo: 'Você monta no seu computador uma equipe de agentes com Claude Code ou Codex: painel de tarefas, site, posts com imagem, vídeos curtos e uma rotina diária.',
    itens: ['4 módulos com 20 aulas curtas, cada uma com uma tarefa', 'Kit em zip com os arquivos que as aulas usam', 'Regras prontas para 10 papéis, do gerente ao revisor', 'Rotina diária para Windows, Mac e Linux'],
    precisa: 'Computador com Node.js, Google Chrome e ffmpeg, e uma conta no Claude Code ou no Codex. O plano de IA é pago à parte, direto ao fabricante.',
  },
  {
    id: 'renda-extra-com-ia', nome: 'Renda Extra com IA', preco: 'R$ 97', compra: 'https://pay.kiwify.com.br/065KqTQ', imagem: 'renda-extra.webp',
    chamada: 'Para quem quer aprender do começo e escolher o que vender.',
    resumo: 'Do primeiro pedido à primeira oferta: como usar um agente de IA, conferir o que ele entrega e transformar isso em serviço, produto digital ou site.',
    itens: ['9 módulos, da instalação ao plano de 30 dias', 'Serviços para oferecer, com roteiro de conversa e proposta', 'Como criar e vender guia, planilha e site', 'Direitos, nota, imposto e os golpes mais comuns'],
    precisa: 'Computador com internet. As aulas de agente usam Claude Code ou Codex, com plano pago à parte.',
  },
];

exports.aulas = [
  {
    slug: 'o-que-a-ia-faz', titulo: 'O que a IA faz bem e onde ela erra', tempo: 4,
    resumo: 'Antes de usar IA em um trabalho, saiba o que dá para entregar a ela e o que precisa ficar com você.',
    corpo: `<p>Uma IA de texto prevê a continuação mais provável para o que você escreveu. Por isso ela escreve bem, e por isso ela também erra com segurança: uma frase falsa sai tão bem escrita quanto uma verdadeira.</p>
<h2>Onde ela ajuda</h2><ul><li>Fazer a primeira versão de um texto, uma planilha ou uma página.</li><li>Resumir e organizar um material que você enviou.</li><li>Repetir uma tarefa com regra clara, muitas vezes.</li><li>Explicar um assunto em outro nível de linguagem.</li></ul>
<h2>Onde ela erra</h2><ul><li>Números, datas, leis e preços que não estavam no material enviado.</li><li>Fatos recentes, quando não pesquisa na internet.</li><li>Citações e links: ela pode criar um que não existe.</li><li>Decisões que dependem de conhecer o seu cliente.</li></ul>
<h2>A regra prática</h2><p>Entregue o rascunho à IA e fique com a conferência. Quem responde pelo resultado é a pessoa que publica ou vende.</p>`,
    tarefa: 'Pegue um texto que você mesmo escreveu e peça um resumo de cinco linhas. Procure algo que o resumo mudou ou inventou.',
  },
  {
    slug: 'primeiro-pedido', titulo: 'Como fazer um pedido que funciona', tempo: 5,
    resumo: 'Um pedido vago volta uma resposta vaga. Use este modelo de quatro linhas.',
    corpo: `<p>“Faça um post sobre bolo” dá um texto igual a mil outros. A IA não sabe quem vai ler, o que você vende nem o que é um bom resultado para você. Diga.</p>
<h2>O modelo</h2><pre><code>Situação: vendo bolo de pote em Campinas, por encomenda.
Tarefa: escreva a legenda de um post sobre o bolo de limão.
Limites: até 60 palavras, sem emoji, sem prometer entrega no mesmo dia.
Confira: o preço é R$ 14. Se faltar informação, me pergunte antes.</code></pre>
<h2>Por que funciona</h2><ul><li><strong>Situação</strong> tira a resposta do genérico.</li><li><strong>Tarefa</strong> pede uma coisa só. Duas tarefas, dois pedidos.</li><li><strong>Limites</strong> dizem o que não pode acontecer.</li><li><strong>Confira</strong> entrega os fatos certos e autoriza a IA a perguntar em vez de inventar.</li></ul>
<h2>Não gostou da resposta?</h2><p>Não recomece. Aponte o trecho e diga o que mudar: “a segunda frase parece propaganda; troque por um detalhe da receita”.</p>`,
    tarefa: 'Escreva as quatro linhas para algo que você precisa fazer hoje. Compare com a resposta do pedido de uma linha só.',
  },
  {
    slug: 'conferir', titulo: 'Como conferir antes de usar', tempo: 4,
    resumo: 'Cinco minutos de conferência evitam o erro que faz você perder o cliente.',
    corpo: `<p>Conferir não é reler achando bonito. É procurar o erro de propósito, na ordem do que custa mais caro.</p>
<h2>A ordem</h2><ol><li><strong>Números:</strong> refaça uma conta à mão. Se uma estiver errada, refaça todas.</li><li><strong>Nomes, datas e preços:</strong> compare com o original, não com a memória.</li><li><strong>Fatos:</strong> abra a fonte. Link que a IA passou e você não abriu não é fonte.</li><li><strong>Uso real:</strong> abra o arquivo como o cliente vai abrir, inclusive no celular.</li></ol>
<h2>Peça a prova</h2><p>Perguntar “está certo?” costuma render um “sim”. Peça a prova: “liste cada número do texto e diga de onde ele saiu”. O que ficar sem origem, você confere ou apaga.</p>
<h2>Dados de outras pessoas</h2><p>Antes de enviar um arquivo com nome, CPF, telefone ou dado de saúde, tire essas informações. Se elas forem necessárias, peça autorização e leia como a ferramenta usa o que você envia.</p>`,
    tarefa: 'Pegue uma resposta que a IA deu esta semana e peça a origem de cada número. Conte quantos ficaram sem origem.',
  },
  {
    slug: 'conversa-ou-agente', titulo: 'Chat ou agente: qual usar', tempo: 4,
    resumo: 'O chat responde. O agente mexe nos arquivos. Saiba quando cada um compensa.',
    corpo: `<p>No chat, você pergunta e copia a resposta. Um agente, como o Claude Code ou o Codex, trabalha em uma pasta do seu computador: lê os arquivos, cria outros, testa e corrige.</p>
<h2>Fique no chat quando</h2><ul><li>Você quer uma ideia, uma explicação ou um texto curto.</li><li>A tarefa acontece uma vez.</li><li>Você ainda está aprendendo a pedir.</li></ul>
<h2>Vá para o agente quando</h2><ul><li>O resultado é um arquivo: site, planilha, relatório.</li><li>A mesma tarefa volta toda semana.</li><li>São muitos arquivos com a mesma regra.</li></ul>
<h2>O cuidado extra</h2><p>Um agente pode apagar e publicar. Trabalhe em uma pasta separada, guarde uma cópia e leia o que ele pede para fazer antes de permitir. Senha e cartão nunca entram no pedido.</p>
<p>Agentes costumam exigir plano pago. Veja o preço na página oficial da ferramenta antes de assinar, e comece pelo chat se ainda não tem um uso claro.</p>`,
    tarefa: 'Anote uma tarefa que você repete toda semana e termina em um arquivo. Essa é a sua primeira candidata para um agente.',
  },
  {
    slug: 'caminhos-de-renda', titulo: 'Quatro caminhos para ganhar com IA', tempo: 6,
    resumo: 'Serviço, produto digital, site ou conteúdo: o que cada um pede de você e o lado ruim que ninguém conta.',
    corpo: `<p>A IA encurta a produção. Ela não encontra o cliente por você. Por isso, escolha o caminho pelo tipo de esforço que você aguenta manter.</p>
<h2>Serviço para negócio local</h2><p>Página simples, cardápio, planilha de controle. É onde costuma ser mais curto o caminho até alguém pagar. <strong>Lado ruim:</strong> você precisa conversar com gente e atender depois.</p>
<h2>Produto digital</h2><p>Planilha, guia ou modelo que resolve um problema pequeno. Feito uma vez, vende várias. <strong>Lado ruim:</strong> sem alguém para ver a oferta, não vende.</p>
<h2>Site com visitas</h2><p>Calculadoras e páginas que respondem a uma dúvida. <strong>Lado ruim:</strong> demora meses para o Google confiar, e pode não acontecer.</p>
<h2>Conteúdo em rede social</h2><p>Vídeos e posts que levam para uma oferta. <strong>Lado ruim:</strong> exige constância, e o alcance não está na sua mão.</p>
<h2>Como decidir</h2><p>Se precisa de dinheiro logo, comece por serviço. Se tem um salário e poucas horas, um produto pequeno cabe melhor. Escolha um só por 30 dias.</p>
<p>Não existe ganho garantido em nenhum deles.</p>`,
    tarefa: 'Escreva quantas horas por semana você tem e escolha um caminho. Depois, liste três pessoas que teriam aquele problema.',
  },
  {
    slug: 'golpes', titulo: 'Como reconhecer um golpe de renda com IA', tempo: 3,
    resumo: 'Seis sinais para fechar a página antes de pagar.',
    corpo: `<h2>Os sinais</h2><ul><li>Promete valor certo por dia ou por semana.</li><li>Diz que a IA faz tudo e você não precisa trabalhar.</li><li>Pede um depósito para liberar um ganho.</li><li>Mostra um contador que recomeça quando você atualiza a página.</li><li>Traz depoimento sem nome completo nem jeito de verificar.</li><li>Pede a senha do banco, um código recebido por SMS ou acesso remoto ao celular.</li></ul>
<h2>Antes de comprar qualquer curso</h2><p>Leia o que vem dentro, quem vende e a regra de reembolso. Nas compras feitas pela internet, o Código de Defesa do Consumidor dá 7 dias para desistir, contados da compra ou do recebimento (artigo 49).</p><p>Vale para os nossos cursos também.</p>`,
    fontes: [['Código de Defesa do Consumidor, artigo 49', 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm']],
    tarefa: 'Abra o último anúncio de renda extra que apareceu para você e conte quantos dos seis sinais ele tem.',
  },
];

// Notícia: só com fonte aberta e conferida. Guarde a data em que foi conferida em `data`.
exports.noticias = [
  {
    slug: 'escola-da-nuvem-curso-ia-gratuito', data: '2026-12-30', assunto: 'Cursos grátis', titulo: 'Escola da Nuvem recebe inscrições para curso gratuito e on-line de IA',
    resumo: 'São 60 horas, para maiores de 18 anos com renda de até R$ 3.000 por pessoa da família. A data da próxima turma ainda não saiu.',
    corpo: `<p>A Escola da Nuvem, organização sem fins lucrativos, está com inscrições abertas para o AWS AI Practitioner, curso gratuito sobre inteligência artificial nos serviços da Amazon. São 24 horas de aulas ao vivo, duas vezes por semana, das 19h às 22h, e 36 horas de videoaulas.</p>
<h2>Quem pode</h2><p>Quem tem 18 anos ou mais, mora em qualquer cidade do Brasil, tem renda de até R$ 3.000 por pessoa da família e concluiu o ensino médio ou conclui neste ano. Também é preciso ter computador com internet.</p>
<h2>Antes de se inscrever</h2><p>O curso não é para quem está começando do zero: a escola pede conhecimentos básicos de computação em nuvem para acompanhar as aulas. Programação não é exigida. A inscrição não garante vaga, e as datas da próxima turma ainda serão divulgadas.</p>
<h2>O que é pago</h2><p>O curso não tem custo, e a escola avisa que não se deve aceitar pedido de pagamento para ser aluno. O exame oficial da Amazon, para o qual o curso prepara, é cobrado à parte: US$ 100, segundo o portal Baguete.</p>`,
    fontes: [['Escola da Nuvem: página do curso', 'https://mkt.escoladanuvem.org/cursos/ia-practitioner'], ['Baguete: Escola da Nuvem tem curso grátis', 'https://www.baguete.com.br/noticias/escola-da-nuvem-tem-curso-gratis-de-aws-ai-practitioner']],
  },
  {
    slug: 'claude-5-6-no-claude-code', data: '2026-12-30', assunto: 'Ferramentas', titulo: 'Claude Code passa a usar os modelos Opus 5.6 e Sonnet 5.6 como padrão',
    resumo: 'A mudança veio na versão 2.1.354, de 21 de dezembro, e vale para a maioria dos planos.',
    corpo: `<p>O Claude Code, agente de programação da Anthropic, trocou os modelos que usa por padrão. A versão 2.1.354, de 21 de dezembro de 2026, incluiu o Claude Opus 5.6 e o Claude Sonnet 5.6, que passam a ser os modelos padrão das suas famílias na maioria dos planos.</p>
<h2>O que muda para você</h2><p>Quem usa pela API paga por quantidade de texto. O registro oficial informa, por milhão de tokens, US$ 4 na entrada e US$ 20 na saída para o Opus 5.6, e US$ 2 e US$ 10 para o Sonnet 5.6. Um token é um pedaço de palavra.</p>
<h2>O que fazer</h2><p>Digite <code>claude --version</code> no terminal para ver a sua versão. Se você tem uma rotina pronta, rode uma vez e confira o resultado: um modelo novo pode responder de outro jeito ao mesmo pedido.</p>`,
    fontes: [['Registro de mudanças do Claude Code (em inglês)', 'https://code.claude.com/docs/en/changelog']],
  },
  {
    slug: 'marco-legal-ia-camara', data: '2026-12-30', assunto: 'Leis', titulo: 'Marco legal da IA termina dezembro sem votação na Câmara',
    resumo: 'O PL 2338/2023 entrou na pauta do Plenário, mas a sessão de 21 de dezembro terminou sem analisar o texto.',
    corpo: `<p>O projeto que cria regras para a inteligência artificial no Brasil, o PL 2338/2023, continua sem votação na Câmara dos Deputados. No dia 16 de dezembro, o relator, deputado Aguinaldo Ribeiro (PP-PB), apresentou o parecer preliminar. Em 21 de dezembro, o registro da Câmara diz que a matéria não foi apreciada porque a Ordem do Dia foi encerrada.</p>
<h2>O que muda para você</h2><p>Por enquanto, nada: um projeto em discussão não obriga ninguém. As leis que já existem, como a de proteção de dados e o Código de Defesa do Consumidor, continuam valendo para quem usa IA no trabalho.</p>
<h2>O que vem depois</h2><p>O texto já passou pelo Senado. Se a Câmara aprovar com mudanças, ele volta para os senadores antes de ir à sanção.</p>`,
    fontes: [['Câmara dos Deputados: tramitação do PL 2338/2023', 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262']],
  },
  {
    slug: 'senai-goiania-200-vagas-ia', data: '2026-12-30', assunto: 'Cursos grátis', titulo: 'Senai abre 200 vagas gratuitas em curso presencial de IA em Goiânia',
    resumo: 'A pré-inscrição vai até 18 de janeiro de 2027. É preciso ter 14 anos ou mais e o ensino fundamental completo.',
    corpo: `<p>A Faculdade Senai Fatesg, em Goiânia, está com pré-inscrições abertas para o curso de Assistente de Desenvolvimento de Inteligência Artificial. São 200 vagas gratuitas, em cinco turmas de 40 alunos, com aulas presenciais aos sábados, das 8h às 17h.</p>
<h2>Quem pode</h2><p>Pessoas a partir de 14 anos que concluíram o 9º ano. Entre os documentos pedidos estão RG, CPF, comprovante de endereço, comprovante de escolaridade e declaração de baixa renda.</p>
<h2>Prazo</h2><p>A pré-inscrição vai até 18 de janeiro de 2027. Confirme as regras com a unidade antes de ir.</p>
<h2>Mora em outro lugar?</h2><p>O Sebrae tem um curso on-line e gratuito de 5 horas sobre ChatGPT e outras ferramentas, voltado a pequenos negócios.</p>`,
    fontes: [['Curta Mais: vagas do Senai em Goiânia', 'https://curtamais.com.br/goiania/senai-vagas-gratuitas-ia-goiania/'], ['Mais Goiás: vagas do Senai em Goiânia', 'https://www.maisgoias.com.br/brasil/concursos/senai-abre-200-vagas-para-curso-gratuito-de-inteligencia-artificial-em-goiania/'], ['Sebrae: Inteligências Artificiais e ChatGPT', 'https://rs.loja.sebrae.com.br/curso-online-inteligencias-artificiais-e-chat-gpt']],
  },
];
