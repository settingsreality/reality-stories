# Your Pain Is Late: soft pulse, a thud on the stub, a whoosh per signal, a throb under the ache.
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'pipeline'))
from sound import *
S = Story(os.path.dirname(os.path.abspath(__file__)))
t, T, E, W, N, DUR = S.t, S.T, S.E, S.W, S.N, S.DUR
last = len(S.LN) - 1
def wi(i, word, n=0):
    c = 0
    for w in S.LN[i].get('words', []):
        if ''.join(ch for ch in w['w'].lower() if ch.isalnum() or ch in "'.").strip('.').replace('-', '') == word:
            if c == n: return w['start']
            c += 1
    return W(i, .5)
def pop(f=880, d=.18):
    m = int(d * SR); tt = np.arange(m) / SR
    return np.sin(2 * np.pi * f * tt * (1 + .5 * np.exp(-tt * 30))) * np.exp(-tt * 18)
def tick(seed):
    m = int(.05 * SR); return hp(white(m, seed), 2500) * np.exp(-np.arange(m) / SR * 120)
bpm = 88; beat = 60 / bpm; mus = np.zeros(N)
prog = [(40, 52, 55, 59), (36, 52, 55, 60), (43, 55, 59, 62), (38, 54, 57, 62)]
for b in range(int(DUR / beat) + 1):
    at = b * beat; ch = prog[(b // 8) % 4]
    if b % 2 == 0: place(mus, lp(ep(ch[0], beat * 1.8) * 1.1, 260), at, .8)
    place(mus, tone(mtof(ch[1 + b % 3] + 12), .3, .004, 7) * .1, at, .5)
    if b % 8 == 0:
        m = int(beat * 8.2 * SR); tt = np.arange(m) / SR
        pad = sum(np.sin(2 * np.pi * mtof(q) * tt) for q in ch[1:]) * np.minimum(1, tt / 1.2) * np.exp(-tt * .2)
        place(mus, lp(pad, 1000) * .2, at)
env = S.env([(0, .5), (T(3) - .1, .6), (T(3) + .2, .15), (T(4), .65), (T(last), .5), (DUR, .6)])
S.add(mus * env, .5)
fx = S.buf()
def swoosh(d=.5, seed=1):
    m = int(d * SR); return bp(white(m, seed), 600, 5000) * np.hanning(m)
place(fx, thump(1.2, 80, 30), wi(0, 'toe') - .05, .9); place(fx, pop(1400, .12), wi(0, 'toe') - .03, .4)
place(fx, pop(880), wi(0, 'twice'), .3); place(fx, sting(2.0) * .4, wi(0, 'late'), .3)
for sc in sorted(set(l['scene'] for l in S.LN)):
    a = min(l['start'] for l in S.LN if l['scene'] == sc)
    if a > 1: place(fx, bp(white(int(.4 * SR), int(a * 10)), 300, 3000) * np.hanning(int(.4 * SR)), a - .28, .07)
place(fx, thump(.5, 90, 50), wi(1, 'bump'), .5); place(fx, swoosh(.3, 3), wi(1, 'touch'), .3); place(fx, swoosh(.4, 4), wi(1, 'race'), .25)
place(fx, swoosh(.7, 5), wi(2, 'sharp'), .3); place(fx, pop(1200), wi(2, 'sprinter'), .25)
for k in range(9): place(fx, thump(.35, 60, 40), wi(4, 'throbbing') + k * .75, .35)   # throb under the ache
place(fx, pop(500), wi(5, 'one'), .35); place(fx, pop(880), wi(6, 'meter'), .3); place(fx, thump(.8, 70, 35), wi(6, 'after'), .4)
place(fx, swoosh(.25, 7), wi(7, 'jerked'), .4); place(fx, pop(990), wi(8, 'last'), .3)
place(fx, pop(660), wi(9, 'longer'), .3); place(fx, thump(.4, 120, 60), wi(10, 'close'), .5); place(fx, pop(1100), wi(11, 'does'), .3)
place(fx, sting(3.0) * .4, wi(12, 'in'), .2)
place(fx, sting(3.0) * .4, T(last) - .05, .2); place(fx, thump(2.2, 70, 30), T(last), .3)
S.add(reverb(fx, 1.2, .2, 7), 1.0)
S.finish(bed_gain=.32, duck=.4)
