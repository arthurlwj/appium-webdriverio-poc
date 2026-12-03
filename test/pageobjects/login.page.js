class LoginPage {
    get loginTab() { return $('~Login') }
    get email() { return $('~input-email') }
    get password() { return $('~input-password') }
    get loginButton() { return $('~button-LOGIN') }
    get alertSuccess() { return $('//*[@text="Success"]') }
    get alertOk()      { return $('//*[@text="OK"]') }


    async open() {
        await this.loginTab.click()
    }

    async login(email, senha) {
        await this.email.setValue(email)
        await this.password.setValue(senha)
        await this.loginButton.click()
    }



}

export default new LoginPage()
