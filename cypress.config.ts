import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import createEsbuildPlugin from "@badeball/cypress-cucumber-preprocessor/esbuild";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3001", // Frontend'imizi 3001 portunda çalıştıracağız
    specPattern: "**/*.feature", // Cypress'e .feature uzantılı BDD dosyalarını ara diyoruz
    async setupNodeEvents(on, config) {
      // Cucumber'ı Cypress'e bağlıyoruz
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );
      return config;
    },
  },
});