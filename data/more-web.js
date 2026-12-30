export default {
ui: `
Dropdown|1|A click opens a list, and you pick one item.|A list that opens on click.|Use a native select as the dropdown for country, with the most used ones first.|dropdown menu,dropdown list|select menu,select
Combobox|2|You type into the field, and the list attached to it narrows to what matches.|A text field combined with a filtered list.|Add a combobox for 400 cities: type to filter, arrows and Enter work, show "no match".|combo box|autocomplete,typeahead
Tooltip|1|Hovering an icon shows a small explanation.|A small hint on hover or focus.|Add a tooltip to icon buttons, also on keyboard focus. Nothing essential may be only there.|
Popover|2|A click on the name opens a small card next to it.|A small floating panel tied to an element.|Show profile details in a popover beside the name. Close it with Esc or an outside click.|
Side panel|2|Details should slide in from the right, while the list stays visible.|A panel that slides from the edge.|Open the order in a side panel, 480 px wide, keep the list scroll position, full screen on phones.|drawer,slide-over,sheet
Bottom sheet|2|On the phone, options slide up from below.|A panel rising from the bottom on mobile.|Use a bottom sheet for sharing options on phones, closed by swipe or by a button.|
Tabs|1|A profile has three sections of content, and labels at the top switch which one is shown.|Switching between views in one place.|Split the profile into tabs: Overview, Orders, Notes. Keep the active one in the URL.|tab bar
Breadcrumbs|1|You want to see the path: Home, Lamps, Desk lamps.|A path showing where you are.|Add breadcrumbs above the product title, and shorten the middle on small screens.|breadcrumb
Badge|1|A small number on the bell shows how many messages are new.|A small label with a count or status.|Add a badge to Inbox with unread count, "99+" above 99, and hide it at 0.|notification badge|notification dot,pill
Carousel|1|Pictures change by swiping sideways.|A row of items you swipe through.|Make a carousel of 5 product photos: swipe, arrows, position dots, no autoplay.|slider,image slider
Hero section|1|The first big part of a page with a heading and a picture.|The large opening part of a page.|Write the hero section: one promise, one proof, one button, visible without scrolling at 390 px.|hero
Card|1|Each item is in its own small box with a picture and a title.|A box grouping content about one item.|Design a card for events: date first, title in 2 lines at most, place, price. Whole box clickable.|cards
Navigation bar|1|A row of links at the top leads to the main parts.|The main menu of a site.|Reduce the navigation bar to 5 items by what users do, not by our departments.|navbar,nav bar,main menu
Hamburger menu|1|An icon of three lines opens the hidden list of links on a phone.|An icon that opens a hidden menu.|Put the 5 less used links in a hamburger menu on phones, with the label "Menu" next to the icon.|burger menu
Stepper|2|The order has four steps, and you see which one you are in.|A display of steps in a process.|Add a stepper to checkout: 3 named steps, back allowed, no data lost.|progress steps|wizard
Progress bar|1|During the upload you want to see how much is left.|A bar that shows how much is done.|Show a progress bar for uploads over 1 s, with percent and Cancel. No fake movement.|
Spinner|1|A small turning circle says that something is happening.|A turning loading sign.|Show a spinner inside the button after 300 ms, keep its width, and block a second click.|loading spinner
Toggle switch|1|One setting is turned on or off immediately.|An on/off control with instant effect.|Use a toggle switch for notifications, saved at once. For forms with Save, use a checkbox.|switch
Radio button|1|Only one of three options may be chosen, and each has a small circle in front of it.|One choice from a few visible options.|Use a radio button for each of the 3 delivery types, with price and date in the label.|radio buttons
Placeholder text|1|Grey words inside the empty field show what to type.|A hint inside an empty field.|Use placeholder text only for the format, for example 777 123 456. The label stays above the field.|placeholder
Confirmation dialog|1|Before deleting, it asks if you really want that.|A question before a risky action.|Replace the confirmation dialog with Undo for archiving, and keep it only for permanent deletion.|confirm dialog
Command palette|2|A keyboard shortcut opens a box where you type any action.|A searchable list of all commands.|Add a command palette on Ctrl+K: pages, actions, recent items, tolerant of typos.|command menu
Infinite scroll|1|More posts load by themselves as you go down.|Loading more content while scrolling.|Replace infinite scroll with a "Load more" button, so people can reach the footer and return to their place.|
Data table|2|Hundreds of rows need sorting, filters and selection.|A table with tools for working with rows.|Design a data table for invoices: sort, filter by status, bulk select, sticky header, numbers on the right.|data grid
Bulk action|2|You want to mark thirty rows and archive them all together.|One action on many items at once.|Add a bulk action bar when rows are selected: count, Archive, Export, Undo.|bulk actions,batch action
Drag and drop|1|You move the card to another column with the mouse.|Moving items by dragging them.|Add drag and drop between columns, with a visible drop place and a keyboard alternative.|drag-and-drop
Focus state|2|When moving by Tab, you do not see where you are.|How an element looks when selected by keyboard.|Add a visible focus state to all controls: 3 px outline, contrast 3:1, never removed.|focus ring,focus indicator
Disabled state|2|The button is grey, and nobody knows why.|How an unavailable control looks.|Give Submit a clear disabled state while the form is sending, and show a text that says why it cannot be clicked.|inactive state|disabled button
Hover state|1|The row changes color slightly under the mouse.|How an element looks under the pointer.|Add a subtle hover state to rows, only on devices with a mouse.|hover effect
Touch target|2|On the phone, people hit the wrong icon.|The area that reacts to a finger.|Make each touch target at least 44x44 px, with 8 px between them, even if the icon stays small.|tap target,hit area
`,
look: `
Alignment|1|The heading, text and button each start at a different distance from the left edge.|Placing elements along common lines.|Fix the alignment: one left edge for heading, text and button, numbers to the right.|align
Proximity|2|The caption is closer to the wrong picture.|Things that belong together stand close.|Use proximity: caption 8 px under its picture, 32 px before the next one.|law of proximity|grouping
Serif|1|Letters with small feet, as in books.|A typeface with small strokes at letter ends.|Use a serif for long articles and a plain font for controls. Suggest 2 free pairs.|serif font
Sans-serif|1|Clean letters without small feet.|A typeface without end strokes.|Pick a sans-serif for the interface, no small strokes at the ends of letters, with clear I, l and 1.|sans serif,sans
Monospace|1|All letters have the same width, as in code.|A typeface with equal letter widths.|Use monospace for order codes only, not for whole paragraphs.|monospaced,mono font
Font pairing|2|You need one typeface for headings and another for text that fit together.|Choosing typefaces that work together.|Suggest 3 font pairings for a law office: one typeface for headings and one for text, calm, with Czech accents.|font pair
Font weight|1|You want the text thicker, but not larger.|How thick the letters are.|Use font weight 600 for labels and 400 for values, instead of two sizes.|weight
Letter spacing|2|Text in capitals looks squeezed.|The gap between letters in a text.|Add 0.04em letter spacing to small capitals, and -0.02em to headings above 40 px.|tracking
Kerning|3|In the word AVA, the gaps look uneven.|Adjusting the space between two letters.|Fix the kerning in the logo between A and V by eye, and export it as outlines.|
Line length|2|A line runs across the whole wide screen, and you get lost.|The number of characters in a line.|Limit line length to 60-70 characters in articles, whatever the screen width.|measure,line width
Widow|3|One lonely word remains on the last line.|A single word left on the last line. In print, also a last line alone at the top of a page.|Remove the widow in headings, the single word alone on the last line, with balanced wrapping and not with manual breaks.|widows|orphan,widows and orphans
Hue|1|You want the same darkness, but blue instead of green.|The position of a color on the color wheel.|Shift the hue from green to blue, and keep saturation and lightness the same.|
Saturation|1|The colors scream, and you want them calmer.|How strong or grey a color is.|Lower the saturation of large areas to 20%, and keep the button strong.|
Complementary colors|2|Orange stands out most on blue.|Colors opposite on the wheel.|Use complementary colors: deep blue base, and orange only for the main button.|complementary colors
Neutral palette|2|You need several greys that fit your blue.|Greys and near-greys used as the base.|Create a neutral palette of 9 steps with a slight blue tint, and say what each is for.|neutrals,gray scale
Gradient|1|One color slowly turns into another.|A smooth change between colors.|Replace the purple gradient with one flat color. Keep a subtle one only on the photo edge.|
Dark mode|1|In the evening the white page hurts your eyes.|A dark version of the interface.|Add dark mode: dark grey instead of black, softer text, lighter surfaces for higher layers.|dark theme
Border radius|1|You want corners slightly rounded, not like a pill.|How rounded corners are.|Use a border radius of 4 px for fields, 8 px for cards, and none for tables.|rounded corners,corner radius
Skeuomorphism|2|The calculator looks like a real one, with plastic buttons.|Digital things that imitate real objects.|Use skeuomorphism only for the synth knobs, and keep the menus plain.|skeuomorphic
Glassmorphism|2|Panels are half transparent, and the colorful background behind them is blurred.|A frosted-glass look with blur.|Use glassmorphism only on the player bar, blur 20 px, and keep text contrast at 4.5:1.|frosted glass
Brutalism|2|A raw page with thick borders, basic fonts and no decoration.|A raw, deliberately rough style.|Design the festival page in brutalism: system font, black borders, one yellow, visible grid.|brutalist|neobrutalism
Minimalism|1|Only what is necessary, and nothing more.|A style reduced to the essentials.|Minimalism here means: one font, 2 colors, no icons, no boxes. Structure only through spacing.|minimalist
Editorial layout|2|You want the page to look like a well-made magazine.|A layout inspired by magazines.|Use an editorial layout: large serif title, narrow text column, one full-width photo, small captions.|magazine layout
Bento grid|2|Boxes of different sizes fit together like a lunch box.|A layout of different sized tiles.|Lay out 6 features as a bento grid, with the largest tile for the main one. One column on phones.|bento
Above the fold|1|You want the price visible without scrolling.|What is visible before scrolling.|Put name, price and Buy above the fold at 390x700. Move the story below.|
Iconography|2|Some icons are filled, others thin, and they do not match.|The style and system of icons.|Unify the iconography: one set, 24 px, 1.5 px line, and a text label for less known ones.|icon style|icon set
Baseline alignment|3|The small unit next to the big number sits too high.|Texts of different size sharing one bottom line.|Use baseline alignment for the price and its unit, not centring.|baseline
Visual weight|2|The left side feels heavier than the right.|How strongly an element attracts the eye.|Balance the visual weight: smaller photo on the left, or a darker block on the right.||visual balance
Mood board|1|Before designing, you collect pictures of the feeling you want.|A collection of images that set a direction.|Describe a mood board for a quiet tea brand: 8 images, 5 colors, 2 fonts, 3 things to avoid.|moodboard
Style guide|2|Three people design, each differently, so you want one document with the rules and examples.|Written rules for how things look and read.|Write a one-page style guide from this site: colors, type, spacing, buttons, with a do and a don't.|brand guidelines|design system
`,
frontend: `
Props|1|The same button should have different text each time it is used.|Inputs passed into a component.|Give the button 3 props: label, variant and onClick. Do not add more until needed.|properties
Side effect|2|After the page shows, it should also load data and change the title.|Something a function does outside its return value.|Move the side effect out of rendering, and clean up the timer when the component leaves.|side effects|useeffect
Memoization|3|The same heavy calculation runs with each key press.|Remembering a result for the same inputs.|Add memoization to the filter of 10,000 rows. Measure before and after, and skip it elsewhere.|memoize|usememo
Re-render|2|Typing in one field makes React draw the whole page once more.|Drawing a component again.|Find why typing causes a re-render of the whole table, and move the state closer to the field.|rerender,rerendering
Prop drilling|3|A value goes through six levels that do not use it.|Passing data through layers that do not need it.|Remove the prop drilling of the user through 5 layers, using composition first, and context only if needed.|
Controlled input|2|The value of the field is held by the code, not by the browser.|A field whose value comes from state.|Make amount a controlled input that keeps the raw text while typing, and formats it on blur.|controlled component
Client-side routing|2|The page changes without the white flash of a reload.|Changing pages without a full reload.|Add client-side routing: Back works, scroll position returns, and focus moves to the heading.|client side routing,spa routing
Single-page application|1|The whole site is one page that changes its content.|A site that runs in one loaded page.|Does this blog need a single-page application? Compare with static pages in 3 points, then recommend.|spa
Static site generation|2|Pages are prepared once in advance and then only served.|Building HTML ahead of time.|Use static site generation for the 200 articles, rebuilt when content changes.|ssg,static site
Flexbox|1|You need items in a row with equal gaps, vertically centred.|CSS layout along one line.|Use flexbox for the toolbar: title left, buttons right, wrapping on small screens.|flex
CSS grid|1|You need rows and columns at the same time.|CSS layout in two directions.|Use CSS grid for the gallery: as many 220 px columns as fit, with equal gaps.|css grid layout
Media query|1|Below a certain width the style should change.|CSS rules that depend on the device.|Add a media query to the CSS that puts the filters under the title on screens up to 640 px.|media queries
Container query|3|A card should adapt to the column it is in, not to the screen.|CSS rules that depend on the parent size.|Use a container query so the card is horizontal above 400 px of its own space.|container queries
Specificity|2|Your style does not apply, because another rule is stronger.|Which CSS rule wins.|Fix the specificity problem on .btn without !important. Show which rule wins, and why.|css specificity
Z-index|1|The menu opens behind the picture.|The stacking order of elements.|The menu is behind the video. Find which stacking context traps the z-index, and fix the order there, not with 9999.|stacking order|stacking context
Overflow|1|Long text sticks out of its box.|Content larger than its box.|Handle overflow of long names: wrap to 2 lines, then dots, full name on focus.|text overflow
Event bubbling|2|A click on the button also triggers the click on the whole card.|An event travelling up through parents.|The delete button also opens the card because of event bubbling. Fix it without breaking keyboard use.|bubbling|event propagation
Asynchronous code|2|The program continues, while the answer from the server is still on its way.|Code that waits without blocking the rest.|Rewrite this asynchronous code: run the 3 requests in parallel, and show partial results if one fails.|async|async await,promise
Local storage|1|The chosen theme should stay after closing the browser.|Small data saved in the browser.|Save the theme in local storage. Handle it when it is blocked, and never put tokens there.|localstorage
Service worker|3|You need a script that runs in the browser separately from the page and can answer its network requests.|A browser script that can serve pages offline.|Add a service worker that caches the app shell, and tells the user when a new version is ready.||offline cache
Progressive web app|2|The website should be installable on the phone like an app.|A website that can be installed.|Turn this into a progressive web app: manifest, icons, offline page. List what iPhone does not support.|pwa
Bundle|1|You want a name for the joined JavaScript file that the build tool produces.|The packed code sent to the browser.|Analyse the bundle, list the 5 largest parts, and suggest which to remove or load later.|js bundle|bundler,bundle size
Tree shaking|3|You use one function from a library, but the whole of it is downloaded.|Removing unused code when building.|Check why tree shaking does not work for this library. Use named imports and compare sizes.|dead code elimination
Largest Contentful Paint|3|The main picture appears only after four seconds.|The time until the main content shows.|Bring Largest Contentful Paint under 2.5 s on a slow phone. Start with the main image.|lcp|core web vitals
ARIA label|2|The icon button has no text, so a screen reader says only 'button'.|A text name for assistive technology.|Add an ARIA label to icon-only buttons: "Delete invoice 2041", not just "Delete".|aria-label
Alt text|1|A blind visitor should know what is in the picture.|A description of an image.|Write alt text for these 8 photos: what matters here, under 120 characters, empty for decoration.|alternative text,image description
Error boundary|3|One broken part takes down the whole page.|A wrapper that catches errors of the interface.|Wrap each dashboard panel in an error boundary with a Retry button, and log the error.|error boundaries
Internationalization|2|The app should be in Czech, German and English.|Preparing an app for more languages.|Prepare internationalization: texts in files, plural forms for Czech, dates by locale, no joined sentences.|i18n|localization,l10n
Web component|3|You want one element that works in any framework.|A custom element native to the browser.|Build the rating as a web component with no framework, and with attributes for value and max.|custom element,web components
TypeScript type|2|You describe which fields an object has, so that the editor warns you when one is missing.|A description of the shape of data in code.|Write a TypeScript type for the order. Status is one of 4 values, not any string.|types|typescript
`,
mobile: `
Native app|1|An app made directly for one phone system.|An app built with the tools of the platform.|Do we need a native app, or is a website enough? Decide by camera, offline and notifications.|native
Cross-platform|1|One code should run on both iPhone and Android.|One codebase for several systems.|Choose a cross-platform framework for a 2-person team that knows React. One recommendation and its main risk.|cross platform
Push notification|1|A message appears on the phone even when the app is closed.|A message sent to a device by a server.|Design push notifications: max 2 per week, 3 types with separate switches, each opens the exact screen.|push notifications
Permission prompt|2|The phone itself asks: May the app use your location? What do you call this question?|The system question about access.|Move the location permission prompt to when the user taps "Near me", and explain why first.|permission request,runtime permission
Safe area|2|The button is hidden under the phone's camera cutout or the bottom line.|The part of the screen not covered by system elements.|Respect the safe area on all screens, so the bottom button is above the home line.|safe area insets|notch
Tab bar (mobile)|1|Four icons at the bottom lead to the main parts.|Main navigation at the bottom of an app.|Use a tab bar (mobile) with 4 items and labels. Each keeps its own history.|bottom navigation,bottom nav
Swipe gesture|1|You move the row to the left to delete it.|An action by sliding a finger.|Add a swipe gesture to archive, with Undo, and the same action in the menu.|swipe
Pull to refresh|1|You drag the list down and it loads news.|Refreshing by dragging a list down.|Add pull to refresh to the inbox, with the time of the last update.|pull-to-refresh
Offline-first|3|The app must be fully usable in a cellar without signal, with local data as the normal case.|Working from local data and syncing later.|Design offline-first for the warehouse app: local save, queue, and what happens when two people change one item.|offline first
Background sync|3|The data should be sent when the connection returns, even with the app closed.|Sending data later without the app open.|Add background sync for photos: only on Wi-Fi by default, retry, show how many are waiting.|
Conflict resolution|3|Two phones changed the same record while offline.|Deciding which change wins.|Define conflict resolution per field: notes merge, status takes the later change, amount asks the user.|sync conflict
App lifecycle|2|A call comes in, the app goes to the background, comes back or is closed. You must handle each of these states.|The states an app goes through from start to end.|Handle the app lifecycle: save the draft when leaving, restore it after the system closes the app.|lifecycle
Splash screen|1|A logo shows while the app starts.|The first screen during launch.|Use a splash screen with only the logo and background, no artificial delay.|launch screen
Cold start|2|The first opening takes four seconds.|The slow first start of an app or a cloud function that is not in memory.|Cut the cold start under 1.5 s: measure, then delay everything not needed for the first screen.|startup time
In-app purchase|2|People should pay for the full version inside the app.|A payment through the app store.|Plan an in-app purchase for lifetime access: restore button, price from the store, what works for free.|iap,in app purchase
App store listing|1|You need a name, pictures and a text for the shop with apps.|The page of an app in the store.|Write the app store listing: name to 30 characters, first 2 lines with the benefit, 5 screenshot captions.|store listing,app store page
App store optimization|2|Nobody finds your app when searching in the shop.|Improving how an app is found in the store.|Do app store optimization: 10 search phrases by intent, and which go into title and subtitle.|aso
Beta testing|1|Twenty people should try it before the public release.|Trying an app with a small group before release.|Plan beta testing with 20 people: who, 3 tasks, how they report, and when we stop.|beta test|testflight,closed testing
Crash report|1|The app closes by itself, and you need to know where.|Data about where and why an app failed.|Read this crash report, find the first line from our code, and give the likely cause.|crash log,crash reporting
Battery drain|2|People complain that the phone is empty by noon.|Using too much energy.|Find the cause of the battery drain: location, timers, network. Measure one hour in the background.|power consumption
Biometric login|2|You sign in with a finger or a face.|Sign-in by fingerprint or face.|Add biometric login as an option after the first sign-in, with the PIN as a backup.|biometrics,biometric authentication|face id,fingerprint login
Adaptive icon|3|The app picture is cut badly on some Android phones.|An Android icon in layers that fits different shapes.|Prepare an adaptive icon: 108x108 dp layers, logo inside the central 66x66 dp, solid background, one-color variant.||app icon
Universal link|3|An ordinary web address in an email should open the installed app, or the website if the app is missing.|A web address that opens the installed app. Android calls it an app link.|Set up a universal link for /order/*: the same web address opens our app, or the website when the app is missing.|app link,app links,universal links
Staged rollout|2|The update goes first to one percent of users.|Releasing an update gradually.|Use a staged rollout on Google Play: 1%, 10%, 50%, 100%, a day each. Stop if crashes rise above 0.5%.|phased release,gradual rollout
`,
};
