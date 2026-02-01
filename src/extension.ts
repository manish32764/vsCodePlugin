import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {

  console.log("Manish VS Code extension activated");

  const provider = new LoginViewProvider(context);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      "manishLoginView",
      provider,
      {
        webviewOptions: {
          retainContextWhenHidden: true
        }
      }
    )
  );
}

class LoginViewProvider implements vscode.WebviewViewProvider {

  constructor(private context: vscode.ExtensionContext) {}

  resolveWebviewView(webviewView: vscode.WebviewView) {

    webviewView.webview.options = {
      enableScripts: true
    };

    webviewView.webview.html = this.getHtml();
  }

  private getHtml(): string {
    return `
      <!DOCTYPE html>
      <html>
      <body style="font-family: Arial, sans-serif; padding: 16px;">
        <h3>Login</h3>
        <button onclick="login()">Login</button>

        <script>
          function login() {
            document.body.innerHTML =
              '<h2>Welcome Manish 🎉</h2>';
          }
        </script>
      </body>
      </html>
    `;
  }
}

export function deactivate() {}