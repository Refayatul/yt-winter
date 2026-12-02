# Growth experiments

Rules: one variable per experiment · ≥5 videos per arm before reading results · correlation is not causation · never re-upload to reset an experiment.

## title-style — running

Hypothesis: Story-shaped titles ("The Bridge That…") earn more Shorts-feed views per video than question titles at 7 days.
Variable: title pattern · metric: `views_7d` · start: 2026-09-24

| Arm | Meaning | Videos |
|---|---|---|
| TITLE_STYLE_A | object-that / two-beat story title | PGOKZhPYo7c, DLYpmaQ-EVw, aScjSrwqeRk, I86SnrokHMk, uqoAjXMbbls, M4rr4aVc4Uc, NnGoWJOdaW0, 7q3E09HMIGI, rgSsk8q6eyM, WlZ2z90pqx8, 5yPoQCElJuk, fGE8kZOaQZ4, Vuvx5nEqcaY, rAZ4cE4A0DE, PAi4kSZesNE, ATpXizczEI8, OFwONtLpIIM, wvn-RzNCb-M, aGG5f0Q2B9c, sielLySz6r8, BukKRJfO7zI, gC62R2vVYcs, qVsgb-iZJZ8, SjJHvPtSvcg, zq07sKTZmCs, tH-casKT7OY, QLSnrXyCJgw, 8eb8nuVkMrE, r-t7LH21ecs, COYIywbrlq4, PlQYe5W0szE, WDMBEza0Sd4, OCpJYOYxnjQ, A-IgHh6J_ZU, Xet75LEQkWg, n-EezRRsuOA, UOGvy9hscUM, qGH3aDGsY9E, SvU6IS84aXk, mWrXTVkepQo, 93dyfZ6S4Iw, 3LP2gm1cx4k, n-H4LJkvT1Q, WuutOhaDkZI, FjZmNkYO3RU |
| TITLE_STYLE_B | why/how question title | qkzRUqlEy5I, X0jw78mIGdk, ODZ7y6r1o6o, bqTpdauhlHo, tIXvjbAXStw, NobEECFBrwo, 4Mo58FxCr4A, u0iftg8gF5w, hsuWhB8lCvU, I9Lcpi9kPYs, Nk7vmybWY98, ZTtPwqBSxpA, 6AdruLBoGiw, 7g6pgV-E0PE, 24eJvZ2cswc, 8HybydJa-l8, MdDPiLh09K8, FezZD3MMg_A, d_xBJEX6QJ8, Wqu8Cdg5PCc, tSanOctggR4, 9oMvT2-bE9E, yIX2WcN9dEQ, OOFFfcr0rC4, 6zrtuhSsLgA, 6Xsisq9PrHo, G9lIDTt09R0, hzMr-vEogR0, X_EhSVzvv3o, nyUpI3aKSNE, N0k8S0IMwlU, x5VVXKhOhMQ, uuJwJwP-rzw, JAKAYnkbxd8, 5cNecwSkYDo, b7LByhFrMMc, tR0IYVb1pg8, ZMUBp0hfJLk, h3v8MvQS-ZU, in0IM-aEs3A, UQmcPc4keRo, qeDBpK7-14E |

Result (none confidence): No meaningful difference between arms at this sample size.

## thumbnail-text — planned

Hypothesis: For long-form, a 2-4 word thumbnail text raises CTR versus a text-free frame.
Variable: thumbnail text · metric: `ctr` · start: —

| Arm | Meaning | Videos |
|---|---|---|
| THUMBNAIL_TEXT | 2-4 word text | — |
| NO_THUMBNAIL_TEXT | frame only | — |

## cold-open — planned

Hypothesis: Opening on the event keeps more viewers at 30 s than opening on a question.
Variable: cold open · metric: `first30sRetention` · start: —

| Arm | Meaning | Videos |
|---|---|---|
| COLD_OPEN_EVENT | opens on the failure itself | — |
| COLD_OPEN_QUESTION | opens on a question | — |

## length — planned

Hypothesis: 12-minute documentaries earn more watch time per impression without losing average % viewed.
Variable: long-form length · metric: `watchTimeMinutes` · start: —

| Arm | Meaning | Videos |
|---|---|---|
| 8_MIN_VIDEO | ~8 minutes | — |
| 12_MIN_VIDEO | ~12 minutes | — |

## cta-position — planned

Hypothesis: A mid-video contextual CTA converts more subscribers per 1,000 views than an end CTA.
Variable: CTA position · metric: `subsPer1000` · start: —

| Arm | Meaning | Videos |
|---|---|---|
| CTA_MID | contextual CTA after the technical payoff | — |
| CTA_END | CTA near the end | — |
