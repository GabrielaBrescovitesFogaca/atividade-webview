import React, { useMemo, useState } from "react";
import { ActivityIndicator, Linking, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

// Lista de Permissões: apenas estes domínios (e seus subdomínios) podem ser
// carregados dentro da WebView. Qualquer outro destino é bloqueado aqui.
const ALLOWED_DOMAINS = [
    "ifpr.edu.br",
    "g1.globo.com",
    "globo.com",
    "uol.com.br",
];

// Verifica se a URL de destino pertence a um domínio permitido.
// Só aceita HTTPS (exceto about:blank / data:text/html usados internamente).
function isAllowedUrl(url) {
    if (!url) return false;
    if (url.startsWith("about:blank") || url.startsWith("data:text/html")) {
        return true;
    }
    if (!url.startsWith("https://")) return false;
    try {
        const hostname = new URL(url).hostname.toLowerCase();
        return ALLOWED_DOMAINS.some(
            (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
        );
    } catch {
        return false;
    }
}

export default function WebViewScreen({ uri, allowJs = true }) {
    const [loading, setLoading] = useState(true);
    const source = useMemo(() => ({ uri }), [uri]);

    // Bloqueio de Redirecionamento Externo: intercepta toda navegação antes
    // de ela acontecer. Se o destino não estiver na lista de permissões, a
    // WebView NÃO carrega a página (return false) e o link é aberto no
    // navegador padrão do dispositivo.
    const handleShouldStartLoadWithRequest = (request) => {
        const targetUrl = request.url;
        if (isAllowedUrl(targetUrl)) {
            return true;
        }
        // Requisições de iframes (vídeos, mapas, anúncios embutidos) de domínios
        // não permitidos são apenas bloqueadas, sem abrir o navegador — senão o
        // navegador abriria sozinho sem o usuário ter clicado em nada.
        if (request.isTopFrame === false) {
            return false;
        }
        if (targetUrl && (targetUrl.startsWith("http://") || targetUrl.startsWith("https://"))) {
            Linking.openURL(targetUrl).catch(() => { });
        }
        return false;
    };

    return (
        <View style={styles.container}>
            {loading && (
                <View style={styles.loader}>
                    <ActivityIndicator size="large" />
                </View>
            )}
            <WebView
                source={source}
                style={styles.webview}
                // Só permite esquemas seguros; o controle fino por domínio é feito
                // em onShouldStartLoadWithRequest.
                originWhitelist={["https://*", "about:blank", "data:text/html*"]}
                onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
                // Restrição de JavaScript: controlada por página (ver App.js).
                javaScriptEnabled={allowJs}
                // localStorage/sessionStorage só ficam ativos quando o JS está ligado.
                domStorageEnabled={allowJs}
                // Bloqueia recursos HTTP inseguros dentro de páginas HTTPS (Android).
                mixedContentMode="never"
                // Impede pop-ups / window.open de abrirem novas janelas.
                setSupportMultipleWindows={false}
                onLoadStart={() => setLoading(true)}
                onLoadEnd={() => setLoading(false)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
        height: "100%",
    },
    webview: {
        flex: 1,
    },
    loader: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1,
    },
});