# Five Stars: a quiet music-box-ish pulse under everything, app pings, pen strokes on the rules, the closet door creaking at the end.
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'pipeline'))
from sound import *
S = Story(os.path.dirname(os.path.abspath(__file__)))
t, T, E, W, N, DUR = S.t, S.T, S.E, S.W, S.N, S.DUR
last = len(S.LN) - 1
def wi(i, word):
    for w in S.LN[i].get('words', []):
        if ''.join(c for c in w['w'].lower() if c.isalnum() or c == "'") == word: return w['start']
    return W(i, .5)
SCN = {}
for l in S.LN: SCN.setdefault(l['scene'], [l['start'], l['end']]); SCN[l['scene']][1] = l['end']

# ---------- music: 76 bpm, D minor, a soft bass pulse and a high "hotel lobby" bell figure ----------
beat = 60 / 76
mus = np.zeros(N)
prog = [(38, 50, 53, 57), (34, 46, 50, 53), (41, 48, 53, 57), (33, 45, 49, 52)]  # Dm Bb F A
for b in range(int(DUR / beat) + 1):
    at = b * beat; ch = prog[(b // 8) % 4]
    place(mus, lp(ep(ch[0], beat * 1.6) * 1.1, 300), at, .9)
    if b % 2 == 1: place(mus, tone(mtof(ch[1 + (b // 2) % 3] + 24), .5, .002, 7) * .18, at, .5)
    if b % 8 == 0:
        n = int(beat * 8.2 * SR); tt = np.arange(n) / SR
        pad = sum(np.sin(2 * np.pi * mtof(m) * tt + m) for m in ch[1:]) * np.minimum(1, tt / 1.5) * np.exp(-tt * .25)
        place(mus, lp(pad, 1400) * .2, at)
host = wi(13, 'host')
S.add(mus * S.env([(0, .6), (T(1), .8), (T(5), .7), (T(9), .9), (T(12), 1.0), (host - .3, 1.1), (host - .02, 1.1), (host + .02, 0), (host + 1.2, 0),
                   (T(last), .7), (E(last) + 1, .9), (DUR, .6)]), .36)
room = lp(white(N, 3), 160) * 2 * (.8 + .2 * np.sin(2 * np.pi * .05 * t))
S.add(room, .04)

fx = S.buf()
place(fx, sting() * .6, .05, .3); place(fx, thump(2.5, 70, 28), .05, .3)
for sc, (a, b) in SCN.items():
    if a > 1: place(fx, bp(white(int(.45 * SR), int(a * 10)), 200, 2500) * np.hanning(int(.45 * SR)), a - .3, .10)
def ping(at, g=.25):
    place(fx, tone(1318, .5, .002, 9) * .6 + tone(1760, .5, .002, 9) * .4, at, g); place(fx, tone(1760, .5, .002, 9), at + .12, g * .8)
ping(.3, .18); ping(wi(1, 'map'), .18); ping(wi(11, 'pinged'), .3)
for i in (6, 7, 8): place(fx, scratch(i, 1.0), T(i) + .05, .12)
for w in ('kitchen', 'hallway', 'bed'): place(fx, bp(white(int(.08 * SR), len(w)), 800, 5000) * np.hanning(int(.08 * SR)), wi(9, w) - .1, .2)  # camera shutter-ish
place(fx, sting(2.5, (220, 233, 330)) * .5, wi(9, 'me'), .2)
place(fx, sting() * .7, host - .02, .4); place(fx, thump(3.0, 80, 26), host, .55)
heartbeat(fx, T(12), E(12) + .3, .62, .35)
op = wi(14, 'opening')
for k in range(6): place(fx, creak(1.3, 80 + k * 6, k), op - .3 + k * .8, .14)
place(fx, ep(33, 4.0) * .8, T(last), .3)
S.add(reverb(fx, 1.8, .2, 7), 1.0)

S.finish(bed_gain=.2, duck=.4)
