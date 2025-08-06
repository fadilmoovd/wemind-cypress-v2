describe('Exposure - ', ()=>{
    beforeEach( ()=> {
        cy.login()
        cy.wait(3000)
        cy.xpath("//button[.//span[text()='Start Quick Session']]").click()
        // cy.xpath("//fa-icon[contains(@class, 'close-button')]").click()
        // cy.wait(2500)
        // cy.xpath("//div[contains(@class, 'bar-item') and .//p[text()='Exposure']]").eq(1).click()
        // cy.wait(1000)
    })

    it.only('Copy Link, then visit the link', () => {
        cy.xpath("//span[@class='ng-star-inserted' and normalize-space(text())='Copy Link'][1]").click()

        cy.window().then((win) => {
            win.navigator.clipboard.readText().then((clipboardText) => {
                cy.wait(2000)
                cy.log('Copied Link:', clipboardText)

                expect(clipboardText).to.not.be.empty
                expect(clipboardText).to.include('https://')
                expect(clipboardText).to.include('/client/session?sessionId=')

                cy.visit(clipboardText, { timeout: 20000 })
            })
        })

        cy.url().should('include', '/client/session?sessionId=')
        
        cy.contains('h1', 'Exposure Session', { timeout: 10000 }).should('be.visible')
    })

    it('Upload Moovd media to Client', ()=> {
        // cy.wait(1000)
        cy.xpath("//button[.//span[normalize-space(text())='Moovd media library']]").click()
        cy.wait(1000)
        // cy.xpath("//div[@class='video-thumbnail-container'][.//div[@class='video-title' and normalize-space(text())='3rd Gradation']]").click()
        cy.xpath("//div[@class='exposure-library-video-card ng-star-inserted' and @aria-label='Select video: 3rd Gradation']").first().click()
        cy.wait(1000)
        cy.xpath("//button[normalize-space(text())='Use Video']").click()
        cy.wait(5000)
    })

    it('Upload Media from Local', ()=> {
        const filePath = 'assets/video.mp4'

        cy.get("input[type='file']").selectFile(filePath, { force: true })

        cy.wait(5000)
    })

    it('Upload Media from Local more than 25mb', () => {
        const filePath = 'assets/video_30mb.mp4'

        cy.get("input[type='file']").selectFile(filePath, { force: true })

        cy.wait(2000)

        cy.contains("Error: file you want to upload is too large (max. 25MB).")
        .scrollIntoView()
        .should('be.visible')

    })

    it('Upload Audio from Local', ()=> {
        const filePath = 'assets/audio.mp3'

        cy.get("input[type='file']").selectFile(filePath, { force: true })

        cy.wait(5000)
    })

    it('Upload Image from Local', ()=>{
        const filePath = 'assets/png.png'

        cy.get("input[type='file']").selectFile(filePath, { force: true })

        cy.wait(5000)
    })

     it('Video can be played', () => {
        const filePath = 'assets/video.mp4'

        cy.get("input[type='file']").selectFile(filePath, { force: true })

        cy.xpath("//p[contains(@class,'video-duration')]", { timeout: 60000 })
          .should('not.contain', '/ 00:00')

        cy.xpath("//p[contains(@class,'video-duration')]").invoke('text').then((text) => {
            if (text.trim().endsWith('/ 00:00')) {
                cy.log('⚠️ Duration is still 00:00, trying to click Play')
                cy.xpath("//button[.//fa-icon//*[contains(@data-icon,'play')]]").click()
                cy.xpath("//p[contains(@class,'video-duration')]", { timeout: 60000 })
                  .should('not.contain', '/ 00:00')
            }
        })

        cy.log('✅ Video successfully loaded!')
    })
})