describe('Guidelines Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/sais-shop/shopdetails/guidelines');
  });

  it('should load the Guidelines page', () => {
    cy.contains('Seller Guidelines');
  });

  it('should have the progress stepper with the first step active', () => {
    cy.get('.MuiStack-root').should('exist');

    cy.get('.MuiStack-root').find('.MuiBox-root').first().should('have.css', 'background-color', 'rgb(90, 55, 188)');
  });

  it('should display all guidelines', () => {
    cy.contains('Be friendly and communicative');
    cy.contains('Treat everyone with respect, be supportive, and answer questions in a timely manner.');

    cy.contains('Don’t lie to or mislead customers');
    cy.contains('Only share honest and truthful information about products you’re selling.');

    cy.contains('No illegal or inappropriate activity');
    cy.contains('Jatango does not allow the sale of drugs, alcohol, counterfeits, or explicit content.');

    cy.contains('Package items securely');
    cy.contains('Don’t overpack and packaging material to help guarantee items arrive safely.');
  });

  it('should have an Agree button to proceed to the next step', () => {
    cy.get('button').contains('Agree').should('exist');
  });

  it('should navigate to the Seller Type page when Agree button is clicked', () => {
    cy.get('button').contains('Agree').click();
  });
});

export {};
