import * as data from '../fixtures/credentials.json'
import * as vars from '../variables/login'

require('cypress-xpath');

Cypress.Commands.add('login', ()=> {
    cy.visit(Cypress.config('baseUrl'))

    cy.wait(1500)

    // cy.get("//span[text()='I am a therapist']").should('be.visible').click()
    cy.xpath("//span[text()='I am a therapist']").should('be.visible').click();

    cy.xpath(vars.field_email).should('be.visible').type(data.email)  
    cy.xpath(vars.field_password).should('be.visible').type(data.password)
    cy.xpath(vars.btn_login).should('be.enabled').click()

    // cy.wait(3500)
    // cy.contains("Choose EMDR Platform").should('be.visible')

    // cy.xpath("//span[@class=\'ng-star-inserted\' and normalize-space(text())=\'Go to We Mind\']").click()
})

// Cypress.Commands.add('sendSlackMessage', (message) => {
//   const slackWebhook = 'https://hooks.slack.com/services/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'

//   cy.request({
//     method: 'POST',
//     url: slackWebhook,
//     body: {
//       text: message,
//     },
//     headers: {
//       'Content-type': 'application/json',
//     },
//   })
// })