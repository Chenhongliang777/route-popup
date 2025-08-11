"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const os = __importStar(require("os"));
function activate(context) {
    const disposable = vscode.commands.registerCommand('extension.pathAlert', async () => {
        const userInput = await vscode.window.showInputBox({
            prompt: 'Please enter the command'
        });
        if (userInput) {
            const paths = userInput.match(/([\/\\][^\s]+)/g); // Match paths in the command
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
                                // Add logic to add the path to the whitelist here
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
function deactivate() { }
//# sourceMappingURL=extension.js.map