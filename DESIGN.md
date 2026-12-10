---
name: Jonathan Graydon Portfolio
description: A dark engineering portfolio featuring original software, robotics and performance work.
colors:
  background: "#101216"
  surface: "#191c22"
  foreground: "#eff1f5"
  accent: "#a8bdff"
  on-accent: "#121623"
  hairline: "#363b44"
---

# Jonathan Graydon Portfolio

## Color and type

Graphite frames the project screenshots, robot CAD and performance photographs. The JG mark and Jonathan Graydon’s name identify the site. Use the originals for project images and preserve the natural brass finish of the trumpet.

| Token          | Use                                                          |
| -------------- | ------------------------------------------------------------ |
| `--background` | Page canvas and the solid navigation surround                |
| `--surface`    | Project records, controls and supporting panels              |
| `--foreground` | Headings, project names and primary reading text             |
| `--accent`     | Primary actions, links, focus indicators and selected states |
| `--on-accent`  | Text and icons on filled accent controls                     |
| `--hairline`   | Dividers and boundaries between adjacent dark surfaces       |

The Home title uses Bebas Neue for Jonathan’s name, stacked in two uppercase lines. Big Shoulders gives the Projects, Music and Resume titles a condensed uppercase silhouette. Barlow Condensed supports shorter headings and the Home role line. Use Geist for navigation and body text, and Geist Mono for technology labels and counts.

## Home

Jonathan’s name and role are centered over a full-viewport computation field on graphite. A scroll cue and progress line sit along the lower edge. In the pinned opening, scrolling separates the two name lines, moves the graph camera and opens the frame around the network.

The second view introduces Software, Robotics and Music in three stacked lines. Jonathan’s introduction and the View projects and View resume links follow. The links become interactive as the panel appears. On short screens and with reduced motion, the introduction and actions stay available in document flow.

The computation field is an interactive illustration. Vertices and weighted edges form a projected network, with signals travelling along its connections in response to input. The static representation also makes the field legible before WebGL initializes or if the renderer becomes unavailable.

Featured projects follow the opening. RouteLab and PC Turf each lead with their actual project imagery. Jonathan’s background, FRC roles and trumpet experience continue below as distinct sections.

## Projects

The Projects title and Software & robotics subtitle are centered in the opening. As the visitor scrolls, the title moves upward and fades. Three screenshot plates move in from angled positions, settling into a row on wide screens and a fanned stack on narrow ones. The project summary and action appear below. Keep each complete screenshot visible within its frame. A Skip intro link leads directly to the featured work. Chapter links connect the featured projects, searchable collection and robotics experience.

Project records group the title, status, description, technologies, technical disclosure and available destinations. Distinguish the repository, running demo and download page in the link labels. Native details controls allow visitors to read the technical account with a keyboard or touch.

Search and category filters work together. Keep the active category visible, announce the result count, and offer a way back to the full collection when a search returns nothing. Categories form a horizontally scrollable row on narrow screens. The robotics section pairs each season or role with its original photograph, team artwork and technical contributions.

## Music

The Music opening places the large title at the upper left behind Kagelok’s locally hosted, CC BY 4.0 brass trumpet. The dark studio backdrop keeps the brass highlights visible. In the enhanced scene, the camera approaches the instrument and the bell opening reveals the Performance & repertoire heading, summary and action. A transparent render of the same instrument provides the loading and WebGL fallback. Keep the artist attribution and license link with the gallery.

The performance poster has a named play button for _Bugler’s Holiday_ with the McMaster Concert Band. Activating it loads the privacy-enhanced YouTube player and moves focus to the player. The performance, repertoire and gallery sections are reachable by chapter links.

The repertoire table supports searching by composer, piece and description. Keep its headers and row labels accessible when rows stack on mobile. Show the result count and provide a clear action that returns focus to the search field. The gallery displays original photographs alongside their captions.

## Resume and contact

The Resume opens with a static introduction. The large Resume & contact title sits to the left of the subtitle and description on wide screens. The actions sit below the heading grid, and the content stacks on narrow screens. The email action requests a PDF, and the LinkedIn action opens the profile. Contact methods, education, technical skills, work experience, projects, robotics, music and awards remain in document order. Group each subject under a visible heading and let individual entries share the available width.

The print view uses dark text on white paper, flattens the subject panels and omits site navigation and screen-only actions.

## Navigation and motion

The fixed, opaque header keeps the identity, route links and Contact action readable over every section. Mark the current route with `aria-current="page"`. The mobile menu exposes its expanded state, closes on navigation and returns focus to its trigger when dismissed with Escape. Leave clearance above anchored content for the fixed header.

Projects and Music can pin their introductions when the content fits and the visitor permits motion. Keep Skip intro outside the animated layers. Summary actions become focusable when visible. Short viewports and reduced-motion settings keep the introduction and its actions in normal flow. Static fallbacks, visible keyboard focus, named controls and semantic headings keep navigation and portfolio records available across input methods.
