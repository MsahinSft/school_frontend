import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("Ana sayfada sahte ogretmen listesi yuklenmis", () => {
    cy.intercept('GET', 'http://localhost:3000/teachers', [
        { id: 1, name: 'Ayşe Yılmaz', email: 'ayse@okul.com' },
    ]).as('getInitialTeachers');

    cy.visit("/");
    cy.contains("Ayşe Yılmaz").should("be.visible");

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

When("{string} YENI alanına {string} yazarim", (inputLabel: string, text: string) => {
    cy.get(`[data-cy=teacher-name-input]`).type(text);

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

When("{string} butonuna tiklarim", (buttonLabel: string) => {
    cy.intercept('POST', 'http://localhost:3000/teachers', {
        id: 3, name: 'Ali Veli', email: 'ali@okul.com'
    }).as('postTeacher');

    cy.get(`[data-cy=teacher-submit-button]`).click();

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

Then("{string} ismini öğretmen listesinde gormeliyim", (teacherName: string) => {
    cy.contains(teacherName).should("be.visible");

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});