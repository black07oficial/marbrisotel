Nome do Projeto:MarBrisotel

1. Visão geral do website
Objetivo: Promover um hotel localizado em Angola luanda Baira Mar, destacando suas acomodações, gastronomia, spa, pacotes e eventos para incentivar reservas diretas.

Tipo: Landing Page Institucional / Portal de Reservas de Hotel de Luxo. O design transmite sofisticação, elegância e exclusividade.

2. Estrutura de layout
O layout é composto por seções horizontais de largura total (full-width), alternando cores de fundo para separar o conteúdo. Há uma barra de navegação superior (transparente no início) e uma barra de ferramentas flutuante na parte inferior (Sticky Bottom Bar).

Seções (em ordem de rolagem):

Hero: Vídeo/Imagem de fundo cobrindo a tela toda com o nome do hotel em grande destaque.

Introdução: Fundo branco, tipografia grande (Serif) e imagens de apresentação do ambiente.

Suites and Rooms: Fundo verde-escuro, exibição das acomodações em formato de galeria/carrossel horizontal.

Dining: Fundo rosa/bege claro, foco em restaurantes com layout de imagens sobrepostas.

Hotel Details: Fundo branco, lista minimalista de informações práticas (check-in, clima, etc.).

Wellness & Spa: Fundo verde-escuro, layout assimétrico com imagens do spa.

Packages and Offers: Fundo branco, grid/carrossel de cards com promoções.

Palace Weddings: Fundo verde-escuro, layout estilo masonry com imagens de casamentos.

FAQ: Fundo bordô/vinho, formato de acordeão (lista expansível).

Footer: Fundo verde-escuro, formulário de newsletter, links úteis e informações de contato.

Hierarquia visual:
A tipografia Serif gigantesca lidera a atenção do usuário para os títulos das seções. As imagens de alta qualidade vêm em segundo lugar, servindo como prova visual do luxo. Os botões de Call to Action (CTA), geralmente preenchidos e com setas, guiam a ação final (Booking).

3. Elementos de UI
Tipografia:

Headings (Títulos): Fonte Serif elegante, de alto contraste (ex: Playfair Display, Lora ou similar). Usada em tamanhos muito grandes.

Body (Texto corrido) e Labels: Fonte Sans-serif geométrica e limpa (ex: Inter, Helvetica Neue).

Cores Estimadas:

Verde Escuro (Primary/Background): #1A3224 (estimativa)

Bege/Areia (Texto sobre fundo escuro): #E8DECC (estimativa)

Branco/Off-white (Background secundário): #F8F8F8 (estimativa)

Rosa Claro/Nude (Background Dining): #F2E6E6 (estimativa)

Bordô/Vinho (Background FAQ): #7A2E3D (estimativa)

Botões: Tons de bege e marrom claro.

Botões: Estilo retangular, sem bordas arredondadas (sharp edges), geralmente contendo o texto em caixa alta e uma seta apontando para a direita (→). Ex: "BOOKING NOW →", "LEARN MORE →".

Imagens: Fotografias retangulares de altíssima qualidade. Algumas possuem cantos vivos, outras formam composições de tamanhos variados para quebrar a monotonia do grid.

Barra Fixa (Sticky Bottom Bar): Um elemento persistente na base da tela contendo um botão rápido de reserva e uma barra de busca. Perto do final do vídeo (0:46), ela se expande em um painel completo de seleção de datas e hóspedes.

4. Animações (EXTREMAMENTE DETALHADO)
O site possui um padrão claro de animações baseadas em "Reveal" (revelação) ativadas por scroll.

A. Entrada Inicial (Hero Section - Load)
Elemento: Fundo da tela (cortina inicial).

Tipo: Fade out e Scale down (leve).

Duração: ~800ms.

Easing: Ease-out.

Elemento: Título principal "The lorax Hotel".

Tipo: Slide up com Fade in (mascarado por linha). O texto parece emergir de uma linha invisível.

Direção: Baixo → Cima.

Duração: ~1000ms.

Delay: ~300ms após o início do carregamento.

Easing: Custom Cubic-Bezier (inicia rápido, termina lento e suave - ex: [0.16, 1, 0.3, 1]).

Elemento: Header (Logo, Menu, Botão) e Card de avaliação sobreposto.

Tipo: Fade in sutil com leve deslocamento em Y.

Delay: ~600ms (após o título principal iniciar).

B. Padrão de Títulos de Seção (Scroll Trigger)
Aplica-se a: "Escape to our luxurious...", "Suites and Rooms", etc.

Elemento: Palavras do título.

Tipo: Text Reveal (Slide up mascarado, palavra por palavra ou letra por letra). O texto entra no eixo Y cortado por um contêiner com overflow: hidden.

Direção: Baixo → Cima (Y: 50px → 0).

Duração: ~600ms por bloco de texto.

Delay: Staggered (cascata) de ~50ms a 100ms entre as palavras/linhas.

Easing: Cubic-Bezier fluido (estilo "spring" com baixo bounce).

Trigger: Intersection Observer (quando o elemento entra ~20% na viewport).

C. Padrão de Imagens e Cards (Scroll Trigger)
Aplica-se a: Imagens dos quartos, fotos do spa, cards de pacotes.

Elemento: Contêiner da Imagem/Card.

Tipo: Fade in + Slide Up.

Direção: Baixo → Cima (Y: 40px → 0).

Duração: ~800ms.

Delay: Se houver múltiplas imagens (ex: Suites and Rooms), elas entram em cascata (stagger de ~100ms) da esquerda para a direita ou do centro para as bordas.

Easing: Ease-out.

D. Transição da Barra Inferior (Interação/Scroll específico)
Elemento: Sticky Booking Bar (visível a partir de 0:46).

Tipo: Expansão de altura e revelação de conteúdo interno.

Ação: Ao clicar no botão de busca ou reserva na barra contraída, a barra desliza para cima (aumenta o height), revelando os inputs de "Check-in", "Check-out", "Guests".

Duração: ~400ms.

Easing: Ease-in-out.

5. Interações
Scroll Behavior: O principal motor de interação do site. As animações só ocorrem uma vez quando a seção entra na tela (provavelmente usando once: true no observer). A rolagem é suave, sem "scroll jacking", mas com um fluxo visual contínuo ditado pelas entradas dos elementos.

Hover Effects (Inferidos, padrão de luxo):

Botões: Leve mudança na cor de fundo (escurecimento ou clareamento) e movimento da seta alguns pixels para a direita.

Imagens/Cards: Possível leve zoom in na imagem dentro de um contêiner com overflow: hidden (efeito Ken Burns muito sutil).

Click Behaviors:

FAQ: Ao clicar no "+", o item do acordeão desliza para baixo revelando a resposta, e o ícone gira para um "-".

Navegação de Carrosséis (seção Offers): Cliques nas setas "Next/Prev" deslizam o container de cards horizontalmente.

6. Especificação estilo Framer Motion (Código Exemplo)
Abaixo, como você estruturaria os padrões de animação detectados usando React e Framer Motion.

A. Animação de Título Revelado (Text Reveal)

JavaScript
const revealVariants = {
  hidden: { opacity: 0, y: 50, skewY: 5 }, // O skew dá um toque extra de movimento
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] // Easing elegante
    }
  }
};

// Uso em componente (exigiria quebrar a string em palavras)
<motion.span variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
  Palavra
</motion.span>
B. Cascata de Cards/Imagens (Staggered Children)

JavaScript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay entre cada imagem
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

// Uso
<motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
   <motion.div variants={itemVariants}> Card 1 </motion.div>
   <motion.div variants={itemVariants}> Card 2 </motion.div>
</motion.div>
7. Fluxo frame por frame (Resumo da Experiência)
00:00 - 00:03: A página carrega. Um fundo branco/cinza é recolhido, revelando a grandiosa imagem do herói. A tipografia "The lorax Hotel" surge majestosamente de baixo para cima como se nascesse do chão.

00:04 - 00:07: O usuário começa a rolar. O fundo muda para branco. O texto "Escape to our luxurious hotel..." não apenas aparece, mas se "desenrola" na tela, criando expectativa antes das fotos de apoio surgirem logo abaixo, também subindo.

00:08 - 00:14: Mudança drástica para fundo verde-escuro (Suites). O contraste chama a atenção. O título entra de forma idêntica. As imagens dos quartos entram flutuando da direita/baixo, parando em posições assimétricas, criando uma composição visual rica.

00:15 - 00:22: Nova seção (Dining) com fundo rosado. O padrão de animação se repete (título primeiro, imagens flutuando para cima depois). Existe um controle de galeria indicando que mais conteúdo existe lateralmente.

00:23 - 00:29: Seções mais rápidas (Details e Spa). Informações em lista surgem rapidamente de baixo para cima.

00:30 - 00:39: Seção clara de "Offers" e escura de "Weddings". O design usa grids de imagens que carregam sequencialmente (stagger), dando a sensação de uma revista sendo folheada.

00:40 - 00:51: Fim da página. As perguntas frequentes (FAQ) estão em uma seção contrastante bordô. O rodapé verde escuro fecha o design. Ao final (0:46), notamos que a barra fixa inferior não é apenas um botão, mas se expande fluidamente em um menu complexo de reserva (Date picker e Guest selector).

8. Sugestão de Stack Tecnológico
Para recriar este site com perfeição em performance, SEO e fidelidade de animações, a stack ideal seria:

Framework: Next.js (React). Ideal para renderização do lado do servidor (SSR) ou geração estática (SSG), cruciais para o tempo de carregamento e SEO de um site de hotel.

Estilização: Tailwind CSS. Permite a construção rápida do layout e fácil gestão das paletas de cores complexas (Dark Green, Maroon, Cream).

Animações: Framer Motion. Absolutamente essencial para recriar as animações de scroll (Intersection Observers embutidos com whileInView), texto revelado e transições complexas de layout (como a barra de reservas expandindo, utilizando <AnimatePresence> e layout).

Tipografia: @next/font (Google Fonts) ou fontes locais otimizadas para carregar a tipografia pesada em Serif sem causar Cumulative Layout Shift (CLS).

Componentes UI (Opcional): Radix UI ou Shadcn/ui como base "headless" para o acordeão do FAQ e o seletor de datas complexo na barra inferior, mantendo controle total sobre a aparência.