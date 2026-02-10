🛠️ Phase 2: Verdict Design AI - Component Architecture

1. The "Vision Input" (Site Capture)
   Don't just ask for a photo. In 2026, leverage Luma AI or Gaussian Splatting APIs.

The Feature: Users record a 10-second video walkthrough of the property.

The Tech: Use an API to convert that video into a 3D Point Cloud or a Technical Floor Plan.

Why: This prevents the AI from "hallucinating" room dimensions. You need to know that a king bed actually fits in the primary bedroom.

2. The "Persona-Driven" Style Engine
   Instead of asking "What style do you like?", ask "Who is your target tenant?" (Data pulled from your Analyzer).

Segment A (Travel Nurse): Focus on Blackout/Soundproofing logic. The AI selects heavy velvet curtains and white-noise machine placements.

Segment B (Digital Nomad): Focus on Ergonomic Workstations. The AI prioritizes a 48" desk near a window with high-speed mesh router placement.

The Tech: Use Stable Diffusion XL (SDXL) with ControlNet. ControlNet ensures the AI "paints" over the user's actual room structure without moving walls or windows.

3. The "Instant Shopping Cart" (Procurement)
   This is where the money is.

The Feature: Every item in the AI-generated render must be a real product the user can buy.

The Tech: Use Collov AI or SofaBrain API. These platforms connect AI renders to real SKU databases (Amazon, Wayfair, West Elm).

Output: A CSV or a shared cart link titled "The Austin Nurse-Ready Package" containing everything from the rug to the silverware.

📋 The "Finish Schedule" (The Contractor Hand-off)
To bridge the gap between Design and the Contractor Shield (Phase 3), the AI must output a Technical Specification Sheet.

The AI-Generated Finish Schedule will include:

Paint Codes: Specific SW or BM codes for every wall.

Flooring Specs: Durability ratings (AC4/AC5) suitable for high-turnover rentals.

Fixture List: Lighting and plumbing SKUs that match the design's "Metal Finish" (e.g., Brushed Gold throughout).
