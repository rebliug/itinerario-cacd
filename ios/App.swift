// Itinerário para iPhone e iPad: o site dentro de um app. IPA sem assinatura, para instalar pelo SideStore.
import SwiftUI
import WebKit

let site = "https://rebliug.github.io/itinerario-cacd/"

final class Tela: ObservableObject {
    let web: WKWebView
    init() {
        let c = WKWebViewConfiguration()
        c.allowsInlineMediaPlayback = true
        c.applicationNameForUserAgent = "Version/17.0 Mobile/15E148 Safari/604.1 ItinApp/1"
        web = WKWebView(frame: .zero, configuration: c)
        web.allowsBackForwardNavigationGestures = true
        web.load(URLRequest(url: URL(string: site)!))
    }
}

struct Web: UIViewRepresentable {
    let web: WKWebView
    func makeUIView(context: Context) -> WKWebView { web }
    func updateUIView(_ v: WKWebView, context: Context) {}
}

@main
struct Itinerario: App {
    @StateObject private var tela = Tela()
    @State private var dados = ""
    @State private var pergunta = false

    var body: some Scene {
        WindowGroup {
            Web(web: tela.web)
                .ignoresSafeArea(.keyboard)
                .onOpenURL { u in
                    guard u.scheme == "itinerario", u.host == "entrar",
                          let d = URLComponents(url: u, resolvingAgainstBaseURL: false)?.queryItems?.first(where: { $0.name == "d" })?.value,
                          d.range(of: "^[A-Za-z0-9_-]{20,4000}$", options: .regularExpression) != nil else { return }
                    dados = d
                    pergunta = true
                }
                .alert("Usar estas configurações?", isPresented: $pergunta) {
                    Button("Usar") { tela.web.load(URLRequest(url: URL(string: site + "?e=\(Int(Date().timeIntervalSince1970))#entrar=" + dados)!)) }
                    Button("Cancelar", role: .cancel) {}
                } message: { Text("Só aceite se veio do seu site.") }
        }
    }
}
