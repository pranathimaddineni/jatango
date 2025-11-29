describe('SellerType Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/sais-shop/shopdetails/sellertype');
  });

  it('should have the progress stepper with the second step active', () => {
    cy.get('.MuiStack-root').should('exist');

    cy.get('.MuiStack-root').find('.MuiBox-root').eq(1).should('have.css', 'background-color', 'rgb(90, 55, 188)');
  });

  it('should load the SellerType page', () => {
    cy.contains('Seller Type');
  });

  it('should have radio buttons for each seller type', () => {
    cy.get('input[type="radio"]').should('have.length', 3);
  });

  it('should enable the continue button only when a radio button is selected', () => {
    cy.get('button').contains('Continue').should('be.disabled');
    cy.get('input[type="radio"]').first().check();
    cy.get('button').contains('Continue').should('not.be.disabled');
  });

  it('should navigate to the next page when continue button is clicked', () => {
    cy.get('input[type="radio"]').first().check();
    cy.get('button').contains('Continue').click();
  });
});

export {};
