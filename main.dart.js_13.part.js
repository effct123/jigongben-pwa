((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bRC(d){var x=d.v3(!1)
return new B.asE(d,new A.cm(x,D.bE,D.b0),$.au())},
bFg(d,e){return new B.Sm(d,e,null)},
c66(d,e){return A.bCq(e)},
asE:function asE(d,e,f){var _=this
_.ax=d
_.a=e
_.aw$=0
_.az$=f
_.cu$=_.cQ$=0},
ar9:function ar9(d,e){var _=this
_.x=d
_.a=e
_.c=_.b=!0
_.d=!1
_.f=_.e=0
_.r=null
_.w=!1},
Sm:function Sm(d,e,f){this.c=d
this.f=e
this.a=f},
Z1:function Z1(d){var _=this
_.d=$
_.e=null
_.f=!1
_.w=_.r=$
_.x=d
_.c=_.a=null},
bpk:function bpk(d,e){this.a=d
this.b=e},
bpj:function bpj(d,e){this.a=d
this.b=e},
bpl:function bpl(d){this.a=d},
bzF(d,e){if(d==null)return null
if(A.dV(d))return d
if(typeof d=="number")return D.i.B(d)
throw A.e(B.dr("invalid_type",e+" \u4e0d\u662f\u6574\u6570",e,null,null))},
cdC(d){if(d==null)return null
if(typeof d=="number")return d
return null},
ceg(d){var x,w,v,u,t="ledger_id",s=A.ax(y.N),r=d.lh("ledgers"),q=r==null?null:r.b
if(q==null)q=D.c7
for(r=q.length,x=0;x<r;++x){w=q[x].h(0,"id")
if(typeof w=="string"&&D.o.bY(w).length!==0)s.E(0,w)}r=d.lh("records")
v=r==null?null:r.b
if(v==null)v=D.c7
for(r=v.length,x=0;x<r;++x){w=v[x].h(0,t)
if(typeof w=="string"&&D.o.bY(w).length!==0)s.E(0,w)}r=d.lh("salary_paid")
u=r==null?null:r.b
if(u==null)u=D.c7
for(r=u.length,x=0;x<r;++x){w=u[x].h(0,t)
if(typeof w=="string"&&D.o.bY(w).length!==0)s.E(0,w)}r=A.J(s,s.$ti.c)
D.m.kX(r)
return r},
bCB(d){var x
switch(d.a){case 0:x="backup-2"
break
case 1:x="backup-1"
break
case 2:x="auto-backup-1"
break
case 3:x="upgrade-backup"
break
default:x=null}return x},
dr(d,e,f,g,h){return new B.hd(d,e,h,f,g)},
bEb(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="backupTime",j="records",i="salaryPaid",h=null,g="ledgers",f="appVersion",e=A.b([],y.F),d=A.d1(["version","backupTime","records","salaryPaid"],y.N),a0=a2===C.jw
if(a0)d.E(0,g)
x=a2===C.uK
if(x)d.E(0,f)
for(w=new A.dZ(a1,a1.r,a1.e);w.q();){v=w.d
if(!d.n(0,v))throw A.e(B.dr("unsupported_field","\u65e7\u683c\u5f0f "+B.bCB(a2)+" \u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+v,v,h,h))}u=a1.h(0,"version")
if(typeof u!="string"||u!==B.bCB(a2))throw A.e(B.dr("format_mismatch","version \u5b57\u6bb5\u4e0e\u5df2\u8bc6\u522b\u683c\u5f0f\u4e0d\u4e00\u81f4\uff1a"+A.h(u),"version",h,h))
t=B.bzF(a1.h(0,k),k)
if(t==null||t<=0)throw A.e(C.a4C)
s=h
if(x){r=a1.h(0,f)
if(typeof r=="string"&&r.length!==0)s=r
else e.push(C.a4v)}q=a1.h(0,j)
if(!a1.W(j))throw A.e(C.a4F)
p=B.bEa(q,j,!0,e)
if(p.length===0&&a2===C.uJ)e.push(C.a4u)
d=y.d
o=A.b([],d)
if(a0){if(!a1.W(g))throw A.e(C.a4K)
D.m.N(o,B.bEa(a1.h(0,g),g,!1,e))}n=A.b([],d)
if(a1.W(i))D.m.N(n,B.bEa(a1.h(0,i),i,!1,e))
else e.push(C.a4w)
B.c3f(o,t,e)
B.c3h(p,t,e)
B.c3i(n,t,e)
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
e.push(new B.eK("format_limitation",l,h,h,"\u65e7\u683c\u5f0f "+B.bCB(a2)+" \u4e0d\u5305\u542b "+l+" \u8868\uff1b\u8be5\u8868\u4fdd\u6301\u76ee\u6807\u5e93\u539f\u72b6\uff0c\u4e0d\u4f1a\u88ab\u4f2a\u9020\u8865\u9f50",C.fx))}if(D.m.hz(p,new B.aLe()))e.push(C.a4x)
d=A.b([],d)
for(a0=new A.dZ(a1,a1.r,a1.e);a0.q();)d.push(a0.d)
return new B.aLd(a2,u,t,s,o,p,n,e,a3,a4,d)},
bEa(d,e,f,g){var x,w,v,u,t,s,r,q="invalid_format",p=null
if(y.j.b(d)){x=A.b([],y.d)
for(w=J.b2(d),v=y.N,u=y.X,t=y.G,s=0;s<w.gp(d);++s){r=w.h(d,s)
if(!t.b(r))throw A.e(B.dr(q,e+" \u7b2c "+s+" \u9879\u4e0d\u662f JSON \u5bf9\u8c61",p,s,e))
x.push(A.eG(r,v,u))}return x}w=y.G
if(w.b(d)&&f){v=y.N
u=y.X
g.push(new B.eK("legacy_records_map",e,p,p,e+" \u4f7f\u7528\u8001\u7248 Map \u7ed3\u6784\uff0c\u5df2\u6309 values \u987a\u5e8f\u5c55\u5f00",A.R(["entries",d.gp(d)],v,u)))
x=A.b([],y.d)
for(t=J.aD(d.giy());t.q();){r=t.gL()
if(w.b(r))x.push(A.eG(r,v,u))}return x}throw A.e(B.dr(q,e+" \u4e0d\u662f JSON \u6570\u7ec4",p,p,e))},
c3h(d,e,f){var x,w,v,u,t,s,r,q,p,o,n="records",m="missing_field",l="deleted_at",k=A.w(y.N,y.S)
for(x=0;x<d.length;++x){w=d[x]
for(v=new A.dZ(w,w.r,w.e);v.q();){u=v.d
if(!C.n7.n(0,u))throw A.e(B.dr("unsupported_field","records \u7b2c "+x+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+u,u,x,n))}t=w.h(0,"id")
if(typeof t!="string"||D.o.bY(t).length===0)throw A.e(B.dr(m,"records \u7b2c "+x+" \u884c\u7f3a\u5c11\u6709\u6548 id","id",x,n))
s=k.h(0,t)
if(s!=null)throw A.e(B.dr("duplicate_primary_key","records \u6e90\u6587\u4ef6\u5185 id \u91cd\u590d\uff1a"+t+"\uff08\u7b2c "+A.h(s)+" \u884c\u4e0e\u7b2c "+x+" \u884c\uff09","id",x,n))
k.k(0,t,x)
for(v=["date","type"],r=0;r<2;++r){q=v[r]
p=w.h(0,q)
if(typeof p!="string"||D.o.bY(p).length===0)throw A.e(B.dr(m,"records \u7b2c "+x+" \u884c\u7f3a\u5c11\u6709\u6548 "+q,q,x,n))}B.c3g(w,x)
if(w.W(l)){o=w.h(0,l)
if(o!=null&&typeof o!="number")throw A.e(B.dr("invalid_type","records \u7b2c "+x+" \u884c deleted_at \u4e0d\u662f\u6570\u5b57",l,x,n))}}},
c3g(d,e){var x,w,v,u,t,s="invalid_type",r="records"
for(x=new A.dA(d,A.u(d).i("dA<1,2>")).ga0(0);x.q();){w=x.d
v=w.a
u=w.b
if(u==null)continue
if(C.bH6.n(0,v)){if(typeof u=="number")t=u!==D.i.B(u)
else t=!0
if(t)throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6574\u6570",v,e,r))}else if(C.bGW.n(0,v)){if(typeof u!="number")throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6570\u5b57",v,e,r))}else if(C.bGV.n(0,v)){if(typeof u!="string")throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u5b57\u7b26\u4e32",v,e,r))}else if(v==="deleted_at"||v==="permanent"||v==="updated_at"||v==="created_at")if(typeof u!="number")throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6570\u5b57",v,e,r))}},
c3i(d,e,f){var x,w,v,u,t,s,r,q,p="salary_paid",o="period_key",n="ledger_id",m="invalid_type",l="amount_snapshot",k=A.w(y.N,y.S)
for(x=0;x<d.length;++x){w=d[x]
for(v=J.aD(w.gdk());v.q();){u=v.gL()
if(!C.kW.n(0,u))throw A.e(B.dr("unsupported_field","salaryPaid \u7b2c "+x+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+u,u,x,p))}t=w.h(0,o)
if(typeof t!="string"||D.o.bY(t).length===0)throw A.e(B.dr("missing_field","salaryPaid \u7b2c "+x+" \u884c\u7f3a\u5c11 period_key",o,x,p))
s=w.h(0,n)
v=s==null
if(!v&&typeof s!="string")throw A.e(B.dr(m,"salaryPaid \u7b2c "+x+" \u884c ledger_id \u4e0d\u662f\u5b57\u7b26\u4e32",n,x,p))
r=A.h(v?"":s)+"|"+t
if(k.h(0,r)!=null)throw A.e(B.dr("duplicate_primary_key","salaryPaid \u6e90\u6587\u4ef6\u5185 (ledger_id, period_key) \u91cd\u590d\uff1a"+r,null,x,p))
k.k(0,r,x)
q=w.h(0,l)
if(q!=null&&typeof q!="number")throw A.e(B.dr(m,"salaryPaid \u7b2c "+x+" \u884c amount_snapshot \u4e0d\u662f\u6570\u5b57",l,x,p))}},
c3f(d,e,f){var x,w,v,u,t,s,r,q,p,o="ledgers",n="missing_field",m="createdAt",l=y.N,k=A.w(l,y.S)
for(x=e,w=y.X,v=0;v<d.length;++v){u=d[v]
for(t=J.aD(u.gdk());t.q();){s=t.gL()
if(!C.zG.n(0,s))throw A.e(B.dr("unsupported_field","ledgers \u7b2c "+v+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+s,s,v,o))}r=u.h(0,"id")
if(typeof r!="string"||D.o.bY(r).length===0)throw A.e(B.dr(n,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11\u6709\u6548 id","id",v,o))
if(k.h(0,r)!=null)throw A.e(B.dr("duplicate_primary_key","ledgers \u6e90\u6587\u4ef6\u5185 id \u91cd\u590d\uff1a"+r,"id",v,o))
k.k(0,r,v)
q=u.h(0,"name")
if(typeof q!="string"||D.o.bY(q).length===0)throw A.e(B.dr(n,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11\u6709\u6548 name","name",v,o))
p=u.h(0,m)
t=p==null
if(!t&&typeof p!="number")throw A.e(B.dr("invalid_type","ledgers \u7b2c "+v+" \u884c createdAt \u4e0d\u662f\u6570\u5b57",m,v,o))
if(t)f.push(new B.eK("legacy_default_applied",o,m,v,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11 createdAt\uff0c\u6309\u5907\u4efd\u65f6\u95f4 "+x+" \u8865\u9f50",A.R(["fallback",e],l,w)))}},
vv:function vv(d,e){this.a=d
this.b=e},
hd:function hd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eK:function eK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
LZ:function LZ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
vw:function vw(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1V:function a1V(d,e){this.b=d
this.c=e},
aLd:function aLd(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aLf:function aLf(d){this.a=d},
aLe:function aLe(){},
a8y:function a8y(d,e){this.a=d
this.b=e},
aLm:function aLm(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.z=n
_.Q=o},
aLj:function aLj(){},
aLk:function aLk(){},
aLl:function aLl(){},
aLi:function aLi(d){this.a=d},
aLg:function aLg(d){this.a=d},
aLh:function aLh(d,e){this.a=d
this.b=e},
bg_:function bg_(d,e,f){this.a=d
this.b=e
this.c=f},
bnC:function bnC(d){this.a=d},
bp9:function bp9(d){this.a=d},
d8(d,e,f,g){return new B.dW(d,e,g,f)},
bZX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="missing_field",h=y.G
if(!h.b(d))throw A.e(C.a4P)
x=y.N
w=y.X
v=A.eG(d,x,w)
u=v.h(0,"table")
t=v.h(0,"columns")
if(typeof u!="string"||D.o.bY(u).length===0)throw A.e(C.a5c)
if(!y.j.b(t)||J.e3(t))throw A.e(B.d8(i,"\u8868 "+u+" \u6ca1\u6709\u5b57\u6bb5\u5b9a\u4e49",j,j))
s=A.b([],y.T)
for(r=J.aD(t);r.q();){q=r.gL()
if(!h.b(q))A.X(C.a4Z)
v=A.eG(q,x,w)
p=v.h(0,"name")
o=v.h(0,"affinity")
n=v.h(0,"primaryKeyOrder")
if(typeof p!="string"||D.o.bY(p).length===0)A.X(C.a4T)
if(typeof o!="string"||!C.bH1.n(0,o))A.X(B.d8("invalid_field_type","\u5b57\u6bb5 "+p+" \u7684\u7c7b\u578b\u672a\u77e5\uff1a"+A.h(o),j,j))
if(!A.dV(n)||n<0)A.X(B.d8(i,"\u5b57\u6bb5 "+p+" \u7684\u4e3b\u952e\u987a\u5e8f\u975e\u6cd5",j,j))
m=v.h(0,"notNull")
if(!A.hJ(m))A.X(B.d8(i,"\u5b57\u6bb5 "+p+" \u7f3a\u5c11 notNull",j,j))
s.push(new B.kG(p,o,m,v.h(0,"defaultValue"),n))}l=A.ax(x)
for(h=s.length,k=0;x=s.length,k<x;s.length===h||(0,A.x)(s),++k){x=s[k].a
if(!l.E(0,x))throw A.e(B.d8("duplicate_field","\u8868 "+u+" \u5b57\u6bb5\u91cd\u590d\uff1a"+x,j,j))}h=A.ax(y.S)
for(k=0;k<s.length;s.length===x||(0,A.x)(s),++k){w=s[k].e
if(w>0)h.E(0,w)}h=h.a
if(h!==0&&h!==new A.aR(s,new B.ayy(),y.R).gp(0))throw A.e(B.d8("invalid_primary_key","\u8868 "+u+" \u4e3b\u952e\u987a\u5e8f\u91cd\u590d",j,j))
return new B.of(u,s)},
bZY(d,a0){var x,w,v,u,t,s,r,q,p,o,n="missing_field",m=null,l=y.N,k=y.X,j=A.eG(d,l,k),i=j.h(0,"table"),h=j.h(0,"rowCount"),g=j.h(0,"checksum"),f=j.h(0,"rows"),e=a0.a
if(!J.i(i,e))throw A.e(B.d8(n,"\u6570\u636e\u6e05\u5355\u8868\u540d\u4e0e schema \u4e0d\u4e00\u81f4\uff1a"+A.h(i)+" != "+e,m,e))
if(!A.dV(h)||h<0)throw A.e(B.d8(n,"\u8868 "+e+" \u7f3a\u5c11\u5408\u6cd5 rowCount",m,e))
if(typeof g!="string"||g.length!==64)throw A.e(B.d8(n,"\u8868 "+e+" \u7f3a\u5c11\u5408\u6cd5 checksum",m,e))
if(!y.j.b(f))throw A.e(B.d8(n,"\u8868 "+e+" \u7684 rows \u4e0d\u662f\u6570\u7ec4",m,e))
x=J.b2(f)
if(x.gp(f)!==h)throw A.e(B.d8("row_count_mismatch","\u8868 "+e+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u58f0\u660e "+A.h(h)+"\uff0c\u5b9e\u9645 "+x.gp(f),m,e))
w=A.b([],y.d)
for(v=a0.b,u=y.G,t=0;t<x.gp(f);++t){s=x.h(f,t)
if(!u.b(s))throw A.e(B.d8("invalid_row","\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u4e0d\u662f\u5bf9\u8c61",t,e))
r=A.eG(s,l,k)
for(q=v.length,p=0;p<v.length;v.length===q||(0,A.x)(v),++p){o=v[p].a
if(!r.W(o))throw A.e(B.d8(n,"\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u7f3a\u5c11\u5b57\u6bb5 "+o,t,e))}for(q=new A.dZ(r,r.r,r.e);q.q();){o=q.d
if(a0.a1O(o)==null)throw A.e(B.d8("unknown_field","\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u5b58\u5728\u672a\u77e5\u5b57\u6bb5 "+o,t,e))}w.push(B.bZW(a0,r))}if(B.bJU(a0,w)!==g)throw A.e(B.d8("table_checksum_mismatch","\u8868 "+e+" \u6821\u9a8c\u5931\u8d25",m,e))
return new B.vz(a0,A.el(w,y.f))},
ht(d){var x,w,v,u,t,s
if(y.G.b(d)){x=y.N
w=J.cN(d.gdk(),new B.ayi(),x).fb(0)
D.m.kX(w)
v=A.w(x,y.X)
for(x=w.length,u=0;u<w.length;w.length===x||(0,A.x)(w),++u){t=w[u]
v.k(0,t,B.ht(d.h(0,t)))}return v}if(y.j.b(d)){x=[]
for(s=J.aD(d);s.q();)x.push(B.ht(s.gL()))
return x}if(y.p.b(d))return A.R(["__blobBase64__",D.uR.gDb().cs(d)],y.N,y.X)
return d},
bJT(d,e){var x,w,v,u,t,s,r,q,p,o,n=d.gA7(),m=A.b([],y.d)
for(x=e.length,w=d.b,v=y.N,u=y.X,t=0;t<e.length;e.length===x||(0,A.x)(e),++t){s=e[t]
r=A.w(v,u)
for(q=w.length,p=0;p<w.length;w.length===q||(0,A.x)(w),++p){o=w[p].a
r.k(0,o,s.h(0,o))}m.push(r)}D.m.fz(m,new B.ayl(n))
return m},
bJS(d,e){var x,w,v,u,t,s,r=y.N,q=y.X,p=A.w(r,q)
for(x=d.b,w=x.length,v=y.p,u=0;u<x.length;x.length===w||(0,A.x)(x),++u){t=x[u].a
s=e.h(0,t)
p.k(0,t,v.b(s)?A.R(["__blobBase64__",D.uR.gDb().cs(s)],r,q):s)}return p},
bZW(d,e){var x,w,v,u,t,s,r,q="__blobBase64__",p=A.w(y.N,y.X)
for(v=d.b,u=v.length,t=y.G,s=0;s<v.length;v.length===u||(0,A.x)(v),++s){x=v[s]
w=e.h(0,x.a)
if(t.b(w)&&typeof w.h(0,q)=="string")try{J.aO(p,x.a,D.nY.cs(A.bj(w.h(0,q))))}catch(r){v=d.a
v=B.d8("invalid_field_value","\u8868 "+v+" \u7684 "+x.a+" \u4e0d\u662f\u5408\u6cd5 BLOB",null,v)
throw A.e(v)}else J.aO(p,x.a,w)}return p},
bJU(d,e){var x,w,v,u,t=A.b([],y.s)
for(x=d.b,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)t.push(x[v].a)
x=[]
for(w=B.bJT(d,e),u=w.length,v=0;v<w.length;w.length===u||(0,A.x)(w),++v)x.push(B.bJS(d,w[v]))
return A.yf(D.fO.cs(D.bh.cs(A.pp(B.ht(A.R(["table",d.a,"columns",t,"rows",x],y.N,y.X)),null,null))).a)},
bCD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.J(d,y.O)
D.m.fz(j,new B.ayj())
x=[]
for(w=j.length,v=y.N,u=y.X,t=y.s,s=y.z,r=0;r<j.length;j.length===w||(0,A.x)(j),++r){q=j[r]
p=[]
o=A.J(q.b,s)
D.m.fz(o,new B.ayk())
n=o.length
m=0
for(;m<o.length;o.length===n||(0,A.x)(o),++m){l=o[m]
p.push(A.R(["name",l.a,"affinity",l.b],v,u))}o=A.b([],t)
for(n=q.gA7(),k=n.length,m=0;m<n.length;n.length===k||(0,A.x)(n),++m)o.push(n[m].a)
x.push(A.R(["table",q.a,"columns",p,"primaryKey",o],v,u))}return A.yf(D.fO.cs(D.bh.cs(A.pp(B.ht(x),null,null))).a)},
bCC(d){var x,w,v,u,t,s,r=A.w(y.N,y.e)
for(x=d.length,w=0;w<x;++w){v=d[w]
r.k(0,v.a.a,v)}u=A.b([],y.x)
for(w=0;w<8;++w){v=r.O(0,C.y1[w])
if(v!=null)u.push(v)}x=r.$ti.i("bO<1>")
t=A.J(new A.bO(r,x),x.i("y.E"))
D.m.kX(t)
for(x=t.length,w=0;w<t.length;t.length===x||(0,A.x)(t),++w){s=r.h(0,t[w])
s.toString
u.push(s)}return u},
bJR(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="legacy_format",a0="\uff0c\u8bf7\u7ee7\u7eed\u4f7f\u7528\u65e7\u7248 JSON \u5bfc\u5165\u5165\u53e3",a1="integrity"
if(J.e3(a2))throw A.e(C.a53)
x=null
try{x=D.aP.wE(a2,!1)}catch(t){w=A.O(t)
s=B.d8("invalid_encoding","\u5907\u4efd\u6587\u4ef6\u4e0d\u662f UTF-8 \u6587\u672c\uff1a"+A.h(w),e,e)
throw A.e(s)}v=null
try{v=D.b5.ms(x,e)}catch(t){u=A.O(t)
s=B.d8("invalid_json","\u5907\u4efd JSON \u65e0\u6cd5\u89e3\u6790\uff1a"+A.h(u),e,e)
throw A.e(s)}s=y.G
if(!s.b(v))throw A.e(C.a5a)
r=y.N
q=y.X
p=A.eG(v,r,q)
o=p.h(0,"format")
if(o==null){n=p.h(0,"version")
if(typeof n=="string"&&C.bGX.n(0,n))throw A.e(B.d8(d,"\u68c0\u6d4b\u5230\u65e7\u683c\u5f0f "+n+a0,e,e))
throw A.e(C.a4N)}if(!J.i(o,"backup-2")){if(typeof o=="string"&&C.a0S.n(0,o))throw A.e(B.d8(d,"\u68c0\u6d4b\u5230\u65e7\u683c\u5f0f "+o+a0,e,e))
throw A.e(B.d8("invalid_format","\u4e0d\u652f\u6301\u7684\u5907\u4efd\u683c\u5f0f\uff1a"+A.h(o),e,e))}m=p.h(0,"formatVersion")
if(!A.dV(m))throw A.e(C.a59)
if(m!==2)throw A.e(B.d8("unsupported_version","\u4e0d\u652f\u6301\u7684 backup-2 \u7248\u672c\uff1a"+A.h(m)+"\uff0c\u5f53\u524d\u53ea\u63a5\u53d7 2",e,e))
l=p.h(0,a1)
if(!s.b(l))throw A.e(C.a54)
k=A.eG(l,r,q)
if(!J.i(k.h(0,"algorithm"),"sha256"))throw A.e(C.a57)
j=k.h(0,"payloadSha256")
i=k.h(0,"payloadBytes")
if(typeof j!="string"||!A.dV(i)||i<0)throw A.e(C.a4S)
h=A.eG(p,r,q)
h.O(0,a1)
g=A.pp(B.ht(h),e,e)
f=A.yf(D.fO.cs(D.bh.cs(g)).a)
s=D.bh.cs(g)
if(f!==j||s.length!==i)throw A.e(C.a4L)
return B.bZV(h)},
bZV(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2="duplicate_table",a3="table",a4=b1.h(0,"backupId"),a5=b1.h(0,"createdAt"),a6=b1.h(0,"appVersion"),a7=b1.h(0,"schemaVersion"),a8=b1.h(0,"schemaFingerprint"),a9=b1.h(0,"schema"),b0=b1.h(0,"tables")
if(typeof a4!="string"||D.o.bY(a4).length===0)throw A.e(C.a4U)
if(typeof a5!="string")throw A.e(C.a5d)
x=null
try{x=A.a58(a5).v4()}catch(w){throw A.e(C.a51)}if(typeof a6!="string")throw A.e(C.a58)
if(!A.dV(a7)||a7<0)throw A.e(C.a52)
if(typeof a8!="string"||a8.length!==64)throw A.e(C.a5b)
v=y.j
if(!v.b(a9)||!v.b(b0))throw A.e(C.a4W)
u=A.b([],y.k)
for(t=J.aD(a9);t.q();)u.push(B.bZX(t.gL()))
t=y.N
s=A.w(t,y.O)
for(r=u.length,q=0;q<u.length;u.length===r||(0,A.x)(u),++q){p=u[q]
o=p.a
if(!s.W(o))s.k(0,o,p)
else throw A.e(B.d8(a2,"\u8868\u5b9a\u4e49\u91cd\u590d\uff1a"+o,a1,o))}if(B.bCD(u)!==a8)throw A.e(C.a4M)
n=A.b([],y.x)
m=A.ax(t)
for(u=J.aD(b0),r=y.G;u.q();){l=u.gL()
if(!r.b(l)||typeof l.h(0,a3)!="string")throw A.e(C.a4R)
k=A.bj(l.h(0,a3))
if(!m.E(0,k))throw A.e(B.d8(a2,"\u6570\u636e\u8868\u91cd\u590d\uff1a"+k,a1,k))
p=s.O(0,k)
if(p==null)throw A.e(B.d8("unknown_table","\u6570\u636e\u8868\u6ca1\u6709 schema\uff1a"+k,a1,k))
n.push(B.bZY(l,p))}if(s.a!==0)throw A.e(B.d8("missing_table","schema \u4e2d\u58f0\u660e\u7684\u8868\u6ca1\u6709\u6570\u636e\uff1a"+s.gdk().ca(0,","),a1,a1))
j=b1.h(0,"inventory")
if(!r.b(j))throw A.e(C.a4Y)
i=A.eG(j,t,y.X)
if(!J.i(i.h(0,"tableCount"),n.length)||!J.i(i.h(0,"totalRows"),D.m.h7(n,0,new B.ayh(),y.S)))throw A.e(C.a56)
h=i.h(0,"tables")
if(!v.b(h))throw A.e(C.a4O)
for(v=J.aD(h);v.q();){l=v.gL()
if(!r.b(l))throw A.e(C.a4V)
g=l.h(0,a3)
f=l.h(0,"rowCount")
u=n.length
q=0
for(;;){if(!(q<u)){e=a1
break}d=n[q]
if(d.a.a===g){e=d
break}++q}if(e==null||!J.i(f,e.b.length))throw A.e(B.d8("inventory_mismatch","\u6570\u636e\u6e05\u5355\u8868 "+A.h(g)+" \u884c\u6570\u4e0d\u4e00\u81f4",a1,a1))}a0=new B.M_(a4,x,a6,a7,a8,A.el(n,y.e))
B.bCE(a0)
return a0},
bCE(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="workers",f=null,e="ledger_id",d="records",a0="worker_id",a1="scheme_id",a2="salary_paid",a3="advances",a4="settings"
for(x=a5.f,w=x.length,v=0;v<w;++v)B.c_0(x[v])
u=B.bZZ(a5.lh("ledgers"))
t=B.c__(a5.lh("schemes"))
x=y.N
w=A.w(x,y.f)
s=a5.lh(g)
s=s==null?f:s.b
if(s==null)s=D.c7
r=s.length
v=0
for(;v<r;++v){q=s[v]
p=q.h(0,"id")
if(typeof p!="string"||p.length===0)A.X(B.d8("invalid_id","id \u4e3a\u7a7a",f,f))
w.k(0,p,q)}s=a5.lh(g)
s=s==null?f:s.b
if(s==null)s=D.c7
r=s.length
v=0
for(;v<r;++v){q=s[v]
o=q.h(0,e)
o=typeof o=="string"?o:""
if(!u.n(0,o))B.yR(g,q,e,o)}s=a5.lh(d)
s=s==null?f:s.b
if(s==null)s=D.c7
r=s.length
v=0
for(;v<r;++v){q=s[v]
o=q.h(0,e)
o=typeof o=="string"?o:""
if(!u.n(0,o))B.yR(d,q,e,o)
n=q.h(0,a0)
n=typeof n=="string"?n:""
if(n.length!==0){m=w.h(0,n)
if(m!=null){l=m.h(0,e)
l=(typeof l=="string"?l:"")!==o}else l=!0
if(l)B.yR(d,q,a0,n)}k=q.h(0,a1)
k=A.dV(k)?k:0
if(k!==0&&!t.n(0,k))B.yR(d,q,a1,""+k)}s=a5.lh(a2)
s=s==null?f:s.b
if(s==null)s=D.c7
r=s.length
v=0
for(;v<r;++v){q=s[v]
o=q.h(0,e)
o=typeof o=="string"?o:""
if(!u.n(0,o))B.yR(a2,q,e,o)}s=a5.lh(a3)
s=s==null?f:s.b
if(s==null)s=D.c7
r=s.length
v=0
for(;v<r;++v){q=s[v]
o=q.h(0,e)
o=typeof o=="string"?o:""
if(!u.n(0,o))B.yR(a3,q,e,o)
n=q.h(0,a0)
n=typeof n=="string"?n:""
if(n.length!==0){m=w.h(0,n)
if(m!=null){l=m.h(0,e)
l=(typeof l=="string"?l:"")!==o}else l=!0
if(l)B.yR(a3,q,a0,n)}}w=a5.lh(a4)
w=w==null?f:w.b
if(w==null)w=D.c7
s=w.length
v=0
for(;v<s;++v){q=w[v]
if(J.i(q.h(0,"key"),"currentLedgerId")){p=q.h(0,"value")
p=typeof p=="string"?p:""
if(p.length!==0&&!u.n(0,p))B.yR(a4,q,"value",p)}}j=A.w(x,y.C)
x=a5.lh("tombstones")
x=x==null?f:x.b
if(x==null)x=D.c7
w=x.length
v=0
for(;v<w;++v){q=x[v]
i=q.h(0,"target_table")
i=typeof i=="string"?i:""
h=q.h(0,"id")
h=typeof h=="string"?h:""
if(i.length===0||h.length===0)continue
j.cR(i,new B.ayC()).E(0,h)}j.aX(0,new B.ayD(a5))},
c_0(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3="invalid_id",a4=a7.a,a5=a4.gR3(),a6=A.jd(a5,A.a1(a5).c)
a5=a4.a
x=C.Wl.h(0,a5)
if(x!=null)for(w=x.length,v=0;v<w;++v){u=x[v]
if(!a6.n(0,u))throw A.e(B.d8("missing_primary_key","\u8868 "+a5+" \u7f3a\u5c11\u4e1a\u52a1\u4e3b\u952e\u5b57\u6bb5 "+u,null,a5))}w=a4.gA7()
t=new A.a2(w,new B.ayB(),A.a1(w).i("a2<1,r>")).kj(0)
w=y.N
s=A.ax(w)
for(r=a7.b,q=r.length,p=A.u(t),o=p.i("nV<1>"),p=p.c,n=y.X,m=a5==="records",l=a4.b,k=A.u(a6),j=k.i("nV<1>"),k=k.c,i=0;i<q;++i){h=r[i]
for(g=new A.nV(a6,a6.r,j),g.c=a6.e;g.q();){f=g.d
if(f==null)f=k.a(f)
if(!h.W(f))throw A.e(B.d8("missing_field","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u7f3a\u5c11\u5b57\u6bb5 "+f,i,a5))}for(g=J.aD(h.gdk());g.q();){f=g.gL()
if(!a6.n(0,f))throw A.e(B.d8("unknown_field","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u5b58\u5728\u672a\u77e5\u5b57\u6bb5 "+f,i,a5))}for(g=l.length,v=0;v<l.length;l.length===g||(0,A.x)(l),++v){e=l[v]
f=e.a
d=h.h(0,f)
B.c_1(a5,i,e,d)
if(e.e>0&&e.b==="TEXT")if(typeof d!="string"||D.o.bY(d).length===0)throw A.e(B.d8(a3,"\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u4e3b\u952e "+f+" \u4e3a\u7a7a",i,a5))}if(m){g=h.h(0,"id")
g=(typeof g=="string"?g:"").length===0}else g=!1
if(g)throw A.e(B.d8(a3,"\u8868 records \u7b2c "+(i+1)+" \u884c id \u4e3a\u7a7a",i,a5))
if(t.a===0)continue
g=A.w(w,n)
for(f=new A.nV(t,t.r,o),f.c=t.e;f.q();){a0=f.d
if(a0==null)a0=p.a(a0)
g.k(0,a0,h.h(0,a0))}g=B.ht(g)
a1=new A.ci("")
a2=new A.ku(a1,[],A.la())
a2.jT(g)
g=a1.a
if(!s.E(0,g.charCodeAt(0)==0?g:g))throw A.e(B.d8("duplicate_primary_key","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u4e3b\u952e\u91cd\u590d",i,a5))}},
c_1(d,e,f,g){var x="invalid_field_value"
if(g==null){if(f.c||f.e>0)throw A.e(B.d8(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u80fd\u4e3a\u7a7a",e,d))
return}switch(f.b){case"INTEGER":if(!A.dV(g))throw A.e(B.d8(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6574\u6570",e,d))
break
case"REAL":if(typeof g!="number"||!isFinite(g))throw A.e(B.d8(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6709\u9650\u6570\u5b57",e,d))
break
case"TEXT":if(typeof g!="string")throw A.e(B.d8(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6587\u672c",e,d))
break
case"BLOB":if(!y.p.b(g)&&!y.L.b(g))throw A.e(B.d8(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u5b57\u8282\u6570\u636e",e,d))
break
case"NUMERIC":if(typeof g!="number")throw A.e(B.d8(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6570\u5b57",e,d))
break}},
bZZ(d){var x,w,v,u=A.ax(y.N),t=d==null?null:d.b
if(t==null)t=D.c7
x=t.length
w=0
for(;w<x;++w){v=t[w].h(0,"id")
if(typeof v!="string"||v.length===0)A.X(B.d8("invalid_id","id \u4e3a\u7a7a",null,null))
u.E(0,v)}return u},
c__(d){var x,w,v,u=A.ax(y.S),t=d==null?null:d.b
if(t==null)t=D.c7
x=t.length
w=0
for(;w<x;++w){v=t[w].h(0,"id")
u.E(0,A.dV(v)?v:0)}return u},
yR(d,e,f,g){throw A.e(B.d8("missing_relation","\u8868 "+d+" \u7684 "+f+" \u6307\u5411\u4e0d\u5b58\u5728\u7684\u5173\u8054\uff1a"+g,null,d))},
cdI(d){return'"'+A.cZ(d,'"','""')+'"'},
M0:function M0(d,e){this.a=d
this.b=e},
dW:function dW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
kG:function kG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
of:function of(d,e){this.a=d
this.b=e},
ayz:function ayz(){},
ayA:function ayA(){},
ayy:function ayy(){},
vz:function vz(d,e){this.a=d
this.b=e},
M_:function M_(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ayg:function ayg(){},
ayi:function ayi(){},
ayl:function ayl(d){this.a=d},
ayj:function ayj(){},
ayk:function ayk(){},
ayh:function ayh(){},
ayC:function ayC(){},
ayD:function ayD(d){this.a=d},
ayB:function ayB(){},
Fk:function Fk(d){this.a=d},
aEj:function aEj(){},
aEi:function aEi(){},
aym:function aym(d,e,f){this.a=d
this.b=e
this.c=f},
pN:function pN(){this.d=this.c=this.b=0},
yQ:function yQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vy:function vy(d,e,f,g,h,i,j,k,l,m){var _=this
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
M1:function M1(d,e){this.a=d
this.b=e},
ayv:function ayv(){},
ayx:function ayx(d){this.a=d},
ayw:function ayw(d){this.a=d},
ayu:function ayu(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ayt:function ayt(){},
ays:function ays(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ayp:function ayp(){},
ayq:function ayq(){},
ayr:function ayr(){},
ayo:function ayo(){},
ayn:function ayn(d){this.a=d},
c0p(){return new A.aG(Date.now(),0,!1)}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[7],B)
C=c[17]
B.asE.prototype={
amv(d,e,f){var x=null
return A.dU(A.b([this.ax],y.n),x,x,x,x,x,x,x,x,e,x)}}
B.ar9.prototype={
Ty(d){if(!this.a.glu())return
this.azB(d)
this.x.a.toString}}
B.Sm.prototype={
a2(){return new B.Z1(new A.b9(null,y.U))}}
B.Z1.prototype={
gyz(){var x,w=null
this.a.toString
x=this.e
if(x==null){x=A.th(!0,w,!0,!0,w,w,!0)
this.e=x}return x},
ga34(){var x=this.w
x===$&&A.a()
return x},
glu(){this.a.toString
return!0},
ak(){var x,w=this,v=null
w.aH()
w.r=new B.ar9(w,w)
x=A.dU(v,v,v,v,v,v,v,v,v,v,w.a.c)
x=B.bRC(x)
w.d=x
x.au(w.gag3())
w.gyz().au(w.gaik())},
bs(d){var x,w,v=this,u=null
v.bT(d)
x=v.a.c
if(x!==d.c){x=v.d
x===$&&A.a()
w=v.gag3()
x.T(w)
x=v.d
x.az$=$.au()
x.aw$=0
x=A.dU(u,u,u,u,u,u,u,u,u,u,v.a.c)
x=B.bRC(x)
v.d=x
x.au(w)}v.a.toString
if(v.gyz().gdV()){x=v.d
x===$&&A.a()
x=x.a.b
x=x.a===x.b}else x=!1
if(x)v.f=!1
else v.f=!0},
m(){var x,w=this
w.gyz().T(w.gaik())
x=w.e
if(x!=null)x.m()
x=w.d
x===$&&A.a()
x.az$=$.au()
x.aw$=0
w.aD()},
aVm(){var x,w,v=this
if(v.gyz().gdV()){x=v.d
x===$&&A.a()
x=x.a.b
w=x.a!==x.b}else w=!0
if(w===v.f)return
v.C(new B.bpk(v,w))},
b0Z(){if(!this.gyz().gdV()&&$.cq.p4$===D.e7){var x=this.d
x===$&&A.a()
x.mI(new A.cm(x.a.a,D.bE,D.b0))}},
b10(d,e){var x,w=this,v=w.b13(e)
if(v!==w.f)w.C(new B.bpj(w,v))
w.a.toString
x=w.c
x.toString
switch(A.l(x).w.a){case 2:case 4:if(e===D.dY){x=w.x.gad()
if(x!=null)x.oO(d.gug())}return
case 0:case 1:case 3:case 5:break}},
b12(){var x=this.d
x===$&&A.a()
x=x.a.b
if(x.a===x.b)this.x.gad().a5P()},
b13(d){var x,w=this.r
w===$&&A.a()
if(!w.b)return!1
w=this.d
w===$&&A.a()
w=w.a
x=w.b
if(x.a===x.b)return!1
if(d===D.cI)return!1
if(d===D.dY)return!0
if(w.a.length!==0)return!0
return!1},
G(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.l(d),e=d.aa(y.Z)
if(e==null)e=D.is
x=h.gyz()
h.a.toString
w=!0
v=!0
u=g
t=g
switch(f.w.a){case 2:s=A.q0(d)
h.w=!0
r=$.bJ7()
h.a.toString
q=e.w
if(q==null)q=s.giw()
p=e.x
if(p==null)p=s.giw().bS(0.4)
u=new A.t(-2/A.bN(d,D.fg,y.w).w.b,0)
t=D.hZ
break
case 4:s=A.q0(d)
h.w=!1
r=$.bJ6()
h.a.toString
q=e.w
if(q==null)q=s.giw()
p=e.x
if(p==null)p=s.giw().bS(0.4)
u=new A.t(-2/A.bN(d,D.fg,y.w).w.b,0)
t=D.hZ
break
case 0:case 1:h.w=!1
r=$.bJg()
q=e.w
if(q==null)q=f.ax.b
p=e.x
if(p==null)p=f.ax.b.bS(0.4)
w=!1
v=!1
break
case 3:case 5:h.w=!1
r=$.bCe()
q=e.w
if(q==null)q=f.ax.b
p=e.x
if(p==null)p=f.ax.b.bS(0.4)
w=!1
v=!1
break
default:p=g
q=p
v=q
w=v
r=w}o=d.aa(y.D)
if(o==null)o=D.vA
n=h.a.f
if(n.a)n=o.w.cq(n)
h.a.toString
A:{break A}m=h.f
l=h.d
l===$&&A.a()
k=o.x
if(k==null)k=D.aL
j=r
i=$.bIo()
m=A.bLi(g,g,g,g,!1,D.jQ,D.I,g,B.chK(),l,q,g,u,v,t,2,D.W,!0,g,!0,!0,!1,x,!1,D.bt,g,g,h.x,D.cb,g,i,o.Q,g,g,!1,"\u2022",g,g,g,h.gb1_(),h.gb11(),g,g,g,w,!0,!0,g,!0,g,g,D.bK,g,g,p,j,g,g,!1,m,g,g,g,C.bJu,n,!0,k,D.bL,g,o.at,g,g,o.as,g,g)
h.a.toString
l=h.r
l===$&&A.a()
return A.c_(g,g,g,l.amp(D.ec,new A.fQ(m,g)),!1,g,g,!1,g,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new B.bpl(h),g,g,g,g,g,g,g,g,g,g,g,g,D.ad,g)},
gaM(){return this.x}}
B.vv.prototype={
H(){return"BackupFileFormat."+this.b}}
B.hd.prototype={
j(d){var x,w,v=this,u=v.c
u=u==null?"":", table="+u
x=v.d
x=x==null?"":", field="+x
w=v.e
w=w==null?"":", row="+A.h(w)
return"BackupImportException("+v.a+u+x+w+"): "+v.b},
$ibo:1}
B.eK.prototype={
fU(){var x,w=this,v=A.w(y.N,y.X)
v.k(0,"code",w.a)
x=w.b
if(x!=null)v.k(0,"table",x)
x=w.c
if(x!=null)v.k(0,"field",x)
x=w.d
if(x!=null)v.k(0,"rowIndex",x)
v.k(0,"message",w.e)
x=w.f
if(x.gd6(x))v.k(0,"details",x)
return v},
j(d){var x,w=this,v=w.b
if(v==null)v=""
else{x=w.c
x=x==null?"":"."+x
x=" ["+v+x+"]"
v=x}x=w.d
x=x==null?"":" row="+A.h(x)
return w.a+v+x+": "+w.e}}
B.LZ.prototype={}
B.vw.prototype={}
B.a1V.prototype={
a3N(d){return this.bey(d)},
bey(d){var x=0,w=A.p(y.Q),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a3N=A.q(function(e,a0){if(e===1)return A.m(a0,w)
for(;;)switch(x){case 0:h=A.yf(D.fO.cs(d).a)
g=u.N0(d)
f=u.XI(g)
if(f===C.ho){t=B.bJR(d)
s=J.a0(d)
r=t.lh("records")
r=r==null?null:r.b.length
if(r==null)r=0
t.lh("ledgers")
q=t.lh("salary_paid")
q=q==null?null:q.b.length
if(q==null)q=0
p=A.w(y.N,y.S)
for(o=t.f,n=o.length,m=0;m<n;++m){l=o[m]
p.k(0,l.a.a,l.b.length)}k=B.ceg(t)
j=y.s
i=A.b([],j)
for(m=0;m<n;++m)i.push(o[m].a.a)
o=A.b([],j)
for(n=new A.dZ(g,g.r,g.e);n.q();)o.push(n.d)
v=new B.LZ(f,"formatVersion=2",s,h,t.b,r,q,p,k,i,D.b_)
x=1
break}v=B.bEb(g,f,J.a0(d),h).bkt()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$a3N,w)},
N6(d){return this.aK3(d)},
aK3(d){var x=0,w=A.p(y.a),v,u=this
var $async$N6=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.C2(d),$async$N6)
case 3:v=u.XI(u.N0(f))
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$N6,w)},
Ak(d,e,f,g,h){return this.bjS(d,e,f,g,h)},
bjS(d,e,f,g,a0){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Ak=A.q(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:i=null
u=4
x=7
return A.c(s.N6(e),$async$Ak)
case 7:i=a2
x=i===C.ho?8:9
break
case 8:x=10
return A.c(s.b.KJ(d,e,f,g),$async$Ak)
case 10:r=a2
k=s.ad8(r)
v=k
x=1
break
case 9:x=11
return A.c(s.C2(e),$async$Ak)
case 11:q=a2
p=s.N0(q)
o=B.bEb(p,i,J.a0(q),A.yf(D.fO.cs(q).a))
x=12
return A.c(s.c.bjQ(o,f,g,a0),$async$Ak)
case 12:k=a2
v=k
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
k=A.O(h)
if(k instanceof B.hd){n=k
v=s.Go(n,f,i)
x=1
break}else if(k instanceof B.dW){m=k
v=s.acM(m,f,i)
x=1
break}else{l=k
k=i
v=s.Go(new B.hd("restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+A.h(l),null,null,null),f,k)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Ak,w)},
Ek(d,e,f,g,h,i){return this.bjO(d,e,f,g,h,i)},
bjN(d,e,f,g,h){return this.Ek(d,null,e,f,g,h)},
bjM(d,e,f,g){return this.Ek(d,e,f,!1,!1,g)},
bjO(d,e,f,g,h,a0){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Ek=A.q(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:j=null
u=4
r=s.N0(d)
j=s.XI(r)
x=j===C.ho?7:8
break
case 7:x=9
return A.c(s.b.Ug(d,e,f),$async$Ek)
case 9:q=a2
l=s.ad8(q)
v=l
x=1
break
case 8:p=B.bEb(r,j,d.length,A.yf(D.fO.cs(d).a))
x=10
return A.c(s.c.xv(p,f,g,h,null,a0),$async$Ek)
case 10:l=a2
v=l
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
l=A.O(i)
if(l instanceof B.hd){o=l
v=s.Go(o,f,j)
x=1
break}else if(l instanceof B.dW){n=l
v=s.acM(n,f,j)
x=1
break}else{m=l
l=j
v=s.Go(new B.hd("restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+A.h(m),null,null,null),f,l)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Ek,w)},
acM(d,e,f){return this.Go(new B.hd(d.a,d.b,d.c,null,d.d),e,f)},
ad8(d){var x,w,v,u,t,s=A.b([],y.F)
for(x=d.y,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v){u=x[v]
t=u.c
s.push(new B.eK(t,u.a,null,u.b,"backup-2 \u51b2\u7a81\uff1a"+t,u.e))}return new B.vw(d.a,C.ho,d.b,d.d,d.e,d.f,d.r,d.w,d.x,s,d.z)},
Go(d,e,f){var x=d.a,w=d.b
return new B.vw(!1,f,e,0,0,0,null,x,w,A.b([new B.eK(x,d.c,d.d,d.e,w,C.fx)],y.F),C.kB)},
C2(d){return this.aZr(d)},
aZr(d){var x=0,w=A.p(y.L),v
var $async$C2=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:v=A.hS(d)
x=2
return A.c(v.j5(),$async$C2)
case 2:if(!f)throw A.e(C.a4H)
x=3
return A.c(v.mx(0),$async$C2)
case 3:return A.n(null,w)}})
return A.o($async$C2,w)},
N0(d){var x,w,v,u,t,s=null,r=null
try{r=D.aP.wE(d,!1)}catch(u){x=A.O(u)
t=B.dr("invalid_encoding","\u5907\u4efd\u6587\u4ef6\u4e0d\u662f UTF-8 \u6587\u672c\uff1a"+A.h(x),s,s,s)
throw A.e(t)}w=null
try{w=D.b5.ms(r,s)}catch(u){v=A.O(u)
t=B.dr("invalid_json","\u5907\u4efd JSON \u65e0\u6cd5\u89e3\u6790\uff1a"+A.h(v),s,s,s)
throw A.e(t)}if(!y.G.b(w))throw A.e(C.a4z)
return A.eG(w,y.N,y.X)},
XI(d){var x,w=null,v="unknown_format",u=d.h(0,"format")
if(u!=null){if(typeof u!="string"||D.o.bY(u).length===0)throw A.e(C.a4G)
if(u==="backup-2"){if(d.W("version"))throw A.e(C.a4E)
return C.ho}if(C.a0S.n(0,u))throw A.e(B.dr("format_conflict","\u65e7\u683c\u5f0f\u4e0d\u5e94\u4f7f\u7528 format \u5b57\u6bb5\uff1a"+u+"\uff1b\u62d2\u7edd\u6309 format \u731c\u6d4b",w,w,w))
throw A.e(B.dr(v,"\u4e0d\u652f\u6301\u7684\u5907\u4efd\u683c\u5f0f\u6807\u8bc6\uff1a"+u,w,w,w))}x=d.h(0,"version")
if(typeof x=="string")switch(x){case"backup-1":return C.uJ
case"auto-backup-1":return C.jw
case"upgrade-backup":return C.uK
default:throw A.e(B.dr(v,"\u4e0d\u652f\u6301\u7684\u5907\u4efd\u7248\u672c\u6807\u8bc6\uff1a"+x,w,w,w))}if(d.W("backupVersion"))throw A.e(C.a4y)
throw A.e(C.a4A)}}
B.aLd.prototype={
bkt(){var x=this,w=x.a,v=A.lq(x.c,0,!1),u=x.f.length,t=x.r.length,s=A.R(["records",u,"salary_paid",t,"ledgers",x.e.length,"workers",0,"schemes",0,"settings",0,"advances",0],y.N,y.S),r=new B.aLf(x).$0(),q=x.gaSw(),p=A.b([],y.s)
if(w!==C.jw)p.push("ledgers")
p.push("workers")
p.push("schemes")
p.push("settings")
p.push("advances")
return new B.LZ(w,x.b,x.x,x.y,new A.aG(v,0,!1),u,t,s,r,q,p)},
gaSw(){switch(this.a.a){case 1:var x=C.Qt
break
case 3:x=C.Qt
break
case 2:x=C.bk5
break
case 0:x=D.b_
break
default:x=null}return x}}
B.a8y.prototype={
xv(d,e,f,g,h,i){return this.bjR(d,e,f,g,h,i)},
bjQ(d,e,f,g){return this.xv(d,e,!1,!1,f,g)},
bjR(b3,b4,b5,b6,b7,b8){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$xv=A.q(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b1={}
b1.a=null
u=4
a4=s.a
x=7
return A.c(a4.xo(),$async$xv)
case 7:r=c0
a5=y.N
q=A.w(a5,y.O)
for(a6=J.aD(r);a6.q();){p=a6.gL()
J.aO(q,p.a,p)}o=q
s.a_t(o,"records",C.n7.gp(C.n7))
s.a_t(o,"salary_paid",C.kW.gp(C.kW))
s.a_t(o,"ledgers",C.zG.gp(C.zG))
q=J.z(o,"records").gR3()
a7=A.jd(q,A.a1(q).c)
a8=C.n7.hy(a7)
a9=a7.hy(C.n7)
if(a8.gd6(a8)||a9.gd6(a9))A.X(B.dr("schema_mismatch","records \u8868\u7ed3\u6784\u4e0d\u5339\u914d\uff1b\u7f3a\u5c11 "+a8.ca(0,",")+"\uff0c\u591a\u51fa "+a9.ca(0,","),null,null,"records"))
q=J.z(o,"salary_paid").gR3()
a7=A.jd(q,A.a1(q).c)
if(a7.a!==C.kW.gp(C.kW)||!a7.a1W(C.kW))A.X(C.a4D)
q=J.z(o,"ledgers").gR3()
a7=A.jd(q,A.a1(q).c)
if(a7.a!==3||!a7.a1W(A.d1(["id","name","created_at"],a5)))A.X(C.a4I)
x=8
return A.c(a4.oc(r),$async$xv)
case 8:n=c0
m=s.Oo(J.z(n,"ledgers"))
l=A.ax(a5)
for(q=J.aD(m);q.q();){k=q.gL()
if(typeof J.z(k,"id")=="string"){a6=J.z(k,"id")
a6.toString
J.c3(l,A.bj(a6))}}j=l
if(b8!=null&&b8.length!==0&&!J.fJ(j,b8)){q=B.dr("missing_relation","\u6307\u5b9a\u7684\u76ee\u6807\u8d26\u672c\u4e0d\u5b58\u5728\uff1a"+b8,"id",null,"ledgers")
throw A.e(q)}q=J.z(o,"records")
q.toString
s.Wx("records",q,J.z(n,"records"))
q=J.z(o,"salary_paid")
q.toString
s.Wx("salary_paid",q,J.z(n,"salary_paid"))
q=J.z(o,"ledgers")
q.toString
s.Wx("ledgers",q,J.z(n,"ledgers"))
if(b4===C.nP&&s.aSg(n))throw A.e(C.a4J)
x=b4===C.ls?9:10
break
case 9:x=b7==null?11:13
break
case 11:if(!b6)throw A.e(C.a4B)
x=12
break
case 13:x=14
return A.c(b7.nS(!0),$async$xv)
case 14:case 12:case 10:q=A.J(b3.w,y.q)
i=q
h=i
g=s.aYw(b3,n,b4,h)
f=A.fx(j,a5)
q=g.a
J.vk(f,new A.bO(q,A.u(q).i("bO<1>")))
e=f
f=J.z(o,"records")
f.toString
d=s.aYx(b3,f,e,b8,n,h)
f=J.z(o,"salary_paid")
f.toString
a0=s.aYy(b3,f,e,b8,h)
a1=A.cj()
x=15
return A.c(a4.a.v5(new B.aLm(b1,s,r,n,g,h,d,b4,b5,a0,a1,b3),y.P),$async$xv)
case 15:a4=a1.bv()
v=a4
x=1
break
u=2
x=6
break
case 4:u=3
b2=t.pop()
q=A.O(b2)
if(q instanceof B.hd){a2=q
v=new B.vw(!1,b3.a,b4,0,0,0,b1.a,a2.a,a2.b,A.b([new B.eK(a2.a,a2.c,a2.d,a2.e,a2.b,C.fx)],y.F),C.kB)
x=1
break}else{a3=q
q=b1.a
l=A.h(a3)
i=A.b([new B.eK("restore_failed",null,null,null,A.h(a3),C.fx)],y.F)
v=new B.vw(!1,b3.a,b4,0,0,0,q,"restore_failed","\u65e7\u683c\u5f0f\u6062\u590d\u5931\u8d25\uff1a"+l,i,C.kB)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$xv,w)},
a_t(d,e,f){var x,w=null,v="schema_mismatch",u=d.h(0,e)
if(u==null)throw A.e(B.dr(v,"\u76ee\u6807\u5e93\u7f3a\u5c11\u8868 "+e,w,w,e))
x=u.b.length
if(x!==f)throw A.e(B.dr(v,"\u76ee\u6807\u5e93 "+e+" \u5217\u6570\u4e3a "+x+"\uff0c\u671f\u671b "+f,w,w,e))},
Wx(d,e,f){var x,w,v,u=A.ax(y.N),t=f==null?D.c7:f
for(x=J.b2(t),w=0;w<x.gp(t);++w){v=this.b04(d,e,x.h(t,w))
if(!u.E(0,v))throw A.e(B.dr("target_duplicate_key","\u76ee\u6807\u5e93 "+d+" \u5b58\u5728\u91cd\u590d\u4e1a\u52a1\u4e3b\u952e\uff1a"+v,null,w,d))}},
aSg(d){var x,w,v
for(x=["records","salary_paid","workers","advances"],w=0;w<4;++w){v=d.h(0,x[w])
v=v==null?null:J.fK(v)
if(v===!0)return!0}return!1},
aYw(d,e,f,a0){var x,w,v,u,t,s,r,q,p,o,n="id",m="createdAt",l=y.N,k=y.f,j=A.w(l,k),i=A.w(l,k),h=A.b([],y.F),g=new B.bg_(j,i,h)
if(d.a!==C.jw)return g
k=A.w(l,k)
for(x=J.aD(this.Oo(e.h(0,"ledgers")));x.q();){w=x.gL()
if(typeof w.h(0,n)=="string"){v=w.h(0,n)
v.toString
k.k(0,A.bj(v),w)}}for(x=d.e,w=y.X,v=d.c,u=0;u<x.length;++u){t=x[u]
s=t.h(0,n)
s.toString
A.bj(s)
r=A.bj(t.h(0,"name"))
q=B.bzF(t.h(0,m),m)
p=A.R(["id",s,"name",r,"created_at",q==null?v:q],l,w)
o=k.h(0,s)
if(o!=null)if(this.a_F(p,o))i.k(0,s,p)
else h.push(new B.eK("same_key_different_data","ledgers",n,u,"\u76ee\u6807\u5e93\u5df2\u6709\u540c id \u8d26\u672c\u4f46\u540d\u79f0/\u521b\u5efa\u65f6\u95f4\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.R(["existing",o,"incoming",p],l,w)))
else{j.k(0,s,p)
k.k(0,s,p)}}return g},
aYx(b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2="id",a3="deleted_at",a4="ledger_id",a5="records",a6="worker_id",a7="dangling_relation",a8="scheme_id",a9=y.S,b0=A.w(a9,y.f),b1=y.N,b2=A.ax(b1)
for(x=J.aD(a1.Oo(b7.h(0,"workers")));x.q();){w=x.gL()
if(typeof w.h(0,a2)=="string"){v=w.h(0,a2)
v.toString
v=A.bj(v).length!==0}else v=!1
if(v){w=w.h(0,a2)
w.toString
b2.E(0,A.bj(w))}}x=A.ax(a9)
for(w=J.aD(a1.Oo(b7.h(0,"schemes")));w.q();){v=w.gL()
if(typeof v.h(0,a2)=="number"){v=v.h(0,a2)
v.toString
x.E(0,D.i.B(A.hI(v)))}}u=A.w(b1,a9)
t=A.w(b1,a9)
for(a9=b3.f,w=y.X,v=b6!=null,s=b4.b,r=b3.c,q=0;q<a9.length;++q){p=a9[q]
o=p.h(0,a2)
o.toString
A.bj(o)
n=A.w(b1,w)
for(m=s.length,l=0;l<s.length;s.length===m||(0,A.x)(s),++l){k=s[l]
j=k.a
if(p.W(j)&&p.h(0,j)!=null)n.k(0,j,a1.X8(p.h(0,j),k))
else{n.k(0,j,a1.X8(a1.ah7(j,r),k))
if(k.c||j==="updated_at"||j==="created_at"){i=u.h(0,j)
u.k(0,j,(i==null?0:i)+1)
t.cR(j,new B.aLi(q))}}}if(typeof n.h(0,a3)=="number"){m=n.h(0,a3)
m.toString
m=D.i.B(A.hI(m))<=0}else m=!1
if(m)n.k(0,a3,null)
if(typeof p.h(0,a4)=="string"){m=p.h(0,a4)
m.toString
A.bj(m)
h=m}else h=""
m=h.length===0
if(!m&&b5.n(0,h))g=h
else if(v&&b6.length!==0&&b5.n(0,b6)){b8.push(new B.eK("ledger_remapped",a5,a4,q,"\u8bb0\u5f55\u539f ledger_id \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u6309\u663e\u5f0f\u76ee\u6807\u8d26\u672c\u6620\u5c04",A.R(["from",h,"to",b6],b1,w)))
g=b6}else if(m&&b5.a===1){f=b5.e
if(f==null)A.X(A.aC("No elements"))
g=f.a
b8.push(new B.eK("ledger_fallback_sole",a5,a4,q,"\u8bb0\u5f55\u7f3a\u5c11 ledger_id\uff0c\u76ee\u6807\u5e93\u4ec5\u6709\u4e00\u4e2a\u8d26\u672c\uff0c\u6309\u8be5\u8d26\u672c\u6062\u590d",A.R(["to",g],b1,w)))}else throw A.e(B.dr("missing_relation","\u8bb0\u5f55 "+o+" \u7684 ledger_id="+h+" \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u4e14\u672a\u63d0\u4f9b\u6709\u6548 targetLedgerId",a4,q,a5))
n.k(0,a4,g)
e=A.b_(n.h(0,a6))
if(e==null)e=""
if(e.length!==0&&!b2.n(0,e)){b8.push(new B.eK(a7,a5,a6,q,"\u65e7\u683c\u5f0f\u4e0d\u542b workers \u8868\uff0c\u8bb0\u5f55\u7684 worker_id \u5728\u76ee\u6807\u5e93\u65e0\u5bf9\u5e94\u5de5\u4eba\uff1b\u5df2\u6e05\u7a7a\uff0c\u907f\u514d\u4ea7\u751f\u60ac\u7a7a\u5916\u952e",A.R(["worker_id",e,"action","cleared"],b1,w)))
n.k(0,a6,"")}o=A.cs(n.h(0,a8))
d=o==null?null:D.i.B(o)
if(d==null)d=0
if(d!==0&&!x.n(0,d)){b8.push(new B.eK(a7,a5,a8,q,"\u65e7\u683c\u5f0f\u4e0d\u542b schemes \u8868\uff0c\u8bb0\u5f55\u7684 scheme_id \u5728\u76ee\u6807\u5e93\u65e0\u5bf9\u5e94\u65b9\u6848\uff1b\u5df2\u91cd\u7f6e\u4e3a 0\uff0c\u907f\u514d\u4ea7\u751f\u60ac\u7a7a\u5916\u952e",A.R(["scheme_id",d,"action","reset_zero"],b1,w)))
n.k(0,a8,0)}if(n.h(0,a3)!=null)b8.push(new B.eK("soft_deleted_row_preserved",a5,a3,q,"\u6e90\u6587\u4ef6\u5305\u542b\u8f6f\u5220\u9664\u8bb0\u5f55\uff0c\u5df2\u4fdd\u7559 deleted_at \u539f\u503c",A.R(["deleted_at",n.h(0,a3)],b1,w)))
b0.k(0,q,n)}for(a9=new A.dA(u,u.$ti.i("dA<1,2>")).ga0(0);a9.q();){a0=a9.d
b2=a0.a
b8.push(new B.eK("legacy_default_applied",a5,b2,t.h(0,b2),"records \u7f3a\u5c11 "+b2+"\uff0c\u6309\u65e7\u7248 WorkRecord.fromMap \u517c\u5bb9\u89c4\u5219\u4f7f\u7528\u9ed8\u8ba4\u503c",A.R(["affectedRows",a0.b,"default",a1.ah7(b2,r)],b1,w)))}return new B.bnC(b0)},
ah7(d,e){if(C.Wz.W(d))return C.Wz.h(0,d)
if(C.Wh.W(d))return C.Wh.h(0,d)
if(C.Wx.W(d))return C.Wx.h(0,d)
switch(d){case"updated_at":case"created_at":return e
default:return null}},
aYy(a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="ledger_id",a0="salary_paid",a1="period_label",a2="paid_date",a3="created_at",a4="updated_at",a5=y.S,a6=A.w(a5,y.f),a7=y.N,a8=A.w(a7,a5)
for(a5=a9.r,x=b0.b,w=y.X,v=b2!=null,u=a9.c,t=0;t<a5.length;++t){s=a5[t]
r=s.h(0,"period_key")
r.toString
A.bj(r)
if(typeof s.h(0,d)=="string"){q=s.h(0,d)
q.toString
A.bj(q)
p=q}else p=""
q=p.length===0
if(!q&&b1.n(0,p))o=p
else if(v&&b2.length!==0&&b1.n(0,b2)){b3.push(new B.eK("ledger_remapped",a0,d,t,"\u5de5\u8d44\u5df2\u9886\u8bb0\u5f55\u7684 ledger_id \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u6309\u663e\u5f0f\u76ee\u6807\u8d26\u672c\u6620\u5c04",A.R(["from",p,"to",b2],a7,w)))
o=b2}else if(q&&b1.a===1){n=b1.e
if(n==null)A.X(A.aC("No elements"))
o=n.a
b3.push(new B.eK("ledger_fallback_sole",a0,d,t,"\u5de5\u8d44\u5df2\u9886\u8bb0\u5f55\u7f3a\u5c11 ledger_id\uff0c\u76ee\u6807\u5e93\u4ec5\u6709\u4e00\u4e2a\u8d26\u672c\uff0c\u6309\u8be5\u8d26\u672c\u6062\u590d",A.R(["to",o],a7,w)))}else throw A.e(B.dr("missing_relation","salaryPaid \u7684 ledger_id="+p+" \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728",d,t,a0))
if(typeof s.h(0,a1)=="string"){q=s.h(0,a1)
q.toString
A.bj(q)}else q=""
m=B.cdC(s.h(0,"amount_snapshot"))
if(m==null)m=0
if(typeof s.h(0,a2)=="string"){l=s.h(0,a2)
l.toString
A.bj(l)}else l=""
k=B.bzF(s.h(0,a3),a3)
if(k==null)k=u
j=B.bzF(s.h(0,a4),a4)
i=A.R(["ledger_id",o,"period_key",r,"period_label",q,"amount_snapshot",m,"paid_date",l,"created_at",k,"updated_at",j==null?u:j],a7,w)
for(r=["period_label","amount_snapshot","paid_date","created_at","updated_at"],h=0;h<5;++h){g=r[h]
if(!s.W(g)||s.h(0,g)==null){q=a8.h(0,g)
a8.k(0,g,(q==null?0:q)+1)}}r=A.w(a7,w)
for(q=x.length,h=0;h<x.length;x.length===q||(0,A.x)(x),++h){f=x[h]
m=f.a
r.k(0,m,this.X8(i.h(0,m),f))}a6.k(0,t,r)}for(a5=new A.dA(a8,a8.$ti.i("dA<1,2>")).ga0(0);a5.q();){e=a5.d
x=e.a
b3.push(new B.eK("legacy_default_applied",a0,x,null,"salaryPaid \u7f3a\u5c11 "+x+"\uff0c\u6309\u65e7\u7248\u5bfc\u5165\u89c4\u5219\u4f7f\u7528\u9ed8\u8ba4\u503c",A.R(["affectedRows",e.b],a7,w)))}return new B.bp9(a6)},
X8(d,e){var x,w=null,v="invalid_type"
if(d==null){if(e.c){x=e.a
throw A.e(B.dr("missing_field","\u5b57\u6bb5 "+x+" \u4e0d\u5141\u8bb8\u4e3a\u7a7a",x,w,w))}return w}switch(e.b){case"INTEGER":if(A.hJ(d))return d?1:0
if(typeof d=="number"){x=D.i.B(d)
if(d!==x){x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6574\u6570",x,w,w))}return x}x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6574\u6570",x,w,w))
case"REAL":if(typeof d=="number")return d
x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6570\u5b57",x,w,w))
case"TEXT":if(typeof d=="string")return d
if(typeof d=="number"||A.hJ(d))return J.bA(d)
x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6587\u672c",x,w,w))
case"BLOB":if(y.L.b(d))return d
x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u4e8c\u8fdb\u5236",x,w,w))
default:return d}},
aEe(d,e,f,g){var x,w,v,u=d.h(0,"ledgers")
u.toString
for(x=e.a,x=new A.dK(x,x.r,x.e);x.q();){u.push(x.d);++f.b}for(u=e.b,u=new A.dK(u,u.r,u.e);u.q();)++f.c
for(u=e.c,x=u.length,w=0;w<u.length;u.length===x||(0,A.x)(u),++w){v=u[w];++f.d
g.push(v)}},
aEh(d,e,f,g,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="records",j="ledger_id",i="id",h=d.h(0,k)
h.toString
x=g===C.ls
if(x&&e.a.a!==0){w=A.ax(y.N)
for(v=e.a,v=new A.dK(v,v.r,v.e);v.q();){u=v.d
if(typeof u.h(0,j)=="string"){u=u.h(0,j)
u.toString
w.E(0,A.bj(u))}}v=A.b([],y.d)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.x)(h),++t){s=h[t]
if(!w.n(0,s.h(0,j)))v.push(s)}D.m.a1(h)
D.m.N(h,v)}w=y.N
v=A.w(w,y.f)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.x)(h),++t){s=h[t]
if(typeof s.h(0,i)=="string"){r=s.h(0,i)
r.toString
v.k(0,A.bj(r),s)}}for(u=e.a,u=new A.dA(u,A.u(u).i("dA<1,2>")).ga0(0),r=g===C.jx,q=y.X,p=h.$flags|0;u.q();){o=u.d
n=o.a
s=o.b
m=s.h(0,i)
m.toString
A.bj(m)
l=v.h(0,m)
if(l!=null){if(r){if(this.a_F(s,l))++f.c
else if(a1){p&1&&A.d(h,16)
D.m.Pa(h,new B.aLg(m),!0)
h.push(s)
v.k(0,m,s);++f.b
a0.push(new B.eK("conflict_taken_from_cloud",k,i,n,"\u540c id \u51b2\u7a81\u6309\u7528\u6237\u9009\u62e9\u91c7\u7528\u4e91\u7aef\u8bb0\u5f55\uff0c\u672c\u5730\u539f\u884c\u5df2\u66ff\u6362",A.R(["existing",l,"incoming",s],w,q)))}else{++f.d
a0.push(new B.eK("same_key_different_data",k,i,n,"\u76ee\u6807\u5e93\u5df2\u6709\u540c id \u8bb0\u5f55\u4f46\u5b57\u6bb5\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.R(["existing",l,"incoming",s],w,q)))}continue}if(x)throw A.e(B.dr("duplicate_primary_key","\u8986\u76d6\u6062\u590d\u65f6\u8bb0\u5f55 "+m+" \u4ecd\u5b58\u5728\u4e8e\u672a\u88ab\u6e05\u7406\u7684\u8d26\u672c\uff0c\u62d2\u7edd\u91cd\u590d\u4e3b\u952e",i,n,k))}h.push(s)
v.k(0,m,s);++f.b}},
aEi(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="salary_paid",j="ledger_id",i="period_key",h=d.h(0,k),g=y.N,f=A.w(g,y.f)
for(x=h.length,w=y.X,v=0;v<h.length;h.length===x||(0,A.x)(h),++v){u=h[v]
t=B.ht(A.R(["ledger_id",u.h(0,j),"period_key",u.h(0,i)],g,w))
s=new A.ci("")
r=new A.ku(s,[],A.la())
r.jT(t)
t=s.a
f.k(0,t.charCodeAt(0)==0?t:t,u)}for(x=e.a,x=new A.dA(x,A.u(x).i("dA<1,2>")).ga0(0),q=h.$flags|0,t=a1===C.jx;x.q();){p=x.d
o=p.a
u=p.b
n=B.ht(A.R(["ledger_id",u.h(0,j),"period_key",u.h(0,i)],g,w))
s=new A.ci("")
r=new A.ku(s,[],A.la())
r.jT(n)
n=s.a
m=n.charCodeAt(0)==0?n:n
l=f.h(0,m)
if(l!=null){if(this.a_F(u,l)){++a0.c
continue}if(t){++a0.d
a2.push(new B.eK("same_key_different_data",k,null,o,"\u76ee\u6807\u5e93\u5df2\u6709\u540c\u8d26\u672c\u540c\u6708\u4efd\u5de5\u8d44\u5df2\u9886\u6807\u8bb0\u4f46\u5185\u5bb9\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.R(["key",m,"existing",l,"incoming",u],g,w)))
continue}q&1&&A.d(h,16)
D.m.Pa(h,new B.aLh(this,m),!0)}h.push(u)
f.k(0,m,u);++a0.b}},
aH5(d,e,f,g){var x,w
if(g.h(0,d).b>0)return!0
x=e.h(0,d)
w=this.Bl(x==null?D.c7:x)
x=f.h(0,d)
return!this.a_I(w,this.Bl(x==null?D.c7:x))},
Hm(d,e){return this.aZV(d,e)},
aZV(d,e){var x=0,w=A.p(y.H),v=this,u,t,s
var $async$Hm=A.q(function(f,g){if(f===1)return A.m(g,w)
for(;;)switch(x){case 0:s=v.a
x=2
return A.c(s.IT(d),$async$Hm)
case 2:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}x=6
return A.c(s.zI(d,e[t]),$async$Hm)
case 6:case 4:e.length===u||(0,A.x)(e),++t
x=3
break
case 5:return A.n(null,w)}})
return A.o($async$Hm,w)},
b04(d,e,f){var x,w,v,u,t
if(d==="salary_paid")return this.ahS(f)
if(d==="records")return"id:"+A.h(f.h(0,"id"))
if(d==="ledgers")return"id:"+A.h(f.h(0,"id"))
x=e.gA7()
w=A.w(y.N,y.X)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.x)(x),++u){t=x[u].a
w.k(0,t,f.h(0,t))}return A.pp(B.ht(w),null,null)},
ahS(d){return A.pp(B.ht(A.R(["ledger_id",d.h(0,"ledger_id"),"period_key",d.h(0,"period_key")],y.N,y.X)),null,null)},
a_F(d,e){var x,w,v,u,t,s,r,q=A.fx(d.gdk(),y.N)
q.N(0,e.gdk())
for(q=A.d3(q,q.r,A.u(q).c),x=y.L,w=q.$ti.c;q.q();){v=q.d
if(v==null)v=w.a(v)
u=d.h(0,v)
t=e.h(0,v)
if(typeof u=="number"&&typeof t=="number"){if(u!==t)return!1}else if(x.b(u)&&x.b(t)){v=J.b2(u)
s=J.b2(t)
if(v.gp(u)!==s.gp(t))return!1
for(r=0;r<v.gp(u);++r)if(v.h(u,r)!==s.h(t,r))return!1}else if(!J.i(u,t))return!1}return!0},
Bl(d){var x,w,v,u,t=A.b([],y.s)
for(x=J.aD(d);x.q();){w=B.ht(x.gL())
v=new A.ci("")
u=new A.ku(v,[],A.la())
u.jT(w)
w=v.a
t.push(w.charCodeAt(0)==0?w:w)}return t},
a_I(d,e){var x,w,v,u,t,s,r,q=d.length
if(q!==e.length)return!1
x=y.N
w=y.S
v=A.w(x,w)
u=A.w(x,w)
for(t=0;t<d.length;d.length===q||(0,A.x)(d),++t){s=d[t]
x=v.h(0,s)
v.k(0,s,(x==null?0:x)+1)}for(q=e.length,t=0;t<e.length;e.length===q||(0,A.x)(e),++t){s=e[t]
x=u.h(0,s)
u.k(0,s,(x==null?0:x)+1)}if(v.a!==u.a)return!1
for(q=new A.dA(v,v.$ti.i("dA<1,2>")).ga0(0);q.q();){r=q.d
if(u.h(0,r.a)!==r.b)return!1}return!0},
Oo(d){return d==null?D.c7:d}}
B.bg_.prototype={}
B.bnC.prototype={}
B.bp9.prototype={}
B.M0.prototype={
H(){return"BackupV2RestoreMode."+this.b}}
B.dW.prototype={
j(d){var x,w=this,v=w.c
v=v==null?"":", table="+v
x=w.d
x=x==null?"":", row="+A.h(x)
return"BackupV2Exception("+w.a+v+x+"): "+w.b},
$ibo:1}
B.kG.prototype={
fU(){var x=this
return A.R(["name",x.a,"affinity",x.b,"notNull",x.c,"defaultValue",x.d,"primaryKeyOrder",x.e],y.N,y.X)}}
B.of.prototype={
gR3(){var x,w,v,u=A.b([],y.s)
for(x=this.b,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)u.push(x[v].a)
return u},
gA7(){var x,w,v,u,t=this,s=t.b,r=A.a1(s).i("aR<1>"),q=A.J(new A.aR(s,new B.ayz(),r),r.i("y.E"))
D.m.fz(q,new B.ayA())
if(q.length!==0)return q
x=C.Wl.h(0,t.a)
if(x==null||x.length===0)return q
s=A.b([],y.T)
for(r=x.length,w=0;w<r;++w){v=x[w]
if(t.a1O(v)!=null){u=t.a1O(v)
u.toString
s.push(u)}}return s},
a1O(d){var x,w,v,u
for(x=this.b,w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
fU(){var x,w,v,u,t,s,r=[]
for(x=this.b,w=x.length,v=y.N,u=y.X,t=0;t<x.length;x.length===w||(0,A.x)(x),++t){s=x[t]
r.push(A.R(["name",s.a,"affinity",s.b,"notNull",s.c,"defaultValue",s.d,"primaryKeyOrder",s.e],v,u))}return A.R(["table",this.a,"columns",r],v,u)}}
B.vz.prototype={
fU(){var x,w,v,u=this.a,t=this.b,s=B.bJU(u,t),r=[]
for(x=B.bJT(u,t),w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)r.push(B.bJS(u,x[v]))
return A.R(["table",u.a,"rowCount",t.length,"checksum",s,"rows",r],y.N,y.X)}}
B.M_.prototype={
lh(d){var x,w,v,u
for(x=this.f,w=x.length,v=0;v<w;++v){u=x[v]
if(u.a.a===d)return u}return null},
gbkM(){return D.m.h7(this.f,0,new B.ayg(),y.S)},
bkB(){var x,w,v,u,t,s,r,q,p,o=this,n=B.bCC(o.f),m=[]
for(x=n.length,w=0;w<n.length;n.length===x||(0,A.x)(n),++w)m.push(n[w].a.fU())
x=o.b.v4().m2()
v=n.length
u=o.gbkM()
t=[]
for(s=n.length,r=y.N,q=y.X,w=0;w<n.length;n.length===s||(0,A.x)(n),++w){p=n[w]
t.push(A.R(["table",p.a.a,"rowCount",p.b.length],r,q))}v=A.R(["tableCount",v,"totalRows",u,"tables",t],r,q)
u=[]
for(t=n.length,w=0;w<n.length;n.length===t||(0,A.x)(n),++w)u.push(n[w].fU())
return A.R(["format","backup-2","formatVersion",2,"backupId",o.a,"createdAt",x,"appVersion",o.c,"schemaVersion",o.d,"schemaFingerprint",o.e,"inventory",v,"schema",m,"tables",u],r,q)},
bbm(){var x,w,v,u,t,s
B.bCE(this)
x=this.bkB()
w=A.pp(B.ht(x),null,null)
v=D.bh.cs(w)
u=y.N
t=y.X
s=A.R(["algorithm","sha256","payloadSha256",A.yf(D.fO.cs(D.bh.cs(w)).a),"payloadBytes",v.length],u,t)
t=A.qp(x,u,t)
t.k(0,"integrity",s)
return A.pp(t,null,"  ")}}
B.Fk.prototype={
xo(){var x=0,w=A.p(y.A),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$xo=A.q(function(d,a0){if(d===1)return A.m(a0,w)
for(;;)switch(x){case 0:g=u.a
x=3
return A.c(g.ij("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name").fc(),$async$xo)
case 3:f=a0
e=A.b([],y.k)
t=J.aD(f),s=y.E,r=y.T
case 4:if(!t.q()){x=5
break}q=t.gL().a.h(0,"name")
if(typeof q!="string"||q.length===0){x=4
break}p=new A.zq("PRAGMA table_info("+("'"+A.cZ(q,"'","''")+"'")+")",D.kv,g)
x=6
return A.c(p.Y9(p.Zr()).bA(p.gZs(),s),$async$xo)
case 6:o=a0
n=A.b([],r)
for(p=J.aD(o);p.q();){m=p.gL().a
l=m.h(0,"name")
if(typeof l!="string")continue
k=u.aDZ(m.h(0,"type"))
j=A.e0(m.h(0,"notnull"))
if(j==null)j=0
i=m.h(0,"dflt_value")
h=A.e0(m.h(0,"pk"))
if(h==null)h=0
n.push(new B.kG(l,k,j!==0,i,h))}if(n.length===0){x=4
break}e.push(new B.of(q,n))
x=4
break
case 5:v=e
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$xo,w)},
oc(d){return this.biO(d)},
biO(d){var x=0,w=A.p(y.r),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$oc=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:i=y.N
h=A.w(i,y.J)
t=J.aD(d),s=y.X,r=y.E,q=y.d,p=u.a
case 3:if(!t.q()){x=4
break}o=t.gL()
n=o.gA7()
m=n.length===0?"":" ORDER BY "+new A.a2(n,new B.aEj(),A.a1(n).i("a2<1,r>")).ca(0,",")
o=o.a
l=new A.zq("SELECT * FROM "+('"'+A.cZ(o,'"','""')+'"')+m,D.kv,p)
x=5
return A.c(l.Y9(l.Zr()).bA(l.gZs(),r),$async$oc)
case 5:k=f
l=A.b([],q)
for(j=J.aD(k);j.q();)l.push(A.eG(j.gL().a,i,s))
h.k(0,o,l)
x=3
break
case 4:v=h
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$oc,w)},
IT(d){return this.ba6(d)},
ba6(d){var x=0,w=A.p(y.H),v=this
var $async$IT=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:x=2
return A.c(v.a.k5("DELETE FROM "+('"'+A.cZ(d,'"','""')+'"')),$async$IT)
case 2:return A.n(null,w)}})
return A.o($async$IT,w)},
zI(d,e){return this.bev(d,e)},
bev(d,e){var x=0,w=A.p(y.H),v=this,u,t,s,r,q,p,o,n
var $async$zI=A.q(function(f,g){if(f===1)return A.m(g,w)
for(;;)switch(x){case 0:q=J.rE(e.gdk())
p=A.cZ(d,'"','""')
o=A.a1(q).i("a2<1,r>")
n=new A.a2(q,B.cf2(),o).ca(0,",")
o=new A.a2(q,new B.aEi(),o).ca(0,",")
u=A.b([],y.h)
for(t=q.length,s=y._,r=0;r<q.length;q.length===t||(0,A.x)(q),++r)u.push(new A.ah(e.h(0,q[r]),null,s))
x=2
return A.c(v.a.wD("INSERT INTO "+('"'+p+'"')+" ("+n+") VALUES ("+o+")",u),$async$zI)
case 2:return A.n(null,w)}})
return A.o($async$zI,w)},
aDZ(d){var x=typeof d=="string"?d:"",w=x.toUpperCase()
if(D.o.n(w,"INT"))return"INTEGER"
if(D.o.n(w,"CHAR")||D.o.n(w,"CLOB")||D.o.n(w,"TEXT"))return"TEXT"
if(D.o.n(w,"BLOB")||w.length===0)return"BLOB"
if(D.o.n(w,"REAL")||D.o.n(w,"FLOA")||D.o.n(w,"DOUB"))return"REAL"
return"NUMERIC"}}
B.aym.prototype={}
B.pN.prototype={}
B.yQ.prototype={}
B.vy.prototype={}
B.M1.prototype={
IH(d,e){return this.b9v(d,e)},
b9v(d,e){var x=0,w=A.p(y.g),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$IH=A.q(function(a0,a1){if(a0===1)return A.m(a1,w)
for(;;)switch(x){case 0:g=u.a
x=3
return A.c(g.xo(),$async$IH)
case 3:f=a1
if(J.e3(f))throw A.e(C.a4X)
x=4
return A.c(g.oc(f),$async$IH)
case 4:t=a1
g=A.J(f,y.O)
D.m.fz(g,new B.ayv())
s=D.ds.kR()
r=u.b.$0()
q=B.bCD(g)
p=A.b([],y.x)
for(o=g.length,n=y.f,m=y.d,l=0;l<g.length;g.length===o||(0,A.x)(g),++l){k=g[l]
j=t.h(0,k.a)
i=A.fi(j==null?A.b([],m):j,!1,n)
i.$flags=3
p.push(new B.vz(k,i))}h=new B.M_(s,r,d,e,q,A.el(p,y.e))
B.bCE(h)
v=h
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$IH,w)},
KJ(d,e,f,g){return this.bjT(d,e,f,g)},
bjT(d,e,f,g){var x=0,w=A.p(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$KJ=A.q(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:m={}
m.a=null
u=4
x=7
return A.c(s.Hj(e),$async$KJ)
case 7:r=i
x=8
return A.c(s.yw(r,d,f,g,new B.ayx(m)),$async$KJ)
case 8:o=i
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.O(l)
if(o instanceof B.dW){q=o
v=s.a9O(q,f,m.a)
x=1
break}else{p=o
m=m.a
o=A.h(p)
v=new B.vy(!1,f,0,0,0,m,"restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+o,C.yj,C.kB)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$KJ,w)},
Ug(d,e,f){return this.bjP(d,e,f)},
bjP(d,e,f){var x=0,w=A.p(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Ug=A.q(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m={}
m.a=null
u=4
r=B.bJR(d)
x=7
return A.c(s.yw(r,e,f,null,new B.ayw(m)),$async$Ug)
case 7:o=h
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
o=A.O(l)
if(o instanceof B.dW){q=o
v=s.a9O(q,f,m.a)
x=1
break}else{p=o
m=m.a
o=A.h(p)
v=new B.vy(!1,f,0,0,0,m,"restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+o,C.yj,C.kB)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Ug,w)},
a9O(d,e,f){return new B.vy(!1,e,0,0,0,f,d.a,d.b,C.yj,C.kB)},
yw(d,e,f,g,h){return this.b_J(d,e,f,g,h)},
b_J(d,e,f,g,h){var x=0,w=A.p(y.y),v,u=this,t,s,r,q,p,o,n,m
var $async$yw=A.q(function(i,j){if(i===1)return A.m(j,w)
for(;;)switch(x){case 0:if(e!=null&&d.d>e)throw A.e(B.d8("unsupported_schema_version","\u5907\u4efd schemaVersion="+d.d+"\uff0c\u5f53\u524d\u4ec5\u652f\u6301\u5230 "+A.h(e),null,null))
t=u.a
x=3
return A.c(t.xo(),$async$yw)
case 3:s=j
if(B.bCD(s)!==d.e)throw A.e(C.a50)
r=A.w(y.N,y.O)
for(q=J.aD(s);q.q();){p=q.gL()
r.k(0,p.a,p)}for(q=d.f,p=q.length,o=0;o<p;++o){n=q[o].a.a
if(!r.W(n))throw A.e(B.d8("schema_mismatch","\u5f53\u524d\u6570\u636e\u5e93\u7f3a\u5c11\u8868\uff1a"+n,null,n))}if(r.a!==p)throw A.e(C.a4Q)
x=4
return A.c(t.oc(s),$async$yw)
case 4:m=j
if(f===C.nP&&u.a9P(m))throw A.e(C.Bq)
x=f===C.ls?5:6
break
case 5:if(g==null)throw A.e(C.a5_)
x=7
return A.c(g.nS(!0),$async$yw)
case 7:case 6:if(f===C.jx){v=u.Mv(d,s,null)
x=1
break}v=u.Pc(d,s,f,null)
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$yw,w)},
Pc(d,e,f,g){return this.b_i(d,e,f,g)},
b_i(d,e,f,g){var x=0,w=A.p(y.y),v,u=this,t
var $async$Pc=A.q(function(h,i){if(h===1)return A.m(i,w)
for(;;)switch(x){case 0:t=A.cj()
x=3
return A.c(u.a.a.v5(new B.ayu(u,f,e,d,t,g),y.P),$async$Pc)
case 3:v=t.bv()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$Pc,w)},
Mv(d,e,f){return this.aUv(d,e,f)},
aUv(d,e,f){var x=0,w=A.p(y.y),v,u=this,t
var $async$Mv=A.q(function(g,h){if(g===1)return A.m(h,w)
for(;;)switch(x){case 0:t=A.cj()
x=3
return A.c(u.a.a.v5(new B.ays(u,e,d,t,f),y.P),$async$Mv)
case 3:v=t.bv()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$Mv,w)},
Hj(d){return this.aZp(d)},
aZp(d){var x=0,w=A.p(y.g),v
var $async$Hj=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:v=A.hS(d)
x=2
return A.c(v.j5(),$async$Hj)
case 2:if(!f)throw A.e(C.a55)
x=3
return A.c(v.mx(0),$async$Hj)
case 3:return A.n(null,w)}})
return A.o($async$Hj,w)},
a9P(d){var x,w=d.h(0,"tombstones")
w=w==null?null:J.fK(w)
if(w===!0)return!0
for(x=0;x<4;++x){w=d.h(0,D.yq[x])
w=w==null?null:J.fK(w)
if(w===!0)return!0}for(x=0;x<3;++x){w=d.h(0,C.PW[x])
w=w==null?null:J.a0(w)
if((w==null?0:w)>1)return!0}return!1},
aJX(d){var x,w,v,u,t,s,r,q=y.N,p=A.ax(q)
for(x=d.f,w=x.length,v=0;v<w;++v)p.E(0,x[v].a.a)
u=A.b([],y.s)
x=y.o
t=A.J(new A.d2(C.y1,x),x.i("ap.E"))
for(x=t.length,v=0;v<t.length;t.length===x||(0,A.x)(t),++v){s=t[v]
if(p.n(0,s))u.push(s)}q=p.hy(A.jd(C.y1,q))
r=A.J(q,A.u(q).c)
D.m.fz(r,new B.ayo())
D.m.x6(u,0,r)
return u},
aEI(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=A.b([],y.K),m=new B.ayn(n)
if(d==="workers"||d==="records"||d==="advances"||d==="salary_paid")m.$2("ledgers",e.h(0,"ledger_id"))
x=d==="records"
if(x||d==="advances"){w=e.h(0,"worker_id")
if(typeof w=="string"&&w.length!==0)m.$2("workers",w)}if(x){v=e.h(0,"scheme_id")
if(A.dV(v)&&v!==0)m.$2("schemes",v)}if(d==="settings"&&J.i(e.h(0,"key"),"currentLedgerId")&&typeof e.h(0,"value")=="string")m.$2("ledgers",e.h(0,"value"))
for(x=n.length,u=0;u<n.length;n.length===x||(0,A.x)(n),++u){t=n[u]
s=t.a
r=t.b+":"
q=B.ht(s)
p=new A.ci("")
o=new A.ku(p,[],A.la())
o.jT(q)
q=p.a
if(f.n(0,r+(q.charCodeAt(0)==0?q:q))){x=B.ht(s)
p=new A.ci("")
o=new A.ku(p,[],A.la())
o.jT(x)
x=p.a
return r+(x.charCodeAt(0)==0?x:x)}}return null},
aEl(d,e){var x,w,v,u,t=A.ax(y.N)
for(x=0;x<e.length;++x){w=B.ht(this.w3(d,e[x]))
v=new A.ci("")
u=new A.ku(v,[],A.la())
u.jT(w)
w=v.a
if(!t.E(0,w.charCodeAt(0)==0?w:w)){w=d.a
throw A.e(B.d8("target_duplicate_key","\u5f53\u524d\u5e93\u8868 "+w+" \u5b58\u5728\u91cd\u590d\u4e1a\u52a1\u4e3b\u952e\uff0c\u65e0\u6cd5\u5b89\u5168\u5408\u5e76",x,w))}}},
w3(d,e){var x,w,v,u,t
if(d.gA7().length===0){x=A.w(y.N,y.X)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].a
x.k(0,t,e.h(0,t))}return x}x=A.w(y.N,y.X)
for(w=d.gA7(),v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].a
x.k(0,t,e.h(0,t))}return x},
aEp(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=d.b,w=x.length,v=y.p,u=y.L,t=0;t<x.length;x.length===w||(0,A.x)(x),++t){s=x[t].a
r=e.h(0,s)
q=f.h(0,s)
if(typeof r=="number"&&typeof q=="number"){if(r!==q)return!1}else if(v.b(r)&&u.b(q)){s=r.length
p=J.b2(q)
if(s!==p.gp(q))return!1
for(o=0;o<s;++o)if(r[o]!==p.h(q,o))return!1}else if(!J.i(r,q))return!1}return!0},
a9F(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l="verification_failed"
for(x=new A.dZ(d,d.r,d.e),w=y.N;x.q();){v=x.d
u=e.h(0,v)
if(u==null)u=D.c7
t=d.h(0,v)
if(t==null)t=D.c7
s=J.b2(u)
r=s.gp(u)
q=t.length
if(r!==q)throw A.e(B.d8(l,"\u5408\u5e76\u540e "+v+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u671f\u671b "+q+"\uff0c\u5b9e\u9645 "+s.gp(u),null,v))
r=A.ax(w)
for(s=s.ga0(u);s.q();){q=B.ht(s.gL())
p=new A.ci("")
o=new A.ku(p,[],A.la())
o.jT(q)
q=p.a
r.E(0,q.charCodeAt(0)==0?q:q)}s=A.ax(w)
for(q=t.length,n=0;n<t.length;t.length===q||(0,A.x)(t),++n){m=B.ht(t[n])
p=new A.ci("")
o=new A.ku(p,[],A.la())
o.jT(m)
m=p.a
s.E(0,m.charCodeAt(0)==0?m:m)}if(r.a!==s.a||!r.a1W(s))throw A.e(B.d8(l,"\u5408\u5e76\u540e "+v+" \u5185\u5bb9\u4e0d\u4e00\u81f4",null,v))}}}
var z=a.updateTypes(["k(k,pN)","~()","G(kG)","k(kG,kG)","k(k,vz)","k(of,of)","r(kG)","~(Ci)","~(k_,lI?)","f(C,oo)","r(r)","aG()"])
B.bpk.prototype={
$0(){this.a.f=this.b},
$S:0}
B.bpj.prototype={
$0(){this.a.f=this.b},
$S:0}
B.bpl.prototype={
$0(){this.a.gyz().jR()},
$S:0}
B.aLf.prototype={
$0(){var x,w,v,u,t,s="ledger_id",r=A.ax(y.N)
for(x=this.a,w=x.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].h(0,"id")
if(typeof t=="string"&&D.o.bY(t).length!==0)r.E(0,t)}for(w=x.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].h(0,s)
if(typeof t=="string"&&D.o.bY(t).length!==0)r.E(0,t)}for(x=x.r,w=x.length,u=0;u<x.length;x.length===w||(0,A.x)(x),++u){t=x[u].h(0,s)
if(typeof t=="string"&&D.o.bY(t).length!==0)r.E(0,t)}x=A.J(r,r.$ti.c)
D.m.kX(x)
return x},
$S:365}
B.aLe.prototype={
$1(d){return d.h(0,"deleted_at")==null},
$S:206}
B.aLm.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$$0=A.q(function(a7,a8){if(a7===1)return A.m(a8,w)
for(;;)switch(x){case 0:a5=y.N
a6=A.w(a5,y.l)
for(f=v.c,e=J.cV(f),d=e.ga0(f);d.q();){u=d.gL()
a0=u.a
u.toString
J.aO(a6,a0,new B.pN())}t=a6
s=A.w(a5,y.J)
for(a6=e.ga0(f),d=y.X,a0=v.d,a1=y.d;a6.q();){r=a6.gL()
a2=r.a
q=A.b([],a1)
a3=a0.h(0,r.a)
a3=J.aD(a3==null?D.c7:a3)
while(a3.q()){p=a3.gL()
J.c3(q,A.eG(p,a5,d))}J.aO(s,a2,q)}o=s
a6=v.b
s=J.z(t,"ledgers")
s.toString
q=v.f
a6.aEe(o,v.e,s,q)
s=J.z(t,"records")
s.toString
a5=v.w
a6.aEh(o,v.r,s,a5,q,v.x)
s=J.z(t,"salary_paid")
s.toString
a6.aEi(o,v.y,s,a5,q)
for(s=["workers","schemes","settings","advances"],a4=0;a4<4;++a4){n=s[a4]
d=J.z(o,n)
m=a6.Bl(d==null?D.c7:d)
d=a0.h(0,n)
l=a6.Bl(d==null?D.c7:d)
if(!a6.a_I(m,l))throw A.e(B.dr("verification_failed",A.h(n)+" \u672a\u88ab\u65e7\u683c\u5f0f\u5199\u5165\u5374\u53d1\u751f\u4e86\u53d8\u5316",null,null,n))}s=["records","salary_paid","ledgers"],a4=0
case 2:if(!(a4<3)){x=4
break}k=s[a4]
x=a6.aH5(k,a0,o,t)?5:6
break
case 5:d=J.z(o,k)
if(d==null)d=D.c7
x=7
return A.c(a6.Hm(k,d),$async$$0)
case 7:case 6:case 3:++a4
x=2
break
case 4:x=8
return A.c(a6.a.oc(f),$async$$0)
case 8:j=a8
for(s=e.ga0(f);s.q();){i=s.gL()
m=J.z(o,i.a)
h=m==null?D.c7:m
l=J.z(j,i.a)
g=l==null?D.c7:l
if(J.a0(h)!==J.a0(g)||!a6.a_I(a6.Bl(h),a6.Bl(g)))throw A.e(B.dr("verification_failed","\u6062\u590d\u540e "+i.a+" \u9010\u8868\u9010\u5b57\u6bb5\u6838\u5bf9\u4e0d\u4e00\u81f4",null,null,i.a))}a6=t
s=y.S
f=t
e=t
v.z.b=new B.vw(!0,v.Q.a,a5,new A.bP(a6,A.u(a6).i("bP<2>")).h7(0,0,new B.aLj(),s),new A.bP(f,A.u(f).i("bP<2>")).h7(0,0,new B.aLk(),s),new A.bP(e,A.u(e).i("bP<2>")).h7(0,0,new B.aLl(),s),v.a.a,null,null,q,t)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:47}
B.aLj.prototype={
$2(d,e){return d+e.b},
$S:z+0}
B.aLk.prototype={
$2(d,e){return d+e.c},
$S:z+0}
B.aLl.prototype={
$2(d,e){return d+e.d},
$S:z+0}
B.aLi.prototype={
$0(){return this.a},
$S:33}
B.aLg.prototype={
$1(d){return J.i(d.h(0,"id"),this.a)},
$S:206}
B.aLh.prototype={
$1(d){return this.a.ahS(d)===this.b},
$S:206}
B.ayz.prototype={
$1(d){return d.e>0},
$S:z+2}
B.ayA.prototype={
$2(d,e){return D.e.bz(d.e,e.e)},
$S:z+3}
B.ayy.prototype={
$1(d){return d.e>0},
$S:z+2}
B.ayg.prototype={
$2(d,e){return d+e.b.length},
$S:z+4}
B.ayi.prototype={
$1(d){return J.bA(d)},
$S:91}
B.ayl.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.length
if(o!==0){x=y.N
w=y.X
v=A.w(x,w)
for(u=0;u<p.length;p.length===o||(0,A.x)(p),++u){t=p[u].a
v.k(0,t,d.h(0,t))}s=A.pp(B.ht(v),q,q)
o=A.w(x,w)
for(x=p.length,u=0;u<p.length;p.length===x||(0,A.x)(p),++u){w=p[u].a
o.k(0,w,e.h(0,w))}r=D.o.bz(s,A.pp(B.ht(o),q,q))
if(r!==0)return r}return D.o.bz(A.pp(B.ht(d),q,q),A.pp(B.ht(e),q,q))},
$S:1005}
B.ayj.prototype={
$2(d,e){return D.o.bz(d.a,e.a)},
$S:z+5}
B.ayk.prototype={
$2(d,e){return D.o.bz(d.a,e.a)},
$S:z+3}
B.ayh.prototype={
$2(d,e){return d+e.b.length},
$S:z+4}
B.ayC.prototype={
$0(){return A.ax(y.N)},
$S:207}
B.ayD.prototype={
$2(d,e){var x,w,v,u,t,s=this.a.lh(d)
if(s==null)return
for(x=s.b,w=x.length,v=0;v<w;++v){u=x[v]
t=u.h(0,"id")
t=typeof t=="string"?t:""
if(t.length!==0&&e.n(0,t))throw A.e(B.d8("tombstone_record_conflict","\u5907\u4efd\u5185 "+d+" \u8868\u8bb0\u5f55 "+t+" \u540c\u65f6\u5b58\u5728\u6709\u6548\u4e1a\u52a1\u884c\u4e0e\u6c38\u4e45\u5893\u7891",D.m.jN(x,u),d))}},
$S:1007}
B.ayB.prototype={
$1(d){return d.a},
$S:z+6}
B.aEj.prototype={
$1(d){return'"'+A.cZ(d.a,'"','""')+'"'},
$S:z+6}
B.aEi.prototype={
$1(d){return"?"},
$S:28}
B.ayv.prototype={
$2(d,e){return D.o.bz(d.a,e.a)},
$S:z+5}
B.ayx.prototype={
$1(d){return this.a.a=d},
$S:10}
B.ayw.prototype={
$1(d){return this.a.a=d},
$S:10}
B.ayu.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$0=A.q(function(b6,b7){if(b6===1)return A.m(b7,w)
for(;;)switch(x){case 0:b3=v.b
x=b3===C.nP?2:3
break
case 2:u=v.a
b4=u
x=4
return A.c(u.a.oc(v.c),$async$$0)
case 4:if(b4.a9P(b7))throw A.e(C.Bq)
case 3:u=v.a
t=u.a
s=v.c
r=y.N
q=A.w(r,y.C)
p=y.f
o=A.w(r,p)
x=5
return A.c(t.oc(s),$async$$0)
case 5:n=b7.h(0,"tombstones")
n=J.aD(n==null?D.c7:n)
while(n.q()){m=n.gL()
l=m.h(0,"target_table")
k=m.h(0,"id")
if(typeof l!="string"||l.length===0||typeof k!="string"||k.length===0)continue
q.cR(l,new B.ayt()).E(0,k)
o.k(0,l+"\x00"+k,m)}n=v.d
m=n.lh("tombstones")
j=m==null?null:m.b
if(j==null)j=D.c7
i=A.w(r,p)
for(p=j.length,h=0;h<p;++h){g=j[h]
l=g.h(0,"target_table")
k=g.h(0,"id")
if(typeof l!="string"||l.length===0||typeof k!="string"||k.length===0)continue
i.k(0,l+"\x00"+k,g)}i.N(0,o)
p=u.aJX(n),m=p.length,h=0
case 6:if(!(h<p.length)){x=8
break}x=9
return A.c(t.IT(p[h]),$async$$0)
case 9:case 7:p.length===m||(0,A.x)(p),++h
x=6
break
case 8:f=A.b([],y.Y)
e=A.w(r,y.l)
d=A.w(r,y.J)
p=B.bCC(n.f),n=p.length,m=y.X,a0=y.d,a1=0,h=0
case 10:if(!(h<p.length)){x=12
break}a2=p[h]
a3=a2.a
a4=new B.pN()
a5=a3.a
e.k(0,a5,a4)
if(a5==="tombstones"){x=11
break}a6=A.b([],a0)
a7=a2.b,a8=a7.length,a9=0
case 13:if(!(a9<a8)){x=15
break}g=a7[a9]
k=g.h(0,"id")
b0=q.h(0,a5)
if(typeof k=="string"&&k.length!==0&&b0!=null&&b0.n(0,k)){f.push(new B.yQ(a5,a9,"tombstone_blocked",u.w3(a3,g),A.R(["blockedByTombstone",k],r,m)));++a4.d
x=14
break}x=16
return A.c(t.zI(a5,g),$async$$0)
case 16:++a4.b;++a1
a6.push(g)
case 14:++a9
x=13
break
case 15:d.k(0,a5,a6)
case 11:p.length===n||(0,A.x)(p),++h
x=10
break
case 12:b1=new B.pN()
e.k(0,"tombstones",b1)
r=i.$ti.i("bP<2>")
b2=A.J(new A.bP(i,r),r.i("y.E"))
r=b2.length,h=0
case 17:if(!(h<b2.length)){x=19
break}x=20
return A.c(t.zI("tombstones",b2[h]),$async$$0)
case 20:++b1.b
case 18:b2.length===r||(0,A.x)(b2),++h
x=17
break
case 19:d.k(0,"tombstones",b2)
b4=u
b5=d
x=21
return A.c(t.oc(s),$async$$0)
case 21:b4.a9F(b5,b7)
v.e.b=new B.vy(!0,b3,a1+b2.length,0,f.length,v.f,null,null,f,e)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:47}
B.ayt.prototype={
$0(){return A.ax(y.N)},
$S:207}
B.ays.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$$0=A.q(function(c1,c2){if(c1===1)return A.m(c2,w)
for(;;)switch(x){case 0:b3=v.a
b4=b3.a
b5=v.b
x=2
return A.c(b4.oc(b5),$async$$0)
case 2:b6=c2
b7=y.N
b8=A.w(b7,y.J)
for(u=b6.ghh(),u=u.ga0(u),t=y.X,s=y.d;u.q();){r=u.gL()
q=r.a
p=A.b([],s)
for(r=J.aD(r.b);r.q();)p.push(A.eG(r.gL(),b7,t))
b8.k(0,q,p)}o=A.b([],y.Y)
n=A.ax(b7)
m=A.w(b7,y.l)
l=A.w(b7,y.C)
u=b6.h(0,"tombstones")
u=J.aD(u==null?D.c7:u)
while(u.q()){s=u.gL()
k=s.h(0,"target_table")
j=s.h(0,"id")
if(typeof k!="string"||k.length===0||typeof j!="string"||j.length===0)continue
l.cR(k,new B.ayp()).E(0,j)}u=B.bCC(v.c.f),s=u.length,r=y.f,i=0
case 3:if(!(i<u.length)){x=5
break}h=u[i]
g=h.a
f=new B.pN()
q=g.a
m.k(0,q,f)
e=b8.h(0,q)
if(e==null)e=D.c7
b3.aEl(g,e)
p=A.w(b7,r)
for(d=e.length,a0=0;a0<e.length;e.length===d||(0,A.x)(e),++a0){a1=e[a0]
a2=B.ht(b3.w3(g,a1))
a3=new A.ci("")
a4=new A.ku(a3,[],A.la())
a4.jT(a2)
a2=a3.a
p.k(0,a2.charCodeAt(0)==0?a2:a2,a1)}d=h.b,a2=d.length,a5=q+":",a6=0
case 6:if(!(a6<a2)){x=8
break}a1=d[a6]
a7=b3.aEI(q,a1,n)
if(a7!=null){o.push(new B.yQ(q,a6,"parent_conflict",b3.w3(g,a1),A.R(["blockedParent",a7],b7,t)));++f.d
x=7
break}a8=B.ht(b3.w3(g,a1))
a3=new A.ci("")
a4=new A.ku(a3,[],A.la())
a4.jT(a8)
a8=a3.a
a9=a8.charCodeAt(0)==0?a8:a8
b0=a1.h(0,"id")
b1=l.h(0,q)
if(typeof b0=="string"&&b0.length!==0&&b1!=null&&b1.n(0,b0)){o.push(new B.yQ(q,a6,"tombstone_blocked",b3.w3(g,a1),A.R(["blockedByTombstone",b0],b7,t)));++f.d
x=7
break}b2=p.h(0,a9)
if(b2!=null){if(b3.aEp(g,b2,a1))++f.c
else{o.push(new B.yQ(q,a6,"same_key_different_data",b3.w3(g,a1),A.R(["existing",b2,"incoming",a1],b7,t)));++f.d
if(C.bGU.n(0,q)){a8=B.ht(b3.w3(g,a1))
a3=new A.ci("")
a4=new A.ku(a3,[],A.la())
a4.jT(a8)
a8=a3.a
n.E(0,a5+(a8.charCodeAt(0)==0?a8:a8))}}x=7
break}x=9
return A.c(b4.zI(q,a1),$async$$0)
case 9:p.k(0,a9,a1)
b8.h(0,q).push(a1);++f.b
case 7:++a6
x=6
break
case 8:case 4:u.length===s||(0,A.x)(u),++i
x=3
break
case 5:b9=b3
c0=b8
x=10
return A.c(b4.oc(b5),$async$$0)
case 10:b9.a9F(c0,c2)
b3=m.$ti.i("bP<2>")
b4=y.S
v.d.b=new B.vy(!0,C.jx,new A.bP(m,b3).h7(0,0,new B.ayq(),b4),new A.bP(m,b3).h7(0,0,new B.ayr(),b4),o.length,v.e,null,null,o,m)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:47}
B.ayp.prototype={
$0(){return A.ax(y.N)},
$S:207}
B.ayq.prototype={
$2(d,e){return d+e.b},
$S:z+0}
B.ayr.prototype={
$2(d,e){return d+e.c},
$S:z+0}
B.ayo.prototype={
$2(d,e){return D.o.bz(e,d)},
$S:175}
B.ayn.prototype={
$2(d,e){this.a.push(new A.apO(A.R(["id",e],y.N,y.X),d))},
$S:295};(function installTearOffs(){var x=a._static_2,w=a._instance_1u,v=a._instance_0u,u=a._instance_2u,t=a._static_1,s=a._static_0
x(B,"chK","c66",9)
w(B.ar9.prototype,"garE","Ty",7)
var r
v(r=B.Z1.prototype,"gag3","aVm",1)
v(r,"gaik","b0Z",1)
u(r,"gb1_","b10",8)
v(r,"gb11","b12",1)
t(B,"cf2","cdI",10)
s(B,"avr","c0p",11)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.asE,A.di)
x(B.ar9,A.Io)
x(B.Sm,A.W)
x(B.Z1,A.Z)
w(A.nc,[B.bpk,B.bpj,B.bpl,B.aLf,B.aLm,B.aLi,B.ayC,B.ayu,B.ayt,B.ays,B.ayp])
w(A.nT,[B.vv,B.M0])
w(A.D,[B.hd,B.eK,B.LZ,B.vw,B.a1V,B.aLd,B.a8y,B.bg_,B.bnC,B.bp9,B.dW,B.kG,B.of,B.vz,B.M_,B.Fk,B.aym,B.pN,B.yQ,B.vy,B.M1])
w(A.iP,[B.aLe,B.aLg,B.aLh,B.ayz,B.ayy,B.ayi,B.ayB,B.aEj,B.aEi,B.ayx,B.ayw])
w(A.nd,[B.aLj,B.aLk,B.aLl,B.ayA,B.ayg,B.ayl,B.ayj,B.ayk,B.ayh,B.ayD,B.ayv,B.ayq,B.ayr,B.ayo,B.ayn])})()
A.pu(b.typeUniverse,JSON.parse('{"Sm":{"W":[],"f":[]},"asE":{"cv":["cm"],"bE":[],"as":[]},"Z1":{"Z":["Sm"]},"hd":{"bo":[]},"dW":{"bo":[]},"vx":{"W":[],"f":[]}}'))
var y=(function rtii(){var x=A.a9
return{q:x("eK"),a:x("vv"),Q:x("LZ"),b:x("vw"),g:x("M_"),z:x("kG"),y:x("vy"),e:x("vz"),l:x("pN"),O:x("of"),M:x("f6<r>"),Z:x("t1"),D:x("t2"),F:x("B<eK>"),T:x("B<kG>"),Y:x("B<yQ>"),x:x("B<vz>"),k:x("B<of>"),d:x("B<ar<r,D?>>"),K:x("B<+key,table(ar<r,D?>,r)>"),s:x("B<r>"),n:x("B<hm>"),h:x("B<ah<D>>"),U:x("b9<oo>"),A:x("K<of>"),J:x("K<ar<r,D?>>"),E:x("K<iA>"),j:x("K<@>"),L:x("K<k>"),G:x("ar<@,@>"),r:x("ar<r,K<ar<r,D?>>>"),f:x("ar<r,D?>"),w:x("ki"),P:x("bK"),o:x("d2<r>"),C:x("c9<r>"),N:x("r"),p:x("dc"),_:x("ah<D>"),R:x("aR<kG>"),S:x("k"),X:x("D?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.fx=new A.al(D.d0,[],A.a9("al<r,D?>"))
C.a4u=new B.eK("empty_records","records","records",null,"backup-1 \u7684 records \u4e3a\u7a7a\uff1b\u65e7\u7248\u5bfc\u51fa\u5bf9\u7a7a\u8d26\u672c\u4f1a\u8fd4\u56de null\uff0c\u4e0d\u751f\u6210\u6587\u4ef6",C.fx)
C.a4v=new B.eK("field_absent","backup","appVersion",null,"upgrade-backup \u7f3a\u5c11 appVersion\uff1b\u8bb0\u5f55\u6570\u636e\u4ecd\u6309\u683c\u5f0f\u89c4\u5219\u6062\u590d",C.fx)
C.a4w=new B.eK("field_absent","salary_paid","salaryPaid",null,"\u65e7\u5907\u4efd\u7f3a\u5c11 salaryPaid\uff08v652 \u524d\u7ed3\u6784\uff09\uff1b\u6309\u7a7a\u5de5\u8d44\u5df2\u9886\u96c6\u5408\u6062\u590d",C.fx)
C.a4x=new B.eK("format_limitation","records","deleted_at",null,"\u65e7\u7248\u5bfc\u51fa\u53ea\u5305\u542b deleted_at IS NULL \u7684\u6d3b\u8dc3\u8bb0\u5f55\uff1b\u56de\u6536\u7ad9\u8f6f\u5220\u9664\u884c\u4e0d\u5728\u6587\u4ef6\u5185",C.fx)
C.ho=new B.vv(0,"backup2")
C.uJ=new B.vv(1,"backup1")
C.jw=new B.vv(2,"autoBackup1")
C.uK=new B.vv(3,"upgradeBackup")
C.a4y=new B.hd("unknown_format","\u68c0\u6d4b\u5230\u66f4\u8001\u7684 backupVersion \u7ed3\u6784\uff0c\u4f46\u4e0d\u5728\u672c\u8f6e\u4e09\u79cd\u65e7\u683c\u5f0f\u8303\u56f4\u5185\uff0c\u62d2\u7edd\u81ea\u52a8\u731c\u6d4b",null,null,null)
C.a4z=new B.hd("invalid_format","\u5907\u4efd\u6839\u8282\u70b9\u4e0d\u662f JSON \u5bf9\u8c61",null,null,null)
C.a4A=new B.hd("unknown_format","\u65e0\u6cd5\u8bc6\u522b\u5907\u4efd\u683c\u5f0f\uff1a\u65e2\u65e0 format \u4e5f\u65e0\u6709\u6548 version \u5b57\u6bb5",null,null,null)
C.a4B=new B.hd("snapshot_unavailable","\u5f53\u524d\u73af\u5883\uff08\u6d4f\u89c8\u5668\uff09\u4e0d\u652f\u6301\u6062\u590d\u524d\u6570\u636e\u5e93\u5feb\u7167\uff0c\u8bf7\u6539\u7528\u5408\u5e76\u6062\u590d\uff0c\u6216\u5148\u5bfc\u51fa\u5907\u4efd",null,null,null)
C.a4C=new B.hd("missing_field","\u65e7\u5907\u4efd\u7f3a\u5c11\u6709\u6548 backupTime",null,"backupTime",null)
C.a4D=new B.hd("schema_mismatch","salary_paid \u8868\u7ed3\u6784\u4e0d\u5339\u914d","salary_paid",null,null)
C.a4E=new B.hd("format_conflict","\u6587\u4ef6\u540c\u65f6\u58f0\u660e\u4e86 backup-2 format \u4e0e\u65e7\u7248 version\uff0c\u62d2\u7edd\u6309\u4efb\u4e00\u683c\u5f0f\u731c\u6d4b\u6062\u590d",null,null,null)
C.a4F=new B.hd("missing_field","\u65e7\u5907\u4efd\u7f3a\u5c11 records","records","records",null)
C.a4G=new B.hd("invalid_format","format \u5b57\u6bb5\u4e0d\u662f\u6709\u6548\u5b57\u7b26\u4e32",null,null,null)
C.a4H=new B.hd("file_not_found","\u5907\u4efd\u6587\u4ef6\u4e0d\u5b58\u5728",null,null,null)
C.a4I=new B.hd("schema_mismatch","ledgers \u8868\u7ed3\u6784\u4e0d\u5339\u914d","ledgers",null,null)
C.a4J=new B.hd("target_not_empty","\u76ee\u6807\u5e93\u5df2\u6709\u4e1a\u52a1\u6570\u636e\uff0c\u4e0d\u80fd\u6309\u7a7a\u5e93\u6062\u590d\uff1b\u8bf7\u6539\u7528\u5408\u5e76\u6216\u8986\u76d6\u6062\u590d",null,null,null)
C.a4K=new B.hd("missing_field","auto-backup-1 \u7f3a\u5c11 ledgers","ledgers","ledgers",null)
C.a4L=new B.dW("checksum_mismatch","\u5907\u4efd\u5b8c\u6574\u6027\u6821\u9a8c\u5931\u8d25\uff1a\u6587\u4ef6\u53ef\u80fd\u635f\u574f\u6216\u88ab\u4fee\u6539",null,null)
C.a4M=new B.dW("schema_mismatch","schemaFingerprint \u4e0e\u8868\u7ed3\u6784\u4e0d\u4e00\u81f4",null,null)
C.a4N=new B.dW("invalid_format","\u7f3a\u5c11 format \u5b57\u6bb5",null,null)
C.a4O=new B.dW("missing_field","\u6570\u636e\u6e05\u5355\u7f3a\u5c11 tables",null,null)
C.a4P=new B.dW("missing_field","\u8868\u5b9a\u4e49\u4e0d\u662f\u5bf9\u8c61",null,null)
C.a4Q=new B.dW("schema_mismatch","\u5f53\u524d\u6570\u636e\u5e93\u8868\u6570\u91cf\u4e0e\u5907\u4efd\u4e0d\u4e00\u81f4",null,null)
C.a4R=new B.dW("missing_field","\u6570\u636e\u6e05\u5355\u7f3a\u5c11\u8868\u540d",null,null)
C.a4S=new B.dW("missing_integrity","\u5b8c\u6574\u6027\u5b57\u6bb5\u4e0d\u5b8c\u6574",null,null)
C.a4T=new B.dW("missing_field","\u8868\u5b57\u6bb5\u540d\u4e3a\u7a7a",null,null)
C.a4U=new B.dW("missing_field","\u7f3a\u5c11 backupId",null,null)
C.a4V=new B.dW("inventory_mismatch","\u6570\u636e\u6e05\u5355\u8868\u9879\u4e0d\u662f\u5bf9\u8c61",null,null)
C.a4W=new B.dW("missing_field","\u7f3a\u5c11 schema \u6216 tables",null,null)
C.a4X=new B.dW("schema_missing","\u6570\u636e\u5e93\u6ca1\u6709\u4efb\u4f55\u4e1a\u52a1\u8868",null,null)
C.a4Y=new B.dW("missing_field","\u7f3a\u5c11\u6570\u636e\u6e05\u5355 inventory",null,null)
C.a4Z=new B.dW("missing_field","\u8868\u5b57\u6bb5\u5b9a\u4e49\u4e0d\u662f\u5bf9\u8c61",null,null)
C.a5_=new B.dW("snapshot_unavailable","\u5f53\u524d\u73af\u5883\uff08\u6d4f\u89c8\u5668\uff09\u4e0d\u652f\u6301\u6062\u590d\u524d\u6570\u636e\u5e93\u5feb\u7167\uff0c\u8bf7\u6539\u7528\u5408\u5e76\u6062\u590d\uff0c\u6216\u5148\u5bfc\u51fa\u5907\u4efd",null,null)
C.Bq=new B.dW("target_not_empty","\u5f53\u524d\u5e93\u5df2\u6709\u4e1a\u52a1\u6570\u636e\uff0c\u4e0d\u80fd\u6309\u7a7a\u5e93\u6062\u590d\uff1b\u8bf7\u6539\u7528\u5408\u5e76\u6216\u8986\u76d6\u6062\u590d",null,null)
C.a50=new B.dW("schema_mismatch","\u5907\u4efd\u8868\u7ed3\u6784\u4e0e\u5f53\u524d\u6570\u636e\u5e93\u4e0d\u4e00\u81f4\uff0c\u5df2\u62d2\u7edd\u6062\u590d",null,null)
C.a51=new B.dW("missing_field","createdAt \u4e0d\u662f\u5408\u6cd5\u65f6\u95f4",null,null)
C.a52=new B.dW("missing_field","\u7f3a\u5c11 schemaVersion",null,null)
C.a53=new B.dW("empty_input","\u5907\u4efd\u6587\u4ef6\u4e3a\u7a7a",null,null)
C.a54=new B.dW("missing_integrity","\u7f3a\u5c11\u5b8c\u6574\u6027\u6821\u9a8c",null,null)
C.a55=new B.dW("file_not_found","\u5907\u4efd\u6587\u4ef6\u4e0d\u5b58\u5728",null,null)
C.a56=new B.dW("inventory_mismatch","\u6570\u636e\u6e05\u5355\u4e0e\u5b9e\u9645\u8868\u6570\u91cf/\u884c\u6570\u4e0d\u4e00\u81f4",null,null)
C.a57=new B.dW("unsupported_integrity","\u5b8c\u6574\u6027\u7b97\u6cd5\u4e0d\u662f sha256",null,null)
C.a58=new B.dW("missing_field","\u7f3a\u5c11 appVersion",null,null)
C.a59=new B.dW("missing_field","\u7f3a\u5c11 formatVersion",null,null)
C.a5a=new B.dW("invalid_format","\u5907\u4efd\u6839\u8282\u70b9\u4e0d\u662f JSON \u5bf9\u8c61",null,null)
C.a5b=new B.dW("missing_field","\u7f3a\u5c11 schemaFingerprint",null,null)
C.a5c=new B.dW("missing_field","\u8868\u540d\u4e3a\u7a7a",null,null)
C.a5d=new B.dW("missing_field","\u7f3a\u5c11 createdAt",null,null)
C.nP=new B.M0(0,"empty")
C.jx=new B.M0(1,"merge")
C.ls=new B.M0(2,"overwrite")
C.vV=new A.Y(0,0,0,6)
C.DS=new A.Y(12,4,12,4)
C.y1=x(["ledgers","schemes","settings","workers","records","salary_paid","advances","tombstones"],y.s)
C.yj=x([],y.Y)
C.bk5=x(["ledgers","records","salary_paid"],y.s)
C.PW=x(["ledgers","schemes","settings"],y.s)
C.Qt=x(["records","salary_paid"],y.s)
C.WM={hours:0,hourly_rate:1,amount:2,overtime_hours:3,overtime_multiplier:4,leave_hours:5,quantity:6,unit_price:7}
C.Wh=new A.al(C.WM,[0,0,0,0,1,0,0,0],A.a9("al<r,P>"))
C.bAN={records:0,settings:1,ledgers:2,schemes:3,workers:4,salary_paid:5,advances:6,tombstones:7}
C.kw=x(["id"],y.s)
C.bju=x(["key"],y.s)
C.bk4=x(["ledger_id","period_key"],y.s)
C.Wl=new A.al(C.bAN,[C.kw,C.bju,C.kw,C.kw,C.kw,C.bk4,C.kw,C.kw],A.a9("al<r,K<r>>"))
C.kB=new A.al(D.d0,[],A.a9("al<r,pN>"))
C.bAk={overtime_type:0,shift:1,worker_id:2,ledger_id:3,sync_status:4}
C.Wx=new A.al(C.bAk,["workday","\u767d\u73ed","","","pending"],A.a9("al<r,r>"))
C.bAh={break_minutes:0,is_holiday_double:1,scheme_id:2,permanent:3}
C.Wz=new A.al(C.bAh,[0,0,0,0],A.a9("al<r,k>"))
C.bAG={ledgers:0,schemes:1,workers:2}
C.bGU=new A.f6(C.bAG,3,y.M)
C.bAn={id:0,date:1,type:2,project:3,start_time:4,end_time:5,break_minutes:6,hours:7,hourly_rate:8,amount:9,overtime_hours:10,overtime_multiplier:11,overtime_type:12,shift:13,is_holiday_double:14,note:15,leave_type:16,leave_hours:17,quantity:18,unit_price:19,ledger_id:20,worker_id:21,scheme_id:22,deleted_at:23,permanent:24,updated_at:25,sync_status:26,created_at:27}
C.n7=new A.f6(C.bAn,28,y.M)
C.bAz={project:0,start_time:1,end_time:2,overtime_type:3,shift:4,note:5,leave_type:6,ledger_id:7,worker_id:8,sync_status:9}
C.bGV=new A.f6(C.bAz,10,y.M)
C.bGW=new A.f6(C.WM,8,y.M)
C.bAs={"backup-1":0,"auto-backup-1":1,"upgrade-backup":2,backupVersion:3}
C.bGX=new A.f6(C.bAs,4,y.M)
C.bAi={"backup-1":0,"auto-backup-1":1,"upgrade-backup":2}
C.a0S=new A.f6(C.bAi,3,y.M)
C.bAu={ledger_id:0,period_key:1,period_label:2,amount_snapshot:3,paid_date:4,created_at:5,updated_at:6}
C.kW=new A.f6(C.bAu,7,y.M)
C.bAH={id:0,name:1,createdAt:2}
C.zG=new A.f6(C.bAH,3,y.M)
C.bAl={INTEGER:0,REAL:1,TEXT:2,BLOB:3,NUMERIC:4}
C.bH1=new A.f6(C.bAl,5,y.M)
C.bAE={break_minutes:0,is_holiday_double:1,scheme_id:2}
C.bH6=new A.f6(C.bAE,3,y.M)
C.bJu=new A.Ce(null,null,null,null,null,null,null,null,null,null,null)
C.a2e=new A.ak("\u786e\u8ba4\u8986\u76d6",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["PbwO0B5/CIIB6I1QVU7pWf2KRJA="]=a.current})($__dart_deferred_initializers__);