describe('When the user enters a valid phone number', () => {
  it('sends an OTP', () => {
    cy.visit('http://localhost:3000/signup/validate-phone');
    cy.get('[id=phone-number]').click().type('7894374887', { force: true });
    cy.contains('Submit').click()
    cy.contains('Verification code sent to your phone number')
  });
});

export {};