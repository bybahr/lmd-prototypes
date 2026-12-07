# LMD client brief

Every thread reads this before building. Add new facts here, not in thread chat.
Longer notes from each source site are in `docs/research/`. The homepage plan is in `docs/HOMEPAGE-PLAN.md`.

Last updated: 2026-12-06 (research pass of the three source sites).

## The client in one paragraph

LMD is **Leyard Middle East**, the Saudi arm of Leyard, a Chinese LED display maker founded in 1995. They sell and install LED video walls, LCD video walls, large-format and touch displays, video wall controllers and cinema walls across Saudi Arabia and the region. Their main selling point is that they **make LED walls in Saudi Arabia** (a joint venture with a Saudi group, tied to "Made in Saudi" and Vision 2030), backed by Leyard's global scale and Planar's US product range. Their current site is a WordPress/Elementor site with a lot of borrowed European content, English only, and several errors.

> "LMD" is our working name. The site never uses the abbreviation. Confirm with the client what it stands for and how they want to be named on the site.

## Sources

| Site | What it is | Use it for |
|---|---|---|
| https://leyardme.sa | The client's current site | Real copy, product list, contact details, images. Also a list of what to fix. |
| https://www.leyardhk.com | Leyard's international (HK) site, the parent | Company history, global stats, landmark projects, the Saudi joint venture story, Gulf projects. |
| https://www.planar.com | Planar, a US display brand Leyard bought in 2017 | Many products LMD sells are Planar-branded (DirectLight, Komodo, Clarity Matrix). Good model for a premium product site: market tiles, selectors, trust blocks. |
| https://octopus.do/43jj7gcask4 | Sitemap plan to follow | **Not readable yet.** The link loads Octopus's marketing page for anyone not signed in. See `docs/HOMEPAGE-PLAN.md`. |

## Company facts (as stated by the sources, safe to use as real copy)

- Name on current site: "Leyard Middle East". Also "Leyard Saudi Arabia" in product copy.
- Footer line on current site: "Leyard Middle East is the Middle Eastern branch of Leyard Optoelectronics, a global leader in the design, manufacturing, distribution, and servicing of digital displays, video walls, and visualization solutions worldwide."
- Local production: "With our own production facility in Saudi Arabia, we make LED video walls in the Kingdom for customers across the region." (leyardme.sa About)
- "By producing in the Kingdom, Leyard Middle East can keep pricing steady and deliver within weeks" (leyardme.sa LED page)
- Local teams: "Every project is backed by our local sales and service teams in Saudi Arabia"
- Joint venture (leyardhk.com news, 2024-02-01): Saudi Engineer Holding Group (EHG) holds 51%, Leyard Hong Kong 49%. Focused on production of LED displays and LED lighting, supporting "Made in Saudi" and Vision 2030.
- Experience claim on current site: "30+ Years of Display Experience". Leyard founded 1995.
- Warranty: "Leyard Saudi Arabia EverCare™ Lifetime Warranty" on select series.
- Pixel pitch range on current site: "0.9 to 3.9 mm", "Full HD to 4K".

### Parent (Leyard) facts, as stated on leyardhk.com

- Founded 1995, listed on Shenzhen Stock Exchange 2012 (300296). HQ Shenzhen (Beijing also listed as HQ on leyardme.sa).
- About page "Main Data": 5000+ employees, 2000+ patents, 4000+ business partners, "No.1" global LED capacity.
- Acquired Planar (US), NP (US) and Eyevis (Germany) in 2017. Also owns OptiTrack.
- "The 1st Micro LED mass-producer in the industry" (2020).
- Landmark work: Beijing 2008 Olympics, Beijing 2022 Winter Olympics, FIFA World Cup 2026 final at Estadio Azteca, German Bundestag, World Expo.
- Taglines: "Making The World More Visual", "Global Leader in Visual Effect Technology".
- **Check before using:** the site contradicts itself on market share years (five vs six), patents (2000+ vs "more than one hundred") and production bases (10 vs eleven). If a prototype shows a stat, label it "placeholder, to confirm".

### Regional projects (from leyardhk.com, real but thin on detail)

- Riyadh museum lobby: LN2.9, 155 sqm
- University in Riyadh, KSA (2025) and a high-end conference room in Riyadh (2025)
- Sitco, Saudi Arabia (2018)
- Abu Dhabi National Oil Company conference (2017)
- Xpeng (Xiaopeng) showroom, Dubai
- LA06S outdoor advertising LED in Bahrain: 210 sqm, P6.67
- P2.6 rental LED at LEAP 2025 (Riyadh)
- Integrate Middle East 2024 (Dubai), SLS Expo Riyadh 2024

The current leyardme.sa case studies are all European or Chinese (Aalto University, Adria Productions, Beijing 2022). Leading with regional work is an easy win.

## Offer

### Product categories (current leyardme.sa nav)

1. LED Walls Made in Saudi Arabia
2. Complete Video Walls (all-in-one "Complete™" kits)
3. LED Video Walls (MicroLED, fine pitch, standard pitch)
4. LCD Video Walls
5. Large Format LCD Displays
6. Collaboration & Touch Displays
7. Video Wall Controllers & Software
8. DCI Home Cinema ("Infinity Cinema Wall")

### Named product lines

- MicroLED: Planar DirectLight Pro, Planar DirectLight Slim (0.9 to 1.8 mm), Planar Komodo (COB MicroLED, "premium fine-pitch")
- Fine pitch: Leyard TVF, Leyard M135 (all-in-one 135" Full HD), Leyard AT (29.5 mm deep), Leyard MGP Complete (108", 136", 163", 217"), Leyard UC Complete (21:9 and 32:9, for Microsoft Teams Rooms), Leyard VHC (entry level)
- Standard pitch: Leyard NEV (large venues)
- Rental and events: Leyard LN (indoor and outdoor portable)
- LCD video wall: Planar Clarity Matrix G3 ("Mission-critical, ultra-narrow bezel displays")
- Large format LCD (Planar): 21by9, UltraRes, Simplicity

### Markets (16 on the current site)

Broadcast, Control Room, Corporate, Digital Signage, Education, Government, Healthcare, Hospitality, House of Worship, Museums, Rental & Staging, Residential, Retail, Sports & Entertainment, Transportation, Virtual Production.
Likely strongest for Saudi and the Gulf: Government and control rooms, Corporate, Retail, Sports & Entertainment, Museums, Transportation, Rental & Staging (events like LEAP).

## Audience (our assumption, confirm)

B2B buyers in Saudi Arabia and the Gulf: government entities and giga-project teams, AV integrators and resellers, corporate facilities and IT, event and rental companies, museums and venues, consultants specifying displays. They want proof (local projects), local supply and service, specs, and a quick way to talk to sales.

## Languages

Current site is **English only**. A Saudi client will almost certainly want **Arabic (RTL)**. Prototypes should at least show a language switch, and at least one should demo an Arabic/RTL view.

## Brand

- **Logo:** red "LEYARD" wordmark with a red circular swirl mark at left, "MIDDLE EAST" in grey underneath. Files: `public/shared/leyardme/logo-color.png` (for light backgrounds) and `logo-white.png` (for dark backgrounds). Both 763x113 PNG.
- **Colors** (pulled from the current site CSS):
  - Leyard red `#AF272F` (main brand color)
  - Near-black navy `#112228`
  - Deep teal `#104142`
  - Cool light grey `#C9D1D1`
  - Black `#000000`, white `#FFFFFF`
- **Fonts on current site:** Venus Rising (wide display face for headings), Arctik, Mona Sans (Google Fonts, body). Venus Rising and Arctik are commercial fonts, so prototypes can use a free stand-in (e.g. a wide grotesk for headings) and Mona Sans or similar for body.
- **Imagery:** product renders, installation photos, a dark LED-glow look. Real images are in `public/shared/leyardme/` (see the README there).
- Prototypes may push the brand further, but keep the red and the logo recognizable.

## Contact details (as published on leyardme.sa)

- Address: Um Al Hamam Al Gharbi, Abo Baker bin Shaikan Street, Riyadh 12329, Saudi Arabia
- Sales: +966 555 902 751, sales@leyardme.sa
- Support (EMEA): support-emea@leyardgroup.com, +49 7121 2614170

## Problems with the current site (fix these, don't copy them)

- No Saudi or Gulf case studies; case studies are borrowed from Leyard Europe.
- Brand naming is inconsistent (Leyard Middle East, Leyard Saudi Arabia, Leyard, Planar).
- English only, no Arabic.
- Broken stat block ("0 +" with no label), testimonials without company names (likely placeholders), event date mismatches.
- Typos and copy errors: "Chose a option" on the form, "Looking for a New Job?" heading above the sales contacts.
- Footer shows 6 of 16 markets, search heading with no search field, privacy links go to "#".
- Support, configurator and partner portal all send people off to planar.com.
- Generic filler copy ("We are committed to delivering innovative solutions that drive growth...").

## Copy on the current homepage (for reference)

- Hero: "VISUAL EXPERIENCES WITHOUT LIMITS", button "Explore Solutions"
- Tagline: "Transforming spaces across Saudi Arabia with world-class LED and display solutions designed to bring ideas to life."
- Sections: "The Apex of LED Performance", "Display Technology That Makes an Impact", "Advanced Display Solutions for Industries Across Saudi Arabia", "Explore Our Range of LED and LCD Displays", "Success Stories Fuel Our Innovation", "Let's Bring Your Space to Life"

## Open questions for the client

- What does LMD stand for, and what name goes on the site?
- Arabic and English at launch? Arabic first?
- Which Saudi projects can we show, with photos and permission?
- Is the Saudi factory the main story? Where is it, can we show it?
- How do they want to relate to Planar: sell Planar products under the Leyard ME brand, or link out?
- Who is the main buyer: integrators/resellers, or end clients directly?
- The Octopus sitemap: share a working link or an export.
- Leyard MGP Complete specs: the product image gives 108", 136", 163", 217" at 1080p. That matches 4x4, 5x5, 6x6 and 8x8 grids of 600 x 337.5 mm cabinets (2.4 x 1.35 m up to 4.8 x 2.7 m, P1.25 to P2.5). This is derived, not published by the client; confirm before showing as fact. (Used in `hero-drawn`.)

## Claims seen in the agency Figma (not confirmed, label "to confirm" if used)

From the reference design by another agency (Figma "Leyard Middle East", viewed 2026-12-07). Source of these claims is unknown; check with the client.

- Factory in **Sudair Industrial City**, described as "the first LED screen factory in the Kingdom".
- Stats strip: "#1 global LED display market share, six years in a row (Futuresource)", "30+ years making LED displays", "1,900+ patents worldwide", "10 manufacturing bases, including Sudair, KSA".
- Certifications shown: Saudi Standards (SASO), ISO 9001, ISO 14001, CE, FCC.
- The design uses Venus Rising caps for headings and Mona Sans-like body, on white, which matches the client's current fonts.

## Notes from calls

- (none yet)
