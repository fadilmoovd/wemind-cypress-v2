import * as data from '../fixtures/credentials.json'
import * as vars from '../variables/login'

describe('Login - ', ()=>{

    beforeEach( ()=> {
        cy.visit(Cypress.config('baseUrl'))
        cy.xpath("//span[text()='I am a therapist']").should('be.visible').click();
    })

    it('Valid Credentials', ()=> {
        cy.xpath(vars.field_email).should('be.visible').type(data.email)  
        cy.xpath(vars.field_password).should('be.visible').type(data.password)
        cy.xpath(vars.btn_login).should('be.enabled').click()

        cy.wait(3500)
        cy.contains("Choose EMDR Platform").should('be.visible')
    })

    it('Invalid Credentials', ()=> {
        cy.xpath(vars.field_email).should('be.visible').type(data.email)  
        cy.xpath(vars.field_password).should('be.visible').type(data.invalid_password)
        cy.xpath(vars.btn_login).should('be.enabled').click()

        cy.wait(3500)
        cy.contains("The email address or password you entered is incorrect.123").should('be.visible')
    })
})