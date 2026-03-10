# Sistema Web de Biblioteca

Projeto simples com:
- **HTML** para interface
- **CSS** para estilização
- **JavaScript** para interações em memória
- **SQL** para modelagem do banco de dados

## Funcionalidades
- Cadastro de livros
- Cadastro de usuários
- Empréstimo de livros
- Devolução
- Listagem de livros

## Como executar
Abra o `index.html` no navegador ou rode um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Banco de dados
O script `schema.sql` cria as tabelas necessárias (`users`, `books`, `loans`).
