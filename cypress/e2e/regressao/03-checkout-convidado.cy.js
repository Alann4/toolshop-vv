// Os testes param na etapa de pagamento: nenhum pedido é confirmado.
describe('US03 - Checkout como convidado', () => {
  beforeEach(() => {
    cy.fixture('massa').as('massa').then((massa) => {
      cy.abrirProduto(massa.produto);
      cy.adicionarAoCarrinho(1);
      cy.abrirCarrinho();
    });
  });

  it('CT07 (positivo) chega ao pagamento com dados válidos', function () {
    cy.identificarConvidado(this.massa.convidado);
    cy.preencherEndereco(this.massa.endereco);
    cy.dt('proceed-3').should('be.enabled').click();

    cy.dt('payment-method').should('be.visible')
      .find('option').should('contain.text', 'Cash on Delivery');
  });

  it('CT07 (negativo) rejeita identificação inválida', () => {
    cy.dt('proceed-1').click();
    cy.contains('a', 'Continue as Guest').click();
    cy.dt('guest-email').type('email-invalido');
    cy.dt('guest-submit').click();

    cy.dt('guest-email-error').should('contain.text', 'Email format is invalid');
    cy.dt('guest-first-name-error').should('contain.text', 'First name is required');
    cy.dt('guest-last-name-error').should('contain.text', 'Last name is required');
    cy.dt('proceed-2-guest').should('not.exist');
  });

  it('CT06 (negativo) bloqueia o avanço com campo obrigatório vazio', function () {
    cy.identificarConvidado(this.massa.convidado);
    cy.dt('proceed-3').should('be.disabled');

    cy.preencherEndereco(this.massa.endereco);
    cy.dt('proceed-3').should('be.enabled');

    cy.dt('street').clear().blur();
    cy.dt('proceed-3').should('be.disabled');
  });
});
