import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("Ana sayfadayim", () => {
    cy.intercept('GET', 'http://localhost:3000/teachers', []).as('getEmpty');
    cy.visit("/");
    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

When("\"{string}\" butonuna tiklarim", (buttonLabel: string) => {
    cy.get(`[data-cy=teacher-submit-button]`).click();

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

Then("Sayfada {string} hata mesajini gormeliyim", (errorMessage: string) => {
    cy.get('[data-cy=form-error]').should('be.visible').and('contain', errorMessage);

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});