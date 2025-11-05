import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("{string} satırındaki {string} DUZENLEME butonuna tiklarim", (teacherName: string, buttonLabel: string) => {
    cy.contains('li', teacherName)
        .find('[data-cy=edit-button]')
        .click();

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

When("{string} DUZENLEME alanına {string} yazarim", (inputLabel: string, text: string) => {
    cy.get('[data-cy=edit-name-input]')
        .clear()
        .type(text);

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

When("{string} KAYDET butonuna tiklarim", (buttonLabel: string) => {
    cy.intercept('PATCH', 'http://localhost:3000/teachers/1', {
        id: 1, name: 'Ayşe GÜNCEL', email: 'ayse@okul.com'
    }).as('updateTeacher');

    cy.get('[data-cy=save-button]').click();

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

Then("{string} ismi GUNCELLEME testinde gorunmelidir", (teacherName: string) => {
    cy.contains(teacherName).should('be.visible');
});

Then("{string} ismi GUNCELLEME testinde gorunmemelidir", (teacherName: string) => {
    cy.contains(teacherName).should('not.exist');

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});