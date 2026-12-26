package site.ahmedhassan.almasa;

import android.content.Context;
import android.print.PrintAttributes;
import android.print.PrintManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Prints the current page through the Android print dialog, defaulting to 80mm receipt paper. */
@CapacitorPlugin(name = "ReceiptPrinter")
public class ReceiptPrinterPlugin extends Plugin {

    // Sizes in thousandths of an inch: 80mm x 297mm.
    private static final PrintAttributes.MediaSize RECEIPT_80MM = new PrintAttributes.MediaSize("receipt_80mm", "80mm", 3150, 11693);

    @PluginMethod
    public void print(PluginCall call) {
        String name = call.getString("name", "invoice");
        getActivity().runOnUiThread(() -> {
            try {
                PrintManager printManager = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                PrintAttributes attributes = new PrintAttributes.Builder()
                    .setMediaSize(RECEIPT_80MM)
                    .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                    .build();
                printManager.print(name, getBridge().getWebView().createPrintDocumentAdapter(name), attributes);
                call.resolve();
            } catch (Exception e) {
                call.reject("Printing failed", e);
            }
        });
    }
}
