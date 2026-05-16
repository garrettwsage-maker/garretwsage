export default function GarrettWSageAuthorSite() {
  const books = [
    {
      title: "Breaking the Gilded Cage",
      series: "Into the Glass; Darkly",
      image: "/covers/breaking-the-gilded-cage.png",
      description:
        "The beginning of the Into the Glass; Darkly saga — psychological collapse, survival, faith, and transformation inside a world built on control.",
    },
    {
      title: "A Savage Grace",
      series: "Into the Glass; Darkly",
      image: "/covers/a-savage-grace.png",
      description:
        "The war against manipulation deepens as identity, morality, and power begin to fracture.",
    },
    {
      title: "The Second Light",
      series: "Into the Glass; Darkly",
      image: "/covers/the-second-light.png",
      description:
        "A continuation of the psychological and spiritual descent that defines the Into the Glass; Darkly universe.",
    },
    {
      title: "The New Kyrios Path",
      series: "Into the Glass; Darkly",
      image: "/covers/the-new-kyrios-path.png",
      description:
        "A story of ideology, identity, and the dangerous pursuit of certainty.",
    },
    {
      title: "The Calling",
      series: "Into the Glass; Darkly",
      image: "/covers/the-calling.png",
      description:
        "Violence, trauma, and transformation collide in the darkest entry of the series.",
    },
    {
      title: "Air Hunger",
      series: "Standalone Thriller",
      image: "/covers/air-hunger.png",
      description:
        "A tense psychological thriller centered on fear, pressure, and survival.",
    },
    {
      title: "The Marathoner",
      series: "Connected Universe",
      image: "/covers/the-marathoner.png",
      description:
        "An endurance-driven survival story that later connects into the wider Eve Protocol universe.",
    },
    {
      title: "Archetypes",
      series: "The Eve Protocol",
      image: "/covers/archetypes.png",
      featured: true,
      description:
        "The flagship title of The Eve Protocol universe — a dark feminist psychological thriller examining power, misogyny, trauma, and resistance.",
    },
    {
      title: "Genotypes",
      series: "The Eve Protocol",
      image: "/covers/genotypes.png",
      description:
        "The war expands across generations as survival, identity, and inherited systems collide.",
    },
    {
      title: "Xenotypes",
      series: "The Eve Protocol",
      image: "/covers/xenotypes.png",
      description:
        "The convergence point of every storyline in the connected Garrett W. Sage universe.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-200">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-gradient-to-b from-zinc-950 via-black to-black">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_40%)]" />

        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <p className="uppercase tracking-[0.35em] text-sm text-zinc-500 mb-4">
              Dark Feminist Fiction
            </p>

            <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
              Garrett W. Sage
            </h1>

            <p className="text-xl text-zinc-300 leading-relaxed max-w-2xl mb-8">
              Author of interconnected psychological thrillers and dark feminist fiction exploring trauma, survival, institutional corruption, misogyny, faith, endurance, and power.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#books"
                className="px-6 py-3 bg-white text-black rounded-2xl font-semibold hover:bg-zinc-300 transition"
              >
                Explore the Books
              </a>

              <a
                href="https://www.amazon.com"
                target="_blank"
                className="px-6 py-3 border border-zinc-700 rounded-2xl hover:border-zinc-400 transition"
              >
                Available on Amazon
              </a>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 max-w-md">
              <img
                src="/covers/archetypes.png"
                alt="Archetypes by Garrett W. Sage"
                className="w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 p-6">
                <p className="text-sm uppercase tracking-widest text-zinc-400 mb-2">
                  Featured Novel
                </p>
                <h2 className="text-3xl text-white font-serif">Archetypes</h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-serif text-white mb-6">About the Author</h2>

          <div className="space-y-5 text-zinc-300 leading-relaxed text-lg">
            <p>
              Garrett W. Sage writes psychologically intense fiction focused on power structures, survival, trauma recovery, institutional corruption, and the evolving role of women in systems historically dominated by fear and control.
            </p>

            <p>
              His work blends thriller, dark feminist fiction, psychological realism, and interconnected storytelling into a single evolving universe.
            </p>

            <p>
              The Into the Glass; Darkly novels, The Marathoner, and The Eve Protocol series all exist within the same expanding continuity that culminates in Xenotypes.
            </p>
          </div>

          <div className="flex gap-4 mt-8 flex-wrap">
            <a
              href="mailto:garrettwsage@gmail.com"
              className="px-5 py-3 border border-zinc-700 rounded-2xl hover:border-zinc-400 transition"
            >
              garrettwsage@gmail.com
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61582677728903"
              target="_blank"
              className="px-5 py-3 bg-blue-600 rounded-2xl hover:bg-blue-500 transition text-white"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <h3 className="text-2xl font-serif text-white mb-6">
            Connected Universe Timeline
          </h3>

          <div className="space-y-6 text-zinc-300">
            <div>
              <p className="text-zinc-500 uppercase text-xs tracking-widest mb-1">
                Into the Glass; Darkly
              </p>
              <p>
                Breaking the Gilded Cage → A Savage Grace → The Second Light → The New Kyrios Path → The Calling
              </p>
            </div>

            <div>
              <p className="text-zinc-500 uppercase text-xs tracking-widest mb-1">
                Connected Works
              </p>
              <p>
                Air Hunger → The Marathoner
              </p>
            </div>

            <div>
              <p className="text-zinc-500 uppercase text-xs tracking-widest mb-1">
                The Eve Protocol
              </p>
              <p>
                Archetypes → Genotypes → Xenotypes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKS */}
      <section id="books" className="border-t border-zinc-900 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-500 mb-4">
              Complete Bibliography
            </p>

            <h2 className="text-5xl font-serif text-white mb-6">
              The Books
            </h2>

            <p className="text-zinc-400 max-w-3xl text-lg leading-relaxed">
              Every novel exists within a larger interconnected narrative universe examining survival, power, misogyny, institutional corruption, faith, trauma, and resistance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {books.map((book) => (
              <div
                key={book.title}
                className={`group rounded-3xl overflow-hidden border transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  book.featured
                    ? "border-zinc-500 bg-zinc-900"
                    : "border-zinc-800 bg-black"
                }`}
              >
                <div className="aspect-[2/3] overflow-hidden bg-zinc-950">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
                    {book.series}
                  </p>

                  <h3 className="text-2xl font-serif text-white mb-4">
                    {book.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {book.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.35em] text-sm text-zinc-500 mb-4">
            Core Themes
          </p>

          <h2 className="text-5xl font-serif text-white">
            What the Stories Explore
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "Misogyny & Power",
            "Psychological Survival",
            "Institutional Corruption",
            "Trauma & Recovery",
            "Faith & Identity",
            "Female Resistance",
            "Endurance",
            "Accountability",
          ].map((theme) => (
            <div
              key={theme}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-center hover:border-zinc-600 transition"
            >
              <p className="text-lg text-zinc-200">{theme}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between gap-6 items-center">
          <div>
            <h3 className="text-2xl font-serif text-white mb-2">
              Garrett W. Sage
            </h3>
            <p className="text-zinc-500">
              Dark Feminist Fiction • Psychological Thrillers • Connected Worlds
            </p>
          </div>

          <div className="flex gap-6 text-zinc-400">
            <a
              href="mailto:garrettwsage@gmail.com"
              className="hover:text-white transition"
            >
              Email
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61582677728903"
              target="_blank"
              className="hover:text-white transition"
            >
              Facebook
            </a>

            <a
              href="https://www.amazon.com"
              target="_blank"
              className="hover:text-white transition"
            >
              Amazon
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

---

# Cloudflare Deployment Guide

## What You Need

You already own:
- garrettwsage.com through Cloudflare

You now need:
- A GitHub account
- A free Cloudflare Pages deployment

This entire setup can remain free.

---

# STEP 1 — Create a GitHub Account

Go to:
https://github.com

Create a free account if you do not already have one.

---

# STEP 2 — Create a New Repository

Once logged into GitHub:

1. Click the + icon in the top-right
2. Choose "New repository"
3. Repository name:

garrettwsage-site

4. Set it to Public
5. Click "Create Repository"

---

# STEP 3 — Upload the Website Files

Inside your new repository:

1. Click "uploading an existing file"
2. Upload the entire website project
3. Commit changes

---

# STEP 4 — Open Cloudflare Dashboard

Go to:
https://dash.cloudflare.com

Then:

1. Click "Workers & Pages"
2. Click "Create"
3. Choose "Pages"
4. Choose "Connect to Git"
5. Connect your GitHub account

---

# STEP 5 — Connect Repository

Select:

garrettwsage-site

Then click:

Begin Setup

---

# STEP 6 — Build Settings

Use these exact settings:

Framework preset:
Next.js

Build command:
npm run build

Build output directory:
.next

Root directory:
Leave blank

Environment variables:
None required

Then click:

Save and Deploy

---

# STEP 7 — Wait For Deployment

Cloudflare will build the site automatically.

After deployment finishes:

You will receive a temporary URL similar to:

https://garrettwsage-site.pages.dev

---

# STEP 8 — Connect Your Domain

Inside Cloudflare Pages:

1. Open your project
2. Click "Custom Domains"
3. Click "Set up a custom domain"
4. Enter:

garrettwsage.com

5. Click Continue

Cloudflare will configure DNS automatically.

---

# STEP 9 — Add WWW Redirect

Add:

www.garrettwsage.com

Cloudflare will automatically redirect:

www.garrettwsage.com → garrettwsage.com

---

# STEP 10 — Final Result

Your website will then be live at:

https://garrettwsage.com

With:
- your author photo
- all ten books
- series structure
- dark cinematic theme
- mobile support
- contact information
- Facebook integration
- responsive layout
- modern author branding

---

# Future Updates

Whenever you want to update the site:

1. Edit the files
2. Upload changes to GitHub
3. Cloudflare redeploys automatically

No monthly Vercel fee required.

