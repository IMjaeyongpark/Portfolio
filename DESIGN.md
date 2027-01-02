# Portfolio UI system

## Direction

A restrained, light portfolio for reading project scope and outcomes. Preserve the routes, section order, project facts and navigation. The VM, GitOps and SFTP scenes use sapphire blue, satin silver and small iris reflections on white. Preserve original architecture diagrams as separate project evidence.

- `DESIGN_VARIANCE: 4`
- `MOTION_INTENSITY: 4`
- `VISUAL_DENSITY: 5`

## Foundations

- Tokens in `src/index.css` define ink `#101b34`, muted `#40506b`, link blue `#234fc1`, surface `#f6f8fc`, line `#e0e6f0` and white panels. Sapphire `#2858d8` highlights controls and primary actions. Iris `#6245bf` distinguishes experience labels and infrastructure tags. Use the brighter `#7858de` for decorative marks. Match the materials in `src/graphics/palette.js` and refresh the stills when changing the WebGL palette.
- Pretendard Variable is self-hosted through the npm package and Vite. Unicode subsets and `font-display: swap` avoid loading a single large full font.
- The name scales from 64px to 92px with zero tracking. Desktop section titles scale from 32px to 40px. Each chapter shares an English title and Korean introduction defined in `portfolio.js`. Detail titles use a fluid 30–48px size. Body copy uses 16px with 28–32px line height, card copy 15px and metadata 13–14px.
- Reading width stays around 70ch. Headings keep Korean words together and balance wrapping; prose uses natural wrapping.
- Below 1024px the page container uses 20px or 32px of horizontal padding. On desktop the container is at most 1344px wide and reserves space on the left for navigation. Section spacing ranges from 56px to 80px. Whitespace and hairlines separate groups.
- Use three subtle families for the seven skill categories. Development and data use blue, delivery and cloud infrastructure use iris (the indigo group), and server and collaboration tools use slate. Icons and chips share the category key in `src/data/skills.js`. Mix category ink with navy for readable tags. Versioned project tags match their category. Use neutral fills for counts and unknown labels.
- Keep name and role together. The desktop hero fills the viewport and makes room for the four experience links below the introduction. The interactive diagram sits next to the intro on desktop and follows the intro and links on phones. Short windows and enlarged text can expand without clipping. GitHub sits next to the project button on desktop and stays in the header on smaller screens.
- Display experience, status and period as metadata. Place the outcome under the description with medium weight and a visible blue label. Keep measured values with the task that produced them. Use plain chapter headings and retain a single iris full stop after the name.
- Lucide icons use one 1.75px stroke. Icons supplement text; decorative icons are hidden from assistive technology.

## Interaction and motion

- At 1024px and above, the left menu uses 16px bold type for the current section and 13px for the other labels. Hover transfers emphasis. Labels move by 8px to make room for the active item while hit areas stay 32px high for a mouse and 44px for touch. Section titles shrink to 80% when pinned and move upward out of view at the end of the section. Smaller screens use a fixed 64px header. Keyboard navigation is immediate. IntersectionObserver tracks sections, including Mini Projects as part of Projects.
- Nearby section links and the detail table of contents share a critically damped spring. For jumps beyond 1.35 viewport heights, fade the outgoing content for 80ms and bring in the destination over 270ms with 14px of travel in the chosen direction. Keep the menu interactive throughout. Same-origin list and detail pages use a separate 300ms native view transition with mirrored directions.
- Cards remain entirely clickable with separate external links. Links and buttons have visible keyboard focus; touch controls aim for at least 44px. Skip-to-content is the first keyboard link.
- Cards and detail pages use ProjectSummary for experience, period, title, summary, outcome and skills. The project status stays separate from the outcome on cards and details. Desktop cards in the same row align results, tags and links via CSS subgrid.
- Buttons scale to 0.98 over 90ms and release in 220ms. Cards lift by 2px on hover and scale to 0.994 when pressed. Keep their arrow in a subtle circular background. Touch devices do not inherit hover feedback.
- On arrival at the home page or `#top`, the name, role and headline rise within line masks over 460ms. The diagram and supporting copy settle over 360ms. Keep the text in normal flow so the button stays in place.
- Scroll entrance (`Reveal animate`) starts 36px before the fold and runs for 360ms with 10px travel and a 230ms fade. Skills rows travel 18px with a 40ms stagger capped at 280ms, or 60ms on small screens. Content already in view starts visible. Focus reveals pending groups immediately.
- On browsers with scroll-driven animation support, main project cards recede behind the next row once the links have come into view. Leave the last row and Mini Projects in normal flow. Keep diagram movement within the image padding. The career line fills between markers as each entry scrolls into view. Keep these effects static during keyboard navigation and with reduced motion.
- Reveal uses IntersectionObserver layout snapshots rather than reading geometry synchronously for each component. Each group appears once; revealed content never re-hides on scrolling or motion preference changes. Without IntersectionObserver, all content stays visible.
- Keep transition properties on the shared `.reveal` class. The pending state suppresses initial exit motion. Verify intermediate opacity/position frames on entry; class changes and final visibility alone do not prove an animation ran.
- Each home section has a stationary anchor with a moving inner sheet. A desktop heading shrinks over the first 72px of internal scroll. On exit the sheet recedes by up to 2.4%. Wheel turns preserve reading boundaries and let a new gesture interrupt the previous one. Touch scrolling stays native. The mobile header and sticky detail navigation use a translucent surface with an opaque fallback for higher contrast or reduced transparency.
- Respect live `prefers-reduced-motion` changes. Reduced motion disables entrance, moving indicators, press scale and smooth menu scrolling while keeping color/state feedback. Keyboard modality disables animated scrolling for all internal links and suppresses entrance/press motion. Avoid `transition: all` and permanent `will-change`.
- AI execution steps and source references are flat lists separated by whitespace or hairlines, not cards within panels. Shared secondary headings use 16–18px semibold type; footer metadata is 13px.
- AI template structure and work-size procedures use native `details`/`summary`, closed by default. Opening is immediate and keyboard accessible; no height animation. Keep the overview and repository link visible.
- Implementation paragraphs can link directly to named evidence. Evidence scope distinguishes source configuration from execution results and private deployments from public templates. Never render empty evidence sections. Build and maintenance periods are separate lines, shared by cards, details and career entries.
- Primary evidence and scope stay visible. Version notes and supplemental configuration links use a native details/summary disclosure, closed by default, with keyboard focus and no height animation. Source links remain available beside relevant implementation paragraphs even when marked supplemental.
- Project details include section jump links and architecture-original links. The local table of contents sticks at the viewport top on desktop and below the 64px header on tablets. Scroll margins account for wrapped links. On mobile the local navigation remains in normal document flow. Intrinsic image dimensions reserve layout space. PNG originals remain intact; lossless WebP copies serve details, and smaller thumbnails serve large card images. `picture` keeps the PNG fallback.
- Vercel caches Vite's hashed `/assets/` files for a year with `immutable`; HTML stays outside this rule so new deployments can load new asset filenames.

## Interactive project diagrams

- Match the project scope and evidence anchors. The eight blocks in the exploded host represent the total across three internal test projects. The GitOps loop carries two application images. The SFTP switch routes a signal to the selected active server. These are illustrations, not a live display of production state.
- WebGL 2 draws the host, delivery loop and server pair from `modules.js`, `delivery.js` and `failover.js`. Controls and captions are HTML. The pause button, visibility observer and motion preference control rendering. Pausing still allows stage and server selection. A fine pointer gently orbits the scene.
- The 2×2 `scene-previews.webp` sheet provides stills during load or context loss and on devices without WebGL 2. The top row is VM automation and GitOps, and the bottom row shows each active server. Keep the 5:3 framing in sync with the canvas.

## Maintenance

Content remains in `src/data`. Image dimensions are optional metadata (`architectureWidth`, `architectureHeight`, gallery `width`, `height`); include them when adding images. Do not put review checklists or unverified claims into the UI.

Project lists sort by most recent end date, then start date. Show the full architecture preview when supplied, preserving its aspect ratio. Other cards use a blue panoramic illustration from `ProjectIllustrations.jsx` or a cover icon. Preserve the central subject when cropping illustrations. Architecture diagrams always fit within the frame. In project details, the viewer offers zoom, scrolling, fit, and keyboard focus return. Main projects scroll vertically in a single column on phones and two columns from 768px. Reveal each card as it enters the viewport. Mini Projects retains its grid. Detailed architecture and related images follow the role section and have a dedicated navigation anchor. Implementation flow labels and pipeline terms use semibold ink for emphasis.
