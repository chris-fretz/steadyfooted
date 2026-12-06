---
title: Steadyfooted
page_setup:
  seo_description: >-
    Steadyfooted is run by Chris Fretz, web developer. It's his personal blog,
    portfolio site, and platform to explore code, politics, and theology.
layout: ../layouts/BaseLayout.astro
hero:
  - hero_image: src/assets/images/hero-homepage.webp
    heading: Steadyfooted
    subheading: <p>Taking it one step at a time</p>
    type: hero-with-image
blocks:
  - orientation: copy-left
    sections:
      - copy: >-
          <h2>Developer, Theologian, and Other Identities</h2><p>Hi, I'm Chris
          Fretz, a husband, father, web developer, fan of hardcore punk, and
          theologian and follower of Jesus. I made this website to show some of
          the websites and web dev projects I've worked on. It's also home to my
          blog where I write about tech, current events, politics, spirituality,
          and anything else that catches my fancy.</p><p>Learn more about me on
          the <a href="/about/">About page</a>.</p>
        circular: true
        image: src/assets/images/chris-fretz-2023.jpg
        alt_text: Chris Fretz, web developer
    type: alt-content
  - intro: >-
      <h2>My Work</h2><p>I've been a professional web developer since 2021,
      mostly specializing in WordPress sites for digital marketing agencies. I
      started as a front-end dev, but have been learning more about databases,
      APIs, headless content management systems (CMS) and other back-end
      tools.</p>
    cards:
      - image: src/assets/images/devs-be-coding.webp
        alt_text: Code stretches across the screen
        heading: Projects I've built
        content: >-
          <p>I've built numerous web dev projects over the years. Check some of
          them out here.</p>
        url: /portfolio/
        link_text: Browse Portfolio
        new_tab: false
      - image: src/assets/images/pans-logos.webp
        alt_text: Logos of the tools that make up the PANS Stack
        heading: PANS Stack
        content: >-
          <p>I built this site with Pages CMS, Astro, Netlify, and SASS. It's a
          simple, yet powerful tech stack for building content-driven static
          websites.</p>
        url: /pans-stack/
        link_text: Explore the PANS Stack
        new_tab: false
      - image: src/assets/images/typewriter.webp
        alt_text: An retro orange typewriter. Perfect for writing blog ideas!
        heading: Blog
        content: >-
          <p>I love reading, learning, and processing what I'm learning with
          others. In this blog I explore web development, Linux and other open
          source projects, current events, politics, spirituality, and other
          subjects</p>
        url: /blog/
        link_text: Read the Blog
        new_tab: false
    type: cards
  - heading: Get in Touch (TODO - Rework content below)!
    intro: >-
      <p>Feel free to reach out if you'd like me to build a website or web app
      for you, if you'd like to invite me as a speaker on tech, religion, and/or
      current events, or if you'd like to collaborate in some other way.</p>
    type: contact-form
---
