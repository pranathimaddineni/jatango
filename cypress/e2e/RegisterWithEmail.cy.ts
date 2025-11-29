function getRandomFiveDigitNumber() {
  return Math.floor(10000 + Math.random() * 90000);
}

// describe('When the user enters all required info and clicks on Create Account', () => {
//   it('creates a new user', () => {
//     cy.visit('http://localhost:3000/signup/create-account?user=b', {failOnStatusCode: false});
//     cy.get('[id=firstName]').click().type('John', { force: true });
//     cy.get('[id=lastName]').click().type('Doe', {force: true});
//     cy.get('[id=email]').click().type(`testing${getRandomFiveDigitNumber()}@test.com`, {force: true});
//     cy.get('[id=password]').click().type('Jatango1653643!', {force: true})
//     cy.get('[id=confirmPassword]').click().type('Jatango1653643!', {force: true})
//     cy.contains('Create Account').click()
//     cy.origin('https://jatango-dev.us.auth0.com/', () => {
//       cy.contains('Accept').click()
//     })
//     cy.contains('Enter your phone number')
//   });
// });


export {};
