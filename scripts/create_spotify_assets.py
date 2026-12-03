from PIL import Image, ImageDraw, ImageFilter, ImageFont
from pathlib import Path
import math

OUT = Path('/root/projects/logo-review/public/images/inspiration/entertainment/spotify')
OUT.mkdir(parents=True, exist_ok=True)
W,H=1536,1024
GREEN=(29,185,84); DARK=(15,18,17); CHAR=(25,20,20); WHITE=(245,250,247); MUTED=(156,171,162)

def font(size, bold=False):
    candidates = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']
    return ImageFont.truetype(candidates[0], size)

def hero():
    im=Image.new('RGB',(W,H),DARK); px=im.load(); cx,cy=W*0.58,H*0.5
    for y in range(H):
      for x in range(W):
        d=math.hypot((x-cx)/1.0,(y-cy)/1.0); glow=max(0,1-d/800)
        px[x,y]=(int(10+8*glow),int(16+32*glow),int(14+18*glow))
    glow=Image.new('RGBA',(W,H),(0,0,0,0)); gd=ImageDraw.Draw(glow)
    gd.ellipse((cx-270,cy-270,cx+270,cy+270),fill=(*GREEN,245))
    glow=glow.filter(ImageFilter.GaussianBlur(35)); im=Image.alpha_composite(im.convert('RGBA'),glow)
    d=ImageDraw.Draw(im); r=205; d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=GREEN)
    for off,width in [(0,22),(62,20),(124,18)]:
      box=(cx-150,cy-105+off,cx+150,cy+195+off)
      d.arc(box,205,335,fill=WHITE,width=width)
    d.text((95,120),'SOUND IN MOTION',font=font(30,True),fill=(180,228,195)); d.text((95,165),'Spotify identity / editorial study',font=font(22),fill=MUTED)
    im.convert('RGB').save(OUT/'spotify-logo-hero.png',quality=95)

def evolution():
    im=Image.new('RGB',(W,H),(246,244,239)); d=ImageDraw.Draw(im)
    d.text((90,70),'A MARK THAT GOT QUIETER',font=font(40,True),fill=(22,28,24)); d.text((90,125),'Four eras of a streaming identity — simplified for study',font=font(23),fill=(93,105,97))
    y=500; d.line((150,y,W-150,y),fill=(190,200,193),width=5)
    eras=[('01','2006–13','Rounded badge'),('02','2013–15','Circle + signal'),('03','2015–24','Vivid refinement'),('04','2024–now','Flexible type')]
    for i,(num,period,label) in enumerate(eras):
      x=210+i*370; d.ellipse((x-18,y-18,x+18,y+18),fill=GREEN)
      d.text((x-44,y-150),num,font=font(24,True),fill=GREEN); d.text((x-70,y+40),period,font=font(22,True),fill=(35,43,38)); d.text((x-70,y+76),label,font=font(20),fill=(100,110,103))
      if i==0:
        d.rounded_rectangle((x-110,y-100,x+110,y+5),radius=28,fill=(50,190,100)); d.arc((x-45,y-75,x+45,y+15),205,335,fill=WHITE,width=9)
      elif i in (1,2):
        d.ellipse((x-78,y-105,x+78,y+51),fill=GREEN)
        for off in (0,32,64): d.arc((x-55,y-82+off,x+55,y+28+off),205,335,fill=WHITE,width=8)
      else:
        d.ellipse((x-78,y-105,x+78,y+51),fill=GREEN)
        for off in (0,32,64): d.arc((x-55,y-82+off,x+55,y+28+off),205,335,fill=WHITE,width=8)
        d.rounded_rectangle((x+100,y-60,x+210,y-45),radius=7,fill=(50,65,55)); d.rounded_rectangle((x+100,y-25,x+180,y-10),radius=7,fill=(50,65,55))
    im.save(OUT/'spotify-logo-evolution.png',quality=95)

def application():
    im=Image.new('RGB',(W,H),(12,18,15)); d=ImageDraw.Draw(im)
    d.text((90,78),'ONE SYSTEM, MANY LISTENING MOMENTS',font=font(34,True),fill=(210,241,219)); d.text((90,128),'A green signal travels from pocket to stage',font=font(22),fill=(130,165,140))
    # phone
    d.rounded_rectangle((130,270,480,850),radius=42,fill=(34,42,37),outline=(90,120,99),width=5); d.rounded_rectangle((155,330,455,790),radius=12,fill=(24,53,36)); d.ellipse((265,410,345,490),fill=GREEN)
    for off in (0,22,44): d.arc((280,425+off,330,475+off),205,335,fill=WHITE,width=5)
    for j in range(4): d.rounded_rectangle((190,550+j*48,400-(j%2)*60,566+j*48),radius=6,fill=(93,140,105))
    # stage
    d.polygon([(650,650),(1100,650),(1280,880),(470,880)],fill=(25,32,27)); d.rectangle((730,330,1020,650),fill=(22,42,28),outline=GREEN,width=4); d.ellipse((830,410,920,500),fill=GREEN)
    for off in (0,28,56): d.arc((845,425+off,905,485+off),205,335,fill=WHITE,width=5)
    for x in range(570,1190,100): d.ellipse((x,855,x+35,890),fill=(40,220,100))
    # dashboard and cards
    d.rounded_rectangle((1170,250,1450,445),radius=22,fill=(32,39,35),outline=(85,110,92),width=4); d.arc((1230,285,1385,430),200,340,fill=GREEN,width=13)
    for i in range(3): d.rounded_rectangle((1120+i*100,535,1200+i*100,650),radius=8,fill=(35,94,53),outline=(75,170,95),width=2)
    im.save(OUT/'spotify-logo-application-01.png',quality=95)

hero(); evolution(); application()
print('created', *sorted(str(p) for p in OUT.glob('*.png')), sep='\n')
