package com.chemistrylab.app

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.WindowInsets
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private var pendingFile: ValueCallback<Array<Uri>>? = null
    private val pickerRequest = 41

    @Suppress("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val frame = FrameLayout(this)
        if (Build.VERSION.SDK_INT >= 30) {
            frame.setOnApplyWindowInsetsListener { view, insets ->
                val bars = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
                insets
            }
        }
        webView = WebView(this)
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.allowFileAccess = false
        webView.settings.allowContentAccess = true
        webView.settings.allowFileAccessFromFileURLs = false
        webView.settings.allowUniversalAccessFromFileURLs = false
        webView.settings.blockNetworkLoads = true
        webView.webViewClient = object : WebViewClient() {
            private fun isLocal(url: String): Boolean = url.startsWith("file:///android_asset/www/")
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                !isLocal(request.url.toString())
            @Deprecated("Legacy Android callback")
            override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean = !isLocal(url)
        }
        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView,
                filePathCallback: ValueCallback<Array<Uri>>,
                fileChooserParams: FileChooserParams
            ): Boolean {
                pendingFile?.onReceiveValue(null)
                pendingFile = filePathCallback
                val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "*/*"
                    putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("application/json", "text/plain", "application/octet-stream"))
                }
                return try {
                    startActivityForResult(intent, pickerRequest)
                    true
                } catch (_: Exception) {
                    pendingFile?.onReceiveValue(null)
                    pendingFile = null
                    true
                }
            }
        }
        frame.addView(webView, FrameLayout.LayoutParams(-1, -1))
        setContentView(frame)
        webView.loadUrl("file:///android_asset/www/index.html")
    }

    @Deprecated("Legacy Android activity result")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == pickerRequest) {
            val uris = if (resultCode == RESULT_OK) data?.data?.let { arrayOf(it) } else null
            pendingFile?.onReceiveValue(uris)
            pendingFile = null
        }
    }

    @Deprecated("Legacy Android back callback")
    override fun onBackPressed() {
        if (::webView.isInitialized) {
            webView.evaluateJavascript("window.chemBack && window.chemBack()") { handled ->
                if (handled != "true") finish()
            }
        } else super.onBackPressed()
    }

    override fun onDestroy() {
        pendingFile?.onReceiveValue(null)
        pendingFile = null
        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }
}
