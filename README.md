[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/biuosa09-create/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/biuosa09-create/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# World news, 29 November 2026 — in one image

An entry for make.fun's [news-image-20261129](https://make.fun/bounty/news-image-20261129) bounty ($100 in USDC). A four-panel editorial front page summing up Sunday 29 November 2026: the masthead names the day, and each panel shows one of that day's stories, verified against a second source before use.

Try make.fun yourself: https://make.fun/r/shw861zs

## The four stories

1. **Spain votes (Madrid)** — Spain held a general election on Sunday 29 November, polls open 09:00–20:00 CET. The conservative People's Party led the polls but looked short of a majority and likely to need support from the far-right Vox; Prime Minister Pedro Sánchez was seeking another term after eight years in office. Sources: Reuters, Wikipedia.
2. **Tanker ablaze in the Strait of Hormuz (Gulf of Oman)** — An oil tanker was left on fire and dead in the water east of the Strait of Hormuz after hitting a naval mine on Saturday evening (19:30 GMT); the incident was first reported early Sunday by Iran's navy. Iran's army also said it shot down a drone over the strait. Sources: Xinhua, ANI / Mehr News, Tasnim.
3. **Israel unity talks (Tel Aviv)** — Prime Minister Benjamin Netanyahu met Gadi Eisenkot on Sunday morning at the defence ministry in Tel Aviv, a day after offering to let the former IDF chief serve first as prime minister in a rotation unity government. Sources: Reuters, JFeed, BelleNews.
4. **Chess: Game 5 today (Geneva)** — Game 5 of the World Chess Championship is played on Sunday 29 November at 15:00 CET (14:00 UTC), with challenger Javokhir Sindarov as White against defending champion Gukesh Dommaraju. The match is level 2–2 after four straight draws. Sources: Chess.com, FIDE.

## How it was made

The image is a 1024×1024 front page generated in the build session from the four verified stories above. `main.ts` copies `entry.png` to the grader's output directory, byte for byte, with no network. It creates the output directory if needed and removes only the destination file before writing — never the output directory itself, which is a mount point on the grader.

## Verification

- Determinism: two runs of `main.ts` must produce byte-identical output.
- Mount-point double-run: run twice under `unshare -rm` with a tmpfs mounted at the output directory (first copy read-only) — both runs must exit 0 with identical output.
