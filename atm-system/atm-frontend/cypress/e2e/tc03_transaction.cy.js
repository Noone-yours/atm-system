describe('TC 03: Transactions', () => {
  beforeEach(() => {
    // Standard login bypass using intercept
    cy.intercept('POST', '/api/auth/login', { statusCode: 200 }).as('login');
    cy.visit('/');
    cy.get('[data-cy="key-1"]').click();
    cy.get('[data-cy="key-2"]').click();
    cy.get('[data-cy="key-3"]').click();
    cy.get('[data-cy="key-4"]').click();
    cy.get('[data-cy="login-button"]').click();
    cy.wait('@login');
  });

  it('should complete a withdrawal successfully', () => {
    const mockReceipt = "ATM RECEIPT\nWITHDRAWAL: $500\nBALANCE: $9500";
    cy.intercept('POST', '/api/withdraw', { statusCode: 200, body: mockReceipt }).as('withdraw');

    // Go to Withdraw
    cy.get('[data-cy="withdraw-button"]').click();
    cy.get('[data-cy="transaction-view"]').should('be.visible');

    // Enter amount: 500
    cy.get('[data-cy="key-5"]').click();
    cy.get('[data-cy="key-0"]').click();
    cy.get('[data-cy="key-0"]').click();
    cy.get('[data-cy="transaction-amount"]').should('contain', '$500');

    // Confirm
    cy.get('[data-cy="confirm-button"]').click();
    cy.wait('@withdraw');

    // Verify Receipt
    cy.get('[data-cy="receipt-view"]').should('be.visible');
    cy.get('[data-cy="receipt-content"]').should('contain', 'WITHDRAWAL: $500');

    // Back to Dashboard
    cy.get('[data-cy="receipt-continue"]').click();
    cy.get('[data-cy="dashboard-view"]').should('be.visible');
  });

  it('should complete a deposit successfully', () => {
    const mockReceipt = "ATM RECEIPT\nDEPOSIT: $1000\nBALANCE: $11000";
    cy.intercept('POST', '/api/deposit', { statusCode: 200, body: mockReceipt }).as('deposit');

    // Go to Deposit
    cy.get('[data-cy="deposit-button"]').click();

    // Enter amount: 1000
    cy.get('[data-cy="key-1"]').click();
    cy.get('[data-cy="key-0"]').click();
    cy.get('[data-cy="key-0"]').click();
    cy.get('[data-cy="key-0"]').click();

    // Confirm
    cy.get('[data-cy="confirm-button"]').click();
    cy.wait('@deposit');

    // Verify Receipt
    cy.get('[data-cy="receipt-view"]').should('be.visible');
    cy.get('[data-cy="receipt-content"]').should('contain', 'DEPOSIT: $1000');
  });
});
