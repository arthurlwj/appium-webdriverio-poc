# Appium + WebdriverIO — POC de Automação Mobile

Prova de conceito de automação de testes mobile em Android usando **Appium 3** e **WebdriverIO**, aplicada ao app de exemplo oficial do WebdriverIO ([native-demo-app](https://github.com/webdriverio/native-demo-app)). O objetivo é demonstrar uma estrutura de testes organizada com Page Objects, boas práticas de seletores e tratamento de elementos nativos como alertas.

## Stack

- [Appium 3](https://appium.io/) com driver **UiAutomator2**
- [WebdriverIO](https://webdriver.io/) (test runner + `@wdio/appium-service`)
- [Mocha](https://mochajs.org/) (BDD: `describe` / `it`)
- [Node.js](https://nodejs.org/)

## Estrutura do projeto

```
.
├── apps/                      # .apk do app em teste (não versionado)
├── test/
│   ├── pageobjects/
│   │   ├── login.page.js      # elementos e ações da tela de Login
│   │   └── forms.page.js      # elementos e ações da tela de Forms
│   └── specs/
│       ├── login.e2e.js       # cenários de login
│       └── forms.e2e.js       # cenários do formulário
├── wdio.conf.js               # configuração do WebdriverIO / capabilities
└── package.json
```

### Padrão Page Object

Cada tela do app tem uma classe em `test/pageobjects/` que concentra:

- **Seletores**, expostos como getters (`get email() { return $('~input-email') }`);
- **Ações** de alto nível, como métodos (`login(email, senha)`, `selecionarOpcao(texto)`).

Os specs em `test/specs/` só descrevem **o que** o teste faz e o que espera. O **como** fica nos page objects. Se um seletor muda no app, a correção é feita em um único lugar, e os testes continuam legíveis.

## Cenários cobertos

**Login** (`login.e2e.js`)
- Login com credenciais válidas → exibe alerta de sucesso
- Login com e-mail inválido → exibe mensagem de validação

**Formulário** (`forms.e2e.js`)
- Campo de texto → o texto digitado aparece no resultado
- Switch → é ligado ao ser tocado
- Dropdown → seleciona uma opção da lista
- Botão "Active" → abre um alerta nativo, que é fechado no teste

## Pré-requisitos

- **Node.js 22+**
- **Java 17** (JDK), com `JAVA_HOME` configurado
- **Android Studio** com um emulador Android criado (AVD) e `ANDROID_HOME` configurado
- **Appium 3** instalado globalmente com o driver **uiautomator2**:

```bash
npm install -g appium
appium driver install uiautomator2
```

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Baixe o arquivo `android.wdio.native.app.v2.1.0.apk` na [página de releases do webdriverio/native-demo-app](https://github.com/webdriverio/native-demo-app/releases) e coloque-o na pasta `apps/`:

   ```
   apps/android.wdio.native.app.v2.1.0.apk
   ```

3. Inicie o emulador pelo Android Studio (Device Manager) e confirme que ele aparece como `emulator-5554`:

   ```bash
   adb devices
   ```

4. Rode todos os testes (o Appium é iniciado automaticamente pelo `@wdio/appium-service`):

   ```bash
   npm run wdio
   ```

   Para rodar apenas um spec:

   ```bash
   npx wdio run ./wdio.conf.js --spec ./test/specs/login.e2e.js
   ```

## Aprendizados

- **Estratégia de seletores:** a prioridade adotada é **accessibility id > UiAutomator > XPath**. O accessibility id (`~id`) é o mais rápido e estável, além de funcionar em Android e iOS. O UiAutomator (`android=new UiSelector()...`) é nativo do Android e serve bem quando não há accessibility id. O XPath fica por último, porque percorre a árvore inteira da tela e quebra fácil quando o layout muda.
- **Accessibility id x resource-id:** o accessibility id corresponde ao `content-desc` do elemento, pensado para leitores de tela e reaproveitado pela automação. O `resource-id` é o identificador interno da view no Android. Neste app, alguns elementos (como o chevron do dropdown) só têm `resource-id`, por isso usam `UiSelector().resourceId(...)`.
- **Alertas nativos:** alertas do sistema não fazem parte da hierarquia do app da mesma forma que as telas. Eles podem ser validados pelos elementos de texto ("Success", "OK") ou tratados com `driver.acceptAlert()`. No spec de login, um `afterEach` fecha qualquer alerta remanescente para não contaminar o próximo teste.
- **Independência entre testes:** cada teste navega para a sua tela no `beforeEach` e limpa o estado (alertas abertos) ao final, então pode rodar isolado ou em qualquer ordem. Como há um único emulador, `maxInstances` está em `1` para que os specs rodem em sequência e não disputem o mesmo dispositivo.
