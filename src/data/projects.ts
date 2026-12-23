export interface Project {
  title: string;
  icon: string;
  kind: "main" | "more";
  problem: string;
  solution: string;
  metrics: string;
  tech: string[];
  link: string;
  demo: string | null;
  architecture: string;
}

export const projects: Project[] = [
  {
    title: "OrbNOC",
    icon: "🛰️",
    kind: "main",
    problem: "Equipes de NOC de provedores de internet precisam de uma visão única e em tempo real da saúde da rede, hoje espalhada entre várias ferramentas.",
    solution: "Serviço de monitoramento de rede em tempo real, nascido da minha rotina de NOC: disponibilidade, latência, alertas de queda/recuperação/SLA, diagnóstico (ping, traceroute, DNS e teste de portas), notificações no Telegram, eventos via WebSocket para painel, mapa e wallboard de NOC e relatórios de SLA em janelas de 24h, 7d e 30d com exportação em CSV e Excel.",
    metrics: "Serviço Spring Boot único com threads virtuais, monitor em segundo plano com ICMP (ping) e fallback automático para TCP, atualização em tempo real via WebSocket, Argon2 para senhas, JWT em cookie httpOnly + SameSite, proteção CSRF por origem, comandos de diagnóstico sem shell, migrações Flyway e testes unitários com Maven.",
    tech: ["Java 21", "Spring Boot 4.1", "PostgreSQL 16", "Flyway", "WebSocket", "Apache POI", "Docker"],
    link: "https://github.com/adanwilliamdev/OrbNOC",
    demo: null,
    architecture: "Cliente ⇄ HTTP/WebSocket ⇄ OrbNOC (Spring Boot: API REST + WebSocket + Monitor) → PostgreSQL",
  },
  {
    title: "FinPay",
    icon: "💳",
    kind: "main",
    problem: "Em uma carteira digital, duas operações simultâneas na mesma conta, uma requisição repetida por falha de rede ou um token roubado não podem gerar saldo errado nem sessão sequestrada.",
    solution: "Plataforma full stack de carteira digital e ledger: depósitos, saques, transferências entre usuários, reversão de operações com regras de autorização por perfil, histórico completo e dashboard com gráficos. Back-end em Java e Spring Boot, front-end em React.",
    metrics: "Locks pessimista e otimista com carteiras travadas em ordem de ID para evitar deadlock, idempotência via Idempotency-Key gravada na mesma transação do dinheiro, e operações rejeitadas registradas como FAILED. Sessão em cookies httpOnly com access token JWT curto e refresh token rotativo com detecção de reuso, CSRF, bloqueio progressivo de login e rate limit com Redis (script Lua). Migrations Flyway, testes de integração com PostgreSQL real (Testcontainers), incluindo concorrência, e CI no GitHub Actions.",
    tech: ["Java 21", "Spring Boot 3.5", "Spring Security", "PostgreSQL", "Redis", "Flyway", "React", "Testcontainers", "Docker Compose"],
    link: "https://github.com/adanwilliamdev/finpay",
    demo: null,
    architecture: "React → nginx → Spring Boot (JWT/CSRF, rate limit) → Services (locks + idempotência) → PostgreSQL (ledger, Flyway) · Redis",
  },
  {
    title: "Ticketing System",
    icon: "🎟️",
    kind: "main",
    problem: "Sistemas de venda de ingressos precisam lidar com muitos usuários disputando o mesmo assento sem gerar overbooking nem pagamento duplicado.",
    solution: "Sistema de reservas e pagamentos no estilo Ticketmaster, pensado para alta concorrência: reserva temporária de 10 minutos (configurável) com expiração automática por job agendado.",
    metrics: "Lock distribuído próprio sobre Redis somado a pessimistic locking no banco, pagamentos com chave de idempotência e testes unitários (JUnit 5 e Mockito) cobrindo reserva, expiração, idempotência e falha de gateway.",
    tech: ["Java 21", "Spring Boot 3", "PostgreSQL", "Redis", "Flyway", "Docker", "JUnit 5", "Mockito"],
    link: "https://github.com/adanwilliamdev/ticketing-system",
    demo: null,
    architecture: "Controller → Service → Redis (lock distribuído) → PostgreSQL (pessimistic locking)",
  },
  {
    title: "Baia",
    icon: "🏢",
    kind: "main",
    problem: "Em um SaaS multi-tenant, o dado de uma organização nunca pode vazar para outra.",
    solution: "API SaaS multi-tenant de projetos e tarefas, com um schema PostgreSQL por organização, papéis, planos com limites de uso e auditoria.",
    metrics: "Tenant resolvido pelo JWT, refresh token com rotação, auditoria na mesma transação da operação, métricas Prometheus, logs correlacionados e testes com Testcontainers.",
    tech: ["Java 21", "Spring Boot 4", "PostgreSQL 16", "Flyway", "JWT", "Testcontainers", "Docker"],
    link: "https://github.com/adanwilliamdev/baia",
    demo: null,
    architecture: "Cliente → filtros (rate limit, JWT, tenant) → Services → Hibernate multi-tenant → PostgreSQL",
  },
  {
    title: "Burger & Pizza House",
    icon: "🍔",
    kind: "main",
    problem: "Hamburguerias e pizzarias precisam que pedido, estoque e caixa permaneçam consistentes entre si.",
    solution: "ERP para pedidos, produtos, receitas, estoque, pagamentos e vendas. Pizzas com até quatro sabores e baixa de ingredientes conforme a receita.",
    metrics: "Histórico auditável de estoque, devolução de ingredientes em cancelamentos, Spring Security com JWT e CSRF, Flyway, JUnit 5 e CI no GitHub Actions.",
    tech: ["Java 21", "Spring Boot 4.1", "PostgreSQL 16", "Redis", "Flyway", "Thymeleaf", "Docker"],
    link: "https://github.com/adanwilliamdev/Burger-Pizza-House",
    demo: null,
    architecture: "Thymeleaf/htmx e API REST → Spring Boot → PostgreSQL · Redis",
  },
  {
    title: "Geo-Explorer",
    icon: "🗺️",
    kind: "main",
    problem: "Assistentes de IA precisam de ferramentas padronizadas para consultar dados e executar ações.",
    solution: "Servidor MCP em TypeScript com trilhas de aprendizagem, desafios, quizzes corrigidos no servidor e certificados verificáveis.",
    metrics: "Certificados assinados com HMAC-SHA256, verificação pública, exclusão de dados pessoais (LGPD) e testes com Jest. Feito no Bootcamp IBM Bob.",
    tech: ["TypeScript", "Node.js", "MCP", "Jest", "Docker"],
    link: "https://github.com/adanwilliamdev/Geo-Explorer",
    demo: null,
    architecture: "Cliente MCP → servidor MCP (stdio) → serviços de domínio",
  },
  {
    title: "Carranca Bank",
    icon: "🏦",
    kind: "more",
    problem: "Transferências simultâneas ou reenviadas não podem gerar saldo errado.",
    solution: "Internet banking fictício de estudo, com PIX, TED, extrato, lock pessimista, idempotência e auditoria append-only.",
    metrics: "Testcontainers e JaCoCo.",
    tech: ["Java 17", "Spring Boot 3.2", "PostgreSQL", "Flyway", "Docker"],
    link: "https://github.com/adanwilliamdev/carranca-bank",
    demo: null,
    architecture: "Thymeleaf e API REST → Services → JPA → PostgreSQL",
  },
  {
    title: "Farol",
    icon: "📡",
    kind: "more",
    problem: "Quem mantém APIs no ar precisa saber da queda antes do cliente.",
    solution: "Monitoramento de sites e APIs com incidentes automáticos, alertas, aviso de expiração de SSL e página de status pública.",
    metrics: "Threads virtuais e métricas Prometheus.",
    tech: ["Java 21", "Spring Boot 3.3", "Vaadin", "PostgreSQL", "Docker"],
    link: "https://github.com/adanwilliamdev/farol",
    demo: null,
    architecture: "Scheduler → checagens → incidentes → PostgreSQL",
  },
  {
    title: "SVA · Sua Vaga Aqui",
    icon: "🧑‍💼",
    kind: "more",
    problem: "Recrutadores gastam tempo triando currículos que pouco têm a ver com a vaga, e candidatos não sabem onde se encaixam.",
    solution: "Plataforma de recrutamento que conecta candidatos e recrutadores e calcula a compatibilidade entre currículo e vaga com TF-IDF, similaridade de cosseno e matching de habilidades. Aplicação 100% em Java 21, com HTML renderizado no servidor e persistência via JDBC.",
    metrics: "JWT e proteção CSRF (double-submit cookie), testes cobrindo algoritmo de compatibilidade, segurança, endpoints e upload, e CI no GitHub Actions que valida a imagem Docker e sobe a aplicação com PostgreSQL.",
    tech: ["Java 21", "JDBC", "PostgreSQL", "TF-IDF", "GitHub Actions", "Docker"],
    link: "https://github.com/adanwilliamdev/sva-platform",
    demo: null,
    architecture: "Navegador → Servidor Java (HTML no servidor) → Matching TF-IDF/cosseno → PostgreSQL (JDBC)",
  },
];
