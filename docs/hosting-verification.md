# InfinityFree hosting verification

## Observed behavior

On December 4, 2026, a fresh Chrome session opened the portfolio over HTTPS. The final URL was `https://adina-portfolio.xo.je/?i=1`, with HTTP 200, TLS 1.3, and a secure state. A separate session starting from HTTP showed a 307 upgrade in Chrome and reached the same final HTTPS URL. The browser observation does not establish whether the 307 came from the browser or host configuration.

The Lighthouse mobile run followed the host challenge to `i=1`, and the desktop run followed it from `i=1` to `i=2`. Both waterfalls included `aes.js`. Lighthouse estimated redirect overhead of about 769 ms on mobile and 215 ms on desktop. These observations are specific to the two runs.

## Hosting limitations

InfinityFree documents a JavaScript-and-cookie browser check on free hosting. An automated client may see a challenge document instead of a page or static resource. The `i` query parameter is part of the provider's browser check, and Lighthouse timings can include its cost. [InfinityFree browser security documentation](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)

The public portfolio does not configure the challenge or its redirects. Local static checks exercise the package without the provider layer. The December 4 Lighthouse reports describe the hosted baseline. The December 5 reports cover the final hosted v1.0 site. A v1.0 read-only browser check reached the hosted portfolio over HTTPS, including Back to Top. Five code and sticker files matched the ZIP, and all eight live images decoded at the expected dimensions. Their bytes differed from the ZIP. Hosted media byte parity remains unverified. The final hosted Lighthouse audit was completed on December 5. See the [v1.0 production regression](../tests/test-results.md#v10-production-regression).

## Final v1.0 Lighthouse findings

Both final reports passed the HTTPS audit. The desktop run requested `/?i=1` and ended on `/?i=2`, with about **360 ms** estimated redirect overhead. The mobile run requested `/` and ended on `/?i=1`, with about **905 ms** estimated redirect overhead. Both network waterfalls included `aes.js`. The waterfalls are consistent with the provider browser check described above. The redirect estimates are Lighthouse audit values.

Mobile LCP improved from **4.428 s** to **3.766 s**. The final LCP breakdown and discovery insights errored, so the exact LCP element and timing breakdown remain unverified. Desktop reached Performance **95** and mobile **88**. [Raw reports and comparison](../tests/test-results.md#v10-lighthouse-evidence)

## Hosted WebP byte investigation

A read-only Chrome check opened both galleries, decoded all eight images and captured the actual HTTPS image responses. Every response was HTTP 200. For each file, the ZIP member matched its public workspace copy and the served image had the same natural dimensions. The comparison used SHA-256 for exact bytes, WebP RIFF chunk inspection, and Pillow-decoded RGBA pixels.

| Image | Dimensions | ZIP bytes | Hosted bytes | Mean absolute RGB difference (0?255) |
| --- | --- | ---: | ---: | ---: |
| portrait-main.webp | 1400 ? 1050 | 361,868 | 336,604 | 1.5962 |
| portrait-about.webp | 720 ? 1280 | 270,590 | 253,134 | 1.6095 |
| reading-home.webp | 1500 ? 741 | 180,464 | 157,208 | 1.5124 |
| reading-catalog.webp | 1500 ? 741 | 69,698 | 60,930 | 0.6168 |
| reading-detail.webp | 1500 ? 741 | 40,538 | 36,896 | 0.3360 |
| university-blocking.webp | 815 ? 408 | 51,480 | 37,780 | 0.9742 |
| university-roles.webp | 687 ? 163 | 17,312 | 13,120 | 0.9476 |
| university-teacher.webp | 685 ? 183 | 15,016 | 11,404 | 0.7517 |

The eight hosted files were 99,890 bytes smaller in total (about 9.9%). All sixteen files contained a single lossy VP8 image chunk. None of the hosted images matched its ZIP counterpart in bytes or decoded RGB pixels. The differences are therefore in the encoded image data, with no evidence that stripping metadata alone explains them. The pattern is consistent with lossy re-encoding or separately exported variants. This comparison does not identify whether the files differed before upload or were transformed in delivery. Confirming provenance would require comparing the uploaded originals or the files stored at the host.

No hosted files, local images or deployment archive were modified.
