describe('When the user is in the Create Your Shop Page and clicks Skip Button', () => {
  it('renders the Enter Phone Number Page', () => {
    cy.visit('http://localhost:3000/signup/create-shop');

    cy.contains('Skip').click();

    cy.contains('Enter your phone number')
    cy.contains('We use your number to protect your account and help you recover your password.')
    cy.get('[id=phone-number]').click()
    cy.contains('When you press Send Code, we’ll send you a SMS with a verification code. SMS fees may apply.')
    cy.get('button').should('be.disabled')
  });
});

export {};
