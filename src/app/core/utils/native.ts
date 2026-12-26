import { App } from '@capacitor/app';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

/** Implemented in android/app/src/main/java/.../ReceiptPrinterPlugin.java */
const ReceiptPrinter = registerPlugin<{ print(options: { name: string }): Promise<void> }>('ReceiptPrinter');

/** Prints the page. Android WebViews ignore window.print(), so the app uses the system print dialog. */
export async function printPage(name: string): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    await ReceiptPrinter.print({ name });
  } else {
    window.print();
  }
}

/** Writes a file to the app cache and opens the share sheet (save, WhatsApp, email...). */
export async function shareFile(fileName: string, base64: string): Promise<void> {
  const { uri } = await Filesystem.writeFile({ path: fileName, data: base64, directory: Directory.Cache });
  try {
    await Share.share({ title: fileName, files: [uri] });
  } catch (err: any) {
    // Closing the share sheet without choosing an app is not a failure.
    if (!/cancel/i.test(err?.message ?? '')) throw err;
  }
}

/** Android back button: go back in the app, or leave it from the first screen. */
export function setupBackButton(): void {
  if (!Capacitor.isNativePlatform()) return;
  App.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) {
      window.history.back();
    } else {
      App.minimizeApp();
    }
  });
}
