# Kevin Mok developer website

Published at https://mightyjuke.github.io/ through GitHub Pages, from `main` at the repository root. No build dependencies. Stairs Rush Reloaded uses a small progressively enhanced realm selector; all content is available without JavaScript.

- Homepage: https://mightyjuke.github.io/
- [Bistro Empire showcase](https://mightyjuke.github.io/bistro-empire/) and [player support](https://mightyjuke.github.io/bistro-empire/#support)
- [Bistro Empire privacy policy](https://mightyjuke.github.io/bistro-empire/privacy.html)
- Compute Tycoon: https://mightyjuke.github.io/data-center-typhoon-public/ (published by its own repository)
- [Pointless Dots showcase](https://mightyjuke.github.io/pointless-dots/), [support](https://mightyjuke.github.io/pointless-dots/#support), [ad reports](https://mightyjuke.github.io/pointless-dots/#report-ad) and [privacy](https://mightyjuke.github.io/pointless-dots/privacy/)
- Squadstorm: https://mightyjuke.github.io/squadstorm/
- Stairs Rush Reloaded: https://mightyjuke.github.io/stairrushreloaded/
- Stairs Rush Reloaded privacy policy: https://mightyjuke.github.io/stairrushreloaded/privacy.html
- Squadstorm privacy policy: https://mightyjuke.github.io/squadstorm/privacy.html
- AdMob seller record: https://mightyjuke.github.io/app-ads.txt

## Bistro Empire

The showcase uses gameplay from **Bistro Empire 1.0.2 (32)**. Godot 4.8 on macOS rendered the game data from the signed iOS archive, verified byte for byte against the IPA. The phone screens show the actual game UI at 780 × 1560. The silent 14-second service video is a 720 × 1440 capture at 30 fps. The district images come from the same build’s in-game street views at the grand opening stage. The app icon, title and Chef Lou portrait come from the matching game artwork. The site serves Nunito locally with its SIL Open Font License.

Use the support fragment for the store support URL. Keep the game’s release status and support answers current, and add the public download link when available. The image and video links work without JavaScript. JavaScript adds in-page viewing and district switching. Preview at `/bistro-empire/` using the local server below.

The privacy policy covers **1.0.2** for iPhone and iPad, including TestFlight builds 32–35, and this site. Build 35 refreshes Google UMP consent at launch. Production rewarded ad requests allow personalization only with Apple tracking permission and subject to regional consent and opt-outs. Build 34 always requests non-personalized live ads. Builds 32 and 33 used test ads. Settings links to the policy starting with build 33. The privacy choices URL points to the policy’s `#contact` section. Check the signed build’s privacy manifests, StoreKit integration, ad and consent settings, and local storage behavior when updating the policy.

## Pointless Dots

The product and support page previews **Pointless Dots 2.0.0** for iPhone and iPad. Once the release is available, verify the App Store link for Apple ID `1435821576` and update the availability text in the hero, support answer and metadata.

The [privacy policy](https://mightyjuke.github.io/pointless-dots/privacy/#ads) distinguishes builds 1–3, which requested non-personalized ads without an Apple tracking prompt, from build 4 onward. Personalized AdMob ads require Apple tracking authorization and any required regional consent. Check the FAQ and policy against the shipping build and Google UMP settings whenever those choices change.

The interactive phone preview works with CSS. The screenshots are resized WebP copies of in-game renders from the game's `store/2.0.0` gallery. The phone uses the Pop, 2018 and personal best frames from the 1206 × 2622 set. The iPad shows Pop at 2064 × 2752 before resizing. The game icon, six dot textures and locally served Lilita One and Nunito fonts come from the game assets. Both fonts include their SIL Open Font Licenses. Preview the page at `/pointless-dots/` using the server below.

## Squadstorm

The game source stays in the private `mightyjuke/red-blue-man` repository. Only selected public artwork, gameplay images, a font, and website content are copied here. No game builds or private configuration are published.

Website imagery comes from `red-blue-man/assets/store/feature_1024x500.png`, `assets/store/icon_192.png`, and `docs/store/google_play_phone/{01_gates,04_boss,06_night}.jpg`. WebP copies are resized mechanically; screenshots retain their store captions. Barlow Condensed is copied from the game's fonts with its SIL Open Font License.

The privacy disclosures come from `red-blue-man/docs/privacy.html`, updated 7 October 2026 for banner ads and platform cloud saves, with Kevin Mok's existing public contact email. Keep them synchronized when game data handling changes.

Use the Squadstorm landing page for the store developer/marketing website and the privacy policy URL for the stores and AdMob Privacy & messaging. Both games use publisher `pub-8508559458904206`, already present in the hostname-root `app-ads.txt`. AdMob verification additionally requires linked public store listings and a successful crawl; publishing a privacy policy does not configure or publish UMP messages.

## Preview

Run `python3 -m http.server 4174` in this repository, then visit http://localhost:4174/squadstorm/.

## Stairs Rush Reloaded

The landing page and policy describe version **1.3.5 (47)**. The live App Store currently offers an earlier release; the download section states that the remaster and Android are in testing. Update that availability text when the release becomes public.

The game remains in `mightyjuke/stairrushreloaded`. Only selected artwork, mechanically cropped pilot sprites, licensed fonts, and screenshots are copied here. No game packages, native plugins, signing material, or game source are published.

The five gameplay images were rendered from unmodified Android build 47 resources at 1080×1920 with the existing input-only listing driver (seed7, isolated saves), then resized to 540×960 WebP. They are desktop Godot renders with phone viewport metrics, not physical-device captures. The original compiled resource archive SHA-256 is `a9254086dd71515a6a99138bbd3a7a141c5329c1dac58dda9b9ddba9150db53d`. All 457 resource members remained byte-identical. The approved campaign artwork, icon, and first idle tile of each pilot match build 47. Each shipped raster carries source provenance in embedded metadata or a matching sidecar. Pixelify Sans and Barlow carry their bundled SIL Open Font Licenses.

The policy distinguishes offline Android build 47 (no internet permission, no ads/billing, cloud backup disabled) from iOS AdMob, consent, StoreKit and Game Center behavior. It covers local saves, support email, third-party privacy controls, and GitHub Pages hosting. It does not promise that historical Android versions collected no data. Keep it synchronized with future app changes.

Preview with `python3 -m http.server 4175`, then open `/stairrushreloaded/` and `/stairrushreloaded/privacy.html`. No build step is required. The root `app-ads.txt` is preserved.

## Towerwick

Support: https://mightyjuke.github.io/towerwick/

Privacy: https://mightyjuke.github.io/towerwick/privacy.html

These pages describe the offline Towerwick 1.0 release candidate, which is being prepared for release. Game source and signed packages remain in `mightyjuke/towerwick_game`; no build or private configuration is published here. The policy is based on the actual release configuration: local progress, no account, no active ads, analytics or in-app purchases. Website hosting and support email processing are described separately. Barlow reuses the existing locally hosted SIL-licensed font from Stairs Rush Reloaded.

The pages work without JavaScript. Preview `/towerwick/` and `/towerwick/privacy.html` with the same static server as the other games. Update the policy when game services change.
