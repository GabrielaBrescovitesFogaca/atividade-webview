# Documentação — Segurança com WebViews

## 1. Atributos Essenciais de Segurança
- `originWhitelist`: define quais origens/esquemas de URL podem ser carregados diretamente pela WebView (ex.: apenas `https://*`).
- `javaScriptEnabled`: habilita ou desabilita a execução de scripts JavaScript dentro da página carregada.
- `domStorageEnabled`: controla o acesso ao armazenamento local (`localStorage` / `sessionStorage`) na WebView.
- `mixedContentMode="never"`: bloqueia o carregamento de recursos inseguros (HTTP) dentro de páginas HTTPS.
- `setSupportMultipleWindows={false}`: impede a abertura automática de pop-ups e novas janelas dentro da WebView.

## 2. Interceptação de Rotas
- A propriedade `onShouldStartLoadWithRequest` intercepta cada requisição de navegação antes que ela seja carregada.
- A URL de destino é validada contra uma lista de permissões (`ALLOWED_DOMAINS`). Caso pertença a um domínio externo não autorizado, a navegação interna é bloqueada (`return false`) e a URL é encaminhada ao navegador padrão do sistema via `Linking.openURL`.

## 3. Execução de Scripts dentro do Aplicativo
- Páginas cujo conteúdo pode ser lido sem scripts rodam com `javaScriptEnabled={false}` (no projeto: portal do IFPR, usado apenas para leitura).
- Páginas interativas que exigem JavaScript para renderização (no projeto: G1 e UOL, que carregam manchetes e layouts dinamicamente) mantêm `javaScriptEnabled={true}`, porém restritas exclusivamente aos domínios confiáveis da lista de permissões. O motivo está comentado no código em `App.js`.
- Quando o JavaScript está desligado, `domStorageEnabled` também é desligado, impedindo o uso de `localStorage`/`sessionStorage`.
- Requisições de iframes (`isTopFrame === false`) para domínios fora da lista são bloqueadas silenciosamente, sem abrir o navegador.

## 4. Riscos de Segurança
- **Cross-Site Scripting (XSS):** execução de scripts maliciosos injetados em páginas externas não confiáveis.
- **Phishing e Redirecionamento Indevido:** navegação para sites falsos dentro da interface do aplicativo sem barra de endereço visível ao usuário.
- **Vazamento de Dados:** acesso indevido a sessões, cookies ou armazenamento local quando origens arbitrárias são permitidas.


## 5. Documentação Consultada
- react-native-webview — Guia: https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md
- react-native-webview — Referência da API (props `originWhitelist`, `onShouldStartLoadWithRequest`, `javaScriptEnabled`, `domStorageEnabled`, `mixedContentMode`, `setSupportMultipleWindows`): https://github.com/react-native-webview/react-native-webview/blob/master/docs/Reference.md
- Expo — WebView: https://docs.expo.dev/versions/latest/sdk/webview/
- React Navigation — Bottom Tabs Navigator: https://reactnavigation.org/docs/bottom-tab-navigator
- React Native — Linking: https://reactnative.dev/docs/linking
- OWASP MASTG — Testing WebViews (Android): https://mas.owasp.org/MASTG/tests/android/MASVS-PLATFORM/MASTG-TEST-0031/
- OWASP Mobile Top 10: https://owasp.org/www-project-mobile-top-10/
- Android Developers — WebView security tips: https://developer.android.com/privacy-and-security/risks/unsafe-use-of-webview
