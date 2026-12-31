from pathlib import Path
import subprocess, wave, math, struct
def ff(*args):
    subprocess.run(['ffmpeg','-y','-loglevel','error',*args],check=True)
for name in ['read','approve','lesson','hook']:
    ff('-i',f'assets/{name}.mp4','-vf','crop=1440:810:0:45','-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p',f'assets/{name}-crop.mp4')
ff('-ss','1.35','-i','assets/read-crop.mp4','-vf','setpts=(PTS-STARTPTS)*2.5/32.6,fps=30','-t','2.5','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','assets/processing-fast.mp4')
for name in ['hook','intro','check','predict','close']:
    ff('-i',f'assets/voice-{name}.aiff','-af','loudnorm=I=-17:TP=-1.5:LRA=7',f'assets/voice-{name}.wav')
Path('assets/drawing.png').write_bytes(Path('../../public/samples/ramp-ball-dominoes.png').read_bytes())
Path('assets/check.png').write_bytes(Path('source/check.png').read_bytes())
Path('assets/gsap.min.js').write_bytes(Path('/opt/homebrew/lib/node_modules/hyperframes/dist/vendor/npm/gsap@3.15.0/dist/gsap.min.js').read_bytes())
# Original quiet plucked notes; no external recording or copyrighted music.
rate=48000
notes=[261.626,329.628,391.995,493.883,293.665,349.228,440,523.251]
with wave.open('assets/bed.wav','wb') as out:
    out.setnchannels(1); out.setsampwidth(2); out.setframerate(rate)
    samples=bytearray()
    for i in range(int(rate*28.5)):
        t=i/rate; beat=60/108; value=0
        for k in range(max(0,int(t/beat)-5),int(t/beat)+1):
            age=t-k*beat; f=notes[(k//2)%len(notes)]/2
            env=(1-math.exp(-age*90))*math.exp(-age*2.7)
            value+=0.038*env*(math.sin(2*math.pi*f*age)+0.27*math.sin(2*math.pi*f*2*age))
        fade=min(1,t/0.5,(28.5-t)/1.2)
        samples.extend(struct.pack('<h',int(max(-1,min(1,value*fade))*32767)))
    out.writeframes(samples)
