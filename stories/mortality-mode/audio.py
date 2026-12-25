# Mortality Mode: a cold pulse under everything, wind, the collar beeps (slow = moving, double = mortality), radio squelch, hits on the turns.
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'pipeline'))
from sound import *
S = Story(os.path.dirname(os.path.abspath(__file__)))
t, T, E, W, N, DUR = S.t, S.T, S.E, S.W, S.N, S.DUR
last = len(S.LN) - 1
def wi(i, word, n=0):
    c = 0
    for w in S.LN[i].get('words', []):
        if ''.join(ch for ch in w['w'].lower() if ch.isalnum() or ch == "'") == word:
            if c == n: return w['start']
            c += 1
    return W(i, .5)
SCN = {}
for l in S.LN: SCN.setdefault(l['scene'], [l['start'], l['end']]); SCN[l['scene']][1] = l['end']

# ---------- music: 66 bpm, E minor, low pulse + sparse high notes ----------
beat = 60 / 66
mus = np.zeros(N)
prog = [(40, 52, 55, 59), (36, 48, 52, 55), (43, 50, 55, 59), (35, 47, 51, 54)]  # Em C G B
for b in range(int(DUR / beat) + 1):
    at = b * beat; ch = prog[(b // 8) % 4]
    place(mus, lp(ep(ch[0] - 12, beat * 1.6) * 1.2, 280), at, .9)
    if b % 4 == 2: place(mus, tone(mtof(ch[2] + 12), .6, .002, 6) * .2, at, .5)
    if b % 8 == 0:
        n = int(beat * 8.2 * SR); tt = np.arange(n) / SR
        pad = sum(np.sin(2 * np.pi * mtof(m) * tt + m) for m in ch[1:]) * np.minimum(1, tt / 1.5) * np.exp(-tt * .25)
        place(mus, lp(pad, 1300) * .2, at)
techs = wi(12, 'techs')
S.add(mus * S.env([(0, .6), (T(1), .8), (T(5), .7), (T(9), .9), (T(11), .7), (techs - .3, 1.1), (techs - .02, 1.1), (techs + .02, 0), (techs + 1.0, 0),
                   (T(13), .8), (T(last), .7), (E(last) + 1, .9), (DUR, .6)]), .5)
wind = bp(white(N, 6), 250, 1600) * (.6 + .4 * np.sin(2 * np.pi * .11 * t) * np.sin(2 * np.pi * .05 * t + 1))
S.add(wind * S.env([(0, .5), (SCN['s2'][0], 1.0), (SCN['s6'][0], .3), (SCN['s7'][0], .6), (SCN['s8'][0], .45), (DUR, .5)]), .05)

fx = S.buf()
place(fx, sting() * .55, .05, .3); place(fx, thump(2.5, 70, 28), .05, .3)
for sc, (a, b) in SCN.items():
    if a > 1: place(fx, bp(white(int(.45 * SR), int(a * 10)), 200, 2500) * np.hanning(int(.45 * SR)), a - .3, .09)
# collar beeps: (start, end, beeps per second); same rates as the picture (FAST 1.4, SLOW .7)
F, Sl = 1.4, .7
sl, db, ch8 = wi(4, 'slowed'), wi(10, 'doubletime'), wi(13, 'channel')
runs = [(0, SCN['s1'][1] + .5, F), (SCN['s2'][0] + 2, SCN['s2'][1], Sl), (SCN['s4'][0], SCN['s4'][1] + .5, F), (SCN['s5'][0], sl, F), (sl, SCN['s5'][1] + .6, Sl),
        (SCN['s7'][0], SCN['s7'][1], Sl), (SCN['s8'][0], db, Sl), (db, SCN['s8'][1] + .4, F), (SCN['s11'][0], ch8, F), (ch8, DUR - 1, Sl)]
beep = tone(1150, .06, .002, 40) * .8 + tone(2300, .06, .002, 60) * .2
for a, b, r in runs:
    x = a + .05
    while x < b:
        place(fx, beep, x, .16 if r == F else .13); x += 1 / r
for i in (6, 7, 8): place(fx, scratch(i, 1.0), T(i) + .05, .12)
place(fx, sting(2.5, (220, 233, 330)) * .5, sl, .18)
place(fx, sting(2.5, (220, 233, 330)) * .5, wi(10, 'stopped'), .22)
# radio squelch around Dana
for at in (wi(11, 'said') - .1, E(12) + .05):
    m = int(.35 * SR); c = bp(white(m, int(at * 7)), 1200, 6000) * (np.random.default_rng(int(at)).random(m) < .25) * np.hanning(m)
    place(fx, c, at, .3)
place(fx, sting() * .75, techs - .02, .4); place(fx, thump(3.0, 80, 26), techs, .55)
place(fx, thump(2.0, 90, 30), wi(13, 'somewhere'), .35)
heartbeat(fx, T(last), E(last) + 1.5, .62, .35)
place(fx, ep(28, 4.0) * .8, T(last), .3)
S.add(reverb(fx, 1.6, .2, 7), 1.0)

S.finish(bed_gain=.2, duck=.4)
