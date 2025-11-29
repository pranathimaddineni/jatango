describe('When user is on the signup page and clicks Continue with Facebook', () => {
  it('redirects to Facebook signup', () => {
    cy.visit('http://localhost:3000/signup');
    cy.contains('Continue with Facebook').click();
    cy.origin('https://www.facebook.com/dialog/oauth', () => {
      cy.url().should('include', 'facebook');
    });
  });
});

export {};
