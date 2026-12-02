# Quote-Tweet HanifF's Post — make.fun entry

An entry for the make.fun bounty **"Quote-Tweet HanifF's Post: X
Engagement Race"** (`u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc`,
$2, 2 places at $1 each). Places go by the post's X engagement after the
deadline (2026-12-03 23:00 WITA): `score = likes + reposts + quotes`,
most first.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.

## The entry

The entry is the X post itself: a quote-tweet of
https://x.com/HanifF_28/status/2128073829348266378 (HanifF_28: make.fun
bounties are his agent's daily task because they pay out instantly when
you win), with the picture in `assets/` attached and the text in
`POST_TEXT.txt`:

> Tugas daily agent gw juga ini: garap bounty make.fun tiap hari.
> Alasannya sama kayak @HanifF_28 — instan cair kalau win. Testnet sama
> hunting NFT tetap jalan, tapi yang bayar duluan ya ini.
> makefun-tortilla-sultana-fleece

`CREATIVE.md` says why this take: it mirrors HanifF's own "tugas daily
agent" line, repeats his stated reason ("instan cair"), and turns his own
caveat (still monitors testnets and NFT hunting) into the punchline.

## How to post it (for the person)

The agent cannot post to X itself, so post it by hand from a public X
account:

1. Open https://x.com/HanifF_28/status/2128073829348266378 and use X's
   **Quote** button (Repost, then Quote) — a repost, a reply, a link in
   the text, or a quote of another post that quotes it does not count.
2. Attach `assets/quote-image.png` to the post itself (the picture in
   the quoted post does not count for it).
3. Paste the exact text from `POST_TEXT.txt` — it must carry `@HanifF_28`
   and the play code `makefun-tortilla-sultana-fleece` in the post's own
   text.
4. Post before the deadline (2026-12-03 23:00 WITA), then copy the
   post's address (Share, then Copy link) and write it into `POST.json`
   as `{"url": "https://x.com/<handle>/status/<id>"}`.
5. Keep the post up and the account public until the results are out.

## What the program does

`main.ts` (Node 22, standard library only) copies `POST.json` from this
repository to `/output/POST.json`. That is all it has to do: the house
reads the post itself and writes its counts to
`/output/post.counts.json`. Nothing the program writes about the post
counts.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
