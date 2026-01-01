# 📝 ToDo List API

API RESTful para gerenciamento de tarefas (To-Do List), permitindo criar, listar, atualizar e remover tarefas.

Este projeto foi desenvolvido com **Node.js**, **Express** e **MongoDB**, com foco em **estudo, prática de APIs REST e portfólio**.

---

## 🚀 Tecnologias Utilizadas

* Node.js
* Express
* MongoDB
* Mongoose
* Nodemon (modo desenvolvimento)

---

## 📦 Funcionalidades

* Criar uma nova tarefa
* Listar todas as tarefas
* Atualizar o status de uma tarefa
* Remover uma tarefa

---

## ⚙️ Configuração do Ambiente

### Pré-requisitos

* Node.js instalado
* MongoDB (local ou em nuvem, ex: MongoDB Atlas)

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto e adicione:

```env
DB_STRING_CONNECTION=sua_string_de_conexao_do_mongodb
```

---

## ▶️ Como Executar o Projeto

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
```

2. Acesse a pasta do projeto:

```bash
cd seu-repositorio
```

3. Instale as dependências:

```bash
npm install
```

4. Execute a aplicação em modo desenvolvimento:

```bash
npm run dev
```

A API estará disponível em:

```
http://localhost:5000
```

*(ou na porta configurada no projeto)*

---

## 📌 Modelo de Tarefa (Task)

Uma tarefa possui a seguinte estrutura:

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Estudar Node.js",
  "description": "Revisar conceitos de API REST",
  "status": "pending",
  "createdAt": "2024-01-01T10:00:00.000Z"
}
```

### Regras:

* O campo `_id` é gerado automaticamente pelo MongoDB (`ObjectId`)
* `title` é **obrigatório** e **único**
* `status` inicia como **pending** por padrão
* `createdAt` é gerado automaticamente
* Não é necessário enviar `_id` ao criar uma tarefa

---

## 🔗 Endpoints

### ➕ Criar uma nova tarefa

**POST** `/tasks`

**Body:**

```json
{
  "title": "Estudar Node.js",
  "description": "Revisar conceitos de API REST"
}
```

---

### 📄 Listar todas as tarefas

**GET** `/tasks`

**Response:**

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Estudar Node.js",
    "description": "Revisar conceitos de API REST",
    "status": "pending",
    "createdAt": "2024-01-01T10:00:00.000Z"
  }
]
```

---

### 🔄 Atualizar status da tarefa

**PUT** `/tasks/{id}`

> `{id}` corresponde ao `_id` da tarefa no MongoDB

**Body:**

```json
{
  "status": "completed"
}
```

---

### ❌ Remover uma tarefa

**DELETE** `/tasks/{id}`

> `{id}` corresponde ao `_id` da tarefa no MongoDB

---

## 👨‍💻 Autor

Projeto desenvolvido para fins de **aprendizado e portfólio**.
