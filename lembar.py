import sys,glob
from PIL import Image,ImageDraw
S='/tmp/claude-0/s/334733864941/scratchpad/uji/';ts=sys.argv[1].split(',');n=int(sys.argv[2]) if len(sys.argv)>2 else 2;w=int(sys.argv[3]) if len(sys.argv)>3 else 960
h=w*9//16;im=Image.new('RGB',(w*n,h*((len(ts)+n-1)//n)));d=ImageDraw.Draw(im)
for i,t in enumerate(ts):
    im.paste(Image.open(S+t.rjust(5,'0')+'.jpg').resize((w,h)),(i%n*w,i//n*h));d.text((i%n*w+6,i//n*h+4),t,fill='yellow')
im.save(S+'lembar.jpg',quality=88)
