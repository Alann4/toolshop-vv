// Localiza elementos pelo atributo data-test, mantido pela própria aplicação.
Cypress.Commands.add('dt', (valor, opcoes) => cy.get(`[data-test="${valor}"]`, opcoes));

// Busca um termo e espera a aplicação sinalizar que terminou.
Cypress.Commands.add('buscar', (termo) => {
  cy.dt('search-query').clear().type(termo);
  cy.dt('search-submit').click();
  cy.dt('search-term').should('have.text', termo);
  cy.dt('search_completed').should('exist');
});

// Abre o produto pela busca, porque os IDs mudam quando o ambiente é reiniciado.
Cypress.Commands.add('abrirProduto', (nome) => {
  cy.visit('/');
  cy.buscar(nome);
  cy.contains('[data-test="product-name"]', new RegExp(`^\\s*${nome}\\s*$`)).click();
  cy.url().should('include', '/product/');
  cy.dt('add-to-cart').should('be.enabled');
});

Cypress.Commands.add('adicionarAoCarrinho', (totalNoIcone) => {
  cy.dt('add-to-cart').click();
  cy.contains('Product added to shopping cart.').should('be.visible');
  cy.dt('cart-quantity').should('have.text', String(totalNoIcone));
});

Cypress.Commands.add('abrirCarrinho', () => {
  cy.dt('nav-cart').click();
  cy.url().should('include', '/checkout');
  cy.dt('product-quantity').should('be.visible');
});

Cypress.Commands.add('alterarQuantidade', (quantidade) => {
  cy.dt('product-quantity').type(`{selectall}${quantidade}`).blur();
});

// "$1,400.85" -> 1400.85
Cypress.Commands.add('valorDe', (seletor) =>
  cy.dt(seletor).invoke('text').then((t) => Number(t.replace(/[^0-9.]/g, ''))));

// Da tela do carrinho até o endereço, como convidado.
Cypress.Commands.add('identificarConvidado', ({ email, nome, sobrenome }) => {
  cy.dt('proceed-1').click();
  cy.contains('a', 'Continue as Guest').click();
  cy.dt('guest-email').type(email);
  cy.dt('guest-first-name').type(nome);
  cy.dt('guest-last-name').type(sobrenome);
  cy.dt('guest-submit').click();
  cy.dt('proceed-2-guest').click();
  cy.dt('country').should('be.visible');
});

// O país fica por último: assim a consulta de CEP é disparada uma única vez.
Cypress.Commands.add('preencherEndereco', ({ pais, cep, numero }) => {
  cy.intercept('GET', '**/postcode-lookup*').as('cep');
  cy.dt('postal_code').type(cep);
  cy.dt('house_number').type(numero);
  cy.wait(500); // a tela espera 300 ms após a digitação antes de consultar
  cy.dt('country').select(pais);
  cy.wait('@cep').its('response.statusCode').should('eq', 200);
  cy.dt('street').should('not.have.value', '');
});
