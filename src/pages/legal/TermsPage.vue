<script setup lang="ts">
import LegalArticle from '@/components/legal/LegalArticle.vue'

const REPO = 'https://github.com/tionTools/movalu'
</script>

<template>
  <LegalArticle title="Terms of Service" updated="2026-12-25">
    <p>
      Movalution is an open-source, community-driven project exploring a Latin alphabet for
      Ukrainian. By using the website you agree to these terms. They are short on purpose.
    </p>

    <h2>What Movalution is</h2>
    <p>
      Visitors vote for a Latin variant of every Ukrainian letter and propose their own; the result
      is a public alphabet. It is a community experiment, not an official standard or
      transliteration.
    </p>

    <h2>Your account</h2>
    <p>
      Signing in with Google is optional and only needed to vote. One person, one account: don't
      create accounts to vote more than once or use automated tools to vote. See the
      <RouterLink :to="{ name: 'privacy' }">Privacy Policy</RouterLink> for what data is used.
    </p>

    <h2>Your contributions</h2>
    <p>
      Votes and proposed variants become part of the public alphabet. By submitting them, you agree
      they may be published and used freely as part of the public alphabet. Proposals must be about
      the alphabet: no offensive, unlawful or unrelated content. Such content may be removed.
    </p>

    <h2>Fair use of the site</h2>
    <p>
      Don't disrupt the service, attack it, or try to access data that isn't yours. We may limit or
      block access that does.
    </p>

    <h2>No warranty</h2>
    <p>
      Movalution is provided "as is", free of charge, by volunteers. It may change, pause or stop at
      any time, and we are not liable for any loss arising from its use, to the extent the law
      allows.
    </p>

    <h2>Source code</h2>
    <p>
      The website's code is public: <a :href="REPO" rel="noopener">{{ REPO }}</a
      >. You may use it under the
      <a :href="`${REPO}/blob/main/LICENSE`" rel="noopener">MIT License</a>.
    </p>

    <h2>Changes and contact</h2>
    <p>
      If these terms change, the date above changes with them. Questions go to the
      <a :href="`${REPO}/issues`" rel="noopener">project's issue tracker</a>.
    </p>
  </LegalArticle>
</template>
