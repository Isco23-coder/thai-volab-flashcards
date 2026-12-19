# Thai Vocab Flashcards

Android flashcard app for everyday Thai vocabulary, with tones front and centre.

- **1,237 everyday words** in 37 topics (greetings, food, Thai dishes, numbers, getting around, shopping, health, feelings, family, time, ...). No daily limit: study as many as you like.
- **Tone-aware cards**: every syllable is coloured by tone (mid / low / falling / high / rising) with a pitch-contour icon and tone marks in the romanization (à low, â falling, á high, ǎ rising, no mark = mid).
- **Swipe** right for "got it", left for "still learning". Spaced repetition brings words back at growing intervals.
- **Sentences**: pick a pattern with ‹ › or tap its title to see them all, grouped by situation, with search (I want…, Where is…?, Do you have…?, How much…?, I need…, How do I get to…?, I lost…, It hurts…, I feel…, Have you ever…?, Can I pay by…? and 43 more; 54 in total), tap words to fill the gaps and hear the full sentence. A ♂ ครับ / ♀ ค่ะ switch matches your speech. Patterns live in `www/sentences.js`.
- **Listen** mode plays words aloud (Thai, then optionally the English), for shadowing.
- **Topics**: study or browse a topic, search all words, tap to hear.
- Sound uses Android's built-in text-to-speech (native plugin). If a card is silent, tap the message that appears to install the Thai voice, or go to Android Settings > Text-to-speech > install Thai.

## Install
Download `releases/thai-vocab.apk` to your Android phone and open it (allow "install unknown apps" for your browser/files app when asked). It is a debug-signed build.

## Updating
The app updates itself. The version chip at the top of the screen (e.g. `v1.5`) is the update button: tap it to check. The app also checks on every launch and when you return to it, and the chip turns into a green **⬆ Update** button when a new version is out. It reads `releases/version.json` and `releases/thai-vocab.apk` from this repo's branch on GitHub, downloads the APK and hands it to Android's installer. First time only, Android asks you to allow the app to install updates.
To publish a new version: bump `releases/version.json`, run `npm run apk`, copy `android/app/build/outputs/apk/debug/app-debug.apk` to `releases/thai-vocab.apk`, commit and push. All builds are signed with the same key (`android/app/thai-vocab-debug.keystore`, the standard public Android debug key) so each one installs over the last.

## Develop
```
npm install
npm run words        # data/words.txt -> www/words.js, and cross-checks every tone
ANDROID_HOME=~/android-sdk npm run apk   # builds android/app/build/outputs/apk/debug/app-debug.apk
```
Add words in `data/words.txt` as `thai/with/syllable/breaks|rom-a-ni-za-tion|meaning`. The build compares the tone you wrote against the tone the Thai spelling rules predict and lists any disagreement. Prefix a line with `*` for irregular spellings.
`www/` also runs as a plain web app / PWA.
