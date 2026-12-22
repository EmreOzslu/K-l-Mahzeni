/* 380 · Kül Şövalyesi: yerdeki eşyayı elle alırken eğilme ve toparlanma.
   ACCAD Open Motion Project / Ohio State University, Male1_A5_PickUpBox.bvh frames 26–98.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data · CC BY 3.0
   https://creativecommons.org/licenses/by/3.0/ · Retargeted, time-compressed, equipment arms preserved.
   Render-only. No pickup, movement, weapon, input or timer state is changed. */
const KNIGHTPICK380={
 frames:73,span:1.26,bulk:0,rows:[["pelvis",4,"EkkAAAAAF2lAShoA6P9CaARLEQANALVnqksOAAgAPGd6TEoAUQCjZj5NkACtAA9mSE7VALYAQ2V4TysB+wBUZJlQVAEyAWtjbVFdAfgAvmKmUuYAEgC7YeRTlwDH/6tgNFVKAO//hF/hVtwAdQD9XVBYRgFpAKRcSVmaAbgAslskWvoBfQHWWpRaLgJ0AWZaS1olArkBrlr/WSsCngH6WstZKgJiAS5bullyAl8BPVvMWacCzAAsW1pZegK9AJxbkFnSAqkAZlv8WPkBBwH6W/NYjwHYAAVc9ViYARsBA1zXWKYBOAEfXMxYOwHVACxcw1gWAbMANVziWPoAsAAYXNxYAQGYAB5cllg1AY4AYVxFWB0BEACvXFxYZwH9/5hcI1h5ATYAzlxFWIsBzv+tXCBYVQKJ/8xcdVg2A/3+dFx2WAsD5P5zXAJYAQOd/uJcwVajAjv/El5EVi4CA/+HXrlVjgJJAARfn1VBAqAAHV+PVVwCWQArX4pVHwN3ACpfEFWiAwoBkV8xVAwEQgFRYF5TaAQdAQVhylLvA1gBiGFsUu0CtAHeYXRRMQKJAbNi0k9TAmwBBWSWTswBGgECZexNdgHtAIhlm01fAf8AxmXBTDQBlwBsZidMCwFYAN9ms0veABEANWfGSq8AbP/hZ6BKl/9O//1nPEpp/xX/RGjKSTn/Of+UaHJJIP/7/tFoN0kA/6/++mguSen+oP7/aFNJTv9G/+hofkku/2b/ymiQSTr/k/++aF1JZv+Z/+JoKklg/+H/Bmk="],["spine_01",4,"eyAAAAAAz3u6Idr/5wB4e+kj0v8xAdl6wyac/84B+XmDKUL/sQIMebYs+/5tA+F3di+b/tcExHbMMVj+yQXCdZk0QP5mBoB03Dcc/tQG8nKNOgn+bgePcQ096f2dBzhwmT+r/ZAHzG5wQQ/9bAikbTtDyPxkCXdsLUaD/EkKfmqfSEX8UAu5aCBLH/wDDNxmF07++/gLoGRTUPb7QAzRYkNSz/tHDDNh0FOf+4gM01+vVAv83wwHX2hW4/tYDIdd4Faz+7gMCV0zWG770AvkW+JYdPtaC0lbXFlk+88LwlovWmb7+wvrWctakPuTC11ZTVt++28L3FhoW137WAvCWFpbUPt3C8tYeFuJ+4ALrliKW6H77gqvWPpasftsCzRZqFqi+68LflmYWQ38swuTWn1YL/yRDIxbllb5+7INLl3cVCH8mw3GXoxTNPxSDflf71L4++kMjWBEUYr8MAwTYodPPPxgDHVjfkyB/L4L5GV6SdD8bQsiaPhFf/wfDG9qRENR/IYMHWwtQUL8eAxjbSQ/V/yFDJJutzzO/C4LFHCcOZ793gjucbs3Iv6mB/Vy1zbv/SIIWXMoNUb+YAcxdIAyrP4CBnN1eS/t/u0Ew3alLQX/jgR+d3crLv8DBFJ4/yiN/3YDNHlXJ6H/sgO+ecwkQwBNApJ6aSKIABcCRHvWII4AnAGzewQfxQDHASp8dh39APIBinwiHAAB7wHZfLYakQDqASl9rxmLAJ8BYn3+GEsAqQGFfcQYJwAnAo99Xxg0AD4Bpn0="],["spine_02",4,"gu8AAAAA7n4Q8FkANv//flbwhwAR/wd/PPC9AJr+A39X8OsA4v0DfzvwBgGO/f5+oPBWAZ/8BH8p8WEBVfwTf1fxZQGI/Bl/uPFvAab8JX8H8jAChPsif6byhwLc+it/zvKAAoX6LH/u8hwCKvotf9LzXwKm+Tx/lPLgArD4DH+38eECkPjyfjXxdgOr99F+bfBcA/n3v35T8KgD0Pe3fsrvowPJ96Z+Ie+rA8P3j34O8KsE/PaYfuHuUAQl93Z+Me+uBDT2bH6D7iQEVfZcfm/uXwTW9U1+pe5sBJD1Tn7w7TwEIvZCfgLuewTk9T5+o+2CBKX1K35W7Y8EcPUbfgHuvQT/9Ch+tu2ZBLH1Ln5a7bQEwfUhfqzt6wSS9Sd+X+3DBJ/1Hn6m7R8F3/UqfvXtcQXb9TJ+Ue64BdX0JX577tAFyfQpfoju+QWi9CZ+Hu5RBdP0I3437k0F2fU8frvtKgSw9kZ+5e3iA0D3WX7n7eMDn/dgfh7umwM592N+1e1PAzj3Wn427Q8DffdJfm/sHAOe9y1+aOvhAqv4FX4i65YCIPoffg3qrQKj+vV9HennAvr5wX136CIDFPqjfRvo6QLO+pt93+dpAsX7m3315ksCAfxwfSjmHQJt/Et9k+UOAgv9MH3M5EQCuPwCfULkaAJH/ed8VeRpApr97Hz74zMC1f3afEjkZAK9/ep8gOR/At/993yK5HEC2v35fPTk5wHM/RJ9VuXGAc39KH3V5ZEBiv1CfWDmhQFT/V59AecWARf+g30="],["spine_03",4,"kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA83+Q/AAAAADzf5D8AAAAAPN/kPwAAAAA838="],["neck_01",4,"FBsAAAAAGX1sGvD/r/89fd8ZJACi/1t9/xjQABz/h32iF5sA3v7KfeIVdgC0/ht+7hNnAG7+bX5XEj4AM/6qflsQqAA1/ep+rw1WATn8M39GDM0B7PtUf0wKiAHE+4B/eAhiAbH7o38LB34BYfu2fxME6ABt+9l/IwT2/gb95H+nA0r+v/zkf98CCP2l/eh/5wLt/Sf84399A4/9vfvbf7AF4f6v+bV/Qgh4ALH3dX8mBZX93vrEf44HXf/x+JR/owcC/uX6p3/RCaz/xPhqf6QJXf8V+XF/BQiM/sn5ln9gCJ//I/h7f20Hnf8Z+Il/Bwhi/z34gn/JCFH/Lvh0f98Gbv52+aJ/GQgf/0f4gX/cCdb/5vdcfx4IQP+4+Id/Twiv/zD4fX9QCVL/dvhvf4sK4/7Z+Ft/5Atl/q75R38yDHH+vPlAf5IKI/5O+mt/Mwev/sT5on+lAUEAz/e5fyT8iAEe959/XPq4ASn3jn/y94sCYPZbf+X1RAI+90d/ePMTAsD3GX8z8pwBrfgHf1rwvgE3+dh+KPChAqr4xn5x78kCofitflPwwgKf+Mp+LPC2AhH5zH4p8KkCWvnPfg3xKwE5+wZ/1/Lm/2z8RH+k8wQAbv1ff9r20//+/KJ/I/mD/6X9yn+6+wj/if7qfw7+uf2X//Z/n/+Z/BwA83+UADf8owDwfxAB7Ps6Aex/swEn/GkB63+3ARX82wHpf8wASfz4Ae1/wP9z/CEC7n9f/rv8FQLtfyD9OP1iAe1/0Px5/ewA7n8="],["head",4,"X+4AAAAAx37L7Zr/BwCyfpbsw/8kAIR+W+sw/+QAUH5+6uj+vwArfqfpk/7EAAV+nOg1/s8A030I5xn+pgCFfQfmUv3RAE19DuVb/GIBEX2L4kz81AF+fOrgS/yJARl8Gd/D/AwBpnsT3b78DgEXe7/c5/xWAAF7y9oR/jj/c3px2Wn9Ev8FekDY+f1a/qR5Xtd7/Db/UnlG1in87P7wePnTMvpYAAt41tEu+BwCG3cc1Ir65/8deJnS4fiBAXN319G++oYARHcS0Lf4KwJxdp/PlPhbAj92ddAg+ZsBoXbF0Eb4yAGzdtLQEvjgAbR2x883+NIBS3b7zvr3DwLydQjQ1Ph4AXF2as+T9z0CGHbRzc33nAJvdevOpfjiAfh1gs7D96ECuXVSzRf4cwI+dZHLiPhMAoB07skC+XYCx3Mcyd34zQJgcxjKQ/mEAt5zDswh+B4DrXR8zw/25gP2dbvSs/UiBDV3C9OQ9VUET3cA1Hn0HQWId8HUPPXPBOR3htY49c0Eg3hZ10L2KQToeFrZ2vb0A515adpJ9p8E4Xk43Cv2mQRqehHcV/Z3BGN6mdwV9x8EnHrg3Xz31QMCexDesvlGAjx759xI/CEACXvy3qr9yP+ie/Xd2fsJAVB7Gd9h/NkApHvX3+n8yADZe7jg4P2w/xl8+OJE/pb+pHw75Rf+p/4lfb7mqv0l/3R9H+cY/QUAhn2a59r8hwCcfeTop/zRANh9r+mR/BAB/H1g6kP8awEYft/qqfujASh+l+p2+6MBGn4="],["thigh_l",4,"0XoVCGbhvu4be7cHbOG78FB7Nwdp4TvyfHvdBmzhp/Ose2AGb+Fg9dd75QV04SP3CXxOBYLhqPkwfH4EjuFk/Ed8oAOc4RD/UHzvArPhvgFHfFgC3eH9BCZ8kAEI4lgI7Xt4AC3ipQuBe2X/c+IFEPp6Av/V4jIUZ3qJ/izj0xe2eWb9ceNWGwN5gP3f47Aee3g8/SHk5yDnd079c+Q4I0x3h/3L5HwloHYY/RDltifhdaP9gOUwKnt1rf2x5WgrxHQ5/fTlay2ldMz88uWxLTp09/wo5uAu0HMX/Dbm2y+Mc6T7Q+Z8MFdzwfte5gkxKHO/+3LmgTHqcn77g+YUMtByZfuL5lIy4HJ/+4jmLTIRcyn8jObOMRZzIPyJ5r8xa3PD+1bm1TCmc1n8UuZVMP5z2/w/5n0vI3R5/UbmMS+gdKD9FObgLVV1Ov7X5esrc3Yg/k3ldCgnd7b+C+UuJsp3r/2Q5LUjSXiS/UnkxiG1eHr+MeQ1IBF5mP4C5KwelHmi/rbjSBwqegn/aONQGal66v8044oWF3vl/+HilxNye6z/jOKeEMl7IwBJ4lINFXy+AADiRAk/fGIByOGPBUx89QGm4dwCTHwxAonhzgBAfKsCbuFS/i18EQNZ4S/8E3x/A0rhOvrke04EQuGa96l7PQQf4RT1bXsdBSXh7/Iae8UFIuFn8Mt60AY04WLuhnq4B0jh0OxrevcHTeE87HB6xgdG4U/seHqjB0PhfeyAepcHQuGq7Hp6yAdI4Y/sb3q0B0PhR+w="],["thigh_r",4,"r3qN+Loexe3+ehj5vB6/7zV7RvmyHlPxZHua+a8exfKWe+H5pR549MJ7HvqZHjH28Xuc+o4eUvgYfPT6eh6O+jh8gPtnHg/9SnxG/Fkeg/9PfHX9Sx6WAjl8mP4nHlkGAnwx/+Edjgqie8T/ih0FDy17nQBEHdISo3rIAOMcixb1ef3/URyZGlB5DwDwG8IdxHhv/4kbQiA2eBD/LhuHIqR34v7cGrMkCXfM/osa1CZndhf/RhrnKPp11/4JGkEqXHXj/sIZGiwEdfL9dxklLYR08v0+GYkuFnQ//fQYty/Sc978yRhsMIpzOf22GCUxVHMl/ZwYsTENc+r8dRhiMvZy9/xtGJwyFHMK/X0YUTJHc9b9rxjOMWBz5P28GI0xs3OB/dIYujD6cx/+Bxn7L4h0jv5VGXku7HRX/58ZVi1cdXv/1xkQLA124f84GvMpAnen/oIa8CaddwX/3RrJJDl4pP38GpUionhk/Swb9SAWeVj+jxv4Hot5wP7iG9YcFHqv/jMcJBqoerj+lxzMFiV7N/8HHWITd3sF/0QdzRCwe2L+Yh3HDvJ7Ef6dHdgLM3y1/fIddgdMfEn9LB7mA098Ev1WHj4BR3zW/HIeLv8yfH/8kh6L/BV8LfypHlP68nvf+7seSPive4P71h5I9Y57nPrEHh30Rnv2+ccewPH3euH4tR6X75p6sfedHmbtZnqH96EeNexPep33qB6o60V6l/epHnHrUnqL96UewOteeoH3oR4F7FR6mPenHsfrSXp/96Uejus="],["calf_l",4,"qAUSIeP5XnvJBRAh/vlfe+MFDiEb+mB78wUMISv6YHv/BQshOPpgexYGCSFQ+mF7+gYCIQr6VHsiCPggkPk+e10J7CAW+SR7VwvXIGL49HrsDbcgn/esepIQkCAZ91l6/RJpIKv2AXo+Fi8gD/Z3eeoZ4x/f9cx42h2HH+v1/HfoISQfbPX2dt4mlh7L9Z11sCsCHp71C3SbMFsdjfU8cj81rxyJ9VJwNjkYHDP0Xm4+PWsbH/RabGJA3Brk86FqEkNhGony6mgiRfgZ1PK2Z2hHgBkk81Fm/0gwGdvxGGVBSu0Y9/AcZHxLqBja8DxjjExrGKTwcmJ/TTUYMfCuYRNOExjA7y5hgk76F1zvymDNTugXcu+VYJtO9BcA76Zgw00oGHfuMGHjTFsY++7sYbFLoRic7rdiR0ryGF/uqmOFSFIZ1u7vZHtGvhk671Rm90M+Gsnv+2ffQaMax/BeaQY/LBv879lqjDyaG4DwPGxWOvYbfPF8bcc3YxzW8J5u7zTUHLrw4G/6MUUdbPATcWovoB2V8BpycCwFHqXwNHNHKWgeS/FbdMAmsR4A8jx12CMGH4jxAnYMIVAf8/HMdqoeih9r8m53ahzAH4ny8XeRGuoffPJReLsYEiCV8q147RY3IMXyBHnzFF0g/PJbeYMRliAO9PN5/A64IE/1Xnp6C+QgnPbOesAI/CAx+B57fwYMIZP5Unu2BREh7/lfe3QFFiG0+V17bwUXIbD5XXt3BRYht/lde30FFiG7+V57QQUaIYn5XHs="],["calf_r",4,"lgPK3oUHVXvHA83ebAdWe/MD0N5WB1Z7BwTR3ksHV3tDBNXeKAdYe5AE2t74Bll73gTf3sMGWntJBebecQZce0kG7968Bk97wwf83j0HNXt1CQzf7wcQe6EML98iCbt6jRBo3+EJRHqTFLDf7gm6efoX9N/1CSt5cxxa4KIJVHjQIevgVAgvd6UmduHOB+J1+ysi4hgHN3TUMM7iYwZ7clM1euPRBalwezkm5FYFy24aPcjktQQGbWFAXuWQBEdrNkPr5RIEr2m9RWrmIgQnaAFI3+ZWBLRm80lQ55EDc2VrS6fnIAN3ZJJM4ufAA59jpE0h6K4D2mKzTmPoZAMVYkpPhuh7A6Nhtk+f6JgDUGHHT5nokAQ2YY1PjehPBGZh505p6A0E52GrTRvoeQTKYihMx+clBOVjLEpb58IDSmU2SOvmMwSTZt9Fa+bDBAlomUP45asEbWkrQXblAQbAahI/G+VJBfRrwDyt5NcFJG3nOSbkNgd3bgs3r+NzB8lvHjQ44woIBXHxML/ifwhIcpUtROJuCXdzxyrg4XUKWHRLKI3hWQsQdZQlNuFXDMZ1ISLV4KgMsHbyHn/gLQ1qd0ocPeCSDfV37xkG4LkNanh3F9LfoA3geDgVpd+KDUF5/hJ831QNm3ntD0nf4gwJeuQNKN/QDEJ6rwr/3t0LonrBB+Lecgr0eoQEz94bCEV79QLC3skHU3svArjeCghQe+UBtd4dCE97GQK33hAIUHt0Arve9gdRe3ECu973B1F7egK83vQHUXs="],["pelvis",3,"AACs//ovCQANAPcvEgB2APQvFgDpAPEvIwBlAekvLADpAd8vOgB4As4vRgDvArsvTQBnA6MvWADoA4UvWwBVBGEvWgC+BDAvXgAgBfguZAB2BbIuYAC5BWguYADzBQsubwAsBpUtbQBTBg0taQBuBm4scgCJBsArcwCVBgwrbQCeBlQqaACpBp0pYgCxBvgoXQC6BlkoYQDIBtUnWgDGBk4nZgDHBtkmaADCBnwmZgC7Bi0mZwCpBuclaQCSBqIlbACBBnklagBoBl4lWgBNBlclYAA3BmclZgAkBp0laAAQBu4lbADzBU8meQDfBcAmhgDEBT4ngQCpBcwnlACFBWYomABYBfAopgAxBXYpqgAABfgpoQDNBHoqpgCPBPcqrwBMBHgrrAD/A/grqgCkA24sowBKA9gsmADoAjwtmwCHApMtqwAeAvAtrgCvAUIuogBAAYIungDfALYuqgCIAOMurAAzAAsvqgDa/y8vpwB9/1cvnwA2/38vlQDj/qUviwCm/skvggBo/uYveAA7/vkvbAAd/gQwbgAL/gkwXQAL/ggwVgAV/gQwVAAg/gQwOgAm/gYw"]],tracks:null,
 eligible(p,r,z){
  if(!r?.kg170||p?.cls!=='sovalye'||!z||!['town','dungeon','map'].includes(z.kind)||!gate180(p,r)||SET.pickup380===false||!(r.kg170.pin>.90)||
     p.eq?.weapon?.il!==1||p.eq?.weapon?.rar!==0||p.eq?.armor?.il!==1||p.eq?.armor?.rar!==0||
     r.shield?.parent!==r.elbowL||VK72.cur||VK72.preview||SET.bat||
     p.jump||p.leap||p.whirl||p.roll||p.dashS||r.roll10||r.vA||
     PANEL||p.act||p.busy>0||p.hurt>0||p.lastHit<3||p.tpCast>0||p.tpBack>0||
     (p.moving||0)>.14||(r.st12?.lsp||0)>.14||KOR182.reduce.matches||
     r.g15?.near||(r.g15?.cb||0)>.2||Math.abs(angDiff(p.face,r.yaw.rotation.y))>.16||
     INP.hold.some(Boolean)||INP.forceAtk||Math.hypot(INP.mv.x,INP.mv.z)>.10)return false;
  const x=p.x,y=p.z;
  for(const e of z.enemies||[]){const a=e.x-x,b=e.z-y;if(!e.dead&&a*a+b*b<64)return false;}
  for(const q of PROJ){const a=q.x-x,b=q.z-y;if(q.own!=='p'&&a*a+b*b<25)return false;}
  return true;
 },
 can(o,manual,p,r,z){
  if(this.bulk||manual!==true||o?.kind!=='item'||o.vy!=null||(o.y||0)>.09||r?.kmPickup380||!z?.ground.includes(o)||!this.eligible(p,r,z))return false;
  const a=o.x-p.x,b=o.z-p.z,d=Math.hypot(a,b),yaw=r.yaw.rotation.y;
  return d<=.91&&(d<.17||(a*Math.sin(yaw)+b*Math.cos(yaw))>=d*.77);
 },
 begin(r,p,z,t){
  r.kmPickup380={t,x:p.x,z:p.z,yaw:r.yaw.rotation.y,zone:z,feet:null,work:null};
 },
 weights(ms){
  const a=unit180(ms/this.span);
  return [a,ease180(a/.17)*ease180((1-a)/.17)];
 },
 bind(K){
  const legs=['l','r'].map(n=>leg180(K,n));
  if(legs.some(x=>!x))return null;
  const soles=legs.map(l=>K.sole.find(o=>o.f===l.f));
  if(soles.some(o=>!o))return null;
  if(!this.tracks)this.tracks=this.rows.map(([n,w,encoded])=>{
   const s=atob(encoded),a=new Int16Array(s.length/2);
   for(let i=0;i<a.length;i++)a[i]=s.charCodeAt(i*2)|(s.charCodeAt(i*2+1)<<8);
   return {n,w,a};
  });
  const binds=this.tracks.map(t=>({t,b:K.bones.find(o=>o.n===t.n)?.b}));
  if(binds.some(x=>!x.b))return null;
  const reset=new Set(binds.filter(o=>o.t.w===4).map(x=>x.b)); legs.forEach(l=>reset.add(l.f));
  return {legs,soles,binds,restore:[...reset].map(b=>({b,q:new THREE.Quaternion()})),base:new THREE.Vector3(),
   a:new THREE.Quaternion(),b:new THREE.Quaternion(),v:new THREE.Vector3(),u:new THREE.Vector3(),inv:new THREE.Matrix4(),vIK:Array.from({length:9},()=>new THREE.Vector3()),qIK:Array.from({length:3},()=>new THREE.Quaternion())};
 },
 sample(t,i,j,f,out){
  const a=t.a,n=i*4,m=j*4;
  out.a.set(a[n]/32767,a[n+1]/32767,a[n+2]/32767,a[n+3]/32767).normalize();
  out.b.set(a[m]/32767,a[m+1]/32767,a[m+2]/32767,a[m+3]/32767).normalize();
  return out.a.slerp(out.b,f);
 },
 lockLeg(L,F,W,mix){
  const [hip,knee,foot,axis,pole,neutral,toKnee,old,next]=W.vIK;
  const [world,parent,swing]=W.qIK,direct=L.direct;
  readPos180(L.u,hip,direct);readPos180(L.l,knee,direct);readPos180(L.f,foot,direct);
  const a=hip.distanceTo(knee),b=knee.distanceTo(foot);
  const d=axis.copy(F.anchor).sub(hip).length();
  if(!Number.isFinite(d)||d<.1||d>a+b+.002||d<Math.abs(a-b)+.002)return false;
  axis.multiplyScalar(1/d);
  neutral.copy(F.pole).addScaledVector(axis,-F.pole.dot(axis));
  if(neutral.lengthSq()<1e-8)return false;
  neutral.normalize();
  pole.copy(knee).sub(hip);
  pole.addScaledVector(axis,-pole.dot(axis));
  if(pole.lengthSq()>1e-8){
   pole.normalize();
   // Preserve the entering knee's hemisphere, blend toward the captured knee plane.
   const alignment=neutral.dot(pole);
   pole.lerp(neutral,1-mix*ease180((alignment+.05)/.65)).normalize();
  }else pole.copy(neutral);
  const reach=Math.min(a+b-.0005,d),proj=(a*a-b*b+reach*reach)/(2*reach);
  if(!Number.isFinite(proj))return false;
  toKnee.copy(pole).multiplyScalar(Math.sqrt(Math.max(0,a*a-proj*proj))).addScaledVector(axis,proj);
  old.copy(knee).sub(hip).normalize();next.copy(toKnee).normalize();
  readQuat180(L.u,world,direct);readQuat180(L.u.parent,parent,direct).invert();
  L.u.quaternion.copy(parent).multiply(swing.setFromUnitVectors(old,next)).multiply(world).normalize();
  L.u.updateWorldMatrix(false,false);L.l.updateWorldMatrix(false,false);L.f.updateWorldMatrix(false,false);
  readPos180(L.l,knee,direct);readPos180(L.f,foot,direct);
  old.copy(foot).sub(knee).normalize();next.copy(F.anchor).sub(knee).normalize();
  readQuat180(L.l,world,direct);readQuat180(L.l.parent,parent,direct).invert();
  L.l.quaternion.copy(parent).multiply(swing.setFromUnitVectors(old,next)).multiply(world).normalize();
  L.l.updateWorldMatrix(false,false);L.f.updateWorldMatrix(false,false);
  return true;
 },
 pose(r,K,p,stamp){
  const s=r.kmPickup380;if(!s)return;
  s.applied=false;s.owner=false;
  const ms=Math.max(0,(stamp-s.t)*.001);
  if(ms>=this.span||s.zone!==Z||Math.hypot(p.x-s.x,p.z-s.z)>.045||
     Math.abs(angDiff(r.yaw.rotation.y,s.yaw))>.20||!this.eligible(p,r,Z)){r.kmPickup380=null;return;}
  const [phase,w]=this.weights(ms);// Skip only before the anchors exist; keep both soles planted through the final fade.
  if(w<.002&&!s.feet)return;
  let W=s.work|| (s.work=this.bind(K));if(!W){r.kmPickup380=null;return;}
  if(!s.feet){
   s.feet=W.legs.map((l,i)=>({
    anchor:l.f.getWorldPosition(new THREE.Vector3()),shoe:l.f.getWorldQuaternion(new THREE.Quaternion()),
    y:new THREE.Vector3().copy(W.soles[i].fl).applyMatrix4(l.f.matrixWorld).y,
    reach:l.u.getWorldPosition(W.v).distanceTo(l.l.getWorldPosition(W.u))+W.u.distanceTo(l.f.getWorldPosition(W.v)),
    pole:l.l.getWorldPosition(new THREE.Vector3()).sub(l.u.getWorldPosition(W.u))
   }));
   if(s.feet.some(x=>Math.abs(x.y-r.root.position.y)>.22)||Math.abs(s.feet[0].y-s.feet[1].y)>.1){r.kmPickup380=null;return;}
  }
  W.base.copy(K.s.position);for(const o of W.restore)o.q.copy(o.b.quaternion);
  const f=phase*(this.frames-1),i=Math.floor(f),j=Math.min(this.frames-1,i+1),u=f-i;
  for(const {t,b} of W.binds){
   if(t.w===4){b.quaternion.slerp(this.sample(t,i,j,u,W),w);continue;}
   const a=t.a,m=i*3,n=j*3,k=K.s.scale.x*w/12000;
   const dx=(a[m]+(a[n]-a[m])*u-a[0])*k,dy=(a[m+1]+(a[n+1]-a[m+1])*u-a[1])*k,dz=(a[m+2]+(a[n+2]-a[m+2])*u-a[2])*k;
   // Root's bind axis is -90° around local X. Move only this frame's visual shell.
   K.s.position.x+=dx;K.s.position.y+=dz;K.s.position.z-=dy;
  }
  K.s.updateMatrixWorld(true);
  // 375's live stance may place its anchors farther apart than the bake. Reserve
  // extension room with a bounded world-Y correction; never move either anchor.
  let sink=0;
  for(let l=0;l<2;l++){
   const F=s.feet[l],H=readPos180(W.legs[l].u,W.v,W.legs[l].direct).sub(F.anchor);
   const limit=F.reach-.012*w,h2=limit*limit-H.x*H.x-H.z*H.z;
   if(!(h2>0)){sink=Infinity;break;}
   sink=Math.max(sink,H.y-Math.sqrt(h2));
  }
  if(sink>.045){
   K.s.position.copy(W.base);for(const o of W.restore)o.b.quaternion.copy(o.q);
   K.s.updateMatrixWorld(true);r.kmPickup380=null;return;
  }
  if(sink>1e-5&&K.s.parent){
   const m=W.inv.copy(K.s.parent.matrixWorld).invert().elements;
   K.s.position.x-=sink*m[4];K.s.position.y-=sink*m[5];K.s.position.z-=sink*m[6];
   K.s.updateMatrixWorld(true);
  }
  for(let l=0;l<2;l++){
   const L=W.legs[l],F=s.feet[l];
   const solved=this.lockLeg(L,F,W,ease180((W.base.y-K.s.position.y)/.17));
   // Keep boot orientation independent of the two-bone ankle position solve.
   L.f.quaternion.copy(readQuat180(L.f.parent,W.a,L.direct).invert().multiply(F.shoe));
   L.f.updateWorldMatrix(false,true);
   if(!solved||readPos180(L.f,W.v,L.direct).distanceTo(F.anchor)>.019||
      readQuat180(L.f,W.a,L.direct).angleTo(F.shoe)>.09){
    // Never show a crossed or drifting limb if a different boots/stance calibration fails.
    K.s.position.copy(W.base);for(const o of W.restore)o.b.quaternion.copy(o.q);
    K.s.updateMatrixWorld(true);r.kmPickup380=null;return;
   }
   // Enforce measured contact in the same frame as the visual pose.
   if(Math.abs(W.v.copy(W.soles[l].fl).applyMatrix4(L.f.matrixWorld).y-F.y)>.02){
    K.s.position.copy(W.base);for(const o of W.restore)o.b.quaternion.copy(o.q);
    K.s.updateMatrixWorld(true);r.kmPickup380=null;return;
   }
  }
  s.applied=true;s.owner=w>.9999;
 }
};
{const before=pickup;pickup=function(o,manual){
 const p=P,r=p?.rig,z=Z,preview=KNIGHTPICK380.can(o,manual,p,r,z);
 const result=before.apply(this,arguments);
 if(preview&&P===p&&Z===z&&!z.ground.includes(o))KNIGHTPICK380.begin(r,p,z,performance.now());
 return result;
};}
{const before=pickAll;pickAll=function(){
 KNIGHTPICK380.bulk++;try{return before.apply(this,arguments);}finally{KNIGHTPICK380.bulk--;}
};}
{const before=applyStance180;applyStance180=function(r,K,p=P,stamp=last){
 const ret=before.apply(this,arguments);
 if(r?.kmPickup380&&K?.s)KNIGHTPICK380.pose(r,K,p,stamp);
 return ret;
};}
