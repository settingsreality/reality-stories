# Two Speeds of Sound: soft pulse + pad (explainer), Mars wind, Ingenuity's 84 Hz hum, a laser clack, high/low test tones, an original little melody at the end.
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
def hum(d, f=84):
    m = int(d * SR); tt = np.arange(m) / SR
    x = sum(np.sin(2 * np.pi * f * k * tt) / k for k in (1, 2, 3)) * (.8 + .2 * np.sin(2 * np.pi * 6 * tt))
    return x * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .4)
def clack(seed=1):
    m = int(.25 * SR); tt = np.arange(m) / SR
    return hp(white(m, seed), 2000) * np.exp(-tt * 40) * 2
def blip(f, d=.5):
    m = int(d * SR); tt = np.arange(m) / SR
    return np.sin(2 * np.pi * f * tt) * np.minimum(1, tt / .01) * np.exp(-tt * 5)
wind = lp(white(N, 3), 500) * (.6 + .4 * np.sin(2 * np.pi * .07 * t))
S.add(wind * S.env([(0, 1.0), (T(2), .1), (T(3), .8), (T(5), .1), (T(8), .05), (T(11), .8), (T(13), .6), (DUR, .4)]), .5)
pad = sum(np.sin(2 * np.pi * mtof(m) * t + m * .7) for m in (50, 57, 62, 66)) * (.7 + .3 * np.sin(2 * np.pi * .08 * t))
S.add(lp(pad, 1200) * S.env([(0, .8), (T(1), 1.0), (T(8), .4), (T(9), 1.0), (DUR, .6)]), .03)
pulse = S.buf(); at = T(1); bpm = 84
while at < E(last):
    if not (T(8) - .1 < at < T(9)):
        place(pulse, thump(.25, 70, 45), at, .22)
    at += 60 / bpm
S.add(pulse, 1.0)
fx = S.buf()
place(fx, blip(1200, .6), .1, .12); place(fx, blip(150, .9), .18, .18)
place(fx, blip(900), wi(2, 'high') - .05, .1); place(fx, blip(180, .8), wi(2, 'high') - .05, .14)
place(fx, hum(E(3) - T(3) - .5), T(3) + .5, .1)
place(fx, clack(2), wi(4, 'clack') - .05, .4)
place(fx, blip(240, 1.0), wi(5, '240') - .05, .14)
place(fx, sting() * .3, wi(8, 'broken') - .05, .14)
mel = S.buf(); at = T(13) + .2
for m in (67, 71, 74, 72, 71, 67, 69, 71, 74, 79):
    place(mel, ep(m, .8), at, .12); at += .42
S.add(mel, 1.0)
S.add(reverb(fx, 1.6, .2, 7), 1.0)
S.finish(bed_gain=.38, duck=.4)
