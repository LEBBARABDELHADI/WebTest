# Une travée de la galerie, modélisée puis éclairée dans Blender (Cycles) : géométrie + 14 cartes de lumière
# x : largeur (murs à ±4,6), y : le long de la galerie (-3..3), z : hauteur. python baie.py <taille> <échantillons>
import bpy,bmesh,numpy as np,math,sys,os,time
N=int(sys.argv[1]); SPP=int(sys.argv[2]); O=os.path.dirname(os.path.abspath(__file__))+'/gal'; LX=4.6; DY=3.; ZC=5.1
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
bm=bmesh.new(); M=dict(pierre=0,sol=1,or_=2,toile=3,plaque=4,laiton=5,voute=6)
def quad(P,m,lisse=False):
    f=bm.faces.new([bm.verts.new(p) for p in P]); f.material_index=M[m]; f.smooth=lisse
def boite(x0,x1,y0,y1,z0,z1,m,faces='xXyYzZ'):
    F=dict(x=[(x0,y0,z0),(x0,y0,z1),(x0,y1,z1),(x0,y1,z0)],X=[(x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1)],y=[(x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1)],Y=[(x0,y1,z0),(x0,y1,z1),(x1,y1,z1),(x1,y1,z0)],z=[(x0,y0,z0),(x0,y1,z0),(x1,y1,z0),(x1,y0,z0)],Z=[(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)])
    for c in faces: quad(F[c],m)
def tour(cx,cy,pr,m,n=28):
    # solide de révolution, sommets partagés pour un ombrage lisse
    R=[[bm.verts.new((cx+r*math.cos(2*math.pi*k/n),cy+r*math.sin(2*math.pi*k/n),z)) for k in range(n)] for r,z in pr]
    for a,b in zip(R,R[1:]):
        for k in range(n):
            f=bm.faces.new((a[k],a[(k+1)%n],b[(k+1)%n],b[k])); f.material_index=M[m]; f.smooth=True
def mur(s):
    # s=-1 : mur gauche ; s=+1 : mur droit. Tout est dessiné pour le mur gauche puis retourné
    n0=len(bm.faces); X=-LX
    # mur : panneau creusé autour du tableau
    a,b,z0,z1,e=2.2,-2.2,.72,4.72,.16
    for P in ([(X,-3,0),(X,3,0),(X,3,z0),(X,-3,z0)],[(X,-3,z1),(X,3,z1),(X,3,ZC),(X,-3,ZC)],[(X,-3,z0),(X,b,z0),(X,b,z1),(X,-3,z1)],[(X,a,z0),(X,3,z0),(X,3,z1),(X,a,z1)]): quad(P,'pierre')
    i=.10; quad([(X-e,b+i,z0+i),(X-e,a-i,z0+i),(X-e,a-i,z1-i),(X-e,b+i,z1-i)],'pierre')
    for P in ([(X,b,z0),(X,a,z0),(X-e,a-i,z0+i),(X-e,b+i,z0+i)],[(X,a,z0),(X,a,z1),(X-e,a-i,z1-i),(X-e,a-i,z0+i)],[(X,a,z1),(X,b,z1),(X-e,b+i,z1-i),(X-e,a-i,z1-i)],[(X,b,z1),(X,b,z0),(X-e,b+i,z0+i),(X-e,b+i,z1-i)]): quad(P,'pierre')
    # soubassement et corniche
    boite(X,X+.10,-3,3,0,.30,'pierre','XZ'); boite(X,X+.06,-3,3,.30,.40,'pierre','XZ')
    for x,za,zb in ((.14,4.84,4.92),(.26,4.92,5.00),(.44,5.00,5.14),(.50,5.14,5.20)): boite(X,X+x,-3,3,za,zb,'pierre','XzZ')
    for k in range(20): y=-3+.3*k+.075; boite(X+.26,X+.38,y,y+.15,4.92,5.00,'pierre','XyYz')
    # colonnes jumelées, une moitié de paire à chaque bout
    for y in (-2.62,2.62):
        c=X+.34; boite(c-.34,c+.34,y-.34,y+.34,0,.34,'pierre','XyYZ')
        tour(c,y,[(.33,.34),(.335,.38),(.32,.42),(.285,.45),(.275,.48),(.30,.51),(.30,.545),(.265,.57),(.255,.60),(.258,1.6),(.25,2.8),(.235,3.9),(.222,4.36),(.245,4.38),(.245,4.41),(.222,4.43),(.222,4.48),(.25,4.53),(.31,4.60),(.335,4.64)],'pierre')
        boite(c-.34,c+.36,y-.36,y+.36,4.64,4.76,'pierre','XyYzZ'); boite(c-.34,c+.30,y-.30,y+.30,4.76,4.84,'pierre','XyYZ')
    # cadre doré : profil balayé autour de la toile
    w,h,zc=1.8,1.125,2.98; xt=X-e+.05
    pr=[(-.012,-.03),(-.012,.02),(0,.03),(.02,.035),(.05,.03),(.07,.055),(.11,.06),(.15,.10),(.19,.125),(.215,.12),(.235,.13),(.26,.10),(.27,-.05)]
    for (d0,p0),(d1,p1) in zip(pr,pr[1:]):
        A=[(xt+p0,-w-d0,zc-h-d0),(xt+p0,w+d0,zc-h-d0),(xt+p0,w+d0,zc+h+d0),(xt+p0,-w-d0,zc+h+d0)]; B=[(xt+p1,-w-d1,zc-h-d1),(xt+p1,w+d1,zc-h-d1),(xt+p1,w+d1,zc+h+d1),(xt+p1,-w-d1,zc+h+d1)]
        for k in range(4): quad([B[k],B[(k+1)%4],A[(k+1)%4],A[k]],'or_')
    quad([(xt,-w,zc-h),(xt,w,zc-h),(xt,w,zc+h),(xt,-w,zc+h)],'toile')
    # rampe de laiton
    y0=.75; zl=4.50; xl=X+.52; n=10
    for k in range(n):
        a0,a1=2*math.pi*k/n,2*math.pi*(k+1)/n; r=.035; quad([(xl+r*math.cos(a0),-y0,zl+r*math.sin(a0)),(xl+r*math.cos(a0),y0,zl+r*math.sin(a0)),(xl+r*math.cos(a1),y0,zl+r*math.sin(a1)),(xl+r*math.cos(a1),-y0,zl+r*math.sin(a1))],'laiton')
    for y in (-.45,.45): boite(X-e,xl,y-.012,y+.012,zl+.02,zl+.045,'laiton','yYzZ')
    # pierre gravée sous le tableau
    boite(X-e,X-e+.13,-1.62,1.62,.86,1.44,'pierre','yYzZ'); xp=X-e+.13; quad([(xp,-1.62,.86),(xp,1.62,.86),(xp,1.62,1.44),(xp,-1.62,1.44)],'plaque')
    if s>0:
        bm.faces.ensure_lookup_table(); F=bm.faces[n0:]; V={v for f in F for v in f.verts}
        for v in V: v.co.x*=-1
        for f in F: f.normal_flip()
# sol
n=6
quad([(-LX,-3,0),(LX,-3,0),(LX,3,0),(-LX,3,0)],'sol'); mur(-1); mur(1)
# voûte : anse de panier, doubleaux et caissons
RX,RZ=LX-.0,3.3; Z0=5.20
def V(a,y,e=0.): return ((RX-e)*math.cos(a),y,Z0+(RZ-e)*math.sin(a))
def nappe(a0,a1,y0,y1,e0,e1,m='voute',k=3):
    for j in range(k):
        b0,b1=a0+(a1-a0)*j/k,a0+(a1-a0)*(j+1)/k; quad([V(b0,y0,e0),V(b0,y1,e1),V(b1,y1,e1),V(b1,y0,e0)],m)
NA=60
for y0,y1 in ((-3,-2.28),(2.28,3)):
    for j in range(NA//3): nappe(math.pi*j/(NA//3),math.pi*(j+1)/(NA//3),y0,y1,.34,.34,k=2)
    yb=y1 if y0<0 else y0
    for j in range(NA//3): a,b=math.pi*j/(NA//3),math.pi*(j+1)/(NA//3); P=[V(a,yb,.34),V(b,yb,.34),V(b,yb,0),V(a,yb,0)]; quad(P if y0<0 else P[::-1],'voute')
NC,NY=9,3; A=np.linspace(.0,math.pi,NC+1); Y=np.linspace(-2.28,2.28,NY+1)
for i in range(NC):
    for j in range(NY):
        a0,a1,y0,y1=A[i],A[i+1],Y[j],Y[j+1]; m0=.10; ma=m0/4.; L=[(0,0.),(1,0.),(1,-.12),(1.9,-.12),(1.9,-.24)]
        for (k0,e0),(k1,e1) in zip(L,L[1:]):
            p0=(a0+ma*k0,a1-ma*k0,y0+m0*k0,y1-m0*k0); p1=(a0+ma*k1,a1-ma*k1,y0+m0*k1,y1-m0*k1)
            K=4
            for q in range(K):
                u0,u1=q/K,(q+1)/K; f=lambda p,u:p[0]+(p[1]-p[0])*u
                quad([V(f(p0,u0),p0[2],e0),V(f(p1,u0),p1[2],e1),V(f(p1,u1),p1[2],e1),V(f(p0,u1),p0[2],e0)],'voute'); quad([V(f(p0,u0),p0[3],e0),V(f(p0,u1),p0[3],e0),V(f(p1,u1),p1[3],e1),V(f(p1,u0),p1[3],e1)],'voute')
            quad([V(p0[0],p0[2],e0),V(p0[0],p0[3],e0),V(p1[0],p1[3],e1),V(p1[0],p1[2],e1)],'voute'); quad([V(p0[1],p0[2],e0),V(p1[1],p1[2],e1),V(p1[1],p1[3],e1),V(p0[1],p0[3],e0)],'voute')
        k=1.9; nappe(a0+ma*k,a1-ma*k,y0+m0*k,y1-m0*k,-.24,-.24,k=4)
me=bpy.data.meshes.new('baie'); bm.to_mesh(me); bm.free(); ob=bpy.data.objects.new('baie',me); S.collection.objects.link(ob)
def mat(n,c,im=None):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=1.
    try: b.inputs['Specular IOR Level'].default_value=0.
    except KeyError: pass
    return m
COL=dict(pierre=(.55,.48,.40),sol=(.16,.14,.12),or_=(.60,.42,.16),toile=(.20,.17,.14),plaque=(.50,.44,.37),laiton=(.5,.36,.15),voute=(.55,.49,.41)); MA=[mat(k,COL[k]) for k in M]
for m in MA: me.materials.append(m)
bpy.context.view_layer.objects.active=ob; ob.select_set(True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(50),island_margin=.0012,area_weight=0.,correct_aspect=True); bpy.ops.object.mode_set(mode='OBJECT')
# export
me.calc_loop_triangles(); T=me.loop_triangles; nt=len(T); vi=np.zeros(nt*3,int); T.foreach_get('vertices',vi); li=np.zeros(nt*3,int); T.foreach_get('loops',li); mi=np.zeros(nt,int); T.foreach_get('material_index',mi)
co=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); uv=np.zeros(len(me.loops)*2); me.uv_layers.active.data.foreach_get('uv',uv); uv=uv.reshape(-1,2); no=np.zeros(len(me.loops)*3); me.corner_normals.foreach_get('vector',no); no=no.reshape(-1,3)
np.savez(O+'/baie.npz',P=co[vi].reshape(-1,3,3).astype(np.float32),UV=uv[li].reshape(-1,3,2).astype(np.float32),N=no[li].reshape(-1,3,3).astype(np.float32),M=mi.astype(np.int32)); print('triangles',nt,flush=True)
# cinq travées ; celles du milieu reçoivent leur carte
S.render.engine='CYCLES'; C=S.cycles; C.device='CPU'; C.samples=SPP; C.max_bounces=6; C.diffuse_bounces=6; C.use_denoising=False; S.render.threads_mode='AUTO'; S.render.bake.margin=6; S.render.bake.use_clear=True
IM={}
for k in (-2,-1,0,1,2):
    o=ob if k==0 else ob.copy()
    if k: o.data=me.copy(); S.collection.objects.link(o)
    o.location.y=6*k; o.select_set(abs(k)<2)
    if abs(k)<2:
        im=bpy.data.images.new(f'c{k}',N,N,alpha=False,float_buffer=True); im.colorspace_settings.name='Non-Color'; IM[k]=im
        for i,m in enumerate(MA):
            q=m.copy(); nd=q.node_tree.nodes.new('ShaderNodeTexImage'); nd.image=im; q.node_tree.nodes.active=nd; o.data.materials[i]=q
W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[1].default_value=0
def aire(n,loc,dirv,sx,sy,e):
    l=bpy.data.lights.new(n,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; o=bpy.data.objects.new(n,l); S.collection.objects.link(o); o.location=loc; from mathutils import Vector; o.rotation_euler=Vector(dirv).to_track_quat('-Z','Y').to_euler(); return o
def bake(nom,L):
    t=time.time(); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'})
    for k,im in IM.items():
        a=np.zeros(N*N*4,np.float32); im.pixels.foreach_get(a); a=a.reshape(N,N,4)[...,0]; np.save(f'{O}/{nom}_{k}.npy',a.astype(np.float32)); print(nom,k,round(float(a.mean()),4),round(float(a.max()),2),round(time.time()-t),'s',flush=True)
    for l in L: bpy.data.objects.remove(l,do_unlink=True)
Q=sys.argv[3].split(',') if len(sys.argv)>3 else ['tg','td','dg','dd','corniche','aube']
for q in Q:
    if q in('tg','td'):
        s=-1 if q=='tg' else 1; L=[aire(q,(s*(LX-.52),0,4.455),(s*.50,0,-1.25),.06,1.5,60)]
        L[0].rotation_euler=(0,0,0); from mathutils import Matrix,Vector; z=-Vector((s*.50,0,-1.25)).normalized(); y=Vector((0,1,0)); x=y.cross(z); L[0].matrix_world=Matrix.Translation((s*(LX-.52),0,4.455))@Matrix((x,y,z)).transposed().to_4x4()
    elif q in('dg','dd'):
        s=-1 if q=='dg' else 1; z=-Vector((-s,0,-.1)).normalized() if 'Vector' in globals() else None; from mathutils import Matrix,Vector; z=Vector((s,0,.1)).normalized(); y=Vector((0,1,0)); x=y.cross(z); l=aire(q,(0,0,0),(1,0,0),.36,2.6,30); l.matrix_world=Matrix.Translation((s*(LX+.01),0,1.15))@Matrix((x,y,z)).transposed().to_4x4(); L=[l]
    elif q=='corniche':
        L=[aire(q,(s*(LX-.30),6*k,5.24),(-s*.25,0,1),.10,5.8,40) for s in (-1,1) for k in (-2,-1,0,1,2)]
    else: L=[aire(q,(0,16.5,3.9),(0,-1,0),8.6,7.4,900)]
    bake(q,L)
