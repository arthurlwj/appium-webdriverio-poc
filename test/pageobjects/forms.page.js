class Forms {
    get formsTab() { return $('~Forms') }
    get inputField() { return $('~text-input') }
    get textResult() { return $('~input-text-result') }
    get switch() { return $('~switch') }
    get dropdown() { return $('android=new UiSelector().resourceId("dropdown-chevron")') }
    get activeButton() { return $('~button-Active') }


    async selecionarOpcao(texto) {
        await this.dropdown.click()
        await $(`android=new UiSelector().text("${texto}")`).click()
    }

    async open() {
        await this.formsTab.click()
    }

    async write(inputField) {
        await this.inputField.setValue(inputField)
        await driver.hideKeyboard()
    }

    async alternarSwitch() {
        await this.switch.click()
    }

    async clicarActive() {
        await this.activeButton.click()
    }


}

export default new Forms()


