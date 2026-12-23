package com.mohamed.cloudtracks;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Message;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {

    private static final String REMOTE = "https://cloudtracks.onrender.com/";
    private static final String LOCAL_HOST = "cloudtracks.local";
    private static final String LOCAL = "https://" + LOCAL_HOST + "/index.html";
    private static final String HOST = "cloudtracks.onrender.com";
    private static final int BG = 0xFF070A12;

    private FrameLayout root;
    private WebView localView;
    private WebView remoteView;
    private boolean remoteShown = false;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().setBackgroundDrawableResource(R.color.bg);

        root = new FrameLayout(this);
        root.setBackgroundColor(BG);

        localView = makeWebView(false);
        remoteView = makeWebView(true);
        remoteView.setVisibility(View.INVISIBLE);

        root.addView(localView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        root.addView(remoteView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);

        // The bundled copy paints immediately, so the app is never blank and works with no network.
        localView.loadUrl(LOCAL);

        // With a connection, the live site loads behind it and takes over once it is ready.
        if (hasNetwork()) {
            remoteView.loadUrl(REMOTE);
        } else {
            Toast.makeText(this, "\u0645\u0641\u064a\u0634 \u0625\u0646\u062a\u0631\u0646\u062a \u2014 \u0628\u062a\u0634\u0648\u0641 \u0646\u0633\u062e\u0629 \u0645\u062d\u0641\u0648\u0638\u0629", Toast.LENGTH_LONG).show();
        }
    }

    private WebView makeWebView(final boolean isRemote) {
        WebView w = new WebView(this);
        w.setBackgroundColor(BG);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        if (Build.VERSION.SDK_INT >= 21) {
            s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        }
        CookieManager.getInstance().setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= 21) {
            CookieManager.getInstance().setAcceptThirdPartyCookies(w, true);
        }
        w.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleUrl(url);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handleUrl(request.getUrl().toString());
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (u != null && LOCAL_HOST.equals(u.getHost())) {
                    return serveAsset(u.getPath());
                }
                return null;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (isRemote && !remoteShown && url != null && url.startsWith(REMOTE)) {
                    showRemote();
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                // Remote failed: the bundled copy stays on screen.
            }

            @Override
            @SuppressWarnings("deprecation")
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                // Same, for older WebView versions.
            }
        });
        w.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
                WebView.HitTestResult hit = view.getHitTestResult();
                if (hit != null && hit.getExtra() != null) {
                    openExternal(hit.getExtra());
                }
                return false;
            }
        });
        return w;
    }

    // Serves the bundled copy of the site over a local https origin, so storage,
    // the service worker and relative URLs behave exactly as they do on the web.
    private WebResourceResponse serveAsset(String path) {
        if (path == null || path.length() == 0 || "/".equals(path)) {
            path = "/index.html";
        }
        String rel = path.startsWith("/") ? path.substring(1) : path;
        Map<String, String> headers = new HashMap<String, String>();
        headers.put("Cache-Control", "no-cache");
        headers.put("Access-Control-Allow-Origin", "*");
        if (rel.contains("..")) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", headers,
                    new ByteArrayInputStream(new byte[0]));
        }
        try {
            InputStream in = getAssets().open("www/" + rel);
            String mime = mimeOf(rel);
            String charset = isText(mime) ? "utf-8" : null;
            return new WebResourceResponse(mime, charset, 200, "OK", headers, in);
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", headers,
                    new ByteArrayInputStream(new byte[0]));
        }
    }

    private static String mimeOf(String name) {
        String n = name.toLowerCase();
        if (n.endsWith(".html") || n.endsWith(".htm")) return "text/html";
        if (n.endsWith(".js")) return "application/javascript";
        if (n.endsWith(".css")) return "text/css";
        if (n.endsWith(".png")) return "image/png";
        if (n.endsWith(".jpg") || n.endsWith(".jpeg")) return "image/jpeg";
        if (n.endsWith(".svg")) return "image/svg+xml";
        if (n.endsWith(".woff2")) return "font/woff2";
        if (n.endsWith(".woff")) return "font/woff";
        if (n.endsWith(".webmanifest") || n.endsWith(".manifest")) return "application/manifest+json";
        if (n.endsWith(".json")) return "application/json";
        if (n.endsWith(".ico")) return "image/x-icon";
        return "application/octet-stream";
    }

    private static boolean isText(String mime) {
        return mime.startsWith("text/")
                || "application/javascript".equals(mime)
                || "application/json".equals(mime)
                || "application/manifest+json".equals(mime);
    }

    private void showRemote() {
        remoteShown = true;
        remoteView.setVisibility(View.VISIBLE);
        if (localView != null) {
            localView.setVisibility(View.GONE);
            root.removeView(localView);
        }
    }

    private boolean handleUrl(String url) {
        if (url == null) return false;
        Uri uri;
        try {
            uri = Uri.parse(url);
        } catch (Exception e) {
            return true;
        }
        String scheme = uri.getScheme();
        if (scheme == null) return false;
        scheme = scheme.toLowerCase();
        if ("http".equals(scheme) || "https".equals(scheme)) {
            String host = uri.getHost();
            if (host != null && (host.equals(HOST) || host.endsWith("." + HOST) || host.equals(LOCAL_HOST))) {
                return false; // stay inside the app
            }
            openExternal(url);
            return true;
        }
        if ("file".equals(scheme) || "about".equals(scheme) || "data".equals(scheme)) {
            return false;
        }
        openExternal(url);
        return true;
    }

    private void openExternal(String url) {
        try {
            Intent i;
            if (url.startsWith("intent:")) {
                i = Intent.parseUri(url, Intent.URI_INTENT_SCHEME);
            } else {
                i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            }
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, "\u0645\u0641\u064a\u0634 \u062a\u0637\u0628\u064a\u0642 \u064a\u0641\u062a\u062d \u0627\u0644\u0644\u064a\u0646\u0643 \u062f\u0647", Toast.LENGTH_SHORT).show();
        } catch (Exception e) {
            Toast.makeText(this, "\u0645\u0641\u064a\u0634 \u062a\u0637\u0628\u064a\u0642 \u064a\u0641\u062a\u062d \u0627\u0644\u0644\u064a\u0646\u0643 \u062f\u0647", Toast.LENGTH_SHORT).show();
        }
    }

    private boolean hasNetwork() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return true;
            NetworkInfo ni = cm.getActiveNetworkInfo();
            return ni != null && ni.isConnected();
        } catch (Exception e) {
            return true;
        }
    }

    private WebView activeView() {
        return remoteShown ? remoteView : localView;
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            WebView v = activeView();
            if (v != null && v.canGoBack()) {
                v.goBack();
                return true;
            }
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onDestroy() {
        if (localView != null) {
            localView.destroy();
            localView = null;
        }
        if (remoteView != null) {
            remoteView.destroy();
            remoteView = null;
        }
        super.onDestroy();
    }
}
