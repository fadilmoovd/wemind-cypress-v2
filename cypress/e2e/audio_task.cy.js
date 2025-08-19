describe('Audio Task', () => {

    const START_SESSION_BUTTON = "//button[.//span[text()='Start Quick Session']]";
    const BTN_CLOSE_POPUP = "//fa-icon[contains(@class, 'close-button')]";
    const AUDIO_TASK = "//p[contains(text(), 'Audio Task')]";
    const AUDIO_TOGGLE_ON = "//div[h6[normalize-space()='Audio Task']]//app-toggle-button-item[normalize-space(text())='On']";
    const AUDIO_TOGGLE_ACTIVE = "//div[h6[normalize-space()='Audio Task']]//app-toggle-button-item[contains(@class,'active')]";
    const AUDIO_TYPE_DROPDOWN = "//section[h6[normalize-space()='Audio type']]//button[contains(@class,'button')]";
    const AUDIO_TYPE_INTENSE2 = "//button[@title='label.intense2' and .//div[text()='Intense 2']]";
    const AUDIO_TYPE_SELECTED = "//section[h6[normalize-space()='Audio type']]//div[contains(@class,'label') and normalize-space()='Intense 2']";
    const AUDIO_VOLUME_SLIDER = "//section[h6[normalize-space()='Audio Volume']]//input[@type='range']";
    const AUDIO_VOLUME_LABEL = "//section[h6[normalize-space()='Audio Volume']]//div[contains(@class,'value-chip')]";
    const START_PLAY_BTN = "//button[@id='start-task' and .//span[text()='Start task(s)']]";
    const TIMER_LABEL = "//button[@id='start-task']//span";
    const AUDIO_TYPE_LABEL = "//section[h6[normalize-space()='Audio type']]//div[contains(@class,'label') and contains(@class,'ng-star-inserted')]";

    beforeEach(function() {
        cy.login();
        cy.wait(2000);
        cy.xpath(START_SESSION_BUTTON).click();
        cy.wait(1000);
        cy.xpath(BTN_CLOSE_POPUP).click();
        cy.wait(1000);
        cy.xpath(AUDIO_TASK).scrollIntoView().click();
        cy.wait(1000);
    });

    it('Should verify toggle button is OFF by default', () => {
        cy.xpath(AUDIO_TOGGLE_ACTIVE)
          .first()
          .should('be.visible')
          .and('have.text', 'Off');
    });

    it('Should verify volume is 100 percent by default', () => {
        cy.xpath(AUDIO_VOLUME_LABEL)
          .first()
          .should('be.visible')
          .and('contain.text', '100%');
    });

    it('Should verify audio type is Default by default', () => {
        cy.xpath(AUDIO_TYPE_LABEL)
          .first()
          .should('be.visible')
          .and('have.text', 'Default');
    });
    
    it('Can turn ON audio task from OFF', () => {
        cy.xpath(AUDIO_TOGGLE_ON).first().click();
        cy.xpath(AUDIO_TOGGLE_ON).first().should('have.class', 'active');
        cy.log('Audio task has been turned ON');
    });

    it('Can change audio type to Intense 2', () => {
        cy.xpath(AUDIO_TOGGLE_ON).first().click();
        cy.wait(500);
        cy.xpath(AUDIO_TYPE_DROPDOWN).first().click();
        cy.wait(500);
        cy.xpath(AUDIO_TYPE_INTENSE2).first().click();
        cy.xpath(AUDIO_TYPE_SELECTED).first()
          .should('be.visible')
          .and('have.text', 'Intense 2');
    });

    it('Can lower the audio task volume to 50 percent', () => {
        cy.xpath(AUDIO_TOGGLE_ON).first().click();
        cy.wait(500);

        cy.xpath(AUDIO_VOLUME_SLIDER).first()
          .invoke('val', 50)
          .trigger('input')
          .trigger('change');
        
        cy.xpath(AUDIO_VOLUME_LABEL).first()
          .should('contain.text', '50%');
        cy.log('Volume sekarang: 50%');
    });

    it('Can play the Task(s)', () => {
        cy.xpath(AUDIO_TOGGLE_ON).first().click();
        cy.wait(500);
        cy.xpath(START_PLAY_BTN).first().click();
        
        cy.xpath(TIMER_LABEL).first()
          .should('not.have.text', '00:00:00')
          .then(($timer) => {
              cy.log(`Current timer: ${$timer.text()}`);
          });
    });
});