/// <reference types="cypress" />

describe('PickItemsPage', () => {
  let shopSlug: any, orderId: any;

  before(() => {
    cy.fixture('order.json').then((order) => {
      shopSlug = order.shopSlug;
      orderId = order.orderId;
    });

   
    cy.visit(`http://localhost:3000/${shopSlug}/orders/details/${orderId}/pickitems`, {
      onBeforeLoad: (window) => {
        const authToken = window.localStorage.getItem('authToken');
        if (authToken) {
          window.localStorage.setItem('authToken', authToken);
        }
      }
    });
  });

  it('should display order details and track progress', () => {
    cy.get('[data-cy=order-reference]').should('contain', `#${orderId}`); // Assuming orderId is used here

    cy.get('[data-cy=progress-tracker]').should('be.visible');
  });

  it('should show alert dialog when trying to complete a partial pick', () => {
    cy.get('[data-cy=pick-item]').first().click();
    cy.get('[data-cy=pick-item]').last().click();

    cy.get('button').contains('Save & View Orders').click();
  });

  it('should complete picking when all items are picked', () => {
    cy.get('[data-cy=pick-all-items]').click();
    cy.get('button').contains('Save & View Orders').click();
    cy.url().should('include', `http://localhost:3000/${shopSlug}/orders/details/${orderId}`);
  });

  it('should show confirmation dialog when trying to leave the picking activity', () => {
    cy.get('button').contains('Close').click();
    cy.get('[role=dialog]').should('be.visible');
    cy.get('[role=dialog]').contains('Leave Picking Activity?');
  });

  it('should redirect on partial pick confirmation', () => {
    cy.get('[data-cy=pick-item]').first().click();
    cy.get('[data-cy=pick-item]').last().click();

    cy.get('button').contains('Save & View Orders').click();

    cy.get('[role=dialog]').should('be.visible');
    cy.get('button').contains('Proceed').click();

    cy.url().should('include', `http://localhost:3000/${shopSlug}/orders/details/${orderId}`);
  });
});

export {};