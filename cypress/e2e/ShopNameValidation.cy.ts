const shopNameThatsTooShort = `1234`;
const shopNameWithProfanity = 'asshole';
const shopNameWithSpecialChars = 'test+/='
const shopNameAlreadyInUse = 'devenvironmentshop'

describe('When the user enters an invalid shopName', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/signup/create-shop');
  });
  it('throws error and disables Continue Button', () => {
    cy.get('[id=shopName]').click().type(shopNameThatsTooShort, { force: true });
    cy.get('[id=clear-icon]');
    cy.get('button').should('be.disabled')
  });
  it('throws error and disables Continue Button', () => {
    cy.get('[id=shopName]').click().type(shopNameWithProfanity, { force: true });
    cy.get('[id=clear-icon]');
    cy.get('button').should('be.disabled')
  });
  it('throws error and disables Continue Button', () => {
    cy.get('[id=shopName]').click().type(shopNameWithSpecialChars, { force: true });
    cy.get('[id=clear-icon]');
    cy.get('button').should('be.disabled')
  });
  it('throws error and disables Continue Button', () => {
    cy.get('[id=shopName]').click().type(shopNameAlreadyInUse, { force: true });
    cy.get('[id=clear-icon]');
    cy.get('button').should('be.disabled')
    cy.contains('Shop name already in use')
  });
});

export {}