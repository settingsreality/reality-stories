# Spare Key: night hum + low drone, slow pulse, jingling keys, polite knocks, lock clicks, chain rattle, phone pings, humming on the stairs.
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
def jingle(d=.8, seed=1):  # keys on a ring: bright metallic ticks
    m = int(d * SR); x = np.zeros(m); r = np.random.default_rng(seed)
    for _ in range(14):
        a = int(r.uniform(0, d * .8) * SR); f = r.uniform(2500, 6000); n = int(.12 * SR)
        tt = np.arange(n) / SR; s = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 40) * r.uniform(.2, .6)
        x[a:a + n] += s[:m - a]
    return x
def knock(seed=1):  # knuckle on a wooden door
    m = int(.25 * SR); tt = np.arange(m) / SR
    return (lp(white(m, seed), 400, 4) * 6 + np.sin(2 * np.pi * 110 * tt) * 1.2) * np.exp(-tt * 28)
def click(seed=1, f=1800):
    m = int(.1 * SR); return bp(white(m, seed), f, f * 3) * np.exp(-np.arange(m) / SR * 50) * 2
def chain(d=.7, seed=2):
    return jingle(d, seed) * .7 + bp(white(int(d * SR), seed), 900, 3000) * np.exp(-np.arange(int(d * SR)) / SR * 6) * .25
def ping():
    return tone(mtof(88), .5, .005, 6) * .4
def hum(d, seed=1):  # someone humming a slow lullaby, muffled through the house
    notes = [62, 65, 67, 65, 62, 60, 62, 0, 62, 65, 69, 67, 65, 62]
    m = int(d * SR); x = np.zeros(m); step = d / len(notes)
    for k, n in enumerate(notes):
        if not n: continue
        a = int(k * step * SR); L = int(step * 1.05 * SR); tt = np.arange(L) / SR; f = mtof(n - 12)
        s = (np.sin(2 * np.pi * f * tt) + .35 * np.sin(4 * np.pi * f * tt) + .15 * np.sin(6 * np.pi * f * tt)) * np.minimum(1, tt / .06) * np.minimum(1, (step * 1.05 - tt) / .1)
        x[a:a + L] += s[:m - a]
    return lp(x, 900) * .5
room = lp(white(N, 3), 300) * 1.5 + np.sin(2 * np.pi * 60 * t) * .05
S.add(room * S.env([(0, 1.0), (T(1), .6), (T(9), 1.0), (DUR, 1.0)]), .25)
drone = (np.sin(2 * np.pi * 43 * t) * .6 + np.sin(2 * np.pi * 58 * t) * .3 + lp(white(N, 4), 100) * 2.0)
S.add(drone * S.env([(0, 1.4), (T(1), .4), (T(4), .8), (T(9), 1.0), (T(11), 1.4), (T(13), 1.8), (DUR, .7)]), .2)
pad = sum(np.sin(2 * np.pi * mtof(m) * t + m * .7) for m in (45, 48, 52, 55)) * (.7 + .3 * np.sin(2 * np.pi * .08 * t))
S.add(lp(pad, 900) * S.env([(0, .6), (T(1), 1.0), (T(9), 1.2), (T(13), .3), (T(14), 1.0), (DUR, .5)]), .02)
pulse = S.buf(); bpm = 68; at = T(1)
while at < E(last):
    if not (T(13) - .1 < at < T(14)):
        place(pulse, thump(.3, 60, 40), at, .25)
    bpm = min(100, bpm + .5); at += 60 / bpm
S.add(pulse, 1.0)
fx = S.buf()
place(fx, sting() * .5, .05, .25)
for k in range(5): place(fx, jingle(.9, 10 + k), .1 + k * .35, .35)
place(fx, thump(1.6, 70, 26), wi(0, 'key'), .35)
place(fx, jingle(.7, 3), wi(1, 'brass') - .1, .5); place(fx, sting() * .3, wi(1, 'spare') - .05, .15)
for k in range(5): place(fx, ping(), T(2) + .2 + k * .6, .3)
place(fx, click(4), wi(3, 'turned') - .05, .7); place(fx, thump(1.2, 60, 30), wi(3, 'turned'), .35)
place(fx, sting() * .35, wi(7, 'home') - .1, .2)
kn = wi(9, 'knocking')
for k in range(3): place(fx, knock(20 + k), kn + .25 + k * .22, .9)
for k in range(3): place(fx, knock(30 + k), wi(9, 'polite') + .5 + k * .22, .7)
for k in range(2): place(fx, knock(40 + k), wi(9, 'one') + .2 + k * .22, .6)
place(fx, jingle(.6, 7), wi(10, 'turn') - .4, .5); place(fx, click(8, 1400), wi(10, 'turn') + .05, .9); place(fx, click(9, 1200), wi(10, 'turn') + .3, .8)
place(fx, thump(1.0, 80, 40), T(11) + .1, .5); place(fx, chain(.8, 5), T(11) + .12, .8)
place(fx, chain(.6, 6), wi(11, 'barely') - .05, .7); place(fx, thump(.8, 80, 40), wi(11, 'barely') - .05, .4)
place(fx, sting() * .8, wi(12, 'replacement') - .05, .4); place(fx, thump(2.4, 70, 24), wi(12, 'replacement'), .5)
place(fx, creak(1.2, 180, 4), wi(13, 'opened') - .2, .4)
place(fx, hum(9.0, 1), wi(13, 'humming') - .3, .55)
for k in range(5): place(fx, step(50 + k, wood=True), wi(13, 'stairs') + k * .8, .4)
for k in range(3): place(fx, jingle(.8, 60 + k), T(last) + .2 + k * 1.3, .3)
place(fx, chain(.6, 9), T(last) + 2.0, .5)
hb = S.buf(); at = T(11); bpm = 88
while at < E(last):
    if not (T(13) - .1 < at < T(14) - .3):
        place(hb, thump(.25, 55, 40), at, .4); place(hb, thump(.2, 50, 40), at + .26, .26)
    bpm = min(118, bpm + 1.5); at += 60 / bpm
S.add(hb, 1.0)
S.add(reverb(fx, 1.6, .2, 7), 1.0)
S.finish(bed_gain=.2, duck=.4)
