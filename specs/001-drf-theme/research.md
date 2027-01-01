# Research: Oat UI theme for Django REST framework

Read on 2027-01-01: Django REST framework 3.18.3 and its main branch, Oat UI 1.1.1.

## R1. How the browsable API can be themed

REST framework documents the block `bootstrap_theme` for another theme of Bootstrap, and `api.html` for own changes. The
other stylesheets stand in the block `style`.

A template can extend another one with its own name. Django then goes on to the next app that has it.

**Decision**: `base.html`, `admin.html` and `login_base.html` extend their namesakes and replace `style` and `branding`.

**Alternative considered**: copies of the templates with the markup of Oat UI. Every release of REST framework could
break them, and templates of projects that use the class names of Bootstrap would lose their look.

## R2. The class names

Version 3.18.3 has the markup of Bootstrap 3, with `btn-default`, `well` and `glyphicon`. The main branch has that of
Bootstrap 5, with `btn-outline-secondary`, `card` and SVG icons.

**Decision**: one table with the names of both, in `frontend/names.mjs`.

## R3. Size of the stylesheet

The stylesheet of Oat is about 30 kB.

**Decision**: rules for parts that REST framework does not have are dropped, and then the variables and animations that
nothing reads any more.

## R4. Dark mode without a script

Oat writes its colours with `light-dark()`, which follows `color-scheme`. `base.html` of REST framework writes `<html>` without a block, so a template cannot add an attribute.

**Decision**: the option stands in `<meta name="color-scheme">`. The stylesheet looks for it with `:has()`.

## R5. Contrast

Oat has red text on a red tint with a contrast just below 4.5 in light mode.

**Decision**: change colours in `theme.css` where text would be hard to read, and say so in `docs/limits.md`.
