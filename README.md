# Aula prática — Pipelines de CI/CD

Repositório-base para a disciplina **Integração e Entrega Contínua** — Desenvolvimento de Software Multiplataforma, FATEC Jacareí.

## Objetivo didático
Construir, testar, empacotar e publicar uma API simples de cadastro de clientes, observando os critérios de qualidade que devem ser atendidos antes da promoção de uma versão.

## Tecnologias
- Node.js 22 e TypeScript
- Fastify e API REST
- Testes automatizados com o test runner nativo do Node.js
- Docker
- GitHub Actions e GitHub Container Registry (GHCR)

## Estrutura
```text
src/                 Código da API
tests/               Testes automatizados
database/            Script SQL inicial
.github/workflows/   Pipeline de CI
Dockerfile           Imagem da aplicação
```

## Pré-requisitos
- Git e conta GitHub
- Node.js 22+
- Docker Desktop com suporte a Linux containers
- VS Code (recomendado)

## Executar localmente
1. Clone seu repositório de atividade.
2. Instale dependências: `npm install`.
3. Copie `.env.example` para `.env` e ajuste as variáveis.
4. Execute `npm run dev`.
5. Acesse `http://localhost:3000/health`.

> Esta versão inicial usa armazenamento em memória para manter o primeiro exercício simples e executável. O script SQL está disponível como extensão didática para a etapa de persistência com MySQL.

## Testes e qualidade
```bash
npm test
npm run lint
npm run build
```

O pipeline executa instalação reproduzível, lint, testes e compilação. Uma falha em qualquer etapa impede a conclusão bem-sucedida da CI.

## Construir e executar com Docker
```bash
docker build -t aula-cicd-api:local .
docker run --rm -p 3000:3000 aula-cicd-api:local
```

## Endpoints
- `GET /health` — verificação básica de disponibilidade
- `GET /clientes` — lista clientes
- `POST /clientes` — cadastra cliente

Exemplo:
```bash
curl -X POST http://localhost:3000/clientes \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana Souza","cpf":"12345678901","data_de_nascimento":"1995-04-20"}'
```

## Atividade dos alunos
1. Crie sua cópia do repositório usando **Use this template** (quando habilitado pelo professor) ou faça um Fork.
2. Clone sua cópia e execute a aplicação localmente.
3. Execute os testes e identifique o resultado esperado.
4. Introduza deliberadamente um defeito em uma validação e observe a falha da CI.
5. Corrija o defeito e confirme a execução bem-sucedida.
6. Analise o artefato publicado e discuta critérios para promoção a staging e produção.

## Critérios de promoção discutidos na aula
- Pipeline de CI concluído sem falhas.
- Testes automatizados aprovados.
- Build reproduzível.
- Imagem identificada por tag imutável (SHA do commit).
- Smoke test da versão implantada aprovado.
- Aprovação explícita antes da produção.

## Observações
Este repositório é um laboratório didático, não uma aplicação pronta para uso com dados pessoais reais. Não armazene senhas ou segredos no código. Configure segredos no GitHub Actions antes de habilitar publicação de imagens.
