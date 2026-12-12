#!/usr/bin/env python3
"""Unggah Lincah Travel Admin (static PWA) ke cPanel DomaiNesia.

Berbeda dari deploy.py (khusus Astro dist/), skrip ini:
  1. Backup folder target di server menjadi <target>-backup-<stamp>.zip
  2. Upload zip isi project (tanpa exclude) ke folder target
  3. Extract di server (menimpa file lama)
  4. Hapus zip sementara lokal & server
  5. Verifikasi file kunci ada di server

Pemakaian:
  python3 deploy_admin.py --dry-run
  python3 deploy_admin.py
  python3 deploy_admin.py --target /home/apitowpc/plg.web.id/lincah
"""
import argparse
import datetime
import json
import os
import ssl
import sys
import tempfile
import time
import urllib.parse
import urllib.request
import http.cookiejar
import zipfile

CRED_FILE = "/home/abah/.config/opencode/credentials/domainesia-cpanel.json"
DEFAULT_TARGET = "/home/apitowpc/plg.web.id/lincah"
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))

# Tidak ikut diunggah: arsip palsu/backup, file milik server, dokumen kerja
EXCLUDE_FILES = {
    "pack.zip",
    "backup_passengers_20260923_095558.json",
    "backup_passengers_20260923_095558.sql",
    "pemetaan_rute_penumpang.md",
    "MIGRASI-SUPABASE.md",
}
EXCLUDE_DIRS = {".git", "node_modules", "__pycache__"}

VERIFY_FILES = [
    "index.html",
    "sw.js",
    "js/pages/aset.js",
    "js/pages/investasi.js",
    "js/router.js",
]


def log(msg, sym="•"):
    print(f"  {sym} {msg}")


def load_cred():
    with open(CRED_FILE) as f:
        return json.load(f)


class Cpanel:
    def __init__(self, cred):
        self.cred = cred
        self.base = f"https://{cred['host']}:{cred['port']}"
        self.jar = http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(
            urllib.request.HTTPSHandler(context=ssl.create_default_context()),
            urllib.request.HTTPCookieProcessor(self.jar),
        )
        self.token = None

    def login(self):
        body = urllib.parse.urlencode({
            "user": self.cred["user"],
            "pass": self.cred["pass"],
            "goto_uri": "/",
        }).encode()
        req = urllib.request.Request(
            f"{self.base}/login/?login_only=1", data=body,
            headers={"Content-Type": "application/x-www-form-urlencoded"})
        with self.opener.open(req, timeout=30) as r:
            data = json.loads(r.read().decode())
        if data.get("status") != 1:
            raise RuntimeError(f"Login ditolak: {data}")
        self.token = data["security_token"]

    def uapi(self, module, func, params=None, timeout=300):
        url = f"{self.base}{self.token}/execute/{module}/{func}"
        if params:
            url += "?" + urllib.parse.urlencode(params)
        try:
            with self.opener.open(urllib.request.Request(url), timeout=timeout) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            return {"status": 0, "http": e.code,
                    "body": e.read().decode(errors="ignore")[:300]}
        except Exception as e:
            return {"status": 0, "err": str(e)}

    def api2(self, module, func, params=None, timeout=300):
        p = dict(params or {})
        p.update({
            "cpanel_jsonapi_user": self.cred["user"],
            "cpanel_jsonapi_apiversion": "2",
            "cpanel_jsonapi_module": module,
            "cpanel_jsonapi_func": func,
        })
        url = f"{self.base}{self.token}/json-api/cpanel?" + urllib.parse.urlencode(p)
        try:
            with self.opener.open(urllib.request.Request(url), timeout=timeout) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            return {"cpanelresult": {"error": f"HTTP {e.code}", "data": []}}
        except Exception as e:
            return {"cpanelresult": {"error": str(e), "data": []}}

    def ls(self, path):
        res = self.uapi("Fileman", "list_files", {"dir": path})
        if res.get("status") != 1:
            return None
        return res.get("data", [])

    def compress(self, source_dir, dest_file):
        """Zip sebuah direktori/folder menjadi arsip di dalam home cPanel."""
        res = self.api2("Fileman", "fileop", {
            "op": "compress",
            "sourcefiles": source_dir,
            "destfiles": dest_file,
            "type": "zip",
            "compression": "zip",
        })
        return res

    def upload(self, local_zip, remote_dir, remote_name):
        boundary = "----LincahBoundary7MA4YWxkTrZu0gW"
        with open(local_zip, "rb") as f:
            payload = f.read()
        parts = []
        parts.append(f"--{boundary}\r\n".encode())
        parts.append(
            f'Content-Disposition: form-data; name="dir"\r\n\r\n{remote_dir}\r\n'.encode())
        parts.append(f"--{boundary}\r\n".encode())
        parts.append(
            f'Content-Disposition: form-data; name="overwrite"\r\n\r\n1\r\n'.encode())
        parts.append(f"--{boundary}\r\n".encode())
        parts.append(
            (f'Content-Disposition: form-data; name="file-1"; filename="{remote_name}"\r\n'
             f"Content-Type: application/zip\r\n\r\n").encode())
        parts.append(payload)
        parts.append(f"\r\n--{boundary}--\r\n".encode())
        body = b"".join(parts)
        url = f"{self.base}{self.token}/execute/Fileman/upload_files"
        req = urllib.request.Request(
            url, data=body,
            headers={"Content-Type": f"multipart/form-data; boundary={boundary}"})
        try:
            with self.opener.open(req, timeout=600) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            return {"status": 0, "http": e.code,
                    "body": e.read().decode(errors="ignore")[:300]}
        except Exception as e:
            return {"status": 0, "err": str(e)}

    def extract(self, zip_path, dest_dir):
        return self.api2("Fileman", "fileop", {
            "op": "extract",
            "sourcefiles": zip_path,
            "destfiles": dest_dir,
            "doubledecode": "1",
        })

    def remove(self, path):
        return self.api2("Fileman", "fileop", {
            "op": "unlink",
            "sourcefiles": path,
        })


def build_zip(dest):
    count = 0
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as z:
        for root, dirs, files in os.walk(PROJECT_ROOT):
            dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
            for name in files:
                if name in EXCLUDE_FILES:
                    continue
                full = os.path.join(root, name)
                rel = os.path.relpath(full, PROJECT_ROOT)
                if rel.startswith("deploy_admin.py") or rel.endswith(".pyc"):
                    continue
                z.write(full, rel)
                count += 1
    return count


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--target", default=DEFAULT_TARGET)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--skip-backup", action="store_true")
    args = ap.parse_args()

    target = args.target.rstrip("/")
    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    parent = os.path.dirname(target)
    folder = os.path.basename(target)

    print("DEPLOY Lincah Travel Admin")
    log(f"sumber : {PROJECT_ROOT}")
    log(f"tujuan : {target}")

    cred = load_cred()
    cp = Cpanel(cred)
    log("login cPanel", "…")
    cp.login()
    log("login berhasil", "✓")

    entries = cp.ls(parent)
    if entries is None:
        sys.exit(f"Tidak bisa membaca {parent}")
    names = {e.get("file") for e in entries}
    if folder not in names:
        sys.exit(f"Folder '{folder}' tidak ada di {parent}")

    if args.dry_run:
        print("\nDRY RUN: tidak ada perubahan.")
        log(f"Total file project: {sum(len(f) for _, _, f in os.walk(PROJECT_ROOT))}")
        print("  akan diunggah ke:", target)
        return

    # 1. Backup folder lama
    backup_name = f"{target}-backup-{stamp}"
    if args.skip_backup:
        log("backup dilewati (--skip-backup)")
    else:
        log(f"backup folder lama -> {backup_name}.zip", "…")
        r = cp.compress(target, backup_name)
        ok = (r.get("cpanelresult", {}).get("data") or r.get("cpanelresult", {}).get("event", {}).get("result"))
        if not ok:
            print(json.dumps(r)[:400])
            sys.exit("Backup gagal, proses dihentikan demi keamanan.")
        log("backup selesai", "✓")

    # 2. Zip project
    remote_zip = "/home/apitowpc/_lincah-deploy-%s.zip" % stamp
    tmpdir = tempfile.mkdtemp(prefix="lincah-")
    local_zip = os.path.join(tmpdir, "lincah.zip")
    n = build_zip(local_zip)
    size = os.path.getsize(local_zip)
    log(f"zip lokal: {n} file, {size/1024:.1f} KB", "✓")

    # 3. Upload
    log("unggah ke server", "…")
    r = cp.upload(local_zip, cred["home"], os.path.basename(remote_zip))
    if r.get("status") != 1:
        print(json.dumps(r)[:400])
        sys.exit("Upload gagal.")
    log("upload selesai", "✓")

    # 4. Extract
    log("ekstrak ke folder target", "…")
    r = cp.extract(remote_zip, target)
    print(json.dumps(r)[:300])
    time.sleep(2)

    # 5. Bersihkan zip
    cp.remove(remote_zip)
    try:
        os.remove(local_zip)
        os.rmdir(tmpdir)
    except OSError:
        pass

    # 6. Verifikasi
    print("\nVERIFIKASI")
    now = {(e.get("file"), e.get("size")) for e in (cp.ls(target) or [])}
    ok = True
    for f in VERIFY_FILES:
        if "/" in f:
            path = os.path.join(target, f)
            items = cp.ls(os.path.dirname(path)) or []
            if os.path.basename(path) in {i.get("file") for i in items}:
                log(f"{f} ada", "✓")
            else:
                log(f"{f} TIDAK ADA", "✗")
                ok = False
        else:
            match = [x for x in now if x[0] == f]
            if match:
                log(f"{f} ada ({match[0][1]} byte)", "✓")
            else:
                log(f"{f} TIDAK ADA", "✗")
                ok = False

    print()
    log(f"backup lama: {backup_name}.zip", "•")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
