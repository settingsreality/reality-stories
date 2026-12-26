# Count the Holes: wind + low drone, fire crackle that dies with the fire, a metal tink for every "one/two" on the colander, chimney scratching, a heartbeat at the end.
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'pipeline'))
from sound import *
S = Story(os.path.dirname(os.path.abspath(__file__)))
t, T, E, W, N, DUR = S.t, S.T, S.E, S.W, S.N, S.DUR
last = len(S.LN) - 1
def norm(w): return ''.join(ch for ch in w.lower() if ch.isalnum() or ch == "'")
def wi(i, word, n=0):
    c = 0
    for w in S.LN[i].get('words', []):
        if norm(w['w']) == word:
            if c == n: return w['start']
            c += 1
    return W(i, .5)
def tink(f=2400, seed=1):  # a fingertip on thin metal
    m = int(.5 * SR); tt = np.arange(m) / SR
    return (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 2.76 * tt)) * np.exp(-tt * 14) * .5 + hp(white(m, seed), 3000) * np.exp(-tt * 120) * .3
def crackle(n, seed):  # fire: sparse pops over a soft hiss
    r = np.random.default_rng(seed); x = lp(white(n, seed), 1500) * .15
    for p in r.integers(0, n - 2000, n // 2500):
        m = int(r.integers(80, 400)); x[p:p + m] += hp(white(m, int(p)), 1200) * np.exp(-np.arange(m) / m * 6) * r.uniform(.3, 1.2)
    return x
wind = bp(white(N, 3), 200, 900) * (.6 + .4 * np.sin(2 * np.pi * .09 * t) * np.sin(2 * np.pi * .23 * t))
S.add(wind * S.env([(0, 1.0), (T(1), .9), (T(2), .2), (T(6), .5), (T(7), .3), (T(9), .8), (T(13), .6), (DUR, .4)]), .45)
drone = (np.sin(2 * np.pi * 41 * t) * .6 + np.sin(2 * np.pi * 55 * t) * .3 + lp(white(N, 4), 100) * 2.0)
S.add(drone * S.env([(0, 1.3), (T(1), .5), (T(4), .9), (T(7), 1.0), (T(10), 1.4), (T(12), .5), (T(13), 1.6), (DUR, .6)]), .2)
pad = sum(np.sin(2 * np.pi * mtof(m) * t + m * .7) for m in (45, 52, 57, 60)) * (.7 + .3 * np.sin(2 * np.pi * .08 * t))
S.add(lp(pad, 900) * S.env([(0, .6), (T(1), 1.0), (T(6), 1.1), (T(12), .3), (T(13), 1.0), (DUR, .5)]), .02)
fire = crackle(N, 5) * S.env([(0, 0), (T(2) - .1, 0), (T(2), 1.0), (T(7) - .2, 1.0), (T(7), .0), (T(7) + .1, .7), (wi(7, 'embers'), .25), (T(10), .12), (E(10), .03), (DUR, .02)])
S.add(fire, .5)
pulse = S.buf(); bpm = 64; at = T(1)
while at < E(last):
    if not (T(12) - .1 < at < T(13)):
        place(pulse, thump(.3, 60, 40), at, .22)
    bpm = min(96, bpm + .4); at += 60 / bpm
S.add(pulse, 1.0)
fx = S.buf()
place(fx, sting() * .5, .05, .25)
for i in (0, 6, 11):
    for k, w in enumerate(S.LN[i].get('words', [])):
        if norm(w['w']) in ('one', 'two'): place(fx, tink(2400 if norm(w['w']) == 'one' else 2900, k), w['start'], .3)
if True:
    a = T(6) + .2
    while a < E(6): place(fx, tink(2400 + 500 * (int(a * 2.2) % 2), int(a * 10)), a, .15); a += 1 / 2.2
place(fx, thump(1.2, 70, 30), wi(2, 'three'), .3)
place(fx, thump(2.0, 50, 22), wi(4, 'kallikantzaroi'), .35)
for k in range(8): place(fx, scratch(30 + k, .5), wi(4, 'sawing') + k * .3, .12)   # saw strokes
place(fx, sting() * .4, wi(5, 'two') - .05, .2)
for k in range(5): place(fx, scratch(40 + k, .9), wi(8, 'scratching') - .2 + k * .55, .35)
place(fx, thump(1.6, 60, 25), wi(9, 'stops'), .4)
place(fx, sting() * .6, wi(9, 'what') - .05, .3)
place(fx, thump(2.0, 60, 24), wi(10, "couldn't"), .45)
place(fx, sting() * .7, wi(12, 'born') - .05, .3)
place(fx, sting() * .9, wi(13, 'me') - .1, .45); place(fx, thump(2.6, 70, 22), wi(13, 'me'), .55)
hb = S.buf(); at = T(10); bpm = 90
while at < E(last):
    if not (T(12) - .1 < at < T(13)):
        place(hb, thump(.25, 55, 40), at, .4); place(hb, thump(.2, 50, 40), at + .26, .26)
    bpm = min(118, bpm + 1.5); at += 60 / bpm
S.add(hb, 1.0)
S.add(reverb(fx, 2.0, .2, 7), 1.0)
S.finish(bed_gain=.2, duck=.4)
