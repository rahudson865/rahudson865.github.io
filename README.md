# Reese Hudson — Portfolio Website v4.4

Open `index.html` with VS Code Live Server or a browser. All pages are static and GitHub Pages compatible. No build step, accounts, external dependencies, or JavaScript frameworks are required.

## Version 4.0
- Interactive editorial visual direction in navy, burgundy, warm ivory, and muted blue.
- Full v3.5 professional prose retained, with an editorial biography, alternating employment image/text layouts, the original professional-interest diagram, and the established two-column Education visit cards.
- User-authorized photos, logos, newspaper clipping, and Dean’s List notification extracted from Website Stuff.pdf. JPEGs are the embedded byte streams; non-JPEG images are exported losslessly as PNG. Original dimensions and aspect ratios are preserved by CSS. No crop, filter, recoloring, or image modification is applied.
- The six visit-description screenshots were transcribed into website text with minor grammar, spelling, and punctuation corrections, as requested. All four actual hyperlinks in the supplied PDF are preserved exactly.
- Photos and archival materials can be opened at their original dimensions; Escape closes the accessible image viewer. The original image link remains available without JavaScript.
- Projects remains a preliminary page: no project results, screenshots, or repository links were fabricated; individual case studies will be selected later.
- Resume and recommendation PDFs and previews are retained, alongside all existing contact options.

Before public deployment: review the phone number and contact details, confirm permission to publish signed reference letters, archival materials, and photographs that include other people. This is a preview package, not a deployment to GitHub.

## Version 4.1
Revisions from the December 21 Website Notes:
- About: Personal Background precedes Roots in Appalachia; family relationship corrected to great-grandparents, last-resident statement and three captions revised as specified; Aspirations uses the full content width.
- Education: graduation dates only, Pellissippi State logo extracted without alteration from the notes PDF, Professional Certificates section, and University Involvement & Achievement with both Dean's List semesters. The standalone notification section is removed; its unaltered source remains in the previous version.
- Visit cards use independently bounded, aspect-ratio-preserving image frames. Code & Theory has a two-photo gallery with previous/next navigation; neither photograph is cropped. Clicking a photograph still opens the original.
- Experience: full-width overview, Initiative & Responsibility, and Looking Forward prose; interactive three-area intersection and four career directions based on the user-approved graphic concept.
- All other pages, source photographs, recommendation documents, links, and approved narratives remain unchanged.

## Version 4.2
- Areas of Professional Interest is now a static, accessible intersection graphic. Removed the instruction to select circles and all associated diagram click/hover behavior. All other site content and functionality are retained, including the photo galleries.

## Version 4.3 — Projects
- 28 standalone projects, including eight featured case studies and 20 additional projects grouped by subject.
- Each project has its own static page containing a project overview, findings and considerations, topic labels, a GitHub repository link, and full-size visualizations.
- Original figures and ERDs were copied without modification. One newly illustrated conceptual workflow is included for the recommendation system because its prepared package did not contain a chart.
- Recorded coursework outputs, synthetic examples, and equal-contribution collaborative work are identified. No employer-owned projects or deferred team capstone were added.
- Repository URLs are based on the prepared project names and the professional GitHub username; they have not been independently live-verified. Review them before public deployment.
- The other six HTML pages, existing assets, and site JavaScript are unchanged. Styles added for Projects are scoped to the new layout.
- For GitHub Pages, place the contents of this folder in the repository root, preserving the projects/ and assets/projects/ directories. No build step is required.

## Version 4.4 — Search engine discoverability
- Unique page descriptions, canonical URLs, Open Graph metadata, and social preview metadata on all 35 pages.
- WebSite and ProfilePage structured data on the homepage and About page.
- sitemap.xml lists all 35 canonical HTML pages; robots.txt points to the sitemap and permits crawling.
- The original body content, styles, JavaScript, images, and PDF documents are unchanged.
- Google Search Console ownership verification is separate and requires Google's account-specific verification file. Keep any verification file in the live repository when updating.
- Search engines may also discover publicly linked PDF documents independently of the sitemap. Review resume and reference-letter publication permissions before requesting indexing.
- On macOS, after extracting this package to Downloads, merge its contents into the existing website repository without replacing the repository or deleting hidden Git metadata:
  `rsync -a "$HOME/Downloads/portfolio-website-v4-4/" "$HOME/Documents/rahudson865.github.io/"`
- Review git status and commit/push only after reviewing the changes. Submit sitemap.xml in Search Console once the site has deployed.
