describe('When user enters correct email and password', () => {
  it('logs in the user', () => {
    cy.login('jatango.test@yopmail.com', '@Jatango123#')
  });
});

export {};


