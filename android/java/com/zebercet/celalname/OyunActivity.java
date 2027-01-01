package com.zebercet.celalname;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.graphics.Insets;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/**
 * Celâlname'nin Android kabuğu. Oyun dosyaları uygulamanın içindedir, internet istemez.
 * Kod dalvik-exchange ile çevrildiği için lambda kullanılmaz.
 */
public class OyunActivity extends Activity {
  // DEĞİŞTİRME: kayıtlar bu adrese bağlıdır. Adres değişirse oyuncular kayıtlarını kaybeder.
  // Google'ın uygulama içi dosyalar için ayırdığı, internette karşılığı olmayan addır
  static final String KONAK = "appassets.androidplatform.net";
  static final String ADRES = "https://" + KONAK + "/index.html";
  private static final int IS_KAYDET = 1, IS_AC = 2;

  private FrameLayout kap;
  private WebView web;
  private String yazilacak;
  private ValueCallback<Uri[]> secici;
  private AudioFocusRequest sesOdak;
  private final AudioManager.OnAudioFocusChangeListener sesDinle =
      new AudioManager.OnAudioFocusChangeListener() {
        @Override
        public void onAudioFocusChange(int f) {}
      };

  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    setVolumeControlStream(AudioManager.STREAM_MUSIC);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.layoutInDisplayCutoutMode =
          Build.VERSION.SDK_INT >= 30
              ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
              : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(p);
    }
    yonUygula(ayar().getString("yon", ""));
    kap = new FrameLayout(this);
    kap.setBackgroundColor(0xff0b1a33);
    kap.setOnApplyWindowInsetsListener(
        new View.OnApplyWindowInsetsListener() {
          @Override
          public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
            return klavye(in);
          }
        });
    setContentView(kap);
    if (Build.VERSION.SDK_INT >= 33) {
      getOnBackInvokedDispatcher()
          .registerOnBackInvokedCallback(
              OnBackInvokedDispatcher.PRIORITY_DEFAULT,
              new OnBackInvokedCallback() {
                @Override
                public void onBackInvoked() {
                  geriBas();
                }
              });
    }
    webKur();
    tamEkran();
  }

  private SharedPreferences ayar() {
    return getSharedPreferences("kabuk", MODE_PRIVATE);
  }

  /** Klavye açılınca oyun kısalır; boşluğu biz verdiğimiz için WebView'a ikinci kez söylenmez. */
  private WindowInsets klavye(WindowInsets in) {
    if (Build.VERSION.SDK_INT >= 30) {
      kap.setPadding(0, 0, 0, in.getInsets(WindowInsets.Type.ime()).bottom);
      return new WindowInsets.Builder(in).setInsets(WindowInsets.Type.ime(), Insets.NONE).build();
    }
    int alt = in.getSystemWindowInsetBottom();
    kap.setPadding(0, 0, 0, alt > 120 * getResources().getDisplayMetrics().density ? alt : 0);
    return in;
  }

  private void webKur() {
    web = new WebView(this);
    web.setBackgroundColor(0xff0b1a33);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setTextZoom(100);
    web.addJavascriptInterface(new Kopru(), "CELAL_APP");
    web.setWebViewClient(new Istemci());
    web.setWebChromeClient(new Pencere());
    kap.addView(
        web,
        new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    web.loadUrl(ADRES);
  }

  private void webSil() {
    if (web == null) return;
    kap.removeView(web);
    web.destroy();
    web = null;
  }

  @SuppressWarnings("deprecation")
  private void tamEkran() {
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
      if (c == null) return;
      c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
      c.hide(WindowInsets.Type.systemBars());
    } else
      getWindow()
          .getDecorView()
          .setSystemUiVisibility(
              View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                  | View.SYSTEM_UI_FLAG_FULLSCREEN
                  | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                  | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                  | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  private void yonUygula(String y) {
    setRequestedOrientation(
        "yatay".equals(y)
            ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
            : "dik".equals(y)
                ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
                : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
  }

  @Override
  public void onWindowFocusChanged(boolean var) {
    super.onWindowFocusChanged(var);
    if (var) tamEkran();
  }

  @SuppressWarnings("deprecation")
  private void sesOdakAl(boolean al) {
    AudioManager am = (AudioManager) getSystemService(AUDIO_SERVICE);
    if (am == null) return;
    if (Build.VERSION.SDK_INT >= 26) {
      if (al) {
        if (sesOdak == null)
          sesOdak =
              new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                  .setAudioAttributes(
                      new AudioAttributes.Builder()
                          .setUsage(AudioAttributes.USAGE_GAME)
                          .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                          .build())
                  .setOnAudioFocusChangeListener(sesDinle)
                  .build();
        am.requestAudioFocus(sesOdak);
      } else if (sesOdak != null) {
        am.abandonAudioFocusRequest(sesOdak);
      }
    } else if (al) {
      am.requestAudioFocus(sesDinle, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN);
    } else {
      am.abandonAudioFocus(sesDinle);
    }
  }

  @Override
  protected void onPause() {
    sesOdakAl(false);
    if (web != null) web.onPause();
    super.onPause();
  }

  @Override
  protected void onResume() {
    super.onResume();
    sesOdakAl(true);
    if (web != null) web.onResume();
  }

  @Override
  protected void onDestroy() {
    webSil();
    super.onDestroy();
  }

  /** Geri tuşu önce oyunda açık olanı kapatır; ana menüde uygulama arkaya geçer. */
  private void geriBas() {
    if (web == null) {
      finish();
      return;
    }
    web.evaluateJavascript(
        "window.UYGULAMA&&UYGULAMA.geri?UYGULAMA.geri():false",
        new ValueCallback<String>() {
          @Override
          public void onReceiveValue(String r) {
            if (!"true".equals(r)) moveTaskToBack(true);
          }
        });
  }

  @Override
  @SuppressWarnings("deprecation")
  public void onBackPressed() {
    geriBas();
  }

  private void js(String kod) {
    if (web != null) web.evaluateJavascript(kod, null);
  }

  @Override
  protected void onActivityResult(int is, int sonuc, Intent d) {
    Uri u = sonuc == RESULT_OK && d != null ? d.getData() : null;
    if (is == IS_AC && secici != null) {
      secici.onReceiveValue(u == null ? null : new Uri[] {u});
      secici = null;
    }
    if (is == IS_KAYDET) {
      String hal = "vazgec";
      File gec = new File(getCacheDir(), "kayit_gecici.json");
      if (yazilacak == null && gec.exists()) {
        try (FileInputStream fi = new FileInputStream(gec)) {
          byte[] buf = new byte[(int) Math.min(gec.length(), 4000000)];
          int n = fi.read(buf);
          if (n > 0) yazilacak = new String(buf, 0, n, StandardCharsets.UTF_8);
        } catch (IOException | RuntimeException e) {
          yazilacak = null;
        }
      }
      if (u != null) {
        hal = "hata";
        if (yazilacak != null)
          try (OutputStream o = getContentResolver().openOutputStream(u, "wt")) {
            o.write(yazilacak.getBytes(StandardCharsets.UTF_8));
            hal = "tamam";
          } catch (IOException | RuntimeException e) {
            hal = "hata";
          }
      }
      yazilacak = null;
      if (gec.exists()) gec.delete();
      js("UYGULAMA.kaydetSonuc('" + hal + "')");
    }
  }

  /** Oyunun çağırabildiği işler: kod/uygulama.js */
  private class Kopru {
    @JavascriptInterface
    public void yon(final String y) {
      runOnUiThread(
          new Runnable() {
            @Override
            public void run() {
              ayar().edit().putString("yon", y).apply();
              yonUygula(y);
            }
          });
    }

    @JavascriptInterface
    public void kapat() {
      runOnUiThread(
          new Runnable() {
            @Override
            public void run() {
              finishAndRemoveTask();
            }
          });
    }

    @JavascriptInterface
    public void kaydet(final String ad, final String yazi) {
      runOnUiThread(
          new Runnable() {
            @Override
            public void run() {
              yazilacak = yazi;
              try (FileOutputStream fo =
                  new FileOutputStream(new File(getCacheDir(), "kayit_gecici.json"))) {
                fo.write(yazi.getBytes(StandardCharsets.UTF_8));
              } catch (IOException | RuntimeException e) {
                // önbellek yazılamazsa bellekteki kopya yine durur
              }
              Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
              i.addCategory(Intent.CATEGORY_OPENABLE);
              i.setType("application/json");
              i.putExtra(Intent.EXTRA_TITLE, ad);
              try {
                startActivityForResult(i, IS_KAYDET);
              } catch (ActivityNotFoundException e) {
                yazilacak = null;
                js("UYGULAMA.kaydetSonuc('hata')");
              }
            }
          });
    }
  }

  private class Pencere extends WebChromeClient {
    @Override
    public boolean onShowFileChooser(
        WebView w, ValueCallback<Uri[]> geri, FileChooserParams p) {
      if (secici != null) secici.onReceiveValue(null);
      secici = geri;
      // Kimi dosya uygulaması .json türünü tanımaz ve soluk gösterir, bu yüzden tür sınırı yok
      Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
      i.addCategory(Intent.CATEGORY_OPENABLE);
      i.setType("*/*");
      try {
        startActivityForResult(i, IS_AC);
      } catch (ActivityNotFoundException e) {
        secici = null;
        return false;
      }
      return true;
    }
  }

  private class Istemci extends WebViewClient {
    @Override
    public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest q) {
      Uri u = q.getUrl();
      if (!KONAK.equals(u.getHost())) return null;
      String y = u.getPath();
      if (y == null || y.length() < 2) y = "/index.html";
      Map<String, String> bas = new HashMap<String, String>();
      bas.put("Cache-Control", "no-cache");
      try {
        InputStream g = getAssets().open("oyun" + y);
        String t = tur(y);
        boolean yazi = t.startsWith("text/") || t.endsWith("json");
        return new WebResourceResponse(t, yazi ? "utf-8" : null, 200, "OK", bas, g);
      } catch (IOException e) {
        return new WebResourceResponse(
            "text/plain", "utf-8", 404, "Yok", bas, new ByteArrayInputStream(new byte[0]));
      }
    }

    /** Sözlükteki kaynak bağlantıları telefonun tarayıcısında açılır. */
    @Override
    public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest q) {
      Uri u = q.getUrl();
      if (KONAK.equals(u.getHost())) return false;
      if ("https".equals(u.getScheme()) || "http".equals(u.getScheme()))
        try {
          startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (ActivityNotFoundException e) {
          // tarayıcı yoksa oyun olduğu gibi sürer
        }
      return true;
    }

    /** Bellek yetmeyip oyun ekranı kapanırsa uygulama çökmez, son kayıttan yeniden açılır. */
    @Override
    public boolean onRenderProcessGone(WebView w, RenderProcessGoneDetail d) {
      if (w == web) {
        webSil();
        webKur();
      }
      return true;
    }
  }

  static String tur(String y) {
    String e = y.substring(y.lastIndexOf('.') + 1);
    if (e.equals("html")) return "text/html";
    if (e.equals("js")) return "text/javascript";
    if (e.equals("css")) return "text/css";
    if (e.equals("json") || e.equals("webmanifest")) return "application/json";
    if (e.equals("webp")) return "image/webp";
    if (e.equals("png")) return "image/png";
    if (e.equals("svg")) return "image/svg+xml";
    if (e.equals("mp3")) return "audio/mpeg";
    if (e.equals("woff2")) return "font/woff2";
    return "application/octet-stream";
  }
}
