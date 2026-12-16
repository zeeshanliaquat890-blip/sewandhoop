# -*- coding: utf-8 -*-
"""
Ask Google Search Console whether each live URL is indexed (URL Inspection API), and write the answer to
work/_gsc/index-status.md so a Claude session can read it without Search Console access.

Needs the repository secret GSC_SERVICE_ACCOUNT_JSON (a service account added to the property as a
Restricted user) and GSC_PROPERTY (e.g. "sc-domain:sewandhoop.com" or "https://sewandhoop.com/").

    python scripts/gsc_index_status.py                 # every live article + hubs + home
    python scripts/gsc_index_status.py /some-slug/ ... # only these paths

Read-only: it never submits, removes or changes anything in Search Console.
"""
from __future__ import annotations

import datetime as dt
import io
import json
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _common import CONTENT, ROOT  # noqa: E402

SITE = "https://sewandhoop.com"


def session():
    raw = os.environ.get("GSC_SERVICE_ACCOUNT_JSON")
    if not raw:
        sys.exit("GSC_SERVICE_ACCOUNT_JSON is not set")
    from google.oauth2 import service_account
    from google.auth.transport.requests import AuthorizedSession
    creds = service_account.Credentials.from_service_account_info(
        json.loads(raw), scopes=["https://www.googleapis.com/auth/webmasters.readonly"])
    return AuthorizedSession(creds)


def main():
    prop = os.environ.get("GSC_PROPERTY") or "sc-domain:sewandhoop.com"
    paths = sys.argv[1:] or ["/"] + [f"/{f[:-4]}/" for f in sorted(os.listdir(CONTENT)) if f.endswith(".mdx")]
    s = session()
    rows = []
    for p in paths:
        url = SITE + p
        r = s.post("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
                   json={"inspectionUrl": url, "siteUrl": prop, "languageCode": "en-US"}, timeout=60)
        if r.status_code != 200:
            rows.append((p, "ERROR", f"HTTP {r.status_code}: {r.text[:160]}", "", ""))
        else:
            res = r.json().get("inspectionResult", {}).get("indexStatusResult", {})
            rows.append((p, res.get("verdict", "?"), res.get("coverageState", ""), res.get("lastCrawlTime", "")[:10],
                         res.get("googleCanonical", "")))
        time.sleep(1)
    out = os.path.join(ROOT, "work", "_gsc")
    os.makedirs(out, exist_ok=True)
    lines = [f"# Search Console index status — {dt.datetime.utcnow():%Y-%m-%d %H:%M} UTC", "",
             f"Property: `{prop}` · {len(rows)} URLs · PASS = indexed (\"URL is on Google\")", "",
             "| Path | Verdict | Coverage | Last crawl | Google canonical |", "|---|---|---|---|---|"]
    lines += [f"| {p} | {v} | {c} | {t} | {g} |" for p, v, c, t, g in rows]
    io.open(os.path.join(out, "index-status.md"), "w", encoding="utf-8", newline="\n").write("\n".join(lines) + "\n")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
