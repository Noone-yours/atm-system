describe('TC 04: Session Management', () => {
  it('should logout and return to login screen', () => {
    // Login
    cy.intercept('POST', '/api/auth/login', { statusCode: 200 }).as('login');
    cy.visit('/');
    cy.get('[data-cy="key-1"]').click();
    cy.get('[data-cy="key-2"]').click();
    cy.get('[data-cy="key-3"]').click();
    cy.get('[data-cy="key-4"]').click();
    cy.get('[data-cy="login-button"]').click();
    cy.wait('@login');

    // Click EXIT
    cy.get('[data-cy="exit-button"]').click();

    // Verify back on login view
    cy.get('[data-cy="login-view"]').should('be.visible');
    cy.get('[data-cy="login-message"]').should('contain', 'PLEASE INSERT YOUR PIN');
  });
});
