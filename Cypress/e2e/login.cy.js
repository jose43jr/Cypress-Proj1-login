// Projeto 01 - Teste de Login no SauceDemo
// Objetivo: validar login com credenciais corretas e mensagem de erro com credenciais inválidas

describe('Login - SauceDemo', () => {

  // beforeEach roda ANTES de cada teste individual (it)
  // Garante que cada teste começa sempre na tela de login zerada
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('Deve logar com sucesso com usuário válido', () => {
    // Preenche usuário válido
    cy.get('[data-test="username"]').type('standard_user')

    // Preenche senha válida
    cy.get('[data-test="password"]').type('secret_sauce')

    // Clica no botão de Login
    cy.get('[data-test="login-button"]').click()

    // Valida que fomos redirecionados para a área interna de produtos
    cy.url().should('include', '/inventory.html')

    // Valida que o título "Products" aparece na página interna
    cy.get('.title').should('contain.text', 'Products')
  })

  it('Não deve logar com senha inválida e deve exibir mensagem de erro', () => {
    // Preenche usuário válido
    cy.get('[data-test="username"]').type('standard_user')

    // Preenche senha ERRADA
    cy.get('[data-test="password"]').type('senha_errada_123')

    // Clica no botão de Login
    cy.get('[data-test="login-button"]').click()

    // Garante que a URL ainda é do domínio de login (não entrou de fato)
    cy.url().should('include', 'saucedemo.com')

    // Mensagem de erro deve aparecer visível
    cy.get('[data-test="error"]').should('be.visible')

    // Mensagem deve indicar credenciais inválidas
    cy.get('[data-test="error"]').should('contain.text', 'Username and password do not match')
  })

})
