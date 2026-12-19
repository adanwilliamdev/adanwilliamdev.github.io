# Olá, eu sou o Adan William 👋

**Desenvolvedor Backend Java | Spring Boot | PostgreSQL | Docker**
Busco minha primeira oportunidade como **Desenvolvedor Backend Java Júnior**.

Mais de 5 anos em infraestrutura crítica de provedores de Internet (N2/N3, NOC) e hoje construo APIs REST e serviços backend com foco em **regras de negócio, segurança e consistência de dados**. Meus projetos têm testes, Docker Compose para subir tudo com um comando e README com instruções para rodar.

🌐 [Portfólio](https://adanwilliamdev.github.io/) · 💼 [LinkedIn](https://www.linkedin.com/in/awosantos)

---

## 🛠️ Stack

| Área | Tecnologias |
| --- | --- |
| **Backend** | Java 17/21 (threads virtuais) · Spring Boot 3/4 · Spring Security (JWT, BCrypt, CSRF) · Spring Data JPA/Hibernate · Spring Cloud Gateway · Spring AI · WebSocket/STOMP · multi-tenancy (schema por tenant) |
| **Dados e infra** | PostgreSQL · Redis (Redisson, rate limit) · Flyway · Docker · Docker Compose · GitHub Actions (CI/CD) · Maven |
| **Qualidade** | JUnit 5 · Mockito · Testcontainers · JaCoCo · Swagger/OpenAPI · Prometheus/Actuator |
| **Também já usei** | React · Python (FastAPI, scikit-learn) · Node.js (Express, Prisma) |

---

## ⭐ Projetos em destaque

### 💳 [FinPay](https://github.com/adanwilliamdev/finpay)
Carteira digital com **ledger transacional**: depósitos, saques, transferências e **reversão de operações** com regras de autorização por perfil. Integridade financeira com **locks pessimista e otimista** (carteiras travadas em ordem de ID para evitar deadlock), **idempotência** via `Idempotency-Key` gravada na mesma transação do dinheiro e operações rejeitadas registradas como `FAILED`. Sessão em cookies `httpOnly` com **access token JWT curto e refresh token rotativo com detecção de reuso**, CSRF, bloqueio progressivo de login e **rate limit com Redis**. Testes de integração com **PostgreSQL real (Testcontainers)**, incluindo concorrência, e CI no GitHub Actions. Front-end em React.
`Java 21` `Spring Boot 3.5` `Spring Security` `PostgreSQL` `Redis` `Flyway` `React` `Testcontainers` `Docker`

### 🏢 [AWOS SaaS](https://github.com/adanwilliamdev/awos-saas)
API SaaS **multi-tenant** com **isolamento por schema** no PostgreSQL: cada organização tem suas próprias tabelas de projetos, tarefas e auditoria. Tenant resolvido pelo JWT, migrations Flyway independentes por tenant, **RBAC** com três papéis, **planos FREE/PRO/ENTERPRISE** com limites verificados com `SELECT ... FOR UPDATE` (402 ao estourar), refresh token com rotação e revogação de sessões ao detectar reuso, auditoria na mesma transação, erros no padrão RFC 9457, métricas **Prometheus** e CI com Testcontainers.
`Java 21` `Spring Boot 4` `Hibernate multi-tenant` `PostgreSQL` `Flyway` `Testcontainers` `Prometheus` `Docker`

### 🛰️ [OrbNOC](https://github.com/adanwilliamdev/OrbNOC)
Plataforma de monitoramento de rede em tempo real, nascida da minha rotina de NOC: disponibilidade e latência de roteadores, switches, servidores e serviços, com monitoramento contínuo por **ICMP (ping)** e **TCP (porta)** — o host só é marcado offline após N falhas seguidas, o que elimina falsos alarmes. Tempo real via **WebSocket** (eventos publicados para painel, mapa e wallboard), alertas de queda/recuperação/SLA com notificação opcional por **Telegram**, mapa de rede com layouts hierárquico/radial/em grade, **wallboard** em tela cheia para TVs de NOC, **relatórios de SLA** (24h, 7d, 30d) com exportação em CSV e Excel, e diagnóstico (ping, traceroute, DNS e teste de portas) a partir do servidor. Serviço Spring Boot único com threads virtuais, Argon2 para senhas, JWT em cookie `httpOnly` + `SameSite`, proteção CSRF por origem e comandos de diagnóstico executados sem shell.
`Java 21` `Spring Boot 4.1` `PostgreSQL` `Flyway` `WebSocket` `Apache POI` `Docker`

### 🎟️ [Ticketing System](https://github.com/adanwilliamdev/ticketing-system)
Sistema de reservas e pagamentos no estilo Ticketmaster, focado em **alta concorrência**: lock pessimista no banco, **lock distribuído com Redisson/Redis**, reserva temporária com expiração automática e **idempotência** em pagamentos. Testes unitários cobrindo reserva, expiração, idempotência e falha de gateway.
`Java 21` `Spring Boot` `PostgreSQL` `Redis` `Flyway` `Docker` `JUnit 5` `Mockito`

### 🏦 [AWOS Bank](https://github.com/adanwilliamdev/awosbank)
Internet Banking com dashboard, extrato com filtros, chaves PIX e **histórico de auditoria append-only** (trigger do PostgreSQL bloqueia `UPDATE`/`DELETE`; tentativas que falham também ficam registradas). Migrations com Flyway, testes unitários e de integração (incluindo **concorrência em transferências** e **Testcontainers com PostgreSQL real**), cobertura com JaCoCo e **CI/CD com GitHub Actions** publicando a imagem no GHCR.
`Java 17` `Spring Boot` `Spring Security` `PostgreSQL` `Flyway` `Testcontainers` `GitHub Actions` `Docker`

### 🔧 [Torque Gestão](https://github.com/adanwilliamdev/Torque_Gestao)
Sistema de gestão para oficinas: clientes, veículos, orçamentos com aprovação, ordens de serviço com **fluxo de estados controlado** e estoque com movimentações rastreáveis. Acesso por perfil (admin, gerente, recepção, mecânico), **controle de concorrência otimista** no estoque, **JWT com refresh token rotativo** e CSRF na interface web, testes de integração com Testcontainers.
`Java 21` `Spring Boot` `Spring Security` `PostgreSQL` `Flyway` `Testcontainers` `Docker`

---

## 📂 Outros projetos

- 📡 **[Uptime SaaS](https://github.com/adanwilliamdev/uptime-saas)**: monitoramento de disponibilidade de APIs com verificações em **threads virtuais**, **anti-flapping**, incidentes automáticos, alertas por webhook e e-mail, página de status pública, dashboard em tempo real (Vaadin) e métricas Prometheus. `Java 21` `Spring Boot` `Vaadin` `Testcontainers`
- 🧑‍💼 **[SVA · Sua Vaga Aqui](https://github.com/adanwilliamdev/sva-platform)**: plataforma de recrutamento com **matching currículo × vaga** por TF-IDF e similaridade de cosseno, JWT, CSRF e CI no GitHub Actions. `Java 21` `JDBC` `PostgreSQL`
- 📊 **[Dashboard Analytics](https://github.com/adanwilliamdev/Dashboard_Analytics)**: análise de finanças pessoais com orçamentos, **previsão de gastos**, **detecção de anomalias**, transações recorrentes e relatórios em Excel e PDF. `Java 21` `Spring Boot` `Redis` `Flyway`
- 🧩 **[TaskFlow (task-management)](https://github.com/adanwilliamdev/task-management)**: back-end de gerenciador de tarefas em **microsserviços** (API Gateway, Eureka, auth, usuários, tarefas e notificações), um banco por serviço e JWT validado localmente. `Spring Cloud` `Eureka` `Docker Compose`
- 📦 **[Itaú Java AI Order System](https://github.com/adanwilliamdev/itau-java-ai-order-system)**: API de pedidos com **4 padrões de projeto** (State, Chain of Responsibility, Strategy, Observer) e comandos de voz via Spring AI. Desafio final do programa Itaú Java AI (DIO).
- 📚 **[Study Planner](https://github.com/adanwilliamdev/study-planner)**: API de rotina de estudos com matérias, tarefas, cronograma, Pomodoro e **notificações em tempo real via WebSocket/STOMP**, autenticada por JWT. `Spring Boot` `WebSocket` `JWT`

---

## 🤖 IA e dados

- 🕵️ **[Detecção de Fraude](https://github.com/adanwilliamdev/deteccao_fraude_transacoes)**: pipeline de ML de ponta a ponta com features por cartão sem vazamento, split temporal, limiar por custo de negócio, IC95% e monitoramento de drift. `Python` `scikit-learn`
- 🏠 **[Real Estate Monitor](https://github.com/adanwilliamdev/real-estate-monitor)**: inteligência de mercado imobiliário com histórico por anúncio, dias no mercado e análise de preços com ML. `Python` `FastAPI` `Streamlit`
- 🗺️ **[Geo-Explorer](https://github.com/adanwilliamdev/Geo-Explorer)**: servidor MCP (Model Context Protocol) em TypeScript com ferramentas para trilhas de aprendizagem, desafios e certificados. Feito no Bootcamp IBM Bob.
- 📖 **[LivroCerto (assistente-virtual-ia)](https://github.com/adanwilliamdev/assistente-virtual-ia)**: assistente de recomendação de livros que só responde com base em uma base de conhecimento própria, com avaliação de métricas.

---

## 🎯 Foco atual

- Aprofundar Java e Spring Boot: segurança, testes de integração e mensageria (RabbitMQ/Kafka)
- Levar CI/CD (já em uso no AWOS Bank) para os demais projetos
- Encontrar uma equipe onde eu possa contribuir e aprender com profissionais mais experientes

---

📫 Vamos conversar? Me chame no [LinkedIn](https://www.linkedin.com/in/awosantos).
