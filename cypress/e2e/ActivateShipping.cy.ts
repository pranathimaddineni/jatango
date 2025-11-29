describe('ActivateShipping Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/sais-shop/shopdetails/activateshipping');
  });

  it('should have the progress stepper with the third step active', () => {
    cy.get('.MuiStack-root').should('exist');

    cy.get('.MuiStack-root').find('.MuiBox-root').eq(2).should('have.css', 'background-color', 'rgb(90, 55, 188)');
  });

  it('should load the ActivateShipping page', () => {
    cy.contains('Activate Shipping Carriers');
  });

  it('should have checkbox and text "I agree to the Terms and Services"', () => {
    cy.get('input[type="checkbox"]').should('exist');
    cy.contains('I agree to the Terms and Service').should('exist');
  });

  it('should expand terms list and click on links', () => {
    cy.contains('I agree to the Terms and Services').click();
    cy.contains('Funding Terms of Service').should('exist');
    cy.contains('Stamps.com Terms and Conditions').should('exist');
    cy.contains('Stamps.com Privacy Policy').should('exist');
    cy.contains('Carrier Terms of Service').should('exist');
    cy.contains('UPS Promotional Rates Agreement').should('exist');
    cy.contains('UPS Technology Agreement').should('exist');
    cy.contains('List of Prohibited Items').should('exist');
    cy.contains('Carrier Terms of Service').should('exist');
    cy.contains('FedEx Terms of Use').should('exist');
    cy.contains('FedEx Privacy Policy').should('exist');
  });

  it('should enable the continue button only when a checkbox button is selected', () => {
    cy.get('button').contains('Continue').should('be.disabled');
    cy.get('input[type="checkbox"]').first().check();
    cy.get('button').contains('Continue').should('not.be.disabled');
  });

  it('should navigate to the next page when continue button is clicked', () => {
    cy.get('input[type="checkbox"]').first().check();
    cy.get('button').contains('Continue').click();
  });
});

export {};
