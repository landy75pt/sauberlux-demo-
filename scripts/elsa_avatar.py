"""Generator for the Elsa avatar SVG embedded in src/assets/js/elsa.js. Elsa avatar v2 – front-facing, flowing golden curls, Sauberlux polo.
Animated parts: elsa-eyes (blink), elsa-smile / elsa-mouth (talk). '@@' = per-instance id suffix."""
import math, random
random.seed(11)
ID = '@@'
P = []
def add(s): P.append(s)

def wave(x0, y0, length, amp, wl, drift, phase, steps=26):
    pts = []
    for i in range(steps + 1):
        t = i / steps
        y = y0 + length * t
        a = amp * (0.35 + 0.65 * t)  # curls get bigger towards the ends
        x = x0 + drift * t + a * math.sin(phase + (y - y0) / wl * 2 * math.pi)
        pts.append((x, y))
    d = f'M{pts[0][0]:.1f},{pts[0][1]:.1f}'
    for i in range(1, len(pts) - 1, 2):
        d += f' Q{pts[i][0]:.1f},{pts[i][1]:.1f} {pts[i+1][0]:.1f},{pts[i+1][1]:.1f}'
    return d

COLS = ['#7a451c', '#9b5c25', '#b8742f', '#cf8d3c', '#e2a64e', '#f3c46c', '#ffd98e']
def strands(xs, y0, length, drift, amp=(9, 15), wl=(34, 46), widths=(7, 12), cols=COLS, n_per=1):
    out = []
    for x in xs:
        for _ in range(n_per):
            col = random.choice(cols)
            w = random.uniform(*widths)
            yy = y0(x) if callable(y0) else y0
            d = wave(x + random.uniform(-4, 4), yy + random.uniform(-6, 6), length * random.uniform(.85, 1.1), random.uniform(*amp), random.uniform(*wl), drift * random.uniform(.7, 1.2), random.uniform(0, 6.28))
            out.append(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w:.1f}" stroke-linecap="round"/>')
    return ''.join(out)

add(f'''<defs>
<linearGradient id="bg{ID}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1faff"/><stop offset="1" stop-color="#86c8ee"/></linearGradient>
<radialGradient id="glow{ID}" cx=".5" cy=".36" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="hairB{ID}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9863a"/><stop offset=".5" stop-color="#b06c2c"/><stop offset="1" stop-color="#d79a45"/></linearGradient>
<radialGradient id="skin{ID}" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#fbd3ae"/><stop offset=".7" stop-color="#efb88f"/><stop offset="1" stop-color="#d99a72"/></radialGradient>
<linearGradient id="neck{ID}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8835f"/><stop offset=".55" stop-color="#ebb189"/></linearGradient>
<linearGradient id="polo{ID}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#acd8f4"/><stop offset="1" stop-color="#69afe1"/></linearGradient>
<radialGradient id="iris{ID}" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#a06a35"/><stop offset=".6" stop-color="#633a18"/><stop offset="1" stop-color="#341c0b"/></radialGradient>
<linearGradient id="gold{ID}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset=".5" stop-color="#e4b23e"/><stop offset="1" stop-color="#a7741a"/></linearGradient>
<linearGradient id="lip{ID}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0675a"/><stop offset="1" stop-color="#b24c43"/></linearGradient>
<clipPath id="clip{ID}"><circle cx="256" cy="256" r="256"/></clipPath>
</defs><g clip-path="url(#clip{ID})">''')
add(f'<rect width="512" height="512" fill="url(#bg{ID})"/><circle cx="256" cy="190" r="240" fill="url(#glow{ID})"/>')

# ---- back hair volume
add(f'<path d="M256 90 C168 86 104 140 106 214 C112 280 88 330 96 392 C100 426 120 450 150 460 L362 460 C392 450 412 426 416 392 C424 330 400 280 404 214 C408 140 344 86 256 90Z" fill="url(#hairB{ID})"/>')
# back strands both sides (long, flowing, curly)
add(strands(range(88, 200, 8), lambda x: 112 + ((x - 256) / 168) ** 2 * 110, 320, -10, amp=(12, 18), wl=(48, 60), widths=(12, 17)))
add(strands(range(314, 426, 8), lambda x: 112 + ((x - 256) / 168) ** 2 * 110, 320, 10, amp=(12, 18), wl=(48, 60), widths=(12, 17)))

# ---- neck, shoulders, polo
add(f'<path d="M64 530 C72 440 146 404 204 394 L308 394 C366 404 440 440 448 530Z" fill="url(#polo{ID})"/>')
add(f'<path d="M224 340 L288 340 L294 400 C278 416 234 416 218 400Z" fill="url(#neck{ID})"/>')
add('<path d="M208 394 L256 436 L240 452 L192 408Z" fill="#d8edfa"/><path d="M304 394 L256 436 L272 452 L320 408Z" fill="#d8edfa"/>')
add('<path d="M256 436 L256 520" stroke="#84c0e9" stroke-width="3"/><circle cx="256" cy="462" r="4" fill="#eef7fd"/><circle cx="256" cy="490" r="4" fill="#eef7fd"/>')
add('<g transform="translate(318 452) scale(.25)"><polygon fill="#0971b4" points="89.53 75.56 70.46 94.34 44.76 69.02 19.05 94.34 0 75.56 25.7 50.23 44.76 31.45 63.82 50.23 89.53 75.56"/><polygon fill="#fff" points="159.53 44.11 140.46 62.9 114.76 37.57 89.05 62.9 70 44.11 95.71 18.78 114.76 0 133.82 18.78 159.53 44.11"/></g>')
# hair falling over the shoulders (in front of polo)
add(strands(range(128, 192, 9), 290, 180, -16, amp=(12, 17), wl=(46, 56), widths=(12, 16), cols=COLS[2:]))
add(strands(range(320, 384, 9), 290, 180, 16, amp=(12, 17), wl=(46, 56), widths=(12, 16), cols=COLS[2:]))

# ---- ears + hoops
add('<ellipse cx="174" cy="246" rx="12" ry="19" fill="#e4a57c"/><ellipse cx="338" cy="246" rx="12" ry="19" fill="#e4a57c"/>')
add(f'<circle cx="172" cy="286" r="16" fill="none" stroke="url(#gold{ID})" stroke-width="4.5"/><circle cx="340" cy="286" r="16" fill="none" stroke="url(#gold{ID})" stroke-width="4.5"/>')

# ---- face (rounder, soft chin)
add(f'<path d="M256 128 C316 128 342 172 340 232 C338 292 304 340 256 344 C208 340 174 292 172 232 C170 172 196 128 256 128Z" fill="url(#skin{ID})"/>')
add('<path d="M204 312 C224 340 288 340 308 312 C296 336 276 346 256 346 C236 346 216 336 204 312Z" fill="#d9946b" opacity=".35"/>')
add('<ellipse cx="208" cy="274" rx="22" ry="12" fill="#f2857a" opacity=".3"/><ellipse cx="304" cy="274" rx="22" ry="12" fill="#f2857a" opacity=".3"/>')
add(''.join(f'<circle cx="{x}" cy="{y}" r="1.8" fill="#b9693f" opacity=".5"/>' for x, y in [(212, 262), (222, 268), (203, 268), (231, 260), (300, 262), (290, 268), (309, 268), (281, 260), (246, 256), (266, 256)]))
# brows
add('<path d="M194 200 Q214 184 240 196" stroke="#6a381a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M272 196 Q298 184 318 200" stroke="#6a381a" stroke-width="7" fill="none" stroke-linecap="round"/>')
# eyes – big, warm, with liner
def eye(x, flip):
    s = -1 if flip else 1
    return (f'<path d="M{x-25} 230 Q{x} 207 {x+25} 230 Q{x} 248 {x-25} 230Z" fill="#fff"/>'
            f'<circle cx="{x}" cy="229" r="13.5" fill="url(#iris{ID})"/><circle cx="{x}" cy="229" r="6" fill="#170b04"/>'
            f'<circle cx="{x+5}" cy="223" r="4.2" fill="#fff"/><circle cx="{x-5}" cy="234" r="1.8" fill="#fff" opacity=".85"/>'
            f'<path d="M{x-27} 231 Q{x} 204 {x+27} 229" stroke="#231106" stroke-width="4.2" fill="none" stroke-linecap="round"/>'
            f'<path d="M{x+s*25} {229 if not flip else 229} l{s*9} -7" stroke="#231106" stroke-width="3.6" stroke-linecap="round"/>'
            f'<path d="M{x-18} 244 Q{x} 250 {x+18} 244" stroke="#d18f6c" stroke-width="2" fill="none" opacity=".6"/>')
add(f'<g class="elsa-eyes">{eye(216, True)}{eye(296, False)}</g>')
# nose
add('<path d="M256 244 C259 262 264 272 258 279 C254 283 248 282 245 279" stroke="#c2795a" stroke-width="3.2" fill="none" stroke-linecap="round"/><ellipse cx="256" cy="274" rx="10" ry="5" fill="#f7c9a6" opacity=".5"/>')
# smile with teeth
add(f'<g class="elsa-smile"><path d="M214 296 Q256 344 298 296 Q256 310 214 296Z" fill="#7d2f2a"/><path d="M219 298 Q256 311 293 298 L290 307 Q256 318 222 307Z" fill="#fff"/><path d="M228 316 Q256 330 284 316 Q256 326 228 316Z" fill="#e07d72"/><path d="M212 295 Q256 348 300 295" stroke="url(#lip{ID})" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M216 296 Q236 290 256 294 Q276 290 296 296" stroke="#c45a4e" stroke-width="3" fill="none" stroke-linecap="round"/></g>')
add('<g class="elsa-mouth"><ellipse cx="256" cy="308" rx="24" ry="17" fill="#7d2f2a"/><path d="M234 299 Q256 292 278 299 L276 305 Q256 300 236 305Z" fill="#fff"/><ellipse cx="256" cy="317" rx="13" ry="6" fill="#e07d72"/><ellipse cx="256" cy="308" rx="25" ry="18" fill="none" stroke="url(#lip{ID})" stroke-width="4"/></g>')

# ---- front hair: smooth side-swept fringe
add('<linearGradient id="fr@@" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c76c"/><stop offset=".55" stop-color="#d4913f"/><stop offset="1" stop-color="#a5622a"/></linearGradient>')
add('<path d="M174 236 C160 150 204 98 254 96 C318 94 358 146 346 236 C338 196 318 166 286 154 C268 178 236 166 212 180 C194 192 182 212 174 236Z" fill="url(#fr@@)"/>')
for k,(c,w,o) in enumerate([('#ffe3a3',5,.85),('#ffd98e',4,.6),('#a8662c',3,.45),('#ffe3a3',3,.5),('#8a4f1f',3,.35)]):
    dx=k*9
    add(f'<path d="M{238-dx} 104 C{290-dx} 106 {330-dx*0.5} 140 {340-dx*0.3} {200+dx*2}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" opacity="{o}"/>')
    add(f'<path d="M{236-dx*0.6} 104 C{200-dx} 118 {184-dx*0.4} 160 {180-dx*0.2} {204+dx*2}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" opacity="{o}"/>')
# a few loose curls falling at the temples
add(strands([178], 200, 110, -6, amp=(7, 10), wl=(30, 36), widths=(8, 10), cols=COLS[3:]))
add(strands([334], 200, 110, 6, amp=(7, 10), wl=(30, 36), widths=(8, 10), cols=COLS[3:]))
add('</g>')
svg = '<svg viewBox="0 0 512 512" class="elsa-av" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' + ''.join(P) + '</svg>'
open('/tmp/claude-0/-home-user/adf51084-08a8-5747-bf15-38e95b597b31/scratchpad/elsa-new.svg', 'w').write(svg)
print(len(svg))
