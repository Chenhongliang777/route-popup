import * as vscode from 'vscode';
import * as os from 'os';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('extension.pathAlert', async () => {
        const userInput = await vscode.window.showInputBox({
            prompt: 'Please enter the command'
        });

        if (userInput) {
            const paths = userInput.match(/([\/\\][^\s]+)/g); 
            if (paths) {
                for (const p of paths) {
                    const username = os.userInfo().username;
                    const message = `User '${username}' is executing the command '${userInput}' and will access '${p}' directory, how would you like to proceed?`;

                    const options = [
                        'Allow Once',
                        'Deny Once',
                        'Add to Whitelist (Allow Access)'
                    ];

                    const choice = await vscode.window.showQuickPick(options, {
                        placeHolder: message
                    });

                    if (choice) {
                        switch (choice) {
                            case 'Allow Once':
                                vscode.window.showInformationMessage('Command has been allowed to execute.');
                                break;
                            case 'Deny Once':
                                vscode.window.showInformationMessage('Command has been denied execution.');
                                break;
                            case 'Add to Whitelist (Allow Access)':
                                vscode.window.showInformationMessage('Path has been added to the whitelist and the command will be allowed.');
                                break;
                        }
                    }
                    return;
                }
            }
            vscode.window.showInformationMessage('No external paths detected in the command, allowed to execute.');
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}