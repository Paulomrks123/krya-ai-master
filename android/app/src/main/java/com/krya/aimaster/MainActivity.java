package com.krya.aimaster;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;
import android.widget.Toast;

public class MainActivity extends Activity {
    private static final String APP_URL = "https://paulomrks123.github.io/krya-ai-master/";
    private WebView webView;
    private boolean firstResume = true;
    private long lastResumeReload = 0L;

    public class AndroidBridge {
        @JavascriptInterface
        public void copyText(String text) {
            runOnUiThread(() -> {
                ClipboardManager clipboard = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                clipboard.setPrimaryClip(ClipData.newPlainText("KRYA AI MASTER", text == null ? "" : text));
                Toast.makeText(MainActivity.this, "Resultado copiado", Toast.LENGTH_SHORT).show();
            });
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setAllowFileAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        // Always request the latest published web app. User data in DOM storage is preserved.
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        webView.clearCache(true);

        webView.addJavascriptInterface(new AndroidBridge(), "KryaAndroid");
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                view.evaluateJavascript(
                    "(function(){try{if(!navigator.clipboard){Object.defineProperty(navigator,'clipboard',{value:{writeText:function(t){return new Promise(function(resolve){KryaAndroid.copyText(String(t));resolve();});}}});}else{var old=navigator.clipboard.writeText.bind(navigator.clipboard);navigator.clipboard.writeText=function(t){try{KryaAndroid.copyText(String(t));return Promise.resolve();}catch(e){return old(t);}};}}catch(e){}})();",
                    null
                );
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                    .setMessage(message)
                    .setPositiveButton("Apagar", (dialog, which) -> result.confirm())
                    .setNegativeButton("Cancelar", (dialog, which) -> result.cancel())
                    .setOnCancelListener(dialog -> result.cancel())
                    .show();
                return true;
            }
        });
        loadLatestVersion();
    }

    private void loadLatestVersion() {
        // A unique query prevents an old cached HTML shell from being reused.
        webView.loadUrl(APP_URL + "?app_refresh=" + System.currentTimeMillis());
        lastResumeReload = System.currentTimeMillis();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null && !firstResume) {
            long now = System.currentTimeMillis();
            // Refresh when the user returns to the app, without interrupting rapid activity switches.
            if (now - lastResumeReload > 15000L) {
                loadLatestVersion();
            }
        }
        firstResume = false;
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }
}
