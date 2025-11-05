import { Given } from "@badeball/cypress-cucumber-preprocessor";

Given("Ana sayfada {string} \\(id: {int}) listelenmis", (teacherName: string, id: number) => {
    cy.intercept('GET', 'http://localhost:3000/teachers', [
        { id: id, name: teacherName, email: 'ayse@okul.com' },
    ]).as('getInitialTeacher');

    cy.visit("/");
    cy.contains(teacherName).should("be.visible");

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});