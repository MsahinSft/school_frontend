import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("Backend API'sinde kayitli ogretmenler var", () => {
    cy.intercept('GET', 'http://localhost:3000/teachers', [
        { id: 1, name: 'Ayşe Yılmaz', email: 'ayse@okul.com' },
        { id: 2, name: 'Mehmet Öztürk', email: 'mehmet@okul.com' },
    ]).as('getTeachers');
});

When("Ana sayfayi ziyaret ederim", () => {
    cy.visit("/");

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

Then("Sayfada {string} ismini gormeliyim", (teacherName: string) => {
    cy.contains(teacherName).should("be.visible");

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});