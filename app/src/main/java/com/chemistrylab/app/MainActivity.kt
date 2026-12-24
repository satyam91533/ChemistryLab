package com.chemistrylab.app

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.WindowInsets
import android.webkit.ValueCallback
import android.webkit.JavascriptInterface
import java.net.URL
import javax.net.ssl.HttpsURLConnection
import java.io.ByteArrayOutputStream
import org.json.JSONObject
import java.util.concurrent.atomic.AtomicBoolean
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private var pendingFile: ValueCallback<Array<Uri>>? = null
    private val pickerRequest = 41
    private val fetchingPack = AtomicBoolean(false)
    private val packUrl = "https://raw.githubusercontent.com/satyam91533/ChemistryLab/main/study-packs/latest.json"
    @Volatile private var closing = false

    inner class StudyPackBridge {
        @JavascriptInterface
        fun checkForUpdates() {
            if (closing || !fetchingPack.compareAndSet(false, true)) return
            Thread {
                var connection: HttpsURLConnection? = null
                var payload: String? = null
                var error: String? = null
                try {
                    val conn = URL(packUrl).openConnection() as HttpsURLConnection
                    connection = conn
                    conn.connectTimeout = 10000
                    conn.readTimeout = 10000
                    conn.instanceFollowRedirects = false
                    conn.useCaches = false
                    conn.setRequestProperty("Accept", "application/json")
                    conn.setRequestProperty("Accept-Encoding", "identity")
                    if (conn.responseCode != 200) throw IllegalStateException("HTTP error")
                    if (conn.contentLength > 250000) throw IllegalStateException("Pack too large")
                    val bytes = ByteArrayOutputStream()
                    conn.inputStream.use { stream ->
                        val buffer = ByteArray(4096)
                        while (true) {
                            val n = stream.read(buffer)
                            if (n < 0) break
                            if (bytes.size() + n > 250000) throw IllegalStateException("Pack too large")
                            bytes.write(buffer, 0, n)
                        }
                    }
                    payload = bytes.toString("UTF-8")
                } catch (_: Exception) {
                    error = "Network unavailable or the study pack could not be fetched."
                } finally {
                    connection?.disconnect()
                    fetchingPack.set(false)
                }
                val dataArg = payload?.let { JSONObject.quote(it) } ?: "null"
                val errorArg = error?.let { JSONObject.quote(it) } ?: "null"
                runOnUiThread {
                    if (!closing && ::webView.isInitialized) {
                        webView.evaluateJavascript("window.onStudyPack && window.onStudyPack($dataArg,$errorArg)", null)
                    }
                }
            }.start()
        }
    }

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
        webView.addJavascriptInterface(StudyPackBridge(), "AppUpdates")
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
        closing = true
        if (::webView.isInitialized) webView.removeJavascriptInterface("AppUpdates")
        pendingFile?.onReceiveValue(null)
        pendingFile = null
        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }
}
