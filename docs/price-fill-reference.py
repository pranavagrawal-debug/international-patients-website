#!/usr/bin/env python3
"""Rebuild calculator-data.js with flat international prices in USD.

Anchors (exact, from the clinic's own international price list, INR -> USD at 92.55):
  Breast reduction / augmentation / rhinoplasty / facelift / LIPO180 = 225,000 = $2,430
  Tummy tuck / LIPO360                                               = 300,000 = $3,240
  Hair transplant G2-3 / G4-5 / G6-7      = 105,000 / 135,000 / 165,000
  Gynaecomastia G1..G4           = 105,000 / 120,000 / 135,000 / 150,000
Everything else is banded off those two core bands using published Indian market ranges.
Flat pricing: a == b for every item.
"""
import json, re, sys

RATE = 92.55
SRC  = '/home/claude/international-patients-website/public/assets/calculator-data.js'

def inr(v):            # rupees -> usd, rounded to a clean $5
    return int(round(v / RATE / 5.0) * 5)

# ---- bands, in USD -------------------------------------------------------
B = {
    'minor'   : 650,        # earlobe repair, dimple, nipple correction
    'small'   : inr(105000),# 1135 - small surgery; matches HT grade 2-3
    'mid'     : inr(150000),# 1620 - standard smaller surgery; matches gynaeco G4
    'core'    : inr(225000),# 2430 - CLINIC ANCHOR
    'complex' : inr(300000),# 3240 - CLINIC ANCHOR
    'ext'     : 4320,       # extensive single-stage
    'major'   : 5900,       # multi-area / body lift
    'recon'   : 8100,       # flap reconstruction
}
# add-ons sit at roughly a quarter to a third of the operation they attach to
A = {'s': 330, 'm': 450, 'l': 600, 'xl': 780}

# ---- explicit per-procedure prices, matched on the item name -------------
# order matters: first matching pattern wins
RULES = [
    # ---------- clinic anchors ----------
    (r'^breast reduction', inr(225000)),
    (r'^breast augmentation', inr(225000)),
    (r'hybrid breast augmentation', inr(225000)),
    (r'^primary rhinoplasty', inr(225000)),
    (r'^full facelift', inr(225000)),
    (r'^full tummy tuck', inr(300000)),
    (r'360-degree liposuction', inr(300000)),

    # ---------- hair ----------
    (r'^fue hair transplant', inr(105000)),
    (r'^dhi ', inr(105000)),
    (r'^fut / strip hair transplant', inr(135000)),
    (r'beard transplant', inr(135000)),
    (r'moustache transplant', inr(105000)),
    (r'eyebrow transplant', inr(105000)),
    (r'sideburn transplant', inr(105000)),
    (r'(prp|gfc|platelet|scalp mesotherapy)', 150),

    # ---------- gynaecomastia ladder ----------
    (r'gynecomastia . liposuction', inr(105000)),
    (r'gynecomastia . gland excision', inr(135000)),
    (r'gynecomastia . combined', inr(150000)),

    # ---------- eyes ----------
    (r'suture double eyelid|natural-adhesion|partial-incision double|incisional double eyelid', B['mid']),
    (r'revision double eyelid|revision upper or lower bleph', B['core']),
    (r'^upper blepharoplasty', B['mid']),
    (r'^lower blepharoplasty|transconjunctival lower', B['core']),
    (r'combined upper and lower bleph', B['core']),
    (r'epicanthoplasty|canthoplasty|canthopexy', B['small']),
    (r'middle-aged eyelid', B['mid']),

    # ---------- nose ----------
    (r'revision / secondary rhinoplasty', B['complex']),
    (r'septorhinoplasty', B['core']),
    (r'^septoplasty', B['mid']),
    (r'turbinate reduction', B['small']),
    (r'nasal implant removal', B['small']),
    (r'tip plasty|dorsal bridge|dorsal hump|bulbous tip|short-nose|long-nose|crooked nose correction|alar base|columella correction|osteotomy / nasal', B['core']),
    (r'profile contouring of bridge|customized rhinoplasty', B['core']),

    # ---------- face ----------
    (r'mini facelift', B['core']),
    (r'smas facelift', B['complex']),
    (r'deep-plane facelift', B['ext']),
    (r'midface lift', B['core']),
    (r'temporal / lateral brow lift', B['mid']),
    (r'endoscopic brow', B['core']),
    (r'^neck lift', B['core']),
    (r'thread lift', 900),
    (r'buccal fat removal', B['small']),
    (r'cheekbone / zygoma|mandibular angle|v-line facial|sliding genioplasty|anterior segmental osteotomy', B['ext']),
    (r'chin augmentation . implant|cheek / malar augmentation', B['mid']),
    (r'facial fat transfer|lipofilling', B['core']),
    (r'facial liposuction|double-chin / submental lipo', B['mid']),
    (r'upper lip lift', B['small']),
    (r'lip augmentation with fat', B['small']),
    (r'dimple creation', B['minor']),
    (r'otoplasty / prominent-ear', B['mid']),
    (r'earlobe repair', B['minor']),
    (r'facial implant insertion', B['mid']),
    (r'forehead reduction / hairline-lowering', B['core']),

    # ---------- breast ----------
    (r'breast lift / mastopexy', inr(225000)),
    (r'breast implant removal', B['mid']),
    (r'breast implant exchange|breast implant revision', B['core']),
    (r'nipple reduction|inverted nipple correction', B['minor']),
    (r'areola reduction', B['minor']),
    (r'accessory breast', B['mid']),
    (r'pectoral / male chest implants|pectoral / chest augmentation', B['core']),
    (r'implant-based breast reconstruction', B['ext']),
    (r'autologous flap breast reconstruction', B['recon']),
    (r'nipple / areola reconstruction', B['small']),
    (r'^nipple correction', B['minor']),

    # ---------- body ----------
    (r'traditional / suction-assisted lipo|power-assisted lipo|water-assisted lipo|laser-assisted lipo', inr(225000)),
    (r'ultrasound-assisted / vaser lipo', inr(225000)),
    (r'high-definition / etching lipo', inr(300000)),
    (r'3d body sculpting', B['core']),
    (r'mini tummy tuck', B['core']),
    (r'extended tummy tuck|fleur-de-lis', B['ext']),
    (r'circumferential tummy tuck|lower body lift / belt', B['major']),
    (r'lipoabdominoplasty', B['complex']),
    (r'arm lift / brachioplasty . standard', B['core']),
    (r'extended arm lift', B['complex']),
    (r'medial / inner thigh lift|lateral / outer thigh lift', B['complex']),
    (r'upper body lift / back lift', B['complex']),
    (r'panniculectomy', B['complex']),
    (r'post-weight-loss body contouring', B['major']),

    # ---------- buttocks / legs ----------
    (r'brazilian butt lift', B['complex']),
    (r'buttock lift', B['complex']),
    (r'buttock implants', B['ext']),
    (r'hip dip correction', B['core']),
    (r'calf augmentation with implants', B['core']),
    (r'calf fat transfer', B['core']),

    # ---------- intimate ----------
    (r'labiaplasty|labia majora reduction|clitoral hood', B['mid']),
    (r'vaginoplasty', B['core']),
    (r'mons pubis lift / monsplasty', B['mid']),
    (r'fat transfer / volume restoration to labia', B['small']),

    # ---------- non-surgical, per session ----------
    (r'botulinum toxin . hyperhidrosis', 450),
    (r'botulinum toxin', 130),
    (r'dermal filler', 240),
    (r'filler dissolution', 120),
    (r'skin boosters|collagen-stimulating injectables|biostimulator', 260),
    (r'prp / platelet-rich plasma facial|mesotherapy', 150),
    (r'fractional co2 laser|er:yag laser', 480),
    (r'acne-scar laser', 300),
    (r'pigmentation / melasma laser|q-switched|picosecond', 180),
    (r'laser hair reduction', 120),
    (r'chemical peel . superficial', 90),
    (r'chemical peel . medium', 190),
    (r'chemical peel . deep', 480),
    (r'microneedling / collagen induction', 200),
    (r'radiofrequency microneedling', 320),
    (r'rf skin tightening', 300),
    (r'hifu / ultrasound skin tightening', 400),
    (r'hydrodermabrasion|hydrafacial|medical facial', 110),
    (r'tattoo removal', 140),
    (r'spider vein', 160),
    (r'non-surgical fat reduction', 300),
    (r'acne treatment / scar programme', 220),
    (r'skin resurfacing / rejuvenation programme', 350),
    (r'stromal vascular fraction', 650),
    (r'elastic-band / minimally invasive lifting', 900),
]

ADDON_RULES = [
    (r'rib cartilage graft . autologous', A['l']),
    (r'graft|canthoplasty|epicanthoplasty|ptosis correction|fat removal|fat repositioning|fat grafting|skin pinch|browpexy', A['s']),
    (r'breast lift combined|wise-pattern|vertical / lollipop|periareolar / donut', A['l']),
    (r'capsulotomy|capsulectomy|implant pocket revision|breast asymmetry', A['m']),
    (r'liposuction$|liposuction\b', A['m']),
    (r'diastasis recti|umbilical repositioning|hernia', A['l']),
    (r'platysmaplasty|submental liposuction with neck|facial fat grafting with facelift', A['m']),
    (r'skin excision / chest skin', A['l']),
    (r'arm lift \+|thigh lift \+', A['m']),
    (r'high-definition liposuction', A['l']),
    (r'repair of previous hair transplant', A['l']),
    (r'hairline design|temple-point|mid-scalp|crown / vertex|scalp scar', A['s']),
    (r'nose contouring using injectable|redensity|device-based treatment for underarm', 180),
    (r'non-surgical fat reduction by controlled cooling', 300),
    (r'clinic body-shaping programme|radiofrequency body skin tightening', 280),
    (r'axillary / armpit access|breast implant brand selection', A['m']),
    (r'additional fat transfer|liposuction for fat harvesting|additional fat grafting', A['m']),
    (r'correction of prior eyelid surgery|nasal valve repair|crooked nose / septal', A['s']),
    (r'ear / earlobe correction with facelift', A['m']),
    (r'mons pubis lift / monsplasty', A['m']),
    (r'fut hair transplant', A['l']),
]

def price_for(name, kind, days):
    n = name.lower()
    table = ADDON_RULES if kind == 'A' else RULES
    for pat, val in table:
        if re.search(pat, n):
            return val
    # fallbacks, by length of stay
    if kind == 'A':
        return A['s'] if days <= 7 else A['m'] if days <= 10 else A['l']
    if days == 0:  return 200
    if days <= 3:  return B['minor']
    if days <= 6:  return B['small']
    if days <= 7:  return B['mid']
    if days <= 10: return B['core']
    if days <= 14: return B['complex']
    if days <= 18: return B['ext']
    return B['major']

# ---- rewrite the file ----------------------------------------------------
src = open(SRC).read()
dec = json.JSONDecoder()

calc, e1  = dec.raw_decode(src, src.index('{'))
i2        = src.index('window.CALC.extra')
extra, e2 = dec.raw_decode(src, src.index('{', i2))
i3        = src.index('window.CALC.yellow')
yellow, _ = dec.raw_decode(src, src.index('[', i3))

changed = unmatched = 0
report  = []

def apply(it):
    global changed, unmatched
    if it['t'] not in ('P', 'A'):
        return
    p = price_for(it['n'], it['t'], it.get('d', 0))
    # did an explicit rule match, or did we fall through?
    tbl = ADDON_RULES if it['t'] == 'A' else RULES
    hit = any(re.search(pat, it['n'].lower()) for pat, _ in tbl)
    if not hit:
        unmatched += 1
        report.append(('FALLBACK', it['t'], it.get('d', 0), it['n'], p))
    it['a'] = p
    it['b'] = p           # flat price
    changed += 1

for ar in calc['areas']:
    for g in ar['groups']:
        for it in g['items']:
            apply(it)
for it in extra['items']:
    apply(it)

calc['sample'] = True     # stays on until the clinic signs the numbers off
calc['cur']    = '$'

H1 = ('/* Price calculator data. Procedures come from the True Artis laundry list (Excel).\n'
      '   Prices are FLAT (a == b) and in USD. The 13 procedures on the clinic international price list\n'
      '   are exact (INR at 92.55/USD, 13 Dec 2026); the rest are market-researched estimates.\n'
      '   Edit prices at /price-editor.html, or change the a and b numbers here. Set sample:false to hide the notice. */')
H2 = '/* EXTRA procedures from the laundry list that were not in the table above (intimate, reconstruction, a few others). The calculator page merges these in; the rest of the site is unaffected. */'
H3 = '/* Calculator list = everything in the laundry list EXCEPT the 14 rows whose text is red in the Excel (implant details, water-assisted liposuction, cleft lip/palate, lymphedema surgery, supermicrosurgical bypass, craniofacial). To hide an item, delete its id here. */'

out = (H1 + '\nwindow.CALC=' + json.dumps(calc) + ';\n'
       + H2 + '\nwindow.CALC.extra=' + json.dumps(extra) + ';\n'
       + H3 + '\nwindow.CALC.yellow=' + json.dumps(yellow) + ';\n')
open(SRC, 'w').write(out)

print(f'priced {changed} items; {unmatched} fell through to the stay-length fallback')
for r in report:
    print('   ', r[0], r[1], f'd={r[2]}', '|', r[3][:62], '->', f'${r[4]}')
