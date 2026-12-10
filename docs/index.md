---
layout: home

hero:
  name: Expressive for Laravel PHP
  text: Typed objects for Eloquent
  tagline: Turn Eloquent models into small typed PHP objects for the rest of your application, and hand them back to Eloquent when it is time to save.
  image:
    src: /hero.webp
    alt: Expressive for Laravel PHP
  actions:
    - theme: brand
      text: Get started
      link: /getting-started/installation
    - theme: alt
      text: Overview
      link: /overview
    - theme: alt
      text: Converting models
      link: /basics/converting-models

features:
  - title: Eloquent stays in charge
    details: Queries, casts, visibility rules, mass assignment, and database writes keep running through Eloquent. Expressive only shapes what the rest of the app sees.
  - title: Public typed properties
    details: Services, actions, and tests depend on plain typed properties instead of a model passed through every layer.
  - title: Mapping with attributes
    details: Describe keys, relationships, and computed values with the Model, Map, Relationship, and Virtual attributes.
  - title: Relationships without lazy loading
    details: Loaded relationships become nested Expressive objects. Relationships that were not loaded stay null.
  - title: Back to Eloquent
    details: Call model() for an unsaved model or save() to persist the object and its supported direct relationships.
  - title: Generate and sync
    details: Scaffold classes with make:expressive and keep them in step with your models with expressive:sync.
---
