describe('TC 02: Invalid Login', () => {
  it('should show error message with incorrect PIN', () => {
    // Intercept login API to mock failure
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 401,
      body: { error: 'Invalid PIN' }
    }).as('loginRequest');

    cy.visit('/');

    // Enter wrong PIN: 0000
    cy.get('[data-cy="key-0"]').click();
    cy.get('[data-cy="key-0"]').click();
    cy.get('[data-cy="key-0"]').click();
    cy.get('[data-cy="key-0"]').click();

    // Click Process PIN
    cy.get('[data-cy="login-button"]').click();

    // Wait for API call
    cy.wait('@loginRequest');

    // Verify error message
    cy.get('[data-cy="login-message"]').should('contain', 'INVALID PIN. TRY AGAIN.');
    
    // Verify PIN is cleared (first digit box should be empty)
    cy.get('[data-cy="pin-digit-0"]').should('be.empty');
  });
});
