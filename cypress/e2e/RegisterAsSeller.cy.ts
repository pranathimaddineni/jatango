describe('When the user visits sign up url as a seller', () => {
    it('renders the register as a seller page', () => {
      cy.visit('http://localhost:3000/signup?user=s')
  
      cy.contains('Sign up to sell with')
      cy.contains('Manage your shop, check notifications, create new shows, and more.')
      cy.contains('Continue with Facebook')
      cy.contains('Continue with Gmail')
      cy.contains('Continue with Apple')
      cy.contains('Continue with Email')
    })
  })
  
  export {};
