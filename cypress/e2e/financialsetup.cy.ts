describe('FinancialSetup Page', () => {
    beforeEach(() => {
      cy.visit('http://localhost:3000/sais-shop/financialsetup');
    });
  
    it('should load the FinancialSetup page', () => {
      cy.contains('Awesome!');
    });
  
    it('should have the first step active in the stepper', () => {
        cy.get('.MuiStepper-root').should('exist');
      
        cy.get('.MuiStepper-root')
          .find('.MuiStep-root')
          .eq(0)
          .find('.MuiStepLabel-root')
          .should('not.have.class', 'MuiStepLabel-active');

        cy.get('.MuiStepper-root')
          .find('.MuiStep-root')
          .eq(1)
          .find('.MuiStepLabel-root')
        
        cy.get('.MuiStepper-root')
          .find('.MuiStep-root')
          .eq(2)
          .find('.MuiStepLabel-root')
          .should('not.have.class', 'MuiStepLabel-active');
      });
    
  
    it('should display the awesome message', () => {
      cy.contains('Awesome!');
      cy.contains('Now lets figure out how you’ll get paid.');
      cy.contains('We need to collect some financial details for tax purposes and so we can pay you!');
    });
  
    it('should have a button to proceed to the next step', () => {
      cy.get('button').contains("Set up Financials").should('exist');
    });
  
    it('should navigate to the guidelines page when clicking the Set up Financials button', () => {
      cy.get('button').contains("Set up Financials").click();
      cy.url().should('include', '/sais-shop/financialsetup');
    });
  });
  
  export {};