package com.emre.kulmahzeni

import android.annotation.SuppressLint
import android.app.UiModeManager
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.content.Context
import android.content.pm.ActivityInfo
import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.KeyEvent
import android.view.View
import android.view.WindowManager
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import android.webkit.WebViewClient

/**
 * Kül Mahzeni — Android kabuğu.
 * Oyun APK'nın içindeki assets/ klasöründen, gerçek bir https adresi gibi sunulur
 * (https://appassets.androidplatform.net/index.html) → modeller/dokular internetsiz yüklenir,
 * kayıtlar (localStorage) cihazda kalır. Online oda sistemi için internet kullanılır.
 */
class MainActivity : AppCompatActivity() {

    private lateinit var web: WebView
    private var lastBack = 0L

    private val loader by lazy {
        WebViewAssetLoader.Builder()
            .setDomain(HOST)
            .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        immersive()

        web = WebView(this).apply {
            setBackgroundColor(0xFF0D0805.toInt())
            isFocusable = true
            isFocusableInTouchMode = true
            overScrollMode = View.OVER_SCROLL_NEVER
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
        }
        // Android TV: oyun TV profiline geçsin (720p iç çözünürlük, dokunmatik HUD kapalı, ekran kenarı güvenli alanı)
        val isTv = (getSystemService(Context.UI_MODE_SERVICE) as UiModeManager).currentModeType == Configuration.UI_MODE_TYPE_TELEVISION ||
            packageManager.hasSystemFeature(PackageManager.FEATURE_LEANBACK)
        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = false
            allowContentAccess = false
            cacheMode = WebSettings.LOAD_DEFAULT
            loadWithOverviewMode = false
            useWideViewPort = true
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            textZoom = 100
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            userAgentString = "$userAgentString KulMahzeniAndroid/1" + (if (isTv) " KulMahzeniTV/1" else "")
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false)
        }
        web.addJavascriptInterface(Bridge(), "KMAndroid")
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                loader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                request.url.host != HOST
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onConsoleMessage(m: ConsoleMessage): Boolean = true
        }
        setContentView(web)
        WebView.setWebContentsDebuggingEnabled(false)
        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl("https://$HOST/index.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                // önce oyundaki açık pencereyi kapat; hiçbiri yoksa çift basışla çık
                web.evaluateJavascript(
                    "(function(){try{if(window.KMBack)return KMBack();}catch(e){}return false;})()"
                ) { r ->
                    if (r != "true") {
                        val now = SystemClock.elapsedRealtime()
                        if (now - lastBack < 1800) finish()
                        else {
                            lastBack = now
                            Toast.makeText(this@MainActivity, "Çıkmak için tekrar bas", Toast.LENGTH_SHORT).show()
                        }
                    }
                }
            }
        })
    }

    private fun immersive() {
        val c = WindowInsetsControllerCompat(window, window.decorView)
        c.hide(WindowInsetsCompat.Type.systemBars())
        c.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) immersive()
    }

    override fun onResume() {
        super.onResume()
        web.onResume(); web.resumeTimers()
        web.evaluateJavascript("try{window.KMResume&&KMResume()}catch(e){}", null)
    }

    override fun onPause() {
        web.evaluateJavascript("try{window.KMPause&&KMPause()}catch(e){}", null)
        web.onPause()
        super.onPause()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    override fun onDestroy() {
        web.destroy()
        super.onDestroy()
    }

    /** kumanda tuşları WebView'e Gamepad API olarak gider; sistemin "geri" saymasını engelle */
    override fun dispatchKeyEvent(event: KeyEvent): Boolean {
        if (event.keyCode == KeyEvent.KEYCODE_BUTTON_B && event.isGamepadButton()) {
            return web.dispatchKeyEvent(event)
        }
        return super.dispatchKeyEvent(event)
    }

    private fun KeyEvent.isGamepadButton() = KeyEvent.isGamepadButton(keyCode)

    inner class Bridge {
        /** App/system locale order, not the WebView's potentially different Accept-Language. */
        @JavascriptInterface
        fun systemLocales(): String = resources.configuration.locales.toLanguageTags()

        @JavascriptInterface
        fun vibrate(ms: Long) {
            val v = if (Build.VERSION.SDK_INT >= 31)
                (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
            else getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
            v.vibrate(VibrationEffect.createOneShot(ms.coerceIn(5, 600), VibrationEffect.DEFAULT_AMPLITUDE))
        }

        /** Mobil oyun yalnız yatay; eski web istemcilerinin port isteği de yataya düşer. */
        @JavascriptInterface
        fun setOrientation(@Suppress("UNUSED_PARAMETER") m: String) = runOnUiThread {
            requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        }

        @JavascriptInterface
        fun version(): String = packageManager.getPackageInfo(packageName, 0).versionName ?: ""

        @JavascriptInterface
        fun toast(s: String) = runOnUiThread { Toast.makeText(this@MainActivity, s, Toast.LENGTH_SHORT).show() }
    }

    companion object {
        const val HOST = "appassets.androidplatform.net"
    }
}
