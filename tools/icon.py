import struct, zlib, math
from pathlib import Path
w=h=80
def chunk(t,d):
    return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
def distance(x,y,a,b,c,d):
    t=max(0,min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)))
    return math.hypot(x-a-t*(c-a),y-b-t*(d-b))
rows=[]
for y in range(h):
    row=bytearray([0])
    for x in range(w):
        rgb=[0,0,0]
        for sy in range(4):
            for sx in range(4):
                xx=x+(sx+.5)/4; yy=y+(sy+.5)/4
                color=(16,20,28)
                if min(distance(xx,yy,19,24,35,57),distance(xx,yy,35,57,55,24))<=4.5: color=(117,224,202)
                if distance(xx,yy,47,57,64,29)<=2.5: color=(115,167,196)
                for k in range(3): rgb[k]+=color[k]
        row.extend(round(v/16) for v in rgb)
    rows.append(row)
Path('src/icon.png').write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(rows)))+chunk(b'IEND',b''))
