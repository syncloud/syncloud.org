<template>
  <div>
    <section
      class="sc-hero sc-hero-compact"
    >
      <div class="sc-container">
        <h1 data-testid="mood-privacy-heading">
          {{ $t('privacy.mood_heading') }}
        </h1>
      </div>
    </section>

    <section
      class="sc-section sc-section-compact"
    >
      <div
        class="sc-container sc-prose"
        style="max-width:820px"
      >
        <p data-testid="mood-privacy-effective">
          Effective date: 23 December 2026
        </p>
        <p>Syncloud Mood (org.syncloud.mood) is a free Android app, with no ads, that recommends music for Spotify. It is published by SYNCLOUD LTD, 42 Quaggy Walk, London SE3 9EJ, United Kingdom.</p>
        <p>
          This policy covers the app. The syncloud.org website and the syncloud.it account service have a policy of their own:
          <router-link
            to="/privacy"
            data-testid="mood-privacy-site-link"
          >
            Syncloud privacy policy
          </router-link>
        </p>

        <h2 class="sc-h2">
          Summary
        </h2>
        <p>Syncloud Mood runs on your phone. There is no Syncloud server behind it and no account with us, and the app sends nothing to Syncloud. It contains no advertising, analytics or crash reporting.</p>
        <p>It talks only to Spotify and to three public music services, Deezer, MusicBrainz and ListenBrainz, and everything it learns about your taste stays on the phone.</p>

        <h2 class="sc-h2">
          Spotify
        </h2>
        <p>The app uses your Spotify account through a Spotify developer app that you create yourself and whose client ID you enter during setup. You log in on Spotify's own page in your browser, with OAuth PKCE, so the app never sees your Spotify password and needs no client secret. The access and refresh tokens Spotify gives the app are stored on the phone and sent only to Spotify.</p>
        <p>With the permissions you grant when you log in, the app:</p>
        <ul>
          <li>reads your liked songs, your top tracks and artists, and the songs you played recently;</li>
          <li>searches Spotify by title, artist or ISRC to find the Spotify version of a song;</li>
          <li>reads the names of your playlists to find its own, and creates and rewrites two private playlists, "Syncloud Mood" and "Syncloud Mood Now";</li>
          <li>lists your Spotify devices and starts, pauses and skips playback, through the Spotify Web API and the Spotify App Remote SDK, which talks to the Spotify app on the phone;</li>
          <li>adds a song to your liked songs, or removes it, when you tap the heart.</li>
        </ul>
        <p>While it is connected to the Spotify app, Syncloud Mood sees what Spotify is playing, so it can show the song and learn from what you play, skip or finish. The cover of that song comes from the Spotify app; Syncloud Mood does not download cover images itself. A dislike is never sent to Spotify: the app records it and skips to the next song.</p>

        <h2 class="sc-h2">
          Deezer, MusicBrainz and ListenBrainz
        </h2>
        <p>To find new songs and learn about them, the app asks:</p>
        <ul>
          <li>Deezer (api.deezer.com) for 30-second previews, popularity, release years, and related artists and their top songs;</li>
          <li>MusicBrainz (musicbrainz.org) for release years and MusicBrainz IDs;</li>
          <li>ListenBrainz (labs.api.listenbrainz.org) for similar songs and artists, and for the Spotify version of a song.</li>
        </ul>
        <p>These requests carry song details only: titles, artist names, ISRCs (the standard codes for recordings), and Deezer or MusicBrainz IDs. They carry no Spotify login, no account or device identifier and no cookies, and you need no account with any of these services. Like any server, they see your phone's IP address and a user agent that names the app or the library it connects with, not you.</p>

        <h2 class="sc-h2">
          Audio Analysis on the Phone
        </h2>
        <p>The app downloads each song's 30-second preview from Deezer's preview servers and analyses it on the phone with the Essentia models made by the Music Technology Group of Universitat Pompeu Fabra, Barcelona, which ship inside the app. The audio is held in memory while it is analysed and is never saved or uploaded.</p>
        <p>What the app keeps is the result: a set of numbers describing the sound, and scores for qualities such as relaxed, happy, danceable, acoustic or instrumental.</p>

        <h2 class="sc-h2">
          What the App Keeps on the Phone
        </h2>
        <p>In its private storage, which other apps cannot read, the app keeps:</p>
        <ul>
          <li>the Spotify client ID, the Spotify login tokens and your settings;</li>
          <li>a copy of your liked songs, up to 5,000, with titles, artists, ISRCs and when you liked them;</li>
          <li>what it saw you do: the songs you played, skipped or finished, and the songs you liked, unliked or disliked, with the time;</li>
          <li>the analysis of each song and the details found on Deezer, MusicBrainz and ListenBrainz;</li>
          <li>the songs it recommended to you.</li>
        </ul>
        <p>Your top tracks, top artists and recent plays are used while recommendations are built and are not stored. Android backup is switched off for the app, so none of this is copied to Google Drive or moved to a new phone.</p>
        <p>The app writes diagnostic messages, which can include song titles and error details, to Android's system log on the phone. It has no feature that exports or sends them. During setup it copies values to the clipboard when you tap Copy, and reads the clipboard only when you tap Paste for the client ID.</p>

        <h2 class="sc-h2">
          How Long It Is Kept
        </h2>
        <p>The app rebuilds its recommendations about once a day, and each time it deletes:</p>
        <ul>
          <li>songs you played, skipped or finished more than a year ago;</li>
          <li>recommendations, song analysis and song details more than a year old, unless the song is still in your liked songs, among the songs waiting to be recommended, or in your history;</li>
          <li>songs that have waited more than 30 days to be recommended.</li>
        </ul>
        <p>The copy of your liked songs is replaced with the current one on each rebuild. Likes, unlikes and dislikes are kept until you delete the app's data, because they are what the app learns your taste from.</p>

        <h2 class="sc-h2">
          Deleting Your Data
        </h2>
        <p>Uninstalling the app, or clearing its storage in Android settings (Apps, Syncloud Mood, Storage, Clear storage), deletes everything it keeps. Changing the client ID in the app's settings deletes the stored Spotify login.</p>
        <p>The playlists, likes and listening history in your Spotify account are kept by Spotify, and you change them in Spotify. To withdraw the app's access to your account, remove it at <a href="https://www.spotify.com/account/apps/">spotify.com/account/apps</a>, or delete your developer app on <a href="https://developer.spotify.com/dashboard">developer.spotify.com</a>.</p>

        <h2 class="sc-h2">
          Google Play
        </h2>
        <p>The app is distributed through Google Play, which handles downloads and updates under Google's privacy policy. The app has no crash reporting of its own, but if you have allowed your phone to share usage and diagnostics data with Google, Google Play shows us crash and freeze reports for the app, with the phone model and Android version and nothing that identifies you.</p>

        <h2 class="sc-h2">
          Security
        </h2>
        <p>Every connection the app makes uses HTTPS. Unencrypted connections are switched off in the app.</p>

        <h2 class="sc-h2">
          Children's Privacy
        </h2>
        <p>Syncloud Mood is not directed at children.</p>

        <h2 class="sc-h2">
          Your Rights
        </h2>
        <p>Under UK data protection law (the UK GDPR) you can ask to see, correct or delete personal data about you. Syncloud holds none from this app, so there is nothing for us to show or delete: the data on your phone is yours to delete as described above. For data held by the services the app uses, ask them:</p>
        <ul>
          <li>Spotify: <a href="https://www.spotify.com/legal/privacy-policy/">privacy policy</a></li>
          <li>Deezer: <a href="https://www.deezer.com/legal/personal-datas">privacy policy</a></li>
          <li>MusicBrainz and ListenBrainz, run by the MetaBrainz Foundation: <a href="https://metabrainz.org/privacy">privacy policy</a></li>
          <li>Google Play: <a href="https://policies.google.com/privacy">privacy policy</a></li>
        </ul>
        <p>If you are unhappy with how your data is handled, you can complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner's Office</a>.</p>

        <h2 class="sc-h2">
          Changes to This Privacy Policy
        </h2>
        <p>When the app changes how it handles data, this page changes with it and gets a new effective date.</p>

        <h2 class="sc-h2">
          Contact Us
        </h2>
        <p>SYNCLOUD LTD, 42 Quaggy Walk, London SE3 9EJ, United Kingdom.</p>
        <p>Write to <a href="mailto:support@syncloud.it">support@syncloud.it</a>.</p>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'MoodPrivacyView'
}
</script>
