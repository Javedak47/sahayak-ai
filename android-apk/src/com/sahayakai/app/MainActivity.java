package com.sahayakai.app;

import android.Manifest;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Locale;
import java.util.UUID;

public class MainActivity extends Activity {
    private static final int REQ_MIC = 1001;
    private static final int REQ_FILES = 1002;
    private static final String ASSET_HOME = "file:///android_asset/index.html";

    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private SpeechRecognizer speechRecognizer;
    private ValueCallback<Uri[]> filePathCallback;
    private PermissionRequest pendingWebPermission;
    private String pendingListenLang = "hi-IN";
    private boolean pendingListenPending = false;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#0f172a"));
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                int l = 0, t = 0, r = 0, b = 0;
                if (Build.VERSION.SDK_INT >= 30) {
                    Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
                    l = bars.left;
                    t = bars.top;
                    r = bars.right;
                    b = bars.bottom;
                } else {
                    l = insets.getSystemWindowInsetLeft();
                    t = insets.getSystemWindowInsetTop();
                    r = insets.getSystemWindowInsetRight();
                    b = insets.getSystemWindowInsetBottom();
                }
                v.setPadding(l, t, r, b);
                return insets;
            }
        });

        webView = new WebView(this);
        webView.setLayoutParams(new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        webView.setBackgroundColor(Color.parseColor("#0f172a"));

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return true;
                String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase(Locale.ROOT);
                if ("file".equals(scheme) && uri.toString().startsWith("file:///android_asset/")) {
                    return false;
                }
                if ("https".equals(scheme)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (Exception ignored) {
                        Toast.makeText(MainActivity.this, "Browser open nahi hua", Toast.LENGTH_SHORT).show();
                    }
                }
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                mainHandler.post(new Runnable() {
                    @Override
                    public void run() {
                        boolean wantsAudio = false;
                        for (String res : request.getResources()) {
                            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(res)) {
                                wantsAudio = true;
                                break;
                            }
                        }
                        if (!wantsAudio) {
                            request.deny();
                            return;
                        }
                        if (hasMicPerm()) {
                            request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                        } else {
                            pendingWebPermission = request;
                            requestMicPerm();
                        }
                    }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                    if (params != null && params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                        intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    }
                    startActivityForResult(Intent.createChooser(intent, "File chunein"), REQ_FILES);
                } catch (Exception e) {
                    filePathCallback = null;
                    Toast.makeText(MainActivity.this, "File picker open nahi hua", Toast.LENGTH_SHORT).show();
                    return false;
                }
                return true;
            }
        });

        root.addView(webView);
        setContentView(root);
        initTts();
        webView.loadUrl(ASSET_HOME);
    }

    private boolean hasMicPerm() {
        if (Build.VERSION.SDK_INT < 23) return true;
        return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    private void requestMicPerm() {
        if (Build.VERSION.SDK_INT >= 23) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
        }
    }

    private void initTts() {
        try {
            tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
                @Override
                public void onInit(int status) {
                    ttsReady = (status == TextToSpeech.SUCCESS);
                    if (ttsReady && tts != null) {
                        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                            @Override
                            public void onStart(String utteranceId) {
                                emitTtsEvent("start", utteranceId);
                            }

                            @Override
                            public void onDone(String utteranceId) {
                                emitTtsEvent("done", utteranceId);
                            }

                            @Override
                            @Deprecated
                            public void onError(String utteranceId) {
                                emitTtsEvent("error", utteranceId);
                            }

                            @Override
                            public void onError(String utteranceId, int errorCode) {
                                emitTtsEvent("error", utteranceId);
                            }
                        });
                    }
                }
            });
        } catch (Exception ignored) {
            ttsReady = false;
        }
    }

    private void emitJs(final String script) {
        mainHandler.post(new Runnable() {
            @Override
            public void run() {
                if (webView != null) {
                    webView.evaluateJavascript(script, null);
                }
            }
        });
    }

    private void emitTtsEvent(String type, String id) {
        String js = "window.__sahayakNative&&window.__sahayakNative.onTtsEvent("
                + JSONObject.quote(type) + ","
                + JSONObject.quote(id == null ? "" : id) + ");";
        emitJs(js);
    }

    private void emitSrEvent(String type, String text, boolean isFinal, String error) {
        String js = "window.__sahayakNative&&window.__sahayakNative.onSrEvent("
                + JSONObject.quote(type) + ","
                + JSONObject.quote(text == null ? "" : text) + ","
                + (isFinal ? "true" : "false") + ","
                + JSONObject.quote(error == null ? "" : error) + ");";
        emitJs(js);
    }

    private void startNativeListening(final String lang) {
        mainHandler.post(new Runnable() {
            @Override
            public void run() {
                if (!hasMicPerm()) {
                    pendingListenLang = lang;
                    pendingListenPending = true;
                    requestMicPerm();
                    return;
                }
                if (!SpeechRecognizer.isRecognitionAvailable(MainActivity.this)) {
                    emitSrEvent("error", "", false, "service-not-allowed");
                    emitSrEvent("end", "", false, "");
                    return;
                }
                stopNativeListeningInternal();
                try {
                    speechRecognizer = SpeechRecognizer.createSpeechRecognizer(MainActivity.this);
                    speechRecognizer.setRecognitionListener(new RecognitionListener() {
                        @Override
                        public void onReadyForSpeech(Bundle params) {
                            emitSrEvent("start", "", false, "");
                        }

                        @Override public void onBeginningOfSpeech() {}
                        @Override public void onRmsChanged(float rmsdB) {}
                        @Override public void onBufferReceived(byte[] buffer) {}
                        @Override public void onEndOfSpeech() {}

                        @Override
                        public void onError(int error) {
                            String code = "network";
                            if (error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) code = "not-allowed";
                            else if (error == SpeechRecognizer.ERROR_AUDIO) code = "audio-capture";
                            else if (error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) code = "no-speech";
                            else if (error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY) code = "aborted";
                            emitSrEvent("error", "", false, code);
                            emitSrEvent("end", "", false, "");
                        }

                        @Override
                        public void onResults(Bundle results) {
                            ArrayList<String> list = results == null ? null : results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                            if (list != null && !list.isEmpty()) {
                                emitSrEvent("result", list.get(0), true, "");
                            }
                            emitSrEvent("end", "", false, "");
                        }

                        @Override
                        public void onPartialResults(Bundle partialResults) {
                            ArrayList<String> list = partialResults == null ? null : partialResults.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                            if (list != null && !list.isEmpty()) {
                                emitSrEvent("result", list.get(0), false, "");
                            }
                        }

                        @Override public void onEvent(int eventType, Bundle params) {}
                    });

                    Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                    intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                    intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, (lang == null || lang.isEmpty()) ? "hi-IN" : lang);
                    intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                    intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
                    speechRecognizer.startListening(intent);
                } catch (Exception e) {
                    emitSrEvent("error", "", false, "audio-capture");
                    emitSrEvent("end", "", false, "");
                }
            }
        });
    }

    private void stopNativeListeningInternal() {
        if (speechRecognizer != null) {
            try {
                speechRecognizer.cancel();
                speechRecognizer.destroy();
            } catch (Exception ignored) {}
            speechRecognizer = null;
        }
    }

    private Locale parseLocale(String lang) {
        if (lang == null || lang.isEmpty()) return new Locale("hi", "IN");
        String[] parts = lang.replace('_', '-').split("-");
        if (parts.length >= 2) return new Locale(parts[0], parts[1]);
        return new Locale(parts[0]);
    }

    private void saveExport(final String filename, final String mime, final String content) {
        mainHandler.post(new Runnable() {
            @Override
            public void run() {
                String safeName = (filename == null || filename.trim().isEmpty())
                        ? "sahayak-export.txt"
                        : filename.replaceAll("[^A-Za-z0-9._-]", "_");
                String safeMime = (mime == null || mime.trim().isEmpty()) ? "text/plain" : mime;
                byte[] bytes = (content == null ? "" : content).getBytes(StandardCharsets.UTF_8);

                if (Build.VERSION.SDK_INT >= 29) {
                    try {
                        ContentValues values = new ContentValues();
                        values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                        values.put(MediaStore.Downloads.MIME_TYPE, safeMime);
                        values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                        Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                        if (uri != null) {
                            OutputStream os = getContentResolver().openOutputStream(uri);
                            if (os != null) {
                                os.write(bytes);
                                os.close();
                                Toast.makeText(MainActivity.this, "Downloads mein save ho gaya: " + safeName, Toast.LENGTH_LONG).show();
                                return;
                            }
                        }
                    } catch (Exception ignored) {}
                }

                try {
                    Intent share = new Intent(Intent.ACTION_SEND);
                    share.setType("text/plain");
                    share.putExtra(Intent.EXTRA_SUBJECT, safeName);
                    share.putExtra(Intent.EXTRA_TEXT, content == null ? "" : content);
                    startActivity(Intent.createChooser(share, "Share / Save " + safeName));
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "Export fail hua", Toast.LENGTH_SHORT).show();
                }
            }
        });
    }

    public class AndroidBridge {
        @JavascriptInterface
        public boolean isAvailable() { return true; }

        @JavascriptInterface
        public boolean hasMicPermission() { return hasMicPerm(); }

        @JavascriptInterface
        public void requestMicPermission() {
            mainHandler.post(new Runnable() {
                @Override
                public void run() { requestMicPerm(); }
            });
        }

        @JavascriptInterface
        public String speak(final String text, final String lang, final float rate, final float pitch) {
            final String id = "u_" + UUID.randomUUID().toString();
            mainHandler.post(new Runnable() {
                @Override
                public void run() {
                    if (!ttsReady || tts == null || text == null || text.trim().isEmpty()) {
                        emitTtsEvent("error", id);
                        return;
                    }
                    try {
                        tts.setLanguage(parseLocale(lang));
                        tts.setSpeechRate(Math.max(0.5f, Math.min(2.0f, rate)));
                        tts.setPitch(Math.max(0.5f, Math.min(2.0f, pitch)));
                        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
                    } catch (Exception e) {
                        emitTtsEvent("error", id);
                    }
                }
            });
            return id;
        }

        @JavascriptInterface
        public void stopSpeaking() {
            mainHandler.post(new Runnable() {
                @Override
                public void run() {
                    if (tts != null) {
                        try { tts.stop(); } catch (Exception ignored) {}
                    }
                }
            });
        }

        @JavascriptInterface
        public void startListening(String lang) {
            startNativeListening(lang);
        }

        @JavascriptInterface
        public void stopListening() {
            mainHandler.post(new Runnable() {
                @Override
                public void run() {
                    stopNativeListeningInternal();
                    emitSrEvent("end", "", false, "");
                }
            });
        }

        @JavascriptInterface
        public void saveExportFile(String filename, String mime, String content) {
            saveExport(filename, mime, content);
        }

        @JavascriptInterface
        public String getAvailableLangsJson() {
            JSONArray arr = new JSONArray();
            arr.put("hi-IN");
            arr.put("en-IN");
            arr.put("en-US");
            return arr.toString();
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_MIC) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (pendingWebPermission != null) {
                if (granted) {
                    pendingWebPermission.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                } else {
                    pendingWebPermission.deny();
                }
                pendingWebPermission = null;
            }
            if (pendingListenPending) {
                pendingListenPending = false;
                if (granted) startNativeListening(pendingListenLang);
                else {
                    emitSrEvent("error", "", false, "not-allowed");
                    emitSrEvent("end", "", false, "");
                }
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILES && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int count = data.getClipData().getItemCount();
                    results = new Uri[count];
                    for (int i = 0; i < count; i++) {
                        results[i] = data.getClipData().getItemAt(i).getUri();
                    }
                } else if (data.getData() != null) {
                    results = new Uri[]{data.getData()};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        stopNativeListeningInternal();
        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Exception ignored) {}
            tts = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
