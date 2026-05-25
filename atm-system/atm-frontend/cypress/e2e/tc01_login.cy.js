describe('TC 01: Valid Login', () => {
  it('should log in successfully with correct PIN', () => {
    // Intercept login API to mock success
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: { message: 'Login successful' }
    }).as('loginRequest');

    cy.visit('/');

    // Verify we are on login screen
    cy.get('[data-cy="login-view"]').should('be.visible');

    // Enter PIN: 1234
    cy.get('[data-cy="key-1"]').click();
    cy.get('[data-cy="key-2"]').click();
    cy.get('[data-cy="key-3"]').click();
    cy.get('[data-cy="key-4"]').click();

    // Click Process PIN
    cy.get('[data-cy="login-button"]').click();

    // Wait for API call
    cy.wait('@loginRequest');

    // Verify Dashboard
    cy.get('[data-cy="dashboard-view"]').should('be.visible');
    cy.get('[data-cy="dashboard-message"]').should('contain', 'WELCOME TO ATM SYSTEM');
  });
});
