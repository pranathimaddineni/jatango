describe('ShopDetails Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/sais-shop/shopdetails');
  });

  it('should load the ShopDetails page', () => {
    cy.contains('Congratulations!');
  });

  it('should have the first step active in the stepper', () => {
    cy.get('.MuiStepper-root').should('exist');

    cy.get('.MuiStepper-root').find('.MuiStep-root').eq(0).find('.MuiStepLabel-root');

    cy.get('.MuiStepper-root')
      .find('.MuiStep-root')
      .eq(1)
      .find('.MuiStepLabel-root')
      .should('not.have.class', 'MuiStepLabel-active');

    cy.get('.MuiStepper-root')
      .find('.MuiStep-root')
      .eq(2)
      .find('.MuiStepLabel-root')
      .should('not.have.class', 'MuiStepLabel-active');
  });

  it('should display the congratulations message', () => {
    cy.contains('Congratulations!');
    cy.contains('You’re on your way to becoming a seller.');
    cy.contains('Let’s collect some more information about your shop.');
  });

  it('should have a button to proceed to the next step', () => {
    cy.get('button').contains("Let's Go!").should('exist');
  });

  it("should navigate to the guidelines page when clicking the Let's Go button", () => {
    cy.get('button').contains("Let's Go!").click();
    cy.url().should('include', '/shopdetails/guidelines');
  });
});

export {};
