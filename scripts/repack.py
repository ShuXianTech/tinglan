#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""在 CI 里把 v1.13.18 的官方发行包重做成 v1.13.19。

全过程只走 GitHub 自己的网络：下载 v1.13.18 附件 -> 用仓库 src/* 覆盖 resources/app
-> 更新包内 README.txt -> 按原包条目顺序重打（固定时间戳）-> 把实际大小与 SHA 写回文档。
"""
import hashlib
import os
import re
import shutil
import zipfile

NEW = "1.13.19"
OLD_DIR = "听澜-Portable-Win7"
OLD_ZIP = "old.zip"
OUT_ZIP = "tinglan-v1.13.19-clean.zip"
DT = (2026, 12, 21, 12, 0, 0)
WORK = "work"

CHANGE_LINE = (
    "  1.13.19：备份导出的 JSON 里那个版本号也不再写死了，跟界面一起从更新日志取；\n"
    "    另外加了版本号一致性自检，每次提交自动核对八处，对不上就让构建失败。\n"
)


def unzip_all():
    if os.path.isdir(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK)
    with zipfile.ZipFile(OLD_ZIP) as z:
        z.extractall(WORK)


def patch_app_layer():
    app_dir = os.path.join(WORK, OLD_DIR, "resources", "app")
    if not os.path.isdir(app_dir):
        raise SystemExit("找不到 resources/app 目录")
    n = 0
    for name in sorted(os.listdir("src")):
        src = os.path.join("src", name)
        if not os.path.isfile(src):
            continue
        shutil.copyfile(src, os.path.join(app_dir, name))
        n += 1
    print("覆盖应用层文件: %d 个" % n)


def patch_readme_txt():
    p = os.path.join(WORK, OLD_DIR, "README.txt")
    with open(p, encoding="utf-8-sig") as f:
        s = f.read()
    s = re.sub(r"Win7 便携版 v1\.13\.\d+（Windows 版）",
               "Win7 便携版 v" + NEW + "（Windows 版）", s, count=1)
    if "1.13.19：" not in s and "近期变更：\n" in s:
        s = s.replace("近期变更：\n", "近期变更：\n" + CHANGE_LINE, 1)
    with open(p, "w", encoding="utf-8-sig", newline="") as f:
        f.write(s)
    print("更新包内 README.txt")


def repack():
    with zipfile.ZipFile(OLD_ZIP) as zin:
        entries = zin.infolist()
        with zipfile.ZipFile(OUT_ZIP, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zout:
            for info in entries:
                name = info.filename
                zi = zipfile.ZipInfo(name, date_time=DT)
                zi.external_attr = info.external_attr
                if name.endswith("/"):
                    zi.compress_type = zipfile.ZIP_STORED
                    zout.writestr(zi, b"")
                    continue
                zi.compress_type = zipfile.ZIP_DEFLATED
                full = os.path.join(WORK, name)
                with open(full, "rb") as src, zout.open(zi, "w") as dst:
                    while True:
                        b = src.read(1 << 20)
                        if not b:
                            break
                        dst.write(b)
    print("重新打包完成: %d 个条目" % len(entries))


def digest():
    size = os.path.getsize(OUT_ZIP)
    h = hashlib.sha256()
    with open(OUT_ZIP, "rb") as f:
        while True:
            b = f.read(1 << 20)
            if not b:
                break
            h.update(b)
    return size, h.hexdigest()


def update_docs(size, sha):
    size_txt = "{:,}".format(size)
    mb = "%.1f MB" % (size / 1048576.0)
    for rel, big in (("README.md", True), ("RELEASE_NOTES_v1.13.19.md", False)):
        if not os.path.exists(rel):
            continue
        with open(rel, encoding="utf-8") as f:
            s = f.read()
        if big:
            s = re.sub(r"\d+\.\d MB（[\d,]+ 字节）", mb + "（" + size_txt + " 字节）", s)
        else:
            s = re.sub(r"大小：[\d,]+ 字节", "大小：" + size_txt + " 字节", s)
        s = re.sub(r"[0-9a-f]{64}", sha, s)
        with open(rel, "w", encoding="utf-8", newline="") as f:
            f.write(s)
        print("更新 %s 的大小与 SHA" % rel)


def main():
    unzip_all()
    patch_app_layer()
    patch_readme_txt()
    repack()
    size, sha = digest()
    update_docs(size, sha)
    print("SIZE=%d" % size)
    print("SHA256=%s" % sha)
    with zipfile.ZipFile(OUT_ZIP) as z:
        bad = z.testzip()
        print("zip 自检: %s" % ("OK" if bad is None else "损坏 " + bad))
        app = z.read(OLD_DIR + "/resources/app/app.js").decode("utf-8", "replace")
        print("包内 app.js: appVersion=%s, v1.13.19=%s"
              % ("version: appVersion()," in app, '["v1.13.19"' in app))


if __name__ == "__main__":
    main()
