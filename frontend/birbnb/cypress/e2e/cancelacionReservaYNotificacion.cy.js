describe('Test de búsqueda', () => {
  it('', () => {
    cy.visit('http://localhost:3000/app');

    cy.contains('button', 'Iniciar sesión').should('be.visible');
    cy.contains('button', 'Iniciar sesión').click();

    cy.get('#email').type('usuarioUnico@gmail.com');
    cy.get('#email').should('have.value', 'usuarioUnico@gmail.com');

    cy.get('#password').type('Contra12!');
    cy.get('#password').should('have.value', 'Contra12!');

    cy.wait(2000);

    cy.contains('button', 'Iniciar sesión').click();
    cy.url().should('include', '/app');

    cy.contains('span','U').click();

    cy.contains('a','Mis reservas').click();

    cy.contains('button', 'Iniciar sesión').should('be.visible');
    cy.contains('button', 'Iniciar sesión').click();

    

    cy.get('#email').type('nicolasreypc@gmail.com');
    cy.get('#email').should('have.value', 'nicolasreypc@gmail.com');

    cy.get('#password').type('Contra123!');
    cy.get('#password').should('have.value', 'Contra123!');

    cy.wait(2000);

    cy.contains('button', 'Iniciar sesión').click();
    cy.url().should('include', '/app');

    cy.contains('span','N').click();

    cy.contains('a','Notificaciones').click(); 

    cy.url().should('include', '/app/anfitrion/notificaciones');
  });
});
