function getRandomFiveDigitNumber() {
    return Math.floor(10000 + Math.random() * 90000);
  }
  
  const shopName = `testing${getRandomFiveDigitNumber()}`;
  
  describe('When the user enters all required info and clicks Create Shop', () => {
    before(() => {
      cy.login('test56756yyu@test.com', '@Jatango123#');
    });
    it('creates a new shop', () => {
      cy.visit('http://localhost:3000/signup/create-shop');
      // Navigates to create Your Shop Page
      cy.contains('Create Your Shop');
      cy.get('[id=shopName]').click().type(shopName, { force: true });
      cy.get('[id=business]').click();
      cy.contains('Continue').click();
  
      // Navigates to Tax Information
      cy.contains('Tax Information');
      cy.get('[id=businessName]').click().type('Test Business', { force: true });
      cy.get('[id=businessAddress]').click().type('5425 Warner Rd', { force: true });
      cy.get('[id=aptSuiteUnit]').click().type('Unit 10', { force: true });
      cy.get('[id=city]').click().type('Valley View', { force: true });
      cy.get('[id=state]').click();
      cy.get('[id=OH]').click();
      cy.get('[id=zipCode]').click().type('44125', { force: true });
      cy.get('[id=createShopButton]').click();
  
      cy.visit('http://localhost:3000/account');
      Cypress.on('uncaught:exception', (err, runnable) => {
        return false;
      });
      cy.contains(shopName)
    });
  });
  
  export {};
  