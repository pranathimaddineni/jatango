import { useShopBySlug } from "../../src/api";

describe('ShipFrom Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/sais-shop/shopdetails/shipfrom');

     cy.stub(useShopBySlug).returns({
      shop: {
        id: '1',
        shopLocations: {
          nodes: [
            {
              isShippingAddress: true,
              address: {
                line1: '123 Main St',
                line2: 'Apt 1',
                cityLocality: 'New York',
                stateProvince: 'NY',
                postalCode: '10001',
                countryCode: 'US'
              }
            }
          ]
        }
      },
      loading: false
    });
  });

  it('should load the ShipFrom page', () => {
    cy.contains('Ship From Address');
  });

  it('should have the progress stepper with the third step active', () => {
    cy.get('.MuiStack-root').should('exist');
    cy.get('.MuiStack-root')
      .find('.MuiBox-root')
      .eq(3)
      .should('have.css', 'background-color', 'rgb(90, 55, 188)');
  });

  it('should have checkbox and text "Same as tax address"', () => {
    cy.get('input[type="checkbox"]').should('exist');
    cy.contains('Same as tax address').should('exist');
  });

  it('should fill in the ship from address fields', () => {
    cy.get('[id=streetAddress]').click().type('5425 Warner Rd', { force: true });
    cy.get('[id=aptSuiteUnit]').click().type('Unit 10', { force: true });
    cy.get('[id=city]').click().type('Valley View', { force: true });
    cy.get('[id=state]').click();
    cy.get('[id=OH]').click();
    cy.get('[id=zipCode]').click().type('44125', { force: true });
  });

  it('should have a Continue button to proceed to the next step', () => {
    cy.get('button').contains('Continue').should('exist');
  });
});

export {};
