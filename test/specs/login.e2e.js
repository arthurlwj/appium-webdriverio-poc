import LoginPage from '../pageobjects/login.page.js'


describe('Login', () => {
    beforeEach(async () => {
        await LoginPage.open()
    })

    afterEach(async() => {
        try{
            await driver.acceptAlert()
        }catch (e){
        }
    })



    it('deve logar com credenciais válidas', async () => {
        await LoginPage.login('arthurteste@teste.com', '12345678')
        await expect(LoginPage.alertSuccess).toBeDisplayed()
        await LoginPage.alertOk.click()
    })

    it('deve exibir erro com email inválido', async () => {
        await LoginPage.login('email-invalido', '12345678')
        await expect($('//*[@text="Please enter a valid email address"]')).toBeDisplayed()
    })

})