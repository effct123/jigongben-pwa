((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={F0:function F0(d,e){this.b=d
this.a=e},
bWW(){return new B.vs(null)},
bOf(d,e,f,g,h,i){return new B.an6(i,d,f,h,e,g,null)},
j0(d,e,f){var x=null,w=A.w(e,x,x,x,x,x,A.F(x,x,A.l(d).ax.a===C.r?C.a4:C.M,x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)
return new A.ac(D.DB,A.ad(A.b([new A.aD(82,x,w,x),A.aY(I.bCn(f,A.F(x,x,A.l(d).ax.a===C.r?C.t:C.a1,x,x,x,x,x,x,x,x,12,x,x,x,x,1.45,!0,x,x,x,x,x,x,x,x)),1)],y.p),C.a7,C.v,C.x,0,x),x)},
bPy(d){if(d<1024)return""+d+" B"
if(d<1048576)return C.i.ah(d/1024,1)+" KB"
return C.i.ah(d/1024/1024,2)+" MB"},
c9y(d){var x=d.asd(),w=new B.bwh()
return""+x.ge3()+"-"+A.h(w.$1(x.gdt()))+"-"+A.h(w.$1(x.gex()))+" "+A.h(w.$1(x.gk8()))+":"+A.h(w.$1(x.gDH()))+":"+A.h(w.$1(x.gAC()))},
Yb:function Yb(d,e){this.a=d
this.b=e},
vs:function vs(d){this.a=d},
Ud:function Ud(d,e,f){var _=this
_.f=_.e=_.d=null
_.r=!1
_.w=""
_.x=!0
_.y=null
_.z=d
_.Q=e
_.ax=_.at=_.as=null
_.ay=f
_.c=_.a=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=null},
b2r:function b2r(d,e,f){this.a=d
this.b=e
this.c=f},
b2s:function b2s(d,e){this.a=d
this.b=e},
b2h:function b2h(d){this.a=d},
b2i:function b2i(d){this.a=d},
b2j:function b2j(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b2k:function b2k(d){this.a=d},
b2l:function b2l(d){this.a=d},
b2m:function b2m(d){this.a=d},
b2n:function b2n(){},
b2o:function b2o(d){this.a=d},
b2p:function b2p(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b2q:function b2q(d){this.a=d},
b2v:function b2v(d,e){this.a=d
this.b=e},
b2w:function b2w(d,e){this.a=d
this.b=e},
b2x:function b2x(d){this.a=d},
b2y:function b2y(d,e){this.a=d
this.b=e},
b2z:function b2z(d){this.a=d},
b2t:function b2t(d,e){this.a=d
this.b=e},
b2u:function b2u(d){this.a=d},
b2g:function b2g(d){this.a=d},
b2e:function b2e(d){this.a=d},
b2f:function b2f(d){this.a=d},
b26:function b26(){},
b27:function b27(){},
b2a:function b2a(d){this.a=d},
b29:function b29(d){this.a=d},
b2b:function b2b(d){this.a=d},
b28:function b28(d){this.a=d},
b2d:function b2d(d){this.a=d},
b2c:function b2c(d,e){this.a=d
this.b=e},
mT:function mT(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
an6:function an6(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ajt:function ajt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bwh:function bwh(){},
bwP(d,e){if(d==null)return null
if(A.dS(d))return d
if(typeof d=="number")return C.i.B(d)
throw A.e(B.dn("invalid_type",e+" \u4e0d\u662f\u6574\u6570",e,null,null))},
caI(d){if(d==null)return null
if(typeof d=="number")return d
return null},
cbm(d){var x,w,v,u,t="ledger_id",s=A.az(y.N),r=d.nk("ledgers"),q=r==null?null:r.b
if(q==null)q=C.cm
for(r=q.length,x=0;x<r;++x){w=q[x].h(0,"id")
if(typeof w=="string"&&C.o.ce(w).length!==0)s.D(0,w)}r=d.nk("records")
v=r==null?null:r.b
if(v==null)v=C.cm
for(r=v.length,x=0;x<r;++x){w=v[x].h(0,t)
if(typeof w=="string"&&C.o.ce(w).length!==0)s.D(0,w)}r=d.nk("salary_paid")
u=r==null?null:r.b
if(u==null)u=C.cm
for(r=u.length,x=0;x<r;++x){w=u[x].h(0,t)
if(typeof w=="string"&&C.o.ce(w).length!==0)s.D(0,w)}r=A.N(s,s.$ti.c)
C.n.kS(r)
return r},
bzJ(d){var x
switch(d.a){case 0:x="backup-2"
break
case 1:x="backup-1"
break
case 2:x="auto-backup-1"
break
case 3:x="upgrade-backup"
break
default:x=null}return x},
dn(d,e,f,g,h){return new B.hu(d,e,h,f,g)},
bBh(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="backupTime",j="records",i="salaryPaid",h=null,g="ledgers",f="appVersion",e=A.b([],y.F),d=A.d5(["version","backupTime","records","salaryPaid"],y.N),a0=a2===D.jp
if(a0)d.D(0,g)
x=a2===D.uA
if(x)d.D(0,f)
for(w=new A.dY(a1,a1.r,a1.e);w.q();){v=w.d
if(!d.n(0,v))throw A.e(B.dn("unsupported_field","\u65e7\u683c\u5f0f "+B.bzJ(a2)+" \u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+v,v,h,h))}u=a1.h(0,"version")
if(typeof u!="string"||u!==B.bzJ(a2))throw A.e(B.dn("format_mismatch","version \u5b57\u6bb5\u4e0e\u5df2\u8bc6\u522b\u683c\u5f0f\u4e0d\u4e00\u81f4\uff1a"+A.h(u),"version",h,h))
t=B.bwP(a1.h(0,k),k)
if(t==null||t<=0)throw A.e(D.a4r)
s=h
if(x){r=a1.h(0,f)
if(typeof r=="string"&&r.length!==0)s=r
else e.push(D.a4k)}q=a1.h(0,j)
if(!a1.W(j))throw A.e(D.a4u)
p=B.bBg(q,j,!0,e)
if(p.length===0&&a2===D.uz)e.push(D.a4j)
d=y.d
o=A.b([],d)
if(a0){if(!a1.W(g))throw A.e(D.a4z)
C.n.N(o,B.bBg(a1.h(0,g),g,!1,e))}n=A.b([],d)
if(a1.W(i))C.n.N(n,B.bBg(a1.h(0,i),i,!1,e))
else e.push(D.a4l)
B.c0k(o,t,e)
B.c0m(p,t,e)
B.c0n(n,t,e)
d=y.s
x=A.b([],d)
if(!a0)x.push(g)
x.push("workers")
x.push("schemes")
x.push("settings")
x.push("advances")
a0=x.length
m=0
for(;m<x.length;x.length===a0||(0,A.x)(x),++m){l=x[m]
e.push(new B.fI("format_limitation",l,h,h,"\u65e7\u683c\u5f0f "+B.bzJ(a2)+" \u4e0d\u5305\u542b "+l+" \u8868\uff1b\u8be5\u8868\u4fdd\u6301\u76ee\u6807\u5e93\u539f\u72b6\uff0c\u4e0d\u4f1a\u88ab\u4f2a\u9020\u8865\u9f50",D.hQ))}if(C.n.hy(p,new B.aKm()))e.push(D.a4m)
d=A.b([],d)
for(a0=new A.dY(a1,a1.r,a1.e);a0.q();)d.push(a0.d)
return new B.aKl(a2,u,t,s,o,p,n,e,a3,a4,d)},
bBg(d,e,f,g){var x,w,v,u,t,s,r,q="invalid_format",p=null
if(y.j.b(d)){x=A.b([],y.d)
for(w=J.b1(d),v=y.N,u=y.X,t=y.G,s=0;s<w.gp(d);++s){r=w.h(d,s)
if(!t.b(r))throw A.e(B.dn(q,e+" \u7b2c "+s+" \u9879\u4e0d\u662f JSON \u5bf9\u8c61",p,s,e))
x.push(A.eI(r,v,u))}return x}w=y.G
if(w.b(d)&&f){v=y.N
u=y.X
g.push(new B.fI("legacy_records_map",e,p,p,e+" \u4f7f\u7528\u8001\u7248 Map \u7ed3\u6784\uff0c\u5df2\u6309 values \u987a\u5e8f\u5c55\u5f00",A.O(["entries",d.gp(d)],v,u)))
x=A.b([],y.d)
for(t=J.aF(d.gix());t.q();){r=t.gL()
if(w.b(r))x.push(A.eI(r,v,u))}return x}throw A.e(B.dn(q,e+" \u4e0d\u662f JSON \u6570\u7ec4",p,p,e))},
c0m(d,e,f){var x,w,v,u,t,s,r,q,p,o,n="records",m="missing_field",l="deleted_at",k=A.v(y.N,y.S)
for(x=0;x<d.length;++x){w=d[x]
for(v=new A.dY(w,w.r,w.e);v.q();){u=v.d
if(!D.n1.n(0,u))throw A.e(B.dn("unsupported_field","records \u7b2c "+x+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+u,u,x,n))}t=w.h(0,"id")
if(typeof t!="string"||C.o.ce(t).length===0)throw A.e(B.dn(m,"records \u7b2c "+x+" \u884c\u7f3a\u5c11\u6709\u6548 id","id",x,n))
s=k.h(0,t)
if(s!=null)throw A.e(B.dn("duplicate_primary_key","records \u6e90\u6587\u4ef6\u5185 id \u91cd\u590d\uff1a"+t+"\uff08\u7b2c "+A.h(s)+" \u884c\u4e0e\u7b2c "+x+" \u884c\uff09","id",x,n))
k.k(0,t,x)
for(v=["date","type"],r=0;r<2;++r){q=v[r]
p=w.h(0,q)
if(typeof p!="string"||C.o.ce(p).length===0)throw A.e(B.dn(m,"records \u7b2c "+x+" \u884c\u7f3a\u5c11\u6709\u6548 "+q,q,x,n))}B.c0l(w,x)
if(w.W(l)){o=w.h(0,l)
if(o!=null&&typeof o!="number")throw A.e(B.dn("invalid_type","records \u7b2c "+x+" \u884c deleted_at \u4e0d\u662f\u6570\u5b57",l,x,n))}}},
c0l(d,e){var x,w,v,u,t,s="invalid_type",r="records"
for(x=new A.dw(d,A.u(d).i("dw<1,2>")).ga_(0);x.q();){w=x.d
v=w.a
u=w.b
if(u==null)continue
if(D.bGE.n(0,v)){if(typeof u=="number")t=u!==C.i.B(u)
else t=!0
if(t)throw A.e(B.dn(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6574\u6570",v,e,r))}else if(D.bGt.n(0,v)){if(typeof u!="number")throw A.e(B.dn(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6570\u5b57",v,e,r))}else if(D.bGs.n(0,v)){if(typeof u!="string")throw A.e(B.dn(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u5b57\u7b26\u4e32",v,e,r))}else if(v==="deleted_at"||v==="updated_at"||v==="created_at")if(typeof u!="number")throw A.e(B.dn(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6570\u5b57",v,e,r))}},
c0n(d,e,f){var x,w,v,u,t,s,r,q,p="salary_paid",o="period_key",n="ledger_id",m="invalid_type",l="amount_snapshot",k=A.v(y.N,y.S)
for(x=0;x<d.length;++x){w=d[x]
for(v=J.aF(w.gdh());v.q();){u=v.gL()
if(!D.kN.n(0,u))throw A.e(B.dn("unsupported_field","salaryPaid \u7b2c "+x+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+u,u,x,p))}t=w.h(0,o)
if(typeof t!="string"||C.o.ce(t).length===0)throw A.e(B.dn("missing_field","salaryPaid \u7b2c "+x+" \u884c\u7f3a\u5c11 period_key",o,x,p))
s=w.h(0,n)
v=s==null
if(!v&&typeof s!="string")throw A.e(B.dn(m,"salaryPaid \u7b2c "+x+" \u884c ledger_id \u4e0d\u662f\u5b57\u7b26\u4e32",n,x,p))
r=A.h(v?"":s)+"|"+t
if(k.h(0,r)!=null)throw A.e(B.dn("duplicate_primary_key","salaryPaid \u6e90\u6587\u4ef6\u5185 (ledger_id, period_key) \u91cd\u590d\uff1a"+r,null,x,p))
k.k(0,r,x)
q=w.h(0,l)
if(q!=null&&typeof q!="number")throw A.e(B.dn(m,"salaryPaid \u7b2c "+x+" \u884c amount_snapshot \u4e0d\u662f\u6570\u5b57",l,x,p))}},
c0k(d,e,f){var x,w,v,u,t,s,r,q,p,o="ledgers",n="missing_field",m="createdAt",l=y.N,k=A.v(l,y.S)
for(x=e,w=y.X,v=0;v<d.length;++v){u=d[v]
for(t=J.aF(u.gdh());t.q();){s=t.gL()
if(!D.zu.n(0,s))throw A.e(B.dn("unsupported_field","ledgers \u7b2c "+v+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+s,s,v,o))}r=u.h(0,"id")
if(typeof r!="string"||C.o.ce(r).length===0)throw A.e(B.dn(n,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11\u6709\u6548 id","id",v,o))
if(k.h(0,r)!=null)throw A.e(B.dn("duplicate_primary_key","ledgers \u6e90\u6587\u4ef6\u5185 id \u91cd\u590d\uff1a"+r,"id",v,o))
k.k(0,r,v)
q=u.h(0,"name")
if(typeof q!="string"||C.o.ce(q).length===0)throw A.e(B.dn(n,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11\u6709\u6548 name","name",v,o))
p=u.h(0,m)
t=p==null
if(!t&&typeof p!="number")throw A.e(B.dn("invalid_type","ledgers \u7b2c "+v+" \u884c createdAt \u4e0d\u662f\u6570\u5b57",m,v,o))
if(t)f.push(new B.fI("legacy_default_applied",o,m,v,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11 createdAt\uff0c\u6309\u5907\u4efd\u65f6\u95f4 "+x+" \u8865\u9f50",A.O(["fallback",e],l,w)))}},
vq:function vq(d,e){this.a=d
this.b=e},
hu:function hu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fI:function fI(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Ly:function Ly(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n},
vr:function vr(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
axq:function axq(d,e){this.b=d
this.c=e},
aKl:function aKl(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
aKn:function aKn(d){this.a=d},
aKm:function aKm(){},
aKo:function aKo(d,e){this.a=d
this.b=e},
aKu:function aKu(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
aKr:function aKr(){},
aKs:function aKs(){},
aKt:function aKt(){},
aKq:function aKq(d){this.a=d},
aKp:function aKp(d,e){this.a=d
this.b=e},
bdi:function bdi(d,e,f){this.a=d
this.b=e
this.c=f},
bkP:function bkP(d){this.a=d},
bmm:function bmm(d){this.a=d},
d_(d,e,f,g){return new B.dU(d,e,g,f)},
bWZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="missing_field",h=y.G
if(!h.b(d))throw A.e(D.a4E)
x=y.N
w=y.X
v=A.eI(d,x,w)
u=v.h(0,"table")
t=v.h(0,"columns")
if(typeof u!="string"||C.o.ce(u).length===0)throw A.e(D.a51)
if(!y.j.b(t)||J.ec(t))throw A.e(B.d_(i,"\u8868 "+u+" \u6ca1\u6709\u5b57\u6bb5\u5b9a\u4e49",j,j))
s=A.b([],y.T)
for(r=J.aF(t);r.q();){q=r.gL()
if(!h.b(q))A.W(D.a4O)
v=A.eI(q,x,w)
p=v.h(0,"name")
o=v.h(0,"affinity")
n=v.h(0,"primaryKeyOrder")
if(typeof p!="string"||C.o.ce(p).length===0)A.W(D.a4I)
if(typeof o!="string"||!D.bGz.n(0,o))A.W(B.d_("invalid_field_type","\u5b57\u6bb5 "+p+" \u7684\u7c7b\u578b\u672a\u77e5\uff1a"+A.h(o),j,j))
if(!A.dS(n)||n<0)A.W(B.d_(i,"\u5b57\u6bb5 "+p+" \u7684\u4e3b\u952e\u987a\u5e8f\u975e\u6cd5",j,j))
m=v.h(0,"notNull")
if(!A.hJ(m))A.W(B.d_(i,"\u5b57\u6bb5 "+p+" \u7f3a\u5c11 notNull",j,j))
s.push(new B.kC(p,o,m,v.h(0,"defaultValue"),n))}l=A.az(x)
for(h=s.length,k=0;x=s.length,k<x;s.length===h||(0,A.x)(s),++k){x=s[k].a
if(!l.D(0,x))throw A.e(B.d_("duplicate_field","\u8868 "+u+" \u5b57\u6bb5\u91cd\u590d\uff1a"+x,j,j))}h=A.az(y.S)
for(k=0;k<s.length;s.length===x||(0,A.x)(s),++k){w=s[k].e
if(w>0)h.D(0,w)}h=h.a
if(h!==0&&h!==new A.b9(s,new B.axM(),y.R).gp(0))throw A.e(B.d_("invalid_primary_key","\u8868 "+u+" \u4e3b\u952e\u987a\u5e8f\u91cd\u590d",j,j))
return new B.oa(u,s)},
bX_(d,a0){var x,w,v,u,t,s,r,q,p,o,n="missing_field",m=null,l=y.N,k=y.X,j=A.eI(d,l,k),i=j.h(0,"table"),h=j.h(0,"rowCount"),g=j.h(0,"checksum"),f=j.h(0,"rows"),e=a0.a
if(!J.i(i,e))throw A.e(B.d_(n,"\u6570\u636e\u6e05\u5355\u8868\u540d\u4e0e schema \u4e0d\u4e00\u81f4\uff1a"+A.h(i)+" != "+e,m,e))
if(!A.dS(h)||h<0)throw A.e(B.d_(n,"\u8868 "+e+" \u7f3a\u5c11\u5408\u6cd5 rowCount",m,e))
if(typeof g!="string"||g.length!==64)throw A.e(B.d_(n,"\u8868 "+e+" \u7f3a\u5c11\u5408\u6cd5 checksum",m,e))
if(!y.j.b(f))throw A.e(B.d_(n,"\u8868 "+e+" \u7684 rows \u4e0d\u662f\u6570\u7ec4",m,e))
x=J.b1(f)
if(x.gp(f)!==h)throw A.e(B.d_("row_count_mismatch","\u8868 "+e+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u58f0\u660e "+A.h(h)+"\uff0c\u5b9e\u9645 "+x.gp(f),m,e))
w=A.b([],y.d)
for(v=a0.b,u=y.G,t=0;t<x.gp(f);++t){s=x.h(f,t)
if(!u.b(s))throw A.e(B.d_("invalid_row","\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u4e0d\u662f\u5bf9\u8c61",t,e))
r=A.eI(s,l,k)
for(q=v.length,p=0;p<v.length;v.length===q||(0,A.x)(v),++p){o=v[p].a
if(!r.W(o))throw A.e(B.d_(n,"\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u7f3a\u5c11\u5b57\u6bb5 "+o,t,e))}for(q=new A.dY(r,r.r,r.e);q.q();){o=q.d
if(a0.a1a(o)==null)throw A.e(B.d_("unknown_field","\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u5b58\u5728\u672a\u77e5\u5b57\u6bb5 "+o,t,e))}w.push(B.bWY(a0,r))}if(B.bH2(a0,w)!==g)throw A.e(B.d_("table_checksum_mismatch","\u8868 "+e+" \u6821\u9a8c\u5931\u8d25",m,e))
return new B.vu(a0,A.ei(w,y.f))},
h0(d){var x,w,v,u,t,s
if(y.G.b(d)){x=y.N
w=J.cZ(d.gdh(),new B.axy(),x).fh(0)
C.n.kS(w)
v=A.v(x,y.X)
for(x=w.length,u=0;u<w.length;w.length===x||(0,A.x)(w),++u){t=w[u]
v.k(0,t,B.h0(d.h(0,t)))}return v}if(y.j.b(d)){x=[]
for(s=J.aF(d);s.q();)x.push(B.h0(s.gL()))
return x}if(y.D.b(d))return A.O(["__blobBase64__",C.uH.gCX().cv(d)],y.N,y.X)
return d},
bH1(d,e){var x,w,v,u,t,s,r,q,p,o,n=d.gzV(),m=A.b([],y.d)
for(x=e.length,w=d.b,v=y.N,u=y.X,t=0;t<e.length;e.length===x||(0,A.x)(e),++t){s=e[t]
r=A.v(v,u)
for(q=w.length,p=0;p<w.length;w.length===q||(0,A.x)(w),++p){o=w[p].a
r.k(0,o,s.h(0,o))}m.push(r)}C.n.fv(m,new B.axB(n))
return m},
bH0(d,e){var x,w,v,u,t,s,r=y.N,q=y.X,p=A.v(r,q)
for(x=d.b,w=x.length,v=y.D,u=0;u<x.length;x.length===w||(0,A.x)(x),++u){t=x[u].a
s=e.h(0,t)
p.k(0,t,v.b(s)?A.O(["__blobBase64__",C.uH.gCX().cv(s)],r,q):s)}return p},
bWY(d,e){var x,w,v,u,t,s,r,q="__blobBase64__",p=A.v(y.N,y.X)
for(v=d.b,u=v.length,t=y.G,s=0;s<v.length;v.length===u||(0,A.x)(v),++s){x=v[s]
w=e.h(0,x.a)
if(t.b(w)&&typeof w.h(0,q)=="string")try{J.aZ(p,x.a,C.uI.cv(A.bi(w.h(0,q))))}catch(r){v=d.a
v=B.d_("invalid_field_value","\u8868 "+v+" \u7684 "+x.a+" \u4e0d\u662f\u5408\u6cd5 BLOB",null,v)
throw A.e(v)}else J.aZ(p,x.a,w)}return p},
bH2(d,e){var x,w,v,u,t=A.b([],y.s)
for(x=d.b,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)t.push(x[v].a)
x=[]
for(w=B.bH1(d,e),u=w.length,v=0;v<w.length;w.length===u||(0,A.x)(w),++v)x.push(B.bH0(d,w[v]))
return A.y6(C.fM.cv(C.bf.cv(A.pn(B.h0(A.O(["table",d.a,"columns",t,"rows",x],y.N,y.X)),null,null))).a)},
bzL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.N(d,y.O)
C.n.fv(j,new B.axz())
x=[]
for(w=j.length,v=y.N,u=y.X,t=y.s,s=y.z,r=0;r<j.length;j.length===w||(0,A.x)(j),++r){q=j[r]
p=[]
o=A.N(q.b,s)
C.n.fv(o,new B.axA())
n=o.length
m=0
for(;m<o.length;o.length===n||(0,A.x)(o),++m){l=o[m]
p.push(A.O(["name",l.a,"affinity",l.b],v,u))}o=A.b([],t)
for(n=q.gzV(),k=n.length,m=0;m<n.length;n.length===k||(0,A.x)(n),++m)o.push(n[m].a)
x.push(A.O(["table",q.a,"columns",p,"primaryKey",o],v,u))}return A.y6(C.fM.cv(C.bf.cv(A.pn(B.h0(x),null,null))).a)},
bzK(d){var x,w,v,u,t,s,r=A.v(y.N,y.e)
for(x=d.length,w=0;w<x;++w){v=d[w]
r.k(0,v.a.a,v)}u=A.b([],y.x)
for(w=0;w<7;++w){v=r.P(0,D.yi[w])
if(v!=null)u.push(v)}x=r.$ti.i("bP<1>")
t=A.N(new A.bP(r,x),x.i("y.E"))
C.n.kS(t)
for(x=t.length,w=0;w<t.length;t.length===x||(0,A.x)(t),++w){s=r.h(0,t[w])
s.toString
u.push(s)}return u},
bH_(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="legacy_format",a0="\uff0c\u8bf7\u7ee7\u7eed\u4f7f\u7528\u65e7\u7248 JSON \u5bfc\u5165\u5165\u53e3",a1="integrity"
if(J.ec(a2))throw A.e(D.a4T)
x=null
try{x=C.aL.ww(a2,!1)}catch(t){w=A.R(t)
s=B.d_("invalid_encoding","\u5907\u4efd\u6587\u4ef6\u4e0d\u662f UTF-8 \u6587\u672c\uff1a"+A.h(w),e,e)
throw A.e(s)}v=null
try{v=C.ba.rp(x,e)}catch(t){u=A.R(t)
s=B.d_("invalid_json","\u5907\u4efd JSON \u65e0\u6cd5\u89e3\u6790\uff1a"+A.h(u),e,e)
throw A.e(s)}s=y.G
if(!s.b(v))throw A.e(D.a5_)
r=y.N
q=y.X
p=A.eI(v,r,q)
o=p.h(0,"format")
if(o==null){n=p.h(0,"version")
if(typeof n=="string"&&D.bGu.n(0,n))throw A.e(B.d_(d,"\u68c0\u6d4b\u5230\u65e7\u683c\u5f0f "+n+a0,e,e))
throw A.e(D.a4C)}if(!J.i(o,"backup-2")){if(typeof o=="string"&&D.a0M.n(0,o))throw A.e(B.d_(d,"\u68c0\u6d4b\u5230\u65e7\u683c\u5f0f "+o+a0,e,e))
throw A.e(B.d_("invalid_format","\u4e0d\u652f\u6301\u7684\u5907\u4efd\u683c\u5f0f\uff1a"+A.h(o),e,e))}m=p.h(0,"formatVersion")
if(!A.dS(m))throw A.e(D.a4Z)
if(m!==2)throw A.e(B.d_("unsupported_version","\u4e0d\u652f\u6301\u7684 backup-2 \u7248\u672c\uff1a"+A.h(m)+"\uff0c\u5f53\u524d\u53ea\u63a5\u53d7 2",e,e))
l=p.h(0,a1)
if(!s.b(l))throw A.e(D.a4U)
k=A.eI(l,r,q)
if(!J.i(k.h(0,"algorithm"),"sha256"))throw A.e(D.a4X)
j=k.h(0,"payloadSha256")
i=k.h(0,"payloadBytes")
if(typeof j!="string"||!A.dS(i)||i<0)throw A.e(D.a4H)
h=A.eI(p,r,q)
h.P(0,a1)
g=A.pn(B.h0(h),e,e)
f=A.y6(C.fM.cv(C.bf.cv(g)).a)
s=C.bf.cv(g)
if(f!==j||s.length!==i)throw A.e(D.a4A)
return B.bWX(h)},
bWX(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2="duplicate_table",a3="table",a4=b1.h(0,"backupId"),a5=b1.h(0,"createdAt"),a6=b1.h(0,"appVersion"),a7=b1.h(0,"schemaVersion"),a8=b1.h(0,"schemaFingerprint"),a9=b1.h(0,"schema"),b0=b1.h(0,"tables")
if(typeof a4!="string"||C.o.ce(a4).length===0)throw A.e(D.a4J)
if(typeof a5!="string")throw A.e(D.a52)
x=null
try{x=A.aC5(a5).xt()}catch(w){throw A.e(D.a4R)}if(typeof a6!="string")throw A.e(D.a4Y)
if(!A.dS(a7)||a7<0)throw A.e(D.a4S)
if(typeof a8!="string"||a8.length!==64)throw A.e(D.a50)
v=y.j
if(!v.b(a9)||!v.b(b0))throw A.e(D.a4L)
u=A.b([],y.k)
for(t=J.aF(a9);t.q();)u.push(B.bWZ(t.gL()))
t=y.N
s=A.v(t,y.O)
for(r=u.length,q=0;q<u.length;u.length===r||(0,A.x)(u),++q){p=u[q]
o=p.a
if(!s.W(o))s.k(0,o,p)
else throw A.e(B.d_(a2,"\u8868\u5b9a\u4e49\u91cd\u590d\uff1a"+o,a1,o))}if(B.bzL(u)!==a8)throw A.e(D.a4B)
n=A.b([],y.x)
m=A.az(t)
for(u=J.aF(b0),r=y.G;u.q();){l=u.gL()
if(!r.b(l)||typeof l.h(0,a3)!="string")throw A.e(D.a4G)
k=A.bi(l.h(0,a3))
if(!m.D(0,k))throw A.e(B.d_(a2,"\u6570\u636e\u8868\u91cd\u590d\uff1a"+k,a1,k))
p=s.P(0,k)
if(p==null)throw A.e(B.d_("unknown_table","\u6570\u636e\u8868\u6ca1\u6709 schema\uff1a"+k,a1,k))
n.push(B.bX_(l,p))}if(s.a!==0)throw A.e(B.d_("missing_table","schema \u4e2d\u58f0\u660e\u7684\u8868\u6ca1\u6709\u6570\u636e\uff1a"+s.gdh().cg(0,","),a1,a1))
j=b1.h(0,"inventory")
if(!r.b(j))throw A.e(D.a4N)
i=A.eI(j,t,y.X)
if(!J.i(i.h(0,"tableCount"),n.length)||!J.i(i.h(0,"totalRows"),C.n.h7(n,0,new B.axx(),y.S)))throw A.e(D.a4W)
h=i.h(0,"tables")
if(!v.b(h))throw A.e(D.a4D)
for(v=J.aF(h);v.q();){l=v.gL()
if(!r.b(l))throw A.e(D.a4K)
g=l.h(0,a3)
f=l.h(0,"rowCount")
u=n.length
q=0
for(;;){if(!(q<u)){e=a1
break}d=n[q]
if(d.a.a===g){e=d
break}++q}if(e==null||!J.i(f,e.b.length))throw A.e(B.d_("inventory_mismatch","\u6570\u636e\u6e05\u5355\u8868 "+A.h(g)+" \u884c\u6570\u4e0d\u4e00\u81f4",a1,a1))}a0=new B.Lz(a4,x,a6,a7,a8,A.ei(n,y.e))
B.bzM(a0)
return a0},
bzM(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="workers",j=null,i="ledger_id",h="records",g="worker_id",f="scheme_id",e="salary_paid",d="advances",a0="settings"
for(x=a1.f,w=x.length,v=0;v<w;++v)B.bX2(x[v])
u=B.bX0(a1.nk("ledgers"))
t=B.bX1(a1.nk("schemes"))
x=A.v(y.N,y.f)
w=a1.nk(k)
w=w==null?j:w.b
if(w==null)w=C.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
q=r.h(0,"id")
if(typeof q!="string"||q.length===0)A.W(B.d_("invalid_id","id \u4e3a\u7a7a",j,j))
x.k(0,q,r)}w=a1.nk(k)
w=w==null?j:w.b
if(w==null)w=C.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yH(k,r,i,p)}w=a1.nk(h)
w=w==null?j:w.b
if(w==null)w=C.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yH(h,r,i,p)
o=r.h(0,g)
o=typeof o=="string"?o:""
if(o.length!==0){n=x.h(0,o)
if(n!=null){m=n.h(0,i)
m=(typeof m=="string"?m:"")!==p}else m=!0
if(m)B.yH(h,r,g,o)}l=r.h(0,f)
l=A.dS(l)?l:0
if(l!==0&&!t.n(0,l))B.yH(h,r,f,""+l)}w=a1.nk(e)
w=w==null?j:w.b
if(w==null)w=C.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yH(e,r,i,p)}w=a1.nk(d)
w=w==null?j:w.b
if(w==null)w=C.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yH(d,r,i,p)
o=r.h(0,g)
o=typeof o=="string"?o:""
if(o.length!==0){n=x.h(0,o)
if(n!=null){m=n.h(0,i)
m=(typeof m=="string"?m:"")!==p}else m=!0
if(m)B.yH(d,r,g,o)}}x=a1.nk(a0)
x=x==null?j:x.b
if(x==null)x=C.cm
w=x.length
v=0
for(;v<w;++v){r=x[v]
if(J.i(r.h(0,"key"),"currentLedgerId")){q=r.h(0,"value")
q=typeof q=="string"?q:""
if(q.length!==0&&!u.n(0,q))B.yH(a0,r,"value",q)}}},
bX2(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3="invalid_id",a4=a7.a,a5=a4.gQt(),a6=A.jJ(a5,A.a2(a5).c)
a5=a4.a
x=D.W9.h(0,a5)
if(x!=null)for(w=x.length,v=0;v<w;++v){u=x[v]
if(!a6.n(0,u))throw A.e(B.d_("missing_primary_key","\u8868 "+a5+" \u7f3a\u5c11\u4e1a\u52a1\u4e3b\u952e\u5b57\u6bb5 "+u,null,a5))}w=a4.gzV()
t=new A.a0(w,new B.axP(),A.a2(w).i("a0<1,r>")).kg(0)
w=y.N
s=A.az(w)
for(r=a7.b,q=r.length,p=A.u(t),o=p.i("nP<1>"),p=p.c,n=y.X,m=a5==="records",l=a4.b,k=A.u(a6),j=k.i("nP<1>"),k=k.c,i=0;i<q;++i){h=r[i]
for(g=new A.nP(a6,a6.r,j),g.c=a6.e;g.q();){f=g.d
if(f==null)f=k.a(f)
if(!h.W(f))throw A.e(B.d_("missing_field","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u7f3a\u5c11\u5b57\u6bb5 "+f,i,a5))}for(g=J.aF(h.gdh());g.q();){f=g.gL()
if(!a6.n(0,f))throw A.e(B.d_("unknown_field","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u5b58\u5728\u672a\u77e5\u5b57\u6bb5 "+f,i,a5))}for(g=l.length,v=0;v<l.length;l.length===g||(0,A.x)(l),++v){e=l[v]
f=e.a
d=h.h(0,f)
B.bX3(a5,i,e,d)
if(e.e>0&&e.b==="TEXT")if(typeof d!="string"||C.o.ce(d).length===0)throw A.e(B.d_(a3,"\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u4e3b\u952e "+f+" \u4e3a\u7a7a",i,a5))}if(m){g=h.h(0,"id")
g=(typeof g=="string"?g:"").length===0}else g=!1
if(g)throw A.e(B.d_(a3,"\u8868 records \u7b2c "+(i+1)+" \u884c id \u4e3a\u7a7a",i,a5))
if(t.a===0)continue
g=A.v(w,n)
for(f=new A.nP(t,t.r,o),f.c=t.e;f.q();){a0=f.d
if(a0==null)a0=p.a(a0)
g.k(0,a0,h.h(0,a0))}g=B.h0(g)
a1=new A.ca("")
a2=new A.jm(a1,[],A.k6())
a2.jc(g)
g=a1.a
if(!s.D(0,g.charCodeAt(0)==0?g:g))throw A.e(B.d_("duplicate_primary_key","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u4e3b\u952e\u91cd\u590d",i,a5))}},
bX3(d,e,f,g){var x="invalid_field_value"
if(g==null){if(f.c||f.e>0)throw A.e(B.d_(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u80fd\u4e3a\u7a7a",e,d))
return}switch(f.b){case"INTEGER":if(!A.dS(g))throw A.e(B.d_(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6574\u6570",e,d))
break
case"REAL":if(typeof g!="number"||!isFinite(g))throw A.e(B.d_(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6709\u9650\u6570\u5b57",e,d))
break
case"TEXT":if(typeof g!="string")throw A.e(B.d_(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6587\u672c",e,d))
break
case"BLOB":if(!y.D.b(g)&&!y.L.b(g))throw A.e(B.d_(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u5b57\u8282\u6570\u636e",e,d))
break
case"NUMERIC":if(typeof g!="number")throw A.e(B.d_(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6570\u5b57",e,d))
break}},
bX0(d){var x,w,v,u=A.az(y.N),t=d==null?null:d.b
if(t==null)t=C.cm
x=t.length
w=0
for(;w<x;++w){v=t[w].h(0,"id")
if(typeof v!="string"||v.length===0)A.W(B.d_("invalid_id","id \u4e3a\u7a7a",null,null))
u.D(0,v)}return u},
bX1(d){var x,w,v,u=A.az(y.S),t=d==null?null:d.b
if(t==null)t=C.cm
x=t.length
w=0
for(;w<x;++w){v=t[w].h(0,"id")
u.D(0,A.dS(v)?v:0)}return u},
yH(d,e,f,g){throw A.e(B.d_("missing_relation","\u8868 "+d+" \u7684 "+f+" \u6307\u5411\u4e0d\u5b58\u5728\u7684\u5173\u8054\uff1a"+g,null,d))},
caO(d){return'"'+A.d4(d,'"','""')+'"'},
LB:function LB(d,e){this.a=d
this.b=e},
dU:function dU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
kC:function kC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
oa:function oa(d,e){this.a=d
this.b=e},
axN:function axN(){},
axO:function axO(){},
axM:function axM(){},
vu:function vu(d,e){this.a=d
this.b=e},
Lz:function Lz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
axw:function axw(){},
axy:function axy(){},
axB:function axB(d){this.a=d},
axz:function axz(){},
axA:function axA(){},
axx:function axx(){},
axP:function axP(){},
Nc:function Nc(d){this.a=d},
aDr:function aDr(){},
aDq:function aDq(){},
axC:function axC(d,e,f){this.a=d
this.b=e
this.c=f},
rE:function rE(){this.d=this.c=this.b=0},
LA:function LA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vt:function vt(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m},
a1o:function a1o(d,e){this.a=d
this.b=e},
axJ:function axJ(){},
axL:function axL(d){this.a=d},
axK:function axK(d){this.a=d},
axI:function axI(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
axH:function axH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
axF:function axF(){},
axG:function axG(){},
axE:function axE(){},
axD:function axD(d){this.a=d},
bYt(){return new A.aN(Date.now(),0,!1)}},D,I,K,L,M,F,E,N
J=c[1]
A=c[0]
C=c[2]
G=c[8]
H=c[18]
B=a.updateHolder(c[6],B)
D=c[17]
I=c[7]
K=c[21]
L=c[10]
M=c[16]
F=c[13]
E=c[19]
N=c[20]
B.F0.prototype={
ea(d){return!1}}
B.Yb.prototype={
H(){return"_RestoreUiMode."+this.b}}
B.vs.prototype={
a2(){return new B.Ud(M.OV,C.Wp,C.bh)}}
B.Ud.prototype={
aq(){this.aH()
this.tI()},
vD(){var x=0,w=A.p(y.n),v,u=this,t,s,r
var $async$vD=A.q(function(d,e){if(d===1)return A.m(e,w)
for(;;)switch(x){case 0:r=u.d
if(r!=null){v=r
x=1
break}u.a.toString
t=$.dl().gdw()
x=3
return A.c(t,$async$vD)
case 3:s=u.d=e
if(u.e==null){t=new B.Nc(s)
u.e=new B.axq(new B.a1o(t,B.bEk()),new B.aKo(t,B.bEk()))}if(u.f==null)u.f=new B.a1o(new B.Nc(s),B.bEk())
v=s
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$vD,w)},
tI(){var x=0,w=A.p(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$tI=A.q(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.c(s.vD(),$async$tI)
case 7:r=e
x=8
return A.c($.dl().m_(),$async$tI)
case 8:q=e
x=9
return A.c(s.GV(r),$async$tI)
case 9:p=e
if(s.c==null){x=1
break}s.G(new B.b2r(s,q,p))
u=2
x=6
break
case 4:u=3
m=t.pop()
o=A.R(m)
if(s.c==null){x=1
break}s.G(new B.b2s(s,o))
x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$tI,w)},
GV(d){return this.aY7(d)},
aY7(d){var x=0,w=A.p(y.i),v,u,t,s,r,q,p,o
var $async$GV=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:r=new B.Nc(d)
x=3
return A.c(r.xi(),$async$GV)
case 3:q=f
x=4
return A.c(r.pi(q),$async$GV)
case 4:p=f
o=A.v(y.N,y.S)
for(u=J.aF(q);u.q();){t=u.gL().a
s=p.h(0,t)
s=s==null?null:J.a1(s)
o.k(0,t,s==null?0:s)}v=o
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$GV,w)},
gWQ(){var x,w,v=this.Q
for(x=0;x<4;++x){w=v.h(0,C.yd[x])
if((w==null?0:w)>0)return!1}for(x=0;x<3;++x){w=v.h(0,D.PR[x])
if((w==null?0:w)>1)return!1}return!0},
gO4(){var x,w=this.as
if(w==null)return!1
x=w.a
if(x===D.hk||x===D.jp)return!1
return this.ay.length!==0},
ga9I(){var x=this,w=!1
if(!x.r)if(x.at!=null)if(x.as!=null)if(x.ch!=null)w=!x.gO4()||x.CW!=null
return w},
oo(d){var x=null,w=this.c
if(w==null)return
w.a9(y.V).f.cU(A.eL(x,x,x,x,x,C.I,x,A.w(d,x,x,x,x,x,x,x,x,x),x,C.e9,x,x,x,x,x,x,x,x,x,x))},
tC(){var x=0,w=A.p(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$tC=A.q(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.G(new B.b2h(r))
q=null
u=4
x=7
return A.c(r.vD(),$async$tC)
case 7:p=a3
x=8
return A.c(A.wz(),$async$tC)
case 8:o=a3
g=r.f
g.toString
x=9
return A.c(g.Ic(o.c,6),$async$tC)
case 9:n=a3
m=n.b9s()
l=new Uint8Array(A.by(C.bf.cv(m)))
g=new A.aN(Date.now(),0,!1).xt().mr()
g=A.d4(g,":","")
k=A.d4(g,".","")
j="\u8bb0\u5de5\u672c\u5168\u91cf\u5907\u4efd_backup-2_"+A.h(k)+"_"+n.a+".json"
r.a.toString
x=10
return A.c(A.DD(j,l,"application/json;charset=utf-8"),$async$tC)
case 10:f=a3
i=f
if(r.c==null){s=[1]
x=5
break}r.G(new B.b2i(r))
if(i==null){r.oo("\u5df2\u53d6\u6d88\u4fdd\u5b58\uff0c\u672a\u521b\u5efa\u5907\u4efd\u6587\u4ef6\u3002")
s=[1]
x=5
break}r.G(new B.b2j(r,j,l,n,i))
r.oo("\u5907\u4efd\u5df2\u4e0b\u8f7d\u5230\u6d4f\u89c8\u5668\u4e0b\u8f7d\u76ee\u5f55\uff0c\u8bf7\u53e6\u5b58\u4e00\u4efd\u5230\u7f51\u76d8\u6216\u76f8\u518c\u9644\u4ef6\u3002")
s=[1]
x=5
break
s.push(6)
x=5
break
case 4:u=3
d=t.pop()
h=A.R(d)
if(r.c==null){s=[1]
x=5
break}r.G(new B.b2k(r))
r.oo("\u521b\u5efa\u5907\u4efd\u5931\u8d25\uff1a"+A.h(h))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
a1=q!=null
if(a1){x=13
break}else a3=a1
x=14
break
case 13:x=15
return A.c(q.il(),$async$tC)
case 15:case 14:x=a3?11:12
break
case 11:u=17
x=20
return A.c(q.a1I(!0),$async$tC)
case 20:u=2
x=19
break
case 17:u=16
a0=t.pop()
x=19
break
case 16:x=2
break
case 19:case 12:x=s.pop()
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$tC,w)},
Nv(){var x=0,w=A.p(y.H),v,u=this
var $async$Nv=A.q(function(d,e){if(d===1)return A.m(e,w)
for(;;)switch(x){case 0:if(u.r){x=1
break}u.a.toString
x=3
return A.c(u.BD(),$async$Nv)
case 3:x=1
break
case 1:return A.n(v,w)}})
return A.o($async$Nv,w)},
BD(){var x=0,w=A.p(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$BD=A.q(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.G(new B.b2l(s))
u=4
x=7
return A.c($.bAF.bM().JW(C.PH,"\u9009\u62e9\u8bb0\u5de5\u672c\u5907\u4efd\u6587\u4ef6",C.Ep,!0),$async$BD)
case 7:r=e
if(r==null||J.ec(r.a)){if(s.c==null){x=1
break}s.G(new B.b2m(s))
s.oo("\u5df2\u53d6\u6d88\u9009\u62e9\uff0c\u672a\u8bfb\u53d6\u6216\u5199\u5165\u4efb\u4f55\u6570\u636e\u3002")
x=1
break}q=J.DM(r.a)
p=q.c
if(p==null){k=A.aA("\u6d4f\u89c8\u5668\u6ca1\u6709\u8fd4\u56de\u6587\u4ef6\u5185\u5bb9")
throw A.e(k)}x=8
return A.c(s.vD(),$async$BD)
case 8:x=9
return A.c(s.e.a36(p),$async$BD)
case 9:o=e
n=J.cZ(s.z,new B.b2n(),y.N).kg(0)
k=J.DQ(o.z,new B.b2o(n))
k=A.N(k,k.$ti.i("y.E"))
k.$flags=1
m=k
if(s.c==null){x=1
break}s.G(new B.b2p(s,p,q,o,m))
u=2
x=6
break
case 4:u=3
i=t.pop()
l=A.R(i)
if(s.c==null){x=1
break}s.G(new B.b2q(s))
s.oo("\u65e0\u6cd5\u8bc6\u522b\u8be5\u6587\u4ef6\uff1a"+A.h(l))
x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$BD,w)},
pS(){var x=0,w=A.p(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$pS=A.q(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=s.as
f=s.at
e=s.ch
if(s.r||g==null||f==null||e==null){x=1
break}if(s.gO4()&&s.CW==null){s.oo("\u8bf7\u5148\u9009\u62e9\u76ee\u6807\u8d26\u672c\u3002")
x=1
break}x=e===D.AX?3:4
break
case 3:x=5
return A.c(s.aHp(g),$async$pS)
case 5:if(a2!==!0){s.oo("\u5df2\u53d6\u6d88\u8986\u76d6\u6062\u590d\uff0c\u6570\u636e\u5e93\u672a\u6539\u52a8\u3002")
x=1
break}case 4:s.G(new B.b2v(s,e))
j=s.dy
x=j!=null?6:7
break
case 6:u=9
x=12
return A.c(s.vD(),$async$pS)
case 12:r=a2
j=s.e
j.toString
i=s.dy
i.toString
x=13
return A.c(j.Kd(i,6,s.aiU(e),s.CW),$async$pS)
case 13:q=a2
if(s.c==null){x=1
break}s.G(new B.b2w(s,q))
x=14
return A.c(s.pR(q),$async$pS)
case 14:if(s.c==null){x=1
break}s.oo(q.a?"\u6062\u590d\u5b8c\u6210\uff0c\u670d\u52a1\u5c42\u9010\u8868\u6838\u5bf9\u901a\u8fc7\u3002":"\u6062\u590d\u5931\u8d25\uff1a"+s.Xu(q))
u=2
x=11
break
case 9:u=8
d=t.pop()
p=A.R(d)
if(s.c==null){x=1
break}s.G(new B.b2x(s))
s.oo("\u6062\u590d\u5931\u8d25\uff1a"+A.h(p))
x=11
break
case 8:x=2
break
case 11:x=1
break
case 7:u=16
x=19
return A.c(s.vD(),$async$pS)
case 19:o=a2
x=20
return A.c(A.va(),$async$pS)
case 20:n=a2
m=A.h3(A.vb(n.a,"backup_snapshots"))
j=s.e
j.toString
x=21
return A.c(j.A8(6,f,s.aiU(e),m,s.CW),$async$pS)
case 21:l=a2
if(s.c==null){x=1
break}s.G(new B.b2y(s,l))
x=22
return A.c(s.pR(l),$async$pS)
case 22:if(s.c==null){x=1
break}if(l.a)s.oo("\u6062\u590d\u5b8c\u6210\uff0c\u670d\u52a1\u5c42\u9010\u8868\u6838\u5bf9\u901a\u8fc7\u3002")
else s.oo("\u6062\u590d\u5931\u8d25\uff1a"+s.Xu(l))
u=2
x=18
break
case 16:u=15
a0=t.pop()
k=A.R(a0)
if(s.c==null){x=1
break}s.G(new B.b2z(s))
s.oo("\u6062\u590d\u5931\u8d25\uff1a"+A.h(k))
x=18
break
case 15:x=2
break
case 18:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$pS,w)},
aiU(d){switch(d.a){case 0:return D.nK
case 1:return D.lj
case 2:return D.nL}},
pR(d){return this.aYL(d)},
aYL(d){var x=0,w=A.p(y.H),v,u=this,t,s,r,q
var $async$pR=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:x=!d.a?3:4
break
case 3:x=5
return A.c(u.tI(),$async$pR)
case 5:x=1
break
case 4:t=u.c
t.toString
s=A.aG(t,!1,y.C)
t=u.c
t.toString
r=A.aG(t,!1,y.c)
x=6
return A.c($.dl().m_(),$async$pR)
case 6:q=f
if(u.c==null){x=1
break}u.G(new B.b2t(u,q))
t=J.b1(q)
x=t.ga3(q)?7:8
break
case 7:x=9
return A.c(u.tI(),$async$pR)
case 9:x=1
break
case 8:x=!t.eT(q,new B.b2u(r.d))?10:12
break
case 10:x=13
return A.c(s.pz(t.gan(q).a),$async$pR)
case 13:x=14
return A.c(r.rO(t.gan(q).a),$async$pR)
case 14:x=11
break
case 12:x=15
return A.c(r.rZ(),$async$pR)
case 15:case 11:x=16
return A.c(u.tI(),$async$pR)
case 16:case 1:return A.n(v,w)}})
return A.o($async$pR,w)},
aHp(d){var x=this.c
x.toString
return A.lV(!0,new B.b2g(d),x,y.v)},
Xu(d){var x=d.w,w=d.x
if(w==null)w="\u672a\u77e5\u9519\u8bef"
switch(x){case"target_not_empty":return"\u76ee\u6807\u6570\u636e\u5e93\u4e0d\u662f\u7a7a\u5e93\uff0c\u4e0d\u80fd\u6267\u884c\u7a7a\u5e93\u6062\u590d\u3002\u8bf7\u6539\u7528\u5408\u5e76\u6062\u590d\u3002"
case"missing_relation":return"\u5907\u4efd\u8bb0\u5f55\u6307\u5411\u7684\u8d26\u672c\u4e0d\u5b58\u5728\uff0c\u8bf7\u9009\u62e9\u76ee\u6807\u8d26\u672c\u540e\u91cd\u8bd5\u3002"
case"snapshot_failed":return"\u6570\u636e\u5e93\u5feb\u7167\u521b\u5efa\u5931\u8d25\uff0c\u5df2\u505c\u6b62\u8986\u76d6\uff0c\u539f\u6570\u636e\u5e93\u672a\u66ff\u6362\u3002"
case"verification_failed":return"\u6062\u590d\u540e\u9010\u8868\u6838\u5bf9\u5931\u8d25\uff0c\u6570\u636e\u5e93\u4e8b\u52a1\u5df2\u56de\u6eda\u3002"
case"unsupported_format":case"unknown_format":return"\u6587\u4ef6\u683c\u5f0f\u65e0\u6cd5\u8bc6\u522b\u6216\u7248\u672c\u4e0d\u53d7\u652f\u6301\uff0c\u5df2\u62d2\u7edd\u5199\u5165\u3002"
case"checksum_mismatch":return"\u6587\u4ef6\u6821\u9a8c\u5931\u8d25\uff0c\u5df2\u62d2\u7edd\u5199\u5165\u3002"
default:return w+(x==null?"":"\uff08"+x+"\uff09")}},
F(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.l(d).ax.a===C.r?C.eU:C.eW,n=A.n2(p,p,p,!0,!0,A.l(d).ax.a===C.r?C.eU:C.eW,p,1,p,p,p,!1,p,!1,p,p,p,p,!0,p,p,p,C.Y,p,D.bPd,p,p,p,1,p,!0)
if(q.x)x=C.ho
else{x=q.c
x.toString
x=A.l(x)
w=$.bm
x=x.ax.a===C.r?A.m1(w.M(0.3),C.a1):w.M(0.12)
w=A.am(18)
v=q.c
v.toString
u=y.p
w=A.a5(p,A.ad(A.b([A.bc(D.agK,A.l(v).ax.b,p,20),C.cx,D.aeK],u),C.a7,C.v,C.x,0,p),C.B,p,p,new A.a7(x,p,p,w,p,p,C.P),p,p,p,C.jO,p,p,p)
x=F.m8(!q.r,16,!1,50,H.EP,"\u751f\u6210 backup-2 \u5e76\u9009\u62e9\u4fdd\u5b58\u4f4d\u7f6e",!1,q.gaHF(),E.hB,p)
v=q.Q.h(0,"records")
if(v==null)v=0
t=q.Q.h(0,"salary_paid")
if(t==null)t=0
s=J.a1(q.z)
r=q.c
r.toString
x=A.b([w,C.c7,new B.mT("\u521b\u5efa\u5168\u91cf\u5907\u4efd","backup-2 \xb7 \u5305\u542b 7 \u5f20\u4e1a\u52a1\u8868\uff1b\u4fdd\u5b58\u4f4d\u7f6e\u7531\u7cfb\u7edf\u6587\u4ef6\u9009\u62e9\u5668\u51b3\u5b9a\u3002",p,A.ag(A.b([x,C.bG,A.w("\u5f53\u524d\u5e93\uff1a"+v+" \u6761\u8bb0\u5de5\u8bb0\u5f55 \xb7 "+t+" \u6761\u5de5\u8d44\u5df2\u9886 \xb7 "+s+" \u4e2a\u8d26\u672c",p,p,p,p,p,A.F(p,p,A.l(r).ax.a===C.r?C.a4:C.M,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u),C.bC,p,C.v,C.x),p)],u)
w=q.cy
if(w!=null){v=q.c
v.toString
t=q.db
v=B.j0(v,"\u6587\u4ef6\u540d",t==null?A.lx(w.a,$.o5().a).gCt():t)
t=q.c
t.toString
t=B.j0(t,"\u683c\u5f0f","backup-2 \u5168\u91cf\u5907\u4efd")
s=q.c
s.toString
s=B.j0(s,"\u5927\u5c0f",B.bPy(w.b))
r=q.c
r.toString
w=A.b([v,t,s,B.j0(r,"SHA-256",w.c)],u)
v=q.dx
if(v!=null){t=q.c
t.toString
w.push(B.j0(t,"\u4fdd\u5b58\u4f4d\u7f6e",v))}w.push(C.ao)
v=q.c
v.toString
w.push(A.w("\u4fdd\u5b58\u6210\u529f\u3002\u6587\u4ef6\u4e3a\u660e\u6587 JSON\uff0c\u8bf7\u52ff\u4e0a\u4f20\u5230\u4e0d\u53ef\u4fe1\u4f4d\u7f6e\u3002",p,p,p,p,p,A.F(p,p,A.l(v).ax.a===C.r?C.a4:C.M,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
C.n.N(x,A.b([C.bG,new B.mT("\u5907\u4efd\u5df2\u4fdd\u5b58","\u6587\u4ef6\u540d\u3001\u683c\u5f0f\u3001\u5927\u5c0f\u4e0e\u6210\u529f\u72b6\u6001\u5982\u4e0b\u3002",C.bp,A.ag(w,C.a7,p,C.v,C.x),p)],u))}x.push(C.c7)
w=A.b([F.m8(!q.r,16,!1,50,D.agp,"\u9009\u62e9\u672c\u5730\u5907\u4efd\u6587\u4ef6",!1,q.gaRU(),E.oQ,p)],u)
v=q.ax
if(v!=null){t=q.c
t.toString
C.n.N(w,A.b([C.bG,A.w("\u5df2\u9009\uff1a"+v,p,2,C.aP,p,p,A.F(p,p,A.l(t).ax.a===C.r?C.a4:C.M,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u))}x.push(new B.mT("\u4ece\u6587\u4ef6\u5bfc\u5165","\u652f\u6301 backup-2\u3001backup-1\u3001auto-backup-1\u3001upgrade-backup\uff1b\u6309\u6587\u4ef6\u5b9e\u9645\u5185\u5bb9\u8bc6\u522b\uff0c\u4e0d\u4fe1\u4efb\u6269\u5c55\u540d\u3002",p,A.ag(w,C.bC,p,C.v,C.x),p))
w=q.as
if(w!=null){w=q.aEo(w)
v=q.as
v.toString
v=A.b([C.bG,w,C.c7,q.aER(v)],u)
if(q.gO4())C.n.N(v,A.b([C.c7,q.aFn()],u))
v.push(C.c7)
w=A.b([],u)
if(q.gWQ()&&q.ch===D.u9){t=q.c
t.toString
w.push(new A.ac(C.ox,A.w("\u7a7a\u5e93\u5224\u5b9a\u4e3a\u53ef\u6062\u590d\u3002\u5168\u65b0\u5b89\u88c5\u7684\u9ed8\u8ba4\u8d26\u672c/\u65b9\u6848/\u8bbe\u7f6e\u4e0d\u4f1a\u963b\u6321\u672c\u6b21\u7a7a\u5e93\u6062\u590d\uff0c\u4f46\u5b83\u4eec\u4e0d\u4f1a\u88ab\u5220\u9664\u3002",p,p,p,p,p,A.F(p,p,A.l(t).ax.a===C.r?C.a4:C.M,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p))}t=q.ch===D.AX
s=t?"\u786e\u8ba4\u5e76\u8986\u76d6\u6062\u590d":"\u5f00\u59cb\u6062\u590d"
r=t?N.wV:D.ag3
t=t?E.wC:E.hB
w.push(F.m8(q.ga9I(),16,!1,50,r,s,q.r,q.gaZk(),t,p))
if(!q.ga9I()){t=q.gO4()&&q.CW==null?"\u8bf7\u5148\u9009\u62e9\u76ee\u6807\u8d26\u672c\u3002":"\u8bf7\u5148\u9009\u62e9\u5907\u4efd\u6587\u4ef6\u5e76\u9009\u62e9\u6062\u590d\u6a21\u5f0f\u3002"
s=q.c
s.toString
w.push(new A.ac(D.adg,A.w(t,p,p,p,p,p,A.F(p,p,A.l(s).ax.a===C.r?C.a4:C.M,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p))}v.push(new B.mT("\u6267\u884c\u6062\u590d","\u6062\u590d\u671f\u95f4\u4f1a\u7981\u7528\u6309\u94ae\uff0c\u7ed3\u675f\u540e\u663e\u793a\u5b9e\u9645\u5199\u5165\u3001\u8df3\u8fc7\u3001\u51b2\u7a81\u548c\u5931\u8d25\u7edf\u8ba1\u3002",p,A.ag(w,C.bC,p,C.v,C.x),p))
C.n.N(x,v)}w=q.cx
if(w!=null)C.n.N(x,A.b([C.c7,q.aFd(w)],u))
w=q.y
if(w!=null){v=q.c
v.toString
C.n.N(x,A.b([C.c7,new B.mT("\u8bfb\u53d6\u5931\u8d25",p,C.aA,A.w(w,p,p,p,p,p,A.F(p,p,A.l(v).ax.fy,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p)],u))}if(q.r){w=q.w
C.n.N(x,A.b([C.c7,new B.mT("\u5904\u7406\u4e2d",w.length===0?"\u6b63\u5728\u5904\u7406\uff0c\u8bf7\u52ff\u91cd\u590d\u70b9\u51fb\u3002":w,p,D.aiV,p)],u))}x=A.qo(x,D.adV,p,C.b2,!1)}return A.jS(n,o,A.ib(!0,x,C.aK,!0),p,p)},
aEo(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=a1.Q,e=f.length===0?"\u65e0":new A.a0(f,new B.b26(),A.a2(f).i("a0<1,r>")).cg(0,"\u3001"),d=a1.as,a0=d.length===0?"\u65e0":new A.a0(d,new B.b27(),A.a2(d).i("a0<1,r>")).cg(0,"\u3001")
d=a1.z
x=J.b1(d)
w=x.ga3(d)?"\u6587\u4ef6\u672a\u63d0\u4f9b":x.cg(d,"\u3001")
d=h.c
d.toString
d=A.l(d)
x=h.c
x.toString
v=a1.a
u=D.yy.h(0,v)
x=B.j0(x,"\u8bc6\u522b\u683c\u5f0f",u==null?v.b:u)
v=h.c
v.toString
v=B.j0(v,"\u7248\u672c",a1.b)
u=h.c
u.toString
t=B.c9y(a1.e)
u=B.j0(u,"\u5907\u4efd\u65f6\u95f4",t)
t=h.c
t.toString
t=B.j0(t,"\u6587\u4ef6\u5927\u5c0f",B.bPy(a1.c))
s=h.c
s.toString
s=B.j0(s,"SHA-256",a1.d)
r=h.c
r.toString
r=B.j0(r,"\u5305\u542b\u8868",e)
q=h.c
q.toString
q=B.j0(q,"\u4e0d\u5305\u542b\u8868",a0)
p=h.c
p.toString
p=B.j0(p,"\u6e90\u8d26\u672c ID",w)
o=y.p
n=A.b([],o)
for(m=D.rG.ghg(),m=m.ga_(m),l=a1.y;m.q();){k=m.gL()
j=k.b
k=k.a
i=l.h(0,k)
if(i==null)i=0
n.push(new B.ajt(j,i,C.n.n(f,k),g))}f=A.b([x,v,u,t,s,r,q,p,C.bG,D.bPB,C.d8,A.mM(n,C.ev,g,6,6),C.bG],o)
C.n.N(f,h.aLr(a1))
return new B.mT("\u6587\u4ef6\u5185\u5bb9","\u5bfc\u5165\u524d\u786e\u8ba4\u6062\u590d\u8303\u56f4\uff0c\u907f\u514d\u8bef\u4ee5\u4e3a\u6240\u6709\u6570\u636e\u90fd\u4f1a\u8fd8\u539f\u3002",d.ax.b,A.ag(f,C.a7,g,C.v,C.x),g)},
aLr(d){var x,w,v,u,t,s,r,q,p="\u6587\u4ef6\u6ca1\u6709\u8d26\u672c\u8868\u3002\u82e5\u8bb0\u5f55\u6e90\u8d26\u672c\u4e0d\u5728\u5f53\u524d\u5e93\uff0c\u5fc5\u987b\u7531\u4f60\u9009\u62e9\u76ee\u6807\u8d26\u672c\uff1b\u6062\u590d\u540e\u8bb0\u5f55\u4f1a\u6302\u5230\u8be5\u8d26\u672c\u3002",o=null,n=A.b([],y.s)
switch(d.a.a){case 0:n.push("\u5168\u91cf\u683c\u5f0f\uff0c\u5305\u542b 7 \u5f20\u4e1a\u52a1\u8868\uff1b\u6062\u590d\u540e\u6309\u6587\u4ef6\u5185\u5bb9\u9010\u8868\u5199\u5165\u3002")
break
case 1:n.push("\u65e7\u7248\u624b\u5de5\u5bfc\u51fa\uff1a\u53ea\u542b\u8bb0\u5de5\u8bb0\u5f55\u4e0e\u5de5\u8d44\u5df2\u9886\u7684\u6d3b\u8dc3\u884c\uff0c\u4e0d\u542b\u8d26\u672c\u3001\u5de5\u4eba\u3001\u65b9\u6848\u3001\u8bbe\u7f6e\u3001\u9884\u652f\u3002")
n.push(p)
break
case 3:n.push("\u65e7\u7248\u5347\u7ea7\u5907\u4efd\uff1a\u53ea\u542b\u8bb0\u5de5\u8bb0\u5f55\u4e0e\u5de5\u8d44\u5df2\u9886\u7684\u6d3b\u8dc3\u884c\uff0c\u4e0d\u542b\u8d26\u672c\u3001\u5de5\u4eba\u3001\u65b9\u6848\u3001\u8bbe\u7f6e\u3001\u9884\u652f\u3002")
n.push(p)
break
case 2:n.push("\u65e7\u7248\u81ea\u52a8\u5907\u4efd\uff1a\u5305\u542b\u8d26\u672c\u57fa\u7840\u4fe1\u606f\u3001\u8bb0\u5de5\u8bb0\u5f55\u3001\u5de5\u8d44\u5df2\u9886\uff1b\u4e0d\u542b\u5de5\u4eba\u3001\u65b9\u6848\u3001\u8bbe\u7f6e\u3001\u9884\u652f\u3002")
n.push("\u82e5\u76ee\u6807\u5e93\u5df2\u5b58\u5728\u540c ID \u8d26\u672c\uff0c\u4e0d\u4f1a\u8986\u76d6\u5176\u540d\u79f0\u548c\u521b\u5efa\u65f6\u95f4\uff0c\u53ea\u8865\u9f50\u7f3a\u5931\u8d26\u672c\uff1b\u8d26\u672c\u5143\u6570\u636e\u5e76\u672a\u88ab\u5b8c\u6574\u8986\u76d6\u3002")
break}n.push("\u65e7\u683c\u5f0f\u53ea\u542b\u5bfc\u51fa\u65f6\u7684\u6d3b\u8dc3\u8bb0\u5f55\uff0c\u4e0d\u542b\u8f6f\u5220\u9664\u8bb0\u5f55\uff0c\u4e0d\u80fd\u6062\u590d\u5df2\u5220\u9664\u5185\u5bb9\u3002")
x=y.p
w=A.b([],x)
for(v=n.length,u=0;u<n.length;n.length===v||(0,A.x)(n),++u){t=n[u]
s=this.c
s.toString
r=A.bc(D.agJ,A.l(s).ax.a===C.r?C.a4:C.M,o,15)
q=this.c
q.toString
s=A.l(q).ax.a===C.r?C.a4:C.M
w.push(new A.ac(D.DB,A.ad(A.b([new A.ac(C.vM,r,o),C.bn,new A.i5(1,C.dS,A.w(t,o,o,o,o,o,new A.H(!0,s,o,o,o,o,12,o,o,o,o,o,1.5,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o)],x),C.a7,C.v,C.x,0,o),o))}return w},
aER(d){var x=this,w=x.gWQ()?"\u5f53\u524d\u5e93\u53ea\u6709\u9ed8\u8ba4\u8d26\u672c/\u65b9\u6848/\u8bbe\u7f6e\uff0c\u6ca1\u6709\u4e1a\u52a1\u8bb0\u5f55\uff1b\u6ee1\u8db3\u7a7a\u5e93\u6761\u4ef6\u3002":"\u5f53\u524d\u5e93\u5df2\u6709\u4e1a\u52a1\u6570\u636e\uff0c\u670d\u52a1\u5c42\u4f1a\u62d2\u7edd\u7a7a\u5e93\u6062\u590d\u3002",v=x.ch,u=!x.r
v=A.b([B.bOf(w,u,D.agF,new B.b2a(x),v===D.u9,"\u7a7a\u5e93\u6062\u590d"),B.bOf("\u540c\u952e\u540c\u5185\u5bb9\u8df3\u8fc7\uff1b\u540c\u952e\u4e0d\u540c\u5185\u5bb9\u62a5\u544a\u51b2\u7a81\u5e76\u8df3\u8fc7\uff0c\u4e0d\u8986\u76d6\u73b0\u6709\u884c\u3002",u,D.agL,new B.b2b(x),v===D.AW,"\u5408\u5e76\u6062\u590d")],y.p)
v.push(D.bBu)
return new B.mT("\u9009\u62e9\u6062\u590d\u6a21\u5f0f","\u4e09\u79cd\u6a21\u5f0f\u72ec\u7acb\u9009\u62e9\uff0c\u9ed8\u8ba4\u4e0d\u9009\u4e2d\uff1b\u4e0d\u4f1a\u81ea\u52a8\u9009\u62e9\u8986\u76d6\u3002",null,A.ag(v,C.z,null,C.v,C.x),null)},
aFn(){var x,w,v,u,t,s,r,q=this,p=null,o=C.n.cg(q.ay,"\u3001"),n=J.ec(q.z),m=q.c
if(n){m.toString
n=A.w("\u5f53\u524d\u5e93\u6ca1\u6709\u53ef\u7528\u8d26\u672c\uff0c\u65e0\u6cd5\u6062\u590d\u8be5\u6587\u4ef6\u3002\u8bf7\u5148\u521b\u5efa\u8d26\u672c\u3002",p,p,p,p,p,A.F(p,p,A.l(m).ax.fy,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)}else{m.toString
n=A.l(m).ax.a===C.r?C.a1:C.t
m=A.am(12)
x=q.c
x.toString
w=A.cA(A.l(x).ax.a===C.r?C.bJ:C.bx,1)
v=q.CW
u=A.b([],y.I)
for(x=J.aF(q.z),t=y.r;x.q();){s=x.gL()
r=s.a
u.push(new G.q4(r,A.w(s.b+"\uff08"+r+"\uff09",p,1,C.aP,p,p,p,p,p,p),C.fI,p,t))}x=q.r?p:new B.b2d(q)
m=A.a5(p,new B.F0(G.bIl(D.bP0,!0,u,x,v,y.N),p),C.B,p,p,new A.a7(n,p,w,m,p,p,C.P),p,p,p,K.DK,p,p,p)
w=q.c
w.toString
n=A.ag(A.b([m,C.ao,A.w("\u786e\u8ba4\u540e\uff0c\u6587\u4ef6\u5185\u8bb0\u5f55\u7684 ledger_id \u4f1a\u6620\u5c04\u5230\u4f60\u9009\u62e9\u7684\u8d26\u672c\uff1b\u4e0d\u4f1a\u81ea\u52a8\u9009\u7b2c\u4e00\u4e2a\u8d26\u672c\uff0c\u4e5f\u4e0d\u4f1a\u4f2a\u9020\u6e90\u8d26\u672c ID\u3002",p,p,p,p,p,A.F(p,p,A.l(w).ax.a===C.r?C.a4:C.M,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],y.p),C.bC,p,C.v,C.x)}return new B.mT("\u9009\u62e9\u76ee\u6807\u8d26\u672c","\u8be5\u65e7\u683c\u5f0f\u6ca1\u6709\u53ef\u7528\u6e90\u8d26\u672c "+o+"\u3002\u5fc5\u987b\u660e\u786e\u9009\u62e9\u76ee\u6807\u8d26\u672c\u540e\u624d\u80fd\u6062\u590d\u3002",C.bR,n,p)},
aFd(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=d.a,m=d.b,l=n?"\u6062\u590d\u7ed3\u679c":"\u6062\u590d\u672a\u5b8c\u6210",k=n?"\u670d\u52a1\u5c42\u5728\u4e8b\u52a1\u5185\u6267\u884c\u4e86\u9010\u8868\u6838\u5bf9\uff1b\u4e0b\u65b9\u4e3a\u5b9e\u9645\u7edf\u8ba1\u3002":"\u6570\u636e\u5e93\u72b6\u6001\u6309\u4e0b\u65b9\u8bf4\u660e\u5904\u7406\u3002",j=n?C.bp:C.aA,i=p.c
i.toString
i=B.j0(i,"\u72b6\u6001",n?"\u6210\u529f":"\u5931\u8d25\uff1a"+p.Xu(d))
x=p.c
x.toString
if(m==null)w="\u672a\u77e5\uff08\u672a\u8bc6\u522b\uff09"
else{w=D.yy.h(0,m)
if(w==null)w=m.b}w=B.j0(x,"\u683c\u5f0f",w)
x=p.c
x.toString
x=B.j0(x,"\u6a21\u5f0f",p.aTs(d.c))
v=p.c
v.toString
v=B.j0(v,"\u5b9e\u9645\u5199\u5165",""+d.d+" \u884c")
u=p.c
u.toString
u=B.j0(u,"\u76f8\u540c\u8df3\u8fc7",""+d.e+" \u884c")
t=p.c
t.toString
s=y.p
t=A.b([i,w,x,v,u,B.j0(t,"\u51b2\u7a81\u8df3\u8fc7",""+d.f+" \u884c")],s)
i=d.r
if(i!=null){x=p.c
x.toString
t.push(B.j0(x,"\u5feb\u7167",i))}i=d.z
if(i.gd3(i)){x=A.b([C.bG,D.bQv,C.d8],s)
for(i=i.ghg(),i=i.ga_(i);i.q();){w=i.gL()
v=w.a
u=D.rG.h(0,v)
v=u==null?v:u
w=w.b
u=w.b
r=w.c
w=w.d
q=p.c
q.toString
q=A.l(q).ax.a===C.r?C.a4:C.M
x.push(new A.ac(D.acV,A.w(v+"\uff1a\u5199\u5165 "+u+" \xb7 \u76f8\u540c "+r+" \xb7 \u51b2\u7a81 "+w,o,o,o,o,o,new A.H(!0,q,o,o,o,o,12,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o))}C.n.N(t,x)}if(!n){i=d.w==="snapshot_failed"?"\u5feb\u7167\u672a\u521b\u5efa\u6210\u529f\uff0c\u8986\u76d6\u672a\u6267\u884c\uff0c\u539f\u6570\u636e\u5e93\u4fdd\u6301\u4e0d\u53d8\u3002":"\u6062\u590d\u670d\u52a1\u5728\u4e8b\u52a1\u5185\u5931\u8d25\uff0c\u6570\u636e\u5e93\u5df2\u56de\u6eda\uff1b\u82e5\u4e3a\u8986\u76d6\u6a21\u5f0f\uff0c\u5df2\u521b\u5efa\u7684\u5feb\u7167\u4f1a\u4fdd\u7559\u3002"
x=p.c
x.toString
C.n.N(t,A.b([C.ao,A.w(i,o,o,o,o,o,A.F(o,o,A.l(x).ax.a===C.r?C.a4:C.M,o,o,o,o,o,o,o,o,12,o,o,o,o,1.5,!0,o,o,o,o,o,o,o,o),o,o,o)],s))}i=d.y
if(i.length!==0){i=C.n.cg(i,"\uff1b")
x=p.c
x.toString
C.n.N(t,A.b([C.ao,A.w("\u95ee\u9898\u660e\u7ec6\uff1a"+i,o,o,o,o,o,A.F(o,o,A.l(x).ax.a===C.r?C.a4:C.M,o,o,o,o,o,o,o,o,12,o,o,o,o,1.5,!0,o,o,o,o,o,o,o,o),o,o,o)],s))}return new B.mT(l,k,j,A.ag(t,C.a7,o,C.v,C.x),o)},
aTs(d){switch(d.a){case 0:return"\u7a7a\u5e93\u6062\u590d"
case 1:return"\u5408\u5e76\u6062\u590d"
case 2:return"\u8986\u76d6\u6062\u590d"}}}
B.mT.prototype={
F(d){var x,w,v,u=this,t=null,s=A.l(d).ax.a===C.r?C.a1:C.t,r=A.am(18),q=u.e,p=q==null
if(p)x=A.l(d).ax.a===C.r?C.bJ:C.bx
else x=q.M(0.35)
x=A.cA(x,1)
w=y.p
v=A.b([],w)
if(!p)C.n.N(v,A.b([A.a5(t,t,C.B,t,t,new A.a7(q,t,t,A.am(2),t,t,C.P),t,18,t,t,t,t,4),C.aJ],w))
v.push(A.aY(A.w(u.c,t,t,t,t,t,A.F(t,t,A.l(d).ax.a===C.r?C.t:C.a1,t,t,t,t,t,t,t,t,16,t,t,C.a_,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),1))
q=A.b([A.ad(v,C.z,C.v,C.x,0,t)],w)
p=u.d
if(p!=null)C.n.N(q,A.b([C.bu,A.w(p,t,t,t,t,t,A.F(t,t,A.l(d).ax.a===C.r?C.a4:C.M,t,t,t,t,t,t,t,t,12,t,t,t,t,1.45,!0,t,t,t,t,t,t,t,t),t,t,t)],w))
q.push(C.b0)
q.push(u.f)
return A.a5(t,A.ag(q,C.a7,t,C.v,C.x),C.B,t,t,new A.a7(s,t,x,r,t,t,C.P),t,t,t,C.cP,t,t,t)}}
B.an6.prototype={
F(d){var x,w,v,u,t,s,r,q=this,p=null,o=A.l(d).ax.b,n=q.r?q.w:p,m=A.am(12),l=q.f
if(l)x=o.M(0.08)
else x=A.l(d).ax.a===C.r?C.a1:C.t
w=A.am(12)
if(l)v=o
else v=A.l(d).ax.a===C.r?C.bJ:C.bx
v=A.cA(v,l?1.4:1)
if(l)u=o
else u=A.l(d).ax.a===C.r?C.a4:C.M
u=A.bc(q.e,u,p,20)
t=A.l(d).ax.a===C.r?C.t:C.a1
t=A.w(q.c,p,p,p,p,p,A.F(p,p,t,p,p,p,p,p,p,p,p,14,p,p,C.a_,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=y.p
t=A.aY(A.ag(A.b([t,C.fE,A.w(q.d,p,p,p,p,p,A.F(p,p,A.l(d).ax.a===C.r?C.a4:C.M,p,p,p,p,p,p,p,p,12,p,p,p,p,1.45,!0,p,p,p,p,p,p,p,p),p,p,p)],s),C.a7,p,C.v,C.x),1)
r=l?D.agM:D.agN
if(l)l=o
else l=A.l(d).ax.a===C.r?C.a4:C.M
return new A.ac(C.ox,A.hj(!1,m,!0,A.a5(p,A.ad(A.b([u,C.cx,t,C.aJ,A.bc(r,l,p,20)],s),C.a7,C.v,C.x,0,p),C.B,p,p,new A.a7(x,p,v,w,p,p,C.P),p,p,p,C.lQ,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,n,p,p,p,p,p,p,p),p)}}
B.ajt.prototype={
F(d){var x,w,v,u=null,t=this.e
if(t){x=A.l(d)
w=$.bm
x=x.ax.a===C.r?A.m1(w.M(0.3),C.a1):w.M(0.12)}else x=A.l(d).ax.a===C.r?C.a1:C.t
w=A.am(7)
v=A.cA(A.l(d).ax.a===C.r?C.bJ:C.bx,1)
if(t)t=A.l(d).ax.a===C.r?C.t:C.a1
else t=A.l(d).ax.a===C.r?C.a4:C.M
return A.a5(u,A.w(this.c+" "+this.d,u,u,u,u,u,A.F(u,u,t,u,u,u,u,u,u,u,u,11,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),C.B,u,u,new A.a7(x,u,v,w,u,u,C.P),u,u,u,D.aeB,u,u,u)}}
B.vq.prototype={
H(){return"BackupFileFormat."+this.b}}
B.hu.prototype={
j(d){var x,w,v=this,u=v.c
u=u==null?"":", table="+u
x=v.d
x=x==null?"":", field="+x
w=v.e
w=w==null?"":", row="+A.h(w)
return"BackupImportException("+v.a+u+x+w+"): "+v.b},
$ibq:1}
B.fI.prototype={
fU(){var x,w=this,v=A.v(y.N,y.X)
v.k(0,"code",w.a)
x=w.b
if(x!=null)v.k(0,"table",x)
x=w.c
if(x!=null)v.k(0,"field",x)
x=w.d
if(x!=null)v.k(0,"rowIndex",x)
v.k(0,"message",w.e)
x=w.f
if(x.gd3(x))v.k(0,"details",x)
return v},
j(d){var x,w=this,v=w.b
if(v==null)v=""
else{x=w.c
x=x==null?"":"."+x
x=" ["+v+x+"]"
v=x}x=w.d
x=x==null?"":" row="+A.h(x)
return w.a+v+x+": "+w.e}}
B.Ly.prototype={}
B.vr.prototype={}
B.axq.prototype={
a36(d){return this.bcD(d)},
bcD(d){var x=0,w=A.p(y.Q),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a36=A.q(function(e,a0){if(e===1)return A.m(a0,w)
for(;;)switch(x){case 0:h=A.y6(C.fM.cv(d).a)
g=u.Mu(d)
f=u.X4(g)
if(f===D.hk){t=B.bH_(d)
s=J.a1(d)
r=t.nk("records")
r=r==null?null:r.b.length
if(r==null)r=0
t.nk("ledgers")
q=t.nk("salary_paid")
q=q==null?null:q.b.length
if(q==null)q=0
p=A.v(y.N,y.S)
for(o=t.f,n=o.length,m=0;m<n;++m){l=o[m]
p.k(0,l.a.a,l.b.length)}k=B.cbm(t)
j=y.s
i=A.b([],j)
for(m=0;m<n;++m)i.push(o[m].a.a)
o=A.b([],j)
for(n=new A.dY(g,g.r,g.e);n.q();)o.push(n.d)
v=new B.Ly(f,"formatVersion=2",s,h,t.b,r,q,p,k,i,C.bh)
x=1
break}v=B.bBh(g,f,J.a1(d),h).bis()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$a36,w)},
MA(d){return this.aJ0(d)},
aJ0(d){var x=0,w=A.p(y.a),v,u=this
var $async$MA=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.BT(d),$async$MA)
case 3:v=u.X4(u.Mu(f))
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$MA,w)},
A8(d,e,f,g,h){return this.bhQ(d,e,f,g,h)},
bhQ(d,e,f,g,a0){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$A8=A.q(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:i=null
u=4
x=7
return A.c(s.MA(e),$async$A8)
case 7:i=a2
x=i===D.hk?8:9
break
case 8:x=10
return A.c(s.b.Ke(d,e,f,g),$async$A8)
case 10:r=a2
k=s.aco(r)
v=k
x=1
break
case 9:x=11
return A.c(s.BT(e),$async$A8)
case 11:q=a2
p=s.Mu(q)
o=B.bBh(p,i,J.a1(q),A.y6(C.fM.cv(q).a))
x=12
return A.c(s.c.xn(o,f,g,a0),$async$A8)
case 12:k=a2
v=k
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
k=A.R(h)
if(k instanceof B.hu){n=k
v=s.G1(n,f,i)
x=1
break}else if(k instanceof B.dU){m=k
v=s.ac1(m,f,i)
x=1
break}else{l=k
k=i
v=s.G1(new B.hu("restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+A.h(l),null,null,null),f,k)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$A8,w)},
Kd(d,e,f,g){return this.bhN(d,e,f,g)},
bhN(d,e,f,g){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Kd=A.q(function(h,a0){if(h===1){t.push(a0)
x=u}for(;;)switch(x){case 0:j=null
u=4
r=s.Mu(d)
j=s.X4(r)
x=j===D.hk?7:8
break
case 7:x=9
return A.c(s.b.TF(d,e,f),$async$Kd)
case 9:q=a0
l=s.aco(q)
v=l
x=1
break
case 8:p=B.bBh(r,j,d.length,A.y6(C.fM.cv(d).a))
x=10
return A.c(s.c.xn(p,f,null,g),$async$Kd)
case 10:l=a0
v=l
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
l=A.R(i)
if(l instanceof B.hu){o=l
v=s.G1(o,f,j)
x=1
break}else if(l instanceof B.dU){n=l
v=s.ac1(n,f,j)
x=1
break}else{m=l
l=j
v=s.G1(new B.hu("restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+A.h(m),null,null,null),f,l)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Kd,w)},
ac1(d,e,f){return this.G1(new B.hu(d.a,d.b,d.c,null,d.d),e,f)},
aco(d){var x,w,v,u,t,s=A.b([],y.F)
for(x=d.y,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v){u=x[v]
t=u.c
s.push(new B.fI(t,u.a,null,u.b,"backup-2 \u51b2\u7a81\uff1a"+t,u.e))}return new B.vr(d.a,D.hk,d.b,d.d,d.e,d.f,d.r,d.w,d.x,s,d.z)},
G1(d,e,f){var x=d.a,w=d.b
return new B.vr(!1,f,e,0,0,0,null,x,w,A.b([new B.fI(x,d.c,d.d,d.e,w,D.hQ)],y.F),D.kr)},
BT(d){return this.aY5(d)},
aY5(d){var x=0,w=A.p(y.L),v
var $async$BT=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:v=A.hi(d)
x=2
return A.c(v.il(),$async$BT)
case 2:if(!f)throw A.e(D.a4w)
x=3
return A.c(v.mn(0),$async$BT)
case 3:return A.n(null,w)}})
return A.o($async$BT,w)},
Mu(d){var x,w,v,u,t,s=null,r=null
try{r=C.aL.ww(d,!1)}catch(u){x=A.R(u)
t=B.dn("invalid_encoding","\u5907\u4efd\u6587\u4ef6\u4e0d\u662f UTF-8 \u6587\u672c\uff1a"+A.h(x),s,s,s)
throw A.e(t)}w=null
try{w=C.ba.rp(r,s)}catch(u){v=A.R(u)
t=B.dn("invalid_json","\u5907\u4efd JSON \u65e0\u6cd5\u89e3\u6790\uff1a"+A.h(v),s,s,s)
throw A.e(t)}if(!y.G.b(w))throw A.e(D.a4o)
return A.eI(w,y.N,y.X)},
X4(d){var x,w=null,v="unknown_format",u=d.h(0,"format")
if(u!=null){if(typeof u!="string"||C.o.ce(u).length===0)throw A.e(D.a4v)
if(u==="backup-2"){if(d.W("version"))throw A.e(D.a4t)
return D.hk}if(D.a0M.n(0,u))throw A.e(B.dn("format_conflict","\u65e7\u683c\u5f0f\u4e0d\u5e94\u4f7f\u7528 format \u5b57\u6bb5\uff1a"+u+"\uff1b\u62d2\u7edd\u6309 format \u731c\u6d4b",w,w,w))
throw A.e(B.dn(v,"\u4e0d\u652f\u6301\u7684\u5907\u4efd\u683c\u5f0f\u6807\u8bc6\uff1a"+u,w,w,w))}x=d.h(0,"version")
if(typeof x=="string")switch(x){case"backup-1":return D.uz
case"auto-backup-1":return D.jp
case"upgrade-backup":return D.uA
default:throw A.e(B.dn(v,"\u4e0d\u652f\u6301\u7684\u5907\u4efd\u7248\u672c\u6807\u8bc6\uff1a"+x,w,w,w))}if(d.W("backupVersion"))throw A.e(D.a4n)
throw A.e(D.a4p)}}
B.aKl.prototype={
bis(){var x=this,w=x.a,v=A.oi(x.c,0,!1),u=x.f.length,t=x.r.length,s=A.O(["records",u,"salary_paid",t,"ledgers",x.e.length,"workers",0,"schemes",0,"settings",0,"advances",0],y.N,y.S),r=new B.aKn(x).$0(),q=x.gaRq(),p=A.b([],y.s)
if(w!==D.jp)p.push("ledgers")
p.push("workers")
p.push("schemes")
p.push("settings")
p.push("advances")
return new B.Ly(w,x.b,x.x,x.y,new A.aN(v,0,!1),u,t,s,r,q,p)},
gaRq(){switch(this.a.a){case 1:var x=D.Qo
break
case 3:x=D.Qo
break
case 2:x=D.bjH
break
case 0:x=C.bh
break
default:x=null}return x}}
B.aKo.prototype={
xn(d,e,f,g){return this.bhP(d,e,f,g)},
bhP(b3,b4,b5,b6){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$xn=A.q(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1={}
b1.a=null
u=4
a4=s.a
x=7
return A.c(a4.xi(),$async$xn)
case 7:r=b8
a5=y.N
q=A.v(a5,y.O)
for(a6=J.aF(r);a6.q();){p=a6.gL()
J.aZ(q,p.a,p)}o=q
s.ZS(o,"records",D.n1.gp(D.n1))
s.ZS(o,"salary_paid",D.kN.gp(D.kN))
s.ZS(o,"ledgers",D.zu.gp(D.zu))
q=J.A(o,"records").gQt()
a7=A.jJ(q,A.a2(q).c)
a8=D.n1.hx(a7)
a9=a7.hx(D.n1)
if(a8.gd3(a8)||a9.gd3(a9))A.W(B.dn("schema_mismatch","records \u8868\u7ed3\u6784\u4e0d\u5339\u914d\uff1b\u7f3a\u5c11 "+a8.cg(0,",")+"\uff0c\u591a\u51fa "+a9.cg(0,","),null,null,"records"))
q=J.A(o,"salary_paid").gQt()
a7=A.jJ(q,A.a2(q).c)
if(a7.a!==D.kN.gp(D.kN)||!a7.a1i(D.kN))A.W(D.a4s)
q=J.A(o,"ledgers").gQt()
a7=A.jJ(q,A.a2(q).c)
if(a7.a!==3||!a7.a1i(A.d5(["id","name","created_at"],a5)))A.W(D.a4x)
x=8
return A.c(a4.pi(r),$async$xn)
case 8:n=b8
m=s.NR(J.A(n,"ledgers"))
l=A.az(a5)
for(q=J.aF(m);q.q();){k=q.gL()
if(typeof J.A(k,"id")=="string"){a6=J.A(k,"id")
a6.toString
J.ce(l,A.bi(a6))}}j=l
if(b6!=null&&b6.length!==0&&!J.fZ(j,b6)){q=B.dn("missing_relation","\u6307\u5b9a\u7684\u76ee\u6807\u8d26\u672c\u4e0d\u5b58\u5728\uff1a"+b6,"id",null,"ledgers")
throw A.e(q)}q=J.A(o,"records")
q.toString
s.VU("records",q,J.A(n,"records"))
q=J.A(o,"salary_paid")
q.toString
s.VU("salary_paid",q,J.A(n,"salary_paid"))
q=J.A(o,"ledgers")
q.toString
s.VU("ledgers",q,J.A(n,"ledgers"))
if(b4===D.nK&&s.aRa(n))throw A.e(D.a4y)
x=b4===D.nL?9:10
break
case 9:if(b5==null)throw A.e(D.a4q)
x=11
return A.c(b5.lH(!0),$async$xn)
case 11:case 10:q=A.N(b3.w,y.q)
i=q
h=i
g=s.aXb(b3,n,b4,h)
f=A.h7(j,a5)
q=g.a
J.yn(f,new A.bP(q,A.u(q).i("bP<1>")))
e=f
f=J.A(o,"records")
f.toString
d=s.aXc(b3,f,e,b6,n,h)
f=J.A(o,"salary_paid")
f.toString
a0=s.aXd(b3,f,e,b6,h)
a1=A.cm()
x=12
return A.c(a4.a.Ag(new B.aKu(b1,s,r,n,g,h,d,b4,a0,a1,b3),y.P),$async$xn)
case 12:a4=a1.bF()
v=a4
x=1
break
u=2
x=6
break
case 4:u=3
b2=t.pop()
q=A.R(b2)
if(q instanceof B.hu){a2=q
v=new B.vr(!1,b3.a,b4,0,0,0,b1.a,a2.a,a2.b,A.b([new B.fI(a2.a,a2.c,a2.d,a2.e,a2.b,D.hQ)],y.F),D.kr)
x=1
break}else{a3=q
q=b1.a
l=A.h(a3)
i=A.b([new B.fI("restore_failed",null,null,null,A.h(a3),D.hQ)],y.F)
v=new B.vr(!1,b3.a,b4,0,0,0,q,"restore_failed","\u65e7\u683c\u5f0f\u6062\u590d\u5931\u8d25\uff1a"+l,i,D.kr)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$xn,w)},
ZS(d,e,f){var x,w=null,v="schema_mismatch",u=d.h(0,e)
if(u==null)throw A.e(B.dn(v,"\u76ee\u6807\u5e93\u7f3a\u5c11\u8868 "+e,w,w,e))
x=u.b.length
if(x!==f)throw A.e(B.dn(v,"\u76ee\u6807\u5e93 "+e+" \u5217\u6570\u4e3a "+x+"\uff0c\u671f\u671b "+f,w,w,e))},
VU(d,e,f){var x,w,v,u=A.az(y.N),t=f==null?C.cm:f
for(x=J.b1(t),w=0;w<x.gp(t);++w){v=this.aZD(d,e,x.h(t,w))
if(!u.D(0,v))throw A.e(B.dn("target_duplicate_key","\u76ee\u6807\u5e93 "+d+" \u5b58\u5728\u91cd\u590d\u4e1a\u52a1\u4e3b\u952e\uff1a"+v,null,w,d))}},
aRa(d){var x,w,v
for(x=["records","salary_paid","workers","advances"],w=0;w<4;++w){v=d.h(0,x[w])
v=v==null?null:J.h_(v)
if(v===!0)return!0}return!1},
aXb(d,e,f,a0){var x,w,v,u,t,s,r,q,p,o,n="id",m="createdAt",l=y.N,k=y.f,j=A.v(l,k),i=A.v(l,k),h=A.b([],y.F),g=new B.bdi(j,i,h)
if(d.a!==D.jp)return g
k=A.v(l,k)
for(x=J.aF(this.NR(e.h(0,"ledgers")));x.q();){w=x.gL()
if(typeof w.h(0,n)=="string"){v=w.h(0,n)
v.toString
k.k(0,A.bi(v),w)}}for(x=d.e,w=y.X,v=d.c,u=0;u<x.length;++u){t=x[u]
s=t.h(0,n)
s.toString
A.bi(s)
r=A.bi(t.h(0,"name"))
q=B.bwP(t.h(0,m),m)
p=A.O(["id",s,"name",r,"created_at",q==null?v:q],l,w)
o=k.h(0,s)
if(o!=null)if(this.a_3(p,o))i.k(0,s,p)
else h.push(new B.fI("same_key_different_data","ledgers",n,u,"\u76ee\u6807\u5e93\u5df2\u6709\u540c id \u8d26\u672c\u4f46\u540d\u79f0/\u521b\u5efa\u65f6\u95f4\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.O(["existing",o,"incoming",p],l,w)))
else{j.k(0,s,p)
k.k(0,s,p)}}return g},
aXc(b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2="id",a3="deleted_at",a4="ledger_id",a5="records",a6="worker_id",a7="dangling_relation",a8="scheme_id",a9=y.S,b0=A.v(a9,y.f),b1=y.N,b2=A.az(b1)
for(x=J.aF(a1.NR(b7.h(0,"workers")));x.q();){w=x.gL()
if(typeof w.h(0,a2)=="string"){v=w.h(0,a2)
v.toString
v=A.bi(v).length!==0}else v=!1
if(v){w=w.h(0,a2)
w.toString
b2.D(0,A.bi(w))}}x=A.az(a9)
for(w=J.aF(a1.NR(b7.h(0,"schemes")));w.q();){v=w.gL()
if(typeof v.h(0,a2)=="number"){v=v.h(0,a2)
v.toString
x.D(0,C.i.B(A.hI(v)))}}u=A.v(b1,a9)
t=A.v(b1,a9)
for(a9=b3.f,w=y.X,v=b6!=null,s=b4.b,r=b3.c,q=0;q<a9.length;++q){p=a9[q]
o=p.h(0,a2)
o.toString
A.bi(o)
n=A.v(b1,w)
for(m=s.length,l=0;l<s.length;s.length===m||(0,A.x)(s),++l){k=s[l]
j=k.a
if(p.W(j)&&p.h(0,j)!=null)n.k(0,j,a1.Wv(p.h(0,j),k))
else{n.k(0,j,a1.Wv(a1.agi(j,r),k))
if(k.c||j==="updated_at"||j==="created_at"){i=u.h(0,j)
u.k(0,j,(i==null?0:i)+1)
t.cT(j,new B.aKq(q))}}}if(typeof n.h(0,a3)=="number"){m=n.h(0,a3)
m.toString
m=C.i.B(A.hI(m))<=0}else m=!1
if(m)n.k(0,a3,null)
if(typeof p.h(0,a4)=="string"){m=p.h(0,a4)
m.toString
A.bi(m)
h=m}else h=""
m=h.length===0
if(!m&&b5.n(0,h))g=h
else if(v&&b6.length!==0&&b5.n(0,b6)){b8.push(new B.fI("ledger_remapped",a5,a4,q,"\u8bb0\u5f55\u539f ledger_id \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u6309\u663e\u5f0f\u76ee\u6807\u8d26\u672c\u6620\u5c04",A.O(["from",h,"to",b6],b1,w)))
g=b6}else if(m&&b5.a===1){f=b5.e
if(f==null)A.W(A.aA("No elements"))
g=f.a
b8.push(new B.fI("ledger_fallback_sole",a5,a4,q,"\u8bb0\u5f55\u7f3a\u5c11 ledger_id\uff0c\u76ee\u6807\u5e93\u4ec5\u6709\u4e00\u4e2a\u8d26\u672c\uff0c\u6309\u8be5\u8d26\u672c\u6062\u590d",A.O(["to",g],b1,w)))}else throw A.e(B.dn("missing_relation","\u8bb0\u5f55 "+o+" \u7684 ledger_id="+h+" \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u4e14\u672a\u63d0\u4f9b\u6709\u6548 targetLedgerId",a4,q,a5))
n.k(0,a4,g)
e=A.b0(n.h(0,a6))
if(e==null)e=""
if(e.length!==0&&!b2.n(0,e)){b8.push(new B.fI(a7,a5,a6,q,"\u65e7\u683c\u5f0f\u4e0d\u542b workers \u8868\uff0c\u8bb0\u5f55\u7684 worker_id \u5728\u76ee\u6807\u5e93\u65e0\u5bf9\u5e94\u5de5\u4eba\uff1b\u5df2\u6e05\u7a7a\uff0c\u907f\u514d\u4ea7\u751f\u60ac\u7a7a\u5916\u952e",A.O(["worker_id",e,"action","cleared"],b1,w)))
n.k(0,a6,"")}o=A.cK(n.h(0,a8))
d=o==null?null:C.i.B(o)
if(d==null)d=0
if(d!==0&&!x.n(0,d)){b8.push(new B.fI(a7,a5,a8,q,"\u65e7\u683c\u5f0f\u4e0d\u542b schemes \u8868\uff0c\u8bb0\u5f55\u7684 scheme_id \u5728\u76ee\u6807\u5e93\u65e0\u5bf9\u5e94\u65b9\u6848\uff1b\u5df2\u91cd\u7f6e\u4e3a 0\uff0c\u907f\u514d\u4ea7\u751f\u60ac\u7a7a\u5916\u952e",A.O(["scheme_id",d,"action","reset_zero"],b1,w)))
n.k(0,a8,0)}if(n.h(0,a3)!=null)b8.push(new B.fI("soft_deleted_row_preserved",a5,a3,q,"\u6e90\u6587\u4ef6\u5305\u542b\u8f6f\u5220\u9664\u8bb0\u5f55\uff0c\u5df2\u4fdd\u7559 deleted_at \u539f\u503c",A.O(["deleted_at",n.h(0,a3)],b1,w)))
b0.k(0,q,n)}for(a9=new A.dw(u,u.$ti.i("dw<1,2>")).ga_(0);a9.q();){a0=a9.d
b2=a0.a
b8.push(new B.fI("legacy_default_applied",a5,b2,t.h(0,b2),"records \u7f3a\u5c11 "+b2+"\uff0c\u6309\u65e7\u7248 WorkRecord.fromMap \u517c\u5bb9\u89c4\u5219\u4f7f\u7528\u9ed8\u8ba4\u503c",A.O(["affectedRows",a0.b,"default",a1.agi(b2,r)],b1,w)))}return new B.bkP(b0)},
agi(d,e){if(D.We.W(d))return D.We.h(0,d)
if(D.Wc.W(d))return D.Wc.h(0,d)
if(D.Ws.W(d))return D.Ws.h(0,d)
switch(d){case"updated_at":case"created_at":return e
default:return null}},
aXd(a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="ledger_id",a0="salary_paid",a1="period_label",a2="paid_date",a3="created_at",a4="updated_at",a5=y.S,a6=A.v(a5,y.f),a7=y.N,a8=A.v(a7,a5)
for(a5=a9.r,x=b0.b,w=y.X,v=b2!=null,u=a9.c,t=0;t<a5.length;++t){s=a5[t]
r=s.h(0,"period_key")
r.toString
A.bi(r)
if(typeof s.h(0,d)=="string"){q=s.h(0,d)
q.toString
A.bi(q)
p=q}else p=""
q=p.length===0
if(!q&&b1.n(0,p))o=p
else if(v&&b2.length!==0&&b1.n(0,b2)){b3.push(new B.fI("ledger_remapped",a0,d,t,"\u5de5\u8d44\u5df2\u9886\u8bb0\u5f55\u7684 ledger_id \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u6309\u663e\u5f0f\u76ee\u6807\u8d26\u672c\u6620\u5c04",A.O(["from",p,"to",b2],a7,w)))
o=b2}else if(q&&b1.a===1){n=b1.e
if(n==null)A.W(A.aA("No elements"))
o=n.a
b3.push(new B.fI("ledger_fallback_sole",a0,d,t,"\u5de5\u8d44\u5df2\u9886\u8bb0\u5f55\u7f3a\u5c11 ledger_id\uff0c\u76ee\u6807\u5e93\u4ec5\u6709\u4e00\u4e2a\u8d26\u672c\uff0c\u6309\u8be5\u8d26\u672c\u6062\u590d",A.O(["to",o],a7,w)))}else throw A.e(B.dn("missing_relation","salaryPaid \u7684 ledger_id="+p+" \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728",d,t,a0))
if(typeof s.h(0,a1)=="string"){q=s.h(0,a1)
q.toString
A.bi(q)}else q=""
m=B.caI(s.h(0,"amount_snapshot"))
if(m==null)m=0
if(typeof s.h(0,a2)=="string"){l=s.h(0,a2)
l.toString
A.bi(l)}else l=""
k=B.bwP(s.h(0,a3),a3)
if(k==null)k=u
j=B.bwP(s.h(0,a4),a4)
i=A.O(["ledger_id",o,"period_key",r,"period_label",q,"amount_snapshot",m,"paid_date",l,"created_at",k,"updated_at",j==null?u:j],a7,w)
for(r=["period_label","amount_snapshot","paid_date","created_at","updated_at"],h=0;h<5;++h){g=r[h]
if(!s.W(g)||s.h(0,g)==null){q=a8.h(0,g)
a8.k(0,g,(q==null?0:q)+1)}}r=A.v(a7,w)
for(q=x.length,h=0;h<x.length;x.length===q||(0,A.x)(x),++h){f=x[h]
m=f.a
r.k(0,m,this.Wv(i.h(0,m),f))}a6.k(0,t,r)}for(a5=new A.dw(a8,a8.$ti.i("dw<1,2>")).ga_(0);a5.q();){e=a5.d
x=e.a
b3.push(new B.fI("legacy_default_applied",a0,x,null,"salaryPaid \u7f3a\u5c11 "+x+"\uff0c\u6309\u65e7\u7248\u5bfc\u5165\u89c4\u5219\u4f7f\u7528\u9ed8\u8ba4\u503c",A.O(["affectedRows",e.b],a7,w)))}return new B.bmm(a6)},
Wv(d,e){var x,w=null,v="invalid_type"
if(d==null){if(e.c){x=e.a
throw A.e(B.dn("missing_field","\u5b57\u6bb5 "+x+" \u4e0d\u5141\u8bb8\u4e3a\u7a7a",x,w,w))}return w}switch(e.b){case"INTEGER":if(A.hJ(d))return d?1:0
if(typeof d=="number"){x=C.i.B(d)
if(d!==x){x=e.a
throw A.e(B.dn(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6574\u6570",x,w,w))}return x}x=e.a
throw A.e(B.dn(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6574\u6570",x,w,w))
case"REAL":if(typeof d=="number")return d
x=e.a
throw A.e(B.dn(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6570\u5b57",x,w,w))
case"TEXT":if(typeof d=="string")return d
if(typeof d=="number"||A.hJ(d))return J.cc(d)
x=e.a
throw A.e(B.dn(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6587\u672c",x,w,w))
case"BLOB":if(y.L.b(d))return d
x=e.a
throw A.e(B.dn(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u4e8c\u8fdb\u5236",x,w,w))
default:return d}},
aDk(d,e,f,g){var x,w,v,u=d.h(0,"ledgers")
u.toString
for(x=e.a,x=new A.dH(x,x.r,x.e);x.q();){u.push(x.d);++f.b}for(u=e.b,u=new A.dH(u,u.r,u.e);u.q();)++f.c
for(u=e.c,x=u.length,w=0;w<u.length;u.length===x||(0,A.x)(u),++w){v=u[w];++f.d
g.push(v)}},
aDn(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l="records",k="ledger_id",j="id",i=d.h(0,l)
i.toString
x=g===D.nL
if(x&&e.a.a!==0){w=A.az(y.N)
for(v=e.a,v=new A.dH(v,v.r,v.e);v.q();){u=v.d
if(typeof u.h(0,k)=="string"){u=u.h(0,k)
u.toString
w.D(0,A.bi(u))}}v=A.b([],y.d)
for(u=i.length,t=0;t<i.length;i.length===u||(0,A.x)(i),++t){s=i[t]
if(!w.n(0,s.h(0,k)))v.push(s)}C.n.a1(i)
C.n.N(i,v)}w=y.N
v=A.v(w,y.f)
for(u=i.length,t=0;t<i.length;i.length===u||(0,A.x)(i),++t){s=i[t]
if(typeof s.h(0,j)=="string"){r=s.h(0,j)
r.toString
v.k(0,A.bi(r),s)}}for(u=e.a,u=new A.dw(u,A.u(u).i("dw<1,2>")).ga_(0),r=g===D.lj,q=y.X;u.q();){p=u.d
o=p.a
s=p.b
n=s.h(0,j)
n.toString
A.bi(n)
m=v.h(0,n)
if(m!=null){if(r){if(this.a_3(s,m))++f.c
else{++f.d
h.push(new B.fI("same_key_different_data",l,j,o,"\u76ee\u6807\u5e93\u5df2\u6709\u540c id \u8bb0\u5f55\u4f46\u5b57\u6bb5\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.O(["existing",m,"incoming",s],w,q)))}continue}if(x)throw A.e(B.dn("duplicate_primary_key","\u8986\u76d6\u6062\u590d\u65f6\u8bb0\u5f55 "+n+" \u4ecd\u5b58\u5728\u4e8e\u672a\u88ab\u6e05\u7406\u7684\u8d26\u672c\uff0c\u62d2\u7edd\u91cd\u590d\u4e3b\u952e",j,o,l))}i.push(s)
v.k(0,n,s);++f.b}},
aDo(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="salary_paid",j="ledger_id",i="period_key",h=d.h(0,k),g=y.N,f=A.v(g,y.f)
for(x=h.length,w=y.X,v=0;v<h.length;h.length===x||(0,A.x)(h),++v){u=h[v]
t=B.h0(A.O(["ledger_id",u.h(0,j),"period_key",u.h(0,i)],g,w))
s=new A.ca("")
r=new A.jm(s,[],A.k6())
r.jc(t)
t=s.a
f.k(0,t.charCodeAt(0)==0?t:t,u)}for(x=e.a,x=new A.dw(x,A.u(x).i("dw<1,2>")).ga_(0),q=h.$flags|0,t=a1===D.lj;x.q();){p=x.d
o=p.a
u=p.b
n=B.h0(A.O(["ledger_id",u.h(0,j),"period_key",u.h(0,i)],g,w))
s=new A.ca("")
r=new A.jm(s,[],A.k6())
r.jc(n)
n=s.a
m=n.charCodeAt(0)==0?n:n
l=f.h(0,m)
if(l!=null){if(this.a_3(u,l)){++a0.c
continue}if(t){++a0.d
a2.push(new B.fI("same_key_different_data",k,null,o,"\u76ee\u6807\u5e93\u5df2\u6709\u540c\u8d26\u672c\u540c\u6708\u4efd\u5de5\u8d44\u5df2\u9886\u6807\u8bb0\u4f46\u5185\u5bb9\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.O(["key",m,"existing",l,"incoming",u],g,w)))
continue}q&1&&A.d(h,16)
C.n.ZL(h,new B.aKp(this,m),!0)}h.push(u)
f.k(0,m,u);++a0.b}},
aG9(d,e,f,g){var x,w
if(g.h(0,d).b>0)return!0
x=e.h(0,d)
w=this.Ba(x==null?C.cm:x)
x=f.h(0,d)
return!this.a_6(w,this.Ba(x==null?C.cm:x))},
GX(d,e){return this.aYz(d,e)},
aYz(d,e){var x=0,w=A.p(y.H),v=this,u,t,s
var $async$GX=A.q(function(f,g){if(f===1)return A.m(g,w)
for(;;)switch(x){case 0:s=v.a
x=2
return A.c(s.Ip(d),$async$GX)
case 2:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}x=6
return A.c(s.Dp(d,e[t]),$async$GX)
case 6:case 4:e.length===u||(0,A.x)(e),++t
x=3
break
case 5:return A.n(null,w)}})
return A.o($async$GX,w)},
aZD(d,e,f){var x,w,v,u,t
if(d==="salary_paid")return this.ah1(f)
if(d==="records")return"id:"+A.h(f.h(0,"id"))
if(d==="ledgers")return"id:"+A.h(f.h(0,"id"))
x=e.gzV()
w=A.v(y.N,y.X)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.x)(x),++u){t=x[u].a
w.k(0,t,f.h(0,t))}return A.pn(B.h0(w),null,null)},
ah1(d){return A.pn(B.h0(A.O(["ledger_id",d.h(0,"ledger_id"),"period_key",d.h(0,"period_key")],y.N,y.X)),null,null)},
a_3(d,e){var x,w,v,u,t,s,r,q=A.h7(d.gdh(),y.N)
q.N(0,e.gdh())
for(q=A.cY(q,q.r,A.u(q).c),x=y.L,w=q.$ti.c;q.q();){v=q.d
if(v==null)v=w.a(v)
u=d.h(0,v)
t=e.h(0,v)
if(typeof u=="number"&&typeof t=="number"){if(u!==t)return!1}else if(x.b(u)&&x.b(t)){v=J.b1(u)
s=J.b1(t)
if(v.gp(u)!==s.gp(t))return!1
for(r=0;r<v.gp(u);++r)if(v.h(u,r)!==s.h(t,r))return!1}else if(!J.i(u,t))return!1}return!0},
Ba(d){var x,w,v,u,t=A.b([],y.s)
for(x=J.aF(d);x.q();){w=B.h0(x.gL())
v=new A.ca("")
u=new A.jm(v,[],A.k6())
u.jc(w)
w=v.a
t.push(w.charCodeAt(0)==0?w:w)}return t},
a_6(d,e){var x,w,v,u,t,s,r,q=d.length
if(q!==e.length)return!1
x=y.N
w=y.S
v=A.v(x,w)
u=A.v(x,w)
for(t=0;t<d.length;d.length===q||(0,A.x)(d),++t){s=d[t]
x=v.h(0,s)
v.k(0,s,(x==null?0:x)+1)}for(q=e.length,t=0;t<e.length;e.length===q||(0,A.x)(e),++t){s=e[t]
x=u.h(0,s)
u.k(0,s,(x==null?0:x)+1)}if(v.a!==u.a)return!1
for(q=new A.dw(v,v.$ti.i("dw<1,2>")).ga_(0);q.q();){r=q.d
if(u.h(0,r.a)!==r.b)return!1}return!0},
NR(d){return d==null?C.cm:d}}
B.bdi.prototype={}
B.bkP.prototype={}
B.bmm.prototype={}
B.LB.prototype={
H(){return"BackupV2RestoreMode."+this.b}}
B.dU.prototype={
j(d){var x,w=this,v=w.c
v=v==null?"":", table="+v
x=w.d
x=x==null?"":", row="+A.h(x)
return"BackupV2Exception("+w.a+v+x+"): "+w.b},
$ibq:1}
B.kC.prototype={
fU(){var x=this
return A.O(["name",x.a,"affinity",x.b,"notNull",x.c,"defaultValue",x.d,"primaryKeyOrder",x.e],y.N,y.X)}}
B.oa.prototype={
gQt(){var x,w,v,u=A.b([],y.s)
for(x=this.b,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)u.push(x[v].a)
return u},
gzV(){var x,w,v,u,t=this,s=t.b,r=A.a2(s).i("b9<1>"),q=A.N(new A.b9(s,new B.axN(),r),r.i("y.E"))
C.n.fv(q,new B.axO())
if(q.length!==0)return q
x=D.W9.h(0,t.a)
if(x==null||x.length===0)return q
s=A.b([],y.T)
for(r=x.length,w=0;w<r;++w){v=x[w]
if(t.a1a(v)!=null){u=t.a1a(v)
u.toString
s.push(u)}}return s},
a1a(d){var x,w,v,u
for(x=this.b,w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
fU(){var x,w,v,u,t,s,r=[]
for(x=this.b,w=x.length,v=y.N,u=y.X,t=0;t<x.length;x.length===w||(0,A.x)(x),++t){s=x[t]
r.push(A.O(["name",s.a,"affinity",s.b,"notNull",s.c,"defaultValue",s.d,"primaryKeyOrder",s.e],v,u))}return A.O(["table",this.a,"columns",r],v,u)}}
B.vu.prototype={
fU(){var x,w,v,u=this.a,t=this.b,s=B.bH2(u,t),r=[]
for(x=B.bH1(u,t),w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)r.push(B.bH0(u,x[v]))
return A.O(["table",u.a,"rowCount",t.length,"checksum",s,"rows",r],y.N,y.X)}}
B.Lz.prototype={
nk(d){var x,w,v,u
for(x=this.f,w=x.length,v=0;v<w;++v){u=x[v]
if(u.a.a===d)return u}return null},
gasj(){return C.n.h7(this.f,0,new B.axw(),y.S)},
biA(){var x,w,v,u,t,s,r,q,p,o=this,n=B.bzK(o.f),m=[]
for(x=n.length,w=0;w<n.length;n.length===x||(0,A.x)(n),++w)m.push(n[w].a.fU())
x=o.b.xt().mr()
v=n.length
u=o.gasj()
t=[]
for(s=n.length,r=y.N,q=y.X,w=0;w<n.length;n.length===s||(0,A.x)(n),++w){p=n[w]
t.push(A.O(["table",p.a.a,"rowCount",p.b.length],r,q))}v=A.O(["tableCount",v,"totalRows",u,"tables",t],r,q)
u=[]
for(t=n.length,w=0;w<n.length;n.length===t||(0,A.x)(n),++w)u.push(n[w].fU())
return A.O(["format","backup-2","formatVersion",2,"backupId",o.a,"createdAt",x,"appVersion",o.c,"schemaVersion",o.d,"schemaFingerprint",o.e,"inventory",v,"schema",m,"tables",u],r,q)},
b9s(){var x,w,v,u,t,s
B.bzM(this)
x=this.biA()
w=A.pn(B.h0(x),null,null)
v=C.bf.cv(w)
u=y.N
t=y.X
s=A.O(["algorithm","sha256","payloadSha256",A.y6(C.fM.cv(C.bf.cv(w)).a),"payloadBytes",v.length],u,t)
t=A.qm(x,u,t)
t.k(0,"integrity",s)
return A.pn(t,null,"  ")}}
B.Nc.prototype={
xi(){var x=0,w=A.p(y.A),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$xi=A.q(function(d,a0){if(d===1)return A.m(a0,w)
for(;;)switch(x){case 0:g=u.a
x=3
return A.c(g.jk("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name").fI(),$async$xi)
case 3:f=a0
e=A.b([],y.k)
t=J.aF(f),s=y.E,r=y.T
case 4:if(!t.q()){x=5
break}q=t.gL().a.h(0,"name")
if(typeof q!="string"||q.length===0){x=4
break}p=new A.zc("PRAGMA table_info("+("'"+A.d4(q,"'","''")+"'")+")",C.mp,g)
x=6
return A.c(p.Xx(p.YP()).bz(p.gYQ(),s),$async$xi)
case 6:o=a0
n=A.b([],r)
for(p=J.aF(o);p.q();){m=p.gL().a
l=m.h(0,"name")
if(typeof l!="string")continue
k=u.aD3(m.h(0,"type"))
j=A.e4(m.h(0,"notnull"))
if(j==null)j=0
i=m.h(0,"dflt_value")
h=A.e4(m.h(0,"pk"))
if(h==null)h=0
n.push(new B.kC(l,k,j!==0,i,h))}if(n.length===0){x=4
break}e.push(new B.oa(q,n))
x=4
break
case 5:v=e
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$xi,w)},
pi(d){return this.bgP(d)},
bgP(d){var x=0,w=A.p(y.U),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$pi=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:i=y.N
h=A.v(i,y.J)
t=J.aF(d),s=y.X,r=y.E,q=y.d,p=u.a
case 3:if(!t.q()){x=4
break}o=t.gL()
n=o.gzV()
m=n.length===0?"":" ORDER BY "+new A.a0(n,new B.aDr(),A.a2(n).i("a0<1,r>")).cg(0,",")
o=o.a
l=new A.zc("SELECT * FROM "+('"'+A.d4(o,'"','""')+'"')+m,C.mp,p)
x=5
return A.c(l.Xx(l.YP()).bz(l.gYQ(),r),$async$pi)
case 5:k=f
l=A.b([],q)
for(j=J.aF(k);j.q();)l.push(A.eI(j.gL().a,i,s))
h.k(0,o,l)
x=3
break
case 4:v=h
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$pi,w)},
Ip(d){return this.b8h(d)},
b8h(d){var x=0,w=A.p(y.H),v=this
var $async$Ip=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:x=2
return A.c(v.a.kw("DELETE FROM "+('"'+A.d4(d,'"','""')+'"')),$async$Ip)
case 2:return A.n(null,w)}})
return A.o($async$Ip,w)},
Dp(d,e){return this.bcA(d,e)},
bcA(d,e){var x=0,w=A.p(y.H),v=this,u,t,s,r,q,p,o,n
var $async$Dp=A.q(function(f,g){if(f===1)return A.m(g,w)
for(;;)switch(x){case 0:q=J.rz(e.gdh())
p=A.d4(d,'"','""')
o=A.a2(q).i("a0<1,r>")
n=new A.a0(q,B.cc8(),o).cg(0,",")
o=new A.a0(q,new B.aDq(),o).cg(0,",")
u=A.b([],y.h)
for(t=q.length,s=y._,r=0;r<q.length;q.length===t||(0,A.x)(q),++r)u.push(new A.ap(e.h(0,q[r]),null,s))
x=2
return A.c(v.a.CL("INSERT INTO "+('"'+p+'"')+" ("+n+") VALUES ("+o+")",u),$async$Dp)
case 2:return A.n(null,w)}})
return A.o($async$Dp,w)},
aD3(d){var x=typeof d=="string"?d:"",w=x.toUpperCase()
if(C.o.n(w,"INT"))return"INTEGER"
if(C.o.n(w,"CHAR")||C.o.n(w,"CLOB")||C.o.n(w,"TEXT"))return"TEXT"
if(C.o.n(w,"BLOB")||w.length===0)return"BLOB"
if(C.o.n(w,"REAL")||C.o.n(w,"FLOA")||C.o.n(w,"DOUB"))return"REAL"
return"NUMERIC"}}
B.axC.prototype={}
B.rE.prototype={}
B.LA.prototype={}
B.vt.prototype={}
B.a1o.prototype={
Ic(d,e){return this.b7J(d,e)},
b7J(d,e){var x=0,w=A.p(y.g),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ic=A.q(function(a0,a1){if(a0===1)return A.m(a1,w)
for(;;)switch(x){case 0:g=u.a
x=3
return A.c(g.xi(),$async$Ic)
case 3:f=a1
if(J.ec(f))throw A.e(D.a4M)
x=4
return A.c(g.pi(f),$async$Ic)
case 4:t=a1
g=A.N(f,y.O)
C.n.fv(g,new B.axJ())
s=C.dQ.lY()
r=u.b.$0()
q=B.bzL(g)
p=A.b([],y.x)
for(o=g.length,n=y.f,m=y.d,l=0;l<g.length;g.length===o||(0,A.x)(g),++l){k=g[l]
j=t.h(0,k.a)
i=A.fu(j==null?A.b([],m):j,!1,n)
i.$flags=3
p.push(new B.vu(k,i))}h=new B.Lz(s,r,d,e,q,A.ei(p,y.e))
B.bzM(h)
v=h
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$Ic,w)},
Ke(d,e,f,g){return this.bhR(d,e,f,g)},
bhR(d,e,f,g){var x=0,w=A.p(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Ke=A.q(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:m={}
m.a=null
u=4
x=7
return A.c(s.GU(e),$async$Ke)
case 7:r=i
x=8
return A.c(s.yo(r,d,f,g,new B.axL(m)),$async$Ke)
case 8:o=i
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.R(l)
if(o instanceof B.dU){q=o
v=s.a94(q,f,m.a)
x=1
break}else{p=o
m=m.a
o=A.h(p)
v=new B.vt(!1,f,0,0,0,m,"restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+o,D.r8,D.kr)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Ke,w)},
TF(d,e,f){return this.bhO(d,e,f)},
bhO(d,e,f){var x=0,w=A.p(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$TF=A.q(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m={}
m.a=null
u=4
r=B.bH_(d)
x=7
return A.c(s.yo(r,e,f,null,new B.axK(m)),$async$TF)
case 7:o=h
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.R(l)
if(o instanceof B.dU){q=o
v=s.a94(q,f,m.a)
x=1
break}else{p=o
m=m.a
o=A.h(p)
v=new B.vt(!1,f,0,0,0,m,"restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+o,D.r8,D.kr)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$TF,w)},
a94(d,e,f){return new B.vt(!1,e,0,0,0,f,d.a,d.b,D.r8,D.kr)},
yo(d,e,f,g,h){return this.aZm(d,e,f,g,h)},
aZm(d,e,f,g,h){var x=0,w=A.p(y.y),v,u=this,t,s,r,q,p,o,n,m
var $async$yo=A.q(function(i,j){if(i===1)return A.m(j,w)
for(;;)switch(x){case 0:m=d.d
if(m>e)throw A.e(B.d_("unsupported_schema_version","\u5907\u4efd schemaVersion="+m+"\uff0c\u5f53\u524d\u4ec5\u652f\u6301\u5230 "+e,null,null))
m=u.a
x=3
return A.c(m.xi(),$async$yo)
case 3:t=j
if(B.bzL(t)!==d.e)throw A.e(D.a4Q)
s=A.v(y.N,y.O)
for(r=J.aF(t);r.q();){q=r.gL()
s.k(0,q.a,q)}for(r=d.f,q=r.length,p=0;p<q;++p){o=r[p].a.a
if(!s.W(o))throw A.e(B.d_("schema_mismatch","\u5f53\u524d\u6570\u636e\u5e93\u7f3a\u5c11\u8868\uff1a"+o,null,o))}if(s.a!==q)throw A.e(D.a4F)
x=4
return A.c(m.pi(t),$async$yo)
case 4:n=j
if(f===D.nK&&u.a95(n))throw A.e(D.Bg)
x=f===D.nL?5:6
break
case 5:if(g==null)throw A.e(D.a4P)
x=7
return A.c(g.lH(!0),$async$yo)
case 7:case 6:if(f===D.lj){v=u.M3(d,t,null)
x=1
break}v=u.OC(d,t,f,null)
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$yo,w)},
OC(d,e,f,g){return this.aYW(d,e,f,g)},
aYW(d,e,f,g){var x=0,w=A.p(y.y),v,u=this,t
var $async$OC=A.q(function(h,i){if(h===1)return A.m(i,w)
for(;;)switch(x){case 0:t=A.cm()
x=3
return A.c(u.a.a.Ag(new B.axI(u,f,e,d,t,g),y.P),$async$OC)
case 3:v=t.bF()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$OC,w)},
M3(d,e,f){return this.aTk(d,e,f)},
aTk(d,e,f){var x=0,w=A.p(y.y),v,u=this,t
var $async$M3=A.q(function(g,h){if(g===1)return A.m(h,w)
for(;;)switch(x){case 0:t=A.cm()
x=3
return A.c(u.a.a.Ag(new B.axH(u,e,d,t,f),y.P),$async$M3)
case 3:v=t.bF()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$M3,w)},
GU(d){return this.aY3(d)},
aY3(d){var x=0,w=A.p(y.g),v
var $async$GU=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:v=A.hi(d)
x=2
return A.c(v.il(),$async$GU)
case 2:if(!f)throw A.e(D.a4V)
x=3
return A.c(v.mn(0),$async$GU)
case 3:return A.n(null,w)}})
return A.o($async$GU,w)},
a95(d){var x,w
for(x=0;x<4;++x){w=d.h(0,C.yd[x])
w=w==null?null:J.h_(w)
if(w===!0)return!0}for(x=0;x<3;++x){w=d.h(0,D.PR[x])
w=w==null?null:J.a1(w)
if((w==null?0:w)>1)return!0}return!1},
aIU(d){var x,w,v,u,t,s,r,q=y.N,p=A.az(q)
for(x=d.f,w=x.length,v=0;v<w;++v)p.D(0,x[v].a.a)
u=A.b([],y.s)
x=y.o
t=A.N(new A.cX(D.yi,x),x.i("ao.E"))
for(x=t.length,v=0;v<t.length;t.length===x||(0,A.x)(t),++v){s=t[v]
if(p.n(0,s))u.push(s)}q=p.hx(A.jJ(D.yi,q))
r=A.N(q,A.u(q).c)
C.n.fv(r,new B.axE())
C.n.wZ(u,0,r)
return u},
aDO(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=A.b([],y.K),m=new B.axD(n)
if(d==="workers"||d==="records"||d==="advances"||d==="salary_paid")m.$2("ledgers",e.h(0,"ledger_id"))
x=d==="records"
if(x||d==="advances"){w=e.h(0,"worker_id")
if(typeof w=="string"&&w.length!==0)m.$2("workers",w)}if(x){v=e.h(0,"scheme_id")
if(A.dS(v)&&v!==0)m.$2("schemes",v)}if(d==="settings"&&J.i(e.h(0,"key"),"currentLedgerId")&&typeof e.h(0,"value")=="string")m.$2("ledgers",e.h(0,"value"))
for(x=n.length,u=0;u<n.length;n.length===x||(0,A.x)(n),++u){t=n[u]
s=t.a
r=t.b+":"
q=B.h0(s)
p=new A.ca("")
o=new A.jm(p,[],A.k6())
o.jc(q)
q=p.a
if(f.n(0,r+(q.charCodeAt(0)==0?q:q))){x=B.h0(s)
p=new A.ca("")
o=new A.jm(p,[],A.k6())
o.jc(x)
x=p.a
return r+(x.charCodeAt(0)==0?x:x)}}return null},
aDt(d,e){var x,w,v,u,t=A.az(y.N)
for(x=0;x<e.length;++x){w=B.h0(this.vX(d,e[x]))
v=new A.ca("")
u=new A.jm(v,[],A.k6())
u.jc(w)
w=v.a
if(!t.D(0,w.charCodeAt(0)==0?w:w)){w=d.a
throw A.e(B.d_("target_duplicate_key","\u5f53\u524d\u5e93\u8868 "+w+" \u5b58\u5728\u91cd\u590d\u4e1a\u52a1\u4e3b\u952e\uff0c\u65e0\u6cd5\u5b89\u5168\u5408\u5e76",x,w))}}},
vX(d,e){var x,w,v,u,t
if(d.gzV().length===0){x=A.v(y.N,y.X)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].a
x.k(0,t,e.h(0,t))}return x}x=A.v(y.N,y.X)
for(w=d.gzV(),v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].a
x.k(0,t,e.h(0,t))}return x},
a96(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=d.b,w=x.length,v=y.D,u=y.L,t=0;t<x.length;x.length===w||(0,A.x)(x),++t){s=x[t].a
r=e.h(0,s)
q=f.h(0,s)
if(typeof r=="number"&&typeof q=="number"){if(r!==q)return!1}else if(v.b(r)&&u.b(q)){s=r.length
p=J.b1(q)
if(s!==p.gp(q))return!1
for(o=0;o<s;++o)if(r[o]!==p.h(q,o))return!1}else if(!J.i(r,q))return!1}return!0},
aDr(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2="verification_failed"
for(x=a3.f,w=x.length,v=y.N,u=y.f,t=0;t<w;++t){s=x[t]
r=s.a
q=s.b
p=r.a
o=a4.h(0,p)
if(o==null)o=C.cm
n=J.b1(o)
m=q.length
if(n.gp(o)!==m)throw A.e(B.d_(a2,"\u6062\u590d\u540e "+p+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u671f\u671b "+m+"\uff0c\u5b9e\u9645 "+n.gp(o),null,p))
l=A.v(v,u)
for(k=0;k<m;++k){j=q[k]
i=B.h0(this.vX(r,j))
h=new A.ca("")
g=new A.jm(h,[],A.k6())
g.jc(i)
i=h.a
l.k(0,i.charCodeAt(0)==0?i:i,j)}i=A.v(v,u)
for(f=n.ga_(o);f.q();){e=f.gL()
d=B.h0(this.vX(r,e))
h=new A.ca("")
g=new A.jm(h,[],A.k6())
g.jc(d)
d=h.a
i.k(0,d.charCodeAt(0)==0?d:d,e)}if(l.a!==m||i.a!==n.gp(o))throw A.e(B.d_(a2,"\u6062\u590d\u540e "+p+" \u4e3b\u952e\u6570\u91cf\u4e0d\u4e00\u81f4",null,p))
for(n=new A.G0(l,l.r,l.e,l.$ti.i("G0<1,2>"));n.q();){a0=n.d
m=a0.a
a1=i.h(0,m)
if(a1==null||!this.a96(r,a0.b,a1))throw A.e(B.d_(a2,"\u6062\u590d\u540e "+p+" \u5b57\u6bb5\u4e0d\u4e00\u81f4\uff1a"+m,null,p))}}},
aDs(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l="verification_failed"
for(x=new A.dY(d,d.r,d.e),w=y.N;x.q();){v=x.d
u=e.h(0,v)
if(u==null)u=C.cm
t=d.h(0,v)
if(t==null)t=C.cm
s=J.b1(u)
r=s.gp(u)
q=t.length
if(r!==q)throw A.e(B.d_(l,"\u5408\u5e76\u540e "+v+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u671f\u671b "+q+"\uff0c\u5b9e\u9645 "+s.gp(u),null,v))
r=A.az(w)
for(s=s.ga_(u);s.q();){q=B.h0(s.gL())
p=new A.ca("")
o=new A.jm(p,[],A.k6())
o.jc(q)
q=p.a
r.D(0,q.charCodeAt(0)==0?q:q)}s=A.az(w)
for(q=t.length,n=0;n<t.length;t.length===q||(0,A.x)(t),++n){m=B.h0(t[n])
p=new A.ca("")
o=new A.jm(p,[],A.k6())
o.jc(m)
m=p.a
s.D(0,m.charCodeAt(0)==0?m:m)}if(r.a!==s.a||!r.a1i(s))throw A.e(B.d_(l,"\u5408\u5e76\u540e "+v+" \u5185\u5bb9\u4e0d\u4e00\u81f4",null,v))}}}
var z=a.updateTypes(["k(k,rE)","ab<~>()","G(kC)","k(kC,kC)","k(k,vu)","k(oa,oa)","r(kC)","r(r)","aN()"])
B.b2r.prototype={
$0(){var x=this.a
x.z=this.b
x.Q=this.c
x.x=!1
x.y=null},
$S:0}
B.b2s.prototype={
$0(){var x=this.a
x.x=!1
x.y="\u8bfb\u53d6\u5f53\u524d\u8d26\u672c\u548c\u6570\u636e\u5e93\u5931\u8d25\uff1a"+A.h(this.b)},
$S:0}
B.b2h.prototype={
$0(){var x=this.a
x.r=!0
x.w="\u6b63\u5728\u751f\u6210 backup-2 \u5168\u91cf\u5907\u4efd\u2026"
x.dx=x.db=x.cy=null},
$S:0}
B.b2i.prototype={
$0(){var x=this.a
x.r=!1
x.w=""},
$S:0}
B.b2j.prototype={
$0(){var x=this,w=x.a,v=x.b,u=x.c
w.cy=new B.axC(v,u.length,A.y6(C.fM.cv(u).a))
w.db=v
w.dx=x.e
w.dy=null},
$S:0}
B.b2k.prototype={
$0(){var x=this.a
x.r=!1
x.w=""},
$S:0}
B.b2l.prototype={
$0(){var x=this.a
x.r=!0
x.w="\u6b63\u5728\u8bc6\u522b\u5907\u4efd\u683c\u5f0f\u4e0e\u5185\u5bb9\u2026"
x.dy=x.cx=x.CW=x.ch=x.ax=x.at=x.as=null},
$S:0}
B.b2m.prototype={
$0(){var x=this.a
x.r=!1
x.w=""},
$S:0}
B.b2n.prototype={
$1(d){return d.a},
$S:85}
B.b2o.prototype={
$1(d){return!this.a.n(0,d)},
$S:17}
B.b2p.prototype={
$0(){var x=this,w=x.a
w.r=!1
w.w=""
w.dy=x.b
w.ax=w.at=x.c.b
w.as=x.d
w.ay=x.e
w.ch=w.gWQ()?D.u9:D.AW},
$S:0}
B.b2q.prototype={
$0(){var x=this.a
x.r=!1
x.w=""},
$S:0}
B.b2v.prototype={
$0(){var x=this.a
x.r=!0
x.w=this.b===D.AX?"\u6b63\u5728\u521b\u5efa\u5feb\u7167\u5e76\u8986\u76d6\u6062\u590d\u2026":"\u6b63\u5728\u6062\u590d\u5907\u4efd\u2026"
x.cx=null},
$S:0}
B.b2w.prototype={
$0(){var x=this.a
x.r=!1
x.w=""
x.cx=this.b},
$S:0}
B.b2x.prototype={
$0(){var x=this.a
x.r=!1
x.w=""},
$S:0}
B.b2y.prototype={
$0(){var x=this.a
x.r=!1
x.w=""
x.cx=this.b},
$S:0}
B.b2z.prototype={
$0(){var x=this.a
x.r=!1
x.w=""},
$S:0}
B.b2t.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.b2u.prototype={
$1(d){return d.a===this.a},
$S:87}
B.b2g.prototype={
$1(d){var x=null,w=this.a,v=w.a,u=A.w(v===D.hk?"\u8986\u76d6\u6062\u590d\u4f1a\u5148\u6e05\u7a7a\u5f53\u524d 7 \u5f20\u4e1a\u52a1\u8868\uff0c\u518d\u7528\u5907\u4efd\u5185\u5bb9\u66ff\u6362\u3002\u7cfb\u7edf\u4f1a\u5148\u521b\u5efa\u6570\u636e\u5e93\u5feb\u7167\uff1b\u5feb\u7167\u521b\u5efa\u5931\u8d25\u65f6\u4e0d\u4f1a\u7ee7\u7eed\u8986\u76d6\u3002":"\u8986\u76d6\u6062\u590d\u53ea\u4f1a\u66ff\u6362\u672c\u6b21\u6620\u5c04\u8d26\u672c\u4e0b\u7684\u8bb0\u5de5\u8bb0\u5f55\u4e0e\u5de5\u8d44\uff1b\u5176\u4ed6\u8d26\u672c\u53ca\u5de5\u4eba\u3001\u5de5\u8d44\u65b9\u6848\u3001\u5e94\u7528\u5185\u8bbe\u7f6e\u3001\u9884\u652f\u4fdd\u6301\u4e0d\u52a8\u3002\u7cfb\u7edf\u4f1a\u5148\u521b\u5efa\u6570\u636e\u5e93\u5feb\u7167\uff1b\u5feb\u7167\u521b\u5efa\u5931\u8d25\u65f6\u4e0d\u4f1a\u7ee7\u7eed\u8986\u76d6\u3002\u82e5\u540c\u4e00\u8bb0\u5f55 id \u8fd8\u5b58\u5728\u4e8e\u5176\u4ed6\u8d26\u672c\uff0c\u6062\u590d\u4f1a\u88ab\u62d2\u7edd\u5e76\u56de\u6eda\u3002",x,x,x,x,x,x,x,x,x),t=D.yy.h(0,v)
v=t==null?v.b:t
t=y.p
w=A.ag(A.b([u,C.b0,A.w("\u672c\u6b21\u6587\u4ef6\uff1a"+v+"\n\u8bb0\u5de5\u8bb0\u5f55 "+w.r+" \u6761\uff0c\u5de5\u8d44\u5df2\u9886 "+w.x+" \u6761\u3002",x,x,x,x,x,A.F(x,x,A.l(d).ax.fy,x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),C.a7,x,C.v,C.ac)
return A.dT(A.b([A.bw(C.c_,new B.b2e(d),x),A.zy(D.bQz,new B.b2f(d),x)],t),x,w,x,!1,x,x,D.bOZ)},
$S:9}
B.b2e.prototype={
$0(){return A.aE(this.a,!1).b3(!1)},
$S:0}
B.b2f.prototype={
$0(){return A.aE(this.a,!1).b3(!0)},
$S:0}
B.b26.prototype={
$1(d){var x=D.rG.h(0,d)
return x==null?d:x},
$S:27}
B.b27.prototype={
$1(d){var x=D.rG.h(0,d)
return x==null?d:x},
$S:27}
B.b2a.prototype={
$0(){var x=this.a
return x.G(new B.b29(x))},
$S:0}
B.b29.prototype={
$0(){return this.a.ch=D.u9},
$S:0}
B.b2b.prototype={
$0(){var x=this.a
return x.G(new B.b28(x))},
$S:0}
B.b28.prototype={
$0(){return this.a.ch=D.AW},
$S:0}
B.b2d.prototype={
$1(d){var x=this.a
return x.G(new B.b2c(x,d))},
$S:95}
B.b2c.prototype={
$0(){return this.a.CW=this.b},
$S:0}
B.bwh.prototype={
$1(d){return C.o.by(C.e.j(d),2,"0")},
$S:18}
B.aKn.prototype={
$0(){var x,w,v,u,t,s="ledger_id",r=A.az(y.N)
for(x=this.a,w=x.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].h(0,"id")
if(typeof t=="string"&&C.o.ce(t).length!==0)r.D(0,t)}for(w=x.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].h(0,s)
if(typeof t=="string"&&C.o.ce(t).length!==0)r.D(0,t)}for(x=x.r,w=x.length,u=0;u<x.length;x.length===w||(0,A.x)(x),++u){t=x[u].h(0,s)
if(typeof t=="string"&&C.o.ce(t).length!==0)r.D(0,t)}x=A.N(r,r.$ti.c)
C.n.kS(x)
return x},
$S:348}
B.aKm.prototype={
$1(d){return d.h(0,"deleted_at")==null},
$S:349}
B.aKu.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$$0=A.q(function(a7,a8){if(a7===1)return A.m(a8,w)
for(;;)switch(x){case 0:a5=y.N
a6=A.v(a5,y.l)
for(f=v.c,e=J.cS(f),d=e.ga_(f);d.q();){u=d.gL()
a0=u.a
u.toString
J.aZ(a6,a0,new B.rE())}t=a6
s=A.v(a5,y.J)
for(a6=e.ga_(f),d=y.X,a0=v.d,a1=y.d;a6.q();){r=a6.gL()
a2=r.a
q=A.b([],a1)
a3=a0.h(0,r.a)
a3=J.aF(a3==null?C.cm:a3)
while(a3.q()){p=a3.gL()
J.ce(q,A.eI(p,a5,d))}J.aZ(s,a2,q)}o=s
a6=v.b
s=J.A(t,"ledgers")
s.toString
q=v.f
a6.aDk(o,v.e,s,q)
s=J.A(t,"records")
s.toString
a5=v.w
a6.aDn(o,v.r,s,a5,q)
s=J.A(t,"salary_paid")
s.toString
a6.aDo(o,v.x,s,a5,q)
for(s=["workers","schemes","settings","advances"],a4=0;a4<4;++a4){n=s[a4]
d=J.A(o,n)
m=a6.Ba(d==null?C.cm:d)
d=a0.h(0,n)
l=a6.Ba(d==null?C.cm:d)
if(!a6.a_6(m,l))throw A.e(B.dn("verification_failed",A.h(n)+" \u672a\u88ab\u65e7\u683c\u5f0f\u5199\u5165\u5374\u53d1\u751f\u4e86\u53d8\u5316",null,null,n))}s=["records","salary_paid","ledgers"],a4=0
case 2:if(!(a4<3)){x=4
break}k=s[a4]
x=a6.aG9(k,a0,o,t)?5:6
break
case 5:d=J.A(o,k)
if(d==null)d=C.cm
x=7
return A.c(a6.GX(k,d),$async$$0)
case 7:case 6:case 3:++a4
x=2
break
case 4:x=8
return A.c(a6.a.pi(f),$async$$0)
case 8:j=a8
for(s=e.ga_(f);s.q();){i=s.gL()
m=J.A(o,i.a)
h=m==null?C.cm:m
l=J.A(j,i.a)
g=l==null?C.cm:l
if(J.a1(h)!==J.a1(g)||!a6.a_6(a6.Ba(h),a6.Ba(g)))throw A.e(B.dn("verification_failed","\u6062\u590d\u540e "+i.a+" \u9010\u8868\u9010\u5b57\u6bb5\u6838\u5bf9\u4e0d\u4e00\u81f4",null,null,i.a))}a6=t
s=y.S
f=t
e=t
v.y.b=new B.vr(!0,v.z.a,a5,new A.bQ(a6,A.u(a6).i("bQ<2>")).h7(0,0,new B.aKr(),s),new A.bQ(f,A.u(f).i("bQ<2>")).h7(0,0,new B.aKs(),s),new A.bQ(e,A.u(e).i("bQ<2>")).h7(0,0,new B.aKt(),s),v.a.a,null,null,q,t)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:58}
B.aKr.prototype={
$2(d,e){return d+e.b},
$S:z+0}
B.aKs.prototype={
$2(d,e){return d+e.c},
$S:z+0}
B.aKt.prototype={
$2(d,e){return d+e.d},
$S:z+0}
B.aKq.prototype={
$0(){return this.a},
$S:32}
B.aKp.prototype={
$1(d){return this.a.ah1(d)===this.b},
$S:349}
B.axN.prototype={
$1(d){return d.e>0},
$S:z+2}
B.axO.prototype={
$2(d,e){return C.e.bx(d.e,e.e)},
$S:z+3}
B.axM.prototype={
$1(d){return d.e>0},
$S:z+2}
B.axw.prototype={
$2(d,e){return d+e.b.length},
$S:z+4}
B.axy.prototype={
$1(d){return J.cc(d)},
$S:89}
B.axB.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.length
if(o!==0){x=y.N
w=y.X
v=A.v(x,w)
for(u=0;u<p.length;p.length===o||(0,A.x)(p),++u){t=p[u].a
v.k(0,t,d.h(0,t))}s=A.pn(B.h0(v),q,q)
o=A.v(x,w)
for(x=p.length,u=0;u<p.length;p.length===x||(0,A.x)(p),++u){w=p[u].a
o.k(0,w,e.h(0,w))}r=C.o.bx(s,A.pn(B.h0(o),q,q))
if(r!==0)return r}return C.o.bx(A.pn(B.h0(d),q,q),A.pn(B.h0(e),q,q))},
$S:986}
B.axz.prototype={
$2(d,e){return C.o.bx(d.a,e.a)},
$S:z+5}
B.axA.prototype={
$2(d,e){return C.o.bx(d.a,e.a)},
$S:z+3}
B.axx.prototype={
$2(d,e){return d+e.b.length},
$S:z+4}
B.axP.prototype={
$1(d){return d.a},
$S:z+6}
B.aDr.prototype={
$1(d){return'"'+A.d4(d.a,'"','""')+'"'},
$S:z+6}
B.aDq.prototype={
$1(d){return"?"},
$S:27}
B.axJ.prototype={
$2(d,e){return C.o.bx(d.a,e.a)},
$S:z+5}
B.axL.prototype={
$1(d){return this.a.a=d},
$S:10}
B.axK.prototype={
$1(d){return this.a.a=d},
$S:10}
B.axI.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.q(function(d,e){if(d===1)return A.m(e,w)
for(;;)switch(x){case 0:i=v.b
x=i===D.nK?2:3
break
case 2:u=v.a
h=u
x=4
return A.c(u.a.pi(v.c),$async$$0)
case 4:if(h.a95(e))throw A.e(D.Bg)
case 3:u=v.a,t=v.d,s=u.aIU(t),r=s.length,q=u.a,p=0
case 5:if(!(p<s.length)){x=7
break}x=8
return A.c(q.Ip(s[p]),$async$$0)
case 8:case 6:s.length===r||(0,A.x)(s),++p
x=5
break
case 7:s=t.f,r=B.bzK(s),o=r.length,p=0
case 9:if(!(p<r.length)){x=11
break}n=r[p]
m=n.b,l=m.length,k=n.a.a,j=0
case 12:if(!(j<l)){x=14
break}x=15
return A.c(q.Dp(k,m[j]),$async$$0)
case 15:case 13:++j
x=12
break
case 14:case 10:r.length===o||(0,A.x)(r),++p
x=9
break
case 11:h=u
g=t
x=16
return A.c(q.pi(v.c),$async$$0)
case 16:h.aDr(g,e)
u=t.gasj()
t=A.v(y.N,y.l)
for(r=s.length,p=0;p<r;++p){n=s[p]
q=new B.rE()
q.b=n.b.length
t.k(0,n.a.a,q)}v.e.b=new B.vt(!0,i,u,0,0,v.f,null,null,D.r8,t)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:58}
B.axH.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$$0=A.q(function(b5,b6){if(b5===1)return A.m(b6,w)
for(;;)switch(x){case 0:a8=v.a
a9=a8.a
b0=v.b
b1=y.N
b2=A.v(b1,y.J)
x=2
return A.c(a9.pi(b0),$async$$0)
case 2:u=b6.ghg(),u=u.ga_(u),t=y.X,s=y.d
case 3:if(!u.q()){x=4
break}r=u.gL()
q=r.a
p=A.b([],s)
for(r=J.aF(r.b);r.q();)p.push(A.eI(r.gL(),b1,t))
b2.k(0,q,p)
x=3
break
case 4:o=A.b([],y.Y)
n=A.az(b1)
m=A.v(b1,y.l)
u=B.bzK(v.c.f),s=u.length,r=y.f,l=0
case 5:if(!(l<u.length)){x=7
break}k=u[l]
j=k.a
i=new B.rE()
q=j.a
m.k(0,q,i)
h=b2.h(0,q)
if(h==null)h=C.cm
a8.aDt(j,h)
p=A.v(b1,r)
for(g=h.length,f=0;f<h.length;h.length===g||(0,A.x)(h),++f){e=h[f]
d=B.h0(a8.vX(j,e))
a0=new A.ca("")
a1=new A.jm(a0,[],A.k6())
a1.jc(d)
d=a0.a
p.k(0,d.charCodeAt(0)==0?d:d,e)}g=k.b,d=g.length,a2=q+":",a3=0
case 8:if(!(a3<d)){x=10
break}e=g[a3]
a4=a8.aDO(q,e,n)
if(a4!=null){o.push(new B.LA(q,a3,"parent_conflict",a8.vX(j,e),A.O(["blockedParent",a4],b1,t)));++i.d
x=9
break}a5=B.h0(a8.vX(j,e))
a0=new A.ca("")
a1=new A.jm(a0,[],A.k6())
a1.jc(a5)
a5=a0.a
a6=a5.charCodeAt(0)==0?a5:a5
a7=p.h(0,a6)
if(a7!=null){if(a8.a96(j,a7,e))++i.c
else{o.push(new B.LA(q,a3,"same_key_different_data",a8.vX(j,e),A.O(["existing",a7,"incoming",e],b1,t)));++i.d
if(D.bGr.n(0,q)){a5=B.h0(a8.vX(j,e))
a0=new A.ca("")
a1=new A.jm(a0,[],A.k6())
a1.jc(a5)
a5=a0.a
n.D(0,a2+(a5.charCodeAt(0)==0?a5:a5))}}x=9
break}x=11
return A.c(a9.Dp(q,e),$async$$0)
case 11:p.k(0,a6,e)
b2.h(0,q).push(e);++i.b
case 9:++a3
x=8
break
case 10:case 6:u.length===s||(0,A.x)(u),++l
x=5
break
case 7:b3=a8
b4=b2
x=12
return A.c(a9.pi(b0),$async$$0)
case 12:b3.aDs(b4,b6)
a8=m.$ti.i("bQ<2>")
a9=y.S
v.d.b=new B.vt(!0,D.lj,new A.bQ(m,a8).h7(0,0,new B.axF(),a9),new A.bQ(m,a8).h7(0,0,new B.axG(),a9),o.length,v.e,null,null,o,m)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:58}
B.axF.prototype={
$2(d,e){return d+e.b},
$S:z+0}
B.axG.prototype={
$2(d,e){return d+e.c},
$S:z+0}
B.axE.prototype={
$2(d,e){return C.o.bx(e,d)},
$S:190}
B.axD.prototype={
$2(d,e){this.a.push(new A.apa(A.O(["id",e],y.N,y.X),d))},
$S:237};(function installTearOffs(){var x=a._instance_0u,w=a._static_1,v=a._static_0
var u
x(u=B.Ud.prototype,"gaHF","tC",1)
x(u,"gaRU","Nv",1)
x(u,"gaZk","pS",1)
w(B,"cc8","caO",7)
v(B,"bEk","bYt",8)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.F0,A.bN)
w(A.pm,[B.Yb,B.vq,B.LB])
x(B.vs,A.X)
x(B.Ud,A.Z)
w(A.n6,[B.b2r,B.b2s,B.b2h,B.b2i,B.b2j,B.b2k,B.b2l,B.b2m,B.b2p,B.b2q,B.b2v,B.b2w,B.b2x,B.b2y,B.b2z,B.b2t,B.b2e,B.b2f,B.b2a,B.b29,B.b2b,B.b28,B.b2c,B.aKn,B.aKu,B.aKq,B.axI,B.axH])
w(A.j2,[B.b2n,B.b2o,B.b2u,B.b2g,B.b26,B.b27,B.b2d,B.bwh,B.aKm,B.aKp,B.axN,B.axM,B.axy,B.axP,B.aDr,B.aDq,B.axL,B.axK])
w(A.an,[B.mT,B.an6,B.ajt])
w(A.D,[B.hu,B.fI,B.Ly,B.vr,B.axq,B.aKl,B.aKo,B.bdi,B.bkP,B.bmm,B.dU,B.kC,B.oa,B.vu,B.Lz,B.Nc,B.axC,B.rE,B.LA,B.vt,B.a1o])
w(A.n7,[B.aKr,B.aKs,B.aKt,B.axO,B.axw,B.axB,B.axz,B.axA,B.axx,B.axJ,B.axF,B.axG,B.axE,B.axD])})()
A.ps(b.typeUniverse,JSON.parse('{"F0":{"bN":[],"bz":[],"f":[]},"vs":{"X":[],"f":[]},"Ud":{"Z":["vs"]},"mT":{"an":[],"f":[]},"an6":{"an":[],"f":[]},"ajt":{"an":[],"f":[]},"hu":{"bq":[]},"dU":{"bq":[]}}'))
var y=(function rtii(){var x=A.a9
return{n:x("yC"),q:x("fI"),a:x("vq"),Q:x("Ly"),b:x("vr"),g:x("Lz"),z:x("kC"),y:x("vt"),e:x("vu"),l:x("rE"),O:x("oa"),w:x("aj<r,r>"),M:x("f1<r>"),r:x("q4<r>"),F:x("B<fI>"),T:x("B<kC>"),Y:x("B<LA>"),x:x("B<vu>"),k:x("B<oa>"),I:x("B<q4<r>>"),d:x("B<av<r,D?>>"),K:x("B<+key,table(av<r,D?>,r)>"),s:x("B<r>"),h:x("B<ap<D>>"),p:x("B<f>"),A:x("K<oa>"),J:x("K<av<r,D?>>"),E:x("K<jb>"),j:x("K<@>"),L:x("K<k>"),i:x("av<r,k>"),G:x("av<@,@>"),U:x("av<r,K<av<r,D?>>>"),f:x("av<r,D?>"),P:x("bJ"),c:x("jO"),o:x("cX<r>"),C:x("hW"),N:x("r"),D:x("da"),_:x("ap<D>"),R:x("b9<kC>"),V:x("uW"),v:x("G"),S:x("k"),X:x("D?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.hQ=new A.aj(C.cZ,[],A.a9("aj<r,D?>"))
D.a4j=new B.fI("empty_records","records","records",null,"backup-1 \u7684 records \u4e3a\u7a7a\uff1b\u65e7\u7248\u5bfc\u51fa\u5bf9\u7a7a\u8d26\u672c\u4f1a\u8fd4\u56de null\uff0c\u4e0d\u751f\u6210\u6587\u4ef6",D.hQ)
D.a4k=new B.fI("field_absent","backup","appVersion",null,"upgrade-backup \u7f3a\u5c11 appVersion\uff1b\u8bb0\u5f55\u6570\u636e\u4ecd\u6309\u683c\u5f0f\u89c4\u5219\u6062\u590d",D.hQ)
D.a4l=new B.fI("field_absent","salary_paid","salaryPaid",null,"\u65e7\u5907\u4efd\u7f3a\u5c11 salaryPaid\uff08v652 \u524d\u7ed3\u6784\uff09\uff1b\u6309\u7a7a\u5de5\u8d44\u5df2\u9886\u96c6\u5408\u6062\u590d",D.hQ)
D.a4m=new B.fI("format_limitation","records","deleted_at",null,"\u65e7\u7248\u5bfc\u51fa\u53ea\u5305\u542b deleted_at IS NULL \u7684\u6d3b\u8dc3\u8bb0\u5f55\uff1b\u56de\u6536\u7ad9\u8f6f\u5220\u9664\u884c\u4e0d\u5728\u6587\u4ef6\u5185",D.hQ)
D.hk=new B.vq(0,"backup2")
D.uz=new B.vq(1,"backup1")
D.jp=new B.vq(2,"autoBackup1")
D.uA=new B.vq(3,"upgradeBackup")
D.a4n=new B.hu("unknown_format","\u68c0\u6d4b\u5230\u66f4\u8001\u7684 backupVersion \u7ed3\u6784\uff0c\u4f46\u4e0d\u5728\u672c\u8f6e\u4e09\u79cd\u65e7\u683c\u5f0f\u8303\u56f4\u5185\uff0c\u62d2\u7edd\u81ea\u52a8\u731c\u6d4b",null,null,null)
D.a4o=new B.hu("invalid_format","\u5907\u4efd\u6839\u8282\u70b9\u4e0d\u662f JSON \u5bf9\u8c61",null,null,null)
D.a4p=new B.hu("unknown_format","\u65e0\u6cd5\u8bc6\u522b\u5907\u4efd\u683c\u5f0f\uff1a\u65e2\u65e0 format \u4e5f\u65e0\u6709\u6548 version \u5b57\u6bb5",null,null,null)
D.a4q=new B.hu("snapshot_unavailable","\u5f53\u524d\u73af\u5883\uff08\u6d4f\u89c8\u5668\uff09\u4e0d\u652f\u6301\u6062\u590d\u524d\u6570\u636e\u5e93\u5feb\u7167\uff0c\u8bf7\u6539\u7528\u5408\u5e76\u6062\u590d\uff0c\u6216\u5148\u5bfc\u51fa\u5907\u4efd",null,null,null)
D.a4r=new B.hu("missing_field","\u65e7\u5907\u4efd\u7f3a\u5c11\u6709\u6548 backupTime",null,"backupTime",null)
D.a4s=new B.hu("schema_mismatch","salary_paid \u8868\u7ed3\u6784\u4e0d\u5339\u914d","salary_paid",null,null)
D.a4t=new B.hu("format_conflict","\u6587\u4ef6\u540c\u65f6\u58f0\u660e\u4e86 backup-2 format \u4e0e\u65e7\u7248 version\uff0c\u62d2\u7edd\u6309\u4efb\u4e00\u683c\u5f0f\u731c\u6d4b\u6062\u590d",null,null,null)
D.a4u=new B.hu("missing_field","\u65e7\u5907\u4efd\u7f3a\u5c11 records","records","records",null)
D.a4v=new B.hu("invalid_format","format \u5b57\u6bb5\u4e0d\u662f\u6709\u6548\u5b57\u7b26\u4e32",null,null,null)
D.a4w=new B.hu("file_not_found","\u5907\u4efd\u6587\u4ef6\u4e0d\u5b58\u5728",null,null,null)
D.a4x=new B.hu("schema_mismatch","ledgers \u8868\u7ed3\u6784\u4e0d\u5339\u914d","ledgers",null,null)
D.a4y=new B.hu("target_not_empty","\u76ee\u6807\u5e93\u5df2\u6709\u4e1a\u52a1\u6570\u636e\uff0c\u4e0d\u80fd\u6309\u7a7a\u5e93\u6062\u590d\uff1b\u8bf7\u6539\u7528\u5408\u5e76\u6216\u8986\u76d6\u6062\u590d",null,null,null)
D.a4z=new B.hu("missing_field","auto-backup-1 \u7f3a\u5c11 ledgers","ledgers","ledgers",null)
D.a4A=new B.dU("checksum_mismatch","\u5907\u4efd\u5b8c\u6574\u6027\u6821\u9a8c\u5931\u8d25\uff1a\u6587\u4ef6\u53ef\u80fd\u635f\u574f\u6216\u88ab\u4fee\u6539",null,null)
D.a4B=new B.dU("schema_mismatch","schemaFingerprint \u4e0e\u8868\u7ed3\u6784\u4e0d\u4e00\u81f4",null,null)
D.a4C=new B.dU("invalid_format","\u7f3a\u5c11 format \u5b57\u6bb5",null,null)
D.a4D=new B.dU("missing_field","\u6570\u636e\u6e05\u5355\u7f3a\u5c11 tables",null,null)
D.a4E=new B.dU("missing_field","\u8868\u5b9a\u4e49\u4e0d\u662f\u5bf9\u8c61",null,null)
D.a4F=new B.dU("schema_mismatch","\u5f53\u524d\u6570\u636e\u5e93\u8868\u6570\u91cf\u4e0e\u5907\u4efd\u4e0d\u4e00\u81f4",null,null)
D.a4G=new B.dU("missing_field","\u6570\u636e\u6e05\u5355\u7f3a\u5c11\u8868\u540d",null,null)
D.a4H=new B.dU("missing_integrity","\u5b8c\u6574\u6027\u5b57\u6bb5\u4e0d\u5b8c\u6574",null,null)
D.a4I=new B.dU("missing_field","\u8868\u5b57\u6bb5\u540d\u4e3a\u7a7a",null,null)
D.a4J=new B.dU("missing_field","\u7f3a\u5c11 backupId",null,null)
D.a4K=new B.dU("inventory_mismatch","\u6570\u636e\u6e05\u5355\u8868\u9879\u4e0d\u662f\u5bf9\u8c61",null,null)
D.a4L=new B.dU("missing_field","\u7f3a\u5c11 schema \u6216 tables",null,null)
D.a4M=new B.dU("schema_missing","\u6570\u636e\u5e93\u6ca1\u6709\u4efb\u4f55\u4e1a\u52a1\u8868",null,null)
D.a4N=new B.dU("missing_field","\u7f3a\u5c11\u6570\u636e\u6e05\u5355 inventory",null,null)
D.a4O=new B.dU("missing_field","\u8868\u5b57\u6bb5\u5b9a\u4e49\u4e0d\u662f\u5bf9\u8c61",null,null)
D.a4P=new B.dU("snapshot_unavailable","\u5f53\u524d\u73af\u5883\uff08\u6d4f\u89c8\u5668\uff09\u4e0d\u652f\u6301\u6062\u590d\u524d\u6570\u636e\u5e93\u5feb\u7167\uff0c\u8bf7\u6539\u7528\u5408\u5e76\u6062\u590d\uff0c\u6216\u5148\u5bfc\u51fa\u5907\u4efd",null,null)
D.Bg=new B.dU("target_not_empty","\u5f53\u524d\u5e93\u5df2\u6709\u4e1a\u52a1\u6570\u636e\uff0c\u4e0d\u80fd\u6309\u7a7a\u5e93\u6062\u590d\uff1b\u8bf7\u6539\u7528\u5408\u5e76\u6216\u8986\u76d6\u6062\u590d",null,null)
D.a4Q=new B.dU("schema_mismatch","\u5907\u4efd\u8868\u7ed3\u6784\u4e0e\u5f53\u524d\u6570\u636e\u5e93\u4e0d\u4e00\u81f4\uff0c\u5df2\u62d2\u7edd\u6062\u590d",null,null)
D.a4R=new B.dU("missing_field","createdAt \u4e0d\u662f\u5408\u6cd5\u65f6\u95f4",null,null)
D.a4S=new B.dU("missing_field","\u7f3a\u5c11 schemaVersion",null,null)
D.a4T=new B.dU("empty_input","\u5907\u4efd\u6587\u4ef6\u4e3a\u7a7a",null,null)
D.a4U=new B.dU("missing_integrity","\u7f3a\u5c11\u5b8c\u6574\u6027\u6821\u9a8c",null,null)
D.a4V=new B.dU("file_not_found","\u5907\u4efd\u6587\u4ef6\u4e0d\u5b58\u5728",null,null)
D.a4W=new B.dU("inventory_mismatch","\u6570\u636e\u6e05\u5355\u4e0e\u5b9e\u9645\u8868\u6570\u91cf/\u884c\u6570\u4e0d\u4e00\u81f4",null,null)
D.a4X=new B.dU("unsupported_integrity","\u5b8c\u6574\u6027\u7b97\u6cd5\u4e0d\u662f sha256",null,null)
D.a4Y=new B.dU("missing_field","\u7f3a\u5c11 appVersion",null,null)
D.a4Z=new B.dU("missing_field","\u7f3a\u5c11 formatVersion",null,null)
D.a5_=new B.dU("invalid_format","\u5907\u4efd\u6839\u8282\u70b9\u4e0d\u662f JSON \u5bf9\u8c61",null,null)
D.a50=new B.dU("missing_field","\u7f3a\u5c11 schemaFingerprint",null,null)
D.a51=new B.dU("missing_field","\u8868\u540d\u4e3a\u7a7a",null,null)
D.a52=new B.dU("missing_field","\u7f3a\u5c11 createdAt",null,null)
D.nK=new B.LB(0,"empty")
D.lj=new B.LB(1,"merge")
D.nL=new B.LB(2,"overwrite")
D.acV=new A.Y(0,0,0,4)
D.DB=new A.Y(0,0,0,6)
D.adg=new A.Y(0,8,0,0)
D.adV=new A.Y(16,8,16,200)
D.aeB=new A.Y(9,5,9,5)
D.bOa=new A.H(!0,null,null,null,null,null,13,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bPT=new A.aB("\u5907\u4efd\u662f\u660e\u6587 JSON\uff0c\u4e0d\u52a0\u5bc6\u3001\u4e0d\u538b\u7f29\uff0c\u53ef\u80fd\u5305\u542b\u59d3\u540d\u3001\u5de5\u65f6\u3001\u5de5\u8d44\u7b49\u4e2a\u4eba\u4e0e\u8d22\u52a1\u6570\u636e\u3002\u8bf7\u59a5\u5584\u4fdd\u7ba1\uff1b\u672c\u529f\u80fd\u4e0d\u4f1a\u4e0a\u4f20\u4e91\u7aef\uff0c\u4e5f\u4e0d\u4f1a\u628a\u5907\u4efd\u5185\u5bb9\u5199\u5165\u65e5\u5fd7\u6216\u7b2c\u4e09\u65b9\u670d\u52a1\u3002",null,D.bOa,null,null,null,null,null,null,null,null)
D.aeK=new A.i5(1,C.dS,D.bPT,null)
D.ag3=new A.aW(57660,"lucide","flutter_lucide",!1)
D.agp=new A.aW(57927,"lucide","flutter_lucide",!1)
D.agF=new A.aW(61734,"MaterialIcons",null,!1)
D.agJ=new A.aW(63509,"MaterialIcons",null,!1)
D.agK=new A.aW(63624,"MaterialIcons",null,!1)
D.agL=new A.aW(63671,"MaterialIcons",null,!1)
D.agM=new A.aW(983255,"MaterialIcons",null,!1)
D.agN=new A.aW(983256,"MaterialIcons",null,!1)
D.aiV=new L.G_(3,null,null,null,null,null,null,null)
D.r8=x([],y.Y)
D.bjH=x(["ledgers","records","salary_paid"],y.s)
D.PR=x(["ledgers","schemes","settings"],y.s)
D.Qo=x(["records","salary_paid"],y.s)
D.yi=x(["ledgers","schemes","settings","workers","records","salary_paid","advances"],y.s)
D.bAm={records:0,settings:1,ledgers:2,schemes:3,workers:4,salary_paid:5,advances:6}
D.mr=x(["id"],y.s)
D.bj5=x(["key"],y.s)
D.bjG=x(["ledger_id","period_key"],y.s)
D.W9=new A.aj(D.bAm,[D.mr,D.bj5,D.mr,D.mr,D.mr,D.bjG,D.mr],A.a9("aj<r,K<r>>"))
D.yy=new A.c8([D.hk,"backup-2 \u5168\u91cf\u5907\u4efd",D.uz,"backup-1 \u65e7\u7248\u5907\u4efd",D.jp,"auto-backup-1 \u65e7\u7248\u81ea\u52a8\u5907\u4efd",D.uA,"upgrade-backup \u5347\u7ea7\u5907\u4efd"],A.a9("c8<vq,r>"))
D.WF={hours:0,hourly_rate:1,amount:2,overtime_hours:3,overtime_multiplier:4,leave_hours:5,quantity:6,unit_price:7}
D.Wc=new A.aj(D.WF,[0,0,0,0,1,0,0,0],A.a9("aj<r,P>"))
D.WH={break_minutes:0,is_holiday_double:1,scheme_id:2}
D.We=new A.aj(D.WH,[0,0,0],A.a9("aj<r,k>"))
D.kr=new A.aj(C.cZ,[],A.a9("aj<r,rE>"))
D.bzV={overtime_type:0,shift:1,worker_id:2,ledger_id:3,sync_status:4}
D.Ws=new A.aj(D.bzV,["workday","\u767d\u73ed","","","pending"],y.w)
D.bAb={records:0,ledgers:1,salary_paid:2,workers:3,schemes:4,settings:5,advances:6}
D.rG=new A.aj(D.bAb,["\u8bb0\u5de5\u8bb0\u5f55","\u8d26\u672c","\u5de5\u8d44\u5df2\u9886","\u5de5\u4eba","\u5de5\u8d44\u65b9\u6848","\u5e94\u7528\u5185\u8bbe\u7f6e","\u9884\u652f"],y.w)
D.ad8=new A.Y(0,4,0,0)
D.a91=new A.E(1,0.47843137254901963,0.5254901960784314,0.6,C.C)
D.bNO=new A.H(!0,D.a91,null,null,null,null,12,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bQi=new A.aB("\u6d4f\u89c8\u5668\u7248\u6ca1\u6709\u53ef\u5199\u7684\u672c\u5730\u5feb\u7167\u76ee\u5f55\uff0c\u8986\u76d6\u6062\u590d\u5df2\u5173\u95ed\uff1b\u8bf7\u7528\u5408\u5e76\u6062\u590d\uff0c\u6216\u5148\u5bfc\u51fa\u5f53\u524d\u5907\u4efd\u518d\u6362\u8bbe\u5907\u6062\u590d\u3002",null,D.bNO,null,null,null,null,null,null,null,null)
D.bBu=new A.ac(D.ad8,D.bQi,null)
D.bAe={ledgers:0,schemes:1,workers:2}
D.bGr=new A.f1(D.bAe,3,y.M)
D.bA8={project:0,start_time:1,end_time:2,overtime_type:3,shift:4,note:5,leave_type:6,ledger_id:7,worker_id:8,sync_status:9}
D.bGs=new A.f1(D.bA8,10,y.M)
D.bGt=new A.f1(D.WF,8,y.M)
D.bA1={"backup-1":0,"auto-backup-1":1,"upgrade-backup":2,backupVersion:3}
D.bGu=new A.f1(D.bA1,4,y.M)
D.bzT={"backup-1":0,"auto-backup-1":1,"upgrade-backup":2}
D.a0M=new A.f1(D.bzT,3,y.M)
D.bA3={ledger_id:0,period_key:1,period_label:2,amount_snapshot:3,paid_date:4,created_at:5,updated_at:6}
D.kN=new A.f1(D.bA3,7,y.M)
D.bAi={id:0,date:1,type:2,project:3,start_time:4,end_time:5,break_minutes:6,hours:7,hourly_rate:8,amount:9,overtime_hours:10,overtime_multiplier:11,overtime_type:12,shift:13,is_holiday_double:14,note:15,leave_type:16,leave_hours:17,quantity:18,unit_price:19,ledger_id:20,worker_id:21,scheme_id:22,deleted_at:23,updated_at:24,sync_status:25,created_at:26}
D.n1=new A.f1(D.bAi,27,y.M)
D.bAf={id:0,name:1,createdAt:2}
D.zu=new A.f1(D.bAf,3,y.M)
D.bzW={INTEGER:0,REAL:1,TEXT:2,BLOB:3,NUMERIC:4}
D.bGz=new A.f1(D.bzW,5,y.M)
D.bGE=new A.f1(D.WH,3,y.M)
D.bOZ=new A.aB("\u786e\u8ba4\u8986\u76d6\u6062\u590d\uff1f",null,null,null,null,null,null,null,null,null,null)
D.bP0=new A.aB("\u8bf7\u9009\u62e9\u76ee\u6807\u8d26\u672c",null,null,null,null,null,null,null,null,null,null)
D.bPd=new A.aB("\u5168\u91cf\u5907\u4efd\u4e0e\u6062\u590d",null,null,null,null,null,null,null,null,null,null)
D.bPB=new A.aB("\u5404\u8868\u8bb0\u5f55\u6570",null,C.A7,null,null,null,null,null,null,null,null)
D.bQv=new A.aB("\u9010\u8868\u7edf\u8ba1",null,C.A7,null,null,null,null,null,null,null,null)
D.bQz=new A.aB("\u786e\u8ba4\u8986\u76d6",null,null,null,null,null,null,null,null,null,null)
D.u9=new B.Yb(0,"empty")
D.AW=new B.Yb(1,"merge")
D.AX=new B.Yb(2,"overwrite")})()};
(a=>{a["fdkEtCVw/XT1zzKUx7kyZEplE5Y="]=a.current})($__dart_deferred_initializers__);