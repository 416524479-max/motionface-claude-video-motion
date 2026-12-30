import wave,math,random,os
sr=44100; dur=30; n=sr*dur; L=[0.0]*n; R=[0.0]*n; rnd=random.Random(3)
def add(t0,f,dur_,amp=0.2,kind='sine',slide=0):
    s=int(t0*sr); m=int(dur_*sr)
    for i in range(m):
        if s+i>=n: break
        tt=i/sr; env=math.exp(-tt*8)*(1-i/m)
        ff=f+slide*tt
        v=math.sin(2*math.pi*ff*tt) if kind=='sine' else (rnd.random()*2-1)
        L[s+i]+=v*amp*env; R[s+i]+=v*amp*env
# music: bouncy bass + hats, beat 0.5s
notes=[262,330,392,523,392,330,294,392]
for b in range(60):
    t=b*0.5
    add(t,notes[b%8]/2,0.28,0.16)
    add(t,90,0.12,0.25,slide=-300)
    add(t+0.25,6000,0.05,0.05,'noise')
# sfx events
for t in [0.7,1.3,1.9,2.4,3.1,3.8,4.5,8.8,10.3,12.6,20.4]:
    add(t,700,0.18,0.18,slide=1400)
for t in [6.5,7.0]:
    add(t,2500,0.08,0.2,'noise'); add(t+0.03,1800,0.08,0.15,'noise')
add(7.5,180,0.35,0.35,slide=-200); add(7.5,900,0.2,0.12,'noise')
add(9.6,500,0.4,0.18,slide=1800); add(10.8,900,0.35,0.15,slide=-1200)
add(13.9,600,0.2,0.2,slide=900); add(14.3,220,0.18,0.3); add(14.8,140,0.3,0.35)
add(17.0,300,0.7,0.22,slide=1600); add(18.6,1200,0.5,0.15,slide=-900)
for i in range(8): add(20.6+i*0.22,1000+i*80,0.1,0.16)
add(23.9,800,0.15,0.2)
add(25.4,110,0.45,0.45,slide=-150); add(25.4,2000,0.25,0.15,'noise')
for i,f in enumerate([523,659,784,1047]): add(25.7+i*0.12,f,0.35,0.18)
os.makedirs(os.path.expanduser('~/workspace/goals/goal-5/hidden_files/motionface-claude/repo/public'),exist_ok=True)
path=os.path.expanduser('~/workspace/goals/goal-5/hidden_files/motionface-claude/repo/public/audio.wav')
with wave.open(path,'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    frames=bytearray()
    for a,b in zip(L,R):
        for v in (a,b):
            v=max(-0.95,min(0.95,v)); frames+=int(v*32767).to_bytes(2,'little',signed=True)
    w.writeframes(bytes(frames))
print(path,os.path.getsize(path))
