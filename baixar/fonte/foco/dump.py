import struct,sys
b=open(sys.argv[1],'rb').read()
o=8;S=[]
while o<len(b):
    t,h,sz=struct.unpack_from('<HHI',b,o)
    if t==1:
        n,st,fl,so,sto=struct.unpack_from('<IIIII',b,o+8);utf8=fl&0x100
        offs=struct.unpack_from('<%dI'%n,b,o+28)
        for of in offs:
            p=o+so+of
            if utf8:
                l=b[p];p+=1
                if l&0x80:p+=1
                l2=b[p];p+=1
                if l2&0x80:l2=((l2&0x7f)<<8)|b[p];p+=1
                S.append(b[p:p+l2].decode('utf8','replace'))
            else:
                l=struct.unpack_from('<H',b,p)[0];S.append(b[p+2:p+2+2*l].decode('utf-16le'))
    if t==0x102:
        ns,name,ast,asz,ac=struct.unpack_from('<IIHHH',b,o+16)
        attrs=[]
        for i in range(ac):
            q=o+16+ast+i*asz;ans,an,araw,vs,_,vt,vd=struct.unpack_from('<IIIHBBI',b,q)
            attrs.append(f"{S[an]}=t{vt:#x}:{vd:#x}"+(f"('{S[araw]}')" if araw!=0xffffffff else ''))
        print(S[name],' '.join(attrs))
    o+=sz
