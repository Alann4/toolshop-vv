// Testes de RETESTE: descrevem o comportamento correto e, por isso, devem FALHAR
// enquanto os defeitos estiverem abertos. Quando passarem, o defeito foi corrigido
// e o teste deve ser movido para a pasta "regressao".
describe('Defeitos conhecidos (falha esperada até a correção)', { retries: 0 }, () => {
  beforeEach(() => cy.fixture('massa').as('massa'));

  it('DEF-01 ordenar mantém todos os produtos encontrados na busca', function () {
    cy.visit('/');
    cy.buscar(this.massa.buscaComPrecoAcimaDe100);
    cy.dt('product-name').its('length').then((antes) => {
      cy.dt('sort').select('Price (Low - High)');
      cy.dt('sorting_completed').should('exist');
      cy.dt('product-name').should('have.length', antes);
    });
  });

  it('DEF-02 o limite de 99 vale para adições sucessivas', function () {
    cy.abrirProduto(this.massa.produto);
    cy.dt('quantity').type('{selectall}99').blur();
    cy.adicionarAoCarrinho(99);
    cy.intercept('POST', '**/carts/*').as('adicao');
    cy.dt('add-to-cart').click();
    cy.wait('@adicao');
    cy.abrirCarrinho();
    cy.dt('product-quantity').should('have.value', '99');
  });

  it('DEF-03 campo obrigatório vazio é destacado como inválido', function () {
    cy.abrirProduto(this.massa.produto);
    cy.adicionarAoCarrinho(1);
    cy.abrirCarrinho();
    cy.identificarConvidado(this.massa.convidado);
    cy.preencherEndereco(this.massa.endereco);
    cy.dt('street').clear().blur();
    cy.dt('street').should('have.class', 'is-invalid');
  });
});
