export interface CodeExample {
  language: string;
  code: string;
  caption?: string;
}

export interface ContentBlock {
  type:
    | "paragraph"
    | "heading"
    | "subheading"
    | "code"
    | "list"
    | "tip"
    | "warning"
    | "info"
    | "diagram"
    | "quiz"
    | "analogy";
  text?: string;
  items?: string[];
  code?: CodeExample;
  diagram?: DiagramData;
  quiz?: QuizData;
}

export interface DiagramData {
  type: "browser-flow" | "html-structure" | "client-server" | "tag-anatomy"| "form-anatomy"  | "page-layout"| "folder-structure" | "css-rule-anatomy"  
    | "box-model" | "positioning"  
    | "flexbox"| "css-grid"          
    | "responsive-breakpoints"| "object-structure"        
    | "localStorage-flow"          
    | "deployment-process"     
    | "project-architecture";   
  title: string;
}

export interface QuizData {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Session {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  icon: string;
  color: string;
  topics: string[];
  content: ContentBlock[];
}

export interface Week {
  id: number;
  title: string;
  description: string;
  sessions: Session[];
  assignment?: {
    title: string;
    description: string;
    requirements: string[];
    bonusChallenge?: string;
  };
}

export const courseData: Week[] = [
  {
    id: 1,
    title: "Introduction & HTML Basics",
    description:
      "Begin your web development journey by understanding how the web works and writing your very first HTML pages.",
    sessions: [
      {
        id: "1-1",
        title: "Session 1",
        subtitle: "Welcome to the Web",
        duration: "90 min",
        icon: "🌐",
        color: "blue",
        topics: [
          "Welcome & course overview",
          "What is the web? (How browsers work)",
          "Server vs Client",
          "Setting up tools (VS Code, browser dev tools)",
          "Your first HTML file",
        ],
        content: [
          {
            type: "heading",
            text: "Welcome to Web Development!",
          },
          {
            type: "paragraph",
            text: "Welcome to the course! Over the coming weeks, you'll go from total beginner to confidently building real websites. This session is all about setting the stage — understanding what the web actually IS, how it works under the hood, and getting your tools ready.",
          },
          {
            type: "subheading",
            text: "🌍 What Is the Web?",
          },
          {
            type: "paragraph",
            text: "The World Wide Web (WWW) is a system of interlinked documents and resources connected by hyperlinks and accessed via the Internet. Think of it as a massive library where every book can reference pages in other books — and you can jump between them instantly.",
          },
          {
            type: "analogy",
            text: "🏛️ Analogy: Think of the Internet as a network of roads, and the Web as the buildings (websites) connected by those roads. Your browser is the car that drives you from place to place.",
          },
          {
            type: "subheading",
            text: "🔄 How Browsers Work",
          },
          {
            type: "paragraph",
            text: "When you type a URL into your browser and press Enter, a fascinating multi-step process happens in milliseconds:",
          },
          {
            type: "diagram",
            diagram: {
              type: "browser-flow",
              title: "The Browser Request Flow",
            },
          },
          {
            type: "list",
            items: [
              "1. DNS Lookup — Your browser translates the domain name (e.g. google.com) into an IP address (like a phone number for servers)",
              "2. TCP Connection — A connection is established between your device and the server",
              "3. HTTP Request — Your browser sends a request: 'Please give me this webpage'",
              "4. Server Response — The server sends back HTML, CSS, and JavaScript files",
              "5. Rendering — The browser reads those files and paints the page on your screen",
            ],
          },
          {
            type: "subheading",
            text: "💻 Client vs Server",
          },
          {
            type: "paragraph",
            text: "One of the most important concepts in web development is the distinction between the CLIENT and the SERVER.",
          },
          {
            type: "diagram",
            diagram: {
              type: "client-server",
              title: "Client-Server Model",
            },
          },
          {
            type: "list",
            items: [
              "CLIENT — This is YOU (your browser). It requests and displays web pages. Client-side code runs in your browser (HTML, CSS, JavaScript).",
              "SERVER — A powerful computer somewhere in the world that stores files and 'serves' them to clients when requested. Server-side code runs on the server (PHP, Python, Node.js, etc.).",
            ],
          },
          {
            type: "tip",
            text: "💡 As a beginner, you'll mostly be writing CLIENT-side code — things the browser reads and displays. You don't need a server to build and test HTML pages locally!",
          },
          {
            type: "subheading",
            text: "🛠️ Setting Up Your Tools",
          },
          {
            type: "paragraph",
            text: "Every craftsperson needs good tools. Here's what you'll need to set up:",
          },
          {
            type: "list",
            items: [
              "VS Code (Visual Studio Code) — A free, powerful code editor by Microsoft. Download at code.visualstudio.com",
              "Recommended Extensions: Install 'Live Server' by Ritwick Dey — it lets you preview your HTML files in real-time",
              "Google Chrome or Firefox — The best browsers for web development because of their built-in developer tools",
              "Browser DevTools — Press F12 (or Cmd+Option+I on Mac) in your browser to open the developer tools panel",
            ],
          },
          {
            type: "info",
            text: "ℹ️ VS Code Tips: Use Ctrl+S (Cmd+S on Mac) to save. The Explorer panel on the left shows your files. The integrated terminal (Ctrl+`) is very useful later on.",
          },
          {
            type: "subheading",
            text: "📄 Your First HTML File",
          },
          {
            type: "paragraph",
            text: "HTML stands for HyperText Markup Language. It's not a programming language — it's a MARKUP language, meaning we use it to 'mark up' content with tags that tell the browser what each piece of content is.",
          },
          {
            type: "paragraph",
            text: "Let's create your very first HTML file! Open VS Code, create a new file called index.html, and type the following:",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Webpage</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my very first webpage. How exciting!</p>
  </body>
</html>`,
              caption:
                "index.html — Save this file and open it in your browser!",
            },
          },
          {
            type: "paragraph",
            text: "To view this file: right-click on it in VS Code and select 'Open with Live Server', OR simply find the file in your computer's file explorer and double-click it to open in your browser.",
          },
          {
            type: "tip",
            text: "💡 Pro Tip: In VS Code, type an exclamation mark '!' on an empty HTML file and press Tab. It will auto-generate a full HTML template for you! This is called an Emmet shortcut.",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the role of the browser in the client-server model?",
              options: [
                "It stores website files permanently",
                "It requests and displays web pages (client)",
                "It runs the backend server code",
                "It manages the DNS lookup only",
              ],
              answer: 1,
              explanation:
                "The browser acts as the CLIENT — it sends requests to servers and then renders/displays the response (HTML, CSS, JS) for the user to see.",
            },
          },
        ],
      },
      {
        id: "1-2",
        title: "Session 2",
        subtitle: "HTML Structure & Text",
        duration: "90 min",
        icon: "📝",
        color: "purple",
        topics: [
          "HTML document structure (<!DOCTYPE>, <html>, <head>, <body>)",
          "Basic tags: headings, paragraphs, line breaks",
          "Text formatting tags (<strong>, <em>, <mark>)",
        ],
        content: [
          {
            type: "heading",
            text: "HTML Structure & Text Formatting",
          },
          {
            type: "paragraph",
            text: "In Session 1, you wrote your first HTML file. Now let's deeply understand WHAT each part means, and learn the core tags for displaying and formatting text on a webpage.",
          },
          {
            type: "subheading",
            text: "🏗️ Anatomy of an HTML Tag",
          },
          {
            type: "paragraph",
            text: "Before we dive into specific tags, let's understand how an HTML tag is structured. Most HTML elements have an opening tag, content, and a closing tag.",
          },
          {
            type: "diagram",
            diagram: {
              type: "tag-anatomy",
              title: "Anatomy of an HTML Tag",
            },
          },
          {
            type: "list",
            items: [
              "Opening Tag — <tagname> — Marks where the element BEGINS",
              "Content — The text or other elements INSIDE the tag",
              "Closing Tag — </tagname> — Marks where the element ENDS (note the forward slash /)",
              "Some tags are self-closing and don't need a closing tag, like <br> and <img>",
            ],
          },
          {
            type: "subheading",
            text: "📋 The HTML Document Structure",
          },
          {
            type: "paragraph",
            text: "Every single HTML page must follow a specific skeleton structure. Think of it as the foundation of a building — everything else sits on top of it.",
          },
          {
            type: "diagram",
            diagram: {
              type: "html-structure",
              title: "HTML Document Structure",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title — Shown in Browser Tab</title>
  </head>
  <body>
    <!-- Everything visible on the page goes here -->
    <h1>This text appears on the page</h1>
  </body>
</html>`,
              caption: "The complete HTML document skeleton",
            },
          },
          {
            type: "list",
            items: [
              "<!DOCTYPE html> — Tells the browser this is an HTML5 document. Always the FIRST line. Not actually a tag — it's a declaration.",
              "<html lang='en'> — The root element. Everything goes inside here. The lang attribute helps screen readers and search engines.",
              "<head> — Contains META information about the page (not visible to users). Includes the title, character set, links to CSS files, etc.",
              "<meta charset='UTF-8'> — Ensures your page can display all characters including special symbols and emojis.",
              "<meta name='viewport'> — Makes your page work correctly on mobile devices (responsive design).",
              "<title> — The text shown in the browser's TAB and in search engine results.",
              "<body> — Everything the user SEES goes here. All visible content lives inside the body tag.",
            ],
          },
          {
            type: "warning",
            text: "⚠️ Common Mistake: Beginners often put visible content inside <head> instead of <body>. Remember: <head> = page settings (invisible), <body> = page content (visible).",
          },
          {
            type: "subheading",
            text: "📰 Heading Tags (h1–h6)",
          },
          {
            type: "paragraph",
            text: "HTML provides six levels of headings, from h1 (most important, largest) to h6 (least important, smallest). These create visual hierarchy on your page — just like a newspaper with big main headlines and smaller sub-headlines.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<h1>Main Page Title (used once per page)</h1>
<h2>Major Section Heading</h2>
<h3>Sub-section Heading</h3>
<h4>Sub-sub-section Heading</h4>
<h5>Smaller Heading</h5>
<h6>Smallest Heading</h6>`,
              caption:
                "All six heading levels — h1 is the largest and most important",
            },
          },
          {
            type: "tip",
            text: "💡 SEO Tip: Only use ONE <h1> per page — it tells search engines (like Google) what your page is primarily about. Use h2 for major sections, h3 for sub-sections, and so on.",
          },
          {
            type: "subheading",
            text: "📄 Paragraph & Line Break Tags",
          },
          {
            type: "paragraph",
            text: "The <p> tag defines a paragraph. Browsers automatically add spacing above and below paragraphs. The <br> tag inserts a single line break without starting a new paragraph.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<p>This is the first paragraph. Browsers automatically
add space between paragraphs, making text easy to read.</p>

<p>This is the second paragraph. Notice the visual gap
between these two paragraphs in the browser.</p>

<p>This line uses a break tag.<br>This text appears on
the next line, but is still in the same paragraph.</p>`,
              caption: "Paragraphs vs line breaks — notice the difference",
            },
          },
          {
            type: "info",
            text: "ℹ️ Note: Adding extra blank lines or spaces in your HTML code does NOT affect what the browser displays. The browser ignores extra whitespace — use <p> and <br> to control spacing.",
          },
          {
            type: "subheading",
            text: "✨ Text Formatting Tags",
          },
          {
            type: "paragraph",
            text: "HTML provides several tags to add meaning and visual formatting to your text. These are inline elements — they work WITHIN a paragraph without breaking to a new line.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<p>
  This is <strong>bold text</strong> using the strong tag.
  Use it for important words or phrases.
</p>

<p>
  This is <em>italic text</em> using the em (emphasis) tag.
  Use it to emphasize words, like book titles or foreign terms.
</p>

<p>
  This is <mark>highlighted text</mark> using the mark tag.
  It appears with a yellow background by default.
</p>

<p>
  You can also <strong><em>combine tags</em></strong> to get
  bold AND italic text at the same time!
</p>

<p>
  Other useful tags: <u>underline</u>, <del>strikethrough</del>,
  <sub>subscript</sub> like H<sub>2</sub>O,
  and <sup>superscript</sup> like x<sup>2</sup>.
</p>`,
              caption:
                "Text formatting tags — all work inline within paragraphs",
            },
          },
          {
            type: "list",
            items: [
              "<strong> — Makes text BOLD. Also signals importance to search engines and screen readers.",
              "<em> — Makes text ITALIC. Also signals emphasis to screen readers.",
              "<mark> — HIGHLIGHTS text with a yellow background (like a highlighter pen).",
              "<u> — UNDERLINES text (use sparingly — users may confuse it with a link).",
              "<del> — Shows text with a STRIKETHROUGH (used for deleted/changed content).",
              "<sub> — SUBSCRIPT text (below the baseline) — useful for chemical formulas.",
              "<sup> — SUPERSCRIPT text (above the baseline) — useful for exponents and footnotes.",
            ],
          },
          {
            type: "subheading",
            text: "📝 HTML Comments",
          },
          {
            type: "paragraph",
            text: "You can add comments to your HTML code — notes for yourself or other developers that the browser completely ignores and never displays.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- This is an HTML comment. The browser ignores this. -->

<h1>Welcome to My Page</h1>

<!-- TODO: Add a navigation menu here later -->

<p>Some content here.</p>

<!-- 
  Multi-line comments work too!
  Use these to explain complex sections of your code.
-->`,
              caption:
                "HTML comments — great for leaving notes in your code",
            },
          },
          {
            type: "subheading",
            text: "🔗 Putting It All Together",
          },
          {
            type: "paragraph",
            text: "Here's a complete HTML page using everything we've covered in Session 2:",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Web Dev Journey</title>
  </head>
  <body>

    <!-- Page Header -->
    <h1>My Web Development Journey</h1>

    <!-- Introduction Section -->
    <h2>Why I'm Learning Web Dev</h2>
    <p>
      I've always been <strong>passionate about technology</strong> and
      I want to build things people can actually use. Web development
      seemed like the <em>perfect starting point</em>.
    </p>

    <!-- My Goals Section -->
    <h2>My Goals</h2>
    <p>
      By the end of this course, I want to:
    </p>
    <p>
      Build my own portfolio website.<br>
      Understand how <mark>HTML, CSS, and JavaScript</mark> work together.<br>
      Land my first web-related project or job.
    </p>

    <!-- Fun Fact -->
    <h3>Fun Fact About Me</h3>
    <p>
      Water is H<sub>2</sub>O and Einstein's famous equation is
      E=mc<sup>2</sup>. I already feel smarter! 😄
    </p>

  </body>
</html>`,
              caption:
                "A complete HTML page using Session 2 concepts",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Which tag should you use ONCE per page to indicate the main topic to search engines?",
              options: ["<title>", "<h2>", "<h1>", "<strong>"],
              answer: 2,
              explanation:
                "<h1> should be used once per page as the main heading. It signals to both users and search engines what the page is primarily about. <title> is in the <head> and shows in the browser tab, but <h1> is the visible main heading on the page.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the difference between <strong> and <em>?",
              options: [
                "<strong> makes text red, <em> makes text blue",
                "<strong> makes text bold (important), <em> makes text italic (emphasized)",
                "<strong> is for headings, <em> is for paragraphs",
                "There is no difference — they do the same thing",
              ],
              answer: 1,
              explanation:
                "<strong> renders text in bold and conveys importance/urgency. <em> renders text in italics and conveys emphasis or stress. Both also carry semantic meaning that helps screen readers and search engines.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "Week 1 Assignment: About Me Page",
      description:
        "Create a simple 'About Me' webpage using only HTML. This page should tell the world a little bit about you!",
      requirements: [
        "Include the full HTML document skeleton (DOCTYPE, html, head, body)",
        "Set an appropriate <title> in the <head>",
        "Use an <h1> for your name as the main heading",
        "Use at least two <h2> headings for different sections (e.g., 'About Me', 'My Hobbies', 'My Goals')",
        "Write at least 3 paragraphs using the <p> tag",
        "Use <strong> to bold at least 2 important words or phrases",
        "Use <em> to italicize at least 1 word or phrase",
        "Use <mark> to highlight something interesting about yourself",
        "Add at least one HTML comment in your code",
        "Use a <br> tag at least once for a line break",
      ],
      bonusChallenge:
        "Add a 'Fun Facts' section using subscript (<sub>) or superscript (<sup>) tags, and experiment with <del> to show something you USED to believe but now know differently!",
    },
  },
  {
    id: 2,
    title: "HTML Content Elements",
    description:
      "Bring your pages to life with links, images, lists, and tables. Learn to connect pages together and structure data meaningfully.",
    sessions: [
      {
        id: "2-1",
        title: "Session 3",
        subtitle: "Links, Images & Lists",
        duration: "90 min",
        icon: "🔗",
        color: "green",
        topics: [
          "Links (<a>) and navigation",
          "Absolute vs relative URLs",
          "Images (<img>) and file paths",
          "Lists (<ul>, <ol>, <li>)",
        ],
        content: [
          {
            type: "heading",
            text: "Links, Images & Lists",
          },
          {
            type: "paragraph",
            text: "So far your pages have only contained text. In this session, we add the elements that make the web feel like the WEB — clickable links that connect pages together, images that bring pages to life, and lists that organize information clearly.",
          },
          {
            type: "subheading",
            text: "🔗 The Anchor Tag (<a>)",
          },
          {
            type: "paragraph",
            text: "The <a> (anchor) tag creates a hyperlink — clickable text or images that take the user to another page, website, or location. The 'link' in HyperText Markup Language is what makes the web a connected 'web' of documents!",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- Link to an external website -->
<a href="https://www.google.com">Visit Google</a>

<!-- Link to another page in your own site -->
<a href="about.html">About Me</a>

<!-- Link that opens in a new browser tab -->
<a href="https://www.wikipedia.org" target="_blank">
  Open Wikipedia in a new tab
</a>

<!-- Link to an email address -->
<a href="mailto:hello@example.com">Send me an email</a>

<!-- Link to a phone number -->
<a href="tel:+15551234567">Call me</a>`,
              caption:
                "Different types of links using the anchor tag",
            },
          },
          {
            type: "list",
            items: [
              "href — The 'hypertext reference' attribute holds the destination URL. This is the most important attribute of the <a> tag.",
              "target='_blank' — Opens the link in a NEW tab/window instead of replacing the current page.",
              "mailto: — Opens the user's email client with a new message to the given address.",
              "tel: — On mobile devices, prompts the user to call the given number.",
            ],
          },
          {
            type: "tip",
            text: "💡 Security Tip: When using target='_blank', also add rel='noopener noreferrer' to protect against a security vulnerability where the new page can gain access to your original page.",
          },
          {
            type: "subheading",
            text: "🌐 Absolute vs Relative URLs",
          },
          {
            type: "paragraph",
            text: "Understanding the difference between absolute and relative URLs is crucial for linking pages and loading images correctly.",
          },
          {
            type: "list",
            items: [
              "Absolute URL — The complete address including https:// and the domain name. Example: https://www.example.com/about.html. Used for linking to OTHER websites.",
              "Relative URL — A path relative to the current file's location. Example: about.html or images/photo.jpg. Used for linking WITHIN your own site.",
              "../  — Goes UP one folder level. Example: ../index.html means 'go up one folder, then find index.html'.",
              "./  — Refers to the CURRENT folder (often optional).",
            ],
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- File in the same folder -->
<a href="contact.html">Contact</a>

<!-- File inside a 'pages' subfolder -->
<a href="pages/services.html">Services</a>

<!-- File one folder UP from current location -->
<a href="../index.html">Back to Home</a>`,
              caption:
                "Relative URLs navigate your project's folder structure",
            },
          },
          {
            type: "warning",
            text: "⚠️ Common Mistake: Spelling or capitalization errors in file paths will break your links. On many servers 'About.html' and 'about.html' are treated as DIFFERENT files. Stay consistent — lowercase is a safe habit.",
          },
          {
            type: "subheading",
            text: "🖼️ The Image Tag (<img>)",
          },
          {
            type: "paragraph",
            text: "The <img> tag embeds an image into your page. Unlike most tags, it is SELF-CLOSING — it has no closing tag and no content between tags. Instead, it uses attributes to know what to display.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- Basic image from a local file -->
<img src="images/cat.jpg" alt="A fluffy orange cat sleeping">

<!-- Image from the internet (absolute URL) -->
<img src="https://example.com/logo.png" alt="Company logo">

<!-- Image with width and height set -->
<img src="profile.jpg" alt="My profile photo" width="200" height="200">`,
              caption:
                "The img tag uses attributes — it has no closing tag",
            },
          },
          {
            type: "list",
            items: [
              "src — The 'source' attribute tells the browser WHERE to find the image (a file path or URL). Required.",
              "alt — 'Alternative text' that describes the image. Shown if the image fails to load, and read aloud by screen readers. Always include it!",
              "width / height — Set the image dimensions in pixels. Helps prevent layout shifts while images load.",
            ],
          },
          {
            type: "tip",
            text: "💡 Accessibility Tip: The alt attribute is ESSENTIAL. Visually impaired users rely on screen readers that read the alt text aloud. It also helps SEO and displays if the image is broken. Never skip it!",
          },
          {
            type: "info",
            text: "ℹ️ Common image formats: JPG (photos), PNG (graphics with transparency), SVG (scalable icons/logos), GIF (simple animations), and WebP (modern, smaller file sizes).",
          },
          {
            type: "subheading",
            text: "📋 Unordered Lists (<ul>)",
          },
          {
            type: "paragraph",
            text: "An unordered list displays items with bullet points. Use it when the ORDER of items doesn't matter — like a shopping list or a list of features.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Oranges</li>
  <li>Strawberries</li>
</ul>`,
              caption:
                "Unordered list — each <li> is a list item with a bullet",
            },
          },
          {
            type: "subheading",
            text: "🔢 Ordered Lists (<ol>)",
          },
          {
            type: "paragraph",
            text: "An ordered list displays items with numbers (or letters). Use it when the ORDER matters — like step-by-step instructions or a ranking.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<ol>
  <li>Preheat the oven to 350°F</li>
  <li>Mix the ingredients in a bowl</li>
  <li>Pour the batter into a pan</li>
  <li>Bake for 30 minutes</li>
</ol>`,
              caption:
                "Ordered list — items are automatically numbered",
            },
          },
          {
            type: "subheading",
            text: "🪆 Nested Lists",
          },
          {
            type: "paragraph",
            text: "You can place a list INSIDE another list's <li> to create sub-items. This creates a hierarchy — perfect for outlines and multi-level menus.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Python</li>
    </ul>
  </li>
</ul>`,
              caption:
                "Nested lists — a list inside a list item creates sub-levels",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Which attribute of the <img> tag describes the image for screen readers and shows if the image fails to load?",
              options: ["src", "title", "alt", "href"],
              answer: 2,
              explanation:
                "The 'alt' (alternative text) attribute describes the image. It is read aloud by screen readers for accessibility, displayed when an image can't load, and helps with SEO. Always include it!",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "You want to link to step-by-step cooking instructions where order matters. Which list should you use?",
              options: [
                "<ul> — unordered list",
                "<ol> — ordered list",
                "<li> — list item",
                "<dl> — description list",
              ],
              answer: 1,
              explanation:
                "Use <ol> (ordered list) when the sequence of items matters, like steps in a recipe. It automatically numbers each item. Use <ul> (unordered list) when order doesn't matter.",
            },
          },
        ],
      },
      {
        id: "2-2",
        title: "Session 4",
        subtitle: "Tables & Semantic HTML",
        duration: "90 min",
        icon: "📊",
        color: "orange",
        topics: [
          "Tables (<table>, <tr>, <td>, <th>)",
          "Table headers, rows, and cells",
          "HTML comments revisited",
          "Semantic meaning of tags",
        ],
        content: [
          {
            type: "heading",
            text: "Tables & Semantic HTML",
          },
          {
            type: "paragraph",
            text: "In this session you'll learn to display data in neat rows and columns using tables, and then explore one of the most important concepts in modern HTML: SEMANTICS — choosing tags based on what content MEANS, not just how it looks.",
          },
          {
            type: "subheading",
            text: "📊 Introduction to Tables",
          },
          {
            type: "paragraph",
            text: "HTML tables display information in a grid of rows and columns — perfect for things like schedules, price lists, and statistics. A table is built from several tags working together.",
          },
          {
            type: "list",
            items: [
              "<table> — The container that wraps the entire table.",
              "<tr> — Table Row. Defines a horizontal row of cells.",
              "<th> — Table Header cell. Bold and centered by default — used for column/row titles.",
              "<td> — Table Data cell. Holds the actual data inside a row.",
            ],
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>City</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>28</td>
    <td>London</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>34</td>
    <td>New York</td>
  </tr>
</table>`,
              caption:
                "A basic table with a header row and two data rows",
            },
          },
          {
            type: "info",
            text: "ℹ️ Think of a table like a spreadsheet: <tr> is a row, and inside each row, every <td> or <th> is a cell in that row. The number of cells in each row should usually match.",
          },
          {
            type: "subheading",
            text: "🏗️ Structured Tables (thead, tbody, tfoot)",
          },
          {
            type: "paragraph",
            text: "For larger tables, you can group rows into a header, body, and footer. This improves readability of your code and is better for accessibility and styling.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<table>
  <thead>
    <tr>
      <th>Product</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Coffee</td>
      <td>$3.50</td>
    </tr>
    <tr>
      <td>Tea</td>
      <td>$2.75</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Total</td>
      <td>$6.25</td>
    </tr>
  </tfoot>
</table>`,
              caption:
                "A semantic table grouped into head, body, and foot sections",
            },
          },
          {
            type: "subheading",
            text: "🔗 Spanning Rows & Columns",
          },
          {
            type: "paragraph",
            text: "Sometimes a cell needs to stretch across multiple columns or rows. The colspan and rowspan attributes let a single cell occupy the space of several.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<table>
  <tr>
    <th colspan="2">Weekly Schedule</th>
  </tr>
  <tr>
    <td>Monday</td>
    <td>Math Class</td>
  </tr>
  <tr>
    <td rowspan="2">Tuesday</td>
    <td>Science Lab</td>
  </tr>
  <tr>
    <td>Art Workshop</td>
  </tr>
</table>`,
              caption:
                "colspan merges cells horizontally; rowspan merges them vertically",
            },
          },
          {
            type: "warning",
            text: "⚠️ Important: Do NOT use tables to lay out your entire page (a common practice in the early web). Tables are ONLY for tabular DATA. For page layout, you'll use CSS later in the course.",
          },
          {
            type: "subheading",
            text: "📝 HTML Comments Revisited",
          },
          {
            type: "paragraph",
            text: "As your tables and pages grow more complex, comments become even more valuable. They help you (and teammates) understand the structure of complicated sections like multi-section tables.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<table>
  <!-- Table header: column titles -->
  <thead>
    <tr>
      <th>Item</th>
      <th>Qty</th>
    </tr>
  </thead>

  <!-- Table body: the actual data rows -->
  <tbody>
    <tr>
      <td>Notebook</td>
      <td>3</td>
    </tr>
  </tbody>
</table>

<!-- TODO: Add a footer row to show the total quantity -->`,
              caption:
                "Comments help label and organize complex structures",
            },
          },
          {
            type: "subheading",
            text: "🧠 What Is Semantic HTML?",
          },
          {
            type: "paragraph",
            text: "SEMANTIC HTML means using tags that describe the MEANING of their content, not just their appearance. For example, a <table> tells the browser 'this is tabular data', and a <strong> tells it 'this content is important'. Semantic tags make your pages more accessible, easier to maintain, and better for search engines.",
          },
          {
            type: "analogy",
            text: "🏷️ Analogy: Imagine moving house with labeled boxes. A box marked 'Kitchen — Plates' (semantic) is far more useful than a plain box marked 'Stuff' (non-semantic). Semantic tags label your content so browsers, search engines, and screen readers know exactly what's inside.",
          },
          {
            type: "subheading",
            text: "🧱 Semantic Layout Tags",
          },
          {
            type: "paragraph",
            text: "HTML5 introduced tags that describe the major regions of a page. Compared to using generic <div> elements for everything, these communicate the PURPOSE of each section.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<header>
  <h1>My Website</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
  </nav>
</header>

<main>
  <article>
    <h2>My First Blog Post</h2>
    <p>This is the main content of the page.</p>
  </article>

  <aside>
    <h3>Related Links</h3>
    <p>Sidebar content goes here.</p>
  </aside>
</main>

<footer>
  <p>© 2024 My Website. All rights reserved.</p>
</footer>`,
              caption:
                "Semantic layout tags describe the role of each page region",
            },
          },
          {
            type: "list",
            items: [
              "<header> — The top section of a page or article, often containing a logo, title, and navigation.",
              "<nav> — A section of navigation links (a menu).",
              "<main> — The dominant, unique content of the page. Use it once per page.",
              "<article> — A self-contained piece of content that could stand alone, like a blog post or news story.",
              "<section> — A thematic grouping of related content, usually with its own heading.",
              "<aside> — Content tangentially related to the main content, like a sidebar.",
              "<footer> — The bottom section, often with copyright, contact info, or links.",
            ],
          },
          {
            type: "tip",
            text: "💡 Best Practice: Reach for a semantic tag first. Only use a generic <div> when no semantic tag fits the content's meaning. Your future self — and screen reader users — will thank you!",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "In a table, what is the difference between <th> and <td>?",
              options: [
                "<th> is a header cell (bold/centered); <td> is a regular data cell",
                "<th> is a table row; <td> is a table column",
                "<th> holds images; <td> holds text",
                "There is no difference",
              ],
              answer: 0,
              explanation:
                "<th> defines a header cell — it's bold and centered by default and labels a column or row. <td> defines a standard data cell that holds the table's actual content.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Why is semantic HTML (like <header>, <nav>, <article>) preferred over using <div> for everything?",
              options: [
                "It makes the page load faster than anything else",
                "It changes the colors of the page automatically",
                "It describes the meaning of content, improving accessibility and SEO",
                "It is required or the page won't display",
              ],
              answer: 2,
              explanation:
                "Semantic tags describe what content MEANS, which helps screen readers, search engines, and other developers understand the page structure. A <div> carries no meaning, while <nav> clearly signals navigation.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "Week 2 Assignment: My Favorites Page",
      description:
        "Build a 'My Favorites' webpage that showcases your favorite things using links, images, lists, and a table. This brings together everything from Week 1 and Week 2!",
      requirements: [
        "Start with the full HTML document skeleton and an appropriate <title>",
        "Use semantic tags: include a <header> with an <h1>, a <main> for content, and a <footer>",
        "Add a <nav> with at least 2 links (they can link to sections or other pages)",
        "Include at least 3 images using <img>, each with a descriptive alt attribute",
        "Use at least one relative URL and one absolute URL among your links/images",
        "Create an unordered list (<ul>) of your favorite hobbies or foods",
        "Create an ordered list (<ol>) ranking your top 5 favorite movies, songs, or books",
        "Build a table with <th> headers and at least 3 rows of data (e.g., favorite games with columns for Name, Genre, and Rating)",
        "Use at least one link that opens in a new tab with target='_blank'",
        "Add HTML comments to label the major sections of your page",
      ],
      bonusChallenge:
        "Add a nested list under one of your list items, and use colspan or rowspan in your table to create a merged title cell. For extra polish, make one of your images clickable by wrapping it inside an <a> tag!",
    },
  },
  {
    id: 3,
    title: "HTML Forms & Semantic HTML",
    description:
      "Collect user input with forms and structure professional, accessible page layouts using semantic HTML5 elements.",
    sessions: [
      {
        id: "3-1",
        title: "Session 5",
        subtitle: "HTML Forms",
        duration: "90 min",
        icon: "📋",
        color: "pink",
        topics: [
          "HTML Forms (<form>, <input>, <label>)",
          "Input types (text, email, password, radio, checkbox)",
          "Labels and accessibility",
          "Buttons and submitting forms",
        ],
        content: [
          {
            type: "heading",
            text: "HTML Forms",
          },
          {
            type: "paragraph",
            text: "Until now, your pages have only DISPLAYED information to users. Forms flip this around — they let users send information TO you. Every login screen, search bar, contact form, and checkout page is built with HTML forms. This session teaches you how to collect user input.",
          },
          {
            type: "subheading",
            text: "📋 The <form> Element",
          },
          {
            type: "paragraph",
            text: "The <form> element is a container that wraps all the input fields, labels, and buttons that belong together. When the user submits, the form gathers all the input values and sends them off to be processed.",
          },
          {
            type: "diagram",
            diagram: {
              type: "form-anatomy",
              title: "Anatomy of an HTML Form",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<form action="/submit" method="post">
  <!-- Form fields go here -->
  <label for="username">Username:</label>
  <input type="text" id="username" name="username">

  <button type="submit">Sign Up</button>
</form>`,
              caption:
                "A basic form with the action and method attributes",
            },
          },
          {
            type: "list",
            items: [
              "action — The URL where the form data is SENT when submitted (handled by a server).",
              "method — HOW the data is sent: 'get' (appends data to the URL, good for searches) or 'post' (sends data in the request body, good for sensitive data like passwords).",
            ],
          },
          {
            type: "info",
            text: "ℹ️ As a beginner focusing on the frontend, you may not have a server to receive the data yet. That's fine — you can still build forms and learn their structure. We'll connect them to real backends later in the course.",
          },
          {
            type: "subheading",
            text: "⌨️ The <input> Element",
          },
          {
            type: "paragraph",
            text: "The <input> element is the workhorse of forms. It's SELF-CLOSING (no closing tag), and its 'type' attribute completely changes its behavior and appearance — from a text box to a checkbox to a date picker.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- Single-line text -->
<input type="text" name="fullname" placeholder="Enter your name">

<!-- Email (validates the @ format) -->
<input type="email" name="email" placeholder="you@example.com">

<!-- Password (hides characters as dots) -->
<input type="password" name="password">

<!-- Number (only accepts numeric input) -->
<input type="number" name="age" min="0" max="120">

<!-- Date picker -->
<input type="date" name="birthday">

<!-- Color picker -->
<input type="color" name="favcolor">`,
              caption:
                "Different input types created by changing the 'type' attribute",
            },
          },
          {
            type: "list",
            items: [
              "type — Determines the kind of input (text, email, password, number, date, color, etc.).",
              "name — The KEY used to identify this field's data when the form is submitted. Essential — without it, the data isn't sent!",
              "placeholder — Light grey hint text shown inside the field before the user types.",
              "value — The pre-filled or default value of the field.",
              "required — Makes the field mandatory; the form won't submit until it's filled.",
            ],
          },
          {
            type: "subheading",
            text: "🏷️ Labels & Accessibility",
          },
          {
            type: "paragraph",
            text: "The <label> element provides a text description for an input. Linking a label to its input is a critical accessibility practice — and it also lets users click the label to focus the field.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- The 'for' attribute matches the input's 'id' -->
<label for="email">Email Address:</label>
<input type="email" id="email" name="email">

<!-- Alternative: wrap the input inside the label -->
<label>
  Phone Number:
  <input type="tel" name="phone">
</label>`,
              caption:
                "Two ways to associate a label with its input",
            },
          },
          {
            type: "tip",
            text: "💡 Accessibility Tip: Always pair an <input> with a <label>. Screen readers announce the label when the field is focused, so visually impaired users know what to type. The 'for' attribute must match the input's 'id'.",
          },
          {
            type: "subheading",
            text: "🔘 Radio Buttons",
          },
          {
            type: "paragraph",
            text: "Radio buttons let the user pick ONE option from a group. The trick: all radio buttons in the same group must share the SAME 'name' attribute — that's what makes them mutually exclusive.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<p>Choose your plan:</p>

<input type="radio" id="free" name="plan" value="free">
<label for="free">Free</label>

<input type="radio" id="pro" name="plan" value="pro">
<label for="pro">Pro</label>

<input type="radio" id="enterprise" name="plan" value="enterprise">
<label for="enterprise">Enterprise</label>`,
              caption:
                "Radio buttons share a 'name' so only one can be selected",
            },
          },
          {
            type: "subheading",
            text: "☑️ Checkboxes",
          },
          {
            type: "paragraph",
            text: "Checkboxes let the user select ZERO, ONE, or MANY options. Unlike radio buttons, each checkbox works independently — even within a group.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<p>Select your interests:</p>

<input type="checkbox" id="coding" name="interests" value="coding">
<label for="coding">Coding</label>

<input type="checkbox" id="design" name="interests" value="design">
<label for="design">Design</label>

<input type="checkbox" id="music" name="interests" value="music" checked>
<label for="music">Music</label>`,
              caption:
                "Checkboxes allow multiple selections; 'checked' pre-selects one",
            },
          },
          {
            type: "warning",
            text: "⚠️ Radio vs Checkbox: Use RADIO buttons when only ONE choice is allowed (e.g., gender, payment plan). Use CHECKBOXES when MULTIPLE choices are allowed (e.g., hobbies, toppings). Mixing them up confuses users!",
          },
          {
            type: "subheading",
            text: "📝 Other Useful Form Elements",
          },
          {
            type: "paragraph",
            text: "Beyond <input>, two other elements are essential: <textarea> for multi-line text, and <select> for dropdown menus.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- Multi-line text area -->
<label for="message">Your Message:</label>
<textarea id="message" name="message" rows="4"
  placeholder="Type your message here..."></textarea>

<!-- Dropdown menu -->
<label for="country">Country:</label>
<select id="country" name="country">
  <option value="">-- Select --</option>
  <option value="us">United States</option>
  <option value="uk">United Kingdom</option>
  <option value="ca">Canada</option>
</select>`,
              caption:
                "Textareas for long text and selects for dropdown choices",
            },
          },
          {
            type: "subheading",
            text: "🚀 Buttons & Submitting",
          },
          {
            type: "paragraph",
            text: "A form needs a way to be submitted. The <button> element (or an input of type 'submit') triggers the form's action. Buttons come in a few useful types.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- Submits the form -->
<button type="submit">Send</button>

<!-- Resets all fields to their default values -->
<button type="reset">Clear Form</button>

<!-- A generic button (does nothing until JavaScript is added) -->
<button type="button">Click Me</button>

<!-- The classic input version of a submit button -->
<input type="submit" value="Submit">`,
              caption:
                "The three button types: submit, reset, and button",
            },
          },
          {
            type: "subheading",
            text: "🔗 A Complete Contact Form",
          },
          {
            type: "paragraph",
            text: "Here's everything from Session 5 combined into a real, working contact form:",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<form action="/contact" method="post">

  <!-- Name field -->
  <label for="name">Full Name:</label>
  <input type="text" id="name" name="name" required>

  <!-- Email field -->
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>

  <!-- Subject dropdown -->
  <label for="subject">Subject:</label>
  <select id="subject" name="subject">
    <option value="general">General Inquiry</option>
    <option value="support">Support</option>
    <option value="feedback">Feedback</option>
  </select>

  <!-- Contact preference (radio - pick one) -->
  <p>Preferred contact method:</p>
  <input type="radio" id="byemail" name="contact" value="email">
  <label for="byemail">Email</label>
  <input type="radio" id="byphone" name="contact" value="phone">
  <label for="byphone">Phone</label>

  <!-- Newsletter (checkbox - optional) -->
  <input type="checkbox" id="newsletter" name="newsletter">
  <label for="newsletter">Subscribe to our newsletter</label>

  <!-- Message -->
  <label for="msg">Message:</label>
  <textarea id="msg" name="msg" rows="5" required></textarea>

  <!-- Submit -->
  <button type="submit">Send Message</button>

</form>`,
              caption:
                "A complete contact form using Session 5 concepts",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What must be true for a group of radio buttons so that only ONE can be selected at a time?",
              options: [
                "They must all have the same 'id'",
                "They must all have the same 'name'",
                "They must all have type='checkbox'",
                "They must be wrapped in a <select>",
              ],
              answer: 1,
              explanation:
                "Radio buttons become mutually exclusive when they share the same 'name' attribute. The browser treats them as one group, so selecting one automatically deselects the others.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the purpose of the 'for' attribute on a <label>?",
              options: [
                "It sets the label's font size",
                "It links the label to an input whose 'id' matches its value",
                "It marks the field as required",
                "It determines where the form is submitted",
              ],
              answer: 1,
              explanation:
                "The 'for' attribute associates a label with an input by matching the input's 'id'. This improves accessibility (screen readers announce the label) and lets users click the label to focus the input.",
            },
          },
        ],
      },
      {
        id: "3-2",
        title: "Session 6",
        subtitle: "Semantic HTML & Layout",
        duration: "90 min",
        icon: "🧱",
        color: "teal",
        topics: [
          "Semantic HTML5 elements (<header>, <nav>, <main>, <section>, <article>, <footer>)",
          "<div> and <span> — generic containers",
          "Block vs inline elements",
          "Structuring a real webpage layout",
        ],
        content: [
          {
            type: "heading",
            text: "Semantic HTML & Page Layout",
          },
          {
            type: "paragraph",
            text: "You met a few semantic tags in Week 2. Now we'll master them and learn how to combine them into a complete, professional webpage layout. By the end, you'll understand how every real website organizes its structure.",
          },
          {
            type: "subheading",
            text: "🧠 Why Semantics Matter",
          },
          {
            type: "paragraph",
            text: "Semantic HTML uses tags that describe the MEANING of content rather than just its appearance. A <nav> says 'these are navigation links'; a <footer> says 'this is the bottom of the page'. This meaning is invisible to the eye but invaluable to search engines, screen readers, and fellow developers.",
          },
          {
            type: "analogy",
            text: "🏢 Analogy: A semantic webpage is like a well-organized office building with clearly labeled floors — Reception (header), Directory (nav), Offices (main content), and Mailroom (footer). A non-semantic page made entirely of <div>s is like a building where every room is an unlabeled grey box. You can still work there, but good luck finding anything!",
          },
          {
            type: "subheading",
            text: "🗺️ The Semantic Page Layout",
          },
          {
            type: "paragraph",
            text: "A typical webpage is divided into recognizable regions. HTML5 gives us a dedicated tag for each one, creating a clear map of the page.",
          },
          {
            type: "diagram",
            diagram: {
              type: "page-layout",
              title: "Semantic Webpage Layout",
            },
          },
          {
            type: "list",
            items: [
              "<header> — The top region, usually with the site logo, title, and main navigation.",
              "<nav> — A container for navigation menus/links.",
              "<main> — The central, unique content of the page. Only ONE per page.",
              "<section> — A thematic grouping of content, typically with its own heading.",
              "<article> — A self-contained, reusable piece of content (a blog post, news story, product card).",
              "<aside> — Secondary content like sidebars, ads, or related links.",
              "<footer> — The bottom region with copyright, contact info, and secondary links.",
            ],
          },
          {
            type: "subheading",
            text: "📑 Section vs Article — What's the Difference?",
          },
          {
            type: "paragraph",
            text: "Beginners often confuse <section> and <article>. Here's the simplest way to decide:",
          },
          {
            type: "list",
            items: [
              "<article> — Use it if the content makes sense on its OWN and could be distributed independently (a blog post, a comment, a product listing). Ask: 'Could this be syndicated to another site?'",
              "<section> — Use it to group RELATED content within a page that belongs together thematically (a 'Features' section, an 'About' section). It's usually part of a larger whole.",
            ],
          },
          {
            type: "info",
            text: "ℹ️ Rule of thumb: An <article> can contain <section>s, and a <section> can contain <article>s. For example, a 'Latest News' <section> might contain several news <article>s.",
          },
          {
            type: "subheading",
            text: "📦 Generic Containers: <div> and <span>",
          },
          {
            type: "paragraph",
            text: "Sometimes no semantic tag fits — you just need a plain container to group elements (often for styling with CSS later). That's what <div> and <span> are for. They carry NO semantic meaning.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- div: a BLOCK-level generic container -->
<div class="card">
  <h3>Product Name</h3>
  <p>Product description goes here.</p>
</div>

<!-- span: an INLINE generic container -->
<p>
  The total price is
  <span class="price">$49.99</span>
  today only!
</p>`,
              caption:
                "div groups blocks; span targets inline pieces of text",
            },
          },
          {
            type: "list",
            items: [
              "<div> — A BLOCK-level container. It takes up the full width available and stacks vertically. Use it to group larger chunks of content.",
              "<span> — An INLINE container. It flows within a line of text and only takes up as much width as its content. Use it to style or target a small piece of text.",
            ],
          },
          {
            type: "tip",
            text: "💡 Best Practice: Always prefer a semantic tag (<nav>, <article>, etc.) when one fits the meaning. Only fall back to <div> or <span> when you genuinely need a neutral container with no inherent meaning.",
          },
          {
            type: "subheading",
            text: "📐 Block vs Inline Elements",
          },
          {
            type: "paragraph",
            text: "Every HTML element is either BLOCK-level or INLINE by default — this controls how it sits on the page.",
          },
          {
            type: "list",
            items: [
              "Block-level elements — Start on a NEW line and stretch the full available width. Examples: <div>, <p>, <h1>–<h6>, <section>, <header>, <ul>, <li>.",
              "Inline elements — Flow WITHIN a line and take only as much width as needed. Examples: <span>, <a>, <strong>, <em>, <img>.",
            ],
          },
          {
            type: "subheading",
            text: "🏗️ Building a Complete Page Layout",
          },
          {
            type: "paragraph",
            text: "Let's assemble everything into a full, semantic webpage structure — the kind that powers real websites:",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechBlog — Home</title>
  </head>
  <body>

    <!-- Site header with navigation -->
    <header>
      <h1>TechBlog</h1>
      <nav>
        <a href="index.html">Home</a>
        <a href="articles.html">Articles</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>

    <!-- Main unique content -->
    <main>

      <!-- A section grouping featured articles -->
      <section>
        <h2>Latest Articles</h2>

        <article>
          <h3>Getting Started with HTML</h3>
          <p>Published on Jan 5, 2024</p>
          <p>HTML is the backbone of every website...</p>
          <a href="post1.html">Read more</a>
        </article>

        <article>
          <h3>Understanding Semantic Tags</h3>
          <p>Published on Jan 12, 2024</p>
          <p>Semantic HTML makes your pages more accessible...</p>
          <a href="post2.html">Read more</a>
        </article>
      </section>

      <!-- Sidebar with related info -->
      <aside>
        <h3>About the Author</h3>
        <p>Hi! I'm a developer sharing what I learn.</p>
      </aside>

    </main>

    <!-- Site footer -->
    <footer>
      <p>© 2024 TechBlog. All rights reserved.</p>
      <p>
        <a href="privacy.html">Privacy</a> |
        <a href="terms.html">Terms</a>
      </p>
    </footer>

  </body>
</html>`,
              caption:
                "A complete, professionally structured semantic webpage",
            },
          },
          {
            type: "warning",
            text: "⚠️ Don't overuse <div>! A page made entirely of <div>s (sometimes called 'div soup') is hard to read, bad for accessibility, and weak for SEO. Reach for semantic tags first.",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Which element should you use for a self-contained blog post that could be republished elsewhere?",
              options: ["<section>", "<div>", "<article>", "<aside>"],
              answer: 2,
              explanation:
                "<article> is designed for self-contained content that makes sense on its own and could be distributed independently — like a blog post, news story, or comment. <section> groups related content within a page, and <div> carries no meaning.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the key difference between a <div> and a <span>?",
              options: [
                "<div> is inline, <span> is block-level",
                "<div> is block-level (full width, new line); <span> is inline (flows within text)",
                "<div> has semantic meaning, <span> does not",
                "<span> can only contain images",
              ],
              answer: 1,
              explanation:
                "<div> is a block-level container — it starts on a new line and spans the full available width, used to group larger chunks. <span> is inline — it flows within a line of text and is used to target small inline pieces. Neither carries semantic meaning.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "Week 3 Assignment: Structured Personal Website",
      description:
        "Build a complete, well-structured webpage for a personal brand, small business, or fan site using semantic HTML and a working contact form. This is your biggest build yet!",
      requirements: [
        "Use the full HTML skeleton with an appropriate <title>",
        "Include a <header> containing the site name (<h1>) and a <nav> with at least 3 links",
        "Wrap your primary content in a single <main> element",
        "Include at least TWO <section> elements, each with its own <h2> heading",
        "Use at least one <article> for a self-contained piece of content (e.g., a blog post or review)",
        "Add an <aside> for secondary/related information (e.g., a bio or related links)",
        "Build a working contact <form> with at least: a text input, an email input, a <textarea>, and a submit button",
        "Pair every form field with a properly linked <label> (using matching 'for' and 'id')",
        "Include at least one group of radio buttons OR checkboxes in your form",
        "Finish with a <footer> containing copyright text and at least 2 links",
        "Add HTML comments to label each major region of the page",
      ],
      bonusChallenge:
        "Add a <select> dropdown and a 'required' attribute to your form's key fields. Then use <div> and <span> thoughtfully (NOT as replacements for semantic tags) to group a 'card' of content and to highlight an inline piece of text — and explain in a comment why a semantic tag wouldn't fit there.",
    },
  },
  {
    id: 4,
    title: "HTML Review & Mini Project",
    description:
      "Consolidate everything you've learned, avoid common pitfalls, organize your files like a pro, and build your first complete multi-page website.",
    sessions: [
      {
        id: "4-1",
        title: "Session 7",
        subtitle: "HTML Review & File Structure",
        duration: "90 min",
        icon: "🔁",
        color: "indigo",
        topics: [
          "Review of all HTML concepts (Weeks 1–3)",
          "Common beginner mistakes & how to fix them",
          "File and folder structure for websites",
          "Naming conventions & linking between pages",
        ],
        content: [
          {
            type: "heading",
            text: "HTML Review & File Structure",
          },
          {
            type: "paragraph",
            text: "Congratulations — you've reached the final week of Month 1! Before you build your first complete website, let's tie everything together. This session reviews every major concept from Weeks 1–3, highlights the mistakes beginners make most often, and teaches you how to organize a real project's files.",
          },
          {
            type: "subheading",
            text: "🗂️ The Big Picture — What You've Learned",
          },
          {
            type: "paragraph",
            text: "In just three weeks, you've gone from zero to a solid foundation in HTML. Here's a recap of the core toolkit you now have:",
          },
          {
            type: "list",
            items: [
              "Week 1 — How the web works (client/server), the HTML document skeleton, headings, paragraphs, and text formatting.",
              "Week 2 — Links (<a>), images (<img>), lists (<ul>/<ol>), and tables (<table>).",
              "Week 3 — Forms (<form>, <input>, <label>) and semantic layout (<header>, <nav>, <main>, <section>, <article>, <footer>).",
            ],
          },
          {
            type: "subheading",
            text: "📋 Quick Reference — Essential Tags",
          },
          {
            type: "paragraph",
            text: "Keep this cheat sheet handy. These are the tags you'll use in almost every project:",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- STRUCTURE -->
<!DOCTYPE html>          <!-- HTML5 declaration -->
<html lang="en">         <!-- Root element -->
<head>                   <!-- Page settings (invisible) -->
<body>                   <!-- Visible content -->

<!-- TEXT -->
<h1> to <h6>             <!-- Headings -->
<p>                      <!-- Paragraph -->
<strong> <em> <mark>     <!-- Bold, italic, highlight -->

<!-- CONTENT -->
<a href="...">           <!-- Link -->
<img src="..." alt="..."> <!-- Image -->
<ul> <ol> <li>           <!-- Lists -->
<table> <tr> <th> <td>   <!-- Tables -->

<!-- FORMS -->
<form> <input> <label>   <!-- Form basics -->
<textarea> <select>      <!-- Long text & dropdowns -->
<button>                 <!-- Submit/reset/button -->

<!-- SEMANTIC LAYOUT -->
<header> <nav> <main>    <!-- Top regions -->
<section> <article>      <!-- Content groupings -->
<aside> <footer>         <!-- Sidebar & bottom -->`,
              caption:
                "Your HTML cheat sheet — the tags you'll use most often",
            },
          },
          {
            type: "subheading",
            text: "🐛 Common Beginner Mistakes",
          },
          {
            type: "paragraph",
            text: "Everyone makes these mistakes at first! Recognizing them early will save you hours of frustration. Let's look at the most common ones and how to fix them.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- ❌ MISTAKE 1: Forgetting the closing tag -->
<p>This paragraph never closes...
<p>...so the browser gets confused.

<!-- ✅ FIX: Always close your tags -->
<p>This paragraph closes properly.</p>
<p>Now the browser is happy.</p>`,
              caption:
                "Mistake 1 — unclosed tags",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- ❌ MISTAKE 2: Improperly nested tags -->
<strong><em>Wrong nesting order</strong></em>

<!-- ✅ FIX: Close tags in REVERSE order they were opened -->
<strong><em>Correct nesting order</em></strong>`,
              caption:
                "Mistake 2 — overlapping/incorrectly nested tags",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- ❌ MISTAKE 3: Missing alt text on images -->
<img src="photo.jpg">

<!-- ✅ FIX: Always describe the image -->
<img src="photo.jpg" alt="A sunset over the mountains">`,
              caption:
                "Mistake 3 — missing alt attributes hurt accessibility",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- ❌ MISTAKE 4: Wrong file path (broken link/image) -->
<a href="About.HTML">About</a>
<img src="Images/Photo.JPG" alt="Photo">

<!-- ✅ FIX: Match capitalization exactly; use lowercase -->
<a href="about.html">About</a>
<img src="images/photo.jpg" alt="Photo">`,
              caption:
                "Mistake 4 — file paths are case-sensitive on many servers",
            },
          },
          {
            type: "warning",
            text: "⚠️ Other frequent mistakes: putting visible content in <head> instead of <body>, using a heading tag just to make text big (use it for STRUCTURE, not size), forgetting the 'name' attribute on form inputs, and skipping the <label> on form fields.",
          },
          {
            type: "tip",
            text: "💡 Debugging Tip: When something looks wrong, open your browser DevTools (F12) and inspect the element. The 'Elements' tab shows your live HTML — unclosed or misnested tags often appear highlighted or in an unexpected place.",
          },
          {
            type: "subheading",
            text: "📁 Why File Structure Matters",
          },
          {
            type: "paragraph",
            text: "Until now you may have worked with a single file. Real websites have MANY files — multiple pages, images, and later CSS and JavaScript. Organizing them into a clear folder structure keeps your project manageable and your links working.",
          },
          {
            type: "analogy",
            text: "🗄️ Analogy: A project folder is like a filing cabinet. You wouldn't dump every document into one giant pile — you'd use labeled drawers and folders. Keeping images in an 'images' folder and pages organized logically means you (and others) can always find things fast.",
          },
          {
            type: "diagram",
            diagram: {
              type: "folder-structure",
              title: "A Well-Organized Project Folder",
            },
          },
          {
            type: "code",
            code: {
              language: "text",
              code: `my-website/
├── index.html          ← Home page (the entry point)
├── about.html          ← About page
├── contact.html        ← Contact page
│
├── images/             ← All images go in here
│   ├── logo.png
│   ├── profile.jpg
│   └── hero.jpg
│
└── css/                ← Stylesheets (coming in Month 2!)
    └── style.css`,
              caption:
                "A typical multi-page website folder structure",
            },
          },
          {
            type: "list",
            items: [
              "index.html — Always name your home page 'index.html'. Browsers and servers automatically open this file by default when someone visits your site.",
              "images/ — A dedicated folder keeps your media organized and separate from your pages.",
              "css/ — A folder for stylesheets (you'll fill this in Month 2 when you learn CSS).",
              "Lowercase, no spaces — Name files in lowercase with hyphens-instead-of-spaces (e.g., 'about-me.html', not 'About Me.html').",
            ],
          },
          {
            type: "subheading",
            text: "🔗 Linking Between Pages",
          },
          {
            type: "paragraph",
            text: "With multiple pages, your navigation links connect them together using relative URLs. Here's the navigation you'd reuse on every page of a 3-page site:",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<nav>
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="contact.html">Contact</a>
</nav>

<!-- Linking to an image inside the images folder -->
<img src="images/profile.jpg" alt="My profile photo">

<!-- If a page were inside a subfolder, go UP one level: -->
<!-- <a href="../index.html">Home</a> -->`,
              caption:
                "Relative links tie your multi-page site together",
            },
          },
          {
            type: "info",
            text: "ℹ️ Consistency is key: Use the SAME navigation menu on every page so visitors can move around easily. Copy-paste the same <header>/<nav> block into each HTML file (in Month 2+ you'll learn tools that avoid this repetition).",
          },
          {
            type: "subheading",
            text: "💬 Q&A — Frequently Asked Questions",
          },
          {
            type: "list",
            items: [
              "Q: Do I need a server to test my site? — A: No! For HTML you can just double-click the file or use VS Code's Live Server extension.",
              "Q: Why doesn't my image show up? — A: 99% of the time it's a wrong file path or a capitalization mismatch in the filename. Double-check both.",
              "Q: Can I use spaces in file names? — A: Avoid them. Use hyphens instead (my-page.html) to prevent broken links.",
              "Q: How do I make my site look nicer? — A: That's CSS, coming in Month 2! HTML is the structure; CSS is the styling.",
              "Q: Why use semantic tags if <div> works too? — A: Semantics help accessibility, SEO, and make your code far easier to read and maintain.",
            ],
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What should you name your website's home page, and why?",
              options: [
                "home.html — because it's the home page",
                "main.html — because it's the main page",
                "index.html — because browsers/servers open it by default",
                "start.html — because it's where you start",
              ],
              answer: 2,
              explanation:
                "The home page should be named 'index.html'. Web servers and browsers automatically look for and open 'index.html' as the default page for a folder, so visiting the site root loads it without needing to type the filename.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Your image won't display. What is the MOST likely cause?",
              options: [
                "The image is too large in file size",
                "An incorrect file path or capitalization mismatch in the filename",
                "You forgot to add a <title> tag",
                "The image needs a closing </img> tag",
              ],
              answer: 1,
              explanation:
                "The most common cause of a broken image is an incorrect 'src' file path — often a typo or a capitalization mismatch (e.g., 'Photo.JPG' vs 'photo.jpg'). File paths are case-sensitive on many servers, so match the filename exactly.",
            },
          },
        ],
      },
      {
        id: "4-2",
        title: "Session 8",
        subtitle: "Mini Project: Multi-Page Website",
        duration: "90 min",
        icon: "🚀",
        color: "red",
        topics: [
          "Planning a multi-page website",
          "Building Home, About, and Contact pages",
          "Consistent navigation across pages",
          "Testing, reviewing, and delivering your project",
        ],
        content: [
          {
            type: "heading",
            text: "Mini Project: Your First Multi-Page Website",
          },
          {
            type: "paragraph",
            text: "This is it — the Month 1 milestone! In this session you'll combine EVERYTHING you've learned to build a complete, three-page personal website using only HTML. This is a real, portfolio-worthy project that proves you can structure and link a multi-page site.",
          },
          {
            type: "subheading",
            text: "🎯 The Goal",
          },
          {
            type: "paragraph",
            text: "You'll build a personal website with three linked pages: a Home page, an About page, and a Contact page. Each page will use semantic HTML, share the same navigation, and link to the others.",
          },
          {
            type: "list",
            items: [
              "🏠 Home (index.html) — A welcoming landing page introducing who you are.",
              "👤 About (about.html) — More detail about your background, skills, and interests.",
              "✉️ Contact (contact.html) — A contact form and ways to reach you.",
            ],
          },
          {
            type: "subheading",
            text: "📝 Step 1 — Plan & Set Up Your Folder",
          },
          {
            type: "paragraph",
            text: "Before writing code, set up a clean folder structure. Create a project folder and the files/folders you'll need:",
          },
          {
            type: "code",
            code: {
              language: "text",
              code: `my-portfolio/
├── index.html        ← Home page
├── about.html        ← About page
├── contact.html      ← Contact page
└── images/           ← Your photos/graphics
    └── profile.jpg`,
              caption:
                "Set up this folder structure before you start coding",
            },
          },
          {
            type: "tip",
            text: "💡 Build smart: Create ONE page completely first (including the shared header/nav/footer). Once it's perfect, copy it to create the other two pages and just change the <main> content. This keeps your navigation and structure consistent.",
          },
          {
            type: "subheading",
            text: "🏠 Step 2 — Build the Home Page (index.html)",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alex Rivera — Home</title>
  </head>
  <body>

    <!-- Shared header & navigation (same on every page) -->
    <header>
      <h1>Alex Rivera</h1>
      <nav>
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>

    <main>
      <section>
        <h2>Welcome to My Website! 👋</h2>
        <img src="images/profile.jpg" alt="Photo of Alex Rivera">
        <p>
          Hi, I'm <strong>Alex</strong>, an aspiring web developer
          learning to build websites from scratch. This is my very
          first multi-page site, built with pure HTML!
        </p>
      </section>

      <section>
        <h2>What You'll Find Here</h2>
        <ul>
          <li>Learn more about me on the <a href="about.html">About</a> page</li>
          <li>Get in touch via my <a href="contact.html">Contact</a> page</li>
        </ul>
      </section>
    </main>

    <!-- Shared footer (same on every page) -->
    <footer>
      <p>© 2024 Alex Rivera. Built with HTML.</p>
    </footer>

  </body>
</html>`,
              caption:
                "index.html — the home page with shared header, nav, and footer",
            },
          },
          {
            type: "subheading",
            text: "👤 Step 3 — Build the About Page (about.html)",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alex Rivera — About</title>
  </head>
  <body>

    <header>
      <h1>Alex Rivera</h1>
      <nav>
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>

    <main>
      <section>
        <h2>About Me</h2>
        <p>
          I'm passionate about <em>technology</em> and love building
          things. I started learning web development to turn my ideas
          into real, working websites.
        </p>
      </section>

      <section>
        <h2>My Skills</h2>
        <ul>
          <li>HTML structure & semantics</li>
          <li>Building forms and tables</li>
          <li>Organizing multi-page websites</li>
        </ul>
      </section>

      <section>
        <h2>My Learning Journey</h2>
        <ol>
          <li>Learned how the web works</li>
          <li>Mastered HTML structure & text</li>
          <li>Added links, images, and lists</li>
          <li>Built forms and semantic layouts</li>
        </ol>
      </section>
    </main>

    <footer>
      <p>© 2024 Alex Rivera. Built with HTML.</p>
    </footer>

  </body>
</html>`,
              caption:
                "about.html — note the identical header/nav/footer",
            },
          },
          {
            type: "subheading",
            text: "✉️ Step 4 — Build the Contact Page (contact.html)",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alex Rivera — Contact</title>
  </head>
  <body>

    <header>
      <h1>Alex Rivera</h1>
      <nav>
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
    </header>

    <main>
      <section>
        <h2>Get In Touch</h2>
        <p>Have a question or want to work together? Send me a message!</p>

        <form action="/submit" method="post">
          <label for="name">Name:</label>
          <input type="text" id="name" name="name" required>

          <label for="email">Email:</label>
          <input type="email" id="email" name="email" required>

          <label for="message">Message:</label>
          <textarea id="message" name="message" rows="5" required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>

      <section>
        <h2>Other Ways to Reach Me</h2>
        <ul>
          <li>Email: <a href="mailto:alex@example.com">alex@example.com</a></li>
          <li>Find me online on social media!</li>
        </ul>
      </section>
    </main>

    <footer>
      <p>© 2024 Alex Rivera. Built with HTML.</p>
    </footer>

  </body>
</html>`,
              caption:
                "contact.html — includes a working contact form",
            },
          },
          {
            type: "subheading",
            text: "✅ Step 5 — Test & Review",
          },
          {
            type: "paragraph",
            text: "A great developer always tests their work. Before you call the project done, run through this checklist:",
          },
          {
            type: "list",
            items: [
              "Click EVERY navigation link on EVERY page — do they all go to the right place?",
              "Does your profile image load correctly (check the file path and capitalization)?",
              "Is the header, nav, and footer IDENTICAL on all three pages?",
              "Does each page have a unique, descriptive <title>?",
              "Are all your tags properly closed and nested?",
              "Does every <img> have an alt attribute, and every form field a <label>?",
              "Open DevTools (F12) — are there any errors or warnings?",
            ],
          },
          {
            type: "tip",
            text: "💡 Test like a user: Open index.html in your browser and try to navigate your whole site using ONLY the links — never the browser's back button or address bar. If you can reach every page and return home, your navigation works!",
          },
          {
            type: "warning",
            text: "⚠️ Before you deliver: Make sure ALL your files are in the SAME folder structure you planned. If you move files around, your relative links and image paths may break. Keep images in the images/ folder!",
          },
          {
            type: "subheading",
            text: "🎉 You Did It!",
          },
          {
            type: "paragraph",
            text: "If you've completed this project, you've reached the Month 1 Milestone — a real, three-page website built entirely from your own HTML. This is a genuine accomplishment and the foundation for everything to come. In Month 2, you'll learn CSS and transform these plain pages into beautiful, styled designs!",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Why should the header, navigation, and footer be identical on all three pages of your site?",
              options: [
                "It's required by HTML rules or the site won't work",
                "It gives users a consistent experience and reliable navigation across the site",
                "It makes the files smaller",
                "It automatically improves the page's colors",
              ],
              answer: 1,
              explanation:
                "Consistent header, navigation, and footer give visitors a predictable, professional experience — they always know where the menu is and how to move around. It's a key principle of good web design (and later you'll learn tools to avoid copy-pasting them).",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the best final step before delivering your multi-page website?",
              options: [
                "Add as many colors as possible",
                "Delete the images folder to save space",
                "Test every link and image, and verify the folder structure is intact",
                "Rename index.html to home.html",
              ],
              answer: 2,
              explanation:
                "Always test thoroughly before delivering: click every link, confirm every image loads, check the titles, validate your tags, and make sure your files/folders are organized as planned so no relative paths break.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "🎯 Month 1 Milestone: 3-Page HTML Website",
      description:
        "Deliver a complete, three-page personal website built entirely with HTML. This capstone project brings together every concept from Month 1 — structure, text, links, images, lists, tables, forms, and semantic layout.",
      requirements: [
        "Create an organized project folder with an 'images' subfolder for your media",
        "Build THREE linked pages: index.html (Home), about.html (About), and contact.html (Contact)",
        "Name your home page 'index.html' and use lowercase, hyphenated file names",
        "Give each page a unique, descriptive <title> in the <head>",
        "Use semantic structure on every page: <header>, <nav>, <main>, and <footer>",
        "Include an IDENTICAL navigation menu (<nav>) on all three pages, linking them together with relative URLs",
        "Use at least TWO <section> elements with <h2> headings on each page",
        "Include at least one image (with a proper alt attribute) loaded from the images/ folder",
        "Use at least one ordered list (<ol>) and one unordered list (<ul>) across the site",
        "Build a working contact form on contact.html with labeled inputs (name, email, message) and a submit button",
        "Add HTML comments to label major regions, and ensure all tags are properly closed and nested",
        "Test the site: every link works, every image loads, and you can navigate the whole site using only the links",
      ],
      bonusChallenge:
        "Add a fourth page (e.g., a 'Projects' or 'Gallery' page) featuring a <table> of your work or a grid of images, and include it in your navigation. For an extra challenge, add an <aside> with related links on one page and enhance your contact form with radio buttons or a <select> dropdown — then write a short comment explaining your folder structure choices.",
    },
  },
{
    id: 5,
    title: "CSS Basics",
    description:
      "Welcome to Month 2! Bring your plain HTML pages to life with CSS — colors, fonts, backgrounds, and the all-important box model that controls spacing and sizing.",
    sessions: [
      {
        id: "5-1",
        title: "Session 9",
        subtitle: "Introduction to CSS",
        duration: "90 min",
        icon: "🎨",
        color: "blue",
        topics: [
          "What is CSS? Inline, internal & external stylesheets",
          "CSS syntax: selectors, properties, values",
          "Selectors (element, class, ID)",
          "Colors, backgrounds, and fonts",
        ],
        content: [
          {
            type: "heading",
            text: "Introduction to CSS",
          },
          {
            type: "paragraph",
            text: "Welcome to Month 2! Your HTML pages so far have been functional but plain. CSS (Cascading Style Sheets) is the language that controls how your pages LOOK — colors, fonts, spacing, layouts, and animations. If HTML is the skeleton of a webpage, CSS is its skin, clothing, and style.",
          },
          {
            type: "analogy",
            text: "🏠 Analogy: Think of building a house. HTML is the structure — walls, doors, rooms. CSS is the interior design — the paint colors, furniture placement, lighting, and decor. The same house (HTML) can look completely different depending on its styling (CSS)!",
          },
          {
            type: "subheading",
            text: "🎨 What Is CSS?",
          },
          {
            type: "paragraph",
            text: "CSS stands for Cascading Style Sheets. It describes how HTML elements should be displayed. The word 'Cascading' refers to how styles flow down and combine, with rules following a specific order of priority (we'll explore this more later).",
          },
          {
            type: "subheading",
            text: "📥 Three Ways to Add CSS",
          },
          {
            type: "paragraph",
            text: "There are three ways to apply CSS to your HTML. Understanding when to use each is important.",
          },
          {
            type: "diagram",
            diagram: {
              type: "css-rule-anatomy",
              title: "Three Ways to Add CSS",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- 1. INLINE CSS: in the element's style attribute -->
<p style="color: red; font-size: 18px;">Red text</p>

<!-- 2. INTERNAL CSS: in a <style> tag inside <head> -->
<head>
  <style>
    p {
      color: blue;
      font-size: 18px;
    }
  </style>
</head>

<!-- 3. EXTERNAL CSS: linked from a separate .css file -->
<head>
  <link rel="stylesheet" href="css/style.css">
</head>`,
              caption:
                "The three methods of applying CSS to HTML",
            },
          },
          {
            type: "list",
            items: [
              "Inline CSS — Added directly to an element via the 'style' attribute. Quick for tiny tweaks, but hard to maintain. Avoid for real projects.",
              "Internal CSS — Placed in a <style> tag in the <head>. Good for a single page, but doesn't share across multiple pages.",
              "External CSS — Written in a separate .css file and linked with <link>. The BEST practice — one stylesheet can style your entire multi-page website.",
            ],
          },
          {
            type: "tip",
            text: "💡 Best Practice: Use EXTERNAL stylesheets for nearly everything. One style.css file can control all the pages of your Month 1 website, and changing one line updates every page at once. That's the power of 'separation of concerns' — HTML for structure, CSS for style.",
          },
          {
            type: "subheading",
            text: "✍️ CSS Syntax — Anatomy of a Rule",
          },
          {
            type: "paragraph",
            text: "Every CSS rule follows the same pattern: a SELECTOR (what to style) followed by one or more DECLARATIONS (how to style it) inside curly braces. Each declaration is a PROPERTY and a VALUE, separated by a colon and ending with a semicolon.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `selector {
  property: value;
  property: value;
}

/* A real example: */
h1 {
  color: navy;
  font-size: 32px;
  text-align: center;
}`,
              caption:
                "CSS rule structure — selector, property, value",
            },
          },
          {
            type: "list",
            items: [
              "Selector — Targets WHICH element(s) to style (e.g., h1, .button, #header).",
              "Property — WHAT aspect to change (e.g., color, font-size, background).",
              "Value — The setting for that property (e.g., navy, 32px, center).",
              "Declaration — A property-value pair ending with a semicolon (;).",
              "Curly braces { } — Wrap all the declarations for a selector.",
            ],
          },
          {
            type: "warning",
            text: "⚠️ Don't forget the semicolon! Each declaration must end with a semicolon (;). Forgetting one is the #1 cause of CSS that 'mysteriously' stops working. Also, CSS comments use /* ... */ — NOT the HTML <!-- ... --> style.",
          },
          {
            type: "subheading",
            text: "🎯 CSS Selectors — Element, Class, and ID",
          },
          {
            type: "paragraph",
            text: "Selectors are how you target the elements you want to style. The three fundamental selectors are the element, class, and ID selectors.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ELEMENT selector: targets ALL elements of a type */
p {
  color: gray;
}

/* CLASS selector: targets elements with class="..." */
/* Reusable — use on MANY elements. Starts with a dot (.) */
.highlight {
  background-color: yellow;
}

/* ID selector: targets ONE unique element with id="..." */
/* Unique — use on ONE element. Starts with a hash (#) */
#main-title {
  font-size: 40px;
}`,
              caption:
                "The three core selectors: element, class (.), and ID (#)",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- The HTML these selectors target: -->

<h1 id="main-title">My Big Title</h1>

<p>This is a normal gray paragraph.</p>

<p class="highlight">This paragraph has a yellow background.</p>

<span class="highlight">This span is highlighted too!</span>`,
              caption:
                "Classes can be reused; IDs should be unique per page",
            },
          },
          {
            type: "list",
            items: [
              "Element selector (p) — Styles ALL elements of that type. No symbol needed.",
              "Class selector (.highlight) — Styles any element with that class. REUSABLE across many elements. Written with a leading dot.",
              "ID selector (#main-title) — Styles ONE unique element. Each ID should appear only ONCE per page. Written with a leading hash.",
            ],
          },
          {
            type: "tip",
            text: "💡 Class vs ID: Prefer CLASSES for styling — they're reusable and flexible. Use IDs sparingly (often for JavaScript hooks or page anchors). A good rule: 'classes for styling, IDs for unique identification.'",
          },
          {
            type: "subheading",
            text: "🌈 Colors in CSS",
          },
          {
            type: "paragraph",
            text: "CSS offers several ways to specify colors. You'll encounter all of these in real projects.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `p {
  /* 1. Named colors (140+ built-in names) */
  color: tomato;

  /* 2. HEX codes (# followed by 6 hex digits) */
  color: #ff6347;

  /* 3. RGB (red, green, blue: 0–255) */
  color: rgb(255, 99, 71);

  /* 4. RGBA (RGB + alpha/opacity: 0–1) */
  color: rgba(255, 99, 71, 0.5);

  /* 5. HSL (hue, saturation, lightness) */
  color: hsl(9, 100%, 64%);
}`,
              caption:
                "Five ways to specify colors in CSS",
            },
          },
          {
            type: "info",
            text: "ℹ️ HEX codes are the most common in professional work. #ff0000 is pure red, #00ff00 pure green, #0000ff pure blue. The shorthand #f00 also works for repeated pairs. Designers often share colors as HEX values.",
          },
          {
            type: "subheading",
            text: "🖼️ Backgrounds",
          },
          {
            type: "paragraph",
            text: "The background properties let you set colors and images behind your content.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `body {
  /* Solid background color */
  background-color: #f0f0f0;
}

.hero {
  /* Background image */
  background-image: url("images/hero.jpg");
  background-size: cover;      /* fill the element */
  background-position: center; /* center the image */
  background-repeat: no-repeat;/* don't tile it */
}

.banner {
  /* Shorthand: combine multiple values in one line */
  background: #333 url("images/pattern.png") no-repeat center;
}`,
              caption:
                "Background color, image, and shorthand properties",
            },
          },
          {
            type: "subheading",
            text: "🔤 Fonts & Text Styling",
          },
          {
            type: "paragraph",
            text: "Typography is a huge part of design. CSS gives you fine control over how text looks.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `body {
  /* Font family with fallbacks (if one isn't available) */
  font-family: "Helvetica Neue", Arial, sans-serif;

  font-size: 16px;        /* Text size */
  font-weight: normal;    /* normal, bold, or 100–900 */
  font-style: italic;     /* normal or italic */
  line-height: 1.6;       /* Space between lines */
  letter-spacing: 0.5px;  /* Space between letters */
}

h1 {
  text-align: center;     /* left, right, center, justify */
  text-decoration: underline; /* underline, none, line-through */
  text-transform: uppercase;  /* uppercase, lowercase, capitalize */
  color: #2c3e50;
}`,
              caption:
                "Common font and text styling properties",
            },
          },
          {
            type: "info",
            text: "ℹ️ Font stacks & web fonts: Always provide fallback fonts (e.g., 'Arial, sans-serif') in case the first isn't installed on the user's device. Later you'll learn to load custom fonts from Google Fonts for unlimited typography choices.",
          },
          {
            type: "subheading",
            text: "🔗 Putting It Together",
          },
          {
            type: "paragraph",
            text: "Here's a complete example: an HTML file linked to an external stylesheet that uses selectors, colors, backgrounds, and fonts.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* style.css */

body {
  background-color: #f4f4f4;
  font-family: Arial, sans-serif;
  color: #333;
  line-height: 1.6;
}

#main-title {
  color: #2c3e50;
  text-align: center;
  font-size: 36px;
}

.highlight {
  background-color: #fff3cd;
  font-weight: bold;
}

p {
  font-size: 16px;
}`,
              caption:
                "style.css — a complete external stylesheet",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Which method of adding CSS is the BEST practice for styling a multi-page website?",
              options: [
                "Inline CSS in each element's style attribute",
                "Internal CSS in a <style> tag on each page",
                "External CSS in a separate .css file linked to each page",
                "Writing CSS directly in the <body>",
              ],
              answer: 2,
              explanation:
                "External CSS is best practice. One .css file can be linked to every page of your site, so a single change updates all pages at once. It keeps structure (HTML) and style (CSS) separate and your code maintainable.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What symbol begins a CLASS selector, and what symbol begins an ID selector?",
              options: [
                "Class uses #, ID uses .",
                "Class uses ., ID uses #",
                "Both use .",
                "Class uses @, ID uses #",
              ],
              answer: 1,
              explanation:
                "A class selector starts with a dot (e.g., .highlight) and is reusable across many elements. An ID selector starts with a hash (e.g., #main-title) and should target one unique element per page.",
            },
          },
        ],
      },
      {
        id: "5-2",
        title: "Session 10",
        subtitle: "The Box Model & Sizing",
        duration: "90 min",
        icon: "📦",
        color: "purple",
        topics: [
          "The Box Model (content, padding, border, margin)",
          "Width, height, and overflow",
          "box-sizing: border-box",
          "CSS units (px, %, em, rem)",
        ],
        content: [
          {
            type: "heading",
            text: "The Box Model & Sizing",
          },
          {
            type: "paragraph",
            text: "This session covers one of the MOST important concepts in all of CSS: the Box Model. Understanding it is the key to controlling spacing, sizing, and layout. Once it 'clicks', CSS will make a lot more sense!",
          },
          {
            type: "subheading",
            text: "📦 Everything Is a Box",
          },
          {
            type: "paragraph",
            text: "In CSS, every single HTML element is represented as a rectangular BOX. Even circular-looking things are boxes underneath. Each box has four layers, from the inside out: content, padding, border, and margin.",
          },
          {
            type: "diagram",
            diagram: {
              type: "box-model",
              title: "The CSS Box Model",
            },
          },
          {
            type: "analogy",
            text: "🎁 Analogy: Think of a framed photo being mailed. The CONTENT is the photo itself. The PADDING is the matting/space around the photo inside the frame. The BORDER is the frame. The MARGIN is the empty space in the shipping box around the frame, keeping it away from other items.",
          },
          {
            type: "list",
            items: [
              "Content — The actual text, image, or other content. Its size is set by width and height.",
              "Padding — Space BETWEEN the content and the border (inside the box). Padding takes on the background color.",
              "Border — A line around the padding and content. Has width, style, and color.",
              "Margin — Space OUTSIDE the border, pushing other elements away. Margins are always transparent.",
            ],
          },
          {
            type: "subheading",
            text: "📏 Padding — Inner Spacing",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.box {
  /* All four sides at once */
  padding: 20px;

  /* Individual sides */
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 10px;
  padding-left: 20px;

  /* Shorthand: top right bottom left (clockwise) */
  padding: 10px 20px 10px 20px;

  /* Shorthand: vertical horizontal */
  padding: 10px 20px;
}`,
              caption:
                "Padding adds space inside the element, around its content",
            },
          },
          {
            type: "subheading",
            text: "🖼️ Border — The Outline",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.box {
  /* Shorthand: width style color */
  border: 2px solid #333;

  /* Individual properties */
  border-width: 2px;
  border-style: solid;  /* solid, dashed, dotted, double */
  border-color: #333;

  /* Just one side */
  border-bottom: 3px solid red;

  /* Rounded corners! */
  border-radius: 8px;

  /* A perfect circle (on a square element) */
  border-radius: 50%;
}`,
              caption:
                "Borders with styles, individual sides, and rounded corners",
            },
          },
          {
            type: "subheading",
            text: "↔️ Margin — Outer Spacing",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.box {
  /* All four sides */
  margin: 20px;

  /* Shorthand: top right bottom left */
  margin: 10px 20px 30px 40px;

  /* Center a block element horizontally! */
  margin: 0 auto;

  /* Individual sides */
  margin-top: 20px;
  margin-bottom: 40px;
}`,
              caption:
                "Margins create space between elements; 'margin: 0 auto' centers a box",
            },
          },
          {
            type: "tip",
            text: "💡 Centering Trick: 'margin: 0 auto;' horizontally centers a block element that has a set width. The 'auto' tells the browser to split the leftover horizontal space equally on both sides. You'll use this constantly!",
          },
          {
            type: "subheading",
            text: "📐 Width, Height & Overflow",
          },
          {
            type: "paragraph",
            text: "You control the size of the content box with width and height. The overflow property decides what happens when content is too big to fit.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.box {
  width: 300px;
  height: 200px;

  /* Limits — useful for responsive design */
  max-width: 100%;   /* Never wider than its container */
  min-height: 100px; /* Never shorter than 100px */

  /* What happens when content overflows the box? */
  overflow: visible; /* Default — content spills out */
  overflow: hidden;  /* Extra content is clipped/hidden */
  overflow: scroll;  /* Always show scrollbars */
  overflow: auto;    /* Scrollbars appear only when needed */
}`,
              caption:
                "Sizing properties and overflow behavior",
            },
          },
          {
            type: "info",
            text: "ℹ️ max-width: 100% is a responsive design hero — it ensures an element (like an image) never grows wider than its container, preventing horizontal scrolling on small screens.",
          },
          {
            type: "subheading",
            text: "🧮 The Box Model Sizing Gotcha",
          },
          {
            type: "paragraph",
            text: "Here's something that confuses every beginner: by DEFAULT, padding and border are ADDED to the width you set. So a box with width: 300px, padding: 20px, and a 2px border is actually 344px wide! (300 + 20 + 20 + 2 + 2)",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* The fix: box-sizing: border-box */
/* Now width INCLUDES padding and border */

* {
  box-sizing: border-box;
}

.box {
  width: 300px;     /* This stays exactly 300px... */
  padding: 20px;    /* ...even with padding... */
  border: 2px solid;/* ...and border included! */
}`,
              caption:
                "box-sizing: border-box makes sizing intuitive",
            },
          },
          {
            type: "tip",
            text: "💡 Pro Move: Add '* { box-sizing: border-box; }' at the top of EVERY stylesheet. The * is the universal selector (targets everything). This makes widths predictable and is considered an essential modern CSS reset.",
          },
          {
            type: "subheading",
            text: "📊 CSS Units — px, %, em, rem",
          },
          {
            type: "paragraph",
            text: "CSS measurements come in two flavors: ABSOLUTE units (fixed size) and RELATIVE units (scale based on something else). Choosing the right unit matters for responsive, accessible design.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.examples {
  /* px — pixels. Absolute, fixed size. Precise. */
  font-size: 16px;

  /* % — relative to the PARENT element's size */
  width: 50%;

  /* em — relative to the element's OWN font-size */
  /* (or the parent's, for font-size itself) */
  padding: 2em;  /* 2 × the current font size */

  /* rem — relative to the ROOT (<html>) font-size */
  /* The most predictable relative unit! */
  font-size: 1.5rem; /* 1.5 × root font size (usually 24px) */
}`,
              caption:
                "The four most common CSS units and what they relate to",
            },
          },
          {
            type: "list",
            items: [
              "px (pixels) — Absolute and fixed. Great precision but doesn't scale with user preferences.",
              "% (percent) — Relative to the PARENT element. Excellent for flexible widths and layouts.",
              "em — Relative to the element's own font-size. Compounds when nested (can be tricky).",
              "rem — Relative to the ROOT html font-size. Predictable and consistent — great for font sizes and spacing.",
            ],
          },
          {
            type: "info",
            text: "ℹ️ Modern recommendation: Use 'rem' for font sizes and spacing (it respects user accessibility settings and scales consistently), '%' or other relative units for layout widths, and 'px' for things that should never scale (like fine borders).",
          },
          {
            type: "subheading",
            text: "🔗 A Complete Card Example",
          },
          {
            type: "paragraph",
            text: "Let's combine the box model and units to build a styled 'card' — a common UI component:",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `* {
  box-sizing: border-box;
}

.card {
  width: 300px;
  margin: 20px auto;        /* center it, with vertical spacing */
  padding: 1.5rem;          /* inner spacing */
  border: 1px solid #ddd;   /* subtle border */
  border-radius: 8px;       /* rounded corners */
  background-color: #fff;
  overflow: hidden;         /* clip anything that spills out */
}

.card h2 {
  margin-top: 0;
  font-size: 1.5rem;
  color: #2c3e50;
}

.card p {
  font-size: 1rem;
  line-height: 1.6;
  color: #555;
}`,
              caption:
                "A reusable card component using the box model and rem units",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "In the box model, what is the difference between padding and margin?",
              options: [
                "Padding is space OUTSIDE the border; margin is space INSIDE",
                "Padding is space INSIDE the border (around content); margin is space OUTSIDE the border (between elements)",
                "They are the same thing",
                "Padding adds a border; margin removes it",
              ],
              answer: 1,
              explanation:
                "Padding is the inner spacing between an element's content and its border — it takes on the background color. Margin is the outer spacing outside the border that pushes other elements away — it's always transparent.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Why do developers commonly add '* { box-sizing: border-box; }' to their stylesheets?",
              options: [
                "It makes all text bold",
                "It makes an element's set width include its padding and border, so sizing is predictable",
                "It removes all margins from the page",
                "It centers every element automatically",
              ],
              answer: 1,
              explanation:
                "With the default 'content-box', padding and border are ADDED on top of the width you set, making boxes larger than expected. 'border-box' includes padding and border within the declared width, so a 300px box stays 300px wide — much more intuitive.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "Week 5 Assignment: Style Your Website with CSS",
      description:
        "Take the 3-page HTML website you built in Month 1 and bring it to life with CSS! You'll create an external stylesheet that applies colors, fonts, backgrounds, and box-model spacing across all your pages.",
      requirements: [
        "Create an external stylesheet (e.g., css/style.css) and link it to all three pages with <link>",
        "Add '* { box-sizing: border-box; }' at the top of your stylesheet",
        "Set a background color (or image) and a base font-family on the <body>",
        "Use at least one ELEMENT selector, one CLASS selector, and one ID selector",
        "Style your headings with custom colors and text-align",
        "Apply padding and margin to create comfortable spacing around your content",
        "Add a border with border-radius to at least one element (e.g., a card, image, or section)",
        "Use at least two different color formats (e.g., a HEX code and an rgb/rgba value)",
        "Set line-height on your body text for better readability",
        "Use at least one relative unit (rem, em, or %) somewhere in your styles",
        "Make sure the SAME stylesheet styles all three pages consistently",
      ],
      bonusChallenge:
        "Center your main content using 'margin: 0 auto' with a max-width to create a clean, readable column layout. Then build a styled 'card' component (with padding, border, border-radius, and a background) and use it to present a piece of content on one of your pages. For extra credit, add a background image with background-size: cover to your home page's header.",
    },
  },
{
    id: 6,
    title: "CSS Layout & Positioning",
    description:
      "Master how elements flow, stack, and position on the page. Learn the display and position properties, then unlock modern layouts with Flexbox.",
    sessions: [
      {
        id: "6-1",
        title: "Session 11",
        subtitle: "Display & Positioning",
        duration: "90 min",
        icon: "📐",
        color: "green",
        topics: [
          "The display property (block, inline, inline-block, none)",
          "Positioning (static, relative, absolute, fixed, sticky)",
          "Top, right, bottom, left offsets",
          "Z-index and stacking order",
        ],
        content: [
          {
            type: "heading",
            text: "Display & Positioning",
          },
          {
            type: "paragraph",
            text: "Now that you understand the box model, it's time to control HOW those boxes flow and sit on the page. This session covers the 'display' property — which controls how elements behave in the document flow — and the 'position' property, which lets you place elements precisely.",
          },
          {
            type: "subheading",
            text: "🔲 The Display Property",
          },
          {
            type: "paragraph",
            text: "Every element has a default display behavior. The 'display' property lets you change it, fundamentally altering how the element sits relative to others.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* BLOCK: starts on a new line, takes full width */
/* (default for div, p, h1, section, etc.) */
.block {
  display: block;
}

/* INLINE: flows within text, ignores width/height */
/* (default for span, a, strong, em) */
.inline {
  display: inline;
}

/* INLINE-BLOCK: flows inline BUT respects width/height */
/* Best of both worlds! */
.inline-block {
  display: inline-block;
  width: 100px;
  height: 50px;
}

/* NONE: removes the element completely (no space left) */
.hidden {
  display: none;
}`,
              caption:
                "The four core display values",
            },
          },
          {
            type: "list",
            items: [
              "block — Starts on a new line and stretches the full available width. You CAN set width/height. (div, p, h1–h6, section)",
              "inline — Flows within a line of text. Width/height are IGNORED, and top/bottom margins don't apply. (span, a, strong)",
              "inline-block — Flows inline like text, but DOES respect width, height, and all margins/padding. Great for buttons and nav items.",
              "none — Completely removes the element from the page — it takes up NO space (unlike visibility: hidden, which leaves an empty gap).",
            ],
          },
          {
            type: "warning",
            text: "⚠️ display: none vs visibility: hidden — 'display: none' removes the element entirely (no leftover space). 'visibility: hidden' hides it but LEAVES its empty space behind. Choose based on whether you want the gap to remain.",
          },
          {
            type: "subheading",
            text: "📌 The Position Property",
          },
          {
            type: "paragraph",
            text: "The 'position' property controls how an element is placed in the document. Combined with the offset properties (top, right, bottom, left), it gives you precise control over placement.",
          },
          {
            type: "diagram",
            diagram: {
              type: "positioning",
              title: "CSS Positioning Types",
            },
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* STATIC: the default. Normal document flow. */
/* Offsets (top/left/etc.) have NO effect. */
.static {
  position: static;
}

/* RELATIVE: positioned relative to its NORMAL spot. */
/* Offsets nudge it, but its original space is kept. */
.relative {
  position: relative;
  top: 20px;
  left: 30px;
}

/* ABSOLUTE: removed from flow, positioned relative to */
/* the nearest POSITIONED ancestor (or the page). */
.absolute {
  position: absolute;
  top: 0;
  right: 0;
}

/* FIXED: stays put relative to the BROWSER WINDOW, */
/* even while scrolling (great for sticky headers). */
.fixed {
  position: fixed;
  bottom: 20px;
  right: 20px;
}

/* STICKY: acts normal until you scroll past it, */
/* then it 'sticks' in place. */
.sticky {
  position: sticky;
  top: 0;
}`,
              caption:
                "The five position values and their offsets",
            },
          },
          {
            type: "list",
            items: [
              "static — The default. The element sits in normal flow; offsets are ignored.",
              "relative — Positioned relative to where it WOULD normally be. Its original space is preserved. Often used as an anchor for absolute children.",
              "absolute — Removed from normal flow and positioned relative to its nearest POSITIONED ancestor (an ancestor with position other than static).",
              "fixed — Positioned relative to the browser viewport; stays in place when scrolling. Perfect for sticky navbars and 'back to top' buttons.",
              "sticky — A hybrid: behaves like 'relative' until a scroll threshold is hit, then behaves like 'fixed'. Great for sticky section headers.",
            ],
          },
          {
            type: "tip",
            text: "💡 The Relative + Absolute Combo: A very common pattern is setting a parent to 'position: relative' and a child to 'position: absolute'. The child then positions itself relative to that parent — perfect for badges, tooltips, and overlay captions.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!-- A 'NEW' badge on a product card -->
<div class="card">
  <span class="badge">NEW</span>
  <h3>Product Name</h3>
</div>

<style>
  .card {
    position: relative;  /* anchor for the badge */
    padding: 20px;
    border: 1px solid #ddd;
  }
  .badge {
    position: absolute;  /* positioned to the card */
    top: 10px;
    right: 10px;
    background: red;
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
  }
</style>`,
              caption:
                "The relative-parent / absolute-child pattern in action",
            },
          },
          {
            type: "subheading",
            text: "🗂️ Z-Index & Stacking Order",
          },
          {
            type: "paragraph",
            text: "When positioned elements overlap, which one appears on top? That's controlled by 'z-index'. Think of it as the layering of papers on a desk — a higher z-index sits on top of a lower one.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.behind {
  position: absolute;
  z-index: 1;   /* lower = further back */
}

.in-front {
  position: absolute;
  z-index: 10;  /* higher = closer to the viewer */
}

/* A modal overlay that must sit above everything */
.modal {
  position: fixed;
  z-index: 1000;
}`,
              caption:
                "Higher z-index values stack on top of lower ones",
            },
          },
          {
            type: "info",
            text: "ℹ️ Z-index only works on POSITIONED elements (anything that isn't position: static). If z-index 'isn't working', the most common reason is that you forgot to set a position value on the element.",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the key difference between 'display: inline' and 'display: inline-block'?",
              options: [
                "There is no difference",
                "inline ignores width/height; inline-block flows inline but DOES respect width/height",
                "inline-block always starts on a new line",
                "inline removes the element from the page",
              ],
              answer: 1,
              explanation:
                "Both flow within a line like text, but 'inline' ignores width and height settings, while 'inline-block' respects them. This makes inline-block ideal for elements like buttons or nav items that need sizing but should sit side by side.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "You want a navigation bar that stays at the top of the screen even when the user scrolls. Which position value is the simplest choice?",
              options: [
                "position: static",
                "position: relative",
                "position: absolute",
                "position: fixed (or sticky)",
              ],
              answer: 3,
              explanation:
                "'position: fixed' pins the element relative to the browser viewport so it stays put while scrolling — ideal for a persistent navbar. 'position: sticky' with 'top: 0' is another popular choice that sticks once you scroll to it.",
            },
          },
        ],
      },
      {
        id: "6-2",
        title: "Session 12",
        subtitle: "Flexbox Layout",
        duration: "90 min",
        icon: "🧰",
        color: "orange",
        topics: [
          "Flexbox: flex container vs flex items",
          "Main axis & cross axis",
          "justify-content, align-items, flex-wrap, gap",
          "Building navigation bars with Flexbox",
        ],
        content: [
          {
            type: "heading",
            text: "Flexbox Layout",
          },
          {
            type: "paragraph",
            text: "Flexbox (the Flexible Box Layout) is a modern CSS layout system that makes it EASY to arrange elements in rows or columns, distribute space, and align items — tasks that were painful with older techniques. It's one of the most important tools in modern web development.",
          },
          {
            type: "analogy",
            text: "📚 Analogy: Think of a flex container as a bookshelf and the flex items as books. You can decide whether the books stand in a row or stack in a column, how to space them out (tightly packed, evenly spread), and whether they align to the top, middle, or bottom of the shelf — all with a few simple properties.",
          },
          {
            type: "subheading",
            text: "🧰 Flex Container vs Flex Items",
          },
          {
            type: "paragraph",
            text: "Flexbox has two parts: the CONTAINER (the parent you apply display: flex to) and the ITEMS (its direct children). You control the layout mostly from the container.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* Turn an element into a flex container */
.container {
  display: flex;
}

/* Its DIRECT children automatically become flex items */`,
              caption:
                "One line — display: flex — activates Flexbox on the children",
            },
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<div class="container">
  <div class="item">1</div>  <!-- flex item -->
  <div class="item">2</div>  <!-- flex item -->
  <div class="item">3</div>  <!-- flex item -->
</div>`,
              caption:
                "The container's direct children become flex items",
            },
          },
          {
            type: "subheading",
            text: "🧭 Main Axis & Cross Axis",
          },
          {
            type: "paragraph",
            text: "Flexbox works along two axes. Understanding them is the key to mastering alignment. The MAIN axis runs in the direction of flex-direction; the CROSS axis runs perpendicular to it.",
          },
          {
            type: "diagram",
            diagram: {
              type: "flexbox",
              title: "Flexbox Main Axis & Cross Axis",
            },
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.container {
  display: flex;

  /* Sets the MAIN axis direction */
  flex-direction: row;     /* default: left → right */
  /* flex-direction: column;   top → bottom */
  /* flex-direction: row-reverse;  / column-reverse; */
}`,
              caption:
                "flex-direction determines which way the main axis runs",
            },
          },
          {
            type: "info",
            text: "ℹ️ Remember: justify-content always aligns along the MAIN axis, and align-items always aligns along the CROSS axis. When flex-direction is 'row' (default), main = horizontal and cross = vertical. Switch to 'column' and they swap!",
          },
          {
            type: "subheading",
            text: "↔️ justify-content (Main Axis Alignment)",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.container {
  display: flex;

  justify-content: flex-start;    /* default: packed at start */
  /* justify-content: flex-end;      packed at end */
  /* justify-content: center;        centered */
  /* justify-content: space-between; equal space BETWEEN items */
  /* justify-content: space-around;  equal space AROUND items */
  /* justify-content: space-evenly;  perfectly equal gaps */
}`,
              caption:
                "justify-content distributes items along the main axis",
            },
          },
          {
            type: "subheading",
            text: "↕️ align-items (Cross Axis Alignment)",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.container {
  display: flex;
  height: 200px;

  align-items: stretch;    /* default: fill the cross axis */
  /* align-items: flex-start;  align to top (cross start) */
  /* align-items: flex-end;    align to bottom (cross end) */
  /* align-items: center;      centered on cross axis */
  /* align-items: baseline;    align text baselines */
}`,
              caption:
                "align-items aligns items along the cross axis",
            },
          },
          {
            type: "tip",
            text: "💡 The Centering Holy Grail: To PERFECTLY center anything (both horizontally and vertically), use 'display: flex; justify-content: center; align-items: center;' on the parent. This solves a problem that frustrated developers for over a decade!",
          },
          {
            type: "subheading",
            text: "🔄 flex-wrap & gap",
          },
          {
            type: "paragraph",
            text: "By default, flex items try to fit on ONE line, shrinking if needed. 'flex-wrap' lets them wrap onto multiple lines, and 'gap' adds clean spacing between items.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.container {
  display: flex;

  /* Allow items to wrap to new lines when space runs out */
  flex-wrap: wrap;   /* default is nowrap */

  /* Modern, clean spacing between items (no margin hacks!) */
  gap: 20px;

  /* Different row/column gaps if you want */
  /* gap: 20px 10px;  row-gap column-gap */
}`,
              caption:
                "flex-wrap allows multiple lines; gap spaces items cleanly",
            },
          },
          {
            type: "subheading",
            text: "🎚️ Flex Item Properties",
          },
          {
            type: "paragraph",
            text: "While most control lives on the container, a few useful properties go on the ITEMS to control how they grow and shrink.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.item {
  /* Grow to fill extra space (proportionally) */
  flex-grow: 1;

  /* Shrink when space is tight (proportionally) */
  flex-shrink: 1;

  /* The item's starting size before growing/shrinking */
  flex-basis: 200px;

  /* Shorthand: grow shrink basis */
  flex: 1 1 200px;

  /* Common: 'flex: 1' makes items share space equally */
  flex: 1;
}`,
              caption:
                "Item-level flex properties control growing and shrinking",
            },
          },
          {
            type: "subheading",
            text: "🧭 Building a Navigation Bar with Flexbox",
          },
          {
            type: "paragraph",
            text: "Flexbox makes building a navigation bar simple — a task that used to require tricky floats and clearfix hacks. Here's a classic navbar with a logo on the left and links on the right:",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<nav class="navbar">
  <div class="logo">MySite</div>
  <ul class="nav-links">
    <li><a href="index.html">Home</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
</nav>`,
              caption:
                "The HTML for a flexbox navigation bar",
            },
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.navbar {
  display: flex;
  justify-content: space-between; /* logo left, links right */
  align-items: center;            /* vertically centered */
  padding: 1rem 2rem;
  background-color: #2c3e50;
}

.logo {
  color: #fff;
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links {
  display: flex;        /* lay the links out in a row */
  gap: 2rem;            /* space between links */
  list-style: none;     /* remove the bullet points */
  margin: 0;
  padding: 0;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
}

.nav-links a:hover {
  color: #1abc9c;       /* highlight on hover */
}`,
              caption:
                "A complete, professional navbar built with Flexbox",
            },
          },
          {
            type: "info",
            text: "ℹ️ Notice we used Flexbox TWICE: once on .navbar (to push the logo and links apart) and once on .nav-links (to lay the links in a row with gaps). Nesting flex containers is completely normal and very powerful.",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "When flex-direction is 'row', which property aligns items HORIZONTALLY (along the main axis)?",
              options: [
                "align-items",
                "justify-content",
                "flex-wrap",
                "flex-basis",
              ],
              answer: 1,
              explanation:
                "justify-content aligns items along the MAIN axis. With the default flex-direction of 'row', the main axis is horizontal, so justify-content controls horizontal distribution. align-items handles the cross (vertical) axis.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the simplest way to PERFECTLY center a child both horizontally and vertically inside a container?",
              options: [
                "Use margin: auto on all four sides only",
                "Set the container to display: flex; justify-content: center; align-items: center;",
                "Use position: static on the child",
                "Set text-align: center on the child",
              ],
              answer: 1,
              explanation:
                "Applying 'display: flex' with 'justify-content: center' (main axis) and 'align-items: center' (cross axis) to the parent centers the child perfectly in both directions — the famous flexbox centering solution.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "Week 6 Assignment: Navigation Bar & Hero Section",
      description:
        "Build a professional landing-page top section featuring a responsive Flexbox navigation bar and an eye-catching hero section. This is where your sites start looking like REAL websites!",
      requirements: [
        "Build a navigation bar using 'display: flex' with a logo/site name on one side and navigation links on the other",
        "Use justify-content and align-items to position the navbar contents",
        "Remove the default list bullets and use 'gap' to space your nav links",
        "Make the navbar stay at the top while scrolling using position: fixed or position: sticky",
        "Add a :hover effect on the navigation links (e.g., a color change)",
        "Build a hero section below the navbar with a heading, a short tagline, and a call-to-action button",
        "Use Flexbox to center the hero content (justify-content: center + align-items: center)",
        "Give the hero a background color or background image with a set height",
        "Use the box model (padding, margin) to space everything comfortably",
        "Ensure your layout uses an external stylesheet linked to your HTML",
      ],
      bonusChallenge:
        "Add a 'badge' or notification dot to a nav item using the relative-parent / absolute-child positioning pattern. Then make your nav links wrap gracefully on small screens with flex-wrap, and add a subtle box-shadow under your fixed navbar so it stands out from the content scrolling beneath it.",
    },
  },
  {
    id: 7,
    title: "CSS Grid & Responsive Design",
    description:
      "Build two-dimensional layouts with CSS Grid, then make your sites look great on every device — from phones to desktops — using responsive design and media queries.",
    sessions: [
      {
        id: "7-1",
        title: "Session 13",
        subtitle: "CSS Grid Layout",
        duration: "90 min",
        icon: "🔲",
        color: "indigo",
        topics: [
          "CSS Grid: grid container & grid items",
          "grid-template-columns / rows & the fr unit",
          "grid-gap, spanning, and grid template areas",
          "When to use Grid vs Flexbox",
        ],
        content: [
          {
            type: "heading",
            text: "CSS Grid Layout",
          },
          {
            type: "paragraph",
            text: "Flexbox is excellent for laying things out in ONE direction (a row OR a column). CSS Grid is its powerful sibling, designed for TWO-dimensional layouts — rows AND columns at the same time. It's the most capable layout system CSS has ever had, perfect for page layouts, image galleries, and card grids.",
          },
          {
            type: "analogy",
            text: "📋 Analogy: If Flexbox is like arranging books on a single shelf, CSS Grid is like a whole bookcase or a spreadsheet — a true grid with rows and columns where you can place any item into any cell, or have it span several cells.",
          },
          {
            type: "subheading",
            text: "🔲 Creating a Grid Container",
          },
          {
            type: "paragraph",
            text: "Just like Flexbox, Grid starts with a container. Apply 'display: grid', then define your columns and rows. The direct children automatically become grid items.",
          },
          {
            type: "diagram",
            diagram: {
              type: "css-grid",
              title: "CSS Grid Structure",
            },
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.container {
  display: grid;

  /* Define 3 columns, each 200px wide */
  grid-template-columns: 200px 200px 200px;

  /* Define 2 rows, each 100px tall */
  grid-template-rows: 100px 100px;

  /* Space between rows and columns */
  gap: 20px;
}`,
              caption:
                "A basic grid: 3 columns × 2 rows with a 20px gap",
            },
          },
          {
            type: "subheading",
            text: "📏 The fr Unit & repeat()",
          },
          {
            type: "paragraph",
            text: "The 'fr' (fraction) unit is unique to Grid. It represents a fraction of the AVAILABLE space, making flexible layouts effortless. The repeat() function saves you from typing the same value over and over.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.container {
  display: grid;

  /* Three EQUAL flexible columns */
  grid-template-columns: 1fr 1fr 1fr;

  /* Same thing, using repeat() */
  grid-template-columns: repeat(3, 1fr);

  /* Mixed: a fixed sidebar + a flexible main area */
  grid-template-columns: 250px 1fr;

  /* Proportional: middle column is twice as wide */
  grid-template-columns: 1fr 2fr 1fr;

  gap: 1rem;
}`,
              caption:
                "The fr unit distributes available space; repeat() avoids repetition",
            },
          },
          {
            type: "info",
            text: "ℹ️ Why fr over %? With percentages you have to account for gaps manually (3 × 33.33% + gaps = overflow!). The 'fr' unit automatically distributes the space LEFT OVER after gaps, so 'repeat(3, 1fr)' with a gap just works — no math required.",
          },
          {
            type: "subheading",
            text: "📐 Spanning Rows & Columns",
          },
          {
            type: "paragraph",
            text: "Grid items can stretch across multiple columns or rows using grid-column and grid-row. This is how you create layouts where some items are bigger than others.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

/* This item spans 2 columns */
.featured {
  grid-column: span 2;
}

/* This item spans from column line 1 to line 4 (all 3) */
.full-width {
  grid-column: 1 / 4;
}

/* Span 2 rows tall */
.tall {
  grid-row: span 2;
}`,
              caption:
                "grid-column and grid-row let items span multiple cells",
            },
          },
          {
            type: "subheading",
            text: "🗺️ Grid Template Areas",
          },
          {
            type: "paragraph",
            text: "One of Grid's most readable features is named template areas. You literally 'draw' your layout with names, making complex page layouts easy to understand at a glance.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 1rem;
  min-height: 100vh;

  /* "Draw" the layout — each string is a row */
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
}

/* Assign each element to a named area */
.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }`,
              caption:
                "grid-template-areas makes complex layouts visual and readable",
            },
          },
          {
            type: "tip",
            text: "💡 Auto-Responsive Grids: A famous one-liner — 'grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));' — creates a grid that automatically fits as many 250px-minimum columns as will fit, wrapping to new rows as needed. It's responsive with ZERO media queries!",
          },
          {
            type: "subheading",
            text: "⚖️ Grid vs Flexbox — When to Use Which",
          },
          {
            type: "paragraph",
            text: "Both are modern layout tools, and they work beautifully together. The key is knowing which to reach for.",
          },
          {
            type: "list",
            items: [
              "Use FLEXBOX for ONE-dimensional layouts — a single row or a single column. Great for: navbars, button groups, toolbars, centering, and content that should flow and wrap naturally.",
              "Use GRID for TWO-dimensional layouts — rows AND columns together. Great for: overall page layouts, image galleries, card grids, and dashboards.",
              "They COMBINE: Use Grid for the overall page structure, then use Flexbox inside individual grid items (like centering content within a card).",
              "Quick rule: 'Is it a line, or a grid?' A line → Flexbox. A grid → Grid.",
            ],
          },
          {
            type: "warning",
            text: "⚠️ Don't agonize over the 'right' choice — they overlap a lot, and either can often work. The guideline above covers most cases. The best way to learn is to build with both and develop an intuition.",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What does the 'fr' unit represent in CSS Grid?",
              options: [
                "A fixed number of pixels (like 'frame')",
                "A fraction of the available free space in the grid",
                "The font ratio of the text",
                "The frame rate of animations",
              ],
              answer: 1,
              explanation:
                "The 'fr' (fraction) unit represents a fraction of the available space remaining after fixed sizes and gaps are accounted for. 'repeat(3, 1fr)' creates three equal flexible columns that automatically share the leftover space.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "You need to lay out an entire page with a header, sidebar, main area, and footer in rows AND columns. Which tool is the best fit?",
              options: [
                "Flexbox, because it's one-dimensional",
                "CSS Grid, because it handles two-dimensional layouts",
                "Float-based layout",
                "The position property only",
              ],
              answer: 1,
              explanation:
                "CSS Grid excels at two-dimensional layouts where you control rows AND columns simultaneously — exactly what a full page layout (header/sidebar/main/footer) needs. Flexbox is better for one-dimensional rows or columns.",
            },
          },
        ],
      },
      {
        id: "7-2",
        title: "Session 14",
        subtitle: "Responsive Design",
        duration: "90 min",
        icon: "📱",
        color: "teal",
        topics: [
          "Responsive design principles",
          "The viewport meta tag",
          "Media queries (@media)",
          "Mobile-first approach",
        ],
        content: [
          {
            type: "heading",
            text: "Responsive Design",
          },
          {
            type: "paragraph",
            text: "People browse the web on phones, tablets, laptops, and huge desktop monitors. RESPONSIVE design means building one website that looks and works great on ALL of them, automatically adapting its layout to the screen size. This is no longer optional — it's essential.",
          },
          {
            type: "analogy",
            text: "💧 Analogy: Responsive design is like water — it takes the shape of whatever container it's poured into. Your content should 'flow' to fit a tiny phone screen or a wide monitor, rearranging itself gracefully rather than breaking or overflowing.",
          },
          {
            type: "subheading",
            text: "📱 The Viewport Meta Tag",
          },
          {
            type: "paragraph",
            text: "This single line in your HTML <head> is the foundation of responsive design. Without it, mobile browsers pretend to be desktop-width and shrink your whole page to fit — making text tiny and unreadable.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>`,
              caption:
                "The essential viewport meta tag — include it on every page",
            },
          },
          {
            type: "list",
            items: [
              "width=device-width — Sets the page width to match the device's actual screen width.",
              "initial-scale=1.0 — Sets the initial zoom level to 100% (no zoom in or out).",
            ],
          },
          {
            type: "warning",
            text: "⚠️ You've been adding this tag since Week 1! Now you know WHY it matters. Without it, your media queries and responsive layouts simply won't work correctly on mobile devices. Never leave it out.",
          },
          {
            type: "subheading",
            text: "📐 Responsive Design Principles",
          },
          {
            type: "paragraph",
            text: "A few core principles make a layout flexible enough to adapt to any screen:",
          },
          {
            type: "list",
            items: [
              "Use flexible units — Prefer %, fr, rem, and 'auto' over fixed px widths for layout, so things scale.",
              "Flexible images — Set 'max-width: 100%' on images so they shrink to fit their container and never overflow.",
              "Fluid layouts — Use Flexbox and Grid (which wrap and flex naturally) instead of rigid fixed-width designs.",
              "Breakpoints — Use media queries to change the layout at specific screen widths.",
              "Test on real sizes — Use your browser's DevTools device toolbar (the phone/tablet icon) to preview different screens.",
            ],
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* Make ALL images responsive by default */
img {
  max-width: 100%;
  height: auto;  /* keep the aspect ratio */
}`,
              caption:
                "A simple, essential rule for responsive images",
            },
          },
          {
            type: "subheading",
            text: "🎯 Media Queries (@media)",
          },
          {
            type: "paragraph",
            text: "A media query lets you apply CSS only WHEN certain conditions are met — most commonly, when the screen is within a certain width range. This is how you create different layouts for different devices.",
          },
          {
            type: "diagram",
            diagram: {
              type: "responsive-breakpoints",
              title: "Responsive Breakpoints",
            },
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* Base styles apply to ALL screen sizes */
.container {
  display: grid;
  grid-template-columns: 1fr;  /* 1 column by default */
  gap: 1rem;
}

/* When the screen is AT LEAST 600px wide... */
@media (min-width: 600px) {
  .container {
    grid-template-columns: repeat(2, 1fr); /* 2 columns */
  }
}

/* When the screen is AT LEAST 900px wide... */
@media (min-width: 900px) {
  .container {
    grid-template-columns: repeat(3, 1fr); /* 3 columns */
  }
}`,
              caption:
                "Media queries change the layout at different screen widths",
            },
          },
          {
            type: "list",
            items: [
              "@media (min-width: 600px) — Applies styles when the viewport is 600px OR WIDER. Used in mobile-first design.",
              "@media (max-width: 599px) — Applies styles when the viewport is 599px OR NARROWER. Used in desktop-first design.",
              "You can combine conditions: @media (min-width: 600px) and (max-width: 900px) targets a specific RANGE.",
            ],
          },
          {
            type: "subheading",
            text: "📲 The Mobile-First Approach",
          },
          {
            type: "paragraph",
            text: "Mobile-first means you write your BASE styles for the smallest screen (mobile), then use 'min-width' media queries to ADD complexity for larger screens. This is the modern, recommended workflow.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* MOBILE FIRST: base styles = the phone layout */
.nav-links {
  display: flex;
  flex-direction: column;  /* stacked vertically on mobile */
  gap: 0.5rem;
}

/* Then ENHANCE for tablets and up */
@media (min-width: 768px) {
  .nav-links {
    flex-direction: row;   /* horizontal on bigger screens */
    gap: 2rem;
  }
}`,
              caption:
                "Mobile-first: start small, then enhance for larger screens",
            },
          },
          {
            type: "tip",
            text: "💡 Why Mobile-First? It forces you to prioritize the most important content (since mobile space is limited), it performs better on phones (the majority of web traffic), and 'min-width' queries tend to produce cleaner, less repetitive CSS than the desktop-first 'max-width' approach.",
          },
          {
            type: "info",
            text: "ℹ️ Common breakpoints (rough guides, not strict rules): ~480px (large phones), ~768px (tablets), ~1024px (laptops), ~1200px+ (desktops). Better practice: add breakpoints where YOUR design starts to look bad, not at fixed 'device' numbers.",
          },
          {
            type: "subheading",
            text: "🔗 A Complete Responsive Example",
          },
          {
            type: "paragraph",
            text: "Here's a responsive card grid that shows 1 column on mobile, 2 on tablets, and 3 on desktops — using mobile-first media queries:",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `* { box-sizing: border-box; }

img { max-width: 100%; height: auto; }

.card-grid {
  display: grid;
  grid-template-columns: 1fr;   /* mobile: 1 column */
  gap: 1.5rem;
  padding: 1rem;
  max-width: 1200px;
  margin: 0 auto;               /* center the grid */
}

.card {
  padding: 1.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
}

/* Tablet: 2 columns */
@media (min-width: 600px) {
  .card-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: 3 columns */
@media (min-width: 900px) {
  .card-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
              caption:
                "A responsive card grid: 1 → 2 → 3 columns as the screen grows",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What does the viewport meta tag 'width=device-width' do?",
              options: [
                "It sets the website's maximum width to 1000px",
                "It makes the page width match the device's actual screen width so layouts render correctly on mobile",
                "It hides the page on small screens",
                "It zooms the page in by default",
              ],
              answer: 1,
              explanation:
                "'width=device-width' tells the browser to set the page width to the device's real screen width. Without it, mobile browsers assume a desktop width and shrink the whole page, making everything tiny and breaking your responsive media queries.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "In a mobile-first approach, which media query type do you typically use to add styles for larger screens?",
              options: [
                "@media (max-width: ...)",
                "@media (min-width: ...)",
                "@media (height: ...)",
                "You don't use media queries in mobile-first",
              ],
              answer: 1,
              explanation:
                "Mobile-first writes base styles for small screens, then uses 'min-width' media queries to progressively ADD enhancements as the viewport gets wider. Desktop-first, by contrast, uses 'max-width' to scale things down.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "Week 7 Assignment: Responsive 3-Column Card Layout",
      description:
        "Build a responsive card layout that adapts to screen size — a staple of modern websites used for product listings, blog previews, team members, and more. It should reflow gracefully from desktop down to mobile.",
      requirements: [
        "Include the viewport meta tag in your HTML <head>",
        "Build a grid of at least 6 cards using CSS Grid (display: grid)",
        "Each card should contain at least an image, a heading, and a short paragraph",
        "Make images responsive with 'max-width: 100%; height: auto;'",
        "Use the 'fr' unit and/or repeat() to define your grid columns",
        "Add 'gap' between cards instead of using margins",
        "Style the cards with padding, a border or box-shadow, and border-radius",
        "Use media queries so the layout shows: 3 columns on desktop, 2 on tablet, and 1 on mobile",
        "Take a mobile-first approach: base styles target mobile, with min-width queries for larger screens",
        "Center the overall grid with a max-width and margin: 0 auto",
        "Test your layout at multiple widths using your browser's device toolbar",
      ],
      bonusChallenge:
        "Make the layout auto-responsive WITHOUT media queries using 'grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))'. Then make one 'featured' card span two columns on larger screens using grid-column, and add a hover effect (e.g., a subtle lift with transform/box-shadow) to the cards. For extra polish, use Flexbox INSIDE each card to align its content.",
    },
  },
  {
    id: 8,
    title: "CSS Advanced & Review",
    description:
      "Master advanced CSS techniques including transitions, animations, pseudo-classes, and CSS variables. Then bring it all together by building a fully styled, responsive landing page.",
    sessions: [
      {
        id: "8-1",
        title: "Session 15",
        subtitle: "CSS Transitions, Animations & Pseudo-classes",
        duration: "90 min",
        icon: "✨",
        color: "pink",
        topics: [
          "CSS transitions and animations",
          "Hover effects and pseudo-classes (:hover, :focus, :nth-child)",
          "CSS variables (--custom-properties)",
        ],
        content: [
          {
            type: "heading",
            text: "CSS Transitions, Animations & Pseudo-classes",
          },
          {
            type: "paragraph",
            text: "You've come a long way! You can build structured HTML pages, style them with CSS, and make them responsive with Flexbox and Grid. Now it's time to bring your pages to LIFE. In this session, we'll explore CSS transitions, animations, powerful pseudo-classes, and CSS variables — the tools that separate a flat, static page from a polished, professional experience.",
          },
          {
            type: "analogy",
            text: "🎬 Analogy: Think of a website without transitions as a slideshow — content just snaps from one state to another. Transitions are like adding smooth scene cuts and fades, making the experience feel fluid and intentional rather than jarring.",
          },
          {
            type: "subheading",
            text: "🎨 CSS Variables (Custom Properties)",
          },
          {
            type: "paragraph",
            text: "Before we dive into animations, let's talk about CSS variables — also called custom properties. They let you store values in one place and reuse them throughout your stylesheet. Imagine changing your entire site's primary color by editing just ONE line.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* Define variables on the :root element so they're
   available EVERYWHERE in your stylesheet */
:root {
  --primary-color: #6c63ff;
  --secondary-color: #ff6584;
  --accent-color: #43e97b;
  --text-dark: #2d2d2d;
  --text-light: #ffffff;
  --font-size-base: 16px;
  --font-size-large: 2rem;
  --border-radius: 8px;
  --shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  --transition-speed: 0.3s;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 2rem;
}

/* Use variables with the var() function */
body {
  font-size: var(--font-size-base);
  color: var(--text-dark);
}

h1 {
  color: var(--primary-color);
  font-size: var(--font-size-large);
}

.button {
  background-color: var(--primary-color);
  color: var(--text-light);
  border-radius: var(--border-radius);
  padding: var(--spacing-sm) var(--spacing-md);
  box-shadow: var(--shadow);
}

/* You can even provide a fallback value */
.card {
  color: var(--brand-color, #333333); /* uses #333333 if --brand-color isn't defined */
}`,
              caption:
                "CSS Variables — define once at :root, use everywhere with var()",
            },
          },
          {
            type: "tip",
            text: "💡 Pro Tip: CSS variables are LIVE — if you change the value of a variable (e.g., with JavaScript), every element using that variable updates instantly. This makes building themes (like dark mode) incredibly easy!",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* Dark mode using CSS variables — just redefine the variables! */
:root {
  --bg-color: #ffffff;
  --text-color: #2d2d2d;
  --card-bg: #f5f5f5;
}

/* When the user prefers dark mode (or you toggle a class) */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-color: #1a1a2e;
    --text-color: #e0e0e0;
    --card-bg: #16213e;
  }
}

/* Or toggle a class with JavaScript */
[data-theme="dark"] {
  --bg-color: #1a1a2e;
  --text-color: #e0e0e0;
  --card-bg: #16213e;
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
}

.card {
  background-color: var(--card-bg);
}`,
              caption:
                "Dark mode made simple — just redefine variables, everything updates automatically",
            },
          },
          {
            type: "subheading",
            text: "🖱️ Pseudo-classes — Styling Based on State",
          },
          {
            type: "paragraph",
            text: "Pseudo-classes let you style elements based on their STATE or POSITION — not just what they are, but what they're doing or where they are in the document. They use a colon (:) before the keyword.",
          },
          {
            type: "list",
            items: [
              ":hover — Triggers when the user's mouse is over the element",
              ":focus — Triggers when an element is focused (e.g., a user clicks into a text input)",
              ":active — Triggers while an element is being clicked or pressed",
              ":nth-child(n) — Selects elements based on their position in a parent",
              ":first-child — Selects the first child element inside a parent",
              ":last-child — Selects the last child element inside a parent",
              ":not(selector) — Selects elements that do NOT match the given selector",
              ":checked — Targets checkboxes or radio buttons that are checked",
              ":disabled — Targets form elements that are disabled",
            ],
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ===========================
   :hover — mouse-over effects
   =========================== */
.button {
  background-color: var(--primary-color);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: var(--border-radius);
  cursor: pointer;
}

.button:hover {
  background-color: #5a52d5; /* darker shade */
  transform: translateY(-2px); /* subtle lift effect */
}

/* ===================================
   :focus — keyboard / click focus
   =================================== */
input {
  border: 2px solid #ccc;
  border-radius: var(--border-radius);
  padding: 10px;
  outline: none; /* remove default browser outline */
}

input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
}

/* ====================================
   :active — the moment of clicking
   ==================================== */
.button:active {
  transform: translateY(0px); /* push back down when clicked */
  box-shadow: none;
}

/* =============================================
   :nth-child — style by position
   ============================================= */

/* Style every other row in a table (zebra stripes) */
tr:nth-child(even) {
  background-color: #f2f2f2;
}

/* Style every third item */
li:nth-child(3n) {
  color: var(--primary-color);
  font-weight: bold;
}

/* Style just the first three items */
li:nth-child(-n + 3) {
  border-left: 4px solid var(--accent-color);
}

/* ===================================
   :first-child and :last-child
   =================================== */
.nav-link:first-child {
  margin-left: 0; /* Remove left margin from first nav item */
}

.nav-link:last-child {
  margin-right: 0; /* Remove right margin from last nav item */
}

/* ===========================
   :not() — exclusion selector
   =========================== */
/* Style all paragraphs EXCEPT those with class 'intro' */
p:not(.intro) {
  color: #555;
  font-size: 0.95rem;
}`,
              caption:
                "Common pseudo-classes and practical examples",
            },
          },
          {
            type: "warning",
            text: "⚠️ Accessibility Warning: When you set outline: none on a focused element, always replace it with a custom focus style! Keyboard users rely on focus indicators to navigate. Removing outlines without a replacement makes your site inaccessible.",
          },
          {
            type: "subheading",
            text: "🌊 CSS Transitions — Smooth State Changes",
          },
          {
            type: "paragraph",
            text: "CSS transitions allow property changes to occur smoothly over a specified duration — instead of snapping instantly from one state to another. They're perfect for hover effects, focus states, and any CSS property change triggered by a class toggle.",
          },
          {
            type: "list",
            items: [
              "transition-property — Which CSS property to animate (e.g., background-color, transform, opacity). Use 'all' for everything.",
              "transition-duration — How long the transition takes (e.g., 0.3s, 500ms)",
              "transition-timing-function — The speed curve of the transition (ease, linear, ease-in, ease-out, ease-in-out, cubic-bezier())",
              "transition-delay — How long to WAIT before the transition starts",
            ],
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ==============================
   Basic transition syntax
   ============================== */
.element {
  /* transition: property duration timing-function delay; */
  transition: background-color 0.3s ease;
}

/* ==============================
   Transitioning multiple properties
   ============================== */
.button {
  background-color: var(--primary-color);
  color: white;
  padding: 12px 28px;
  border-radius: var(--border-radius);
  border: 2px solid transparent;
  cursor: pointer;

  /* Transition multiple properties by separating with commas */
  transition:
    background-color 0.3s ease,
    transform 0.2s ease,
    box-shadow 0.3s ease;
}

.button:hover {
  background-color: #5a52d5;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(108, 99, 255, 0.4);
}

.button:active {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(108, 99, 255, 0.3);
}

/* ==============================
   Card hover effect
   ============================== */
.card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow);

  /* Smooth transition for multiple properties */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}

/* ==============================
   Timing function comparison
   ============================== */
.box-linear    { transition: transform 1s linear; }       /* constant speed */
.box-ease      { transition: transform 1s ease; }         /* slow, fast, slow */
.box-ease-in   { transition: transform 1s ease-in; }      /* slow start */
.box-ease-out  { transition: transform 1s ease-out; }     /* slow end */

/* Custom bezier curve — use tools like cubic-bezier.com */
.box-custom    { transition: transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55); }
/* This creates a springy/bouncy effect! */

/* ==============================
   Transition with delay
   ============================== */
.tooltip {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease 0.1s; /* 0.1s delay before fade-in starts */
}

.parent:hover .tooltip {
  opacity: 1;
  visibility: visible;
}`,
              caption:
                "CSS transitions — control duration, timing, and delay for silky smooth effects",
            },
          },
          {
            type: "tip",
            text: "💡 Performance Tip: For smooth, high-performance animations, stick to transitioning transform and opacity. These are handled by the GPU and won't cause layout reflows. Avoid animating properties like width, height, top, left, or margin as they are much more expensive for the browser.",
          },
          {
            type: "subheading",
            text: "🎞️ CSS Animations — Beyond Transitions",
          },
          {
            type: "paragraph",
            text: "While transitions go from State A to State B in response to a trigger (like hover), CSS animations can run automatically, loop, reverse, and move through MULTIPLE keyframes. They use the @keyframes rule combined with the animation property.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ==============================
   Step 1: Define the @keyframes
   ============================== */

/* A simple fade-in animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* An animation with multiple steps using percentages */
@keyframes pulse {
  0%   { transform: scale(1);    box-shadow: 0 0 0 0 rgba(108, 99, 255, 0.4); }
  50%  { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(108, 99, 255, 0); }
  100% { transform: scale(1);    box-shadow: 0 0 0 0 rgba(108, 99, 255, 0); }
}

/* A spinning loader animation */
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* A sliding marquee/shimmer effect */
@keyframes shimmer {
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
}

/* =============================================
   Step 2: Apply the animation to an element
   animation: name duration timing-function delay 
              iteration-count direction fill-mode;
   ============================================= */

/* Fade in a hero section when the page loads */
.hero {
  animation: fadeIn 0.8s ease-out forwards;
  /* 'forwards' means: keep the final animation state after it ends */
}

/* A pulsing call-to-action button */
.cta-button {
  animation: pulse 2s ease-in-out infinite;
  /* 'infinite' means: keep looping forever */
}

/* A loading spinner */
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f0f0f0;
  border-top-color: var(--primary-color);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* Staggered animations for a list of items */
.feature-card:nth-child(1) { animation: fadeIn 0.6s ease-out 0.1s both; }
.feature-card:nth-child(2) { animation: fadeIn 0.6s ease-out 0.2s both; }
.feature-card:nth-child(3) { animation: fadeIn 0.6s ease-out 0.3s both; }
/* Each card fades in 100ms after the previous one — a stagger effect! */

/* Skeleton loading shimmer */
.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}`,
              caption:
                "@keyframes + animation property — multi-step, looping, and auto-running animations",
            },
          },
          {
            type: "list",
            items: [
              "animation-name — The name of the @keyframes rule to use",
              "animation-duration — How long one cycle of the animation takes (e.g., 1s, 500ms)",
              "animation-timing-function — Speed curve (ease, linear, cubic-bezier, steps())",
              "animation-delay — Wait time before the animation starts",
              "animation-iteration-count — How many times to run (e.g., 1, 3, infinite)",
              "animation-direction — normal, reverse, alternate (ping-pong), alternate-reverse",
              "animation-fill-mode — What styles apply before/after the animation: none, forwards (keep end state), backwards (apply start state during delay), both",
              "animation-play-state — running or paused (you can pause animations with JavaScript!)",
            ],
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ============================================
   Practical example: Animated hero section
   ============================================ */

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes floatUpDown {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-15px); }
}

.hero-title {
  animation: slideInLeft 0.8s ease-out both;
}

.hero-subtitle {
  animation: slideInLeft 0.8s ease-out 0.2s both;
  /* Starts 0.2s after the title */
}

.hero-button {
  animation: slideInLeft 0.8s ease-out 0.4s both;
  /* Starts 0.4s after the title */
}

.hero-image {
  animation:
    slideInRight 0.8s ease-out 0.3s both,
    floatUpDown 4s ease-in-out 1.1s infinite;
  /* First slides in, then continuously floats up and down */
}

/* ============================================
   Pause animation on hover (accessibility)
   ============================================ */
.hero-image:hover {
  animation-play-state: paused;
}

/* ============================================
   Respect user's motion preferences!
   ============================================ */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}`,
              caption:
                "Chaining multiple animations, staggering effects, and respecting accessibility preferences",
            },
          },
          {
            type: "warning",
            text: "⚠️ Accessibility Warning: Some users have vestibular disorders or motion sensitivities and find excessive animation distressing or even physically uncomfortable. Always include a @media (prefers-reduced-motion: reduce) block to disable or reduce animations for users who have this setting enabled in their operating system.",
          },
          {
            type: "subheading",
            text: "🎯 Practical Hover Effects Gallery",
          },
          {
            type: "paragraph",
            text: "Let's look at some commonly used, professional-grade hover effects you can use right away in your projects:",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ============================================
   1. Underline slide-in effect for nav links
   ============================================ */
.nav-link {
  position: relative;
  text-decoration: none;
  color: var(--text-dark);
  padding-bottom: 4px;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--primary-color);
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%; /* Slides in from left to right */
}

/* ============================================
   2. Image zoom on card hover
   ============================================ */
.card-image-wrapper {
  overflow: hidden; /* Clip the image when it zooms */
  border-radius: 12px;
}

.card-image-wrapper img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.card-image-wrapper:hover img {
  transform: scale(1.08); /* Zoom in slightly */
}

/* ============================================
   3. Button fill effect
   ============================================ */
.button-outline {
  background: transparent;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
  padding: 12px 28px;
  border-radius: var(--border-radius);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: color 0.3s ease;
}

.button-outline::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background-color: var(--primary-color);
  transition: left 0.3s ease;
  z-index: -1;
}

.button-outline:hover {
  color: white;
}

.button-outline:hover::before {
  left: 0; /* Slides in from left, filling the button */
}

/* ============================================
   4. Social icon colour + scale effect
   ============================================ */
.social-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: #f0f0f0;
  color: #555;
  font-size: 1.2rem;
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.2s ease;
}

.social-icon:hover {
  background-color: var(--primary-color);
  color: white;
  transform: scale(1.15) rotate(5deg);
}`,
              caption:
                "Four reusable, professional hover effects you can copy into any project",
            },
          },
          {
            type: "info",
            text: "ℹ️ The ::before and ::after pseudo-elements (note double colons) allow you to insert decorative content before or after an element using pure CSS — no extra HTML needed. Setting content: '' makes them invisible but still renderable as shapes or overlays.",
          },
          {
            type: "subheading",
            text: "🧩 Putting CSS Variables, Pseudo-classes & Animations Together",
          },
          {
            type: "paragraph",
            text: "Here's a complete, polished component that combines everything from this session — CSS variables for easy theming, pseudo-classes for interactivity, transitions for smooth state changes, and an entrance animation:",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ============================================
   CSS Variables — single source of truth
   ============================================ */
:root {
  --color-primary: #6c63ff;
  --color-primary-dark: #5a52d5;
  --color-secondary: #ff6584;
  --color-white: #ffffff;
  --color-bg: #f8f9ff;
  --border-radius-md: 12px;
  --border-radius-full: 9999px;
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-md: 0 8px 25px rgba(108, 99, 255, 0.25);
  --transition: 0.3s ease;
}

/* ============================================
   Entrance animation
   ============================================ */
@keyframes cardEntrance {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* ============================================
   Pricing card component
   ============================================ */
.pricing-card {
  background: var(--color-white);
  border-radius: var(--border-radius-md);
  padding: 2rem;
  box-shadow: var(--shadow-sm);
  border: 2px solid transparent;
  text-align: center;
  animation: cardEntrance 0.6s ease-out both;
  transition:
    transform var(--transition),
    box-shadow var(--transition),
    border-color var(--transition);
}

/* Stagger each card's entrance */
.pricing-card:nth-child(1) { animation-delay: 0.1s; }
.pricing-card:nth-child(2) { animation-delay: 0.2s; }
.pricing-card:nth-child(3) { animation-delay: 0.3s; }

.pricing-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary);
}

/* Featured card styling */
.pricing-card.featured {
  background: var(--color-primary);
  color: var(--color-white);
  border-color: var(--color-primary);
}

/* ============================================
   CTA button inside the card
   ============================================ */
.pricing-card .cta {
  display: inline-block;
  margin-top: 1.5rem;
  padding: 0.75rem 2rem;
  background-color: var(--color-primary);
  color: var(--color-white);
  border-radius: var(--border-radius-full);
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition:
    background-color var(--transition),
    transform var(--transition),
    box-shadow var(--transition);
}

.pricing-card .cta:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.pricing-card .cta:focus-visible {
  outline: 3px solid var(--color-secondary);
  outline-offset: 3px;
}

.pricing-card .cta:active {
  transform: translateY(0);
  box-shadow: none;
}

/* Featured card's button is inverted */
.pricing-card.featured .cta {
  background-color: var(--color-white);
  color: var(--color-primary);
}

.pricing-card.featured .cta:hover {
  background-color: #efefff;
}`,
              caption:
                "A complete pricing card component using variables, pseudo-classes, transitions and animations together",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Which CSS properties are the BEST to animate for smooth, high-performance transitions?",
              options: [
                "width and height — because they're the most common layout properties",
                "margin and padding — because they control spacing",
                "transform and opacity — because they're handled by the GPU without causing layout reflows",
                "background-color and font-size — because they're the most visible",
              ],
              answer: 2,
              explanation:
                "transform (translate, scale, rotate) and opacity are the gold standard for performant animations. They are composited by the GPU and don't trigger layout recalculations or repaints, resulting in silky-smooth 60fps animations. Animating properties like width, height, margin, or top forces the browser to recalculate layout on every frame, which is expensive and causes jank.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "How do you define a CSS variable named '--brand-color' with the value '#6c63ff' so it's available to the entire document?",
              options: [
                "$brand-color: #6c63ff;",
                "body { --brand-color: #6c63ff; }",
                ":root { --brand-color: #6c63ff; }",
                "@variable --brand-color: #6c63ff;",
              ],
              answer: 2,
              explanation:
                "CSS custom properties (variables) are defined using the -- prefix and the :root pseudo-class is used as the selector to make the variable available globally throughout the entire document. The :root element represents the <html> element but with higher specificity. You then use it anywhere with var(--brand-color).",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "What is the difference between a CSS transition and a CSS animation?",
              options: [
                "Transitions use JavaScript; animations use pure CSS",
                "Transitions smoothly change between two states when triggered (e.g., hover); animations use @keyframes for multi-step, auto-running sequences",
                "Transitions are for colors only; animations are for movement only",
                "There is no difference — they are the same thing with different names",
              ],
              answer: 1,
              explanation:
                "Transitions are triggered by a state change (like :hover or a class being added/removed via JavaScript) and animate smoothly between just two states (start and end). CSS animations use @keyframes to define multiple steps and can run automatically on page load, loop infinitely, reverse direction, and play through complex multi-step sequences without any trigger.",
            },
          },
        ],
      },
      {
        id: "8-2",
        title: "Session 16",
        subtitle: "Mini Project: Responsive Landing Page & Review",
        duration: "90 min",
        icon: "🚀",
        color: "green",
        topics: [
          "Mini Project: Fully styled responsive landing page",
          "Review & feedback session",
        ],
        content: [
          {
            type: "heading",
            text: "Mini Project: Responsive Landing Page & Month 2 Review",
          },
          {
            type: "paragraph",
            text: "This is your Month 2 Milestone session! You'll combine EVERYTHING you've learned — HTML structure, CSS styling, Flexbox, Grid, responsive design, and now transitions and animations — into one polished, professional landing page. Then we'll review the key concepts from the past 8 weeks.",
          },
          {
            type: "analogy",
            text: "🏗️ Analogy: Think of this session like a chef's final exam. You've spent weeks learning individual techniques — knife skills, sauces, timing, plating. Now you're bringing them ALL together to cook a complete, impressive dish from scratch.",
          },
          {
            type: "subheading",
            text: "🗺️ Landing Page Blueprint",
          },
          {
            type: "paragraph",
            text: "A landing page is a standalone webpage designed to convert visitors — typically for a product, service, or portfolio. Great landing pages share a common structure. Here's the blueprint you'll build:",
          },
          {
            type: "list",
            items: [
              "1. Navigation Bar — Logo on the left, nav links on the right, sticky on scroll",
              "2. Hero Section — Big headline, subtitle, CTA button, hero image or illustration",
              "3. Features Section — Three-column grid showcasing key benefits with icons",
              "4. Testimonials Section — Social proof from happy customers or users",
              "5. Call-to-Action (CTA) Section — Final push with a sign-up form or button",
              "6. Footer — Links, copyright, social media icons",
            ],
          },
          {
            type: "subheading",
            text: "📁 Project File Structure",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `landing-page/
│
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All your styles
└── images/
    └── hero-image.png  ← Any images you use

<!-- You can also use placeholder images from:
     https://picsum.photos/600/400
     https://placehold.co/600x400        -->`,
              caption:
                "Keep your project organised with separate folders for CSS and images",
            },
          },
          {
            type: "subheading",
            text: "🏗️ Step 1 — HTML Structure",
          },
          {
            type: "paragraph",
            text: "Start with clean, semantic HTML. Build the entire structure FIRST before adding any CSS. This is an important professional habit — structure before style.",
          },
          {
            type: "code",
            code: {
              language: "html",
              code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LaunchPad — Build Your Idea</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>

  <!-- ========================
       NAVIGATION
  ========================= -->
  <header class="navbar">
    <div class="container navbar__inner">
      <a href="#" class="navbar__logo">🚀 LaunchPad</a>
      <nav>
        <ul class="navbar__links">
          <li><a href="#features" class="nav-link">Features</a></li>
          <li><a href="#testimonials" class="nav-link">Testimonials</a></li>
          <li><a href="#cta" class="nav-link">Get Started</a></li>
        </ul>
      </nav>
      <a href="#cta" class="btn btn--primary">Start Free Trial</a>
    </div>
  </header>

  <main>

    <!-- ========================
         HERO SECTION
    ========================= -->
    <section class="hero" id="hero">
      <div class="container hero__inner">
        <div class="hero__content">
          <h1 class="hero__title">
            Turn Your <span class="highlight">Idea</span><br/>
            Into a Reality
          </h1>
          <p class="hero__subtitle">
            LaunchPad gives you all the tools you need to build,
            launch, and grow your product — without writing a
            single line of backend code.
          </p>
          <div class="hero__actions">
            <a href="#cta" class="btn btn--primary btn--large">Get Started Free</a>
            <a href="#features" class="btn btn--outline btn--large">See How It Works</a>
          </div>
        </div>
        <div class="hero__image">
          <img
            src="https://picsum.photos/seed/launch/600/450"
            alt="Dashboard preview of LaunchPad app"
          />
        </div>
      </div>
    </section>

    <!-- ========================
         FEATURES SECTION
    ========================= -->
    <section class="features" id="features">
      <div class="container">
        <h2 class="section-title">Everything You Need</h2>
        <p class="section-subtitle">
          No fluff. Just the features that actually matter.
        </p>
        <div class="features__grid">
          <article class="feature-card">
            <div class="feature-card__icon">⚡</div>
            <h3 class="feature-card__title">Blazing Fast</h3>
            <p class="feature-card__text">
              Our infrastructure is optimised for speed.
              Pages load in under 500ms, keeping your
              users engaged and your bounce rate low.
            </p>
          </article>
          <article class="feature-card">
            <div class="feature-card__icon">🔒</div>
            <h3 class="feature-card__title">Secure by Default</h3>
            <p class="feature-card__text">
              SSL certificates, DDoS protection, and
              encrypted data storage included on every
              plan — no extra configuration needed.
            </p>
          </article>
          <article class="feature-card">
            <div class="feature-card__icon">📱</div>
            <h3 class="feature-card__title">Fully Responsive</h3>
            <p class="feature-card__text">
              Your product looks gorgeous on every device.
              We handle mobile optimisation automatically
              so you can focus on building.
            </p>
          </article>
          <article class="feature-card">
            <div class="feature-card__icon">📊</div>
            <h3 class="feature-card__title">Built-in Analytics</h3>
            <p class="feature-card__text">
              Understand your users with real-time dashboards.
              Track conversions, sessions, and revenue all
              in one place.
            </p>
          </article>
          <article class="feature-card">
            <div class="feature-card__icon">🔌</div>
            <h3 class="feature-card__title">100+ Integrations</h3>
            <p class="feature-card__text">
              Connect with Stripe, Mailchimp, Zapier, and
              more. Our API makes it easy to plug into
              your existing workflow.
            </p>
          </article>
          <article class="feature-card">
            <div class="feature-card__icon">🛠️</div>
            <h3 class="feature-card__title">24/7 Support</h3>
            <p class="feature-card__text">
              Real humans available around the clock.
              Average response time under 3 minutes.
              We've got your back whenever you need us.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- ========================
         TESTIMONIALS SECTION
    ========================= -->
    <section class="testimonials" id="testimonials">
      <div class="container">
        <h2 class="section-title">Loved by Builders</h2>
        <p class="section-subtitle">
          Join 12,000+ founders already using LaunchPad.
        </p>
        <div class="testimonials__grid">
          <blockquote class="testimonial-card">
            <p class="testimonial-card__quote">
              "We went from idea to paying customers in 3 weeks.
              LaunchPad removed every technical blocker we had.
              Absolutely worth every penny."
            </p>
            <footer class="testimonial-card__author">
              <img
                src="https://picsum.photos/seed/person1/48/48"
                alt="Sarah K."
                class="testimonial-card__avatar"
              />
              <div>
                <strong>Sarah K.</strong>
                <span>Co-founder, Bloom Analytics</span>
              </div>
            </footer>
          </blockquote>
          <blockquote class="testimonial-card">
            <p class="testimonial-card__quote">
              "I'm a designer, not a developer. LaunchPad let me
              build and ship a real product without hiring an
              engineer. Game changer."
            </p>
            <footer class="testimonial-card__author">
              <img
                src="https://picsum.photos/seed/person2/48/48"
                alt="Marcus T."
                class="testimonial-card__avatar"
              />
              <div>
                <strong>Marcus T.</strong>
                <span>Product Designer & Founder</span>
              </div>
            </footer>
          </blockquote>
          <blockquote class="testimonial-card">
            <p class="testimonial-card__quote">
              "The analytics alone are worth the subscription.
              I finally understand what my users actually want
              and can build for it."
            </p>
            <footer class="testimonial-card__author">
              <img
                src="https://picsum.photos/seed/person3/48/48"
                alt="Priya M."
                class="testimonial-card__avatar"
              />
              <div>
                <strong>Priya M.</strong>
                <span>CEO, NestFlow</span>
              </div>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>

    <!-- ========================
         CTA SECTION
    ========================= -->
    <section class="cta-section" id="cta">
      <div class="container cta-section__inner">
        <h2 class="cta-section__title">Ready to Launch?</h2>
        <p class="cta-section__subtitle">
          Start your free 14-day trial today. No credit card required.
        </p>
        <form class="cta-section__form" onsubmit="return false;">
          <input
            type="email"
            class="cta-section__input"
            placeholder="Enter your email address"
            aria-label="Email address"
          />
          <button type="submit" class="btn btn--secondary btn--large">
            Start Free Trial
          </button>
        </form>
        <p class="cta-section__note">
          ✅ Free for 14 days &nbsp;·&nbsp;
          ✅ No credit card needed &nbsp;·&nbsp;
          ✅ Cancel any time
        </p>
      </div>
    </section>

  </main>

  <!-- ========================
       FOOTER
  ========================= -->
  <footer class="footer">
    <div class="container footer__inner">
      <p class="footer__brand">🚀 LaunchPad</p>
      <nav class="footer__links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Blog</a>
        <a href="#">Careers</a>
        <a href="#">Contact</a>
      </nav>
      <p class="footer__copy">&copy; 2025 LaunchPad, Inc. All rights reserved.</p>
    </div>
  </footer>

</body>
</html>`,
              caption:
                "index.html — Complete semantic HTML structure for the landing page",
            },
          },
          {
            type: "subheading",
            text: "🎨 Step 2 — CSS Stylesheet",
          },
          {
            type: "paragraph",
            text: "Now let's style it. Notice how the CSS is structured — variables first, then a reset, then base styles, then each component from top to bottom. This organisation makes large stylesheets manageable.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ============================================
   css/style.css
   ============================================

   TABLE OF CONTENTS
   1. CSS Variables
   2. Reset & Base Styles
   3. Utility Classes
   4. Navigation
   5. Hero Section
   6. Features Section
   7. Testimonials Section
   8. CTA Section
   9. Footer
   10. Animations
   11. Responsive Design (Media Queries)
   ============================================ */


/* ============================================
   1. CSS VARIABLES
   ============================================ */
:root {
  /* Colours */
  --color-primary: #6c63ff;
  --color-primary-dark: #5a52d5;
  --color-secondary: #ff6584;
  --color-accent: #43e97b;
  --color-dark: #1a1a2e;
  --color-text: #4a4a6a;
  --color-text-light: #7a7a9a;
  --color-white: #ffffff;
  --color-bg: #f8f9ff;
  --color-bg-alt: #f0f1ff;

  /* Typography */
  --font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 2rem;
  --font-size-4xl: 2.75rem;
  --font-size-5xl: 3.5rem;

  /* Spacing */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  --space-3xl: 4rem;
  --space-4xl: 6rem;

  /* Layout */
  --container-max: 1200px;
  --border-radius-sm: 6px;
  --border-radius-md: 12px;
  --border-radius-lg: 20px;
  --border-radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(108, 99, 255, 0.08);
  --shadow-md: 0 8px 30px rgba(108, 99, 255, 0.15);
  --shadow-lg: 0 20px 60px rgba(108, 99, 255, 0.2);

  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-base: 0.3s ease;
  --transition-slow: 0.5s ease;
}


/* ============================================
   2. RESET & BASE STYLES
   ============================================ */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth; /* Smooth scrolling for anchor links */
}

body {
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  color: var(--color-text);
  background-color: var(--color-white);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

img {
  max-width: 100%;
  display: block;
}

a {
  text-decoration: none;
  color: inherit;
}

ul {
  list-style: none;
}


/* ============================================
   3. UTILITY CLASSES
   ============================================ */
.container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--space-xl);
}

.section-title {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  color: var(--color-dark);
  text-align: center;
  margin-bottom: var(--space-md);
  line-height: 1.2;
}

.section-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  text-align: center;
  max-width: 560px;
  margin: 0 auto var(--space-3xl);
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.75rem 1.75rem;
  border-radius: var(--border-radius-full);
  font-weight: 600;
  font-size: var(--font-size-base);
  cursor: pointer;
  border: 2px solid transparent;
  transition:
    background-color var(--transition-base),
    color var(--transition-base),
    transform var(--transition-fast),
    box-shadow var(--transition-base);
}

.btn:hover {
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0);
}

.btn:focus-visible {
  outline: 3px solid var(--color-secondary);
  outline-offset: 3px;
}

.btn--primary {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.btn--primary:hover {
  background-color: var(--color-primary-dark);
  box-shadow: var(--shadow-md);
}

.btn--secondary {
  background-color: var(--color-secondary);
  color: var(--color-white);
}

.btn--secondary:hover {
  background-color: #e0556f;
  box-shadow: 0 8px 30px rgba(255, 101, 132, 0.35);
}

.btn--outline {
  background-color: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn--outline:hover {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.btn--large {
  padding: 1rem 2.25rem;
  font-size: var(--font-size-lg);
}

/* Highlight span inside headings */
.highlight {
  color: var(--color-primary);
  position: relative;
}


/* ============================================
   4. NAVIGATION
   ============================================ */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(108, 99, 255, 0.1);
  padding: var(--space-md) 0;
  transition: box-shadow var(--transition-base);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
}

.navbar__logo {
  font-size: var(--font-size-xl);
  font-weight: 800;
  color: var(--color-primary);
  white-space: nowrap;
  transition: opacity var(--transition-fast);
}

.navbar__logo:hover {
  opacity: 0.85;
}

.navbar__links {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
}

/* Animated underline nav links */
.nav-link {
  position: relative;
  font-weight: 500;
  color: var(--color-text);
  padding-bottom: 3px;
  transition: color var(--transition-base);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--color-primary);
  transition: width var(--transition-base);
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-link:hover::after {
  width: 100%;
}


/* ============================================
   5. HERO SECTION
   ============================================ */
.hero {
  background: linear-gradient(135deg, var(--color-bg) 0%, var(--color-bg-alt) 100%);
  padding: var(--space-4xl) 0;
  overflow: hidden;
}

.hero__inner {
  display: flex;
  align-items: center;
  gap: var(--space-3xl);
}

.hero__content {
  flex: 1;
  animation: slideInLeft 0.8s ease-out both;
}

.hero__title {
  font-size: var(--font-size-5xl);
  font-weight: 900;
  color: var(--color-dark);
  line-height: 1.1;
  margin-bottom: var(--space-lg);
}

.hero__subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  max-width: 480px;
  margin-bottom: var(--space-xl);
  line-height: 1.7;
}

.hero__actions {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.hero__image {
  flex: 1;
  animation: slideInRight 0.8s ease-out 0.2s both;
}

.hero__image img {
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
  animation: floatUpDown 5s ease-in-out 1s infinite;
}


/* ============================================
   6. FEATURES SECTION
   ============================================ */
.features {
  padding: var(--space-4xl) 0;
  background-color: var(--color-white);
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl);
}

.feature-card {
  background-color: var(--color-bg);
  border-radius: var(--border-radius-md);
  padding: var(--space-xl);
  border: 2px solid transparent;
  transition:
    transform var(--transition-base),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
}

.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary);
}

.feature-card__icon {
  font-size: 2.5rem;
  margin-bottom: var(--space-md);
  display: block;
}

.feature-card__title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: var(--space-sm);
}

.feature-card__text {
  color: var(--color-text-light);
  line-height: 1.7;
  font-size: var(--font-size-sm);
}


/* ============================================
   7. TESTIMONIALS SECTION
   ============================================ */
.testimonials {
  padding: var(--space-4xl) 0;
  background: linear-gradient(135deg, var(--color-dark) 0%, #16213e 100%);
}

.testimonials .section-title {
  color: var(--color-white);
}

.testimonials .section-subtitle {
  color: rgba(255,255,255,0.65);
}

.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl);
}

.testimonial-card {
  background-color: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: var(--border-radius-md);
  padding: var(--space-xl);
  transition: transform var(--transition-base), background-color var(--transition-base);
}

.testimonial-card:hover {
  transform: translateY(-5px);
  background-color: rgba(255,255,255,0.11);
}

.testimonial-card__quote {
  color: rgba(255,255,255,0.85);
  line-height: 1.75;
  margin-bottom: var(--space-lg);
  font-style: italic;
}

.testimonial-card__author {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  font-style: normal;
}

.testimonial-card__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--color-primary);
}

.testimonial-card__author strong {
  display: block;
  color: var(--color-white);
  font-weight: 600;
}

.testimonial-card__author span {
  font-size: var(--font-size-sm);
  color: rgba(255,255,255,0.5);
}


/* ============================================
   8. CTA SECTION
   ============================================ */
.cta-section {
  padding: var(--space-4xl) 0;
  background: linear-gradient(135deg, var(--color-bg) 0%, var(--color-bg-alt) 100%);
  text-align: center;
}

.cta-section__inner {
  max-width: 640px;
}

.cta-section__title {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  color: var(--color-dark);
  margin-bottom: var(--space-md);
}

.cta-section__subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  margin-bottom: var(--space-xl);
}

.cta-section__form {
  display: flex;
  gap: var(--space-sm);
  max-width: 500px;
  margin: 0 auto var(--space-md);
}

.cta-section__input {
  flex: 1;
  padding: 1rem 1.25rem;
  border-radius: var(--border-radius-full);
  border: 2px solid #ddd;
  font-size: var(--font-size-base);
  transition: border-color var(--transition-base), box-shadow var(--transition-base);
  outline: none;
}

.cta-section__input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(108, 99, 255, 0.15);
}

.cta-section__note {
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
}


/* ============================================
   9. FOOTER
   ============================================ */
.footer {
  background-color: var(--color-dark);
  padding: var(--space-2xl) 0;
  color: rgba(255,255,255,0.6);
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-md);
}

.footer__brand {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-white);
}

.footer__links {
  display: flex;
  gap: var(--space-lg);
}

.footer__links a {
  font-size: var(--font-size-sm);
  transition: color var(--transition-fast);
}

.footer__links a:hover {
  color: var(--color-white);
}

.footer__copy {
  font-size: var(--font-size-sm);
}


/* ============================================
   10. ANIMATIONS (@keyframes)
   ============================================ */
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-40px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes slideInRight {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes floatUpDown {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-12px); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}


/* ============================================
   11. RESPONSIVE DESIGN (Media Queries)
   ============================================ */

/* Tablet — up to 1024px */
@media (max-width: 1024px) {
  :root {
    --font-size-5xl: 2.75rem;
    --font-size-4xl: 2.25rem;
  }

  .hero__inner {
    gap: var(--space-xl);
  }

  .features__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .testimonials__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile — up to 768px */
@media (max-width: 768px) {
  :root {
    --font-size-5xl: 2.25rem;
    --font-size-4xl: 1.875rem;
    --font-size-3xl: 1.5rem;
  }

  /* Stack navigation vertically — in a real project you'd
     build a hamburger menu with JavaScript */
  .navbar__links {
    display: none; /* Hidden on mobile for this project */
  }

  /* Stack hero content */
  .hero__inner {
    flex-direction: column;
    text-align: center;
  }

  .hero__subtitle {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }

  .hero__actions {
    justify-content: center;
  }

  /* Single column features */
  .features__grid {
    grid-template-columns: 1fr;
    gap: var(--space-md);
  }

  /* Stack testimonials */
  .testimonials__grid {
    grid-template-columns: 1fr;
  }

  /* Stack CTA form */
  .cta-section__form {
    flex-direction: column;
  }

  .cta-section__input,
  .cta-section__form .btn {
    width: 100%;
    text-align: center;
  }

  /* Stack footer */
  .footer__inner {
    flex-direction: column;
    text-align: center;
  }

  .footer__links {
    flex-wrap: wrap;
    justify-content: center;
  }
}

/* Small mobile — up to 480px */
@media (max-width: 480px) {
  .container {
    padding: 0 var(--space-md);
  }

  .hero {
    padding: var(--space-3xl) 0;
  }

  .hero__actions {
    flex-direction: column;
    width: 100%;
  }

  .hero__actions .btn {
    width: 100%;
    text-align: center;
  }
}

/* ============================================
   Reduced motion accessibility
   ============================================ */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
              caption:
                "css/style.css — Complete stylesheet with variables, components, animations and responsive breakpoints",
            },
          },
          {
            type: "tip",
            text: "💡 The order in your CSS file matters for readability but not functionality (except when specificity is equal, where order decides the winner). Keeping a Table of Contents comment at the top and grouping styles by component is a professional habit that makes large stylesheets maintainable.",
          },
          {
            type: "subheading",
            text: "📚 Month 2 Review — Key Concepts Recap",
          },
          {
            type: "paragraph",
            text: "Let's recap the major skills and concepts you've built up over Month 2. Use this as a checklist to make sure everything has clicked before you move forward.",
          },
          {
            type: "list",
            items: [
              "✅ CSS Box Model — Every element is a box with content, padding, border, and margin. box-sizing: border-box makes sizing predictable.",
              "✅ CSS Selectors & Specificity — Element, class, ID selectors; combinators; pseudo-classes. Inline > ID > Class > Element in specificity.",
              "✅ Typography & Colour — font-family, font-size, font-weight, line-height, letter-spacing; color, background-color; hex, rgb(), hsl() colour formats.",
              "✅ Flexbox — One-dimensional layout. display: flex; justify-content (main axis); align-items (cross axis); flex-wrap; flex-grow/shrink/basis.",
              "✅ CSS Grid — Two-dimensional layout. grid-template-columns/rows; grid-column/row span; gap; repeat() and fr units.",
              "✅ Responsive Design — Mobile-first approach; media queries with @media (max-width: ...); flexible images; responsive typography with clamp().",
              "✅ CSS Variables — Defined on :root with -- prefix; used with var(); enable easy theming and reduce repetition.",
              "✅ Pseudo-classes — :hover, :focus, :active, :nth-child, :first-child, :last-child, :not() for state-based and position-based styling.",
              "✅ Transitions — Smooth property changes triggered by state; controlled with duration, timing-function, and delay; best used with transform and opacity.",
              "✅ Animations — @keyframes for multi-step sequences; animation property controls name, duration, iteration, direction, fill-mode; runs automatically.",
            ],
          },
          {
            type: "subheading",
            text: "🔍 Common Pitfalls & How to Avoid Them",
          },
          {
            type: "list",
            items: [
              "Forgetting box-sizing: border-box — Apply it to everything with *, *::before, *::after at the top of your CSS.",
              "Using px for font sizes instead of rem — px ignores user browser font-size preferences; rem scales with them for better accessibility.",
              "Not testing on real mobile devices — Always open Chrome DevTools and test at multiple breakpoints; the device emulator isn't always perfectly accurate.",
              "Overusing !important — It breaks the cascade and makes debugging a nightmare. Fix specificity issues properly instead.",
              "Animating expensive properties — Never animate width, height, margin, top, left. Stick to transform and opacity for performance.",
              "Removing focus outlines without replacing them — This breaks keyboard navigation. Always style :focus-visible when removing default outlines.",
              "Not including prefers-reduced-motion — Some users find motion physically uncomfortable. Always add a reduced-motion media query.",
              "Writing CSS without organisation — No comments, no grouping, no consistent naming. Adopt a naming convention like BEM and add section comments.",
            ],
          },
          {
            type: "subheading",
            text: "🛠️ Debugging Tips",
          },
          {
            type: "info",
            text: "ℹ️ DevTools Workflow: Open Chrome DevTools (F12), click the Elements panel, select any element to see its applied CSS in the Styles panel on the right. You can live-edit values! Use the Computed panel to see the final resolved values including inherited ones. The device toolbar (Ctrl+Shift+M) lets you simulate different screen sizes.",
          },
          {
            type: "code",
            code: {
              language: "css",
              code: `/* ============================================
   THE DEBUG TRICK — add to your CSS temporarily
   to visualise all element boxes on your page
   ============================================ */
* {
  outline: 1px solid red !important;
}

/* Or highlight just a specific section */
.hero * {
  outline: 1px solid blue !important;
}

/* Remember to REMOVE this when you're done debugging! */`,
              caption:
                "The red outline debug trick — instantly see the box model of every element",
            },
          },
          {
            type: "subheading",
            text: "🎯 What's Coming in Month 3",
          },
          {
            type: "paragraph",
            text: "You've mastered HTML and CSS. In Month 3, you'll add the final piece of the frontend puzzle — JavaScript. This is where your pages stop being beautiful static documents and start becoming interactive applications.",
          },
          {
            type: "list",
            items: [
              "JavaScript fundamentals — variables, data types, operators, and expressions",
              "Control flow — if/else statements, loops, and logical operators",
              "Functions — defining, calling, parameters, return values, and arrow functions",
              "The DOM — selecting HTML elements with JavaScript and changing them dynamically",
              "Events — responding to clicks, keyboard input, form submissions, and more",
              "Fetch API — loading data from external APIs and rendering it on the page",
              "Building real interactive components — modals, tabs, accordions, and dark mode toggles",
            ],
          },
          {
            type: "tip",
            text: "💡 Before Month 3 begins: Spend some time polishing your landing page milestone project. The cleaner and more complete your HTML and CSS foundation is, the easier it will be to layer JavaScript behaviour on top of it later.",
          },
          {
            type: "quiz",
            quiz: {
              question:
                "Which of the following is the correct way to use a CSS variable named '--primary-color' on an element?",
              options: [
                "color: --primary-color;",
                "color: $primary-color;",
                "color: var(--primary-color);",
                "color: @primary-color;",
              ],
              answer: 2,
              explanation:
                "CSS custom properties (variables) are accessed using the var() function: color: var(--primary-color); The variable must have been previously defined with the -- prefix, typically on the :root selector. The $ syntax is used in CSS preprocessors like Sass/SCSS (not native CSS), and @ is used for at-rules like @keyframes and @media.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "A student wants to create a sticky navigation bar that stays at the top of the viewport as the user scrolls. Which CSS property and value achieves this?",
              options: [
                "position: fixed; top: 0;",
                "position: sticky; top: 0;",
                "position: absolute; top: 0;",
                "display: sticky; top: 0;",
              ],
              answer: 1,
              explanation:
                "position: sticky; top: 0; makes the element stick to the top of the viewport once it reaches that scroll position. The key difference from position: fixed is that sticky elements remain in the normal document flow and only 'stick' when they reach the threshold. position: fixed removes the element from flow entirely and always stays fixed relative to the viewport. position: absolute positions relative to the nearest positioned ancestor, not the viewport.",
            },
          },
          {
            type: "quiz",
            quiz: {
              question:
                "When building a CSS Grid layout, what does the value '1fr' represent in grid-template-columns: 1fr 2fr 1fr?",
              options: [
                "1 pixel of fixed width",
                "1% of the container width",
                "One fraction unit — the available space is divided into 4 parts: this column gets 1 part",
                "The first column in the grid template",
              ],
              answer: 2,
              explanation:
                "The fr unit stands for 'fraction' of the available free space in the grid container. In grid-template-columns: 1fr 2fr 1fr, the container is divided into 4 equal parts (1+2+1=4). The first column gets 1/4 of the space, the middle column gets 2/4 (half), and the last column gets 1/4. This makes fr incredibly powerful for fluid, proportional grid layouts.",
            },
          },
        ],
      },
    ],
    assignment: {
      title: "Month 2 Milestone: Styled Responsive Landing Page",
      description:
        "Your Month 2 Milestone project is to build a complete, polished, and fully responsive landing page for a product, service, or personal brand of your choice. This is your chance to demonstrate everything you've learned over the past 8 weeks.",
      requirements: [
        "Valid semantic HTML5 document structure with appropriate use of header, main, section, article, footer",
        "External CSS file linked from the HTML (no inline styles)",
        "CSS variables (:root custom properties) for colours, typography, and spacing — used consistently throughout",
        "A sticky navigation bar with animated underline hover effects on links",
        "A hero section with a headline, subtitle, at least two CTA buttons, and an image",
        "A features or services section using CSS Grid with at least 6 items",
        "A testimonials or social proof section using CSS Grid or Flexbox",
        "A call-to-action section with a styled email input and submit button (with :focus styling)",
        "A footer with navigation links",
        "At least 3 CSS transitions (e.g., on cards, buttons, nav links)",
        "At least 1 CSS animation using @keyframes (e.g., hero entrance animation or floating image)",
        "Fully responsive layout with at least 2 media query breakpoints (tablet and mobile)",
        "A prefers-reduced-motion media query to disable animations for users who prefer it",
        "Custom :focus-visible styles on all interactive elements (buttons, links, inputs)",
      ],
      bonusChallenge:
        "Implement a working dark mode toggle: add a [data-theme='dark'] attribute to the <html> element when a toggle button is clicked using a small JavaScript snippet (window.document.documentElement.dataset.theme = 'dark'), and use CSS variables to switch the entire page's colour palette without changing any other CSS. Bonus bonus: persist the user's preference to localStorage so it's remembered when they revisit the page!",
    },
  },
  {
  id: 9,
  title: "JavaScript Fundamentals",
  description:
    "Bring your webpages to life! Learn the programming language of the web — JavaScript — and start writing code that makes decisions, reacts to users, and dynamically controls your page.",
  sessions: [
    {
      id: "9-1",
      title: "Session 17",
      subtitle: "Introduction to JavaScript",
      duration: "90 min",
      icon: "⚡",
      color: "yellow",
      topics: [
        "What is JavaScript? Where does it live?",
        "Linking JS to HTML (<script>)",
        "Variables (var, let, const)",
        "Data types (string, number, boolean)",
      ],
      content: [
        {
          type: "heading",
          text: "Welcome to JavaScript!",
        },
        {
          type: "paragraph",
          text: "You've come a long way! You can structure content with HTML and style it beautifully with CSS. But so far, your pages have been STATIC — they look the same no matter what the user does. JavaScript changes everything. It's the language that makes webpages interactive, dynamic, and alive.",
        },
        {
          type: "analogy",
          text: "🏠 Analogy: If HTML is the skeleton of a house (structure) and CSS is the interior design (appearance), then JavaScript is the electricity and plumbing — it makes things actually WORK. Light switches respond when you flip them, taps run water when you turn them on.",
        },
        {
          type: "subheading",
          text: "🤔 What Is JavaScript?",
        },
        {
          type: "paragraph",
          text: "JavaScript (JS) is a lightweight, interpreted programming language. Unlike HTML and CSS which are declarative (you describe WHAT you want), JavaScript is imperative (you describe HOW to do things, step by step). It is the only programming language that browsers can run natively — making it the undisputed language of the web.",
        },
        {
          type: "list",
          items: [
            "JavaScript runs IN THE BROWSER — no installation required for users",
            "It can manipulate HTML and CSS dynamically after the page has loaded",
            "It can respond to user events — clicks, keystrokes, mouse movements, form submissions",
            "It can communicate with servers to load new data without refreshing the page (AJAX / Fetch)",
            "It also runs on SERVERS via Node.js — making it a full-stack language",
          ],
        },
        {
          type: "info",
          text: "ℹ️ Fun Fact: JavaScript was created in just 10 days in 1995 by Brendan Eich at Netscape. Despite its rushed creation, it has grown into one of the most widely used programming languages in the world. It has NO relation to Java — the name was a marketing decision!",
        },
        {
          type: "subheading",
          text: "📍 Where Does JavaScript Live?",
        },
        {
          type: "paragraph",
          text: "JavaScript code can live in three places — inline inside an HTML tag, in a <script> block inside your HTML file, or in a completely separate .js file (the recommended approach).",
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!-- ❌ Option 1: Inline JS (avoid — hard to maintain) -->
<button onclick="alert('Hello!')">Click Me</button>

<!-- ✅ Option 2: Internal <script> block (fine for small experiments) -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My JS Page</title>
  </head>
  <body>
    <h1>Hello World</h1>

    <script>
      // JavaScript goes here — inside the HTML file
      console.log("JavaScript is running!");
    </script>
  </body>
</html>`,
            caption:
              "Two ways to include JS — inline (avoid) and internal script block",
          },
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!-- ✅ Option 3: External JS file (BEST PRACTICE) -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My JS Page</title>
  </head>
  <body>
    <h1>Hello World</h1>

    <!-- Link your JS file at the BOTTOM of body, before </body> -->
    <script src="script.js"></script>
  </body>
</html>`,
            caption:
              "External JS file — place the <script> tag at the bottom of <body>",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js — your separate JavaScript file
console.log("Hello from script.js!");`,
            caption:
              "script.js — a separate JavaScript file linked to your HTML",
          },
        },
        {
          type: "tip",
          text: "💡 Why put <script> at the bottom of <body>? The browser reads HTML from top to bottom. If your script is in <head>, it runs before the HTML elements exist — so your JS can't find or manipulate them yet. Placing it at the bottom ensures all HTML is loaded first. Alternatively, you can use the 'defer' attribute: <script src='script.js' defer></script> in the <head>.",
        },
        {
          type: "subheading",
          text: "📦 Variables — Storing Information",
        },
        {
          type: "paragraph",
          text: "A variable is a named container that stores a value. Think of it like a labelled box — you put something inside, give the box a name, and you can retrieve or change the contents later.",
        },
        {
          type: "paragraph",
          text: "JavaScript has three keywords for declaring variables: var, let, and const. Modern JavaScript (ES6+) uses let and const almost exclusively.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- const --- (use this by DEFAULT)
// Value CANNOT be reassigned after declaration
const siteName = "My Portfolio";
const year = 2025;
const pi = 3.14159;

// siteName = "Other Name"; // ❌ This would cause an ERROR

// --- let --- (use when you NEED to reassign)
// Value CAN be changed later
let score = 0;
let playerName = "Alice";

score = 10;        // ✅ Reassigning let — this is fine
playerName = "Bob"; // ✅ Also fine

// --- var --- (OLD — avoid in modern JS)
// Has confusing scoping rules — use let instead
var oldStyle = "please avoid this";`,
            caption:
              "const vs let vs var — prefer const, use let when reassignment is needed",
          },
        },
        {
          type: "list",
          items: [
            "const — Declares a CONSTANT. The value cannot be reassigned. Use this as your DEFAULT choice. Makes your intent clear: 'this value won't change'.",
            "let — Declares a variable whose value CAN change. Use it when you know you'll need to reassign the variable (e.g. a score counter).",
            "var — The OLD way. Has confusing behavior around scope and hoisting. Avoid it in modern JavaScript.",
          ],
        },
        {
          type: "warning",
          text: "⚠️ Variable Naming Rules: Variable names can contain letters, digits, underscores, and dollar signs. They CANNOT start with a digit. They are case-sensitive (score and Score are different variables). Use camelCase by convention: firstName, totalScore, isLoggedIn.",
        },
        {
          type: "subheading",
          text: "🗂️ Data Types",
        },
        {
          type: "paragraph",
          text: "Every value in JavaScript has a TYPE — it describes what kind of data it is. JavaScript is dynamically typed, meaning you don't declare the type yourself — JavaScript figures it out automatically. The three most fundamental types are String, Number, and Boolean.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- STRING ---
// Text — wrapped in quotes (single, double, or backticks)
const firstName = "Alice";
const lastName = 'Smith';
const greeting = \`Hello, my name is \${firstName} \${lastName}!\`;
//                ↑ Template literal — backticks allow embedding variables

console.log(greeting); // Output: Hello, my name is Alice Smith!

// String properties and methods
console.log(firstName.length);          // 5 — number of characters
console.log(firstName.toUpperCase());   // "ALICE"
console.log(firstName.toLowerCase());   // "alice"
console.log("  hello  ".trim());        // "hello" — removes whitespace`,
            caption:
              "Strings — text data wrapped in quotes",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- NUMBER ---
// All numbers (integers AND decimals) are one type in JS
const age = 25;
const price = 9.99;
const temperature = -5;
const bigNumber = 1_000_000; // Underscores allowed for readability

// Basic arithmetic
console.log(10 + 3);   // 13 — addition
console.log(10 - 3);   // 7  — subtraction
console.log(10 * 3);   // 30 — multiplication
console.log(10 / 3);   // 3.333... — division
console.log(10 % 3);   // 1  — modulus (remainder)
console.log(10 ** 2);  // 100 — exponent (10 squared)

// Special number values
console.log(10 / 0);        // Infinity
console.log("hello" * 2);   // NaN (Not a Number)`,
            caption:
              "Numbers — integers and decimals are the same type in JavaScript",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- BOOLEAN ---
// Only two possible values: true or false
const isLoggedIn = true;
const hasCompletedCourse = false;
const isAdult = age >= 18; // Evaluates to true or false

console.log(isLoggedIn);        // true
console.log(hasCompletedCourse); // false
console.log(isAdult);           // true (if age is 25)

// --- CHECKING TYPE with typeof ---
console.log(typeof "hello");   // "string"
console.log(typeof 42);        // "number"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object" ← a famous JS quirk/bug!`,
            caption:
              "Booleans — true or false values, and the typeof operator",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- TWO MORE IMPORTANT TYPES ---

// undefined — a variable declared but NOT assigned a value
let myVariable;
console.log(myVariable); // undefined
console.log(typeof myVariable); // "undefined"

// null — an INTENTIONAL absence of a value (you set it on purpose)
let selectedUser = null; // No user selected yet
console.log(selectedUser); // null

// The difference:
// undefined = "I forgot to give this a value"
// null      = "I deliberately set this to empty"`,
            caption:
              "undefined vs null — two ways of expressing 'no value'",
          },
        },
        {
          type: "tip",
          text: "💡 Template Literals are your best friend for combining strings and variables. Use backticks (`) instead of quotes, and embed any expression with ${...}. Example: const message = `You scored ${score} out of ${totalQuestions}!`;",
        },
        {
          type: "subheading",
          text: "🖨️ console.log() — Your Best Debugging Tool",
        },
        {
          type: "paragraph",
          text: "console.log() prints output to the browser's developer console (press F12 → Console tab). It's the most important tool for understanding what your code is doing and finding bugs. Use it constantly!",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Log a simple message
console.log("Hello, World!");

// Log a variable
const name = "Alice";
console.log(name); // Alice

// Log multiple values at once
const score = 95;
console.log("Player:", name, "Score:", score); // Player: Alice Score: 95

// Log with a label (very useful for debugging)
console.log("The value of score is:", score);

// You can also use:
console.warn("This is a warning!");  // Yellow warning in console
console.error("This is an error!");  // Red error in console`,
            caption:
              "console.log() — open DevTools (F12) → Console tab to see output",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "Which keyword should you use by DEFAULT when declaring a variable in modern JavaScript?",
            options: ["var", "let", "const", "define"],
            answer: 2,
            explanation:
              "Use const by default — it makes your code clearer and safer by preventing accidental reassignment. Only switch to let when you specifically need to reassign the variable later. Avoid var in modern JavaScript due to its confusing scoping behaviour.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What will console.log(typeof 42) output?",
            options: ['"integer"', '"number"', '"float"', '"digit"'],
            answer: 1,
            explanation:
              'JavaScript has only one number type for both integers and decimals, and typeof identifies it as "number". There is no "integer" or "float" type in JavaScript.',
          },
        },
      ],
    },
    {
      id: "9-2",
      title: "Session 18",
      subtitle: "Operators, Conditionals & User Interaction",
      duration: "90 min",
      icon: "🧠",
      color: "green",
      topics: [
        "Operators (arithmetic, comparison, logical)",
        "Conditionals (if, else, else if)",
        "console.log() and browser console",
        "alert(), prompt(), confirm()",
      ],
      content: [
        {
          type: "heading",
          text: "Operators, Conditionals & User Interaction",
        },
        {
          type: "paragraph",
          text: "Now that you can store data in variables, let's make your code DO something with that data. In this session you'll learn how to compare values, make decisions based on those comparisons, and interact with users through the browser's built-in dialog boxes.",
        },
        {
          type: "subheading",
          text: "➕ Arithmetic Operators",
        },
        {
          type: "paragraph",
          text: "You've already seen these briefly. Arithmetic operators perform mathematical calculations on number values.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const a = 10;
const b = 3;

console.log(a + b);  // 13 — Addition
console.log(a - b);  // 7  — Subtraction
console.log(a * b);  // 30 — Multiplication
console.log(a / b);  // 3.333... — Division
console.log(a % b);  // 1  — Modulus (remainder after division)
console.log(a ** b); // 1000 — Exponentiation (10 to the power of 3)

// Increment & Decrement — very common in loops
let count = 0;
count++;          // Same as: count = count + 1
console.log(count); // 1

count--;          // Same as: count = count - 1
console.log(count); // 0

// Shorthand assignment operators
let total = 100;
total += 50;  // total = total + 50 → 150
total -= 20;  // total = total - 20 → 130
total *= 2;   // total = total * 2  → 260
total /= 4;   // total = total / 4  → 65
console.log(total); // 65`,
            caption:
              "Arithmetic operators and shorthand assignment operators",
          },
        },
        {
          type: "subheading",
          text: "⚖️ Comparison Operators",
        },
        {
          type: "paragraph",
          text: "Comparison operators compare two values and ALWAYS return a Boolean — either true or false. These are the building blocks of every decision your code makes.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const x = 10;
const y = 5;
const z = "10";

// Equality
console.log(x == z);   // true  — loose equality (compares VALUE only, ignores type)
console.log(x === z);  // false — strict equality (compares VALUE and TYPE)
console.log(x !== y);  // true  — strict not-equal
console.log(x != y);   // true  — loose not-equal

// Relational
console.log(x > y);    // true  — greater than
console.log(x < y);    // false — less than
console.log(x >= 10);  // true  — greater than or equal to
console.log(y <= 5);   // true  — less than or equal to`,
            caption:
              "Comparison operators always return true or false",
          },
        },
        {
          type: "warning",
          text: "⚠️ Always use === (strict equality) instead of == (loose equality). Loose equality performs type coercion — it converts types before comparing, which leads to surprising bugs. For example: 0 == false is true, and '' == false is also true. With ===, both would be false. Make === your default habit.",
        },
        {
          type: "subheading",
          text: "🔗 Logical Operators",
        },
        {
          type: "paragraph",
          text: "Logical operators let you combine multiple conditions together. They are essential for writing complex decision logic.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const age = 20;
const hasTicket = true;
const isBanned = false;

// && — AND: BOTH conditions must be true
console.log(age >= 18 && hasTicket);   // true  (20 >= 18 AND hasTicket is true)
console.log(age >= 18 && isBanned);    // false (20 >= 18 but isBanned is true)

// || — OR: AT LEAST ONE condition must be true
console.log(age >= 18 || hasTicket);   // true  (both happen to be true)
console.log(age < 18 || hasTicket);    // true  (first is false, but second is true)
console.log(age < 18 || isBanned);     // false (both are false)

// ! — NOT: REVERSES the boolean value
console.log(!isBanned);   // true  (isBanned is false, so NOT false = true)
console.log(!hasTicket);  // false (hasTicket is true, so NOT true = false)

// Combining operators
const canEnter = age >= 18 && hasTicket && !isBanned;
console.log(canEnter); // true`,
            caption:
              "&& (AND), || (OR), ! (NOT) — the three logical operators",
          },
        },
        {
          type: "analogy",
          text: "🎭 Analogy: Think of logical operators as bouncers at a club. && (AND) is a strict bouncer — you must meet ALL requirements. || (OR) is a lenient bouncer — meeting ANY ONE requirement is enough. ! (NOT) flips the situation — if something IS true, they treat it as if it's NOT.",
        },
        {
          type: "subheading",
          text: "🔀 Conditionals — Making Decisions",
        },
        {
          type: "paragraph",
          text: "Conditionals let your program take different paths depending on whether a condition is true or false. This is the core of all programming logic — the ability to make decisions.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- Basic if statement ---
const temperature = 30;

if (temperature > 25) {
  console.log("It's hot! Wear light clothing.");
}
// If the condition is true → the block runs
// If the condition is false → the block is skipped entirely`,
            caption:
              "Basic if statement — runs the block only if the condition is true",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- if / else ---
const isRaining = false;

if (isRaining) {
  console.log("Take an umbrella!");
} else {
  console.log("Enjoy the sunshine!");
}
// Output: "Enjoy the sunshine!"
// The else block runs when the if condition is FALSE`,
            caption:
              "if/else — one path for true, another path for false",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- if / else if / else ---
const score = 72;

if (score >= 90) {
  console.log("Grade: A — Excellent!");
} else if (score >= 80) {
  console.log("Grade: B — Great work!");
} else if (score >= 70) {
  console.log("Grade: C — Good effort!");
} else if (score >= 60) {
  console.log("Grade: D — Needs improvement.");
} else {
  console.log("Grade: F — Please see your instructor.");
}
// Output: "Grade: C — Good effort!"
// JS checks each condition top-to-bottom and runs the FIRST true one`,
            caption:
              "if/else if/else — handles multiple mutually exclusive conditions",
          },
        },
        {
          type: "tip",
          text: "💡 JavaScript checks conditions from TOP to BOTTOM and stops at the FIRST true condition. So always order your conditions from most specific to least specific. In the grade example above, checking score >= 90 before score >= 70 is critical — otherwise a score of 95 might match the wrong grade.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- Nested if statements ---
const age = 20;
const hasValidID = true;

if (age >= 18) {
  if (hasValidID) {
    console.log("Welcome! You may enter.");
  } else {
    console.log("You need a valid ID to enter.");
  }
} else {
  console.log("Sorry, you must be 18 or older.");
}

// --- Ternary operator (shorthand if/else) ---
// Syntax: condition ? valueIfTrue : valueIfFalse
const accessMessage = age >= 18 ? "Access granted" : "Access denied";
console.log(accessMessage); // "Access granted"`,
            caption:
              "Nested conditionals and the ternary operator shorthand",
          },
        },
        {
          type: "subheading",
          text: "💬 User Interaction — alert, prompt, confirm",
        },
        {
          type: "paragraph",
          text: "The browser provides three built-in dialog functions for basic user interaction. While these are not used in polished production websites (you'd use custom UI instead), they are extremely useful for learning and quick experiments.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- alert() ---
// Shows a message box with an OK button
// Returns: undefined
alert("Welcome to my website!");
alert("This is another alert message.");`,
            caption:
              "alert() — displays a message to the user",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- prompt() ---
// Shows a dialog box with a text INPUT field
// Returns: the string the user typed, OR null if they clicked Cancel

const userName = prompt("What is your name?");
// If user types "Alice" and clicks OK → userName = "Alice"
// If user clicks Cancel → userName = null

if (userName !== null && userName !== "") {
  alert(\`Hello, \${userName}! Welcome to the site.\`);
} else {
  alert("No name entered. Hello, stranger!");
}`,
            caption:
              "prompt() — collects a text input from the user",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- confirm() ---
// Shows a dialog with OK and Cancel buttons
// Returns: true if OK is clicked, false if Cancel is clicked

const wantsNewsletter = confirm("Would you like to subscribe to our newsletter?");

if (wantsNewsletter) {
  alert("Great! You're now subscribed. 🎉");
} else {
  alert("No problem! You won't receive any emails.");
}`,
            caption:
              "confirm() — returns true (OK) or false (Cancel)",
          },
        },
        {
          type: "subheading",
          text: "🔨 Putting It All Together — A Complete Example",
        },
        {
          type: "paragraph",
          text: "Let's combine everything from both sessions into one practical script. This example demonstrates a simple age-gate using prompt, comparison operators, and conditionals.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js — Age Gate with Greeting

// Step 1: Ask for the user's name
const userName = prompt("Welcome! What is your name?");

// Step 2: Check if they actually entered a name
if (userName === null || userName.trim() === "") {
  alert("No name provided. Goodbye!");
} else {
  // Step 3: Ask for their age
  const ageInput = prompt(\`Hi \${userName}! How old are you?\`);
  const age = Number(ageInput); // Convert the string input to a number

  // Step 4: Validate the input is actually a number
  if (isNaN(age) || age <= 0) {
    alert("That doesn't look like a valid age!");
  } else if (age < 13) {
    alert(\`Hi \${userName}! This site is for teens and adults.\`);
  } else if (age < 18) {
    alert(\`Hey \${userName}! Welcome, teen visitor! Some content may be restricted.\`);
  } else {
    alert(\`Welcome, \${userName}! Full access granted. Enjoy the site! 🎉\`);
  }
}`,
            caption:
              "A complete script combining variables, prompt, Number(), conditionals, and template literals",
          },
        },
        {
          type: "info",
          text: "ℹ️ Notice Number() on line 10 above. prompt() always returns a STRING — even if the user types '25', it comes back as the string '25', not the number 25. We use Number() to convert it. Always convert prompt inputs before doing mathematical comparisons. You can also use parseInt() for whole numbers or parseFloat() for decimals.",
        },
        {
          type: "subheading",
          text: "🔍 The Browser Console — Your Debugging Home",
        },
        {
          type: "paragraph",
          text: "The browser's developer console (F12 → Console tab) is where JavaScript output and errors appear. Learning to read the console is one of the most important skills you can develop as a JavaScript developer.",
        },
        {
          type: "list",
          items: [
            "Open DevTools: Press F12 (Windows/Linux) or Cmd+Option+I (Mac)",
            "Go to the Console tab to see console.log() output and errors",
            "Red text = JavaScript errors — click them to see exactly which line caused the error",
            "You can type JavaScript DIRECTLY into the console and run it immediately — great for quick experiments",
            "console.log() can accept multiple arguments: console.log('Score:', score, 'Level:', level)",
            "console.table() displays arrays and objects in a readable table format",
          ],
        },
        {
          type: "tip",
          text: "💡 When your code isn't working as expected, add console.log() statements at different points to see what values your variables hold at each stage. This technique is called 'print debugging' and is used by developers of ALL skill levels.",
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What is the difference between == and === in JavaScript?",
            options: [
              "There is no difference — they do the same thing",
              "== checks value only (loose), === checks value AND type (strict)",
              "== is for numbers, === is for strings",
              "=== checks value only, == checks value and type",
            ],
            answer: 1,
            explanation:
              "=== is the strict equality operator — it compares both the value AND the data type, returning false if they differ. == is loose equality — it performs type coercion before comparing, which can cause unexpected results (e.g. 0 == false is true). Always prefer === in modern JavaScript.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What does prompt() return if the user clicks the Cancel button?",
            options: [
              'An empty string ""',
              "undefined",
              "null",
              "false",
            ],
            answer: 2,
            explanation:
              "prompt() returns null when the user dismisses the dialog by clicking Cancel or pressing Escape. It returns an empty string if the user clicks OK without typing anything. Always check for null before using the result of prompt().",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "Given: const age = 15; — which console.log will print?",
            options: [
              'console.log("Adult") when age >= 18',
              'console.log("Teen") when age >= 13 && age < 18',
              'console.log("Child") when age < 13',
              "None of them — the code will throw an error",
            ],
            answer: 1,
            explanation:
              "age is 15. The condition age >= 13 && age < 18 evaluates to true (15 >= 13 is true AND 15 < 18 is true), so 'Teen' would be logged. The && operator requires BOTH conditions to be true.",
          },
        },
      ],
    },
  ],
  assignment: {
    title: "Week 9 Assignment: Quiz App or Calculator",
    description:
      "Apply your new JavaScript knowledge by building one of two projects entirely in JavaScript. Both projects must use variables, operators, conditionals, and user interaction via prompt/alert/confirm.",
    requirements: [
      "Create an HTML file with a linked external script.js file",
      "Use const and let appropriately throughout your script — avoid var",
      "Use at least three different data types (string, number, boolean)",
      "Use template literals (backtick strings) to build at least two output messages",
      "Use comparison operators (===, !==, >, <, >=, <=) in your conditions",
      "Use at least one logical operator (&& or || or !) in a condition",
      "Implement at least one if / else if / else chain with three or more branches",
      "Use prompt() to collect at least two pieces of input from the user",
      "Use alert() to display results or feedback to the user",
      "Convert prompt input to a number using Number() where appropriate",
      "Log key variable values to the console using console.log() for debugging",
      "Handle edge cases: what if the user cancels prompt, or enters invalid input?",
    ],
    bonusChallenge:
      "Add a scoring system to your quiz that tracks how many questions the user got right out of the total, then display a personalised grade message at the end using an if/else if/else chain (e.g., 'Perfect score!', 'Great job!', 'Keep practising!'). For the calculator bonus: support a running total across multiple calculations using a loop — research the 'while loop' in JavaScript to keep asking for more calculations until the user clicks Cancel on the confirm() dialog.",
  },
},
{
  id: 10,
  title: "Functions, Loops & Arrays",
  description:
    "Level up your JavaScript skills by mastering the three pillars of dynamic programming — functions that encapsulate reusable logic, loops that automate repetition, and arrays that organise collections of data.",
  sessions: [
    {
      id: "10-1",
      title: "Session 19",
      subtitle: "Functions & Scope",
      duration: "90 min",
      icon: "🔧",
      color: "orange",
      topics: [
        "Functions (declaration, expression, arrow functions)",
        "Parameters and return values",
        "Scope (local vs global)",
      ],
      content: [
        {
          type: "heading",
          text: "Functions — Writing Reusable Code",
        },
        {
          type: "paragraph",
          text: "So far, all your JavaScript code has run from top to bottom, once, in order. But what happens when you need to perform the same task multiple times — like validating an input, calculating a total, or displaying a message? Copy-pasting code is never the answer. Functions are the solution.",
        },
        {
          type: "analogy",
          text: "🍳 Analogy: A function is like a recipe. You write it once, give it a name, and then you can 'cook' it as many times as you want just by calling its name. You can even pass in different ingredients (parameters) each time to get different results.",
        },
        {
          type: "subheading",
          text: "📣 Function Declarations",
        },
        {
          type: "paragraph",
          text: "The most traditional way to define a function is with the function keyword followed by a name. Function declarations are 'hoisted' — meaning JavaScript moves them to the top of your code behind the scenes, so you can call them BEFORE they appear in your file.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Defining a function — this does NOT run yet
function greetUser() {
  console.log("Hello! Welcome to the site.");
  console.log("We're glad you're here.");
}

// Calling (invoking) the function — THIS is what runs the code
greetUser(); // Output: Hello! Welcome to the site.
             //         We're glad you're here.

// You can call it as many times as you like
greetUser();
greetUser();

// Because of hoisting, this also works:
sayHello(); // ✅ Called BEFORE the definition — hoisting allows this

function sayHello() {
  console.log("Hello!");
}`,
            caption:
              "Function declarations — defined once, called many times. Hoisted to the top.",
          },
        },
        {
          type: "subheading",
          text: "📥 Parameters & Arguments",
        },
        {
          type: "paragraph",
          text: "A function without inputs is useful, but a function that accepts inputs is POWERFUL. Parameters are the named placeholders defined in the function. Arguments are the actual values you pass in when you call the function.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `//          ↓ parameter   ↓ parameter
function greetByName(firstName, lastName) {
  console.log(\`Hello, \${firstName} \${lastName}! Welcome aboard.\`);
}

//              ↓ argument   ↓ argument
greetByName("Alice", "Smith");  // Hello, Alice Smith! Welcome aboard.
greetByName("Bob",   "Jones");  // Hello, Bob Jones! Welcome aboard.
greetByName("Carol", "White");  // Hello, Carol White! Welcome aboard.

// --- Default parameters ---
// If an argument is NOT provided, use a fallback default value
function greetWithDefault(name = "Stranger") {
  console.log(\`Hello, \${name}!\`);
}

greetWithDefault("Alice"); // Hello, Alice!
greetWithDefault();        // Hello, Stranger! — default kicks in`,
            caption:
              "Parameters are placeholders; arguments are the real values passed in",
          },
        },
        {
          type: "subheading",
          text: "📤 Return Values",
        },
        {
          type: "paragraph",
          text: "Functions can also PRODUCE a value and hand it back to wherever the function was called. This is done with the return keyword. A function that returns a value is far more flexible because you can use the result in calculations, assignments, or other function calls.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Without return — the function just does something (side effect)
function printDouble(number) {
  console.log(number * 2); // Prints to console but returns nothing useful
}

// With return — the function PRODUCES a value
function double(number) {
  return number * 2; // Hands the result back to the caller
}

// Now we can capture and USE that returned value
const result = double(5);
console.log(result); // 10

// Or use it directly in an expression
console.log(double(7) + double(3)); // 14 + 6 = 20

// A more practical example
function calculateTax(price, taxRate) {
  const tax = price * (taxRate / 100);
  return tax;
}

function calculateTotal(price, taxRate) {
  const tax = calculateTax(price, taxRate); // Calling one function inside another!
  return price + tax;
}

const total = calculateTotal(100, 20); // £100 with 20% tax
console.log(\`Total: £\${total}\`);       // Total: £120

// ⚠️ return IMMEDIATELY exits the function
function earlyReturn(number) {
  if (number < 0) {
    return "Negative numbers not allowed"; // Exits here if true
  }
  return number * 10; // Only reached if number >= 0
}

console.log(earlyReturn(-5)); // "Negative numbers not allowed"
console.log(earlyReturn(4));  // 40`,
            caption:
              "return hands a value back to the caller and immediately exits the function",
          },
        },
        {
          type: "tip",
          text: "💡 A function without an explicit return statement returns undefined by default. Always ask yourself: 'Does this function need to produce a value for the rest of the program to use?' If yes, use return. If it just performs an action (like logging or updating the page), a return may not be needed.",
        },
        {
          type: "subheading",
          text: "📝 Function Expressions",
        },
        {
          type: "paragraph",
          text: "A function expression stores a function inside a variable. Unlike function declarations, function expressions are NOT hoisted — you must define them before you call them. They are useful when you want to pass functions around as values.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Function expression — stored in a const variable
const multiply = function(a, b) {
  return a * b;
};

console.log(multiply(3, 4)); // 12
console.log(multiply(7, 2)); // 14

// ❌ This would FAIL because expressions are NOT hoisted
// console.log(subtract(10, 3)); // ReferenceError!

const subtract = function(a, b) {
  return a - b;
};

console.log(subtract(10, 3)); // 7 — works fine AFTER the definition`,
            caption:
              "Function expressions — assigned to variables, NOT hoisted",
          },
        },
        {
          type: "subheading",
          text: "🏹 Arrow Functions",
        },
        {
          type: "paragraph",
          text: "Arrow functions are a shorter, more modern syntax for writing function expressions introduced in ES6. They are extremely common in modern JavaScript — you will see them everywhere in real codebases. They are especially popular when passing functions as arguments.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Traditional function expression
const square = function(number) {
  return number * number;
};

// ✅ Arrow function — equivalent, but shorter
const squareArrow = (number) => {
  return number * number;
};

// ✅ Concise arrow function — when body is a SINGLE expression,
//    you can drop the curly braces AND the return keyword
const squareConcise = (number) => number * number;

console.log(square(5));        // 25
console.log(squareArrow(5));   // 25
console.log(squareConcise(5)); // 25

// Single parameter — parentheses are optional
const triple = number => number * 3;
console.log(triple(6)); // 18

// No parameters — parentheses are REQUIRED
const getGreeting = () => "Hello, World!";
console.log(getGreeting()); // Hello, World!

// Multiple parameters — parentheses REQUIRED
const add = (a, b) => a + b;
console.log(add(4, 6)); // 10

// Multi-line arrow function — needs curly braces AND explicit return
const calculateGrade = (score) => {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
};

console.log(calculateGrade(85)); // "B"`,
            caption:
              "Arrow functions — from verbose to concise. All three square variants are identical.",
          },
        },
        {
          type: "info",
          text: "ℹ️ Which function style should you use? Function declarations are great for main, named utility functions you'll call throughout your code. Arrow functions are perfect for short, single-purpose functions — especially when passing a function as an argument to another function (as you'll see with array methods in Session 20). Both are valid; consistency matters most.",
        },
        {
          type: "subheading",
          text: "🔭 Scope — Where Variables Live",
        },
        {
          type: "paragraph",
          text: "Scope determines WHERE in your code a variable can be accessed. JavaScript has three types of scope: global, function (local), and block scope. Understanding scope prevents bugs where variables unexpectedly bleed into places they shouldn't.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- GLOBAL SCOPE ---
// Declared outside any function or block
// Accessible EVERYWHERE in your script
const appName = "My App"; // Global variable

function displayApp() {
  console.log(appName); // ✅ Can access global variable
}

displayApp(); // "My App"
console.log(appName); // ✅ "My App"`,
            caption:
              "Global scope — variables declared outside functions are accessible everywhere",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- FUNCTION (LOCAL) SCOPE ---
// Variables declared INSIDE a function only exist within that function
function calculateDiscount(price) {
  const discountRate = 0.1; // LOCAL variable — only exists inside this function
  const discount = price * discountRate;
  return price - discount;
}

console.log(calculateDiscount(100)); // 90
// console.log(discountRate); // ❌ ReferenceError — discountRate doesn't exist here!

// Each function call gets its OWN separate scope
function counter() {
  let count = 0; // Fresh copy for every call
  count++;
  console.log(count);
}

counter(); // 1
counter(); // 1 — NOT 2! Each call starts fresh`,
            caption:
              "Function scope — variables inside a function are invisible outside it",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- BLOCK SCOPE ---
// let and const are block-scoped — they only exist within their { } block
// var is NOT block-scoped (another reason to avoid it!)

if (true) {
  const blockVariable = "I only exist in this if-block";
  let anotherBlockVar = "Me too!";
  var leakyVariable = "I leak out! (var is not block-scoped)";

  console.log(blockVariable);    // ✅ Works inside the block
}

// console.log(blockVariable);   // ❌ ReferenceError — out of scope
// console.log(anotherBlockVar); // ❌ ReferenceError — out of scope
console.log(leakyVariable);      // ✅ "I leak out!" — var ignores block scope

// --- Scope Chain ---
// Inner scopes CAN access outer scope variables
const outerValue = "I'm outer";

function outerFunction() {
  const middleValue = "I'm middle";

  function innerFunction() {
    const innerValue = "I'm inner";
    // Inner can see ALL of these:
    console.log(outerValue);  // ✅ "I'm outer"
    console.log(middleValue); // ✅ "I'm middle"
    console.log(innerValue);  // ✅ "I'm inner"
  }

  innerFunction();
  // console.log(innerValue); // ❌ Can't reach INTO inner scope from here
}

outerFunction();`,
            caption:
              "Block scope and the scope chain — inner scopes see outer variables, not vice versa",
          },
        },
        {
          type: "warning",
          text: "⚠️ Avoid polluting global scope! Declaring too many global variables causes naming conflicts and hard-to-track bugs, especially as your programs grow. Keep variables as LOCAL as possible — declare them in the smallest scope where they're needed. A good rule: if a variable is only needed inside a function, declare it inside that function.",
        },
        {
          type: "subheading",
          text: "🔨 Putting It All Together",
        },
        {
          type: "paragraph",
          text: "Let's build a small temperature converter that demonstrates function declarations, parameters, return values, and multiple arrow functions working together.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js — Temperature Converter

// Arrow functions for each conversion
const celsiusToFahrenheit = (celsius) => (celsius * 9) / 5 + 32;
const fahrenheitToCelsius = (fahrenheit) => ((fahrenheit - 32) * 5) / 9;
const celsiusToKelvin     = (celsius) => celsius + 273.15;

// A function that uses ALL of the above and returns a formatted report
function getTemperatureReport(celsius) {
  const fahrenheit = celsiusToFahrenheit(celsius);
  const kelvin     = celsiusToKelvin(celsius);

  return (
    \`Temperature Report for \${celsius}°C:\n\` +
    \`  Fahrenheit : \${fahrenheit.toFixed(2)}°F\n\` +
    \`  Kelvin     : \${kelvin.toFixed(2)}K\`
  );
}

// Main program — get input from user
const input = prompt("Enter a temperature in Celsius:");
const celsius = Number(input);

if (isNaN(celsius)) {
  alert("Please enter a valid number.");
} else {
  const report = getTemperatureReport(celsius);
  alert(report);
  console.log(report);
}`,
            caption:
              "Temperature converter — combining arrow functions, function declarations, parameters, and return values",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What is the key difference between a function declaration and a function expression regarding hoisting?",
            options: [
              "Function expressions are hoisted; function declarations are not",
              "Function declarations are hoisted and can be called before they are defined; function expressions are not",
              "Both are hoisted in exactly the same way",
              "Neither is hoisted — you must always define before calling",
            ],
            answer: 1,
            explanation:
              "Function declarations are hoisted to the top of their scope by JavaScript, meaning you can call them before they appear in the code. Function expressions (including arrow functions stored in variables) are NOT hoisted — calling them before their definition causes a ReferenceError.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What will the following code log? const add = (a, b) => a + b; console.log(add(3, 4));",
            options: [
              "undefined",
              "34 (string concatenation)",
              "7",
              "A SyntaxError",
            ],
            answer: 2,
            explanation:
              "This is a concise arrow function that implicitly returns a + b. Since both 3 and 4 are numbers, the + operator performs addition and the function returns 7. If they were strings it would concatenate, but number literals are always treated as numbers.",
          },
        },
      ],
    },
    {
      id: "10-2",
      title: "Session 20",
      subtitle: "Arrays & Loops",
      duration: "90 min",
      icon: "🔁",
      color: "teal",
      topics: [
        "Arrays (creating, accessing, methods: .push(), .pop(), .length)",
        "Loops (for, while, forEach)",
        "Looping through arrays",
      ],
      content: [
        {
          type: "heading",
          text: "Arrays & Loops — Working With Collections",
        },
        {
          type: "paragraph",
          text: "Imagine you're building a to-do list app. You could create separate variables for every task — task1, task2, task3... But what if there are 100 tasks? Or 1,000? Arrays solve this problem by letting you store any number of related values in a single, ordered collection. Pair them with loops — which automate repetition — and you have two of the most powerful tools in all of programming.",
        },
        {
          type: "subheading",
          text: "📦 What Is an Array?",
        },
        {
          type: "analogy",
          text: "🚌 Analogy: An array is like a bus with numbered seats. Each seat (index) holds one passenger (value). The seats are numbered starting from 0, not 1. The bus has a fixed order — seat 0 is always at the front — but you can add or remove passengers.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Creating arrays — use square brackets []
const fruits = ["apple", "banana", "cherry"];
const numbers = [10, 20, 30, 40, 50];
const mixed = ["Alice", 25, true, null]; // Arrays can hold any types
const empty = []; // An empty array — valid and common!

// Arrays are ORDERED — each item has an index starting from 0
//                 index:  0         1         2
const colours = ["red", "green", "blue"];

// Accessing elements by index
console.log(colours[0]); // "red"
console.log(colours[1]); // "green"
console.log(colours[2]); // "blue"
console.log(colours[3]); // undefined — index doesn't exist

// .length property — number of items in the array
console.log(colours.length); // 3

// Accessing the LAST element (works for any size array)
console.log(colours[colours.length - 1]); // "blue"

// Modifying an element by index
colours[1] = "yellow";
console.log(colours); // ["red", "yellow", "blue"]`,
            caption:
              "Arrays store ordered collections. Indexing starts at 0.",
          },
        },
        {
          type: "warning",
          text: "⚠️ Off-by-One Error: The most common array mistake! If an array has 3 items, their indices are 0, 1, and 2 — NOT 1, 2, and 3. The last valid index is always array.length - 1. Accessing array[array.length] returns undefined.",
        },
        {
          type: "subheading",
          text: "🛠️ Essential Array Methods",
        },
        {
          type: "paragraph",
          text: "Arrays come with built-in methods for adding, removing, and inspecting items. These are the methods you will use in practically every JavaScript project.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const tasks = ["Buy groceries", "Walk the dog"];

// --- .push() — Add item(s) to the END ---
tasks.push("Read a book");
console.log(tasks); // ["Buy groceries", "Walk the dog", "Read a book"]

tasks.push("Exercise", "Cook dinner"); // Push multiple at once
console.log(tasks.length); // 5

// --- .pop() — Remove and RETURN the LAST item ---
const lastTask = tasks.pop();
console.log(lastTask); // "Cook dinner" — the removed item
console.log(tasks);    // ["Buy groceries", "Walk the dog", "Read a book", "Exercise"]

// --- .unshift() — Add item(s) to the BEGINNING ---
tasks.unshift("Wake up early");
console.log(tasks[0]); // "Wake up early"

// --- .shift() — Remove and return the FIRST item ---
const firstTask = tasks.shift();
console.log(firstTask); // "Wake up early"

// --- .indexOf() — Find the index of an item (-1 if not found) ---
console.log(tasks.indexOf("Walk the dog")); // 1
console.log(tasks.indexOf("Fly to moon")); // -1

// --- .includes() — Check if an item EXISTS (returns boolean) ---
console.log(tasks.includes("Walk the dog")); // true
console.log(tasks.includes("Fly to moon"));  // false

// --- .splice() — Remove/replace items at a specific index ---
// splice(startIndex, deleteCount, ...itemsToInsert)
tasks.splice(1, 1); // Remove 1 item at index 1
console.log(tasks);

// --- .join() — Join all items into a single string ---
const taskList = tasks.join(", ");
console.log(taskList); // "Buy groceries, Read a book, Exercise"`,
            caption:
              "Core array methods — push, pop, unshift, shift, indexOf, includes, splice, join",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// --- .slice() — Return a portion of the array (NON-destructive) ---
const letters = ["a", "b", "c", "d", "e"];

const middle = letters.slice(1, 4); // From index 1 up to (NOT including) index 4
console.log(middle);   // ["b", "c", "d"]
console.log(letters);  // ["a", "b", "c", "d", "e"] — original unchanged!

// --- .reverse() — Reverse the array IN PLACE ---
const nums = [1, 2, 3, 4, 5];
nums.reverse();
console.log(nums); // [5, 4, 3, 2, 1]

// --- .concat() — Merge two arrays into a new one ---
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = arr1.concat(arr2);
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Modern alternative using spread operator (...)
const combinedSpread = [...arr1, ...arr2];
console.log(combinedSpread); // [1, 2, 3, 4, 5, 6]`,
            caption:
              "slice (non-destructive), reverse, concat, and the spread operator",
          },
        },
        {
          type: "subheading",
          text: "🔁 The for Loop",
        },
        {
          type: "paragraph",
          text: "A loop runs a block of code repeatedly until a condition is no longer true. The classic for loop gives you precise control over exactly how many times the code runs. It has three parts: an initialiser, a condition, and an update expression.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Anatomy of a for loop:
// for (initialiser; condition; update) { body }

for (let i = 0; i < 5; i++) {
  console.log(\`Iteration number \${i}\`);
}
// Output:
// Iteration number 0
// Iteration number 1
// Iteration number 2
// Iteration number 3
// Iteration number 4

// ↑ Starts at i=0, runs WHILE i < 5, increments i by 1 each time
// The loop body runs 5 times (i = 0, 1, 2, 3, 4)
// When i reaches 5, the condition (5 < 5) is false → loop stops

// Counting DOWN
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("Blast off! 🚀");

// Counting in steps of 2
for (let i = 0; i <= 20; i += 2) {
  console.log(i); // 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
}`,
            caption:
              "The for loop — initialiser runs once, condition checked before each iteration, update runs after",
          },
        },
        {
          type: "subheading",
          text: "🔁 Looping Through Arrays with for",
        },
        {
          type: "paragraph",
          text: "The most common use of a for loop is iterating through every element of an array. By using the loop variable as the index, you can process each item in turn.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const shoppingList = ["milk", "eggs", "bread", "butter", "coffee"];

// Loop through every item using index
for (let i = 0; i < shoppingList.length; i++) {
  console.log(\`Item \${i + 1}: \${shoppingList[i]}\`);
}
// Output:
// Item 1: milk
// Item 2: eggs
// Item 3: bread
// Item 4: butter
// Item 5: coffee

// Practical example — sum all numbers in an array
const scores = [85, 92, 78, 95, 88];
let total = 0;

for (let i = 0; i < scores.length; i++) {
  total += scores[i]; // Add each score to the running total
}

const average = total / scores.length;
console.log(\`Total: \${total}\`);           // Total: 438
console.log(\`Average: \${average}\`);       // Average: 87.6
console.log(\`Highest possible: \${Math.max(...scores)}\`); // 95`,
            caption:
              "Using a for loop to iterate arrays — always use .length as the condition",
          },
        },
        {
          type: "subheading",
          text: "🔁 The while Loop",
        },
        {
          type: "paragraph",
          text: "A while loop keeps running as long as its condition is true. It's best used when you DON'T know in advance how many iterations you need — for example, keeping a game running until the player loses, or asking for input until the user provides something valid.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Basic while loop
let countdown = 5;

while (countdown > 0) {
  console.log(\`Countdown: \${countdown}\`);
  countdown--; // ⚠️ MUST change the variable — otherwise infinite loop!
}
console.log("Go!");

// Practical example — keep asking until valid input is given
let userAge = null;

while (userAge === null || isNaN(userAge) || userAge <= 0) {
  const input = prompt("Please enter your age (must be a positive number):");
  
  if (input === null) {
    // User clicked Cancel — break out of the loop
    break;
  }
  
  userAge = Number(input);
}

if (userAge !== null && userAge > 0) {
  console.log(\`Your age is: \${userAge}\`);
}`,
            caption:
              "while loop — runs until condition is false. Always ensure the condition can become false!",
          },
        },
        {
          type: "warning",
          text: "⚠️ Infinite Loops: If your while loop's condition never becomes false, your browser will freeze and crash the tab! Always double-check that something inside the loop moves you closer to the exit condition. When experimenting, save your work first.",
        },
        {
          type: "subheading",
          text: "🔁 The forEach Method",
        },
        {
          type: "paragraph",
          text: "Arrays have a built-in forEach method that is the most elegant way to loop through every element. Instead of managing an index variable yourself, you pass a callback function — and forEach calls it once for each item in the array.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const colours = ["red", "green", "blue", "yellow"];

// forEach with an arrow function (most common style)
colours.forEach((colour) => {
  console.log(\`Colour: \${colour}\`);
});
// Output:
// Colour: red
// Colour: green
// Colour: blue
// Colour: yellow

// forEach also provides the INDEX as an optional second parameter
colours.forEach((colour, index) => {
  console.log(\`\${index + 1}. \${colour}\`);
});
// Output:
// 1. red
// 2. green
// 3. blue
// 4. yellow

// Practical example — building a summary from an array
const todoItems = ["Buy milk", "Call dentist", "Finish assignment"];
let summary = "Your To-Do List:\n";

todoItems.forEach((item, index) => {
  summary += \`  \${index + 1}. \${item}\n\`;
});

console.log(summary);
alert(summary);`,
            caption:
              "forEach — the cleanest way to iterate an array. Callback receives (item, index).",
          },
        },
        {
          type: "tip",
          text: "💡 When to use which loop? Use for when you need precise index control, want to count up/down by custom steps, or need to break out early. Use forEach when you simply want to do something with every element of an array — it reads more clearly. Use while when you don't know how many iterations are needed in advance.",
        },
        {
          type: "subheading",
          text: "⚡ Powerful Array Methods — map, filter, find",
        },
        {
          type: "paragraph",
          text: "Beyond forEach, arrays have three higher-order methods that transform or search data in a single, expressive line. These are used constantly in modern JavaScript — even in your first session with them, aim to understand what they return.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const prices = [10, 25, 8, 42, 15, 3, 30];

// --- .map() --- 
// Creates a NEW array by transforming every element
// Original array is NOT changed
const discountedPrices = prices.map((price) => price * 0.9); // 10% off everything
console.log(discountedPrices); // [9, 22.5, 7.2, 37.8, 13.5, 2.7, 27]
console.log(prices);           // [10, 25, 8, 42, 15, 3, 30] — unchanged!

// --- .filter() ---
// Creates a NEW array with only elements that PASS a test
const affordableItems = prices.filter((price) => price < 20);
console.log(affordableItems); // [10, 8, 15, 3]

const expensiveItems = prices.filter((price) => price >= 25);
console.log(expensiveItems); // [25, 42, 30]

// --- .find() ---
// Returns the FIRST element that passes a test (or undefined if none)
const firstExpensive = prices.find((price) => price > 20);
console.log(firstExpensive); // 25

// Chaining methods — filter THEN map in one elegant expression
const discountedExpensive = prices
  .filter((price) => price >= 20)   // Keep only >= 20
  .map((price) => price * 0.8);     // Apply 20% discount to those

console.log(discountedExpensive); // [20, 33.6, 12, 24]`,
            caption:
              "map (transform all), filter (keep matching), find (first match) — all return new arrays",
          },
        },
        {
          type: "subheading",
          text: "🔨 Putting It All Together — To-Do List Preview",
        },
        {
          type: "paragraph",
          text: "Here's a console-based to-do list that combines arrays, functions, loops, and all the methods from this session. This is the foundation of your Week 10 assignment.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js — Console To-Do List

// --- Data ---
const todos = [];

// --- Functions ---
function addTodo(task) {
  if (task && task.trim() !== "") {
    todos.push(task.trim());
    console.log(\`✅ Added: "\${task.trim()}"\`);
  } else {
    console.log("⚠️ Cannot add an empty task.");
  }
}

function removeTodo(index) {
  if (index >= 0 && index < todos.length) {
    const removed = todos.splice(index, 1);
    console.log(\`🗑️ Removed: "\${removed[0]}"\`);
  } else {
    console.log("⚠️ Invalid index.");
  }
}

function displayTodos() {
  if (todos.length === 0) {
    console.log("📋 Your to-do list is empty!");
    return;
  }

  console.log(\`\n📋 To-Do List (\${todos.length} items):\`);
  todos.forEach((task, index) => {
    console.log(\`  \${index + 1}. \${task}\`);
  });
  console.log(""); // blank line for readability
}

function getTodoCount() {
  return todos.length;
}

// --- Main Program ---
addTodo("Buy groceries");
addTodo("Walk the dog");
addTodo("Finish JavaScript assignment");
addTodo(""); // Should warn about empty task

displayTodos();

removeTodo(1); // Remove "Walk the dog"
displayTodos();

console.log(\`Tasks remaining: \${getTodoCount()}\`);`,
            caption:
              "A console-based to-do list — the foundation of your Week 10 assignment",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What does the .filter() array method return?",
            options: [
              "The first element that matches the condition",
              "true or false depending on whether any element matches",
              "A new array containing only the elements that pass the test",
              "The original array modified in place",
            ],
            answer: 2,
            explanation:
              "filter() creates and returns a BRAND NEW array containing only the elements for which the callback function returned true. The original array is never modified. If no elements pass the test, it returns an empty array — never undefined or null.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "Given const arr = ['a', 'b', 'c']; — what does arr[arr.length - 1] return?",
            options: ["undefined", '"b"', '"c"', '"a"'],
            answer: 2,
            explanation:
              "arr.length is 3, so arr.length - 1 is 2. arr[2] is 'c' — the last element. This pattern (array[array.length - 1]) is the standard way to access the last element of any array regardless of its size.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What is the key danger of a while loop that you must always guard against?",
            options: [
              "It can only iterate arrays, not other data",
              "It always runs at least once even if the condition is false",
              "The condition may never become false, causing an infinite loop that crashes the browser",
              "It cannot use break or return statements",
            ],
            answer: 2,
            explanation:
              "A while loop checks its condition before every iteration and keeps running as long as it is true. If the condition never becomes false — usually because the variable controlling it is never updated inside the loop — it runs forever, freezing and crashing the browser tab. Always ensure something inside the loop moves you toward the exit condition.",
          },
        },
      ],
    },
  ],
  assignment: {
    title: "Week 10 Assignment: Dynamic To-Do List",
    description:
      "Build an interactive to-do list application that runs in the browser using prompt, alert, and confirm dialogs to manage a live array of tasks. This project ties together everything from Weeks 9 and 10 — variables, conditionals, functions, arrays, and loops.",
    requirements: [
      "Create an HTML file with a linked external script.js file",
      "Store all tasks in a single const array declared at the top of your script",
      "Write a named addTask(taskName) function that validates input and pushes to the array",
      "Write a named removeTask(index) function that uses splice() to remove a task by index",
      "Write a displayTasks() function that loops through the array and builds a formatted string showing all tasks with their numbers",
      "Write a getTaskCount() function that returns the current number of tasks",
      "Use a while loop to keep the app running — show a menu via prompt and process the user's choice with if/else if/else",
      "Menu must offer at least three options: View tasks, Add a task, Remove a task, and Quit",
      "Use confirm() when the user chooses to remove a task to ask 'Are you sure?' before deleting",
      "Handle edge cases: empty task name, invalid remove index, removing from an empty list",
      "Use forEach or a for loop inside displayTasks() to iterate the array",
      "Use console.log() throughout to log actions for debugging",
    ],
    bonusChallenge:
      "Add a 'Mark as complete' feature by storing tasks as objects ({ task: 'Buy milk', completed: false }) instead of plain strings. Add a toggleComplete(index) function that flips the completed property. Update displayTasks() to prefix completed tasks with '✅' and pending tasks with '⬜'. Then add a fifth menu option — 'Show only incomplete tasks' — that uses .filter() to display only tasks where completed is false.",
  },
},
{
  id: 11,
  title: "DOM Manipulation",
  description:
    "Step into the real power of JavaScript — controlling the browser itself. Learn to select, modify, create, and delete HTML elements dynamically, and wire up event listeners that make your pages respond instantly to user actions.",
  sessions: [
    {
      id: "11-1",
      title: "Session 21",
      subtitle: "The DOM & Manipulating Elements",
      duration: "90 min",
      icon: "🌳",
      color: "emerald",
      topics: [
        "What is the DOM?",
        "Selecting elements (getElementById, querySelector, querySelectorAll)",
        "Changing content (innerHTML, textContent)",
        "Changing styles with JS",
      ],
      content: [
        {
          type: "heading",
          text: "The DOM — JavaScript's Window Into the Page",
        },
        {
          type: "paragraph",
          text: "Up to now, your JavaScript has lived in a bubble — printing to the console, showing alert boxes, and crunching numbers. But none of it touched the actual webpage. The DOM is the bridge that changes everything. It lets JavaScript read, modify, add, and delete anything on the page — in real time, without a single page reload.",
        },
        {
          type: "subheading",
          text: "🌳 What Is the DOM?",
        },
        {
          type: "paragraph",
          text: "When a browser loads an HTML file, it doesn't just display it — it parses the HTML and builds an internal model called the Document Object Model (DOM). The DOM represents every HTML element as a JavaScript object organised in a tree structure, with the document at the root. JavaScript can then interact with that tree to make live changes.",
        },
        {
          type: "analogy",
          text: "🏗️ Analogy: Your HTML file is like an architectural blueprint. The DOM is the actual building the browser constructs from that blueprint. JavaScript is the renovation crew — they can walk through the building, repaint walls, knock down partitions, and add new rooms, all without ever touching the original blueprint.",
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!-- Your HTML blueprint -->
<!DOCTYPE html>
<html>
  <head>
    <title>DOM Example</title>
  </head>
  <body>
    <h1 id="main-title">Hello World</h1>
    <p class="intro">Welcome to my page.</p>
    <ul id="fruit-list">
      <li>Apple</li>
      <li>Banana</li>
    </ul>
  </body>
</html>

<!--
The browser builds this DOM tree:
document
└── html
    ├── head
    │   └── title ("DOM Example")
    └── body
        ├── h1#main-title ("Hello World")
        ├── p.intro ("Welcome to my page.")
        └── ul#fruit-list
            ├── li ("Apple")
            └── li ("Banana")
-->`,
            caption:
              "Your HTML is parsed into a tree of node objects — this is the DOM",
          },
        },
        {
          type: "info",
          text: "ℹ️ The global document object is JavaScript's entry point to the entire DOM. It represents the whole page and provides all the methods you need to find and manipulate elements. You never need to import it — it is always available in the browser.",
        },
        {
          type: "subheading",
          text: "🔍 Selecting Elements",
        },
        {
          type: "paragraph",
          text: "Before you can change anything, you need to find it. JavaScript gives you several methods to select elements from the DOM. Think of them as different search tools — some search by ID, some by CSS class, some by any CSS selector you like.",
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Selecting Elements</title>
  </head>
  <body>
    <h1 id="page-title">My Page</h1>
    <p class="description">First description paragraph.</p>
    <p class="description">Second description paragraph.</p>
    <button class="btn btn-primary">Click Me</button>
    <input type="text" id="username-input" placeholder="Enter name">
    <ul id="task-list">
      <li data-id="1">Task One</li>
      <li data-id="2">Task Two</li>
    </ul>

    <script src="script.js"></script>
  </body>
</html>`,
            caption:
              "index.html — the page we will select elements from in script.js",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js

// ── getElementById ───────────────────────────────────────────────
// Selects ONE element by its id attribute
// Returns the element, or null if not found
const title = document.getElementById("page-title");
console.log(title);           // <h1 id="page-title">My Page</h1>
console.log(title.textContent); // "My Page"

const input = document.getElementById("username-input");
console.log(input); // <input type="text" ...>

// ── querySelector ────────────────────────────────────────────────
// Selects the FIRST element matching a CSS selector
// Accepts any valid CSS selector string — extremely flexible
const firstDescription = document.querySelector(".description");
console.log(firstDescription.textContent); // "First description paragraph."

const btn = document.querySelector(".btn");          // First element with class "btn"
const titleQ = document.querySelector("#page-title"); // Same as getElementById
const firstLi = document.querySelector("li");         // First <li> on the page
const primaryBtn = document.querySelector(".btn.btn-primary"); // Both classes

// ── querySelectorAll ─────────────────────────────────────────────
// Selects ALL elements matching a CSS selector
// Returns a NodeList (similar to an array — you can loop over it)
const allDescriptions = document.querySelectorAll(".description");
console.log(allDescriptions.length); // 2

const allListItems = document.querySelectorAll("#task-list li");
console.log(allListItems.length); // 2

// Looping over a NodeList with forEach
allDescriptions.forEach((para) => {
  console.log(para.textContent);
});
// "First description paragraph."
// "Second description paragraph."`,
            caption:
              "Three selectors: getElementById (by ID), querySelector (first match), querySelectorAll (all matches)",
          },
        },
        {
          type: "tip",
          text: "💡 querySelector vs getElementById: querySelector is more versatile — it accepts any CSS selector and can replace getElementById entirely. However getElementById is marginally faster and its intent is immediately obvious. A common convention: use getElementById when selecting by ID, and querySelector / querySelectorAll for everything else.",
        },
        {
          type: "warning",
          text: "⚠️ Always check for null! If you try to select an element that doesn't exist — perhaps because of a typo in the ID or because the script runs before the HTML loads — the result is null. Calling .textContent on null will throw a TypeError and crash your script. Either place your <script> tag at the bottom of <body>, or check: if (element !== null) { ... }.",
        },
        {
          type: "subheading",
          text: "✏️ Changing Content — textContent & innerHTML",
        },
        {
          type: "paragraph",
          text: "Once you have a reference to an element, you can read or overwrite its content using two properties: textContent and innerHTML. They look similar but behave very differently — choosing the right one matters.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const title = document.getElementById("page-title");

// ── Reading content ───────────────────────────────────────────────
console.log(title.textContent); // "My Page"
console.log(title.innerHTML);   // "My Page" (same here — no child tags)

// ── textContent — PLAIN TEXT only ────────────────────────────────
// Sets the raw text inside an element
// Any HTML tags in the string are treated as literal characters (safe!)
title.textContent = "Welcome to My Portfolio";
console.log(title.textContent); // "Welcome to My Portfolio"

// If you set HTML tags with textContent, they appear as text on screen
title.textContent = "<em>Hello</em>"; // Renders: <em>Hello</em> (literally)

// ── innerHTML — PARSES HTML ───────────────────────────────────────
// Sets the HTML content inside an element
// HTML tags ARE interpreted and rendered by the browser
title.innerHTML = "Welcome to <em>My</em> Portfolio";
// Renders: Welcome to *My* Portfolio (em tag makes "My" italic)

const list = document.getElementById("task-list");
list.innerHTML = \`
  <li>✅ Completed Task</li>
  <li>⬜ Pending Task</li>
  <li><strong>🔥 Urgent Task</strong></li>
\`;
// The entire list content is replaced with these three new items`,
            caption:
              "textContent sets plain text safely; innerHTML parses and renders HTML tags",
          },
        },
        {
          type: "warning",
          text: "⚠️ Security Warning — XSS Attacks: Never use innerHTML with content that comes from user input (e.g. from a text field or URL parameter) without sanitising it first. A malicious user could inject a <script> tag and run harmful code on your page. This is called Cross-Site Scripting (XSS). Rule of thumb: use textContent when inserting user-provided text, innerHTML only for your own trusted HTML strings.",
        },
        {
          type: "subheading",
          text: "🏷️ Reading & Changing Attributes",
        },
        {
          type: "paragraph",
          text: "HTML elements have attributes like id, class, src, href, placeholder, and data-* values. JavaScript lets you read and modify all of them.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const input = document.getElementById("username-input");

// ── Reading attributes ────────────────────────────────────────────
console.log(input.getAttribute("placeholder")); // "Enter name"
console.log(input.getAttribute("type"));        // "text"
console.log(input.id);                          // "username-input" (direct property)

// ── Setting attributes ────────────────────────────────────────────
input.setAttribute("placeholder", "Enter your full name");
input.setAttribute("type", "email"); // Change text input to email input

// ── Direct property access (common shorthand) ─────────────────────
const link = document.querySelector("a");
link.href  = "https://example.com"; // Same as setAttribute("href", ...)

const img = document.querySelector("img");
img.src = "new-image.jpg";
img.alt = "A description of the new image";

// ── Working with data attributes ──────────────────────────────────
const firstTask = document.querySelector("li");
console.log(firstTask.getAttribute("data-id")); // "1"
console.log(firstTask.dataset.id);              // "1" — shorthand via dataset

// ── classList — the cleanest way to manage CSS classes ───────────
const btn = document.querySelector(".btn");

btn.classList.add("active");           // Add a class
btn.classList.remove("btn-primary");   // Remove a class
btn.classList.toggle("hidden");        // Add if absent, remove if present
btn.classList.contains("active");      // true — check if class exists
console.log(btn.className);            // "btn active" — all current classes`,
            caption:
              "getAttribute/setAttribute, direct properties, dataset, and classList",
          },
        },
        {
          type: "subheading",
          text: "🎨 Changing Styles with JavaScript",
        },
        {
          type: "paragraph",
          text: "JavaScript can directly read and set CSS styles on any element via the style property. However, the recommended approach for most style changes is to add or remove CSS classes — keeping your styling concerns inside your CSS file and your logic inside your JS file.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const title = document.getElementById("page-title");

// ── Inline styles via .style ──────────────────────────────────────
// CSS property names become camelCase in JavaScript
// background-color → backgroundColor
// font-size        → fontSize
// border-radius    → borderRadius

title.style.color           = "royalblue";
title.style.fontSize        = "3rem";
title.style.backgroundColor = "#f0f4ff";
title.style.padding         = "1rem 2rem";
title.style.borderRadius    = "8px";
title.style.textAlign       = "center";

// Reading a computed style (what the browser actually applies)
const computedStyle = window.getComputedStyle(title);
console.log(computedStyle.fontSize); // e.g. "48px"

// ── Removing an inline style ──────────────────────────────────────
title.style.color = ""; // Set to empty string to remove the inline style

// ── ✅ PREFERRED: Toggle CSS classes instead ──────────────────────
// Define your styles in CSS, then add/remove the class with JS
// This keeps a clean separation between structure, style, and behaviour`,
            caption:
              "Direct style manipulation — useful for dynamic values; prefer classList for static styles",
          },
        },
        {
          type: "code",
          code: {
            language: "css",
            code: `/* styles.css */

/* Base button style */
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

/* Class toggled on by JavaScript */
.btn.active {
  background-color: #3b82f6;
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

/* Class toggled to hide elements */
.hidden {
  display: none;
}

/* Class toggled to highlight something */
.highlight {
  background-color: #fef9c3;
  border: 2px solid #eab308;
  border-radius: 4px;
  padding: 0.25rem;
}`,
            caption:
              "styles.css — define visual states as classes; JS just adds and removes them",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js — toggle classes instead of setting inline styles

const btn   = document.querySelector(".btn");
const title = document.getElementById("page-title");
const panel = document.querySelector(".info-panel");

// Toggle the active appearance class
btn.classList.toggle("active"); // JS adds/removes, CSS handles visuals

// Show or hide an element
panel.classList.add("hidden");    // Hide
panel.classList.remove("hidden"); // Show
panel.classList.toggle("hidden"); // Flip between hidden and visible

// Highlight a heading temporarily
title.classList.add("highlight");
// Remove it after 2 seconds (we'll cover setTimeout properly soon)
setTimeout(() => title.classList.remove("highlight"), 2000);`,
            caption:
              "Use classList to toggle pre-written CSS classes — cleaner and more maintainable",
          },
        },
        {
          type: "subheading",
          text: "🔨 Putting It All Together — Live Content Updater",
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Profile Card</title>
    <style>
      body { font-family: sans-serif; display: flex; justify-content: center; padding: 2rem; }
      .card { border: 1px solid #e2e8f0; border-radius: 12px; padding: 2rem; width: 300px; text-align: center; }
      .card h2 { margin: 0 0 0.5rem; }
      .card p  { color: #64748b; }
      .badge { display: inline-block; padding: 0.25rem 0.75rem; border-radius: 999px;
               background: #dbeafe; color: #1d4ed8; font-size: 0.875rem; }
      .card.premium { border-color: #f59e0b; background: #fffbeb; }
    </style>
  </head>
  <body>
    <div class="card" id="profile-card">
      <h2 id="card-name">Jane Doe</h2>
      <p id="card-bio">Web developer and coffee enthusiast.</p>
      <span class="badge" id="card-badge">Free Plan</span>
    </div>

    <script src="script.js"></script>
  </body>
</html>`,
            caption: "index.html — a profile card we will update live with JS",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js — update the profile card using DOM manipulation

const card  = document.getElementById("profile-card");
const name  = document.getElementById("card-name");
const bio   = document.getElementById("card-bio");
const badge = document.getElementById("card-badge");

// Ask the user for their info
const userName = prompt("Enter your name:") || "Anonymous";
const userBio  = prompt("Enter a short bio:") || "No bio provided.";
const isPremium = confirm("Do you have a premium account?");

// Update text content
name.textContent = userName;
bio.textContent  = userBio;

// Conditionally update styles and content
if (isPremium) {
  badge.textContent = "⭐ Premium";
  badge.style.background = "#fef9c3";
  badge.style.color       = "#92400e";
  card.classList.add("premium");
} else {
  badge.textContent = "Free Plan";
}

console.log("Profile card updated for:", userName);`,
            caption:
              "script.js — combining selectors, textContent, style, and classList in one real example",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What is the key difference between textContent and innerHTML?",
            options: [
              "textContent is faster but innerHTML is more widely supported",
              "textContent sets plain text (HTML tags are literal characters); innerHTML parses and renders HTML tags",
              "innerHTML is for reading only; textContent is for writing only",
              "There is no difference — they are interchangeable",
            ],
            answer: 1,
            explanation:
              "textContent treats everything as plain text — if you include an <em> tag it appears as the literal characters <em> on screen, making it safe for user input. innerHTML parses the string as HTML, so tags are interpreted and rendered. Use textContent for safety with user-supplied content, innerHTML when you need to inject structured HTML you control.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "Which method would you use to select ALL paragraph elements inside a div with the class 'article'?",
            options: [
              "document.getElementById('article p')",
              "document.querySelector('.article p')",
              "document.querySelectorAll('.article p')",
              "document.getElementsByTag('.article p')",
            ],
            answer: 2,
            explanation:
              "querySelectorAll accepts any CSS selector string and returns a NodeList of ALL matching elements. The selector '.article p' means 'all <p> elements that are descendants of an element with class article' — exactly what is needed. querySelector would return only the FIRST match. getElementById only accepts a bare ID string with no CSS syntax.",
          },
        },
      ],
    },
    {
      id: "11-2",
      title: "Session 22",
      subtitle: "Events & Dynamic Elements",
      duration: "90 min",
      icon: "⚡",
      color: "violet",
      topics: [
        "Events and event listeners (addEventListener)",
        "Click, keypress, input, submit events",
        "Creating and removing HTML elements dynamically",
      ],
      content: [
        {
          type: "heading",
          text: "Events & Dynamic Elements — Making Pages Truly Interactive",
        },
        {
          type: "paragraph",
          text: "Session 21 taught you how to find elements and change them. But all those changes happened the moment the script ran — the user had no say. Events are JavaScript's way of listening for things the user does — clicking a button, typing into a field, submitting a form — and responding to them in real time. Combined with the ability to create and delete elements on the fly, this is where your pages truly come alive.",
        },
        {
          type: "subheading",
          text: "📡 What Is an Event?",
        },
        {
          type: "paragraph",
          text: "An event is a signal that something has happened in the browser — the user clicked, typed, moved the mouse, scrolled, or the page finished loading. JavaScript can listen for any of these signals on any element and run a function in response. That response function is called an event handler or callback.",
        },
        {
          type: "analogy",
          text: "🔔 Analogy: An event listener is like a smoke detector. You install it on the ceiling (the element), tell it what to watch for (smoke = the event), and give it instructions for what to do when triggered (sound the alarm = the callback function). It then waits silently until the event occurs.",
        },
        {
          type: "subheading",
          text: "👂 addEventListener",
        },
        {
          type: "paragraph",
          text: "The addEventListener method is the modern, recommended way to attach event handlers. It takes two required arguments: the name of the event to listen for (a string), and the callback function to run when that event fires.",
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Events Demo</title>
    <style>
      body { font-family: sans-serif; padding: 2rem; }
      button { padding: 0.75rem 1.5rem; font-size: 1rem;
               background: #3b82f6; color: white; border: none;
               border-radius: 6px; cursor: pointer; }
      button:hover { background: #2563eb; }
      #output { margin-top: 1rem; font-size: 1.25rem; color: #1e293b; }
    </style>
  </head>
  <body>
    <h1>Events Demo</h1>
    <button id="greet-btn">Say Hello</button>
    <p id="output">Click the button above.</p>

    <script src="script.js"></script>
  </body>
</html>`,
            caption: "index.html — a simple page with a button and output paragraph",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js

const btn    = document.getElementById("greet-btn");
const output = document.getElementById("output");

// ── Basic addEventListener ─────────────────────────────────────────
//   element.addEventListener(eventName, callbackFunction)

btn.addEventListener("click", function () {
  output.textContent = "Hello! The button was clicked! 👋";
});

// ── Using an arrow function (more common in modern JS) ────────────
btn.addEventListener("click", () => {
  output.textContent = "Hello again! Arrow functions work too! 🎉";
});

// ── Named function as callback (reusable) ─────────────────────────
function handleClick() {
  output.textContent = "Handled by a named function!";
}

btn.addEventListener("click", handleClick);

// ── Removing an event listener ────────────────────────────────────
// You MUST use a named function to be able to remove it later
// Anonymous functions cannot be removed
btn.removeEventListener("click", handleClick);`,
            caption:
              "addEventListener syntax — anonymous, arrow, and named function callbacks",
          },
        },
        {
          type: "subheading",
          text: "🎯 The Event Object",
        },
        {
          type: "paragraph",
          text: "When an event fires, the browser automatically passes an Event Object to your callback function. This object is packed with useful information about what just happened — which key was pressed, where the mouse was, which element was clicked, and much more.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const btn = document.getElementById("greet-btn");

// The callback receives the event object as its first argument
// Convention: name it 'event', 'evt', or 'e'
btn.addEventListener("click", (event) => {
  console.log(event);              // The full Event object
  console.log(event.type);         // "click"
  console.log(event.target);       // The element that was clicked
  console.log(event.target.id);    // "greet-btn"
  console.log(event.target.textContent); // "Say Hello"
  console.log(event.clientX, event.clientY); // Mouse X, Y coordinates
});

// event.target is extremely useful — it tells you WHICH element triggered the event
// This becomes powerful with dynamic lists where many items share one listener`,
            caption:
              "The event object — automatically passed to every callback, full of contextual information",
          },
        },
        {
          type: "subheading",
          text: "🖱️ Common Event Types",
        },
        {
          type: "paragraph",
          text: "There are dozens of event types. These are the ones you will use in almost every project.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// ── CLICK events ─────────────────────────────────────────────────
const btn = document.getElementById("my-btn");
btn.addEventListener("click", () => console.log("Clicked!"));
btn.addEventListener("dblclick", () => console.log("Double-clicked!"));

// ── KEYBOARD events ───────────────────────────────────────────────
// 'keydown'  — fires the moment a key is pressed (repeats if held)
// 'keyup'    — fires when the key is released
// 'keypress' — deprecated, avoid it; use keydown instead

document.addEventListener("keydown", (e) => {
  console.log("Key pressed:", e.key);   // e.g. "Enter", "a", "ArrowUp"
  console.log("Key code:",   e.code);   // e.g. "KeyA", "Space", "Enter"

  if (e.key === "Enter") {
    console.log("Enter key was pressed!");
  }

  if (e.key === "Escape") {
    console.log("User pressed Escape — close modal?");
  }
});

// ── INPUT events ──────────────────────────────────────────────────
const textInput = document.getElementById("username-input");

// 'input'  — fires on EVERY change (each keystroke, paste, delete)
textInput.addEventListener("input", (e) => {
  console.log("Current value:", e.target.value);
  // e.target.value is the current text in the input field
});

// 'change' — fires when the element LOSES FOCUS with a changed value
textInput.addEventListener("change", (e) => {
  console.log("Final value:", e.target.value);
});

// 'focus'  — fires when the element gains focus (user clicks into it)
// 'blur'   — fires when the element loses focus (user clicks away)
textInput.addEventListener("focus", () => textInput.style.outline = "2px solid blue");
textInput.addEventListener("blur",  () => textInput.style.outline = "");`,
            caption:
              "click, dblclick, keydown, input, change, focus, blur — the most common events",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// ── FORM SUBMIT event ────────────────────────────────────────────
const form = document.getElementById("signup-form");

form.addEventListener("submit", (e) => {
  // By default, form submission reloads the page (HTTP request)
  // preventDefault() stops that default browser behaviour
  e.preventDefault();

  const nameInput  = document.getElementById("name");
  const emailInput = document.getElementById("email");

  const name  = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || email === "") {
    alert("Please fill in all fields.");
    return; // Stop processing
  }

  console.log("Form submitted:", { name, email });
  alert(\`Thanks for signing up, \${name}!\`);

  // Reset the form
  form.reset();
});

// ── MOUSE events ──────────────────────────────────────────────────
const box = document.getElementById("hover-box");

box.addEventListener("mouseenter", () => {
  box.style.backgroundColor = "#dbeafe";
});

box.addEventListener("mouseleave", () => {
  box.style.backgroundColor = "";
});`,
            caption:
              "Form submit with preventDefault(), and mouseenter / mouseleave hover effects",
          },
        },
        {
          type: "tip",
          text: "💡 e.preventDefault() is one of the most important event methods. Forms, links (<a href='...'>), and checkboxes all have default browser behaviours. preventDefault() stops the default action so you can handle it yourself with JavaScript. Without it on a form submit, the page would reload and wipe all your JS state.",
        },
        {
          type: "subheading",
          text: "🏗️ Creating Elements Dynamically",
        },
        {
          type: "paragraph",
          text: "So far you have modified existing HTML. But JavaScript can also manufacture brand new elements from scratch and insert them anywhere in the DOM. This is how dynamic lists, comments sections, shopping carts, and feeds are built — the HTML you see was generated entirely by JavaScript.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// ── Step 1: Create the element ───────────────────────────────────
const newParagraph = document.createElement("p");

// ── Step 2: Set its content and attributes ────────────────────────
newParagraph.textContent = "I was created by JavaScript!";
newParagraph.classList.add("dynamic-text");
newParagraph.style.color = "#16a34a";
newParagraph.setAttribute("data-source", "js-generated");

// ── Step 3: Insert it into the DOM ───────────────────────────────
const container = document.getElementById("content");

container.appendChild(newParagraph);    // Add as the LAST child
container.prepend(newParagraph);        // Add as the FIRST child

// insertBefore — insert before a specific existing child
const referenceEl = document.getElementById("reference-point");
container.insertBefore(newParagraph, referenceEl);

// ── Modern: insertAdjacentHTML ────────────────────────────────────
// Faster for inserting bigger chunks of HTML
// Positions: 'beforebegin', 'afterbegin', 'beforeend', 'afterend'
container.insertAdjacentHTML("beforeend", \`
  <div class="card">
    <h3>Dynamic Card</h3>
    <p>Inserted with insertAdjacentHTML</p>
  </div>
\`);`,
            caption:
              "createElement → configure → insert. Three steps to create any element dynamically.",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// ── Building a list item with a nested button ────────────────────
function createTaskElement(taskText, taskId) {
  // Create the <li>
  const li = document.createElement("li");
  li.dataset.id = taskId;
  li.classList.add("task-item");

  // Create the task text span
  const span = document.createElement("span");
  span.textContent = taskText;

  // Create a delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.classList.add("delete-btn");

  // Attach a click listener to the delete button RIGHT NOW
  deleteBtn.addEventListener("click", () => {
    li.remove(); // Remove the whole <li> from the DOM
    console.log(\`Task "\${taskText}" deleted\`);
  });

  // Assemble: put span and button INSIDE the li
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li; // Return the finished element so the caller can insert it
}

// Using the factory function
const taskList = document.getElementById("task-list");
const newTask  = createTaskElement("Buy milk", 1);
taskList.appendChild(newTask);`,
            caption:
              "A factory function that creates a complete task element with an attached delete listener",
          },
        },
        {
          type: "subheading",
          text: "🗑️ Removing Elements",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// ── element.remove() — the modern, simple way ───────────────────
const oldParagraph = document.getElementById("old-para");
oldParagraph.remove(); // Removes the element from the DOM entirely

// ── removeChild() — the older way (still useful) ─────────────────
const list   = document.getElementById("task-list");
const firstItem = list.querySelector("li");
list.removeChild(firstItem); // Parent removes the specified child

// ── Clearing ALL children from a container ────────────────────────
// Option 1: innerHTML = "" (simple but re-parses HTML)
list.innerHTML = "";

// Option 2: Loop and remove (useful if you need to do cleanup first)
while (list.firstChild) {
  list.removeChild(list.firstChild);
}`,
            caption:
              "element.remove(), removeChild(), and clearing a container completely",
          },
        },
        {
          type: "subheading",
          text: "🎯 Event Delegation — One Listener for Many Elements",
        },
        {
          type: "paragraph",
          text: "If you add event listeners to 100 list items individually, you create 100 listeners — wasteful and broken for dynamically added items. Event delegation solves this elegantly: attach ONE listener to the parent, and use event.target to detect which child was actually clicked.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `const taskList = document.getElementById("task-list");

// ONE listener on the parent ul — handles ALL children including future ones
taskList.addEventListener("click", (e) => {
  // e.target is the actual element that was clicked
  console.log("Clicked element:", e.target);
  console.log("Clicked tag:", e.target.tagName);

  // Check if the clicked element is a delete button
  if (e.target.classList.contains("delete-btn")) {
    // Walk up to the parent <li> and remove it
    const listItem = e.target.closest("li");
    listItem.remove();
    console.log("Task removed via event delegation");
  }

  // Check if the clicked element is a task span (to toggle complete)
  if (e.target.classList.contains("task-text")) {
    e.target.classList.toggle("completed");
  }
});

// Now dynamically added items AUTOMATICALLY get delete/toggle behaviour
// because the listener is on the parent, not on each individual item`,
            caption:
              "Event delegation — one listener on the parent handles all child events, including future ones",
          },
        },
        {
          type: "info",
          text: "ℹ️ element.closest(selector) walks UP the DOM tree from the target element and returns the first ancestor that matches the given CSS selector. It is the perfect companion to event delegation — when a button inside a card is clicked, closest('.card') finds the containing card no matter how deeply nested the button is.",
        },
        {
          type: "subheading",
          text: "🔨 Putting It All Together — Live To-Do List",
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Live To-Do List</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: sans-serif; max-width: 500px;
             margin: 2rem auto; padding: 0 1rem; }
      h1   { margin-bottom: 1rem; }
      .input-row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
      input { flex: 1; padding: 0.6rem 1rem; border: 1px solid #cbd5e1;
              border-radius: 6px; font-size: 1rem; }
      button       { padding: 0.6rem 1rem; border: none; border-radius: 6px;
                     cursor: pointer; font-size: 1rem; }
      #add-btn     { background: #3b82f6; color: white; }
      #task-list   { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
      .task-item   { display: flex; align-items: center; gap: 0.75rem;
                     padding: 0.75rem; background: #f8fafc;
                     border: 1px solid #e2e8f0; border-radius: 8px; }
      .task-text   { flex: 1; cursor: pointer; }
      .task-text.completed { text-decoration: line-through; color: #94a3b8; }
      .delete-btn  { background: #fee2e2; color: #dc2626;
                     padding: 0.25rem 0.6rem; font-size: 0.875rem; }
      #task-count  { margin-top: 0.75rem; color: #64748b; font-size: 0.9rem; }
    </style>
  </head>
  <body>
    <h1>📋 My To-Do List</h1>

    <div class="input-row">
      <input type="text" id="task-input" placeholder="Add a new task...">
      <button id="add-btn">Add</button>
    </div>

    <ul id="task-list"></ul>
    <p id="task-count">No tasks yet.</p>

    <script src="script.js"></script>
  </body>
</html>`,
            caption: "index.html — the complete markup for the live to-do list",
          },
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// script.js — Live To-Do List with DOM Manipulation & Events

// ── Element references ─────────────────────────────────────────────
const taskInput = document.getElementById("task-input");
const addBtn    = document.getElementById("add-btn");
const taskList  = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

// ── State ──────────────────────────────────────────────────────────
let tasks = [];
let nextId = 1;

// ── Helper functions ───────────────────────────────────────────────
function updateCount() {
  const total     = tasks.length;
  const remaining = tasks.filter((t) => !t.completed).length;

  if (total === 0) {
    taskCount.textContent = "No tasks yet.";
  } else {
    taskCount.textContent =
      \`\${remaining} of \${total} task\${total !== 1 ? "s" : ""} remaining.\`;
  }
}

function createTaskElement(task) {
  const li   = document.createElement("li");
  li.classList.add("task-item");
  li.dataset.id = task.id;

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = task.text;
  if (task.completed) span.classList.add("completed");

  const del = document.createElement("button");
  del.classList.add("delete-btn");
  del.textContent = "✕";
  del.setAttribute("aria-label", \`Delete task: \${task.text}\`);

  li.appendChild(span);
  li.appendChild(del);
  return li;
}

function renderTasks() {
  taskList.innerHTML = ""; // Clear the list
  tasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });
  updateCount();
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    taskInput.focus();
    taskInput.style.borderColor = "#ef4444";
    setTimeout(() => (taskInput.style.borderColor = ""), 1000);
    return;
  }

  tasks.push({ id: nextId++, text, completed: false });
  taskInput.value = "";
  taskInput.focus();
  renderTasks();
}

// ── Event listeners ────────────────────────────────────────────────
// Add task — button click
addBtn.addEventListener("click", addTask);

// Add task — pressing Enter in the input
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// Event delegation on the list — handles toggle AND delete
taskList.addEventListener("click", (e) => {
  const listItem = e.target.closest(".task-item");
  if (!listItem) return; // Clicked outside an item

  const taskId = Number(listItem.dataset.id);
  const task   = tasks.find((t) => t.id === taskId);
  if (!task) return;

  if (e.target.classList.contains("delete-btn")) {
    // Remove from state array
    tasks = tasks.filter((t) => t.id !== taskId);
    renderTasks();
  } else if (e.target.classList.contains("task-text")) {
    // Toggle completed state
    task.completed = !task.completed;
    renderTasks();
  }
});

// ── Initial render ────────────────────────────────────────────────
renderTasks();`,
            caption:
              "script.js — a fully functional to-do list combining all Session 21 & 22 concepts",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "Why is event delegation preferred over attaching individual listeners to each list item?",
            options: [
              "It is the only way addEventListener works on list items",
              "It uses one listener on a parent element, which handles all current and future children efficiently",
              "Individual listeners do not support the click event",
              "Event delegation is faster because it bypasses the DOM entirely",
            ],
            answer: 1,
            explanation:
              "Event delegation attaches a single listener to a parent element. When any child is clicked, the event bubbles up to the parent and the listener fires. You then use event.target to identify the specific child. This is more memory-efficient than creating individual listeners and crucially it works for dynamically added children that did not exist when the listener was attached.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What does e.preventDefault() do inside a form submit handler?",
            options: [
              "It prevents the user from submitting the form more than once",
              "It clears all input fields in the form automatically",
              "It stops the browser's default action of reloading the page when the form is submitted",
              "It removes all event listeners attached to the form",
            ],
            answer: 2,
            explanation:
              "By default, submitting an HTML form causes the browser to send an HTTP request and reload the page, wiping all JavaScript state. Calling e.preventDefault() inside the submit event handler cancels that default behaviour, letting you handle the form data entirely with JavaScript — validating it, sending it with fetch, or updating the DOM — without any page reload.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question:
              "What are the three steps required to create a new element and add it to the page?",
            options: [
              "querySelector → textContent → appendChild",
              "createElement → configure (content/classes/attributes) → insert into DOM",
              "getElementById → innerHTML → render",
              "createNode → setStyle → prepend",
            ],
            answer: 1,
            explanation:
              "Creating a DOM element dynamically always follows three steps: (1) document.createElement('tagName') to create the element in memory, (2) configure it by setting textContent, innerHTML, classList, attributes, event listeners, etc., and (3) insert it into the live DOM with appendChild, prepend, insertBefore, or insertAdjacentHTML. Until step 3, the element exists in memory but is invisible on the page.",
          },
        },
      ],
    },
  ],
  assignment: {
    title: "Week 11 Assignment: Interactive Webpage",
    description:
      "Build a fully interactive browser-based application using only HTML, CSS, and JavaScript DOM manipulation. Choose one of the three project options below, or propose your own idea of similar complexity. All three options must demonstrate real-time DOM updates driven by user events — no page reloads.",
    requirements: [
      "Create an HTML file, a linked CSS file, and a linked external script.js file",
      "Select DOM elements using getElementById and/or querySelector / querySelectorAll",
      "Use addEventListener to respond to at least THREE different event types (e.g. click, keydown, input, submit, change)",
      "Update element content dynamically using textContent or innerHTML in response to events",
      "Use classList.add(), classList.remove(), or classList.toggle() to change appearance by swapping CSS classes",
      "Create at least one new HTML element dynamically using document.createElement() and insert it into the DOM",
      "Remove at least one element from the DOM dynamically (element.remove() or removeChild())",
      "Implement event delegation on at least one list or container of multiple items",
      "Use e.preventDefault() if your project includes a form or any element with a default browser action",
      "Store application state in a JavaScript array or object (not only in the DOM)",
      "Write at least four named functions that each have a single, clear responsibility",
      "Use console.log() at key points to trace state changes for debugging",
    ],
    bonusChallenge:
      "Persist your application's data across page refreshes using localStorage. Serialise your state array to a JSON string with JSON.stringify() when it changes and save it with localStorage.setItem('myAppData', jsonString). On page load, read it back with localStorage.getItem('myAppData') and parse it with JSON.parse() to restore the previous state before the first render. Research the localStorage API — it is a browser built-in that requires no libraries.",
  },
},
{
  id: 12,
  title: "Final Project & Wrap-Up",
  description:
    "Bring together everything you've learned to build a complete interactive website. Learn about JavaScript objects, browser storage, and deploy your project to the world!",
  sessions: [
    {
      id: "12-1",
      title: "Session 23",
      subtitle: "Advanced JavaScript & Project Building",
      duration: "90 min",
      icon: "🚀",
      color: "purple",
      topics: [
        "Objects in JavaScript (basic intro)",
        "localStorage (saving data in browser)",
        "Combining HTML + CSS + JS",
        "Final project work time",
      ],
      content: [
        {
          type: "heading",
          text: "Advanced JavaScript Concepts & Final Project",
        },
        {
          type: "paragraph",
          text: "Welcome to the final technical session! Today you'll learn two powerful JavaScript concepts that will take your projects to the next level: Objects (for organizing complex data) and localStorage (for saving data in the browser). Then you'll have dedicated time to work on your final project.",
        },
        {
          type: "subheading",
          text: "📦 JavaScript Objects",
        },
        {
          type: "paragraph",
          text: "So far, you've stored data in variables (let name = 'Alice') and arrays (let colors = ['red', 'blue']). But what if you need to store RELATED information together? That's where objects come in!",
        },
        {
          type: "analogy",
          text: "🎒 Analogy: Think of an object like a backpack. Instead of carrying loose items (variables), you organize related items together in pockets. A 'student' object might have pockets for name, age, grade, and favorite subject.",
        },
        {
          type: "paragraph",
          text: "An object is a collection of key-value pairs. Each 'key' is like a label, and each 'value' is the data associated with that label.",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Creating an object using curly braces {}
let student = {
  name: "Alice Johnson",
  age: 16,
  grade: 10,
  favoriteSubject: "Mathematics",
  isEnrolled: true
};

// Accessing object properties using dot notation
console.log(student.name);  // Output: Alice Johnson
console.log(student.age);   // Output: 16

// Accessing properties using bracket notation
console.log(student["favoriteSubject"]);  // Output: Mathematics

// Changing a property value
student.age = 17;
console.log(student.age);  // Output: 17

// Adding a new property
student.email = "alice@school.com";
console.log(student.email);  // Output: alice@school.com`,
            caption: "Creating and working with JavaScript objects",
          },
        },
        {
          type: "list",
          items: [
            "Objects use curly braces {} to wrap key-value pairs",
            "Each key-value pair is separated by a comma",
            "Keys are like variable names (no quotes needed unless they contain spaces)",
            "Values can be any data type: strings, numbers, booleans, arrays, or even other objects!",
            "Access properties with dot notation (object.key) or bracket notation (object['key'])",
          ],
        },
        {
          type: "paragraph",
          text: "Objects can also contain methods (functions that belong to the object):",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `let calculator = {
  brand: "SuperCalc",
  color: "blue",
  
  // Methods (functions inside objects)
  add: function(a, b) {
    return a + b;
  },
  
  subtract: function(a, b) {
    return a - b;
  }
};

// Calling object methods
console.log(calculator.add(5, 3));       // Output: 8
console.log(calculator.subtract(10, 4)); // Output: 6`,
            caption: "Objects can contain both data AND functions (methods)",
          },
        },
        {
          type: "tip",
          text: "💡 Objects are EVERYWHERE in JavaScript! Even the DOM elements you manipulate with querySelector() are objects with properties like .textContent, .style, and methods like .addEventListener().",
        },
        {
          type: "subheading",
          text: "💾 localStorage — Saving Data in the Browser",
        },
        {
          type: "paragraph",
          text: "Normally, when you refresh a webpage, all your JavaScript variables are reset. But what if you want to SAVE data between visits? That's what localStorage is for!",
        },
        {
          type: "diagram",
          diagram: {
            type: "localStorage-flow",
            title: "How localStorage Works",
          },
        },
        {
          type: "paragraph",
          text: "localStorage is a built-in browser feature that lets you save key-value pairs permanently (until manually cleared). The data persists even after closing the browser!",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Saving data to localStorage (must be strings)
localStorage.setItem("username", "Alice");
localStorage.setItem("theme", "dark");
localStorage.setItem("score", "850");

// Retrieving data from localStorage
let username = localStorage.getItem("username");
console.log(username);  // Output: Alice

let theme = localStorage.getItem("theme");
console.log(theme);     // Output: dark

// Removing a specific item
localStorage.removeItem("score");

// Clearing ALL localStorage data
localStorage.clear();`,
            caption: "Basic localStorage operations — setItem, getItem, removeItem, clear",
          },
        },
        {
          type: "warning",
          text: "⚠️ Important: localStorage can ONLY store strings. If you want to save numbers, booleans, arrays, or objects, you need to convert them first!",
        },
        {
          type: "paragraph",
          text: "To save complex data (like objects or arrays) in localStorage, you need to convert them to JSON strings using JSON.stringify(), and parse them back using JSON.parse():",
        },
        {
          type: "code",
          code: {
            language: "javascript",
            code: `// Saving an object to localStorage
let user = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "coding", "hiking"]
};

// Convert object to JSON string before saving
localStorage.setItem("user", JSON.stringify(user));

// Retrieving and parsing the object back
let savedUser = localStorage.getItem("user");
let userObject = JSON.parse(savedUser);

console.log(userObject.name);      // Output: Alice
console.log(userObject.hobbies);   // Output: ["reading", "coding", "hiking"]`,
            caption: "Saving and retrieving objects with localStorage using JSON",
          },
        },
        {
          type: "info",
          text: "ℹ️ JSON stands for JavaScript Object Notation. JSON.stringify() converts JS data to a string, and JSON.parse() converts a string back to JS data. Think of it as packaging/unpackaging for storage.",
        },
        {
          type: "subheading",
          text: "🎨 Practical Example: Dark Mode Toggle with localStorage",
        },
        {
          type: "paragraph",
          text: "Let's build a real-world example combining objects, localStorage, and DOM manipulation — a dark mode toggle that REMEMBERS the user's preference!",
        },
        {
          type: "code",
          code: {
            language: "html",
            code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dark Mode with localStorage</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 40px;
      transition: background-color 0.3s, color 0.3s;
    }
    
    body.light-mode {
      background-color: #ffffff;
      color: #333333;
    }
    
    body.dark-mode {
      background-color: #1a1a1a;
      color: #f0f0f0;
    }
    
    button {
      padding: 12px 24px;
      font-size: 16px;
      cursor: pointer;
      border: none;
      border-radius: 8px;
      background-color: #4CAF50;
      color: white;
      transition: background-color 0.3s;
    }
    
    button:hover {
      background-color: #45a049;
    }
  </style>
</head>
<body class="light-mode">
  
  <h1>Dark Mode Demo</h1>
  <p>Toggle the theme and refresh the page — your preference is saved!</p>
  
  <button id="themeToggle">Switch to Dark Mode</button>
  
  <script>
    // Theme configuration object
    const themes = {
      light: {
        name: "light-mode",
        buttonText: "Switch to Dark Mode"
      },
      dark: {
        name: "dark-mode",
        buttonText: "Switch to Light Mode"
      }
    };
    
    const body = document.body;
    const toggleButton = document.getElementById("themeToggle");
    
    // Check localStorage for saved theme preference
    let currentTheme = localStorage.getItem("theme") || "light";
    
    // Apply the saved theme on page load
    applyTheme(currentTheme);
    
    // Toggle theme when button is clicked
    toggleButton.addEventListener("click", function() {
      currentTheme = (currentTheme === "light") ? "dark" : "light";
      applyTheme(currentTheme);
      
      // Save the preference to localStorage
      localStorage.setItem("theme", currentTheme);
    });
    
    // Function to apply a theme
    function applyTheme(theme) {
      if (theme === "dark") {
        body.classList.remove(themes.light.name);
        body.classList.add(themes.dark.name);
        toggleButton.textContent = themes.dark.buttonText;
      } else {
        body.classList.remove(themes.dark.name);
        body.classList.add(themes.light.name);
        toggleButton.textContent = themes.light.buttonText;
      }
    }
  </script>
  
</body>
</html>`,
            caption: "Complete dark mode toggle with localStorage — try refreshing the page!",
          },
        },
        {
          type: "list",
          items: [
            "The themes object organizes theme data (class names and button text) in one place",
            "On page load, we check localStorage for a saved theme preference",
            "The applyTheme() function updates both the CSS classes and button text",
            "When the user toggles, we save their choice with localStorage.setItem()",
            "Even after closing and reopening the browser, the preference persists!",
          ],
        },
        {
          type: "subheading",
          text: "🏗️ Combining HTML + CSS + JavaScript",
        },
        {
          type: "paragraph",
          text: "By now you've learned the three core web technologies. Let's review how they work together:",
        },
        {
          type: "diagram",
          diagram: {
            type: "project-architecture",
            title: "How HTML, CSS, and JavaScript Work Together",
          },
        },
        {
          type: "list",
          items: [
            "HTML = Structure (the skeleton) — Defines WHAT content exists: headings, paragraphs, buttons, forms, etc.",
            "CSS = Presentation (the skin) — Defines HOW content looks: colors, fonts, spacing, layouts, animations.",
            "JavaScript = Behavior (the muscles) — Defines what content DOES: responds to clicks, updates dynamically, validates forms, fetches data.",
          ],
        },
        {
          type: "tip",
          text: "💡 Best Practice: Keep them separated! HTML in .html files, CSS in .css files, JavaScript in .js files. This makes your code easier to maintain and debug.",
        },
        {
          type: "subheading",
          text: "🎯 Final Project Work Time",
        },
        {
          type: "paragraph",
          text: "The rest of this session is dedicated to working on your final project. Choose one of the project ideas (Personal Portfolio, Product Landing Page, or Interactive Quiz/To-Do App) and start building!",
        },
        {
            type: "code",
            code: {
              language: "javascript",
              code: `/*
┌─────────────────────────────────────────────────────────────┐
│ 🟢 BEGINNER: Personal Portfolio Website                     │
├─────────────────────────────────────────────────────────────┤
│ Build a multi-page portfolio showcasing yourself:           │
│ • Home page with introduction and hero section              │
│ • About page with your background and skills                │
│ • Projects page showcasing 2-3 previous course assignments  │
│ • Contact section with a working form                       │
│ • Smooth navigation between sections/pages                  │
│ • At least one interactive element (image gallery,          │
│   accordion, tabs, etc.)                                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 🟡 INTERMEDIATE: Product Landing Page with Contact Form     │
├─────────────────────────────────────────────────────────────┤
│ Create a landing page for a real or imaginary product:      │
│ • Eye-catching hero section with call-to-action            │
│ • Features section highlighting 3-5 key benefits            │
│ • Pricing table with at least 3 tiers                       │
│ • FAQ section with expandable/collapsible answers           │
│ • Working contact form with validation                      │
│ • Smooth scroll navigation                                  │
│ • Modal or popup for special offers                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 🔴 ADVANCED: Interactive Quiz App OR To-Do List App         │
├─────────────────────────────────────────────────────────────┤
│ QUIZ APP:                                                    │
│ • At least 10 questions with multiple choice answers        │
│ • Track score and display results at the end                │
│ • Progress indicator showing current question number        │
│ • Ability to restart the quiz                               │
│ • Save high score using localStorage                        │
│ • Timer for each question (optional challenge)              │
│                                                              │
│ TO-DO LIST APP:                                             │
│ • Add, edit, and delete tasks                               │
│ • Mark tasks as complete with visual feedback               │
│ • Filter tasks (all, active, completed)                     │
│ • Persist tasks using localStorage                          │
│ • Task counter showing active/completed items               │
│ • Clear all completed tasks button                          │
│ • Drag and drop to reorder tasks (optional challenge)       │
└─────────────────────────────────────────────────────────────┘
*/`,
              caption:
                "Final Project Work Suggestions",
            },
          },
        {
          type: "info",
          text: "ℹ️ Project Tips: Start with HTML structure first, then add CSS styling, then add JavaScript interactivity. Don't try to do everything at once! Build incrementally and test frequently.",
        },
        {
          type: "list",
          items: [
            "Sketch out your design on paper first — plan the sections and layout",
            "Create your HTML structure with semantic tags (<header>, <main>, <section>, <footer>)",
            "Style with CSS — use Flexbox or Grid for layout, and make it responsive",
            "Add JavaScript for interactivity — form validation, dynamic content, etc.",
            "Test on different screen sizes using browser DevTools",
            "Use localStorage if your project needs to save data (like quiz scores or to-do items)",
          ],
        },
        {
          type: "quiz",
          quiz: {
            question: "What do you need to do before saving an object to localStorage?",
            options: [
              "Nothing — objects can be saved directly",
              "Convert it to a string using JSON.stringify()",
              "Convert it to an array first",
              "Delete all the object properties",
            ],
            answer: 1,
            explanation:
              "localStorage can only store strings. To save an object, you must first convert it to a JSON string using JSON.stringify(). When retrieving it, use JSON.parse() to convert it back to an object.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question: "Which syntax correctly accesses the 'age' property of a person object?",
            options: [
              "person->age",
              "person.age",
              "person[age]",
              "age.person",
            ],
            answer: 1,
            explanation:
              "person.age uses dot notation to access the 'age' property of the person object. Alternatively, you could use bracket notation: person['age']. Both work, but dot notation is more common for simple property names.",
          },
        },
      ],
    },
    {
      id: "12-2",
      title: "Session 24",
      subtitle: "Project Presentations & Next Steps",
      duration: "90 min",
      icon: "🎓",
      color: "gold",
      topics: [
        "Final Project Presentations",
        "Project Deployment (GitHub Pages, Netlify)",
        "Course review & next steps",
        "Resources for continued learning",
      ],
      content: [
        {
          type: "heading",
          text: "Final Presentations & Your Web Dev Journey Ahead",
        },
        {
          type: "paragraph",
          text: "Congratulations! You've reached the final session of the course. Today is about celebrating what you've built, learning how to deploy your projects to the web, and charting your path forward as a web developer.",
        },
        {
          type: "subheading",
          text: "🎤 Final Project Presentations",
        },
        {
          type: "paragraph",
          text: "Each student will present their final project to the class. This is a chance to showcase your work, explain your design decisions, and reflect on what you learned.",
        },
        {
          type: "list",
          items: [
            "Demo your project (show it running in the browser)",
            "Explain what the project does and who it's for",
            "Walk through one interesting feature and show the code behind it",
            "Share one challenge you faced and how you solved it",
            "Mention one thing you'd improve or add with more time",
            "Take questions from classmates and instructor",
          ],
        },
        {
          type: "tip",
          text: "💡 Presentation Tip: Don't just click through your site — EXPLAIN your thinking. Why did you choose those colors? How did you solve that layout problem? Developers communicate about code as much as they write it!",
        },
        {
          type: "subheading",
          text: "🌍 Deploying Your Project to the Web",
        },
        {
          type: "paragraph",
          text: "Right now, your project only exists on your computer. Let's put it on the REAL WEB so anyone in the world can see it! We'll cover two popular (and free!) deployment options: GitHub Pages and Netlify.",
        },
        {
          type: "diagram",
          diagram: {
            type: "deployment-process",
            title: "From Local Development to Live Website",
          },
        },
        {
          type: "subheading",
          text: "📘 Option 1: GitHub Pages (Free Hosting)",
        },
        {
          type: "paragraph",
          text: "GitHub Pages is a free service that hosts static websites (HTML, CSS, JavaScript) directly from a GitHub repository. Perfect for portfolios, project demos, and documentation sites.",
        },
        {
          type: "list",
          items: [
            "Step 1: Create a GitHub account at github.com (if you don't have one)",
            "Step 2: Create a new repository (name it something like 'my-portfolio')",
            "Step 3: Upload your project files to the repository (use GitHub's web interface or Git command line)",
            "Step 4: Go to repository Settings → Pages",
            "Step 5: Under 'Source', select the main branch and click Save",
            "Step 6: Wait a minute, then visit username.github.io/repository-name",
          ],
        },
        {
          type: "code",
          code: {
            language: "bash",
            code: `# If you're comfortable with the command line (Git):

# Initialize Git in your project folder
git init

# Add all files
git add .

# Commit your files
git commit -m "Initial commit - my final project"

# Connect to your GitHub repository (replace with your URL)
git remote add origin https://github.com/yourusername/your-repo.git

# Push to GitHub
git push -u origin main`,
            caption: "Deploying with Git (command line) — optional advanced method",
          },
        },
        {
          type: "info",
          text: "ℹ️ Don't worry if Git feels overwhelming! You can also just drag and drop your files in the GitHub web interface. Git is a powerful tool you can learn gradually over time.",
        },
        {
          type: "subheading",
          text: "🚀 Option 2: Netlify (Easiest Deployment)",
        },
        {
          type: "paragraph",
          text: "Netlify is another free hosting service that's incredibly beginner-friendly. You can deploy a site in under 60 seconds with drag-and-drop!",
        },
        {
          type: "list",
          items: [
            "Step 1: Go to netlify.com and sign up (free)",
            "Step 2: Click 'Add new site' → 'Deploy manually'",
            "Step 3: Drag your entire project folder onto the upload area",
            "Step 4: Done! Netlify gives you a random URL like happy-panda-123.netlify.app",
            "Step 5 (optional): Change the site name in Site Settings to something more memorable",
            "Step 6 (optional): Connect a custom domain if you own one",
          ],
        },
        {
          type: "tip",
          text: "💡 Pro Tip: Netlify also offers automatic deployments from GitHub. Push code to GitHub, and Netlify automatically rebuilds your site. Set it and forget it!",
        },
        {
          type: "warning",
          text: "⚠️ Remember: GitHub Pages and Netlify are for STATIC sites (HTML/CSS/JS only). If you later build projects with server-side code (Node.js, Python, PHP), you'll need different hosting solutions.",
        },
        {
          type: "subheading",
          text: "🔄 Course Review — How Far You've Come",
        },
        {
          type: "paragraph",
          text: "Let's take a moment to reflect on everything you've learned over the past 12 weeks. You started as a complete beginner, and now look at what you can do!",
        },
        {
          type: "list",
          items: [
            "✅ Week 1-2: HTML fundamentals — structure, text, links, images, lists, tables",
            "✅ Week 3-4: CSS basics — styling, colors, fonts, box model, layouts",
            "✅ Week 5-6: Advanced CSS — Flexbox, Grid, responsive design, animations",
            "✅ Week 7-8: Forms, accessibility, and semantic HTML",
            "✅ Week 9-10: JavaScript fundamentals — variables, functions, conditionals, loops, DOM manipulation",
            "✅ Week 11: JavaScript events and interactivity",
            "✅ Week 12: Objects, localStorage, and building complete projects",
          ],
        },
        {
          type: "paragraph",
          text: "You've gone from 'What is a tag?' to 'I can build and deploy interactive websites!' That's an incredible achievement. 🎉",
        },
        {
          type: "subheading",
          text: "🗺️ Your Next Steps — Continuing the Journey",
        },
        {
          type: "paragraph",
          text: "This course is just the beginning. Web development is a vast field with endless opportunities to learn and grow. Here are some recommended next steps based on your interests:",
        },
        {
          type: "list",
          items: [
            "🎨 Frontend Path: Dive deeper into JavaScript → Learn a framework (React, Vue, or Svelte) → Study advanced CSS (animations, preprocessors like Sass)",
            "⚙️ Backend Path: Learn server-side programming (Node.js, Python/Django, PHP) → Study databases (SQL, MongoDB) → Build full-stack applications",
            "📱 Mobile Path: Learn React Native or Flutter to build mobile apps with your web dev skills",
            "🎮 Creative Path: Explore HTML5 Canvas, WebGL, Three.js for interactive graphics and games",
            "♿ Accessibility Path: Specialize in making the web accessible to everyone (WCAG standards, screen reader testing)",
          ],
        },
        {
          type: "subheading",
          text: "📚 Top Resources for Continued Learning",
        },
        {
          type: "paragraph",
          text: "Here are the best FREE resources to continue your web development education:",
        },
        {
          type: "list",
          items: [
            "MDN Web Docs (developer.mozilla.org) — THE definitive reference for HTML, CSS, and JavaScript. Bookmark this!",
            "freeCodeCamp (freecodecamp.org) — Free interactive coding curriculum with certifications. Excellent community.",
            "The Odin Project (theodinproject.com) — Comprehensive full-stack web dev curriculum, completely free",
            "JavaScript.info — In-depth modern JavaScript tutorial from basics to advanced",
            "CSS-Tricks (css-tricks.com) — Articles, guides, and snippets for all things CSS",
            "Frontend Mentor (frontendmentor.io) — Real-world projects to build, with design files provided",
            "Codecademy — Interactive courses (some free, some paid)",
            "YouTube Channels: Traversy Media, Web Dev Simplified, Kevin Powell (CSS), Fireship",
          ],
        },
        {
          type: "tip",
          text: "💡 Learning Tip: The best way to learn is to BUILD. Don't get stuck in 'tutorial hell' — watch a tutorial, then build something similar WITHOUT following along. Struggle is where learning happens!",
        },
        {
          type: "subheading",
          text: "🛠️ Tools & Technologies to Explore Next",
        },
        {
          type: "paragraph",
          text: "As you continue learning, here are some tools and technologies you'll likely encounter:",
        },
        {
          type: "list",
          items: [
            "Git & GitHub — Version control (tracking changes in your code) and collaboration. Essential for professional development.",
            "npm (Node Package Manager) — Install and manage JavaScript libraries and tools",
            "React — The most popular JavaScript library for building user interfaces",
            "Tailwind CSS — A utility-first CSS framework (alternative to writing all CSS from scratch)",
            "TypeScript — JavaScript with types (prevents bugs, improves code quality)",
            "Sass/SCSS — CSS preprocessor with variables, nesting, and mixins",
            "Figma — Design tool for creating website mockups before coding",
            "Chrome DevTools — Master this for debugging and performance optimization",
          ],
        },
        {
          type: "info",
          text: "ℹ️ Don't feel overwhelmed by this list! You don't need to learn everything. Focus on ONE thing at a time. Master the fundamentals deeply before jumping to frameworks.",
        },
        {
          type: "subheading",
          text: "💼 Building Your Portfolio & Getting Hired",
        },
        {
          type: "paragraph",
          text: "If your goal is to get a job or freelance work in web development, here's what employers look for:",
        },
        {
          type: "list",
          items: [
            "Portfolio Website — Showcase 3-5 quality projects. Better to have fewer polished projects than many half-finished ones.",
            "GitHub Profile — Keep your code on GitHub with good README files explaining each project",
            "Real Projects — Contribute to open source, build projects for local nonprofits, or clone existing sites to practice",
            "Networking — Join local meetups, online communities (Discord, Reddit's r/webdev), and Twitter/X developer community",
            "Keep Learning — Technology changes fast. Follow blogs, listen to podcasts, stay curious",
            "Soft Skills — Communication, problem-solving, and teamwork matter as much as technical skills",
          ],
        },
        {
          type: "subheading",
          text: "✨ Final Thoughts",
        },
        {
          type: "paragraph",
          text: "You've completed an intensive 12-week journey into web development. You've learned three programming languages (HTML, CSS, JavaScript), built multiple projects, and deployed a website to the internet. That's no small feat!",
        },
        {
          type: "paragraph",
          text: "Remember: every expert was once a beginner. Every professional developer you admire started exactly where you are now. The difference between them and everyone else? They kept going. They kept building. They kept learning.",
        },
        {
          type: "paragraph",
          text: "The web is YOUR canvas now. Go build amazing things. 🚀",
        },
        {
          type: "tip",
          text: "💡 Final Advice: Code every day, even if just for 30 minutes. Consistency beats intensity. Join a community. Ask questions. Help others when you can. And most importantly — enjoy the journey!",
        },
        {
          type: "quiz",
          quiz: {
            question: "Which hosting platform allows you to deploy a site by simply dragging and dropping your project folder?",
            options: [
              "GitHub Pages",
              "AWS",
              "Netlify",
              "Heroku",
            ],
            answer: 2,
            explanation:
              "Netlify offers a drag-and-drop deployment option that makes it incredibly easy to deploy static sites. While GitHub Pages is also free and popular, it requires uploading files to a repository first.",
          },
        },
        {
          type: "quiz",
          quiz: {
            question: "What is the BEST way to continue learning web development after this course?",
            options: [
              "Watch tutorials without building anything",
              "Learn every framework and tool before building projects",
              "Build projects and learn new concepts as needed",
              "Memorize all HTML tags and CSS properties",
            ],
            answer: 2,
            explanation:
              "The most effective way to learn is by BUILDING real projects. This approach (called project-based learning) helps you learn new concepts in context, retain information better, and develop problem-solving skills. Tutorials are helpful, but you must practice independently to truly learn.",
          },
        },
      ],
    },
  ],
  assignment: {
    title: "Final Project: Build a Complete Interactive Website",
    description:
      "Create a polished, interactive website that demonstrates everything you've learned in this course. Choose a project level that challenges you without overwhelming you.",
    requirements: [
      "Semantic HTML structure with proper document outline",
      "Responsive design that works on mobile, tablet, and desktop",
      "Clean, organized CSS (consider using Flexbox or Grid for layout)",
      "At least 3 interactive features using JavaScript",
      "Proper use of functions to organize your JavaScript code",
      "Accessibility considerations (alt text, semantic tags, keyboard navigation)",
      "At least one form with JavaScript validation",
      "Comments in your code explaining complex sections",
      "Deployed to the web (GitHub Pages or Netlify)",
      "A README file explaining your project and how to use it",
    ],
    bonusChallenge:
      "Use localStorage to persist data between sessions (e.g., save quiz scores, remember user preferences, or store to-do items). Add smooth CSS animations or transitions. Make your site exceed WCAG AA accessibility standards.",
  },
}
];
