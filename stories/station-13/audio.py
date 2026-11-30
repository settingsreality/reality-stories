# Station 13: fluorescent hum + low drone, slow pulse, tube whoosh + carrier thunk, alarm beeps for the board, phone line, the suction at the end.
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
def whoosh(d=1.0, seed=1, up=True):  # air rushing through the tube, rising then cut
    m = int(d * SR); tt = np.arange(m) / SR; k = tt / d
    x = bp(white(m, seed), 300, 3000) * (k ** 1.5 if up else (1 - k) ** 1.5)
    return x * np.minimum(1, (d - tt) / .03) * 1.2
def thunk(seed=1):  # plastic carrier landing in the bin
    m = int(.4 * SR); tt = np.arange(m) / SR
    return (lp(white(m, seed), 600, 4) * 4 + np.sin(2 * np.pi * 140 * tt) * 1.5 + bp(white(m, seed + 1), 1500, 4000) * .5 * np.exp(-tt * 60)) * np.exp(-tt * 18)
def beep(f=1760, d=.12):
    return tone(f, d, .003, 30) * .5
def click(seed=1):
    m = int(.08 * SR); return hp(white(m, seed), 1500) * np.exp(-np.arange(m) / SR * 60)
hum = (np.sin(2 * np.pi * 120 * t) * .3 + np.sin(2 * np.pi * 240 * t) * .12) * (1 + .1 * np.sin(2 * np.pi * .3 * t))
S.add(hum * S.env([(0, 1.0), (T(1), .5), (T(3), 1.0), (DUR, 1.0)]), .08)
air = bp(white(N, 3), 150, 700)
S.add(air * S.env([(0, .6), (T(1), .9), (T(2), .4), (T(14), .4), (W(14, .2), 2.2), (DUR, 2.0)]), .25)
drone = (np.sin(2 * np.pi * 41 * t) * .6 + np.sin(2 * np.pi * 55 * t) * .3 + lp(white(N, 4), 100) * 2.0)
S.add(drone * S.env([(0, 1.4), (T(1), .5), (T(7), 1.0), (T(8), 1.2), (T(12), 1.6), (T(13), 1.8), (DUR, .8)]), .2)
pad = sum(np.sin(2 * np.pi * mtof(m) * t + m * .7) for m in (44, 51, 56, 59)) * (.7 + .3 * np.sin(2 * np.pi * .08 * t))
S.add(lp(pad, 900) * S.env([(0, .6), (T(1), 1.0), (T(8), 1.2), (T(13), .4), (T(14), 1.0), (DUR, .5)]), .02)
pulse = S.buf(); bpm = 66; at = T(1)
while at < E(last):
    if not (T(13) - .1 < at < T(14)):
        place(pulse, thump(.3, 60, 40), at, .25)
    bpm = min(100, bpm + .4); at += 60 / bpm
S.add(pulse, 1.0)
fx = S.buf()
place(fx, whoosh(.8, 1), 0, .5); place(fx, thunk(2), .78, .9); place(fx, sting() * .5, .8, .25)
for k in range(3): place(fx, beep(), wi(0, 'station') - .1 + k * .2, .4)
place(fx, thump(1.6, 70, 26), wi(0, 'have'), .3)
for k in range(3): place(fx, whoosh(.6, 3 + k), T(1) + .5 + k * 1.4, .25)
place(fx, whoosh(.9, 8), wi(2, 'shoot') - .4, .6)
place(fx, sting() * .4, wi(7, 'bricked') - .05, .2); place(fx, thump(1.2, 60, 30), wi(7, 'bricked'), .3)
place(fx, click(3), T(8) + .1, .5); place(fx, sting() * .45, wi(8, 'name') - .05, .25)
place(fx, thump(1.4, 70, 28), wi(8, 'drawn'), .35)
place(fx, sting() * .7, wi(9, 'cotton') - .05, .35); place(fx, thump(2.0, 70, 24), wi(9, 'taped'), .45)
place(fx, whoosh(.9, 11, up=False), wi(10, 'sent'), .5)
ag = wi(10, 'again'); tw = wi(10, 'twelve')
for k in range(12):
    a = ag - .2 + k * ((tw + .4 - (ag - .2)) / 11)
    place(fx, whoosh(.35, 20 + k), a - .35, .35); place(fx, thunk(30 + k), a, .7); place(fx, beep(1760), a + .05, .25)
place(fx, sting() * .6, wi(11, 'last') - .05, .35); place(fx, thump(1.6, 60, 26), wi(11, 'last'), .4)
line = lp(white(int((E(12) - T(12)) * SR), 9), 3000) * .03
place(fx, line, T(12), 1.0); place(fx, sting() * .8, wi(12, 'receipts') - .05, .4); place(fx, thump(2.4, 70, 24), wi(12, 'receipts'), .5)
for k in range(6): place(fx, beep(880 if k % 2 else 1320, .2), wi(13, 'pickup') + k * .35, .4)
place(fx, thump(2.0, 60, 24), wi(13, 'night'), .45)
place(fx, click(9), wi(14, 'opened') - .3, .8); place(fx, whoosh(4.0, 40), wi(14, 'opened'), .7)
hb = S.buf(); at = T(11); bpm = 88
while at < E(last):
    if not (T(13) - .1 < at < T(14) - .3):
        place(hb, thump(.25, 55, 40), at, .4); place(hb, thump(.2, 50, 40), at + .26, .26)
    bpm = min(118, bpm + 1.2); at += 60 / bpm
S.add(hb, 1.0)
S.add(reverb(fx, 1.4, .18, 7), 1.0)
S.finish(bed_gain=.2, duck=.4)
