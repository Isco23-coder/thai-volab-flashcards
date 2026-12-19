package com.thaivocab.flashcards;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Downloads a new APK from this project's GitHub repo and hands it to the Android installer. */
@CapacitorPlugin(name = "AppUpdate")
public class AppUpdatePlugin extends Plugin {
    // Only APKs from this project's repository are accepted.
    private static final String ALLOWED_PREFIX = "https://raw.githubusercontent.com/isco23-coder/thai-volab-flashcards/";

    private boolean canInstall() {
        return Build.VERSION.SDK_INT < Build.VERSION_CODES.O
                || getContext().getPackageManager().canRequestPackageInstalls();
    }

    @PluginMethod
    public void getInfo(PluginCall call) {
        try {
            Context c = getContext();
            PackageInfo pi = c.getPackageManager().getPackageInfo(c.getPackageName(), 0);
            JSObject o = new JSObject();
            o.put("versionCode", Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode);
            o.put("versionName", pi.versionName);
            o.put("canInstall", canInstall());
            call.resolve(o);
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    @PluginMethod
    public void openInstallSettings(PluginCall call) {
        try {
            Intent i = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + getContext().getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    @PluginMethod
    public void downloadAndInstall(final PluginCall call) {
        final String url = call.getString("url", "");
        if (url == null || !url.startsWith(ALLOWED_PREFIX)) {
            call.reject("Update address is not allowed");
            return;
        }
        if (!canInstall()) {
            call.reject("install_not_allowed");
            return;
        }
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    Context c = getContext();
                    File dir = new File(c.getCacheDir(), "updates");
                    if (!dir.exists()) dir.mkdirs();
                    File part = new File(dir, "update.part");
                    File apk = new File(dir, "update.apk");
                    HttpURLConnection con = (HttpURLConnection) new URL(url).openConnection();
                    con.setConnectTimeout(15000);
                    con.setReadTimeout(30000);
                    con.setInstanceFollowRedirects(true);
                    if (con.getResponseCode() != 200) throw new Exception("Server answered " + con.getResponseCode());
                    long total = con.getContentLengthLong();
                    InputStream in = con.getInputStream();
                    OutputStream out = new FileOutputStream(part);
                    byte[] buf = new byte[16384];
                    long done = 0;
                    int n, last = -1;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                        done += n;
                        if (total > 0) {
                            int pct = (int) (done * 100 / total);
                            if (pct != last) {
                                last = pct;
                                JSObject p = new JSObject();
                                p.put("percent", pct);
                                notifyListeners("progress", p);
                            }
                        }
                    }
                    out.close();
                    in.close();
                    if (apk.exists()) apk.delete();
                    if (!part.renameTo(apk)) throw new Exception("Could not save the update");

                    // Sanity checks before handing over to the installer.
                    PackageManager pm = c.getPackageManager();
                    PackageInfo info = pm.getPackageArchiveInfo(apk.getAbsolutePath(), 0);
                    if (info == null || !c.getPackageName().equals(info.packageName)) {
                        apk.delete();
                        throw new Exception("Downloaded file is not a valid update");
                    }

                    Uri uri = FileProvider.getUriForFile(c, c.getPackageName() + ".fileprovider", apk);
                    Intent i = new Intent(Intent.ACTION_VIEW);
                    i.setDataAndType(uri, "application/vnd.android.package-archive");
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                    c.startActivity(i);
                    call.resolve();
                } catch (Exception e) {
                    call.reject(e.getMessage() == null ? "Download failed" : e.getMessage());
                }
            }
        }).start();
    }
}
