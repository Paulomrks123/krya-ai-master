package com.krya.aimaster

import android.annotation.SuppressLint
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.CookieManager
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebChromeClient
import android.webkit.JsResult
import android.app.AlertDialog
import android.app.Activity
import android.webkit.WebSettings

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private val home = "https://paulomrks123.github.io/krya-ai-master/"
    private val trustedHost = "paulomrks123.github.io"
    private var firstResume = true
    private var lastLoadAt = 0L

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        setContentView(webView)

        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.cacheMode = WebSettings.LOAD_NO_CACHE
        webView.settings.databaseEnabled = true
        webView.settings.loadsImagesAutomatically = true
        webView.settings.javaScriptCanOpenWindowsAutomatically = true
        webView.settings.setSupportMultipleWindows(false)

        // Remove cache HTTP antigo. Dados locais do usuário (DOM Storage) são preservados.
        webView.clearCache(true)
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)

        webView.webChromeClient = object : WebChromeClient() {
            override fun onJsConfirm(view: WebView?, url: String?, message: String?, result: JsResult): Boolean {
                AlertDialog.Builder(this@MainActivity)
                    .setMessage(message ?: "Confirmar ação?")
                    .setPositiveButton("Confirmar") { _, _ -> result.confirm() }
                    .setNegativeButton("Cancelar") { _, _ -> result.cancel() }
                    .setOnCancelListener { result.cancel() }
                    .show()
                return true
            }

            override fun onJsAlert(view: WebView?, url: String?, message: String?, result: JsResult): Boolean {
                AlertDialog.Builder(this@MainActivity)
                    .setMessage(message ?: "")
                    .setPositiveButton("OK") { _, _ -> result.confirm() }
                    .setOnCancelListener { result.confirm() }
                    .show()
                return true
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val uri = request.url
                return if (uri.scheme == "https" && uri.host == trustedHost) {
                    false
                } else {
                    startActivity(Intent(Intent.ACTION_VIEW, uri))
                    true
                }
            }
        }

        // Não restaura a tela antiga salva pelo Android. Sempre consulta o site publicado.
        loadLatestVersion()
    }

    private fun loadLatestVersion() {
        val refreshUrl = home + "?app_refresh=" + System.currentTimeMillis()
        webView.loadUrl(refreshUrl)
        lastLoadAt = System.currentTimeMillis()
    }

    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized && !firstResume) {
            val now = System.currentTimeMillis()
            // Ao voltar ao APK, atualiza a página se ela ficou em segundo plano por mais de 15s.
            if (now - lastLoadAt > 15_000L) {
                loadLatestVersion()
            }
        }
        firstResume = false
    }

    override fun onSaveInstanceState(outState: Bundle) {
        // Não salvar/restaurar a página: isso poderia reabrir uma versão antiga do site.
        super.onSaveInstanceState(outState)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (::webView.isInitialized && webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
}
