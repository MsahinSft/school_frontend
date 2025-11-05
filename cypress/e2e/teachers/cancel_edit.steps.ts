import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

// Bu, "İptal" butonunu yakalar
When("{string} IPTAL butonuna tiklarim", (buttonLabel: string) => {
    cy.contains('button', buttonLabel).click();

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

// Bu, "Ayşe Yılmaz"ın hala orada olduğunu yakalar
Then("{string} ismi IPTAL testinde gorunmelidir", (teacherName: string) => {
    cy.contains(teacherName).should('be.visible');

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});

// Bu, "Bu İsim Kaybolacak" yazısının gittiğini yakalar
Then("{string} ismi IPTAL testinde gorunmemelidir", (teacherName: string) => {
    cy.contains(teacherName).should('not.exist');

    // VİDEO BEKLEMESİ
    cy.wait(5000); // 5 saniye bekle
});