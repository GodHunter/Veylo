import struct, zlib
from pathlib import Path
w=h=80
def chunk(t,d):
    return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
rows=[]
for y in range(h):
    row=bytearray([0])
    for x in range(w):
        mark=16<y<62 and (abs(x-(19+(y-16)*.46))<4 or abs(x-(61-(y-16)*.46))<4)
        row.extend((82,219,188) if mark else (16,20,28))
    rows.append(row)
Path('src/icon.png').write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(rows)))+chunk(b'IEND',b''))
