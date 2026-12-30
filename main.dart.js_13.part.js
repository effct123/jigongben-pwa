((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bRk(d){var x=d.v_(!1)
return new B.asA(d,new A.cm(x,D.bD,D.b_),$.au())},
bEW(d,e){return new B.Sj(d,e,null)},
c5P(d,e){return A.bC6(e)},
asA:function asA(d,e,f){var _=this
_.ax=d
_.a=e
_.av$=0
_.az$=f
_.cu$=_.cQ$=0},
ar5:function ar5(d,e){var _=this
_.x=d
_.a=e
_.c=_.b=!0
_.d=!1
_.f=_.e=0
_.r=null
_.w=!1},
Sj:function Sj(d,e,f){this.c=d
this.f=e
this.a=f},
YY:function YY(d){var _=this
_.d=$
_.e=null
_.f=!1
_.w=_.r=$
_.x=d
_.c=_.a=null},
bp2:function bp2(d,e){this.a=d
this.b=e},
bp1:function bp1(d,e){this.a=d
this.b=e},
bp3:function bp3(d){this.a=d},
bzm(d,e){if(d==null)return null
if(A.dW(d))return d
if(typeof d=="number")return D.i.B(d)
throw A.e(B.dr("invalid_type",e+" \u4e0d\u662f\u6574\u6570",e,null,null))},
cdk(d){if(d==null)return null
if(typeof d=="number")return d
return null},
cdZ(d){var x,w,v,u,t="ledger_id",s=A.az(y.N),r=d.nq("ledgers"),q=r==null?null:r.b
if(q==null)q=D.cm
for(r=q.length,x=0;x<r;++x){w=q[x].h(0,"id")
if(typeof w=="string"&&D.o.bY(w).length!==0)s.E(0,w)}r=d.nq("records")
v=r==null?null:r.b
if(v==null)v=D.cm
for(r=v.length,x=0;x<r;++x){w=v[x].h(0,t)
if(typeof w=="string"&&D.o.bY(w).length!==0)s.E(0,w)}r=d.nq("salary_paid")
u=r==null?null:r.b
if(u==null)u=D.cm
for(r=u.length,x=0;x<r;++x){w=u[x].h(0,t)
if(typeof w=="string"&&D.o.bY(w).length!==0)s.E(0,w)}r=A.L(s,s.$ti.c)
D.m.kW(r)
return r},
bCh(d){var x
switch(d.a){case 0:x="backup-2"
break
case 1:x="backup-1"
break
case 2:x="auto-backup-1"
break
case 3:x="upgrade-backup"
break
default:x=null}return x},
dr(d,e,f,g,h){return new B.hf(d,e,h,f,g)},
bDR(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="backupTime",j="records",i="salaryPaid",h=null,g="ledgers",f="appVersion",e=A.b([],y.F),d=A.d7(["version","backupTime","records","salaryPaid"],y.N),a0=a2===C.jw
if(a0)d.E(0,g)
x=a2===C.uK
if(x)d.E(0,f)
for(w=new A.e_(a1,a1.r,a1.e);w.q();){v=w.d
if(!d.n(0,v))throw A.e(B.dr("unsupported_field","\u65e7\u683c\u5f0f "+B.bCh(a2)+" \u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+v,v,h,h))}u=a1.h(0,"version")
if(typeof u!="string"||u!==B.bCh(a2))throw A.e(B.dr("format_mismatch","version \u5b57\u6bb5\u4e0e\u5df2\u8bc6\u522b\u683c\u5f0f\u4e0d\u4e00\u81f4\uff1a"+A.h(u),"version",h,h))
t=B.bzm(a1.h(0,k),k)
if(t==null||t<=0)throw A.e(C.a4D)
s=h
if(x){r=a1.h(0,f)
if(typeof r=="string"&&r.length!==0)s=r
else e.push(C.a4w)}q=a1.h(0,j)
if(!a1.W(j))throw A.e(C.a4G)
p=B.bDQ(q,j,!0,e)
if(p.length===0&&a2===C.uJ)e.push(C.a4v)
d=y.d
o=A.b([],d)
if(a0){if(!a1.W(g))throw A.e(C.a4L)
D.m.N(o,B.bDQ(a1.h(0,g),g,!1,e))}n=A.b([],d)
if(a1.W(i))D.m.N(n,B.bDQ(a1.h(0,i),i,!1,e))
else e.push(C.a4x)
B.c2Y(o,t,e)
B.c3_(p,t,e)
B.c30(n,t,e)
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
e.push(new B.eK("format_limitation",l,h,h,"\u65e7\u683c\u5f0f "+B.bCh(a2)+" \u4e0d\u5305\u542b "+l+" \u8868\uff1b\u8be5\u8868\u4fdd\u6301\u76ee\u6807\u5e93\u539f\u72b6\uff0c\u4e0d\u4f1a\u88ab\u4f2a\u9020\u8865\u9f50",C.fx))}if(D.m.hz(p,new B.aL0()))e.push(C.a4y)
d=A.b([],d)
for(a0=new A.e_(a1,a1.r,a1.e);a0.q();)d.push(a0.d)
return new B.aL_(a2,u,t,s,o,p,n,e,a3,a4,d)},
bDQ(d,e,f,g){var x,w,v,u,t,s,r,q="invalid_format",p=null
if(y.j.b(d)){x=A.b([],y.d)
for(w=J.b1(d),v=y.N,u=y.X,t=y.G,s=0;s<w.gp(d);++s){r=w.h(d,s)
if(!t.b(r))throw A.e(B.dr(q,e+" \u7b2c "+s+" \u9879\u4e0d\u662f JSON \u5bf9\u8c61",p,s,e))
x.push(A.eG(r,v,u))}return x}w=y.G
if(w.b(d)&&f){v=y.N
u=y.X
g.push(new B.eK("legacy_records_map",e,p,p,e+" \u4f7f\u7528\u8001\u7248 Map \u7ed3\u6784\uff0c\u5df2\u6309 values \u987a\u5e8f\u5c55\u5f00",A.S(["entries",d.gp(d)],v,u)))
x=A.b([],y.d)
for(t=J.aF(d.gix());t.q();){r=t.gM()
if(w.b(r))x.push(A.eG(r,v,u))}return x}throw A.e(B.dr(q,e+" \u4e0d\u662f JSON \u6570\u7ec4",p,p,e))},
c3_(d,e,f){var x,w,v,u,t,s,r,q,p,o,n="records",m="missing_field",l="deleted_at",k=A.w(y.N,y.S)
for(x=0;x<d.length;++x){w=d[x]
for(v=new A.e_(w,w.r,w.e);v.q();){u=v.d
if(!C.n7.n(0,u))throw A.e(B.dr("unsupported_field","records \u7b2c "+x+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+u,u,x,n))}t=w.h(0,"id")
if(typeof t!="string"||D.o.bY(t).length===0)throw A.e(B.dr(m,"records \u7b2c "+x+" \u884c\u7f3a\u5c11\u6709\u6548 id","id",x,n))
s=k.h(0,t)
if(s!=null)throw A.e(B.dr("duplicate_primary_key","records \u6e90\u6587\u4ef6\u5185 id \u91cd\u590d\uff1a"+t+"\uff08\u7b2c "+A.h(s)+" \u884c\u4e0e\u7b2c "+x+" \u884c\uff09","id",x,n))
k.k(0,t,x)
for(v=["date","type"],r=0;r<2;++r){q=v[r]
p=w.h(0,q)
if(typeof p!="string"||D.o.bY(p).length===0)throw A.e(B.dr(m,"records \u7b2c "+x+" \u884c\u7f3a\u5c11\u6709\u6548 "+q,q,x,n))}B.c2Z(w,x)
if(w.W(l)){o=w.h(0,l)
if(o!=null&&typeof o!="number")throw A.e(B.dr("invalid_type","records \u7b2c "+x+" \u884c deleted_at \u4e0d\u662f\u6570\u5b57",l,x,n))}}},
c2Z(d,e){var x,w,v,u,t,s="invalid_type",r="records"
for(x=new A.dz(d,A.u(d).i("dz<1,2>")).ga_(0);x.q();){w=x.d
v=w.a
u=w.b
if(u==null)continue
if(C.bH5.n(0,v)){if(typeof u=="number")t=u!==D.i.B(u)
else t=!0
if(t)throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6574\u6570",v,e,r))}else if(C.bGV.n(0,v)){if(typeof u!="number")throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6570\u5b57",v,e,r))}else if(C.bGU.n(0,v)){if(typeof u!="string")throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u5b57\u7b26\u4e32",v,e,r))}else if(v==="deleted_at"||v==="updated_at"||v==="created_at")if(typeof u!="number")throw A.e(B.dr(s,"records \u7b2c "+e+" \u884c "+v+" \u4e0d\u662f\u6570\u5b57",v,e,r))}},
c30(d,e,f){var x,w,v,u,t,s,r,q,p="salary_paid",o="period_key",n="ledger_id",m="invalid_type",l="amount_snapshot",k=A.w(y.N,y.S)
for(x=0;x<d.length;++x){w=d[x]
for(v=J.aF(w.gdj());v.q();){u=v.gM()
if(!C.kT.n(0,u))throw A.e(B.dr("unsupported_field","salaryPaid \u7b2c "+x+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+u,u,x,p))}t=w.h(0,o)
if(typeof t!="string"||D.o.bY(t).length===0)throw A.e(B.dr("missing_field","salaryPaid \u7b2c "+x+" \u884c\u7f3a\u5c11 period_key",o,x,p))
s=w.h(0,n)
v=s==null
if(!v&&typeof s!="string")throw A.e(B.dr(m,"salaryPaid \u7b2c "+x+" \u884c ledger_id \u4e0d\u662f\u5b57\u7b26\u4e32",n,x,p))
r=A.h(v?"":s)+"|"+t
if(k.h(0,r)!=null)throw A.e(B.dr("duplicate_primary_key","salaryPaid \u6e90\u6587\u4ef6\u5185 (ledger_id, period_key) \u91cd\u590d\uff1a"+r,null,x,p))
k.k(0,r,x)
q=w.h(0,l)
if(q!=null&&typeof q!="number")throw A.e(B.dr(m,"salaryPaid \u7b2c "+x+" \u884c amount_snapshot \u4e0d\u662f\u6570\u5b57",l,x,p))}},
c2Y(d,e,f){var x,w,v,u,t,s,r,q,p,o="ledgers",n="missing_field",m="createdAt",l=y.N,k=A.w(l,y.S)
for(x=e,w=y.X,v=0;v<d.length;++v){u=d[v]
for(t=J.aF(u.gdj());t.q();){s=t.gM()
if(!C.zF.n(0,s))throw A.e(B.dr("unsupported_field","ledgers \u7b2c "+v+" \u884c\u51fa\u73b0\u672a\u652f\u6301\u5b57\u6bb5\uff1a"+s,s,v,o))}r=u.h(0,"id")
if(typeof r!="string"||D.o.bY(r).length===0)throw A.e(B.dr(n,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11\u6709\u6548 id","id",v,o))
if(k.h(0,r)!=null)throw A.e(B.dr("duplicate_primary_key","ledgers \u6e90\u6587\u4ef6\u5185 id \u91cd\u590d\uff1a"+r,"id",v,o))
k.k(0,r,v)
q=u.h(0,"name")
if(typeof q!="string"||D.o.bY(q).length===0)throw A.e(B.dr(n,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11\u6709\u6548 name","name",v,o))
p=u.h(0,m)
t=p==null
if(!t&&typeof p!="number")throw A.e(B.dr("invalid_type","ledgers \u7b2c "+v+" \u884c createdAt \u4e0d\u662f\u6570\u5b57",m,v,o))
if(t)f.push(new B.eK("legacy_default_applied",o,m,v,"ledgers \u7b2c "+v+" \u884c\u7f3a\u5c11 createdAt\uff0c\u6309\u5907\u4efd\u65f6\u95f4 "+x+" \u8865\u9f50",A.S(["fallback",e],l,w)))}},
vu:function vu(d,e){this.a=d
this.b=e},
hf:function hf(d,e,f,g,h){var _=this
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
LW:function LW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
vv:function vv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1T:function a1T(d,e){this.b=d
this.c=e},
aL_:function aL_(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aL1:function aL1(d){this.a=d},
aL0:function aL0(){},
a8v:function a8v(d,e){this.a=d
this.b=e},
aL8:function aL8(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aL5:function aL5(){},
aL6:function aL6(){},
aL7:function aL7(){},
aL4:function aL4(d){this.a=d},
aL2:function aL2(d){this.a=d},
aL3:function aL3(d,e){this.a=d
this.b=e},
bfI:function bfI(d,e,f){this.a=d
this.b=e
this.c=f},
bnk:function bnk(d){this.a=d},
boS:function boS(d){this.a=d},
d3(d,e,f,g){return new B.dX(d,e,g,f)},
bZF(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="missing_field",h=y.G
if(!h.b(d))throw A.e(C.a4Q)
x=y.N
w=y.X
v=A.eG(d,x,w)
u=v.h(0,"table")
t=v.h(0,"columns")
if(typeof u!="string"||D.o.bY(u).length===0)throw A.e(C.a5d)
if(!y.j.b(t)||J.e3(t))throw A.e(B.d3(i,"\u8868 "+u+" \u6ca1\u6709\u5b57\u6bb5\u5b9a\u4e49",j,j))
s=A.b([],y.T)
for(r=J.aF(t);r.q();){q=r.gM()
if(!h.b(q))A.X(C.a5_)
v=A.eG(q,x,w)
p=v.h(0,"name")
o=v.h(0,"affinity")
n=v.h(0,"primaryKeyOrder")
if(typeof p!="string"||D.o.bY(p).length===0)A.X(C.a4U)
if(typeof o!="string"||!C.bH0.n(0,o))A.X(B.d3("invalid_field_type","\u5b57\u6bb5 "+p+" \u7684\u7c7b\u578b\u672a\u77e5\uff1a"+A.h(o),j,j))
if(!A.dW(n)||n<0)A.X(B.d3(i,"\u5b57\u6bb5 "+p+" \u7684\u4e3b\u952e\u987a\u5e8f\u975e\u6cd5",j,j))
m=v.h(0,"notNull")
if(!A.hI(m))A.X(B.d3(i,"\u5b57\u6bb5 "+p+" \u7f3a\u5c11 notNull",j,j))
s.push(new B.kG(p,o,m,v.h(0,"defaultValue"),n))}l=A.az(x)
for(h=s.length,k=0;x=s.length,k<x;s.length===h||(0,A.x)(s),++k){x=s[k].a
if(!l.E(0,x))throw A.e(B.d3("duplicate_field","\u8868 "+u+" \u5b57\u6bb5\u91cd\u590d\uff1a"+x,j,j))}h=A.az(y.S)
for(k=0;k<s.length;s.length===x||(0,A.x)(s),++k){w=s[k].e
if(w>0)h.E(0,w)}h=h.a
if(h!==0&&h!==new A.b_(s,new B.ayn(),y.R).gp(0))throw A.e(B.d3("invalid_primary_key","\u8868 "+u+" \u4e3b\u952e\u987a\u5e8f\u91cd\u590d",j,j))
return new B.of(u,s)},
bZG(d,a0){var x,w,v,u,t,s,r,q,p,o,n="missing_field",m=null,l=y.N,k=y.X,j=A.eG(d,l,k),i=j.h(0,"table"),h=j.h(0,"rowCount"),g=j.h(0,"checksum"),f=j.h(0,"rows"),e=a0.a
if(!J.i(i,e))throw A.e(B.d3(n,"\u6570\u636e\u6e05\u5355\u8868\u540d\u4e0e schema \u4e0d\u4e00\u81f4\uff1a"+A.h(i)+" != "+e,m,e))
if(!A.dW(h)||h<0)throw A.e(B.d3(n,"\u8868 "+e+" \u7f3a\u5c11\u5408\u6cd5 rowCount",m,e))
if(typeof g!="string"||g.length!==64)throw A.e(B.d3(n,"\u8868 "+e+" \u7f3a\u5c11\u5408\u6cd5 checksum",m,e))
if(!y.j.b(f))throw A.e(B.d3(n,"\u8868 "+e+" \u7684 rows \u4e0d\u662f\u6570\u7ec4",m,e))
x=J.b1(f)
if(x.gp(f)!==h)throw A.e(B.d3("row_count_mismatch","\u8868 "+e+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u58f0\u660e "+A.h(h)+"\uff0c\u5b9e\u9645 "+x.gp(f),m,e))
w=A.b([],y.d)
for(v=a0.b,u=y.G,t=0;t<x.gp(f);++t){s=x.h(f,t)
if(!u.b(s))throw A.e(B.d3("invalid_row","\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u4e0d\u662f\u5bf9\u8c61",t,e))
r=A.eG(s,l,k)
for(q=v.length,p=0;p<v.length;v.length===q||(0,A.x)(v),++p){o=v[p].a
if(!r.W(o))throw A.e(B.d3(n,"\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u7f3a\u5c11\u5b57\u6bb5 "+o,t,e))}for(q=new A.e_(r,r.r,r.e);q.q();){o=q.d
if(a0.a1I(o)==null)throw A.e(B.d3("unknown_field","\u8868 "+e+" \u7b2c "+(t+1)+" \u884c\u5b58\u5728\u672a\u77e5\u5b57\u6bb5 "+o,t,e))}w.push(B.bZE(a0,r))}if(B.bJA(a0,w)!==g)throw A.e(B.d3("table_checksum_mismatch","\u8868 "+e+" \u6821\u9a8c\u5931\u8d25",m,e))
return new B.vy(a0,A.el(w,y.f))},
h1(d){var x,w,v,u,t,s
if(y.G.b(d)){x=y.N
w=J.cR(d.gdj(),new B.ay9(),x).fi(0)
D.m.kW(w)
v=A.w(x,y.X)
for(x=w.length,u=0;u<w.length;w.length===x||(0,A.x)(w),++u){t=w[u]
v.k(0,t,B.h1(d.h(0,t)))}return v}if(y.j.b(d)){x=[]
for(s=J.aF(d);s.q();)x.push(B.h1(s.gM()))
return x}if(y.p.b(d))return A.S(["__blobBase64__",D.uR.gD7().cs(d)],y.N,y.X)
return d},
bJz(d,e){var x,w,v,u,t,s,r,q,p,o,n=d.gA_(),m=A.b([],y.d)
for(x=e.length,w=d.b,v=y.N,u=y.X,t=0;t<e.length;e.length===x||(0,A.x)(e),++t){s=e[t]
r=A.w(v,u)
for(q=w.length,p=0;p<w.length;w.length===q||(0,A.x)(w),++p){o=w[p].a
r.k(0,o,s.h(0,o))}m.push(r)}D.m.fw(m,new B.ayc(n))
return m},
bJy(d,e){var x,w,v,u,t,s,r=y.N,q=y.X,p=A.w(r,q)
for(x=d.b,w=x.length,v=y.p,u=0;u<x.length;x.length===w||(0,A.x)(x),++u){t=x[u].a
s=e.h(0,t)
p.k(0,t,v.b(s)?A.S(["__blobBase64__",D.uR.gD7().cs(s)],r,q):s)}return p},
bZE(d,e){var x,w,v,u,t,s,r,q="__blobBase64__",p=A.w(y.N,y.X)
for(v=d.b,u=v.length,t=y.G,s=0;s<v.length;v.length===u||(0,A.x)(v),++s){x=v[s]
w=e.h(0,x.a)
if(t.b(w)&&typeof w.h(0,q)=="string")try{J.aV(p,x.a,D.nY.cs(A.bj(w.h(0,q))))}catch(r){v=d.a
v=B.d3("invalid_field_value","\u8868 "+v+" \u7684 "+x.a+" \u4e0d\u662f\u5408\u6cd5 BLOB",null,v)
throw A.e(v)}else J.aV(p,x.a,w)}return p},
bJA(d,e){var x,w,v,u,t=A.b([],y.s)
for(x=d.b,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)t.push(x[v].a)
x=[]
for(w=B.bJz(d,e),u=w.length,v=0;v<w.length;w.length===u||(0,A.x)(w),++v)x.push(B.bJy(d,w[v]))
return A.ye(D.fP.cs(D.bh.cs(A.pp(B.h1(A.S(["table",d.a,"columns",t,"rows",x],y.N,y.X)),null,null))).a)},
bCj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.L(d,y.O)
D.m.fw(j,new B.aya())
x=[]
for(w=j.length,v=y.N,u=y.X,t=y.s,s=y.z,r=0;r<j.length;j.length===w||(0,A.x)(j),++r){q=j[r]
p=[]
o=A.L(q.b,s)
D.m.fw(o,new B.ayb())
n=o.length
m=0
for(;m<o.length;o.length===n||(0,A.x)(o),++m){l=o[m]
p.push(A.S(["name",l.a,"affinity",l.b],v,u))}o=A.b([],t)
for(n=q.gA_(),k=n.length,m=0;m<n.length;n.length===k||(0,A.x)(n),++m)o.push(n[m].a)
x.push(A.S(["table",q.a,"columns",p,"primaryKey",o],v,u))}return A.ye(D.fP.cs(D.bh.cs(A.pp(B.h1(x),null,null))).a)},
bCi(d){var x,w,v,u,t,s,r=A.w(y.N,y.e)
for(x=d.length,w=0;w<x;++w){v=d[w]
r.k(0,v.a.a,v)}u=A.b([],y.x)
for(w=0;w<7;++w){v=r.O(0,C.yt[w])
if(v!=null)u.push(v)}x=r.$ti.i("bO<1>")
t=A.L(new A.bO(r,x),x.i("y.E"))
D.m.kW(t)
for(x=t.length,w=0;w<t.length;t.length===x||(0,A.x)(t),++w){s=r.h(0,t[w])
s.toString
u.push(s)}return u},
bJx(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="legacy_format",a0="\uff0c\u8bf7\u7ee7\u7eed\u4f7f\u7528\u65e7\u7248 JSON \u5bfc\u5165\u5165\u53e3",a1="integrity"
if(J.e3(a2))throw A.e(C.a54)
x=null
try{x=D.aP.wA(a2,!1)}catch(t){w=A.O(t)
s=B.d3("invalid_encoding","\u5907\u4efd\u6587\u4ef6\u4e0d\u662f UTF-8 \u6587\u672c\uff1a"+A.h(w),e,e)
throw A.e(s)}v=null
try{v=D.b4.mp(x,e)}catch(t){u=A.O(t)
s=B.d3("invalid_json","\u5907\u4efd JSON \u65e0\u6cd5\u89e3\u6790\uff1a"+A.h(u),e,e)
throw A.e(s)}s=y.G
if(!s.b(v))throw A.e(C.a5b)
r=y.N
q=y.X
p=A.eG(v,r,q)
o=p.h(0,"format")
if(o==null){n=p.h(0,"version")
if(typeof n=="string"&&C.bGW.n(0,n))throw A.e(B.d3(d,"\u68c0\u6d4b\u5230\u65e7\u683c\u5f0f "+n+a0,e,e))
throw A.e(C.a4O)}if(!J.i(o,"backup-2")){if(typeof o=="string"&&C.a0T.n(0,o))throw A.e(B.d3(d,"\u68c0\u6d4b\u5230\u65e7\u683c\u5f0f "+o+a0,e,e))
throw A.e(B.d3("invalid_format","\u4e0d\u652f\u6301\u7684\u5907\u4efd\u683c\u5f0f\uff1a"+A.h(o),e,e))}m=p.h(0,"formatVersion")
if(!A.dW(m))throw A.e(C.a5a)
if(m!==2)throw A.e(B.d3("unsupported_version","\u4e0d\u652f\u6301\u7684 backup-2 \u7248\u672c\uff1a"+A.h(m)+"\uff0c\u5f53\u524d\u53ea\u63a5\u53d7 2",e,e))
l=p.h(0,a1)
if(!s.b(l))throw A.e(C.a55)
k=A.eG(l,r,q)
if(!J.i(k.h(0,"algorithm"),"sha256"))throw A.e(C.a58)
j=k.h(0,"payloadSha256")
i=k.h(0,"payloadBytes")
if(typeof j!="string"||!A.dW(i)||i<0)throw A.e(C.a4T)
h=A.eG(p,r,q)
h.O(0,a1)
g=A.pp(B.h1(h),e,e)
f=A.ye(D.fP.cs(D.bh.cs(g)).a)
s=D.bh.cs(g)
if(f!==j||s.length!==i)throw A.e(C.a4M)
return B.bZD(h)},
bZD(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2="duplicate_table",a3="table",a4=b1.h(0,"backupId"),a5=b1.h(0,"createdAt"),a6=b1.h(0,"appVersion"),a7=b1.h(0,"schemaVersion"),a8=b1.h(0,"schemaFingerprint"),a9=b1.h(0,"schema"),b0=b1.h(0,"tables")
if(typeof a4!="string"||D.o.bY(a4).length===0)throw A.e(C.a4V)
if(typeof a5!="string")throw A.e(C.a5e)
x=null
try{x=A.a55(a5).v0()}catch(w){throw A.e(C.a52)}if(typeof a6!="string")throw A.e(C.a59)
if(!A.dW(a7)||a7<0)throw A.e(C.a53)
if(typeof a8!="string"||a8.length!==64)throw A.e(C.a5c)
v=y.j
if(!v.b(a9)||!v.b(b0))throw A.e(C.a4X)
u=A.b([],y.k)
for(t=J.aF(a9);t.q();)u.push(B.bZF(t.gM()))
t=y.N
s=A.w(t,y.O)
for(r=u.length,q=0;q<u.length;u.length===r||(0,A.x)(u),++q){p=u[q]
o=p.a
if(!s.W(o))s.k(0,o,p)
else throw A.e(B.d3(a2,"\u8868\u5b9a\u4e49\u91cd\u590d\uff1a"+o,a1,o))}if(B.bCj(u)!==a8)throw A.e(C.a4N)
n=A.b([],y.x)
m=A.az(t)
for(u=J.aF(b0),r=y.G;u.q();){l=u.gM()
if(!r.b(l)||typeof l.h(0,a3)!="string")throw A.e(C.a4S)
k=A.bj(l.h(0,a3))
if(!m.E(0,k))throw A.e(B.d3(a2,"\u6570\u636e\u8868\u91cd\u590d\uff1a"+k,a1,k))
p=s.O(0,k)
if(p==null)throw A.e(B.d3("unknown_table","\u6570\u636e\u8868\u6ca1\u6709 schema\uff1a"+k,a1,k))
n.push(B.bZG(l,p))}if(s.a!==0)throw A.e(B.d3("missing_table","schema \u4e2d\u58f0\u660e\u7684\u8868\u6ca1\u6709\u6570\u636e\uff1a"+s.gdj().cc(0,","),a1,a1))
j=b1.h(0,"inventory")
if(!r.b(j))throw A.e(C.a4Z)
i=A.eG(j,t,y.X)
if(!J.i(i.h(0,"tableCount"),n.length)||!J.i(i.h(0,"totalRows"),D.m.h7(n,0,new B.ay8(),y.S)))throw A.e(C.a57)
h=i.h(0,"tables")
if(!v.b(h))throw A.e(C.a4P)
for(v=J.aF(h);v.q();){l=v.gM()
if(!r.b(l))throw A.e(C.a4W)
g=l.h(0,a3)
f=l.h(0,"rowCount")
u=n.length
q=0
for(;;){if(!(q<u)){e=a1
break}d=n[q]
if(d.a.a===g){e=d
break}++q}if(e==null||!J.i(f,e.b.length))throw A.e(B.d3("inventory_mismatch","\u6570\u636e\u6e05\u5355\u8868 "+A.h(g)+" \u884c\u6570\u4e0d\u4e00\u81f4",a1,a1))}a0=new B.LX(a4,x,a6,a7,a8,A.el(n,y.e))
B.bCk(a0)
return a0},
bCk(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="workers",j=null,i="ledger_id",h="records",g="worker_id",f="scheme_id",e="salary_paid",d="advances",a0="settings"
for(x=a1.f,w=x.length,v=0;v<w;++v)B.bZJ(x[v])
u=B.bZH(a1.nq("ledgers"))
t=B.bZI(a1.nq("schemes"))
x=A.w(y.N,y.f)
w=a1.nq(k)
w=w==null?j:w.b
if(w==null)w=D.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
q=r.h(0,"id")
if(typeof q!="string"||q.length===0)A.X(B.d3("invalid_id","id \u4e3a\u7a7a",j,j))
x.k(0,q,r)}w=a1.nq(k)
w=w==null?j:w.b
if(w==null)w=D.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yP(k,r,i,p)}w=a1.nq(h)
w=w==null?j:w.b
if(w==null)w=D.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yP(h,r,i,p)
o=r.h(0,g)
o=typeof o=="string"?o:""
if(o.length!==0){n=x.h(0,o)
if(n!=null){m=n.h(0,i)
m=(typeof m=="string"?m:"")!==p}else m=!0
if(m)B.yP(h,r,g,o)}l=r.h(0,f)
l=A.dW(l)?l:0
if(l!==0&&!t.n(0,l))B.yP(h,r,f,""+l)}w=a1.nq(e)
w=w==null?j:w.b
if(w==null)w=D.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yP(e,r,i,p)}w=a1.nq(d)
w=w==null?j:w.b
if(w==null)w=D.cm
s=w.length
v=0
for(;v<s;++v){r=w[v]
p=r.h(0,i)
p=typeof p=="string"?p:""
if(!u.n(0,p))B.yP(d,r,i,p)
o=r.h(0,g)
o=typeof o=="string"?o:""
if(o.length!==0){n=x.h(0,o)
if(n!=null){m=n.h(0,i)
m=(typeof m=="string"?m:"")!==p}else m=!0
if(m)B.yP(d,r,g,o)}}x=a1.nq(a0)
x=x==null?j:x.b
if(x==null)x=D.cm
w=x.length
v=0
for(;v<w;++v){r=x[v]
if(J.i(r.h(0,"key"),"currentLedgerId")){q=r.h(0,"value")
q=typeof q=="string"?q:""
if(q.length!==0&&!u.n(0,q))B.yP(a0,r,"value",q)}}},
bZJ(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3="invalid_id",a4=a7.a,a5=a4.gQZ(),a6=A.jL(a5,A.a2(a5).c)
a5=a4.a
x=C.Wg.h(0,a5)
if(x!=null)for(w=x.length,v=0;v<w;++v){u=x[v]
if(!a6.n(0,u))throw A.e(B.d3("missing_primary_key","\u8868 "+a5+" \u7f3a\u5c11\u4e1a\u52a1\u4e3b\u952e\u5b57\u6bb5 "+u,null,a5))}w=a4.gA_()
t=new A.a1(w,new B.ayq(),A.a2(w).i("a1<1,r>")).ki(0)
w=y.N
s=A.az(w)
for(r=a7.b,q=r.length,p=A.u(t),o=p.i("nT<1>"),p=p.c,n=y.X,m=a5==="records",l=a4.b,k=A.u(a6),j=k.i("nT<1>"),k=k.c,i=0;i<q;++i){h=r[i]
for(g=new A.nT(a6,a6.r,j),g.c=a6.e;g.q();){f=g.d
if(f==null)f=k.a(f)
if(!h.W(f))throw A.e(B.d3("missing_field","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u7f3a\u5c11\u5b57\u6bb5 "+f,i,a5))}for(g=J.aF(h.gdj());g.q();){f=g.gM()
if(!a6.n(0,f))throw A.e(B.d3("unknown_field","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u5b58\u5728\u672a\u77e5\u5b57\u6bb5 "+f,i,a5))}for(g=l.length,v=0;v<l.length;l.length===g||(0,A.x)(l),++v){e=l[v]
f=e.a
d=h.h(0,f)
B.bZK(a5,i,e,d)
if(e.e>0&&e.b==="TEXT")if(typeof d!="string"||D.o.bY(d).length===0)throw A.e(B.d3(a3,"\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u4e3b\u952e "+f+" \u4e3a\u7a7a",i,a5))}if(m){g=h.h(0,"id")
g=(typeof g=="string"?g:"").length===0}else g=!1
if(g)throw A.e(B.d3(a3,"\u8868 records \u7b2c "+(i+1)+" \u884c id \u4e3a\u7a7a",i,a5))
if(t.a===0)continue
g=A.w(w,n)
for(f=new A.nT(t,t.r,o),f.c=t.e;f.q();){a0=f.d
if(a0==null)a0=p.a(a0)
g.k(0,a0,h.h(0,a0))}g=B.h1(g)
a1=new A.cc("")
a2=new A.jq(a1,[],A.ka())
a2.jf(g)
g=a1.a
if(!s.E(0,g.charCodeAt(0)==0?g:g))throw A.e(B.d3("duplicate_primary_key","\u8868 "+a5+" \u7b2c "+(i+1)+" \u884c\u4e3b\u952e\u91cd\u590d",i,a5))}},
bZK(d,e,f,g){var x="invalid_field_value"
if(g==null){if(f.c||f.e>0)throw A.e(B.d3(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u80fd\u4e3a\u7a7a",e,d))
return}switch(f.b){case"INTEGER":if(!A.dW(g))throw A.e(B.d3(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6574\u6570",e,d))
break
case"REAL":if(typeof g!="number"||!isFinite(g))throw A.e(B.d3(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6709\u9650\u6570\u5b57",e,d))
break
case"TEXT":if(typeof g!="string")throw A.e(B.d3(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6587\u672c",e,d))
break
case"BLOB":if(!y.p.b(g)&&!y.L.b(g))throw A.e(B.d3(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u5b57\u8282\u6570\u636e",e,d))
break
case"NUMERIC":if(typeof g!="number")throw A.e(B.d3(x,"\u8868 "+d+" \u7b2c "+(e+1)+" \u884c "+f.a+" \u4e0d\u662f\u6570\u5b57",e,d))
break}},
bZH(d){var x,w,v,u=A.az(y.N),t=d==null?null:d.b
if(t==null)t=D.cm
x=t.length
w=0
for(;w<x;++w){v=t[w].h(0,"id")
if(typeof v!="string"||v.length===0)A.X(B.d3("invalid_id","id \u4e3a\u7a7a",null,null))
u.E(0,v)}return u},
bZI(d){var x,w,v,u=A.az(y.S),t=d==null?null:d.b
if(t==null)t=D.cm
x=t.length
w=0
for(;w<x;++w){v=t[w].h(0,"id")
u.E(0,A.dW(v)?v:0)}return u},
yP(d,e,f,g){throw A.e(B.d3("missing_relation","\u8868 "+d+" \u7684 "+f+" \u6307\u5411\u4e0d\u5b58\u5728\u7684\u5173\u8054\uff1a"+g,null,d))},
cdq(d){return'"'+A.cY(d,'"','""')+'"'},
LZ:function LZ(d,e){this.a=d
this.b=e},
dX:function dX(d,e,f,g){var _=this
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
ayo:function ayo(){},
ayp:function ayp(){},
ayn:function ayn(){},
vy:function vy(d,e){this.a=d
this.b=e},
LX:function LX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ay7:function ay7(){},
ay9:function ay9(){},
ayc:function ayc(d){this.a=d},
aya:function aya(){},
ayb:function ayb(){},
ay8:function ay8(){},
ayq:function ayq(){},
Ff:function Ff(d){this.a=d},
aE5:function aE5(){},
aE4:function aE4(){},
ayd:function ayd(d,e,f){this.a=d
this.b=e
this.c=f},
rI:function rI(){this.d=this.c=this.b=0},
LY:function LY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vx:function vx(d,e,f,g,h,i,j,k,l,m){var _=this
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
M_:function M_(d,e){this.a=d
this.b=e},
ayk:function ayk(){},
aym:function aym(d){this.a=d},
ayl:function ayl(d){this.a=d},
ayj:function ayj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ayi:function ayi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ayg:function ayg(){},
ayh:function ayh(){},
ayf:function ayf(){},
aye:function aye(d){this.a=d},
c07(){return new A.aH(Date.now(),0,!1)}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[7],B)
C=c[17]
B.asA.prototype={
amp(d,e,f){var x=null
return A.dU(A.b([this.ax],y.n),x,x,x,x,x,x,x,x,e,x)}}
B.ar5.prototype={
Tu(d){if(!this.a.gls())return
this.azu(d)
this.x.a.toString}}
B.Sj.prototype={
a2(){return new B.YY(new A.b9(null,y.U))}}
B.YY.prototype={
gyt(){var x,w=null
this.a.toString
x=this.e
if(x==null){x=A.th(!0,w,!0,!0,w,w,!0)
this.e=x}return x},
ga2Z(){var x=this.w
x===$&&A.a()
return x},
gls(){this.a.toString
return!0},
ak(){var x,w=this,v=null
w.aH()
w.r=new B.ar5(w,w)
x=A.dU(v,v,v,v,v,v,v,v,v,v,w.a.c)
x=B.bRk(x)
w.d=x
x.ar(w.gafY())
w.gyt().ar(w.gaie())},
bs(d){var x,w,v=this,u=null
v.bT(d)
x=v.a.c
if(x!==d.c){x=v.d
x===$&&A.a()
w=v.gafY()
x.T(w)
x=v.d
x.az$=$.au()
x.av$=0
x=A.dU(u,u,u,u,u,u,u,u,u,u,v.a.c)
x=B.bRk(x)
v.d=x
x.ar(w)}v.a.toString
if(v.gyt().gdU()){x=v.d
x===$&&A.a()
x=x.a.b
x=x.a===x.b}else x=!1
if(x)v.f=!1
else v.f=!0},
m(){var x,w=this
w.gyt().T(w.gaie())
x=w.e
if(x!=null)x.m()
x=w.d
x===$&&A.a()
x.az$=$.au()
x.av$=0
w.aD()},
aVf(){var x,w,v=this
if(v.gyt().gdU()){x=v.d
x===$&&A.a()
x=x.a.b
w=x.a!==x.b}else w=!0
if(w===v.f)return
v.C(new B.bp2(v,w))},
b0R(){if(!this.gyt().gdU()&&$.cq.p4$===D.e7){var x=this.d
x===$&&A.a()
x.mG(new A.cm(x.a.a,D.bD,D.b_))}},
b0T(d,e){var x,w=this,v=w.b0W(e)
if(v!==w.f)w.C(new B.bp1(w,v))
w.a.toString
x=w.c
x.toString
switch(A.l(x).w.a){case 2:case 4:if(e===D.dY){x=w.x.gad()
if(x!=null)x.oN(d.guc())}return
case 0:case 1:case 3:case 5:break}},
b0V(){var x=this.d
x===$&&A.a()
x=x.a.b
if(x.a===x.b)this.x.gad().a5I()},
b0W(d){var x,w=this.r
w===$&&A.a()
if(!w.b)return!1
w=this.d
w===$&&A.a()
w=w.a
x=w.b
if(x.a===x.b)return!1
if(d===D.cH)return!1
if(d===D.dY)return!0
if(w.a.length!==0)return!0
return!1},
G(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.l(d),e=d.aa(y.Z)
if(e==null)e=D.is
x=h.gyt()
h.a.toString
w=!0
v=!0
u=g
t=g
switch(f.w.a){case 2:s=A.q_(d)
h.w=!0
r=$.bIM()
h.a.toString
q=e.w
if(q==null)q=s.giv()
p=e.x
if(p==null)p=s.giv().bS(0.4)
u=new A.t(-2/A.bN(d,D.fh,y.w).w.b,0)
t=D.hZ
break
case 4:s=A.q_(d)
h.w=!1
r=$.bIL()
h.a.toString
q=e.w
if(q==null)q=s.giv()
p=e.x
if(p==null)p=s.giv().bS(0.4)
u=new A.t(-2/A.bN(d,D.fh,y.w).w.b,0)
t=D.hZ
break
case 0:case 1:h.w=!1
r=$.bIV()
q=e.w
if(q==null)q=f.ax.b
p=e.x
if(p==null)p=f.ax.b.bS(0.4)
w=!1
v=!1
break
case 3:case 5:h.w=!1
r=$.bBW()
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
i=$.bI2()
m=A.bL_(g,g,g,g,!1,D.jP,D.I,g,B.chs(),l,q,g,u,v,t,2,D.W,!0,g,!0,!0,!1,x,!1,D.bt,g,g,h.x,D.ca,g,i,o.Q,g,g,!1,"\u2022",g,g,g,h.gb0S(),h.gb0U(),g,g,g,w,!0,!0,g,!0,g,g,D.bK,g,g,p,j,g,g,!1,m,g,g,g,C.bJt,n,!0,k,D.bL,g,o.at,g,g,o.as,g,g)
h.a.toString
l=h.r
l===$&&A.a()
return A.c_(g,g,g,l.amj(D.ec,new A.fO(m,g)),!1,g,g,!1,g,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new B.bp3(h),g,g,g,g,g,g,g,g,g,g,g,g,D.ad,g)},
gaM(){return this.x}}
B.vu.prototype={
H(){return"BackupFileFormat."+this.b}}
B.hf.prototype={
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
B.LW.prototype={}
B.vv.prototype={}
B.a1T.prototype={
a3H(d){return this.beo(d)},
beo(d){var x=0,w=A.p(y.Q),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a3H=A.q(function(e,a0){if(e===1)return A.m(a0,w)
for(;;)switch(x){case 0:h=A.ye(D.fP.cs(d).a)
g=u.MW(d)
f=u.XC(g)
if(f===C.hp){t=B.bJx(d)
s=J.a0(d)
r=t.nq("records")
r=r==null?null:r.b.length
if(r==null)r=0
t.nq("ledgers")
q=t.nq("salary_paid")
q=q==null?null:q.b.length
if(q==null)q=0
p=A.w(y.N,y.S)
for(o=t.f,n=o.length,m=0;m<n;++m){l=o[m]
p.k(0,l.a.a,l.b.length)}k=B.cdZ(t)
j=y.s
i=A.b([],j)
for(m=0;m<n;++m)i.push(o[m].a.a)
o=A.b([],j)
for(n=new A.e_(g,g.r,g.e);n.q();)o.push(n.d)
v=new B.LW(f,"formatVersion=2",s,h,t.b,r,q,p,k,i,D.bf)
x=1
break}v=B.bDR(g,f,J.a0(d),h).bkh()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$a3H,w)},
N1(d){return this.aJY(d)},
aJY(d){var x=0,w=A.p(y.a),v,u=this
var $async$N1=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.BZ(d),$async$N1)
case 3:v=u.XC(u.MW(f))
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$N1,w)},
Ad(d,e,f,g,h){return this.bjG(d,e,f,g,h)},
bjG(d,e,f,g,a0){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Ad=A.q(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:i=null
u=4
x=7
return A.c(s.N1(e),$async$Ad)
case 7:i=a2
x=i===C.hp?8:9
break
case 8:x=10
return A.c(s.b.KD(d,e,f,g),$async$Ad)
case 10:r=a2
k=s.ad2(r)
v=k
x=1
break
case 9:x=11
return A.c(s.BZ(e),$async$Ad)
case 11:q=a2
p=s.MW(q)
o=B.bDR(p,i,J.a0(q),A.ye(D.fP.cs(q).a))
x=12
return A.c(s.c.bjE(o,f,g,a0),$async$Ad)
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
if(k instanceof B.hf){n=k
v=s.Gj(n,f,i)
x=1
break}else if(k instanceof B.dX){m=k
v=s.acG(m,f,i)
x=1
break}else{l=k
k=i
v=s.Gj(new B.hf("restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+A.h(l),null,null,null),f,k)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Ad,w)},
Eh(d,e,f,g,h,i){return this.bjC(d,e,f,g,h,i)},
bjB(d,e,f,g,h){return this.Eh(d,null,e,f,g,h)},
bjA(d,e,f,g){return this.Eh(d,e,f,!1,!1,g)},
bjC(d,e,f,g,h,a0){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Eh=A.q(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:j=null
u=4
r=s.MW(d)
j=s.XC(r)
x=j===C.hp?7:8
break
case 7:x=9
return A.c(s.b.Ub(d,e,f),$async$Eh)
case 9:q=a2
l=s.ad2(q)
v=l
x=1
break
case 8:p=B.bDR(r,j,d.length,A.ye(D.fP.cs(d).a))
x=10
return A.c(s.c.xq(p,f,g,h,null,a0),$async$Eh)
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
if(l instanceof B.hf){o=l
v=s.Gj(o,f,j)
x=1
break}else if(l instanceof B.dX){n=l
v=s.acG(n,f,j)
x=1
break}else{m=l
l=j
v=s.Gj(new B.hf("restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+A.h(m),null,null,null),f,l)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Eh,w)},
acG(d,e,f){return this.Gj(new B.hf(d.a,d.b,d.c,null,d.d),e,f)},
ad2(d){var x,w,v,u,t,s=A.b([],y.F)
for(x=d.y,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v){u=x[v]
t=u.c
s.push(new B.eK(t,u.a,null,u.b,"backup-2 \u51b2\u7a81\uff1a"+t,u.e))}return new B.vv(d.a,C.hp,d.b,d.d,d.e,d.f,d.r,d.w,d.x,s,d.z)},
Gj(d,e,f){var x=d.a,w=d.b
return new B.vv(!1,f,e,0,0,0,null,x,w,A.b([new B.eK(x,d.c,d.d,d.e,w,C.fx)],y.F),C.ky)},
BZ(d){return this.aZk(d)},
aZk(d){var x=0,w=A.p(y.L),v
var $async$BZ=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:v=A.hR(d)
x=2
return A.c(v.j6(),$async$BZ)
case 2:if(!f)throw A.e(C.a4I)
x=3
return A.c(v.mv(0),$async$BZ)
case 3:return A.n(null,w)}})
return A.o($async$BZ,w)},
MW(d){var x,w,v,u,t,s=null,r=null
try{r=D.aP.wA(d,!1)}catch(u){x=A.O(u)
t=B.dr("invalid_encoding","\u5907\u4efd\u6587\u4ef6\u4e0d\u662f UTF-8 \u6587\u672c\uff1a"+A.h(x),s,s,s)
throw A.e(t)}w=null
try{w=D.b4.mp(r,s)}catch(u){v=A.O(u)
t=B.dr("invalid_json","\u5907\u4efd JSON \u65e0\u6cd5\u89e3\u6790\uff1a"+A.h(v),s,s,s)
throw A.e(t)}if(!y.G.b(w))throw A.e(C.a4A)
return A.eG(w,y.N,y.X)},
XC(d){var x,w=null,v="unknown_format",u=d.h(0,"format")
if(u!=null){if(typeof u!="string"||D.o.bY(u).length===0)throw A.e(C.a4H)
if(u==="backup-2"){if(d.W("version"))throw A.e(C.a4F)
return C.hp}if(C.a0T.n(0,u))throw A.e(B.dr("format_conflict","\u65e7\u683c\u5f0f\u4e0d\u5e94\u4f7f\u7528 format \u5b57\u6bb5\uff1a"+u+"\uff1b\u62d2\u7edd\u6309 format \u731c\u6d4b",w,w,w))
throw A.e(B.dr(v,"\u4e0d\u652f\u6301\u7684\u5907\u4efd\u683c\u5f0f\u6807\u8bc6\uff1a"+u,w,w,w))}x=d.h(0,"version")
if(typeof x=="string")switch(x){case"backup-1":return C.uJ
case"auto-backup-1":return C.jw
case"upgrade-backup":return C.uK
default:throw A.e(B.dr(v,"\u4e0d\u652f\u6301\u7684\u5907\u4efd\u7248\u672c\u6807\u8bc6\uff1a"+x,w,w,w))}if(d.W("backupVersion"))throw A.e(C.a4z)
throw A.e(C.a4B)}}
B.aL_.prototype={
bkh(){var x=this,w=x.a,v=A.lp(x.c,0,!1),u=x.f.length,t=x.r.length,s=A.S(["records",u,"salary_paid",t,"ledgers",x.e.length,"workers",0,"schemes",0,"settings",0,"advances",0],y.N,y.S),r=new B.aL1(x).$0(),q=x.gaSq(),p=A.b([],y.s)
if(w!==C.jw)p.push("ledgers")
p.push("workers")
p.push("schemes")
p.push("settings")
p.push("advances")
return new B.LW(w,x.b,x.x,x.y,new A.aH(v,0,!1),u,t,s,r,q,p)},
gaSq(){switch(this.a.a){case 1:var x=C.Qu
break
case 3:x=C.Qu
break
case 2:x=C.bk6
break
case 0:x=D.bf
break
default:x=null}return x}}
B.a8v.prototype={
xq(d,e,f,g,h,i){return this.bjF(d,e,f,g,h,i)},
bjE(d,e,f,g){return this.xq(d,e,!1,!1,f,g)},
bjF(b3,b4,b5,b6,b7,b8){var x=0,w=A.p(y.b),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$xq=A.q(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:b1={}
b1.a=null
u=4
a4=s.a
x=7
return A.c(a4.xk(),$async$xq)
case 7:r=c0
a5=y.N
q=A.w(a5,y.O)
for(a6=J.aF(r);a6.q();){p=a6.gM()
J.aV(q,p.a,p)}o=q
s.a_n(o,"records",C.n7.gp(C.n7))
s.a_n(o,"salary_paid",C.kT.gp(C.kT))
s.a_n(o,"ledgers",C.zF.gp(C.zF))
q=J.z(o,"records").gQZ()
a7=A.jL(q,A.a2(q).c)
a8=C.n7.hy(a7)
a9=a7.hy(C.n7)
if(a8.gd6(a8)||a9.gd6(a9))A.X(B.dr("schema_mismatch","records \u8868\u7ed3\u6784\u4e0d\u5339\u914d\uff1b\u7f3a\u5c11 "+a8.cc(0,",")+"\uff0c\u591a\u51fa "+a9.cc(0,","),null,null,"records"))
q=J.z(o,"salary_paid").gQZ()
a7=A.jL(q,A.a2(q).c)
if(a7.a!==C.kT.gp(C.kT)||!a7.a1Q(C.kT))A.X(C.a4E)
q=J.z(o,"ledgers").gQZ()
a7=A.jL(q,A.a2(q).c)
if(a7.a!==3||!a7.a1Q(A.d7(["id","name","created_at"],a5)))A.X(C.a4J)
x=8
return A.c(a4.pr(r),$async$xq)
case 8:n=c0
m=s.Oj(J.z(n,"ledgers"))
l=A.az(a5)
for(q=J.aF(m);q.q();){k=q.gM()
if(typeof J.z(k,"id")=="string"){a6=J.z(k,"id")
a6.toString
J.ca(l,A.bj(a6))}}j=l
if(b8!=null&&b8.length!==0&&!J.fK(j,b8)){q=B.dr("missing_relation","\u6307\u5b9a\u7684\u76ee\u6807\u8d26\u672c\u4e0d\u5b58\u5728\uff1a"+b8,"id",null,"ledgers")
throw A.e(q)}q=J.z(o,"records")
q.toString
s.Wr("records",q,J.z(n,"records"))
q=J.z(o,"salary_paid")
q.toString
s.Wr("salary_paid",q,J.z(n,"salary_paid"))
q=J.z(o,"ledgers")
q.toString
s.Wr("ledgers",q,J.z(n,"ledgers"))
if(b4===C.nP&&s.aSa(n))throw A.e(C.a4K)
x=b4===C.lp?9:10
break
case 9:x=b7==null?11:13
break
case 11:if(!b6)throw A.e(C.a4C)
x=12
break
case 13:x=14
return A.c(b7.nS(!0),$async$xq)
case 14:case 12:case 10:q=A.L(b3.w,y.q)
i=q
h=i
g=s.aYp(b3,n,b4,h)
f=A.h6(j,a5)
q=g.a
J.yu(f,new A.bO(q,A.u(q).i("bO<1>")))
e=f
f=J.z(o,"records")
f.toString
d=s.aYq(b3,f,e,b8,n,h)
f=J.z(o,"salary_paid")
f.toString
a0=s.aYr(b3,f,e,b8,h)
a1=A.cj()
x=15
return A.c(a4.a.Al(new B.aL8(b1,s,r,n,g,h,d,b4,b5,a0,a1,b3),y.P),$async$xq)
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
if(q instanceof B.hf){a2=q
v=new B.vv(!1,b3.a,b4,0,0,0,b1.a,a2.a,a2.b,A.b([new B.eK(a2.a,a2.c,a2.d,a2.e,a2.b,C.fx)],y.F),C.ky)
x=1
break}else{a3=q
q=b1.a
l=A.h(a3)
i=A.b([new B.eK("restore_failed",null,null,null,A.h(a3),C.fx)],y.F)
v=new B.vv(!1,b3.a,b4,0,0,0,q,"restore_failed","\u65e7\u683c\u5f0f\u6062\u590d\u5931\u8d25\uff1a"+l,i,C.ky)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$xq,w)},
a_n(d,e,f){var x,w=null,v="schema_mismatch",u=d.h(0,e)
if(u==null)throw A.e(B.dr(v,"\u76ee\u6807\u5e93\u7f3a\u5c11\u8868 "+e,w,w,e))
x=u.b.length
if(x!==f)throw A.e(B.dr(v,"\u76ee\u6807\u5e93 "+e+" \u5217\u6570\u4e3a "+x+"\uff0c\u671f\u671b "+f,w,w,e))},
Wr(d,e,f){var x,w,v,u=A.az(y.N),t=f==null?D.cm:f
for(x=J.b1(t),w=0;w<x.gp(t);++w){v=this.b_Y(d,e,x.h(t,w))
if(!u.E(0,v))throw A.e(B.dr("target_duplicate_key","\u76ee\u6807\u5e93 "+d+" \u5b58\u5728\u91cd\u590d\u4e1a\u52a1\u4e3b\u952e\uff1a"+v,null,w,d))}},
aSa(d){var x,w,v
for(x=["records","salary_paid","workers","advances"],w=0;w<4;++w){v=d.h(0,x[w])
v=v==null?null:J.fU(v)
if(v===!0)return!0}return!1},
aYp(d,e,f,a0){var x,w,v,u,t,s,r,q,p,o,n="id",m="createdAt",l=y.N,k=y.f,j=A.w(l,k),i=A.w(l,k),h=A.b([],y.F),g=new B.bfI(j,i,h)
if(d.a!==C.jw)return g
k=A.w(l,k)
for(x=J.aF(this.Oj(e.h(0,"ledgers")));x.q();){w=x.gM()
if(typeof w.h(0,n)=="string"){v=w.h(0,n)
v.toString
k.k(0,A.bj(v),w)}}for(x=d.e,w=y.X,v=d.c,u=0;u<x.length;++u){t=x[u]
s=t.h(0,n)
s.toString
A.bj(s)
r=A.bj(t.h(0,"name"))
q=B.bzm(t.h(0,m),m)
p=A.S(["id",s,"name",r,"created_at",q==null?v:q],l,w)
o=k.h(0,s)
if(o!=null)if(this.a_z(p,o))i.k(0,s,p)
else h.push(new B.eK("same_key_different_data","ledgers",n,u,"\u76ee\u6807\u5e93\u5df2\u6709\u540c id \u8d26\u672c\u4f46\u540d\u79f0/\u521b\u5efa\u65f6\u95f4\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.S(["existing",o,"incoming",p],l,w)))
else{j.k(0,s,p)
k.k(0,s,p)}}return g},
aYq(b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2="id",a3="deleted_at",a4="ledger_id",a5="records",a6="worker_id",a7="dangling_relation",a8="scheme_id",a9=y.S,b0=A.w(a9,y.f),b1=y.N,b2=A.az(b1)
for(x=J.aF(a1.Oj(b7.h(0,"workers")));x.q();){w=x.gM()
if(typeof w.h(0,a2)=="string"){v=w.h(0,a2)
v.toString
v=A.bj(v).length!==0}else v=!1
if(v){w=w.h(0,a2)
w.toString
b2.E(0,A.bj(w))}}x=A.az(a9)
for(w=J.aF(a1.Oj(b7.h(0,"schemes")));w.q();){v=w.gM()
if(typeof v.h(0,a2)=="number"){v=v.h(0,a2)
v.toString
x.E(0,D.i.B(A.hH(v)))}}u=A.w(b1,a9)
t=A.w(b1,a9)
for(a9=b3.f,w=y.X,v=b6!=null,s=b4.b,r=b3.c,q=0;q<a9.length;++q){p=a9[q]
o=p.h(0,a2)
o.toString
A.bj(o)
n=A.w(b1,w)
for(m=s.length,l=0;l<s.length;s.length===m||(0,A.x)(s),++l){k=s[l]
j=k.a
if(p.W(j)&&p.h(0,j)!=null)n.k(0,j,a1.X2(p.h(0,j),k))
else{n.k(0,j,a1.X2(a1.ah1(j,r),k))
if(k.c||j==="updated_at"||j==="created_at"){i=u.h(0,j)
u.k(0,j,(i==null?0:i)+1)
t.cU(j,new B.aL4(q))}}}if(typeof n.h(0,a3)=="number"){m=n.h(0,a3)
m.toString
m=D.i.B(A.hH(m))<=0}else m=!1
if(m)n.k(0,a3,null)
if(typeof p.h(0,a4)=="string"){m=p.h(0,a4)
m.toString
A.bj(m)
h=m}else h=""
m=h.length===0
if(!m&&b5.n(0,h))g=h
else if(v&&b6.length!==0&&b5.n(0,b6)){b8.push(new B.eK("ledger_remapped",a5,a4,q,"\u8bb0\u5f55\u539f ledger_id \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u6309\u663e\u5f0f\u76ee\u6807\u8d26\u672c\u6620\u5c04",A.S(["from",h,"to",b6],b1,w)))
g=b6}else if(m&&b5.a===1){f=b5.e
if(f==null)A.X(A.aC("No elements"))
g=f.a
b8.push(new B.eK("ledger_fallback_sole",a5,a4,q,"\u8bb0\u5f55\u7f3a\u5c11 ledger_id\uff0c\u76ee\u6807\u5e93\u4ec5\u6709\u4e00\u4e2a\u8d26\u672c\uff0c\u6309\u8be5\u8d26\u672c\u6062\u590d",A.S(["to",g],b1,w)))}else throw A.e(B.dr("missing_relation","\u8bb0\u5f55 "+o+" \u7684 ledger_id="+h+" \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u4e14\u672a\u63d0\u4f9b\u6709\u6548 targetLedgerId",a4,q,a5))
n.k(0,a4,g)
e=A.b7(n.h(0,a6))
if(e==null)e=""
if(e.length!==0&&!b2.n(0,e)){b8.push(new B.eK(a7,a5,a6,q,"\u65e7\u683c\u5f0f\u4e0d\u542b workers \u8868\uff0c\u8bb0\u5f55\u7684 worker_id \u5728\u76ee\u6807\u5e93\u65e0\u5bf9\u5e94\u5de5\u4eba\uff1b\u5df2\u6e05\u7a7a\uff0c\u907f\u514d\u4ea7\u751f\u60ac\u7a7a\u5916\u952e",A.S(["worker_id",e,"action","cleared"],b1,w)))
n.k(0,a6,"")}o=A.cx(n.h(0,a8))
d=o==null?null:D.i.B(o)
if(d==null)d=0
if(d!==0&&!x.n(0,d)){b8.push(new B.eK(a7,a5,a8,q,"\u65e7\u683c\u5f0f\u4e0d\u542b schemes \u8868\uff0c\u8bb0\u5f55\u7684 scheme_id \u5728\u76ee\u6807\u5e93\u65e0\u5bf9\u5e94\u65b9\u6848\uff1b\u5df2\u91cd\u7f6e\u4e3a 0\uff0c\u907f\u514d\u4ea7\u751f\u60ac\u7a7a\u5916\u952e",A.S(["scheme_id",d,"action","reset_zero"],b1,w)))
n.k(0,a8,0)}if(n.h(0,a3)!=null)b8.push(new B.eK("soft_deleted_row_preserved",a5,a3,q,"\u6e90\u6587\u4ef6\u5305\u542b\u8f6f\u5220\u9664\u8bb0\u5f55\uff0c\u5df2\u4fdd\u7559 deleted_at \u539f\u503c",A.S(["deleted_at",n.h(0,a3)],b1,w)))
b0.k(0,q,n)}for(a9=new A.dz(u,u.$ti.i("dz<1,2>")).ga_(0);a9.q();){a0=a9.d
b2=a0.a
b8.push(new B.eK("legacy_default_applied",a5,b2,t.h(0,b2),"records \u7f3a\u5c11 "+b2+"\uff0c\u6309\u65e7\u7248 WorkRecord.fromMap \u517c\u5bb9\u89c4\u5219\u4f7f\u7528\u9ed8\u8ba4\u503c",A.S(["affectedRows",a0.b,"default",a1.ah1(b2,r)],b1,w)))}return new B.bnk(b0)},
ah1(d,e){if(C.Wl.W(d))return C.Wl.h(0,d)
if(C.Wj.W(d))return C.Wj.h(0,d)
if(C.Wz.W(d))return C.Wz.h(0,d)
switch(d){case"updated_at":case"created_at":return e
default:return null}},
aYr(a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="ledger_id",a0="salary_paid",a1="period_label",a2="paid_date",a3="created_at",a4="updated_at",a5=y.S,a6=A.w(a5,y.f),a7=y.N,a8=A.w(a7,a5)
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
else if(v&&b2.length!==0&&b1.n(0,b2)){b3.push(new B.eK("ledger_remapped",a0,d,t,"\u5de5\u8d44\u5df2\u9886\u8bb0\u5f55\u7684 ledger_id \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728\uff0c\u6309\u663e\u5f0f\u76ee\u6807\u8d26\u672c\u6620\u5c04",A.S(["from",p,"to",b2],a7,w)))
o=b2}else if(q&&b1.a===1){n=b1.e
if(n==null)A.X(A.aC("No elements"))
o=n.a
b3.push(new B.eK("ledger_fallback_sole",a0,d,t,"\u5de5\u8d44\u5df2\u9886\u8bb0\u5f55\u7f3a\u5c11 ledger_id\uff0c\u76ee\u6807\u5e93\u4ec5\u6709\u4e00\u4e2a\u8d26\u672c\uff0c\u6309\u8be5\u8d26\u672c\u6062\u590d",A.S(["to",o],a7,w)))}else throw A.e(B.dr("missing_relation","salaryPaid \u7684 ledger_id="+p+" \u5728\u76ee\u6807\u5e93\u4e0d\u5b58\u5728",d,t,a0))
if(typeof s.h(0,a1)=="string"){q=s.h(0,a1)
q.toString
A.bj(q)}else q=""
m=B.cdk(s.h(0,"amount_snapshot"))
if(m==null)m=0
if(typeof s.h(0,a2)=="string"){l=s.h(0,a2)
l.toString
A.bj(l)}else l=""
k=B.bzm(s.h(0,a3),a3)
if(k==null)k=u
j=B.bzm(s.h(0,a4),a4)
i=A.S(["ledger_id",o,"period_key",r,"period_label",q,"amount_snapshot",m,"paid_date",l,"created_at",k,"updated_at",j==null?u:j],a7,w)
for(r=["period_label","amount_snapshot","paid_date","created_at","updated_at"],h=0;h<5;++h){g=r[h]
if(!s.W(g)||s.h(0,g)==null){q=a8.h(0,g)
a8.k(0,g,(q==null?0:q)+1)}}r=A.w(a7,w)
for(q=x.length,h=0;h<x.length;x.length===q||(0,A.x)(x),++h){f=x[h]
m=f.a
r.k(0,m,this.X2(i.h(0,m),f))}a6.k(0,t,r)}for(a5=new A.dz(a8,a8.$ti.i("dz<1,2>")).ga_(0);a5.q();){e=a5.d
x=e.a
b3.push(new B.eK("legacy_default_applied",a0,x,null,"salaryPaid \u7f3a\u5c11 "+x+"\uff0c\u6309\u65e7\u7248\u5bfc\u5165\u89c4\u5219\u4f7f\u7528\u9ed8\u8ba4\u503c",A.S(["affectedRows",e.b],a7,w)))}return new B.boS(a6)},
X2(d,e){var x,w=null,v="invalid_type"
if(d==null){if(e.c){x=e.a
throw A.e(B.dr("missing_field","\u5b57\u6bb5 "+x+" \u4e0d\u5141\u8bb8\u4e3a\u7a7a",x,w,w))}return w}switch(e.b){case"INTEGER":if(A.hI(d))return d?1:0
if(typeof d=="number"){x=D.i.B(d)
if(d!==x){x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6574\u6570",x,w,w))}return x}x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6574\u6570",x,w,w))
case"REAL":if(typeof d=="number")return d
x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6570\u5b57",x,w,w))
case"TEXT":if(typeof d=="string")return d
if(typeof d=="number"||A.hI(d))return J.bz(d)
x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u6587\u672c",x,w,w))
case"BLOB":if(y.L.b(d))return d
x=e.a
throw A.e(B.dr(v,"\u5b57\u6bb5 "+x+" \u9700\u8981\u4e8c\u8fdb\u5236",x,w,w))
default:return d}},
aE7(d,e,f,g){var x,w,v,u=d.h(0,"ledgers")
u.toString
for(x=e.a,x=new A.dK(x,x.r,x.e);x.q();){u.push(x.d);++f.b}for(u=e.b,u=new A.dK(u,u.r,u.e);u.q();)++f.c
for(u=e.c,x=u.length,w=0;w<u.length;u.length===x||(0,A.x)(u),++w){v=u[w];++f.d
g.push(v)}},
aEa(d,e,f,g,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="records",j="ledger_id",i="id",h=d.h(0,k)
h.toString
x=g===C.lp
if(x&&e.a.a!==0){w=A.az(y.N)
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
v.k(0,A.bj(r),s)}}for(u=e.a,u=new A.dz(u,A.u(u).i("dz<1,2>")).ga_(0),r=g===C.jx,q=y.X,p=h.$flags|0;u.q();){o=u.d
n=o.a
s=o.b
m=s.h(0,i)
m.toString
A.bj(m)
l=v.h(0,m)
if(l!=null){if(r){if(this.a_z(s,l))++f.c
else if(a1){p&1&&A.d(h,16)
D.m.P5(h,new B.aL2(m),!0)
h.push(s)
v.k(0,m,s);++f.b
a0.push(new B.eK("conflict_taken_from_cloud",k,i,n,"\u540c id \u51b2\u7a81\u6309\u7528\u6237\u9009\u62e9\u91c7\u7528\u4e91\u7aef\u8bb0\u5f55\uff0c\u672c\u5730\u539f\u884c\u5df2\u66ff\u6362",A.S(["existing",l,"incoming",s],w,q)))}else{++f.d
a0.push(new B.eK("same_key_different_data",k,i,n,"\u76ee\u6807\u5e93\u5df2\u6709\u540c id \u8bb0\u5f55\u4f46\u5b57\u6bb5\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.S(["existing",l,"incoming",s],w,q)))}continue}if(x)throw A.e(B.dr("duplicate_primary_key","\u8986\u76d6\u6062\u590d\u65f6\u8bb0\u5f55 "+m+" \u4ecd\u5b58\u5728\u4e8e\u672a\u88ab\u6e05\u7406\u7684\u8d26\u672c\uff0c\u62d2\u7edd\u91cd\u590d\u4e3b\u952e",i,n,k))}h.push(s)
v.k(0,m,s);++f.b}},
aEb(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k="salary_paid",j="ledger_id",i="period_key",h=d.h(0,k),g=y.N,f=A.w(g,y.f)
for(x=h.length,w=y.X,v=0;v<h.length;h.length===x||(0,A.x)(h),++v){u=h[v]
t=B.h1(A.S(["ledger_id",u.h(0,j),"period_key",u.h(0,i)],g,w))
s=new A.cc("")
r=new A.jq(s,[],A.ka())
r.jf(t)
t=s.a
f.k(0,t.charCodeAt(0)==0?t:t,u)}for(x=e.a,x=new A.dz(x,A.u(x).i("dz<1,2>")).ga_(0),q=h.$flags|0,t=a1===C.jx;x.q();){p=x.d
o=p.a
u=p.b
n=B.h1(A.S(["ledger_id",u.h(0,j),"period_key",u.h(0,i)],g,w))
s=new A.cc("")
r=new A.jq(s,[],A.ka())
r.jf(n)
n=s.a
m=n.charCodeAt(0)==0?n:n
l=f.h(0,m)
if(l!=null){if(this.a_z(u,l)){++a0.c
continue}if(t){++a0.d
a2.push(new B.eK("same_key_different_data",k,null,o,"\u76ee\u6807\u5e93\u5df2\u6709\u540c\u8d26\u672c\u540c\u6708\u4efd\u5de5\u8d44\u5df2\u9886\u6807\u8bb0\u4f46\u5185\u5bb9\u4e0d\u540c\uff0c\u5408\u5e76\u6a21\u5f0f\u4e0d\u8986\u76d6",A.S(["key",m,"existing",l,"incoming",u],g,w)))
continue}q&1&&A.d(h,16)
D.m.P5(h,new B.aL3(this,m),!0)}h.push(u)
f.k(0,m,u);++a0.b}},
aH_(d,e,f,g){var x,w
if(g.h(0,d).b>0)return!0
x=e.h(0,d)
w=this.Bh(x==null?D.cm:x)
x=f.h(0,d)
return!this.a_C(w,this.Bh(x==null?D.cm:x))},
Hg(d,e){return this.aZO(d,e)},
aZO(d,e){var x=0,w=A.p(y.H),v=this,u,t,s
var $async$Hg=A.q(function(f,g){if(f===1)return A.m(g,w)
for(;;)switch(x){case 0:s=v.a
x=2
return A.c(s.IO(d),$async$Hg)
case 2:u=e.length,t=0
case 3:if(!(t<e.length)){x=5
break}x=6
return A.c(s.Dz(d,e[t]),$async$Hg)
case 6:case 4:e.length===u||(0,A.x)(e),++t
x=3
break
case 5:return A.n(null,w)}})
return A.o($async$Hg,w)},
b_Y(d,e,f){var x,w,v,u,t
if(d==="salary_paid")return this.ahM(f)
if(d==="records")return"id:"+A.h(f.h(0,"id"))
if(d==="ledgers")return"id:"+A.h(f.h(0,"id"))
x=e.gA_()
w=A.w(y.N,y.X)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.x)(x),++u){t=x[u].a
w.k(0,t,f.h(0,t))}return A.pp(B.h1(w),null,null)},
ahM(d){return A.pp(B.h1(A.S(["ledger_id",d.h(0,"ledger_id"),"period_key",d.h(0,"period_key")],y.N,y.X)),null,null)},
a_z(d,e){var x,w,v,u,t,s,r,q=A.h6(d.gdj(),y.N)
q.N(0,e.gdj())
for(q=A.d2(q,q.r,A.u(q).c),x=y.L,w=q.$ti.c;q.q();){v=q.d
if(v==null)v=w.a(v)
u=d.h(0,v)
t=e.h(0,v)
if(typeof u=="number"&&typeof t=="number"){if(u!==t)return!1}else if(x.b(u)&&x.b(t)){v=J.b1(u)
s=J.b1(t)
if(v.gp(u)!==s.gp(t))return!1
for(r=0;r<v.gp(u);++r)if(v.h(u,r)!==s.h(t,r))return!1}else if(!J.i(u,t))return!1}return!0},
Bh(d){var x,w,v,u,t=A.b([],y.s)
for(x=J.aF(d);x.q();){w=B.h1(x.gM())
v=new A.cc("")
u=new A.jq(v,[],A.ka())
u.jf(w)
w=v.a
t.push(w.charCodeAt(0)==0?w:w)}return t},
a_C(d,e){var x,w,v,u,t,s,r,q=d.length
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
for(q=new A.dz(v,v.$ti.i("dz<1,2>")).ga_(0);q.q();){r=q.d
if(u.h(0,r.a)!==r.b)return!1}return!0},
Oj(d){return d==null?D.cm:d}}
B.bfI.prototype={}
B.bnk.prototype={}
B.boS.prototype={}
B.LZ.prototype={
H(){return"BackupV2RestoreMode."+this.b}}
B.dX.prototype={
j(d){var x,w=this,v=w.c
v=v==null?"":", table="+v
x=w.d
x=x==null?"":", row="+A.h(x)
return"BackupV2Exception("+w.a+v+x+"): "+w.b},
$ibo:1}
B.kG.prototype={
fU(){var x=this
return A.S(["name",x.a,"affinity",x.b,"notNull",x.c,"defaultValue",x.d,"primaryKeyOrder",x.e],y.N,y.X)}}
B.of.prototype={
gQZ(){var x,w,v,u=A.b([],y.s)
for(x=this.b,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)u.push(x[v].a)
return u},
gA_(){var x,w,v,u,t=this,s=t.b,r=A.a2(s).i("b_<1>"),q=A.L(new A.b_(s,new B.ayo(),r),r.i("y.E"))
D.m.fw(q,new B.ayp())
if(q.length!==0)return q
x=C.Wg.h(0,t.a)
if(x==null||x.length===0)return q
s=A.b([],y.T)
for(r=x.length,w=0;w<r;++w){v=x[w]
if(t.a1I(v)!=null){u=t.a1I(v)
u.toString
s.push(u)}}return s},
a1I(d){var x,w,v,u
for(x=this.b,w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
fU(){var x,w,v,u,t,s,r=[]
for(x=this.b,w=x.length,v=y.N,u=y.X,t=0;t<x.length;x.length===w||(0,A.x)(x),++t){s=x[t]
r.push(A.S(["name",s.a,"affinity",s.b,"notNull",s.c,"defaultValue",s.d,"primaryKeyOrder",s.e],v,u))}return A.S(["table",this.a,"columns",r],v,u)}}
B.vy.prototype={
fU(){var x,w,v,u=this.a,t=this.b,s=B.bJA(u,t),r=[]
for(x=B.bJz(u,t),w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v)r.push(B.bJy(u,x[v]))
return A.S(["table",u.a,"rowCount",t.length,"checksum",s,"rows",r],y.N,y.X)}}
B.LX.prototype={
nq(d){var x,w,v,u
for(x=this.f,w=x.length,v=0;v<w;++v){u=x[v]
if(u.a.a===d)return u}return null},
gat3(){return D.m.h7(this.f,0,new B.ay7(),y.S)},
bkp(){var x,w,v,u,t,s,r,q,p,o=this,n=B.bCi(o.f),m=[]
for(x=n.length,w=0;w<n.length;n.length===x||(0,A.x)(n),++w)m.push(n[w].a.fU())
x=o.b.v0().lZ()
v=n.length
u=o.gat3()
t=[]
for(s=n.length,r=y.N,q=y.X,w=0;w<n.length;n.length===s||(0,A.x)(n),++w){p=n[w]
t.push(A.S(["table",p.a.a,"rowCount",p.b.length],r,q))}v=A.S(["tableCount",v,"totalRows",u,"tables",t],r,q)
u=[]
for(t=n.length,w=0;w<n.length;n.length===t||(0,A.x)(n),++w)u.push(n[w].fU())
return A.S(["format","backup-2","formatVersion",2,"backupId",o.a,"createdAt",x,"appVersion",o.c,"schemaVersion",o.d,"schemaFingerprint",o.e,"inventory",v,"schema",m,"tables",u],r,q)},
bbc(){var x,w,v,u,t,s
B.bCk(this)
x=this.bkp()
w=A.pp(B.h1(x),null,null)
v=D.bh.cs(w)
u=y.N
t=y.X
s=A.S(["algorithm","sha256","payloadSha256",A.ye(D.fP.cs(D.bh.cs(w)).a),"payloadBytes",v.length],u,t)
t=A.qo(x,u,t)
t.k(0,"integrity",s)
return A.pp(t,null,"  ")}}
B.Ff.prototype={
xk(){var x=0,w=A.p(y.A),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$xk=A.q(function(d,a0){if(d===1)return A.m(a0,w)
for(;;)switch(x){case 0:g=u.a
x=3
return A.c(g.j5("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name").fD(),$async$xk)
case 3:f=a0
e=A.b([],y.k)
t=J.aF(f),s=y.E,r=y.T
case 4:if(!t.q()){x=5
break}q=t.gM().a.h(0,"name")
if(typeof q!="string"||q.length===0){x=4
break}p=new A.zm("PRAGMA table_info("+("'"+A.cY(q,"'","''")+"'")+")",D.mv,g)
x=6
return A.c(p.Y3(p.Zl()).bA(p.gZm(),s),$async$xk)
case 6:o=a0
n=A.b([],r)
for(p=J.aF(o);p.q();){m=p.gM().a
l=m.h(0,"name")
if(typeof l!="string")continue
k=u.aDS(m.h(0,"type"))
j=A.dV(m.h(0,"notnull"))
if(j==null)j=0
i=m.h(0,"dflt_value")
h=A.dV(m.h(0,"pk"))
if(h==null)h=0
n.push(new B.kG(l,k,j!==0,i,h))}if(n.length===0){x=4
break}e.push(new B.of(q,n))
x=4
break
case 5:v=e
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$xk,w)},
pr(d){return this.biC(d)},
biC(d){var x=0,w=A.p(y.r),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$pr=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:i=y.N
h=A.w(i,y.J)
t=J.aF(d),s=y.X,r=y.E,q=y.d,p=u.a
case 3:if(!t.q()){x=4
break}o=t.gM()
n=o.gA_()
m=n.length===0?"":" ORDER BY "+new A.a1(n,new B.aE5(),A.a2(n).i("a1<1,r>")).cc(0,",")
o=o.a
l=new A.zm("SELECT * FROM "+('"'+A.cY(o,'"','""')+'"')+m,D.mv,p)
x=5
return A.c(l.Y3(l.Zl()).bA(l.gZm(),r),$async$pr)
case 5:k=f
l=A.b([],q)
for(j=J.aF(k);j.q();)l.push(A.eG(j.gM().a,i,s))
h.k(0,o,l)
x=3
break
case 4:v=h
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$pr,w)},
IO(d){return this.b9Y(d)},
b9Y(d){var x=0,w=A.p(y.H),v=this
var $async$IO=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:x=2
return A.c(v.a.ky("DELETE FROM "+('"'+A.cY(d,'"','""')+'"')),$async$IO)
case 2:return A.n(null,w)}})
return A.o($async$IO,w)},
Dz(d,e){return this.bel(d,e)},
bel(d,e){var x=0,w=A.p(y.H),v=this,u,t,s,r,q,p,o,n
var $async$Dz=A.q(function(f,g){if(f===1)return A.m(g,w)
for(;;)switch(x){case 0:q=J.rD(e.gdj())
p=A.cY(d,'"','""')
o=A.a2(q).i("a1<1,r>")
n=new A.a1(q,B.ceL(),o).cc(0,",")
o=new A.a1(q,new B.aE4(),o).cc(0,",")
u=A.b([],y.h)
for(t=q.length,s=y._,r=0;r<q.length;q.length===t||(0,A.x)(q),++r)u.push(new A.ar(e.h(0,q[r]),null,s))
x=2
return A.c(v.a.CX("INSERT INTO "+('"'+p+'"')+" ("+n+") VALUES ("+o+")",u),$async$Dz)
case 2:return A.n(null,w)}})
return A.o($async$Dz,w)},
aDS(d){var x=typeof d=="string"?d:"",w=x.toUpperCase()
if(D.o.n(w,"INT"))return"INTEGER"
if(D.o.n(w,"CHAR")||D.o.n(w,"CLOB")||D.o.n(w,"TEXT"))return"TEXT"
if(D.o.n(w,"BLOB")||w.length===0)return"BLOB"
if(D.o.n(w,"REAL")||D.o.n(w,"FLOA")||D.o.n(w,"DOUB"))return"REAL"
return"NUMERIC"}}
B.ayd.prototype={}
B.rI.prototype={}
B.LY.prototype={}
B.vx.prototype={}
B.M_.prototype={
IB(d,e){return this.b9n(d,e)},
b9n(d,e){var x=0,w=A.p(y.g),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$IB=A.q(function(a0,a1){if(a0===1)return A.m(a1,w)
for(;;)switch(x){case 0:g=u.a
x=3
return A.c(g.xk(),$async$IB)
case 3:f=a1
if(J.e3(f))throw A.e(C.a4Y)
x=4
return A.c(g.pr(f),$async$IB)
case 4:t=a1
g=A.L(f,y.O)
D.m.fw(g,new B.ayk())
s=D.ds.kQ()
r=u.b.$0()
q=B.bCj(g)
p=A.b([],y.x)
for(o=g.length,n=y.f,m=y.d,l=0;l<g.length;g.length===o||(0,A.x)(g),++l){k=g[l]
j=t.h(0,k.a)
i=A.fy(j==null?A.b([],m):j,!1,n)
i.$flags=3
p.push(new B.vy(k,i))}h=new B.LX(s,r,d,e,q,A.el(p,y.e))
B.bCk(h)
v=h
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$IB,w)},
KD(d,e,f,g){return this.bjH(d,e,f,g)},
bjH(d,e,f,g){var x=0,w=A.p(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$KD=A.q(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:m={}
m.a=null
u=4
x=7
return A.c(s.Hd(e),$async$KD)
case 7:r=i
x=8
return A.c(s.yq(r,d,f,g,new B.aym(m)),$async$KD)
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
if(o instanceof B.dX){q=o
v=s.a9H(q,f,m.a)
x=1
break}else{p=o
m=m.a
o=A.h(p)
v=new B.vx(!1,f,0,0,0,m,"restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+o,C.re,C.ky)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$KD,w)},
Ub(d,e,f){return this.bjD(d,e,f)},
bjD(d,e,f){var x=0,w=A.p(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Ub=A.q(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m={}
m.a=null
u=4
r=B.bJx(d)
x=7
return A.c(s.yq(r,e,f,null,new B.ayl(m)),$async$Ub)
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
if(o instanceof B.dX){q=o
v=s.a9H(q,f,m.a)
x=1
break}else{p=o
m=m.a
o=A.h(p)
v=new B.vx(!1,f,0,0,0,m,"restore_failed","\u6062\u590d\u5931\u8d25\uff1a"+o,C.re,C.ky)
x=1
break}x=6
break
case 3:x=2
break
case 6:case 1:return A.n(v,w)
case 2:return A.m(t.at(-1),w)}})
return A.o($async$Ub,w)},
a9H(d,e,f){return new B.vx(!1,e,0,0,0,f,d.a,d.b,C.re,C.ky)},
yq(d,e,f,g,h){return this.b_C(d,e,f,g,h)},
b_C(d,e,f,g,h){var x=0,w=A.p(y.y),v,u=this,t,s,r,q,p,o,n,m
var $async$yq=A.q(function(i,j){if(i===1)return A.m(j,w)
for(;;)switch(x){case 0:if(e!=null&&d.d>e)throw A.e(B.d3("unsupported_schema_version","\u5907\u4efd schemaVersion="+d.d+"\uff0c\u5f53\u524d\u4ec5\u652f\u6301\u5230 "+A.h(e),null,null))
t=u.a
x=3
return A.c(t.xk(),$async$yq)
case 3:s=j
if(B.bCj(s)!==d.e)throw A.e(C.a51)
r=A.w(y.N,y.O)
for(q=J.aF(s);q.q();){p=q.gM()
r.k(0,p.a,p)}for(q=d.f,p=q.length,o=0;o<p;++o){n=q[o].a.a
if(!r.W(n))throw A.e(B.d3("schema_mismatch","\u5f53\u524d\u6570\u636e\u5e93\u7f3a\u5c11\u8868\uff1a"+n,null,n))}if(r.a!==p)throw A.e(C.a4R)
x=4
return A.c(t.pr(s),$async$yq)
case 4:m=j
if(f===C.nP&&u.a9I(m))throw A.e(C.Bp)
x=f===C.lp?5:6
break
case 5:if(g==null)throw A.e(C.a50)
x=7
return A.c(g.nS(!0),$async$yq)
case 7:case 6:if(f===C.jx){v=u.Mq(d,s,null)
x=1
break}v=u.P7(d,s,f,null)
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$yq,w)},
P7(d,e,f,g){return this.b_b(d,e,f,g)},
b_b(d,e,f,g){var x=0,w=A.p(y.y),v,u=this,t
var $async$P7=A.q(function(h,i){if(h===1)return A.m(i,w)
for(;;)switch(x){case 0:t=A.cj()
x=3
return A.c(u.a.a.Al(new B.ayj(u,f,e,d,t,g),y.P),$async$P7)
case 3:v=t.bv()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$P7,w)},
Mq(d,e,f){return this.aUp(d,e,f)},
aUp(d,e,f){var x=0,w=A.p(y.y),v,u=this,t
var $async$Mq=A.q(function(g,h){if(g===1)return A.m(h,w)
for(;;)switch(x){case 0:t=A.cj()
x=3
return A.c(u.a.a.Al(new B.ayi(u,e,d,t,f),y.P),$async$Mq)
case 3:v=t.bv()
x=1
break
case 1:return A.n(v,w)}})
return A.o($async$Mq,w)},
Hd(d){return this.aZi(d)},
aZi(d){var x=0,w=A.p(y.g),v
var $async$Hd=A.q(function(e,f){if(e===1)return A.m(f,w)
for(;;)switch(x){case 0:v=A.hR(d)
x=2
return A.c(v.j6(),$async$Hd)
case 2:if(!f)throw A.e(C.a56)
x=3
return A.c(v.mv(0),$async$Hd)
case 3:return A.n(null,w)}})
return A.o($async$Hd,w)},
a9I(d){var x,w
for(x=0;x<4;++x){w=d.h(0,D.yo[x])
w=w==null?null:J.fU(w)
if(w===!0)return!0}for(x=0;x<3;++x){w=d.h(0,C.PX[x])
w=w==null?null:J.a0(w)
if((w==null?0:w)>1)return!0}return!1},
aJR(d){var x,w,v,u,t,s,r,q=y.N,p=A.az(q)
for(x=d.f,w=x.length,v=0;v<w;++v)p.E(0,x[v].a.a)
u=A.b([],y.s)
x=y.o
t=A.L(new A.d1(C.yt,x),x.i("ao.E"))
for(x=t.length,v=0;v<t.length;t.length===x||(0,A.x)(t),++v){s=t[v]
if(p.n(0,s))u.push(s)}q=p.hy(A.jL(C.yt,q))
r=A.L(q,A.u(q).c)
D.m.fw(r,new B.ayf())
D.m.x0(u,0,r)
return u},
aEC(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=A.b([],y.K),m=new B.aye(n)
if(d==="workers"||d==="records"||d==="advances"||d==="salary_paid")m.$2("ledgers",e.h(0,"ledger_id"))
x=d==="records"
if(x||d==="advances"){w=e.h(0,"worker_id")
if(typeof w=="string"&&w.length!==0)m.$2("workers",w)}if(x){v=e.h(0,"scheme_id")
if(A.dW(v)&&v!==0)m.$2("schemes",v)}if(d==="settings"&&J.i(e.h(0,"key"),"currentLedgerId")&&typeof e.h(0,"value")=="string")m.$2("ledgers",e.h(0,"value"))
for(x=n.length,u=0;u<n.length;n.length===x||(0,A.x)(n),++u){t=n[u]
s=t.a
r=t.b+":"
q=B.h1(s)
p=new A.cc("")
o=new A.jq(p,[],A.ka())
o.jf(q)
q=p.a
if(f.n(0,r+(q.charCodeAt(0)==0?q:q))){x=B.h1(s)
p=new A.cc("")
o=new A.jq(p,[],A.ka())
o.jf(x)
x=p.a
return r+(x.charCodeAt(0)==0?x:x)}}return null},
aEg(d,e){var x,w,v,u,t=A.az(y.N)
for(x=0;x<e.length;++x){w=B.h1(this.w_(d,e[x]))
v=new A.cc("")
u=new A.jq(v,[],A.ka())
u.jf(w)
w=v.a
if(!t.E(0,w.charCodeAt(0)==0?w:w)){w=d.a
throw A.e(B.d3("target_duplicate_key","\u5f53\u524d\u5e93\u8868 "+w+" \u5b58\u5728\u91cd\u590d\u4e1a\u52a1\u4e3b\u952e\uff0c\u65e0\u6cd5\u5b89\u5168\u5408\u5e76",x,w))}}},
w_(d,e){var x,w,v,u,t
if(d.gA_().length===0){x=A.w(y.N,y.X)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].a
x.k(0,t,e.h(0,t))}return x}x=A.w(y.N,y.X)
for(w=d.gA_(),v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].a
x.k(0,t,e.h(0,t))}return x},
a9J(d,e,f){var x,w,v,u,t,s,r,q,p,o
for(x=d.b,w=x.length,v=y.p,u=y.L,t=0;t<x.length;x.length===w||(0,A.x)(x),++t){s=x[t].a
r=e.h(0,s)
q=f.h(0,s)
if(typeof r=="number"&&typeof q=="number"){if(r!==q)return!1}else if(v.b(r)&&u.b(q)){s=r.length
p=J.b1(q)
if(s!==p.gp(q))return!1
for(o=0;o<s;++o)if(r[o]!==p.h(q,o))return!1}else if(!J.i(r,q))return!1}return!0},
aEe(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2="verification_failed"
for(x=a3.f,w=x.length,v=y.N,u=y.f,t=0;t<w;++t){s=x[t]
r=s.a
q=s.b
p=r.a
o=a4.h(0,p)
if(o==null)o=D.cm
n=J.b1(o)
m=q.length
if(n.gp(o)!==m)throw A.e(B.d3(a2,"\u6062\u590d\u540e "+p+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u671f\u671b "+m+"\uff0c\u5b9e\u9645 "+n.gp(o),null,p))
l=A.w(v,u)
for(k=0;k<m;++k){j=q[k]
i=B.h1(this.w_(r,j))
h=new A.cc("")
g=new A.jq(h,[],A.ka())
g.jf(i)
i=h.a
l.k(0,i.charCodeAt(0)==0?i:i,j)}i=A.w(v,u)
for(f=n.ga_(o);f.q();){e=f.gM()
d=B.h1(this.w_(r,e))
h=new A.cc("")
g=new A.jq(h,[],A.ka())
g.jf(d)
d=h.a
i.k(0,d.charCodeAt(0)==0?d:d,e)}if(l.a!==m||i.a!==n.gp(o))throw A.e(B.d3(a2,"\u6062\u590d\u540e "+p+" \u4e3b\u952e\u6570\u91cf\u4e0d\u4e00\u81f4",null,p))
for(n=new A.Gh(l,l.r,l.e,l.$ti.i("Gh<1,2>"));n.q();){a0=n.d
m=a0.a
a1=i.h(0,m)
if(a1==null||!this.a9J(r,a0.b,a1))throw A.e(B.d3(a2,"\u6062\u590d\u540e "+p+" \u5b57\u6bb5\u4e0d\u4e00\u81f4\uff1a"+m,null,p))}}},
aEf(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l="verification_failed"
for(x=new A.e_(d,d.r,d.e),w=y.N;x.q();){v=x.d
u=e.h(0,v)
if(u==null)u=D.cm
t=d.h(0,v)
if(t==null)t=D.cm
s=J.b1(u)
r=s.gp(u)
q=t.length
if(r!==q)throw A.e(B.d3(l,"\u5408\u5e76\u540e "+v+" \u884c\u6570\u4e0d\u4e00\u81f4\uff1a\u671f\u671b "+q+"\uff0c\u5b9e\u9645 "+s.gp(u),null,v))
r=A.az(w)
for(s=s.ga_(u);s.q();){q=B.h1(s.gM())
p=new A.cc("")
o=new A.jq(p,[],A.ka())
o.jf(q)
q=p.a
r.E(0,q.charCodeAt(0)==0?q:q)}s=A.az(w)
for(q=t.length,n=0;n<t.length;t.length===q||(0,A.x)(t),++n){m=B.h1(t[n])
p=new A.cc("")
o=new A.jq(p,[],A.ka())
o.jf(m)
m=p.a
s.E(0,m.charCodeAt(0)==0?m:m)}if(r.a!==s.a||!r.a1Q(s))throw A.e(B.d3(l,"\u5408\u5e76\u540e "+v+" \u5185\u5bb9\u4e0d\u4e00\u81f4",null,v))}}}
var z=a.updateTypes(["k(k,rI)","~()","G(kG)","k(kG,kG)","k(k,vy)","k(of,of)","r(kG)","~(Ce)","~(k0,lH?)","f(C,oo)","r(r)","aH()"])
B.bp2.prototype={
$0(){this.a.f=this.b},
$S:0}
B.bp1.prototype={
$0(){this.a.f=this.b},
$S:0}
B.bp3.prototype={
$0(){this.a.gyt().jQ()},
$S:0}
B.aL1.prototype={
$0(){var x,w,v,u,t,s="ledger_id",r=A.az(y.N)
for(x=this.a,w=x.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].h(0,"id")
if(typeof t=="string"&&D.o.bY(t).length!==0)r.E(0,t)}for(w=x.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.x)(w),++u){t=w[u].h(0,s)
if(typeof t=="string"&&D.o.bY(t).length!==0)r.E(0,t)}for(x=x.r,w=x.length,u=0;u<x.length;x.length===w||(0,A.x)(x),++u){t=x[u].h(0,s)
if(typeof t=="string"&&D.o.bY(t).length!==0)r.E(0,t)}x=A.L(r,r.$ti.c)
D.m.kW(x)
return x},
$S:356}
B.aL0.prototype={
$1(d){return d.h(0,"deleted_at")==null},
$S:154}
B.aL8.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$$0=A.q(function(a7,a8){if(a7===1)return A.m(a8,w)
for(;;)switch(x){case 0:a5=y.N
a6=A.w(a5,y.l)
for(f=v.c,e=J.cV(f),d=e.ga_(f);d.q();){u=d.gM()
a0=u.a
u.toString
J.aV(a6,a0,new B.rI())}t=a6
s=A.w(a5,y.J)
for(a6=e.ga_(f),d=y.X,a0=v.d,a1=y.d;a6.q();){r=a6.gM()
a2=r.a
q=A.b([],a1)
a3=a0.h(0,r.a)
a3=J.aF(a3==null?D.cm:a3)
while(a3.q()){p=a3.gM()
J.ca(q,A.eG(p,a5,d))}J.aV(s,a2,q)}o=s
a6=v.b
s=J.z(t,"ledgers")
s.toString
q=v.f
a6.aE7(o,v.e,s,q)
s=J.z(t,"records")
s.toString
a5=v.w
a6.aEa(o,v.r,s,a5,q,v.x)
s=J.z(t,"salary_paid")
s.toString
a6.aEb(o,v.y,s,a5,q)
for(s=["workers","schemes","settings","advances"],a4=0;a4<4;++a4){n=s[a4]
d=J.z(o,n)
m=a6.Bh(d==null?D.cm:d)
d=a0.h(0,n)
l=a6.Bh(d==null?D.cm:d)
if(!a6.a_C(m,l))throw A.e(B.dr("verification_failed",A.h(n)+" \u672a\u88ab\u65e7\u683c\u5f0f\u5199\u5165\u5374\u53d1\u751f\u4e86\u53d8\u5316",null,null,n))}s=["records","salary_paid","ledgers"],a4=0
case 2:if(!(a4<3)){x=4
break}k=s[a4]
x=a6.aH_(k,a0,o,t)?5:6
break
case 5:d=J.z(o,k)
if(d==null)d=D.cm
x=7
return A.c(a6.Hg(k,d),$async$$0)
case 7:case 6:case 3:++a4
x=2
break
case 4:x=8
return A.c(a6.a.pr(f),$async$$0)
case 8:j=a8
for(s=e.ga_(f);s.q();){i=s.gM()
m=J.z(o,i.a)
h=m==null?D.cm:m
l=J.z(j,i.a)
g=l==null?D.cm:l
if(J.a0(h)!==J.a0(g)||!a6.a_C(a6.Bh(h),a6.Bh(g)))throw A.e(B.dr("verification_failed","\u6062\u590d\u540e "+i.a+" \u9010\u8868\u9010\u5b57\u6bb5\u6838\u5bf9\u4e0d\u4e00\u81f4",null,null,i.a))}a6=t
s=y.S
f=t
e=t
v.z.b=new B.vv(!0,v.Q.a,a5,new A.bS(a6,A.u(a6).i("bS<2>")).h7(0,0,new B.aL5(),s),new A.bS(f,A.u(f).i("bS<2>")).h7(0,0,new B.aL6(),s),new A.bS(e,A.u(e).i("bS<2>")).h7(0,0,new B.aL7(),s),v.a.a,null,null,q,t)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:58}
B.aL5.prototype={
$2(d,e){return d+e.b},
$S:z+0}
B.aL6.prototype={
$2(d,e){return d+e.c},
$S:z+0}
B.aL7.prototype={
$2(d,e){return d+e.d},
$S:z+0}
B.aL4.prototype={
$0(){return this.a},
$S:37}
B.aL2.prototype={
$1(d){return J.i(d.h(0,"id"),this.a)},
$S:154}
B.aL3.prototype={
$1(d){return this.a.ahM(d)===this.b},
$S:154}
B.ayo.prototype={
$1(d){return d.e>0},
$S:z+2}
B.ayp.prototype={
$2(d,e){return D.e.bz(d.e,e.e)},
$S:z+3}
B.ayn.prototype={
$1(d){return d.e>0},
$S:z+2}
B.ay7.prototype={
$2(d,e){return d+e.b.length},
$S:z+4}
B.ay9.prototype={
$1(d){return J.bz(d)},
$S:83}
B.ayc.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.length
if(o!==0){x=y.N
w=y.X
v=A.w(x,w)
for(u=0;u<p.length;p.length===o||(0,A.x)(p),++u){t=p[u].a
v.k(0,t,d.h(0,t))}s=A.pp(B.h1(v),q,q)
o=A.w(x,w)
for(x=p.length,u=0;u<p.length;p.length===x||(0,A.x)(p),++u){w=p[u].a
o.k(0,w,e.h(0,w))}r=D.o.bz(s,A.pp(B.h1(o),q,q))
if(r!==0)return r}return D.o.bz(A.pp(B.h1(d),q,q),A.pp(B.h1(e),q,q))},
$S:1003}
B.aya.prototype={
$2(d,e){return D.o.bz(d.a,e.a)},
$S:z+5}
B.ayb.prototype={
$2(d,e){return D.o.bz(d.a,e.a)},
$S:z+3}
B.ay8.prototype={
$2(d,e){return d+e.b.length},
$S:z+4}
B.ayq.prototype={
$1(d){return d.a},
$S:z+6}
B.aE5.prototype={
$1(d){return'"'+A.cY(d.a,'"','""')+'"'},
$S:z+6}
B.aE4.prototype={
$1(d){return"?"},
$S:28}
B.ayk.prototype={
$2(d,e){return D.o.bz(d.a,e.a)},
$S:z+5}
B.aym.prototype={
$1(d){return this.a.a=d},
$S:10}
B.ayl.prototype={
$1(d){return this.a.a=d},
$S:10}
B.ayj.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.q(function(d,e){if(d===1)return A.m(e,w)
for(;;)switch(x){case 0:i=v.b
x=i===C.nP?2:3
break
case 2:u=v.a
h=u
x=4
return A.c(u.a.pr(v.c),$async$$0)
case 4:if(h.a9I(e))throw A.e(C.Bp)
case 3:u=v.a,t=v.d,s=u.aJR(t),r=s.length,q=u.a,p=0
case 5:if(!(p<s.length)){x=7
break}x=8
return A.c(q.IO(s[p]),$async$$0)
case 8:case 6:s.length===r||(0,A.x)(s),++p
x=5
break
case 7:s=t.f,r=B.bCi(s),o=r.length,p=0
case 9:if(!(p<r.length)){x=11
break}n=r[p]
m=n.b,l=m.length,k=n.a.a,j=0
case 12:if(!(j<l)){x=14
break}x=15
return A.c(q.Dz(k,m[j]),$async$$0)
case 15:case 13:++j
x=12
break
case 14:case 10:r.length===o||(0,A.x)(r),++p
x=9
break
case 11:h=u
g=t
x=16
return A.c(q.pr(v.c),$async$$0)
case 16:h.aEe(g,e)
u=t.gat3()
t=A.w(y.N,y.l)
for(r=s.length,p=0;p<r;++p){n=s[p]
q=new B.rI()
q.b=n.b.length
t.k(0,n.a.a,q)}v.e.b=new B.vx(!0,i,u,0,0,v.f,null,null,C.re,t)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:58}
B.ayi.prototype={
$0(){var x=0,w=A.p(y.P),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$$0=A.q(function(b5,b6){if(b5===1)return A.m(b6,w)
for(;;)switch(x){case 0:a8=v.a
a9=a8.a
b0=v.b
b1=y.N
b2=A.w(b1,y.J)
x=2
return A.c(a9.pr(b0),$async$$0)
case 2:u=b6.ghg(),u=u.ga_(u),t=y.X,s=y.d
case 3:if(!u.q()){x=4
break}r=u.gM()
q=r.a
p=A.b([],s)
for(r=J.aF(r.b);r.q();)p.push(A.eG(r.gM(),b1,t))
b2.k(0,q,p)
x=3
break
case 4:o=A.b([],y.Y)
n=A.az(b1)
m=A.w(b1,y.l)
u=B.bCi(v.c.f),s=u.length,r=y.f,l=0
case 5:if(!(l<u.length)){x=7
break}k=u[l]
j=k.a
i=new B.rI()
q=j.a
m.k(0,q,i)
h=b2.h(0,q)
if(h==null)h=D.cm
a8.aEg(j,h)
p=A.w(b1,r)
for(g=h.length,f=0;f<h.length;h.length===g||(0,A.x)(h),++f){e=h[f]
d=B.h1(a8.w_(j,e))
a0=new A.cc("")
a1=new A.jq(a0,[],A.ka())
a1.jf(d)
d=a0.a
p.k(0,d.charCodeAt(0)==0?d:d,e)}g=k.b,d=g.length,a2=q+":",a3=0
case 8:if(!(a3<d)){x=10
break}e=g[a3]
a4=a8.aEC(q,e,n)
if(a4!=null){o.push(new B.LY(q,a3,"parent_conflict",a8.w_(j,e),A.S(["blockedParent",a4],b1,t)));++i.d
x=9
break}a5=B.h1(a8.w_(j,e))
a0=new A.cc("")
a1=new A.jq(a0,[],A.ka())
a1.jf(a5)
a5=a0.a
a6=a5.charCodeAt(0)==0?a5:a5
a7=p.h(0,a6)
if(a7!=null){if(a8.a9J(j,a7,e))++i.c
else{o.push(new B.LY(q,a3,"same_key_different_data",a8.w_(j,e),A.S(["existing",a7,"incoming",e],b1,t)));++i.d
if(C.bGT.n(0,q)){a5=B.h1(a8.w_(j,e))
a0=new A.cc("")
a1=new A.jq(a0,[],A.ka())
a1.jf(a5)
a5=a0.a
n.E(0,a2+(a5.charCodeAt(0)==0?a5:a5))}}x=9
break}x=11
return A.c(a9.Dz(q,e),$async$$0)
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
return A.c(a9.pr(b0),$async$$0)
case 12:b3.aEf(b4,b6)
a8=m.$ti.i("bS<2>")
a9=y.S
v.d.b=new B.vx(!0,C.jx,new A.bS(m,a8).h7(0,0,new B.ayg(),a9),new A.bS(m,a8).h7(0,0,new B.ayh(),a9),o.length,v.e,null,null,o,m)
return A.n(null,w)}})
return A.o($async$$0,w)},
$S:58}
B.ayg.prototype={
$2(d,e){return d+e.b},
$S:z+0}
B.ayh.prototype={
$2(d,e){return d+e.c},
$S:z+0}
B.ayf.prototype={
$2(d,e){return D.o.bz(e,d)},
$S:206}
B.aye.prototype={
$2(d,e){this.a.push(new A.apK(A.S(["id",e],y.N,y.X),d))},
$S:240};(function installTearOffs(){var x=a._static_2,w=a._instance_1u,v=a._instance_0u,u=a._instance_2u,t=a._static_1,s=a._static_0
x(B,"chs","c5P",9)
w(B.ar5.prototype,"garx","Tu",7)
var r
v(r=B.YY.prototype,"gafY","aVf",1)
v(r,"gaie","b0R",1)
u(r,"gb0S","b0T",8)
v(r,"gb0U","b0V",1)
t(B,"ceL","cdq",10)
s(B,"avn","c07",11)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.asA,A.di)
x(B.ar5,A.Ik)
x(B.Sj,A.W)
x(B.YY,A.Z)
w(A.na,[B.bp2,B.bp1,B.bp3,B.aL1,B.aL8,B.aL4,B.ayj,B.ayi])
w(A.nR,[B.vu,B.LZ])
w(A.D,[B.hf,B.eK,B.LW,B.vv,B.a1T,B.aL_,B.a8v,B.bfI,B.bnk,B.boS,B.dX,B.kG,B.of,B.vy,B.LX,B.Ff,B.ayd,B.rI,B.LY,B.vx,B.M_])
w(A.iN,[B.aL0,B.aL2,B.aL3,B.ayo,B.ayn,B.ay9,B.ayq,B.aE5,B.aE4,B.aym,B.ayl])
w(A.nb,[B.aL5,B.aL6,B.aL7,B.ayp,B.ay7,B.ayc,B.aya,B.ayb,B.ay8,B.ayk,B.ayg,B.ayh,B.ayf,B.aye])})()
A.pu(b.typeUniverse,JSON.parse('{"Sj":{"W":[],"f":[]},"asA":{"cu":["cm"],"bE":[],"as":[]},"YY":{"Z":["Sj"]},"hf":{"bo":[]},"dX":{"bo":[]},"vw":{"W":[],"f":[]}}'))
var y=(function rtii(){var x=A.a9
return{q:x("eK"),a:x("vu"),Q:x("LW"),b:x("vv"),g:x("LX"),z:x("kG"),y:x("vx"),e:x("vy"),l:x("rI"),O:x("of"),M:x("f7<r>"),Z:x("t1"),D:x("t2"),F:x("B<eK>"),T:x("B<kG>"),Y:x("B<LY>"),x:x("B<vy>"),k:x("B<of>"),d:x("B<aq<r,D?>>"),K:x("B<+key,table(aq<r,D?>,r)>"),s:x("B<r>"),n:x("B<hn>"),h:x("B<ar<D>>"),U:x("b9<oo>"),A:x("K<of>"),J:x("K<aq<r,D?>>"),E:x("K<je>"),j:x("K<@>"),L:x("K<k>"),G:x("aq<@,@>"),r:x("aq<r,K<aq<r,D?>>>"),f:x("aq<r,D?>"),w:x("kk"),P:x("bK"),o:x("d1<r>"),N:x("r"),p:x("dc"),_:x("ar<D>"),R:x("b_<kG>"),S:x("k"),X:x("D?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.fx=new A.ak(D.d0,[],A.a9("ak<r,D?>"))
C.a4v=new B.eK("empty_records","records","records",null,"backup-1 \u7684 records \u4e3a\u7a7a\uff1b\u65e7\u7248\u5bfc\u51fa\u5bf9\u7a7a\u8d26\u672c\u4f1a\u8fd4\u56de null\uff0c\u4e0d\u751f\u6210\u6587\u4ef6",C.fx)
C.a4w=new B.eK("field_absent","backup","appVersion",null,"upgrade-backup \u7f3a\u5c11 appVersion\uff1b\u8bb0\u5f55\u6570\u636e\u4ecd\u6309\u683c\u5f0f\u89c4\u5219\u6062\u590d",C.fx)
C.a4x=new B.eK("field_absent","salary_paid","salaryPaid",null,"\u65e7\u5907\u4efd\u7f3a\u5c11 salaryPaid\uff08v652 \u524d\u7ed3\u6784\uff09\uff1b\u6309\u7a7a\u5de5\u8d44\u5df2\u9886\u96c6\u5408\u6062\u590d",C.fx)
C.a4y=new B.eK("format_limitation","records","deleted_at",null,"\u65e7\u7248\u5bfc\u51fa\u53ea\u5305\u542b deleted_at IS NULL \u7684\u6d3b\u8dc3\u8bb0\u5f55\uff1b\u56de\u6536\u7ad9\u8f6f\u5220\u9664\u884c\u4e0d\u5728\u6587\u4ef6\u5185",C.fx)
C.hp=new B.vu(0,"backup2")
C.uJ=new B.vu(1,"backup1")
C.jw=new B.vu(2,"autoBackup1")
C.uK=new B.vu(3,"upgradeBackup")
C.a4z=new B.hf("unknown_format","\u68c0\u6d4b\u5230\u66f4\u8001\u7684 backupVersion \u7ed3\u6784\uff0c\u4f46\u4e0d\u5728\u672c\u8f6e\u4e09\u79cd\u65e7\u683c\u5f0f\u8303\u56f4\u5185\uff0c\u62d2\u7edd\u81ea\u52a8\u731c\u6d4b",null,null,null)
C.a4A=new B.hf("invalid_format","\u5907\u4efd\u6839\u8282\u70b9\u4e0d\u662f JSON \u5bf9\u8c61",null,null,null)
C.a4B=new B.hf("unknown_format","\u65e0\u6cd5\u8bc6\u522b\u5907\u4efd\u683c\u5f0f\uff1a\u65e2\u65e0 format \u4e5f\u65e0\u6709\u6548 version \u5b57\u6bb5",null,null,null)
C.a4C=new B.hf("snapshot_unavailable","\u5f53\u524d\u73af\u5883\uff08\u6d4f\u89c8\u5668\uff09\u4e0d\u652f\u6301\u6062\u590d\u524d\u6570\u636e\u5e93\u5feb\u7167\uff0c\u8bf7\u6539\u7528\u5408\u5e76\u6062\u590d\uff0c\u6216\u5148\u5bfc\u51fa\u5907\u4efd",null,null,null)
C.a4D=new B.hf("missing_field","\u65e7\u5907\u4efd\u7f3a\u5c11\u6709\u6548 backupTime",null,"backupTime",null)
C.a4E=new B.hf("schema_mismatch","salary_paid \u8868\u7ed3\u6784\u4e0d\u5339\u914d","salary_paid",null,null)
C.a4F=new B.hf("format_conflict","\u6587\u4ef6\u540c\u65f6\u58f0\u660e\u4e86 backup-2 format \u4e0e\u65e7\u7248 version\uff0c\u62d2\u7edd\u6309\u4efb\u4e00\u683c\u5f0f\u731c\u6d4b\u6062\u590d",null,null,null)
C.a4G=new B.hf("missing_field","\u65e7\u5907\u4efd\u7f3a\u5c11 records","records","records",null)
C.a4H=new B.hf("invalid_format","format \u5b57\u6bb5\u4e0d\u662f\u6709\u6548\u5b57\u7b26\u4e32",null,null,null)
C.a4I=new B.hf("file_not_found","\u5907\u4efd\u6587\u4ef6\u4e0d\u5b58\u5728",null,null,null)
C.a4J=new B.hf("schema_mismatch","ledgers \u8868\u7ed3\u6784\u4e0d\u5339\u914d","ledgers",null,null)
C.a4K=new B.hf("target_not_empty","\u76ee\u6807\u5e93\u5df2\u6709\u4e1a\u52a1\u6570\u636e\uff0c\u4e0d\u80fd\u6309\u7a7a\u5e93\u6062\u590d\uff1b\u8bf7\u6539\u7528\u5408\u5e76\u6216\u8986\u76d6\u6062\u590d",null,null,null)
C.a4L=new B.hf("missing_field","auto-backup-1 \u7f3a\u5c11 ledgers","ledgers","ledgers",null)
C.a4M=new B.dX("checksum_mismatch","\u5907\u4efd\u5b8c\u6574\u6027\u6821\u9a8c\u5931\u8d25\uff1a\u6587\u4ef6\u53ef\u80fd\u635f\u574f\u6216\u88ab\u4fee\u6539",null,null)
C.a4N=new B.dX("schema_mismatch","schemaFingerprint \u4e0e\u8868\u7ed3\u6784\u4e0d\u4e00\u81f4",null,null)
C.a4O=new B.dX("invalid_format","\u7f3a\u5c11 format \u5b57\u6bb5",null,null)
C.a4P=new B.dX("missing_field","\u6570\u636e\u6e05\u5355\u7f3a\u5c11 tables",null,null)
C.a4Q=new B.dX("missing_field","\u8868\u5b9a\u4e49\u4e0d\u662f\u5bf9\u8c61",null,null)
C.a4R=new B.dX("schema_mismatch","\u5f53\u524d\u6570\u636e\u5e93\u8868\u6570\u91cf\u4e0e\u5907\u4efd\u4e0d\u4e00\u81f4",null,null)
C.a4S=new B.dX("missing_field","\u6570\u636e\u6e05\u5355\u7f3a\u5c11\u8868\u540d",null,null)
C.a4T=new B.dX("missing_integrity","\u5b8c\u6574\u6027\u5b57\u6bb5\u4e0d\u5b8c\u6574",null,null)
C.a4U=new B.dX("missing_field","\u8868\u5b57\u6bb5\u540d\u4e3a\u7a7a",null,null)
C.a4V=new B.dX("missing_field","\u7f3a\u5c11 backupId",null,null)
C.a4W=new B.dX("inventory_mismatch","\u6570\u636e\u6e05\u5355\u8868\u9879\u4e0d\u662f\u5bf9\u8c61",null,null)
C.a4X=new B.dX("missing_field","\u7f3a\u5c11 schema \u6216 tables",null,null)
C.a4Y=new B.dX("schema_missing","\u6570\u636e\u5e93\u6ca1\u6709\u4efb\u4f55\u4e1a\u52a1\u8868",null,null)
C.a4Z=new B.dX("missing_field","\u7f3a\u5c11\u6570\u636e\u6e05\u5355 inventory",null,null)
C.a5_=new B.dX("missing_field","\u8868\u5b57\u6bb5\u5b9a\u4e49\u4e0d\u662f\u5bf9\u8c61",null,null)
C.a50=new B.dX("snapshot_unavailable","\u5f53\u524d\u73af\u5883\uff08\u6d4f\u89c8\u5668\uff09\u4e0d\u652f\u6301\u6062\u590d\u524d\u6570\u636e\u5e93\u5feb\u7167\uff0c\u8bf7\u6539\u7528\u5408\u5e76\u6062\u590d\uff0c\u6216\u5148\u5bfc\u51fa\u5907\u4efd",null,null)
C.Bp=new B.dX("target_not_empty","\u5f53\u524d\u5e93\u5df2\u6709\u4e1a\u52a1\u6570\u636e\uff0c\u4e0d\u80fd\u6309\u7a7a\u5e93\u6062\u590d\uff1b\u8bf7\u6539\u7528\u5408\u5e76\u6216\u8986\u76d6\u6062\u590d",null,null)
C.a51=new B.dX("schema_mismatch","\u5907\u4efd\u8868\u7ed3\u6784\u4e0e\u5f53\u524d\u6570\u636e\u5e93\u4e0d\u4e00\u81f4\uff0c\u5df2\u62d2\u7edd\u6062\u590d",null,null)
C.a52=new B.dX("missing_field","createdAt \u4e0d\u662f\u5408\u6cd5\u65f6\u95f4",null,null)
C.a53=new B.dX("missing_field","\u7f3a\u5c11 schemaVersion",null,null)
C.a54=new B.dX("empty_input","\u5907\u4efd\u6587\u4ef6\u4e3a\u7a7a",null,null)
C.a55=new B.dX("missing_integrity","\u7f3a\u5c11\u5b8c\u6574\u6027\u6821\u9a8c",null,null)
C.a56=new B.dX("file_not_found","\u5907\u4efd\u6587\u4ef6\u4e0d\u5b58\u5728",null,null)
C.a57=new B.dX("inventory_mismatch","\u6570\u636e\u6e05\u5355\u4e0e\u5b9e\u9645\u8868\u6570\u91cf/\u884c\u6570\u4e0d\u4e00\u81f4",null,null)
C.a58=new B.dX("unsupported_integrity","\u5b8c\u6574\u6027\u7b97\u6cd5\u4e0d\u662f sha256",null,null)
C.a59=new B.dX("missing_field","\u7f3a\u5c11 appVersion",null,null)
C.a5a=new B.dX("missing_field","\u7f3a\u5c11 formatVersion",null,null)
C.a5b=new B.dX("invalid_format","\u5907\u4efd\u6839\u8282\u70b9\u4e0d\u662f JSON \u5bf9\u8c61",null,null)
C.a5c=new B.dX("missing_field","\u7f3a\u5c11 schemaFingerprint",null,null)
C.a5d=new B.dX("missing_field","\u8868\u540d\u4e3a\u7a7a",null,null)
C.a5e=new B.dX("missing_field","\u7f3a\u5c11 createdAt",null,null)
C.nP=new B.LZ(0,"empty")
C.jx=new B.LZ(1,"merge")
C.lp=new B.LZ(2,"overwrite")
C.vV=new A.Y(0,0,0,6)
C.DR=new A.Y(12,4,12,4)
C.re=x([],y.Y)
C.bk6=x(["ledgers","records","salary_paid"],y.s)
C.PX=x(["ledgers","schemes","settings"],y.s)
C.Qu=x(["records","salary_paid"],y.s)
C.yt=x(["ledgers","schemes","settings","workers","records","salary_paid","advances"],y.s)
C.bAM={records:0,settings:1,ledgers:2,schemes:3,workers:4,salary_paid:5,advances:6}
C.my=x(["id"],y.s)
C.bjv=x(["key"],y.s)
C.bk5=x(["ledger_id","period_key"],y.s)
C.Wg=new A.ak(C.bAM,[C.my,C.bjv,C.my,C.my,C.my,C.bk5,C.my],A.a9("ak<r,K<r>>"))
C.WN={hours:0,hourly_rate:1,amount:2,overtime_hours:3,overtime_multiplier:4,leave_hours:5,quantity:6,unit_price:7}
C.Wj=new A.ak(C.WN,[0,0,0,0,1,0,0,0],A.a9("ak<r,P>"))
C.WP={break_minutes:0,is_holiday_double:1,scheme_id:2}
C.Wl=new A.ak(C.WP,[0,0,0],A.a9("ak<r,k>"))
C.ky=new A.ak(D.d0,[],A.a9("ak<r,rI>"))
C.bAk={overtime_type:0,shift:1,worker_id:2,ledger_id:3,sync_status:4}
C.Wz=new A.ak(C.bAk,["workday","\u767d\u73ed","","","pending"],A.a9("ak<r,r>"))
C.bAE={ledgers:0,schemes:1,workers:2}
C.bGT=new A.f7(C.bAE,3,y.M)
C.bAy={project:0,start_time:1,end_time:2,overtime_type:3,shift:4,note:5,leave_type:6,ledger_id:7,worker_id:8,sync_status:9}
C.bGU=new A.f7(C.bAy,10,y.M)
C.bGV=new A.f7(C.WN,8,y.M)
C.bAr={"backup-1":0,"auto-backup-1":1,"upgrade-backup":2,backupVersion:3}
C.bGW=new A.f7(C.bAr,4,y.M)
C.bAi={"backup-1":0,"auto-backup-1":1,"upgrade-backup":2}
C.a0T=new A.f7(C.bAi,3,y.M)
C.bAt={ledger_id:0,period_key:1,period_label:2,amount_snapshot:3,paid_date:4,created_at:5,updated_at:6}
C.kT=new A.f7(C.bAt,7,y.M)
C.bAI={id:0,date:1,type:2,project:3,start_time:4,end_time:5,break_minutes:6,hours:7,hourly_rate:8,amount:9,overtime_hours:10,overtime_multiplier:11,overtime_type:12,shift:13,is_holiday_double:14,note:15,leave_type:16,leave_hours:17,quantity:18,unit_price:19,ledger_id:20,worker_id:21,scheme_id:22,deleted_at:23,updated_at:24,sync_status:25,created_at:26}
C.n7=new A.f7(C.bAI,27,y.M)
C.bAF={id:0,name:1,createdAt:2}
C.zF=new A.f7(C.bAF,3,y.M)
C.bAl={INTEGER:0,REAL:1,TEXT:2,BLOB:3,NUMERIC:4}
C.bH0=new A.f7(C.bAl,5,y.M)
C.bH5=new A.f7(C.WP,3,y.M)
C.bJt=new A.Ca(null,null,null,null,null,null,null,null,null,null,null)
C.a2g=new A.aj("\u786e\u8ba4\u8986\u76d6",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["eep0yXAgZQwA68wq1vj+/KPhhAQ="]=a.current})($__dart_deferred_initializers__);