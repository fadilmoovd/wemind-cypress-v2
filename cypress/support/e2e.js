import './commands'

require('cypress-xpath');

// let total = 0
// let passed = 0
// let failed = 0

// before(() => {
//   cy.sendSlackMessage(`🚀 Starting Cypress Test Run`)
// })

// afterEach(function () {
//   total++
//   const status = this.currentTest.state
//   const title = this.currentTest.fullTitle()
//   const emoji = status === 'passed' ? '✅' : '❌'

//   if (status === 'passed') passed++
//   if (status === 'failed') failed++

//   cy.sendSlackMessage(`${emoji} Test Case: *${title}*\nStatus: *${status.toUpperCase()}*`)
// })

// after(() => {
//   const passRate = total > 0 ? ((passed / total) * 100).toFixed(2) : 0

//   const summary = `
// 📊 *Cypress Test Run Summary*
// • Total Test Cases: ${total}
// • ✅ Passed: ${passed}
// • ❌ Failed: ${failed}
// • 📈 Pass Rate: ${passRate}%
//   `.trim()

//   cy.sendSlackMessage(summary)
// })