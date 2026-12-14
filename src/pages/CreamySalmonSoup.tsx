import { useState } from "react";
import creamySalmonSoupImg from "@/assets/recipe-creamy-salmon-soup.webp";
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
  Eye,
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
    title: "Prep Sweet Potato, Broccoli & Bone-Check Salmon",
    time: "5 min",
    body: "Peel and dice 1 medium sweet potato into small 1/2-inch (1.5 cm) cubes so it cooks fast and evenly. Finely chop 1 cup of fresh broccoli florets (using mostly the tender green tops). Gently run your fingertips along 150 g (5 oz) skinless wild salmon fillet to verify zero stray pin bones remain, then cut into 1-inch chunks.",
    tip: "Cutting the sweet potato into uniform small cubes cuts simmering time in half and ensures everything blends into a silky, lump-free puree.",
  },
  {
    title: "Warm Olive Oil & Coat the Sweet Potato",
    time: "2 min",
    body: "Warm 1 tbsp extra virgin olive oil (or unsalted butter) in a small saucepan over medium-low heat. Add the diced sweet potato and 1/4 tsp garlic powder (plus a pinch of dried dill or thyme, if desired) and toss gently for 1–2 minutes until fragrant.",
    tip: "Healthy fats from extra virgin olive oil help baby absorb fat-soluble Vitamin A (beta-carotene) from sweet potatoes and Vitamin D from wild salmon.",
  },
  {
    title: "Simmer Sweet Potato Until Tender",
    time: "10 min",
    body: "Pour in 1.25 cups unsalted vegetable broth or filtered water. Bring to a gentle simmer, cover with a lid, and cook over medium-low heat for 9–10 minutes until the sweet potato cubes pierce effortlessly with a fork.",
    tip: "Keep the lid on while simmering so the natural steam softens the vegetables without evaporating the nourishing broth.",
  },
  {
    title: "Add Broccoli & Gently Poach the Salmon",
    time: "5 min",
    body: "Stir in the chopped broccoli florets and nestle the wild salmon cubes into the warm broth. Cover and simmer gently for 4–5 minutes until the broccoli turns bright tender green and the salmon flakes opaque pink with a fork.",
    tip: "Gentle poaching keeps salmon wonderfully moist and delicate rather than tough or dry — ideal for velvety baby soups.",
  },
  {
    title: "Swirl in Creamy Milk & Blend to Baby's Stage",
    time: "3 min",
    body: "Remove the saucepan from heat and pour in 1/3 cup full-fat unsweetened coconut milk (or whole cow's milk). Use an immersion blender (or transfer carefully to a countertop blender) to puree until velvety smooth for 6+ months, or pulse briefly for a thicker, softly textured mash for 9+ months.",
    tip: "Add an extra splash of warm water, breast milk, or formula a tablespoon at a time if you prefer a lighter spoonable consistency.",
  },
  {
    title: "Cool to Lukewarm & Do the Wrist Test",
    time: "3 min",
    body: "Ladle into baby's bowl and let sit 3–5 minutes, stirring occasionally to release trapped heat. Test a small drop on the inside of your wrist to confirm it feels comfortably lukewarm before offering with a pre-loaded silicone baby spoon.",
    tip: "Rest a soft silicone baby spoon on the edge of the bowl so little hands can practice dipping and self-feeding alongside spoon bites!",
  },
];

const baseIngredients = [
  {
    amount: 150,
    unit: "g",
    item: "skinless, boneless wild salmon fillet (approx. 5 oz, bone-checked & cubed)",
  },
  {
    amount: 1,
    unit: "medium",
    item: "sweet potato, peeled & finely cubed (approx. 200 g — rich in Vitamin A)",
  },
  {
    amount: 1,
    unit: "cup",
    item: "fresh broccoli florets, finely chopped (tender tops only, zero tough stems)",
  },
  {
    amount: 1.25,
    unit: "cups",
    item: "no-salt-added vegetable broth or filtered water",
  },
  {
    amount: 0.33,
    unit: "cup",
    item: "full-fat unsweetened coconut milk or whole milk (for creamy texture)",
  },
  {
    amount: 1,
    unit: "tbsp",
    item: "extra virgin olive oil (or unsalted grass-fed butter)",
  },
  {
    amount: 0.25,
    unit: "tsp",
    item: "garlic powder + pinch of dried dill or thyme (zero added salt)",
  },
];

const CreamySalmonSoup = () => {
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
          title: "Creamy Salmon, Sweet Potato & Broccoli Soup (6+ Months)",
          text: "Check out this velvety, omega-3-rich creamy salmon, sweet potato & broccoli soup — an easy, nourishing meal for babies 6+ months!",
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
            src={creamySalmonSoupImg}
            alt="Creamy salmon, sweet potato and broccoli soup with tender flakes of salmon and bright green broccoli bits in a white ceramic bowl with a spoon pouring velvety soup"
            width={820}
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
              Velvety &amp; Creamy
            </span>
            <span className="bg-[#244032]/90 backdrop-blur-md text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-md">
              Pre-Loaded Spoon Friendly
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
              6+ Months First Spoon Meal • One-Pot Superfood
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight mb-1.5">
            Creamy Salmon, Sweet Potato &amp; Broccoli Soup
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
            A velvety, naturally sweet, and deeply nourishing baby soup combining wild omega-3
            salmon, beta-carotene-rich sweet potato, and tender broccoli simmered in creamy coconut
            or whole milk — zero added salt and gentle on developing tummies from 6+ months.
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-4 gap-2 text-center mb-3">
            {[
              { icon: Clock, label: "Prep Time", value: "10 min" },
              { icon: Flame, label: "Cook Time", value: "18 min" },
              {
                icon: Users,
                label: "Makes",
                value: multiplier === 1 ? "4 Bowls" : "8 Bowls",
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
              solids who can sit upright with minimal support. Serve silky-smooth on a pre-loaded
              spoon at 6 months, or keep chunky for older babies &amp; toddlers!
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
              label: "Brain & Focus",
              desc: "Wild Salmon DHA",
              color: "text-amber-700 bg-amber-50 border-amber-200/80",
            },
            {
              icon: Eye,
              label: "Vision & Skin",
              desc: "Beta-Carotene Vit A",
              color: "text-orange-700 bg-orange-50 border-orange-200/80",
            },
            {
              icon: Bone,
              label: "Strong Bones",
              desc: "Vit D, K & Calcium",
              color: "text-sky-700 bg-sky-50 border-sky-200/80",
            },
            {
              icon: HeartHandshake,
              label: "Happy Digestion",
              desc: "Gentle Soluble Fiber",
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
            <strong>Why pediatric dietitians love salmon, sweet potato &amp; broccoli together:</strong>{" "}
            Wild salmon is one of the richest whole-food sources of brain-building DHA omega-3 and
            Vitamin D, while sweet potato brings natural sweetness, potassium, and soothing fiber.
            Adding broccoli contributes Vitamin C that boosts mineral absorption — creating a
            complete, balanced first meal in one comforting bowl.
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
              1x (4 bowls)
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
              • <strong>Dairy-free:</strong> Use full-fat canned coconut milk and extra virgin olive
              oil for an ultra-creamy, 100% dairy-free bowl.<br />
              • <strong>Veggie swaps:</strong> Swap broccoli for cauliflower, zucchini, or sweet
              green peas for a gentle variation.<br />
              • <strong>Allergen note:</strong> Finfish (salmon) is a common allergen — offer a
              small spoonful earlier in the day for the first 2–3 exposures and watch for tolerance.
            </span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* STRATEGIC MID-PAGE CALLOUT CARD                                           */}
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
              Follow these simple steps for velvety, nutrient-packed baby soup
            </p>
          </div>
          <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Timer className="w-3 h-3" />
            28 min total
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
          Serving by Age &amp; Texture Milestones
        </h2>
        <p className="text-[11px] text-muted-foreground mb-3">
          How to adapt the consistency from first purees at 6 months through toddlerhood
        </p>

        <div className="space-y-2.5">
          {[
            {
              age: "6–8 mo",
              title: "Silky-Smooth Pre-Loaded Spoon",
              badgeBg: "bg-[#244032]",
              text: "Blend until completely smooth and velvety. Dip a soft silicone baby spoon into the soup and pass it to baby in mid-air or rest it on the bowl edge to encourage independent self-feeding.",
            },
            {
              age: "9–11 mo",
              title: "Thick Mash with Tiny Soft Flecks",
              badgeBg: "bg-amber-600",
              text: "Pulse the blender just 3–4 times so soft broccoli tips and delicate salmon flakes remain suspended in the thick sweet potato base — great for practicing jaw munching and thicker spoon textures.",
            },
            {
              age: "12+ mo & Toddlers",
              title: "Chunky Comfort Soup + Toast Dippers",
              badgeBg: "bg-orange-600",
              text: "Leave tender chunks of sweet potato, broccoli, and flaky salmon intact in a creamy broth. Serve with lightly toasted whole-grain bread fingers or savory waffles for fun dipping!",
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

        {/* Pediatrician Bone-Check & Temperature Safety Note */}
        <div className="mt-3 bg-white border border-emerald-200 rounded-xl p-3 text-[11px] text-gray-700 flex gap-2.5 shadow-2xs items-start">
          <div className="w-5 h-5 rounded-full bg-[#244032] text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
            ✓
          </div>
          <div>
            <strong className="text-gray-900 block font-bold mb-0.5">
              6+ Months Safety Check: Bone Sweep &amp; Wrist Heat Test
            </strong>
            Always rub your fingers across the salmon fillet before cooking to make sure zero pin
            bones remain. Because thick sweet potato soup retains heat below the surface, stir the
            bowl well after reheating and test a drop on your inner wrist before serving to baby.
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
              text: "Store cooled soup in an airtight glass jar or baby food container in the refrigerator for up to 2 days.",
            },
            {
              title: "Portion & Freeze for Meal Prep",
              text: "Spoon cooled soup into silicone baby food freezer trays (2–4 oz portions) and freeze 3 hours until solid, then transfer cubes to a labeled freezer bag for up to 3 months.",
            },
            {
              title: "Gentle Reheat in 3–4 Minutes",
              text: "Warm frozen or chilled cubes gently in a small saucepan over low heat, stirring in 1–2 tbsp water or milk to restore its silky texture. Stir well and cool to lukewarm before serving.",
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
      {/* BABYBITES APP SHOWCASE CARD                                               */}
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
          Nourishing tiny bodies with whole, joyful foods. 🥣🐟
        </p>
      </footer>
    </div>
  );
};

export default CreamySalmonSoup;
