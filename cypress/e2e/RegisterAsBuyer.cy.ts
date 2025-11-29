describe('When the user visits sign up url as a buyer', () => {
  it('renders the register as a buyer page', () => {
    cy.visit('http://localhost:3000/signup?user=b')

    cy.contains('Sign up for')
    cy.contains('Live shop, track your orders, save your payment info, and more.')
    cy.contains('Continue with Facebook')
    cy.contains('Continue with Gmail')
    cy.contains('Continue with Apple')
    cy.contains('Continue with Email')
  })
})

export {};

describe('When the user clicks on the Continue with email button', () => {
  it('renders the Create Your Account Page', () => {
    cy.visit('http://localhost:3000/signup?user=b');

    cy.contains('Continue with Email').click();
    cy.contains('Create Your Account');
  });
});