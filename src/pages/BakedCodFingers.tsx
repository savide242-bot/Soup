import { useState } from "react";
import bakedCodFingersImg from "@/assets/recipe-baked-cod-fingers.webp";
import babybitesAppShowcaseImg from "@/assets/babybites-app-showcase.jpg";

import {
  Check,
  Clock,
  Sparkles,
  ShieldCheck,
  Flame,
  Snowflake,
  Users,
  ChefHat,
  Share2,
  Bookmark,
  Timer,
  HeartHandshake,
  Brain,
  Fish,
  Bone,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

const BABYBITES_JOIN_URL = "https://join.babybites.space/";

interface Step {
  title: string;
  time?: string;
  body: string;
  tip?: string;
}

const steps: Step[] = [
  {
    title: "Pat Dry & Carefully Check Cod for Pin Bones",
    time: "3 min",
    body: "Pat 350 g (12 oz) fresh or fully thawed wild cod fillets dry with clean paper towels. Gently run your fingertips along the full length of each fillet to double-check and remove any stray pin bones before slicing.",
    tip: "Removing excess surface moisture helps the coating stick evenly and gives the fingers a light, golden crisp without frying.",
  },
  {
    title: "Slice into Baby-Friendly Finger Strips",
    time: "2 min",
    body: "Cut the cod fillets into uniform finger-sized strips — roughly 2.5 inches (6 cm) long and 3/4 inch (2 cm) wide. Uniform thickness ensures every piece bakes through softly in the same amount of time.",
    tip: "For 6+ month babies, adult-finger-sized strips are the ideal Baby-Led Weaning shape: easy to grip with a whole fist while leaving plenty protruding to gum safely.",
  },
  {
    title: "Prep the Gentle No-Salt Golden Crumb Bowl",
    time: "2 min",
    body: "In a shallow dish, whisk 1 large egg (or 3 tbsp plain whole-milk yogurt for an egg-free option). In a second dish, combine 1/2 cup fine panko breadcrumbs (or oat-crumb blend), 1/4 tsp garlic powder, 1/4 tsp mild sweet paprika, and 1/2 tsp dried parsley or dill.",
    tip: "Skip added salt completely — herbs, gentle garlic, and a hint of sweet paprika make cod naturally flavorful for developing taste buds.",
  },
  {
    title: "Dip, Coat & Drizzle with Olive Oil",
    time: "3 min",
    body: "Preheat oven to 200°C (400°F) and line a baking sheet with parchment paper. Dip each cod strip into the beaten egg, let excess drip off, then press gently into the seasoned crumbs until lightly coated. Arrange on the tray with space between strips and lightly drizzle or mist with olive oil.",
    tip: "A light touch of extra virgin olive oil helps the outside turn appetizingly golden while keeping the inside wonderfully moist and flaky.",
  },
  {
    title: "Bake Until Golden & Effortlessly Flaky",
    time: "12–14 min",
    body: "Bake for 12–14 minutes (no need to flip, or flip gently halfway at 7 minutes for extra even browning) until the crumb exterior is crisp golden and the cod inside turns opaque white and flakes easily with a fork.",
    tip: "Avoid overbaking — wild cod cooks fast! Pull the tray as soon as the thickest piece reaches 63°C (145°F) and flakes effortlessly.",
  },
  {
    title: "Cool 5 Minutes & Do the Flake-Squish Test",
    time: "5 min",
    body: "Let the baked cod fingers rest on the tray for 5 minutes so the inside cools to a safe baby temperature and the coating softens slightly with gentle steam. Test one piece between your thumb and forefinger — the fish should flake and mash with almost zero pressure.",
    tip: "Optional bright finish for 6+ months: add a tiny squeeze of fresh lemon juice right after baking for extra vitamin C that boosts iron absorption from the rest of baby's meal.",
  },
];

const baseIngredients = [
  {
    amount: 350,
    unit: "g",
    item: "skinless, boneless wild cod fillets (approx. 12 oz, patted dry & cut into finger strips)",
  },
  {
    amount: 1,
    unit: "large",
    item: "egg, lightly beaten (or 3 tbsp plain whole-milk Greek yogurt for egg-free)",
  },
  {
    amount: 0.5,
    unit: "cup",
    item: "fine panko breadcrumbs or finely ground oat flour (zero added salt)",
  },
  {
    amount: 1,
    unit: "tbsp",
    item: "extra virgin olive oil (for brushing or misting before baking)",
  },
  {
    amount: 0.25,
    unit: "tsp",
    item: "garlic powder + 1/4 tsp mild sweet paprika",
  },
  {
    amount: 0.5,
    unit: "tsp",
    item: "dried dill or parsley (gentle herb aroma babies love)",
  },
];

const BakedCodFingers = () => {
  const [multiplier, setMultiplier] = useState<1 | 2>(1);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Baked Cod Fingers for Babies (6+ Months)",
          text: "Check out these golden, flaky baked cod fingers — an easy, nutritious first finger food for babies 6+ months!",
          url: window.location.href,
        });
      } catch {
        // user canceled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Recipe link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D312E] antialiased pb-12">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100/80 px-4 py-2.5 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-xs">
            <ChefHat className="w-4 h-4" />
          </div>
          <div>
            <span className="font-black text-xs tracking-tight text-amber-950 block leading-tight">
              BabyBites
            </span>
            <span className="text-[9.5px] text-muted-foreground block -mt-0.5">
              Pediatrician Guided
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSaved(!saved)}
            className={`p-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
              saved
                ? "bg-amber-100 text-amber-700"
                : "bg-gray-100 hover:bg-gray-200 text-gray-600"
            }`}
            title="Save recipe"
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? "fill-amber-600" : ""}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-semibold flex items-center gap-1 transition-all"
            title="Share recipe"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <a
            href="#babybites-app"
            className="bg-[#244032] hover:bg-[#1a3025] text-white text-[10.5px] font-bold px-3 py-1.5 rounded-full shadow-xs flex items-center gap-1 transition-all"
          >
            <Sparkles className="w-3 h-3" />
            <span>BabyBites App</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-2xl mx-auto">
        <div className="relative overflow-hidden sm:rounded-b-3xl shadow-sm">
          <img
            src={bakedCodFingersImg}
            alt="Golden oven-baked cod fingers with a delicate crisp crumb outside and soft flaky white fish inside on a white plate"
            width={768}
            height={1024}
            className="w-full h-[350px] sm:h-[440px] object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-transparent to-black/20" />

          {/* Floating Badges */}
          <div className="absolute top-3 left-4 right-4 flex justify-between items-center">
            <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-amber-950 shadow-sm border border-amber-100 flex items-center gap-1">
              <Fish className="w-3 h-3 text-amber-600" />
              Omega-3 Brain Superfood
            </span>
            <span className="bg-[#244032] text-white px-3.5 py-1 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider shadow-sm flex items-center gap-1">
              <Clock className="w-3 h-3" />
              6+ Months
            </span>
          </div>

          <div className="absolute bottom-2 left-4 right-4 flex items-center gap-2 flex-wrap">
            <span className="bg-amber-800/85 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
              Soft &amp; Flaky Inside
            </span>
            <span className="bg-[#244032]/90 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
              Easy 6m+ BLW Grip
            </span>
            <span className="bg-stone-900/75 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
              Zero Added Salt
            </span>
          </div>
        </div>

        {/* Title & Quick Stats Card */}
        <div className="px-4 pt-3 pb-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black tracking-wider uppercase text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
              6+ Months First Finger Food • BLW Staple
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight mb-1.5">
            Baked Cod Fingers
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
            Tender, flaky wild cod strips wrapped in a delicate golden crumb — oven-baked without
            frying or added salt. Specially sized for little 6+ month hands to grasp comfortably
            while flaking into soft, gum-safe morsels with every bite.
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-4 gap-2 text-center mb-3">
            {[
              { icon: Clock, label: "Prep Time", value: "10 min" },
              { icon: Flame, label: "Bake Time", value: "14 min" },
              {
                icon: Users,
                label: "Makes",
                value: multiplier === 1 ? "8 Fingers" : "16 Fingers",
              },
              { icon: Snowflake, label: "Freezes", value: "3 Months" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white rounded-xl border border-amber-200/70 py-2.5 px-1 shadow-xs hover:border-amber-300 transition-colors"
              >
                <Icon className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                <p className="text-[9px] text-gray-500 font-semibold uppercase tracking-wider">
                  {label}
                </p>
                <p className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Explicit Age Appropriateness Banner */}
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2.5 text-xs text-emerald-950">
            <span className="w-7 h-7 rounded-full bg-[#244032] text-white flex items-center justify-center font-black text-[10px] flex-shrink-0 shadow-2xs">
              6m+
            </span>
            <p className="leading-snug">
              <strong>Age Recommendation: 6+ Months &amp; Up.</strong> Ideal for babies starting
              solids who can sit upright with minimal support. Cut into full adult-finger strips so
              young infants can hold and gum safely from day one!
            </p>
          </div>
        </div>
      </section>

      {/* Why it works / Health Benefits */}
      <section className="px-4 py-3 max-w-2xl mx-auto">
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            {
              icon: Brain,
              label: "Brain & Vision",
              desc: "Natural DHA Omega-3",
              color: "text-amber-700 bg-amber-50 border-amber-200/80",
            },
            {
              icon: Bone,
              label: "Strong Growth",
              desc: "Lean Bio-Protein",
              color: "text-orange-700 bg-orange-50 border-orange-200/80",
            },
            {
              icon: Fish,
              label: "Thyroid & Energy",
              desc: "Iodine & Vit B12",
              color: "text-sky-700 bg-sky-50 border-sky-200/80",
            },
            {
              icon: HeartHandshake,
              label: "6m+ Safe Texture",
              desc: "Flakes Effortlessly",
              color: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
            },
          ].map(({ icon: Icon, label, desc, color }) => (
            <div
              key={label}
              className={`p-2 rounded-xl border ${color} flex flex-col items-center justify-center`}
            >
              <Icon className="w-4 h-4 mb-1" />
              <p className="text-[10px] font-bold text-gray-800 leading-tight">
                {label}
              </p>
              <p className="text-[8.5px] text-gray-500 font-medium">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-3.5 bg-gradient-to-r from-amber-50/80 via-orange-50/40 to-emerald-50/70 p-3.5 rounded-xl border border-amber-200/70 text-xs text-gray-700 leading-relaxed shadow-2xs">
          <p>
            <strong>Why pediatric dietitians recommend cod from 6 months:</strong> Wild cod is a
            low-mercury white fish naturally rich in brain-building DHA, choline, iodine, and B12.
            Unlike dry meats that can be tough for toothless gums, baked cod separates into
            pillowy, moist flakes with gentle gum pressure — making it one of the safest, easiest
            early proteins and a smart way to introduce finfish early.
          </p>
        </div>
      </section>

      {/* Interactive Ingredients Section */}
      <section className="px-4 py-4 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight">
              Ingredients
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Tap items to check off as you prepare
            </p>
          </div>

          {/* Batch Multiplier Toggle */}
          <div className="flex items-center gap-1 bg-amber-100/70 p-1 rounded-lg border border-amber-200 text-xs font-bold">
            <button
              onClick={() => setMultiplier(1)}
              className={`px-2.5 py-1 rounded-md transition-all ${
                multiplier === 1
                  ? "bg-amber-600 text-white shadow-2xs"
                  : "text-amber-800 hover:text-amber-950"
              }`}
            >
              1x (8 fingers)
            </button>
            <button
              onClick={() => setMultiplier(2)}
              className={`px-2.5 py-1 rounded-md transition-all ${
                multiplier === 2
                  ? "bg-amber-600 text-white shadow-2xs"
                  : "text-amber-800 hover:text-amber-950"
              }`}
            >
              2x (Freezer Batch)
            </button>
          </div>
        </div>

        {/* Ingredients List */}
        <div className="bg-white rounded-2xl border border-amber-200/70 p-3 shadow-xs divide-y divide-gray-100">
          {baseIngredients.map((item, idx) => {
            const isChecked = checkedItems[idx] || false;
            const scaledAmount = Number((item.amount * multiplier).toFixed(2));
            return (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                className="py-2.5 px-1.5 flex items-start gap-3 cursor-pointer group hover:bg-amber-50/40 rounded-lg transition-colors"
              >
                <div
                  className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center transition-all ${
                    isChecked
                      ? "bg-amber-600 text-white"
                      : "border border-gray-300 group-hover:border-amber-400 bg-white"
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>

                <div className="flex-1 text-xs">
                  <span
                    className={`font-semibold ${
                      isChecked
                        ? "line-through text-gray-400"
                        : "text-gray-900"
                    }`}
                  >
                    {scaledAmount} {item.unit}
                  </span>{" "}
                  <span
                    className={`${
                      isChecked ? "line-through text-gray-400" : "text-gray-700"
                    }`}
                  >
                    {item.item}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Allergy & Dietary Swap Box */}
        <div className="mt-2.5 bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] text-amber-900 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Allergen Guidance &amp; Easy Swaps:</strong>
            <span className="block text-amber-800/90 mt-0.5">
              • <strong>Egg-free:</strong> Swap the beaten egg for 3 tbsp plain whole-milk Greek
              yogurt or unsweetened dairy-free coconut yogurt.<br />
              • <strong>Wheat / Gluten-free:</strong> Use gluten-free panko, almond flour, or finely
              ground rolled oats.<br />
              • <strong>Allergen note:</strong> Finfish (cod) is a common allergen — offer a small
              portion earlier in the day for the first 2–3 exposures and watch for tolerance.
            </span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STRATEGIC MID-PAGE CALLOUT CARD (3RD IMAGE REFERENCE)                     */}
      {/* ========================================================================= */}
      <section className="px-4 py-4 max-w-2xl mx-auto">
        <a
          href="#babybites-app"
          className="block group rounded-2xl bg-[#FFF8EC] border-2 border-[#F39C12]/80 border-b-[4px] border-l-[4px] px-5 py-5 sm:px-7 sm:py-6 text-center shadow-sm hover:shadow-md transition-all"
        >
          <p className="text-[10.5px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-[#9A5307] flex items-center justify-center gap-1.5 mb-1.5">
            <span>✨</span>
            <span>Special News for Moms</span>
            <span>✨</span>
          </p>

          <h3 className="text-lg sm:text-xl font-black text-[#8A4604] tracking-tight leading-snug mb-2">
            Mama, don&apos;t miss what&apos;s waiting at the end! 🧡
          </h3>

          <p className="text-xs sm:text-[13px] text-[#6E4720] leading-relaxed max-w-lg mx-auto">
            I&apos;ve created something special to make mealtimes with your little one easier! 🥑
            Keep scrolling after this recipe and{" "}
            <strong className="font-extrabold text-[#573411]">
              tap the button at the bottom
            </strong>{" "}
            to discover my baby feeding app. 👶💚
          </p>

          <span className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#9A5307] bg-amber-100/80 border border-amber-300/70 rounded-full px-3 py-1 group-hover:bg-amber-200/70 transition-colors">
            <span>See what&apos;s waiting below</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </span>
        </a>
      </section>

      {/* Step by Step Section */}
      <section className="px-4 py-3 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight">
              Step by Step Instructions
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Follow these simple steps for golden, tender baked cod fingers
            </p>
          </div>
          <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Timer className="w-3 h-3" />
            24 min total
          </span>
        </div>

        <ol className="space-y-3">
          {steps.map((step, i) => (
            <li
              key={i}
              className="bg-white border border-amber-100 rounded-2xl p-3.5 shadow-2xs hover:border-amber-300 transition-all"
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-600 to-orange-500 text-white flex items-center justify-center text-[11px] font-black flex-shrink-0 shadow-xs mt-0.5">
                  {i + 1}
                </span>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-extrabold text-gray-900 leading-snug">
                      {step.title}
                    </p>
                    {step.time && (
                      <span className="text-[9.5px] font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md flex-shrink-0">
                        {step.time}
                      </span>
                    )}
                  </div>

                  <p className="text-[11.5px] text-gray-600 leading-relaxed mt-1">
                    {step.body}
                  </p>

                  {step.tip && (
                    <div className="mt-2 text-[10.5px] text-amber-950 bg-amber-50/80 border border-amber-200/70 rounded-lg p-2 flex items-start gap-1.5 leading-snug">
                      <span className="flex-shrink-0">💡</span>
                      <span>{step.tip}</span>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Serving by Age & Texture Stage */}
      <section className="px-4 py-4 max-w-2xl mx-auto">
        <h2 className="text-base font-extrabold text-gray-900 tracking-tight mb-1">
          Serving by Age &amp; Chewing Milestones
        </h2>
        <p className="text-[11px] text-muted-foreground mb-3">
          How to safely serve baked cod fingers from 6 months through toddlerhood
        </p>

        <div className="space-y-2.5">
          {[
            {
              age: "6–8 mo",
              title: "Whole Finger Strips (Palmar Grasp)",
              badgeBg: "bg-[#244032]",
              text: "Serve 1–2 whole cod fingers about the length and width of two adult fingers. At 6–8 months, baby scoops food with their whole palm and munches on the top sticking out above their fist.",
            },
            {
              age: "9–11 mo",
              title: "Flaked Bite-Sized Pieces (Pincer Grasp)",
              badgeBg: "bg-amber-600",
              text: "Gently break baked cod fingers into 1-cm flaky chunks or thick bite-sized pieces. Babies developing their thumb-and-forefinger pincer grasp love picking up tender fish morsels independently.",
            },
            {
              age: "12+ mo & Toddlers",
              title: "Whole Crispy Fingers + Yogurt Dip",
              badgeBg: "bg-orange-600",
              text: "Serve whole fingers alongside plain Greek yogurt mixed with a squeeze of lemon and chopped dill, or mashed avocado for dipping practice!",
            },
          ].map((row) => (
            <div
              key={row.age}
              className="bg-white border border-amber-100/90 rounded-xl p-3 flex flex-col sm:flex-row sm:items-start gap-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={`text-[10px] font-black text-white ${row.badgeBg} rounded-full px-2.5 py-0.5 tracking-wide`}
                >
                  {row.age}
                </span>
                <span className="text-xs font-bold text-gray-800 sm:hidden">
                  {row.title}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-gray-800 hidden sm:block mb-0.5">
                  {row.title}
                </p>
                <p className="text-[11px] text-gray-600 leading-snug">
                  {row.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pediatrician Squish & Bone-Check Safety Note */}
        <div className="mt-3 bg-white border border-emerald-200 rounded-xl p-3 text-[11px] text-gray-700 flex gap-2.5 shadow-2xs items-start">
          <div className="w-5 h-5 rounded-full bg-[#244032] text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
            ✓
          </div>
          <div>
            <strong className="text-gray-900 block font-bold mb-0.5">
              6+ Months Safety Check: Bone Sweep &amp; Squish Test
            </strong>
            Before plating, gently flake open a corner of the cooked cod to verify zero stray pin
            bones remain, and press a piece between your thumb and forefinger. Properly baked cod
            flakes and compresses effortlessly — safe even for babies with zero teeth!
          </div>
        </div>
      </section>

      {/* Freezing & Reheating Storage Guide */}
      <section className="px-4 py-3 max-w-2xl mx-auto">
        <h2 className="text-base font-extrabold text-gray-900 tracking-tight mb-2">
          Freezing &amp; Quick Reheating
        </h2>
        <div className="bg-white rounded-2xl border border-amber-200/80 p-3.5 space-y-2.5 shadow-2xs">
          {[
            {
              title: "Fridge Storage",
              text: "Store cooled baked cod fingers in an airtight glass container in the refrigerator for up to 2 days.",
            },
            {
              title: "Flash Freeze for Meal Prep",
              text: "Arrange cooled fingers in a single layer on a parchment-lined tray and freeze 2 hours until solid, then transfer to a freezer bag for up to 3 months.",
            },
            {
              title: "Reheat in 4–5 Minutes",
              text: "Warm directly from frozen in an oven or air fryer at 180°C (350°F) for 5–6 minutes (or 3–4 minutes from fridge) until steaming hot inside, then cool fully before serving to baby.",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs">
              <Snowflake className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-gray-900">{item.title}:</strong>{" "}
                <span className="text-gray-600">{item.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* BABYBITES APP SHOWCASE CARD (2ND IMAGE + 4TH IMAGE LAYOUT REFERENCE)     */}
      {/* ========================================================================= */}
      <section id="babybites-app" className="px-4 py-8 max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl border border-stone-200/90 p-4 sm:p-6 shadow-xl">
          {/* Clean App Showcase Image (no button overlaid on image) */}
          <div className="rounded-2xl overflow-hidden border border-stone-100 bg-[#FAF7F0]">
            <img
              src={babybitesAppShowcaseImg}
              alt="BabyBites — Simple, nourishing meals for every stage. Real recipes, smart meal planner, and supportive moms community."
              className="w-full h-auto block"
            />
          </div>

          {/* CTA Copy & Clickable Button Below the Image */}
          <div className="pt-5 pb-2 px-2 text-center">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1E352A] tracking-tight leading-snug">
              Loved this recipe?
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5B52] mt-1 mb-4 max-w-md mx-auto leading-relaxed">
              Tap below to unlock 250+ baby recipes and our exclusive moms community.
            </p>

            <a
              href={BABYBITES_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto sm:min-w-[340px] bg-[#244032] hover:bg-[#1a3025] text-white font-bold uppercase tracking-wider text-xs sm:text-[13px] px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all transform active:scale-[0.98]"
            >
              <span>Click Here to Discover the App</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 text-center border-t border-amber-100/60 mt-4">
        <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
          <ChefHat className="w-4 h-4" />
        </div>
        <p className="text-xs font-semibold text-gray-700">BabyBites</p>
        <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
          Nourishing tiny bodies with whole, joyful foods. 🐟🍋
        </p>
      </footer>
    </div>
  );
};

export default BakedCodFingers;
