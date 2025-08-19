describe('Visuals Task - ', ()=>{

    const VISUAL_TASK = "(//div[contains(@class, 'bar-item') and .//p[text()='Visuals Task']])[2]"
    const TOGGLE_ON = "//app-toggle-button-item[normalize-space()='On']"
    const SLIDER_XPATH = "//input[@type='range']"
    const BUBBLE = "//span[contains(@class,'value-bubble') and normalize-space()='75%']"
    const TOGGLE_FIXED = "//app-toggle-button-item[@title='Automatic']"
    const BADGE_FIXED = "//span[contains(@class, 'badge') and normalize-space()='Automatic']"
    const BALL_MOVEMENT_DROPDOWN = "//h6[normalize-space()='Ball Movement']/following::button[contains(@class,'input')][1]"
    const OPTION_HORIZONTAL = "//button[@type='button' and contains(@class,'option')]//div[contains(@class,'label') and normalize-space()='Horizontal']/ancestor::button"
    const OPTION_VERTICAL = "//button[@type='button' and .//div[normalize-space()='Vertical']]"
    const BINAURAL_SECTION = "//section[.//h6[normalize-space()='Binaural sounds (Beta)']]"
    const BINAURAL_CHECKBOX = `${BINAURAL_SECTION}//input[@type='checkbox']`

    beforeEach(function() {
        cy.login()
        cy.wait(2000)
        cy.xpath("//button[.//span[text()='Start Quick Session']]").click()
        cy.wait(1000)
        cy.xpath("//fa-icon[contains(@class, 'close-button')]").click()
        cy.wait(2000)
        // (//div[contains(@class, 'bar-item') and .//p[text()='Visuals Task']])[2]
        cy.xpath("//div[contains(@class, 'bar-item') and .//p[text()='Visuals Task']]").eq(1).click()
        cy.wait(1000)
    })

    it('Therapist can change Ball Speed to 75%', () => {
        cy.xpath(TOGGLE_ON).invoke('attr', 'class').then(cls => {
            if (!cls.includes('active')) {
                throw new Error('Visual Task button OFF ❌')
            }
        })
        cy.window().then(win => {
            const slider = win.document.evaluate(
                SLIDER_XPATH,
                win.document,
                null,
                XPathResult.FIRST_ORDERED_NODE_TYPE,
                null
            ).singleNodeValue
            if (slider) {
                slider.value = 75
                slider.dispatchEvent(new Event('input'))
                slider.dispatchEvent(new Event('change'))
            }
        })
        cy.xpath(BUBBLE).should('have.text', '75%')
        cy.xpath(SLIDER_XPATH).invoke('attr', 'value').then(val => {
            cy.log(`Current slider value: ${val}`)
        })
    })

    it('Therapist can disable Binaural Sound Feature', () => {
        cy.xpath(BALL_MOVEMENT_DROPDOWN).click()
        cy.xpath(OPTION_VERTICAL).click()
        cy.xpath(BINAURAL_SECTION).should('not.exist')
    })

    it('Visual task button is ON by default', () => {
        cy.xpath(TOGGLE_ON).invoke('attr', 'class').then(cls => {
            if (!cls.includes('active')) {
                throw new Error('Visual Task button OFF ❌')
            }
        })
    })

    it('Therapist can switch Ball Speed Control from Fixed to Automatic', () => {
        cy.xpath(TOGGLE_FIXED).click()
        cy.xpath(BADGE_FIXED).should('have.text', 'Automatic')
    })

    it('Therapist can enable Binaural Sound Feature', () => {
        cy.xpath(BALL_MOVEMENT_DROPDOWN).click()
        cy.xpath(OPTION_HORIZONTAL).click()
        cy.xpath(BINAURAL_SECTION).should('be.visible')
        cy.xpath(BINAURAL_CHECKBOX).then($cb => {
            if (!$cb.is(':checked')) {
                cy.wrap($cb).click()
            }
        })
    })
})