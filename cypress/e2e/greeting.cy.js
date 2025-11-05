// c:/RubyOnRails/school_frontend/cypress/e2e/greeting.cy.js

describe('Greeting Feature', () => {
    it('displays the welcome message from the API when the main page is visited', () => {
        // 1. Backend API'mızın "/greeting" endpoint'ini dinle ve bir alias (takma ad) ver.
        // Cypress, bu isteğin gerçekleşmesini bekleyecek.
        cy.intercept('GET', 'http://localhost:3000/greeting').as('getGreeting');

        // 2. Frontend uygulamamızın ana sayfasını ziyaret et.
        // Frontend'inin çalıştığı port 3001 ise bu adresi kullan.
        cy.visit('http://localhost:3001'); // Frontend'in çalıştığı adrese git

        // 3. '@getGreeting' olarak adlandırdığımız API isteğinin tamamlanmasını bekle.
        cy.wait('@getGreeting').then((interception) => {
            // API'dan dönen cevabın başarılı (200 status code) olduğunu doğrula.
            expect(interception.response.statusCode).to.equal(200);

            // API'dan dönen mesajı al.
            const apiMessage = interception.response.body.message;

            // 4. Frontend arayüzünde, API'dan gelen bu mesajı içeren bir elementin
            // görünüp görünmediğini kontrol et.
            // NOT: Bu kısım senin frontend koduna göre değişir.
            // Mesajı bir <p> veya <h1> etiketi içinde gösterdiğini varsayalım.
            cy.contains(apiMessage).should('be.visible');
        });
    });
});
