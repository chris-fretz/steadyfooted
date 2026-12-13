---
title: Portfolio
page_setup:
  seo_description: >-
    Chris Fretz has built various websites, landing pages, and other projects
    throughout his career. Check out his work!
layout: ../layouts/BaseLayout.astro
hero:
  - hero_image: src/assets/images/1920x500.webp
    heading: Portfolio
    subheading: <p></p>
    type: hero-with-image
blocks:
  - intro: >-
      <h2>Professional Websites</h2><p>Talk about professional work, add cards
      for professional websites.</p>
    cards:
      - image: src/assets/images/420x261.webp
        alt_text: "TODO: Replace with Earl Weaver imagery"
        heading: Earl Weaver
        content: <p>Ajax sorting for projects page</p>
        url: https://earlweaver.com/
        link_text: Visit Earl Weaver
        new_tab: true
      - image: src/assets/images/420x261.webp
        alt_text: "TODO: Replace with client imagery"
        heading: BR Transport
        content: <p>Custom Tables for careers page, etc.</p>
        url: https://brtransport.com/
        link_text: Visit BR Transport
        new_tab: true
      - image: src/assets/images/420x261.webp
        alt_text: "TODO: Replace with client imagery"
        heading: Dutch Country Furniture
        content: <p>Product gallery with synced thumbnails below</p>
        url: https://www.dutchcountryfurniture.com/
        link_text: Visit Dutch Country Furniture
        new_tab: true
      - image: src/assets/images/420x261.webp
        alt_text: "TODO: Replace with client imagery"
        heading: Rhoads Energy
        content: <p>Clickable map module</p>
        url: https://www.rhoadsenergy.com/
        link_text: Rhoads Energy
        new_tab: true
    type: cards
  - content: >-
      <h2>PANS Stack for Building Static Websites</h2><p>While WordPress is
      great for building dynamic websites that require a website database,
      multiple users, and custom content types (e.g. products, services,
      locations, etc.), it can be overkill for a lot of blogs or
      content-oriented websites. </p><p>I combined the tools in the PANS tech
      stack for website owners who want to edit their own content, but who don't
      want a complex workflow or the site maintenance required with WordPress or
      other PHP-based content management systems (CMS).</p><p>PANS uses Pages
      CMS for editing content, Astro as the static site generator, Netlify for
      hosting, and Syntactically Awesome Style Sheets (SASS) as the CSS
      preprocessor.</p>
    type: text-editor
---
