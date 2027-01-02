"""第104回。python3 mix.py で比較用の A と横風入りの B を書き出す。"""
from pathlib import Path
import subprocess
import numpy as np

ROOT = Path(__file__).resolve().parent
RATE = 48000
video = '../../../design/runs/103-mac/narrator.mp4'


def ff(*args, pcm=None):
    return subprocess.run(['ffmpeg', '-v', 'error', '-n', *args], cwd=ROOT,
                          input=pcm, check=True, stdout=subprocess.PIPE).stdout


def read(name):
    raw = ff('-i', f'audio/{name}.wav', '-af', 'highpass=f=55',
             '-ar', str(RATE), '-ac', '2', '-f', 'f32le', '-')
    return np.frombuffer(raw, '<f4').reshape(-1, 2)


def smooth(x):
    return .5 - .5 * np.cos(np.pi * np.clip(x, 0, 1))


def ramp(t, a, b):
    return smooth((t - a) / (b - a))


def gain(db):
    return 10 ** (db / 20)


field, wind = read('field'), read('wind')
assert len(field) == RATE * 30 and len(wind) == RATE * 12
t = np.arange(len(field)) / RATE

# 題字が戻る頃には虫の声が残るよう、末尾の夜を少し早く迎える。
bed = field.astype(float)
# 一度だけ聞こえる短い鳴き声を繰り返さず、静かな部分で間をつなぐ。
for start, left, right, reverse, fade in [
    (25.92, 28.80, 29.96, False, .65),
    (26.92, 29.45, 29.99, True, .16),
    (27.32, 28.85, 29.27, False, .14),
    (27.63, 29.46, 29.98, False, .11),
    (28.02, 28.81, 29.25, True, .13),
    (28.34, 29.47, 29.98, True, .12),
    (28.72, 28.83, 29.26, False, .13),
    (29.02, 29.45, 29.99, False, .13),
    (29.41, 29.40, 30, True, .15),
]:
    night = field[round(left * RATE):round(right * RATE)]
    if reverse:
        night = night[::-1]
    i = round(start * RATE)
    dst = bed[i:i+len(night)]
    a = ramp(t[i:i+len(dst)], start, start + fade)
    dst[:] = dst * np.sqrt(1-a[:, None]) + night[:len(dst)] * np.sqrt(a[:, None])

# 冬の静けさを残し、蝉と収穫時の強い擦れを少し抑える。
db = (45 - 2*ramp(t,6.5,8) + 2*ramp(t,11,11.65)
      - 4*ramp(t,16.35,17.25) + 2*ramp(t,20,21.8) + 3*ramp(t,25.9,26.8))
bed *= (gain(db)*ramp(t,0,.45)*(1-ramp(t,29.12,30)))[:, None]
near = np.zeros_like(bed)


def breeze(start, end, offset, db, width):
    a, b, i = (round(sec * RATE) for sec in (start, end, offset))
    phase = np.arange(b-a) / (b-a)
    pan = width*(2*smooth(phase)-1)
    env = np.sin(np.pi*phase)**1.6
    near[a:b] += (wind[i:i+b-a] * gain(db) * env[:, None]
                  * np.sqrt(np.column_stack((1-pan, 1+pan))))


breeze(.95, 4.1, .05, 27, .67)
breeze(6.24, 9.82, 3.4, 21, .85)
breeze(22.3, 25.32, 8.8, 23, 0)
for name, mix in [('seasons', bed), ('veranda', bed + near)]:
    # 穂先の瞬間的なピークだけを丸める。
    mix = .79*np.tanh(mix/.79)
    ff('-i', video, '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-',
       '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac',
       '-b:a', '256k', '-movflags', '+faststart', name+'.mp4',
       pcm=mix.astype('<f4').tobytes())
