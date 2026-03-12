# Phase 1: Frontend UI/UX Requirements, Exact Copy & Advanced Animations

**Crucial Copywriting Instruction:** DO NOT use generic AI filler text (like "We are committed to excellence"). Use the exact, specific copy provided in the section breakdowns below. The tone should be grounded, professional, and rugged—fitting for a heavy logistics and energy haulage company in Ghana.

---

## Animation Standard

- Use **framer-motion** for all scroll reveals, spring physics, and staggered entrances.
- Use **Tailwind CSS** for hover states and micro-interactions.

---

## Navigation

- **Sticky header** with a **glassmorphism effect** (backdrop blur) that activates on scroll.
- The **Nexus.png** logo should have a **subtle scale-up effect on hover**.
- **Links:** Home, About Us, Capabilities, Why J&A Nexus, Our Fleet, Contact.
- **CTA Button:** "Get a Quote" with a **sweeping shine hover effect**.

---

## Hero Section (Gallery Slider Updates & Parallax)

- **Effect:** Implement a slow, continuous **scale-in (Ken Burns effect)** on the active background image.
- **Text Animation:** Staggered bottom-up fade with a slight **spring bounce** for the text.

**Slide 1 (Logistics):**  
"Moving Industry Forward. From port to final destination, we orchestrate the heavy lifting."

**Slide 2 (Energy Haulage):**  
"Fueling the Region. Certified tanker fleets for volatile and sensitive energy cargo."

**Slide 3 (Packaging):**  
"Fortified Transit. Industrial-grade packaging that survives the toughest routes."

---

## About Us Section

- **Layout & Animation:** Split screen with a rugged image of trucks at a port on one side. The image should have a **parallax scroll effect** (moving slightly slower than the page as the user scrolls). Use Framer Motion for **scroll-reveal text** (fading in smoothly from the left).

**Headline:**  
"Rooted in Tema. Built for the Long Haul."

**Body Text:**  
"We don't just move cargo; we keep the arteries of industry flowing. Situated strategically at Golf Junction, Tema Community 25, J&A Nexus Limited bridges the gap between the port and the hinterland. We are a team of logistics veterans, drivers, and supply chain problem-solvers who know that in this business, excuses don't deliver freight. Results do."

---

## Services (Capabilities) Section

- **Layout & Animation:** A **4-column responsive grid**. Cards should **tilt slightly towards the mouse (3D tilt effect)** on hover, with a **cyan border glowing effect** and the **icon bouncing**.

**Item 1 - Precision Logistics:**  
"From customs clearance coordination at Tema Port to complex supply chain routing, we manage the chaos so you don't have to."

**Item 2 - Heavy-Duty Transportation:**  
"Whether it's raw materials or finished goods, our rigs and flatbeds are maintained to handle the region's toughest terrains."

**Item 3 - Energy Products Haulage:**  
"When it comes to volatile cargo, we leave zero room for error. Strict compliance, continuous monitoring, and highly trained operators."

**Item 4 - Industrial Packaging:**  
"Custom crating, palletizing, and shrink-wrapping. Because what happens on the road shouldn't show on your freight."

---

## "Why Us" (The J&A Nexus Advantage) Section

- **Layout & Animation:** Implement a highly engaging section featuring a **subtle, looping background video** of heavy trucks on a highway with a **dark navy/cyan color overlay**. Add a **vertical animated timeline line** that "draws" itself downwards as the user scrolls, triggering each point to **slide in from the side**.

**Point 1 - The Golf Junction Advantage:**  
"Minutes away from major arterial highways and the Tema Port. We cut down transit times before the engine even starts."

**Point 2 - Uncompromising Safety:**  
"For our energy haulage, safety isn't a checklist—it's a culture. Fully insured, compliant, and rigorously inspected."

**Point 3 - Real-Time Accountability:**  
"No guessing games. You get direct communication and transparent tracking from pickup to drop-off."

---

## Interactive Fleet Showcase Section

- **Layout & Animation:** A sleek, **horizontal scrollable carousel** showcasing the types of vehicles J&A Nexus uses. When a user **clicks a truck type**, it **expands smoothly** (using Framer Motion layoutId) to show specs.

**Headline:**  
"Our Arsenal on Wheels."

**Item 1 (Tankers):**  
"High-Capacity Tankers. Engineered for safe, compliant energy and chemical transport."

**Item 2 (Flatbeds):**  
"Heavy-Duty Flatbeds. For containerized cargo, construction materials, and oversized machinery."

**Item 3 (Box Trucks):**  
"Secure Box Trucks. Weather-proof transit for packaged goods and sensitive logistics."

---

## Contact & Quote Section

- **Layout & Animation:** **Floating label animations** on the form inputs (labels shrink and move up when the user types). The submit button should have an **animated "loading/sending" micro-interaction** on click.

**Headline:**  
"Let's Talk Routes & Rates."

**Subtext:**  
"Need a fleet by tomorrow? Require specialized packaging? Drop your details below and our dispatch team will get right back to you."

**Map Integration:** Embed an **interactive Google Map** pointing exactly to **Golf Junction, Community 25, Tema, Ghana** alongside the contact form to highlight the strategic location visually. (You may need to obtain an embed URL from Google Maps Share → Embed for the exact location, or use the Maps Embed API with an API key.)

**Optional video:** To enable the looping truck highway video in the Why J&A Nexus section, add a video file at `public/why-janaf-trucks.mp4`.
