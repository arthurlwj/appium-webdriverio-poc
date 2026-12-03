import Forms from '../pageobjects/forms.page.js'


describe('Forms', () => {
    beforeEach(async () => {
        await Forms.open()
    })



    it('deve exibir o texto digitado', async () => {
        await Forms.write('Arthur')
        await expect(Forms.textResult).toHaveText('Arthur')
    })

    it('deve ligar o switch', async () => {
        await Forms.alternarSwitch()
        await expect(Forms.switch).toHaveAttribute('checked', 'true')
    })

    it('deve selecionar uma opção no dropdown', async () => {
        await Forms.selecionarOpcao('Appium is awesome')
        await expect($('android=new UiSelector().text("Appium is awesome")')).toBeDisplayed()
    })

    it('deve abrir o alerta ao clicar em Active', async () => {
        await Forms.clicarActive()
        const ok = $('android=new UiSelector().text("OK")')
        await expect(ok).toBeDisplayed()
        await ok.click()
    })
})