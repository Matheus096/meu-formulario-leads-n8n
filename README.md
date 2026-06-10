# Form de Captura de Leads com Automação n8n

Este projeto consiste em uma aplicação full-stack para captura de leads. Ele une uma interface moderna em React a um fluxo automatizado de backend gerenciado pelo n8n, distribuindo os dados para um banco PostgreSQL e disparando notificações em tempo real.

## Tecnologias Utilizadas

* **Front-end:** React, Vite, Tailwind CSS v4, Lucide React
* **Automação/Back-end:** n8n (Workflow Engine)
* **Banco de Dados:** Supabase (PostgreSQL)
* **Notificação:** Discord Webhooks

## Como Importar a Automação (n8n)

A lógica do backend está totalmente documentada na pasta `/n8n-workflow`. Para rodar na sua máquina:

1. Certifique-se de ter o n8n instalado localmente (`npm install n8n -g`).
2. Inicie o n8n no seu terminal.
3. Crie um novo fluxo vazio.
4. Clique nos três pontinhos `...` no canto superior direito > **Import from file**.
5. Selecione o arquivo `n8n-workflow/n8n-workflow.json`.
6. Configure suas credenciais locais do Supabase e do Webhook do Discord.

## Como Rodar o Front-end

```bash
# Instalar as dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev