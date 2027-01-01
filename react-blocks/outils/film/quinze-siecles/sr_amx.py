# Le même réseau que modele/sr/a.onnx (mêmes poids), exécuté par PyTorch en bfloat16 : les unités AMX du processeur font les convolutions.
import os,numpy as np,torch,torch.nn.functional as F
W=os.path.dirname(os.path.abspath(__file__)); _R=None
def charger():
    import onnx; from onnx import numpy_helper as nh
    g=onnx.load(W+'/modele/sr/a.onnx').graph; I={i.name:nh.to_array(i) for i in g.initializer}; C={}; O=[]
    for n in g.node:
        if n.op_type=='Constant': C[n.output[0]]=nh.to_array(n.attribute[0].t)
    I.update(C); t=lambda n: torch.from_numpy(np.array(I[n])).float()
    for n in g.node:
        a={x.name:x for x in n.attribute}
        if n.op_type=='Conv': O.append(('conv',n.input[0],n.output[0],t(n.input[1]).to(torch.bfloat16),t(n.input[2]).to(torch.bfloat16),list(a['pads'].ints)[0]))
        elif n.op_type=='PRelu': O.append(('prelu',n.input[0],n.output[0],t(n.input[1]).flatten().to(torch.bfloat16)))
        elif n.op_type=='DepthToSpace': O.append(('d2s',n.input[0],n.output[0],a['blocksize'].i,a['mode'].s if 'mode' in a else b'DCR'))
        elif n.op_type=='Resize': O.append(('agrandir',n.input[0],n.output[0]))
        elif n.op_type=='Add': O.append(('add',list(n.input),n.output[0]))
        elif n.op_type not in ('Constant',): O.append(('?'+n.op_type,))
    return O,g.input[0].name,g.output[0].name
@torch.inference_mode()
def sr(x):
    """x : image BVR 8 bits ; rend l'image RVB ×4, de 0 à 1"""
    global _R
    if _R is None: _R=charger()
    O,e,s=_R; e0=torch.from_numpy((x[...,::-1].astype(np.float32)/255).transpose(2,0,1)[None].copy()); v={e:e0}; b=e0.to(torch.bfloat16).to(memory_format=torch.channels_last); first=True
    for o in O:
        if o[0]=='conv': v[o[2]]=F.conv2d(b if o[1]==e else v.pop(o[1]),o[3],o[4],padding=o[5])
        elif o[0]=='prelu': v[o[2]]=F.prelu(v.pop(o[1]),o[3])
        elif o[0]=='d2s': assert o[4]==b'CRD',o; v[o[2]]=F.pixel_shuffle(v.pop(o[1]).float(),o[3])
        elif o[0]=='agrandir': v[o[2]]=F.interpolate(e0,scale_factor=4,mode='nearest')
        elif o[0]=='add': v[o[2]]=v[o[1][0]].float()+v[o[1][1]].float()
        else: raise SystemExit(o)
    return v[s][0].numpy().transpose(1,2,0).clip(0,1)
if __name__=='__main__':
    import time,cv2,onnxruntime as o; torch.set_num_threads(1); O,e,s=charger(); print([o[0] for o in O if o[0] not in('conv','prelu')],sum(o[0]=='conv' for o in O))
    so=o.SessionOptions(); so.intra_op_num_threads=1; S_=o.InferenceSession(W+'/modele/sr/a.onnx',so); ort=lambda x: np.clip(S_.run(None,{'input':(x[...,::-1].astype(np.float32)/255).transpose(2,0,1)[None]})[0][0].transpose(1,2,0),0,1)
    v=cv2.VideoCapture(W+'/films/c_jeanne_foule.mp4'); v.set(1,30); _,x=v.read(); x=cv2.resize(x,(420,int(420*x.shape[0]/x.shape[1])),interpolation=cv2.INTER_AREA); ort(x); sr(x)
    a=time.time(); A=[ort(x) for _ in range(3)]; b=time.time(); B=[sr(x) for _ in range(3)]; c=time.time(); d=np.abs(A[0]-B[0])
    print('onnx',round((b-a)/3,2),'s ; bf16',round((c-b)/3,2),'s ; écart moyen',d.mean(),'max',d.max(),x.shape)
