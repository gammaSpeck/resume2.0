<template>
  <article class="resume">
    <header class="header">
      <div>
        <h1>{{ fullName }}</h1>
        <p class="headline">{{ personalInfo.title }}</p>
        <p class="links contact">
          <template v-for="contact in contactInfo" :key="contact.title">
            <a v-if="contact.link" :href="contact.link" target="_blank">{{ contact.title }}</a>
            <span v-else>{{ contact.title }}</span>
          </template>
        </p>
      </div>
      <v-avatar size="120" class="d-print-none">
        <v-img :alt="fullName" :src="avatarPath" />
      </v-avatar>
    </header>

    <section>
      <h2>Summary</h2>
      <p>{{ personalInfo.summary }}</p>
    </section>

    <section>
      <h2>Work Experience</h2>
      <div v-for="job in experience" :key="job.timeline" class="entry">
        <div class="row">
          <!-- Separate elements: parsers read "Title, Company" as one field -->
          <div class="role">
            <h3>{{ job.title }}</h3>
            <span>{{ job.company }}</span>
          </div>
          <span>{{ job.timeline }}</span>
        </div>
        <p v-if="job.note" class="note">{{ job.note }}</p>
        <ul>
          <li v-for="bullet in job.bullets" :key="bullet">{{ bullet }}</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>Projects</h2>
      <div v-for="project in projects" :key="project.name" class="entry">
        <div class="row">
          <h3>{{ project.name }}</h3>
          <span class="links">
            <a v-for="link in project.links" :key="link.link" :href="link.link" target="_blank">{{
              link.title
            }}</a>
          </span>
        </div>
        <p>{{ project.description }}</p>
      </div>
    </section>

    <section>
      <h2>Skills</h2>
      <p v-for="skill in skills" :key="skill.name">
        <strong>{{ skill.name }}:</strong> {{ skill.items }}
      </p>
    </section>

    <section>
      <h2>Education</h2>
      <div v-for="edu in education" :key="edu.degree" class="row">
        <h3>{{ edu.degree }}, {{ edu.school }}</h3>
        <span>{{ edu.timeline }}</span>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import {
  contactInfo,
  education,
  experience,
  personalInfo,
  projects,
  skills,
  themeSettings
} from "../config/resumeConfig";

const fullName = `${personalInfo.firstName} ${personalInfo.lastName}`;
const avatarPath = new URL(`../assets/${personalInfo.avatar}`, import.meta.url).href;
</script>

<style scoped lang="scss">
.resume {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 860px;
  margin: 0 auto;
  padding: 2rem;
  background-color: v-bind("themeSettings.backgroundColor");
  color: v-bind("themeSettings.textColor");
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  font-family: Roboto, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.35;
  letter-spacing: normal;
  // Some PDF text extractors drop ligature glyphs ("Airflow" becomes "Airow")
  font-variant-ligatures: none;

  @media (max-width: 480px) {
    padding: 1rem;
  }

  @media print {
    max-width: none;
    padding: 0;
    box-shadow: none;
  }
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;

  @media screen and (max-width: 600px) {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
}

h1 {
  font-size: 34px;
  line-height: 1.175;
}

.headline {
  font-size: 20px;
  line-height: 1.3;
  font-weight: 700;
  color: v-bind("themeSettings.primaryColor");
}

// Keeps all contact details on one printed line
.contact {
  @media print {
    font-size: 13px;
  }
}

h2 {
  margin-bottom: 4px;
  border-bottom: 1px solid;
  font-size: 16px;
  line-height: 1.4;
  text-transform: uppercase;
}

h3 {
  font-size: 14px;
  line-height: 1.35;
}

.entry + .entry {
  margin-top: 5px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  column-gap: 16px;
}

.links,
.role {
  display: flex;
  flex-wrap: wrap;
  column-gap: 12px;
}

.role {
  align-items: baseline;

  span {
    padding-left: 12px;
    border-left: 1px solid #767676;
    line-height: 1;
  }
}

.note {
  color: #444;
}

ul {
  padding-left: 18px;
}

a {
  color: v-bind("themeSettings.primaryColor");

  @media print {
    text-decoration: none;
  }
}
</style>
