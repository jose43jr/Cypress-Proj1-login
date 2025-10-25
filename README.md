Projeto 01 – Teste de Login (SauceDemo)
Objetivo

Validar o fluxo de autenticação (login/logout) de um e-commerce de demonstração chamado SauceDemo (https://www.saucedemo.com/
).
Este projeto foca em garantir que apenas usuários autorizados conseguem acessar a área interna do sistema e que o sistema responde corretamente a tentativas inválidas.

Esse tipo de teste é crítico em qualquer produto que tenha área restrita (checkout, dados pessoais, carrinho etc.). Se o login falha, ninguém compra. Se o login falha para quem NÃO deveria entrar, temos risco de segurança.

Ferramentas que serão usadas neste projeto:

Cypress (teste automatizado end-to-end)

Node.js / npm

VSCode

GitHub (para versionamento e portfólio)

Credenciais de teste conhecidas:

usuário: standard_user

senha: secret_sauce

Escopo dos Testes

Vamos validar:

Login com credenciais válidas.

Persistência da sessão após login (usuário navega logado).

Logout encerra a sessão.

Tentativas inválidas (senha errada, senha vazia).

Usuário bloqueado / não autorizado.

Comportamento de segurança em situações de abuso (múltiplas tentativas erradas, login vazio).

Esse conjunto representa um mínimo profissional de testes de autenticação.

Cenários de Teste
Cenários Positivos (login válido)

Login com credenciais válidas

Dado que o usuário acessa a página de login do SauceDemo
Quando ele preenche o campo Username com standard_user
E preenche o campo Password com secret_sauce
E clica no botão de Login
Então o sistema autentica o usuário com sucesso
E redireciona para a página de inventário/produtos
E exibe o título "Products"

Importância:
Esse é o caminho feliz. Ele prova que o login funciona com usuário válido.
Valida autenticação, redirecionamento e carregamento correto da área interna.
Se isso falhar, o sistema está basicamente inutilizável.

Manter sessão ativa após login bem-sucedido

Dado que o usuário já fez login com sucesso usando standard_user e secret_sauce
Quando ele navega entre páginas internas (por exemplo, de produtos para o carrinho)
Então o sistema mantém a sessão dele ativa
E ele continua tendo acesso às páginas internas sem voltar para a tela de login

Importância:
Garante que a sessão é persistida.
Se o sistema “esquece” que você logou e te joga de volta para o login a cada clique, isso é bug grave de sessão.

Logout disponível depois do login

Dado que o usuário fez login com sucesso
Quando ele abre o menu e seleciona Logout
Então o sistema encerra a sessão
E volta para a tela de login

Importância:
Garante que o usuário consegue sair com segurança.
Isso evita que outra pessoa use a sessão ativa em um computador compartilhado.
Login bom sem logout é porta aberta.

Cenários Negativos (erro, bloqueio, campo vazio)

Login com senha incorreta

Dado que o usuário acessa a página de login do SauceDemo
Quando ele preenche Username com standard_user
E preenche Password com uma senha incorreta (ex: senha_errada_123)
E clica no botão de Login
Então o sistema não deve autenticar o usuário
E deve permanecer na tela de login
E deve exibir uma mensagem de erro informando que o nome de usuário e/ou senha estão incorretos (exemplo comum: “Username and password do not match”)

Importância:
Garante que o sistema não libera acesso com credencial errada.
Também garante que o usuário recebe feedback claro e que não ocorre redirecionamento indevido para área interna.
Isso protege o sistema contra acesso indevido básico.

Tentativa de login sem preencher a senha

Dado que o usuário acessa a página de login do SauceDemo
Quando ele preenche o campo Username com standard_user
E deixa o campo Password em branco
E clica no botão de Login
Então o sistema não deve autenticar o usuário
E deve permanecer na tela de login
E deve exibir uma mensagem de erro indicando que a senha é obrigatória (por exemplo: “Password is required”)

Importância:
Valida regra de campo obrigatório.
Evita que o front-end/bot envie requisições quebradas para o back-end.
Isso reduz risco de comportamento inesperado e melhora usabilidade.

Usuário bloqueado / não autorizado

Dado que o usuário acessa a página de login do SauceDemo
Quando ele preenche o campo Username com um usuário bloqueado (por exemplo: locked_out_user)
E preenche o campo Password com secret_sauce
E clica no botão de Login
Então o sistema não deve autenticar o usuário
E deve permanecer na tela de login
E deve exibir uma mensagem clara informando que a conta está bloqueada / não tem acesso

Importância:
Aqui testamos autorização.
Não é só “senha certa ou errada”, é “esse usuário deveria poder entrar?”.
Isso é comum em casos de conta suspensa, funcionário desligado ou acesso revogado.

Cenários de Segurança Básica

Múltiplas tentativas seguidas com senha incorreta

Dado que o usuário está na tela de login do SauceDemo
Quando ele tenta fazer login várias vezes seguidas usando o mesmo Username válido standard_user
Mas sempre com senha incorreta (ex: senha_errada_123)
E repete essa tentativa, por exemplo, 3 vezes seguidas
Então o sistema deve recusar o acesso em todas as tentativas
E deve continuar exibindo uma mensagem de erro informando credenciais inválidas
E não deve permitir o acesso à área interna

Importância:
Valida comportamento contra tentativa repetida de adivinhar senha (força bruta).
Você documenta se o sistema bloqueia temporariamente, muda a mensagem, ou apenas continua negando.
Isso é informação de segurança e vai direto para relatório.

Tentativa de login com ambos os campos vazios

Dado que o usuário abriu a página de login do SauceDemo
Quando ele deixa o campo Username em branco
E deixa o campo Password em branco
E clica no botão de Login
Então o sistema não deve autenticar o usuário
E deve permanecer na tela de login
E deve exibir mensagem informando que os campos são obrigatórios (por exemplo, exigir credenciais)

Importância:
Garante validação mínima antes de enviar a requisição.
Evita que o sistema processe entrada vazia e gere erro interno.
Também melhora a experiência de uso, mostrando claramente o que está faltando.