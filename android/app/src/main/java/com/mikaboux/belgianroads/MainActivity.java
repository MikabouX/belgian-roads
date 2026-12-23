package com.mikaboux.belgianroads;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;

/** Affiche le jeu (assets/jeu) en plein écran, sans aucun accès à internet. */
public class MainActivity extends Activity {
    private static final String ACCUEIL = "https://appassets.androidplatform.net/jeu/index.html";
    private WebView vue;

    @Override
    protected void onCreate(Bundle etat) {
        super.onCreate(etat);
        Window f = getWindow();
        f.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = f.getAttributes();
            p.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= 30
                    ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
                    : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            f.setAttributes(p);
        }
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::retour);
        }
        ouvrir();
    }

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    private void ouvrir() {
        final WebViewAssetLoader fichiers = new WebViewAssetLoader.Builder()
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        vue = new WebView(this);
        vue.setBackgroundColor(Color.rgb(17, 21, 29));
        vue.setOverScrollMode(View.OVER_SCROLL_NEVER);
        vue.setVerticalScrollBarEnabled(false);
        vue.setHapticFeedbackEnabled(false);
        vue.setLongClickable(false);
        WebSettings r = vue.getSettings();
        r.setJavaScriptEnabled(true);
        r.setDomStorageEnabled(true);
        r.setMediaPlaybackRequiresUserGesture(false);
        r.setAllowFileAccess(false);
        r.setAllowContentAccess(false);
        r.setGeolocationEnabled(false);
        r.setTextZoom(100);
        vue.addJavascriptInterface(new Pont(), "BRNative");
        vue.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
                return fichiers.shouldInterceptRequest(q.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
                Uri u = q.getUrl();
                return !"appassets.androidplatform.net".equals(u.getHost());   // aucune sortie du jeu
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                v.requestApplyInsets();
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                ((ViewGroup) v.getParent()).removeView(v);                       // mémoire reprise par Android : on relance le jeu
                v.destroy();
                ouvrir();
                return true;
            }
        });
        // encoche et coins arrondis : le jeu décale ses boutons
        vue.setOnApplyWindowInsetsListener((v, i) -> {
            int h = 0, d = 0, b = 0, g = 0;
            if (Build.VERSION.SDK_INT >= 28 && i.getDisplayCutout() != null) {
                h = i.getDisplayCutout().getSafeInsetTop();
                d = i.getDisplayCutout().getSafeInsetRight();
                b = i.getDisplayCutout().getSafeInsetBottom();
                g = i.getDisplayCutout().getSafeInsetLeft();
            }
            float k = getResources().getDisplayMetrics().density;
            js("window.brInsets&&brInsets(" + Math.round(h / k) + "," + Math.round(d / k) + "," + Math.round(b / k) + "," + Math.round(g / k) + ")");
            return i;
        });
        setContentView(vue);
        vue.loadUrl(ACCUEIL);
    }

    private void js(String code) {
        if (vue != null) vue.evaluateJavascript(code, null);
    }

    private void retour() {
        if (vue == null) { finish(); return; }
        vue.evaluateJavascript("window.brBack?brBack():false", v -> { if (!"true".equals(v)) moveTaskToBack(true); });
    }

    @Override
    @SuppressLint("GestureBackNavigation")                                       // Android 12 et avant ; ensuite, voir onCreate
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        retour();
    }

    @Override
    public void onWindowFocusChanged(boolean actif) {
        super.onWindowFocusChanged(actif);
        if (actif) pleinEcran();
    }

    @SuppressWarnings("deprecation")
    private void pleinEcran() {
        Window f = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            f.setDecorFitsSystemWindows(false);
            WindowInsetsController c = f.getInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsets.Type.systemBars());
            }
        } else {
            f.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    protected void onPause() {
        js("window.brPause&&brPause()");
        super.onPause();
        if (vue != null) vue.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (vue != null) vue.onResume();
        js("window.brResume&&brResume()");
    }

    @Override
    protected void onDestroy() {
        if (vue != null) { vue.destroy(); vue = null; }
        super.onDestroy();
    }

    /** Seule passerelle entre le jeu et le téléphone : les vibrations. */
    public class Pont {
        @JavascriptInterface
        @SuppressWarnings("deprecation")
        public void vibrate(String motif) {
            try {
                Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (v == null || !v.hasVibrator()) return;
                JSONArray a = new JSONArray(motif);
                int n = Math.min(a.length(), 12);
                long[] t = new long[n + 1];                                      // Android commence par un temps d'attente
                for (int i = 0; i < n; i++) t[i + 1] = Math.max(0, Math.min(600, a.getLong(i)));
                if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(t, -1));
                else v.vibrate(t, -1);
            } catch (Exception ignore) { /* une vibration manquée ne doit jamais gêner le jeu */ }
        }
    }
}
