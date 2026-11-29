# Out for Delivery: wind + low drone, slow pulse, a deep purr/growl for the cat, phone buzz + delivery chime, giant soft footsteps, lights clicking off.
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
def purr(d=2.5, seed=1):  # huge cat purr / growl: low noise, amplitude-modulated ~22 Hz
    m = int(d * SR); tt = np.arange(m) / SR
    x = lp(white(m, seed), 160, 4) * 5 * (.55 + .45 * np.sin(2 * np.pi * 22 * tt)) + np.sin(2 * np.pi * 44 * tt) * .4
    return x * np.minimum(1, tt / .4) * np.minimum(1, (d - tt) / .6)
def buzz(d=.5):
    m = int(d * SR); tt = np.arange(m) / SR
    return lp(np.sign(np.sin(2 * np.pi * 180 * tt)), 600) * ((tt % .25) < .16) * .6
def chime():
    return tone(mtof(84), 1.2, .005, 3) * .6 + np.concatenate([np.zeros(int(.12 * SR)), tone(mtof(91), 1.1, .005, 3) * .6])[:int(1.2 * SR)]
def click(seed=1):
    m = int(.08 * SR); return hp(white(m, seed), 1500) * np.exp(-np.arange(m) / SR * 60)
def paw(seed=1):  # soft, very heavy footstep in snow
    m = int(1.2 * SR); tt = np.arange(m) / SR
    return (lp(white(m, seed), 120, 4) * 5 + bp(white(m, seed + 9), 300, 1200) * .6 * np.exp(-tt * 9)) * np.minimum(1, tt / .04) * np.exp(-tt * 3)
wind = bp(white(N, 3), 200, 900) * (.6 + .4 * np.sin(2 * np.pi * .09 * t) * np.sin(2 * np.pi * .23 * t))
S.add(wind * S.env([(0, 1.0), (T(1), .8), (T(2), .2), (T(6), .9), (T(7), .2), (T(9), 1.0), (T(11), .5), (T(12), .1), (T(last), .5), (DUR, .3)]), .5)
drone = (np.sin(2 * np.pi * 41 * t) * .6 + np.sin(2 * np.pi * 55 * t) * .3 + lp(white(N, 4), 100) * 2.0)
S.add(drone * S.env([(0, 1.4), (T(1), .5), (T(6), 1.0), (T(8), 1.0), (T(11), 1.4), (T(12), .4), (T(13), 1.6), (DUR, .6)]), .2)
pad = sum(np.sin(2 * np.pi * mtof(m) * t + m * .7) for m in (45, 52, 57, 60)) * (.7 + .3 * np.sin(2 * np.pi * .08 * t))
S.add(lp(pad, 900) * S.env([(0, .6), (T(1), 1.0), (T(6), 1.2), (T(12), .3), (T(13), 1.0), (DUR, .5)]), .02)
pulse = S.buf(); bpm = 66; at = T(1)
while at < E(last):
    if not (T(12) - .1 < at < T(13)):
        place(pulse, thump(.3, 60, 40), at, .25)
    bpm = min(98, bpm + .45); at += 60 / bpm
S.add(pulse, 1.0)
fx = S.buf()
place(fx, sting() * .5, .05, .25); place(fx, purr(4.5, 1), .1, .5)
place(fx, thump(1.6, 70, 26), wi(0, 'bigger'), .4)
place(fx, sting() * .5, wi(6, 'eats') - .05, .3); place(fx, purr(2.5, 2), wi(6, 'eats'), .4)
place(fx, buzz(.5), T(7) + .2, .2); place(fx, chime(), wi(7, 'out') - .05, .25)
place(fx, thump(1.2, 60, 30), wi(8, 'kept') - .05, .3); place(fx, sting() * .4, wi(8, 'straight') - .05, .22)
a = wi(9, 'walking') - .2
for k in range(6): place(fx, paw(10 + k), a + k * .9, .45 + k * .05)
for k in range(6): place(fx, click(20 + k), T(10) + .25 + k * ((wi(10, 'went') + .3 - T(10)) / 6), .25)
place(fx, purr(6.0, 3), T(11), .55)
place(fx, buzz(.6), T(12) - .05, .35); place(fx, chime(), wi(12, 'delivered') - .05, .3)
place(fx, sting() * .8, wi(13, 'inside') - .05, .4); place(fx, thump(2.4, 70, 24), wi(13, 'inside'), .5)
place(fx, purr(4.0, 4), T(last) + .3, .5)
hb = S.buf(); at = T(11); bpm = 88
while at < E(last):
    if not (T(12) - .1 < at < T(13)):
        place(hb, thump(.25, 55, 40), at, .4); place(hb, thump(.2, 50, 40), at + .26, .26)
    bpm = min(118, bpm + 1.5); at += 60 / bpm
S.add(hb, 1.0)
S.add(reverb(fx, 2.0, .2, 7), 1.0)
S.finish(bed_gain=.2, duck=.4)
