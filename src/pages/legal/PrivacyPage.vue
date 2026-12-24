<script setup lang="ts">
import LegalArticle from '@/components/legal/LegalArticle.vue'

const REPO = 'https://github.com/tionTools/movalu'
</script>

<template>
  <LegalArticle title="Privacy Policy" updated="2026-12-24">
    <p>
      Movalution is an open-source, community-driven project exploring a Latin alphabet for
      Ukrainian. This policy explains what data the website collects, why, and what happens to it.
      In short: as little as possible, only to run the vote, and it is never sold or shared.
    </p>

    <h2>Without signing in</h2>
    <p>You can browse the site and the alphabet without an account. While a page is open:</p>
    <ul>
      <li>
        <strong>Your connection's IP address</strong> is held in the server's memory for as long as
        you are connected and appears in its technical logs. It is used only to run the connection
        and protect the service. While you are not signed in, visitors who choose to see cursors see
        a masked form of it (like <code>93.184.*.*</code>) next to yours, to tell guests apart; the
        full address is never shown.
      </li>
      <li>
        <strong>Your mouse cursor position</strong> on the page is shared live with other visitors
        who choose to see cursors. It is not linked to your name unless you are signed in, and
        positions are not stored.
      </li>
      <li>
        <strong>Your colour scheme choice</strong> (light or dark) is saved in your browser's local
        storage. It never leaves your device.
      </li>
    </ul>

    <h2>Signing in with Google</h2>
    <p>
      Signing in is optional and only needed to vote. When you sign in with Google, Google shares
      with us your <strong>name</strong>, <strong>email address</strong>,
      <strong>profile picture</strong> and your <strong>Google account ID</strong>. We use them as
      follows:
    </p>
    <ul>
      <li>
        <strong>Account ID:</strong> turned into a one-way keyed hash. That hash, not your Google
        ID, tells your votes apart. It cannot be turned back into your Google ID.
      </li>
      <li>
        <strong>Email address:</strong> never stored. Only a masked form (like
        <code>vi***k@g***.com</code>) is kept, so other visitors can tell people with the same name
        apart.
      </li>
      <li>
        <strong>Name and masked email</strong> are shown to other visitors next to your presence on
        the site.
      </li>
      <li>
        <strong>Profile picture</strong> (a link to Google's image) is shown only to you, in your
        account menu.
      </li>
    </ul>
    <p>
      We do not request access to your Google Drive, contacts, calendar or any other Google data,
      and we never post anything on your behalf. Use of information received from Google APIs
      adheres to the
      <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener"
        >Google API Services User Data Policy</a
      >, including the Limited Use requirements.
    </p>

    <h2>Votes</h2>
    <p>
      Your votes are linked to the hashed account ID, not to your name or email. Vote results are
      public: they make up the alphabet, and the project's history of decisions may be published in
      its open-source repository, identified by the hashed ID only.
    </p>

    <h2>Cookies</h2>
    <ul>
      <li>
        <code>token</code>: keeps you signed in. It holds your account ID hash, name, masked email
        and picture link, is signed by our server and unreadable to scripts. Expires after 30 days
        or when you sign out.
      </li>
      <li>
        <code>last_provider</code>: remembers which sign-in method you used last, to highlight it
        next time. Expires after a year.
      </li>
    </ul>
    <p>
      Google sets its own cookies when you use its sign-in button; see Google's privacy policy.
      Cloudflare may set its own when it checks your browser, to remember that you passed.
    </p>
    <p>We use no analytics, advertising or tracking cookies.</p>

    <h2>Sharing</h2>
    <p>
      We do not sell or rent your data. It is used only to run Movalution. Two other companies are
      involved: Google, for signing in, and Cloudflare, which protects the site. Traffic between you
      and the site passes through Cloudflare, so it sees your IP address. During an attack it may
      also check your browser before letting you in.
    </p>

    <h2>Retention and your choices</h2>
    <ul>
      <li>Sign out at any time from the account menu: this deletes the sign-in cookie.</li>
      <li>
        Remove Movalution's access in your Google account at
        <a href="https://myaccount.google.com/connections" rel="noopener"
          >myaccount.google.com/connections</a
        >.
      </li>
    </ul>

    <h2>Changes and contact</h2>
    <p>
      If this policy changes, the date above changes with it. Questions go to the
      <a :href="`${REPO}/issues`" rel="noopener">project's issue tracker</a>.
    </p>
  </LegalArticle>
</template>
