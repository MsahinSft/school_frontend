import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("{string} satırındaki {string} SILME butonuna tiklarim", (teacherName: string, buttonLabel: string) => {
    cy.intercept('DELETE', 'http://localhost:3000/teachers/*', {}).as('deleteTeacher');
    cy.contains('li', teacherName)
        .find('[data-cy=delete-button]')
        .click();

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

Then("{string} ismi listede gorunmemelidir", (teacherName: string) => {
    cy.contains(teacherName).should('not.exist');

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});