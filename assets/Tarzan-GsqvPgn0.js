import{$t as e,Qt as t,Zt as n,cn as r,dt as i,en as a,in as o,nn as s,pn as c,pt as l,qt as u,sn as d,tn as f,un as p}from"./index-BT2sgNbZ.js";import{n as m,t as h}from"./tactile-BA-jQiGa.js";var g=c(p(),1),_=(e,t,n,r,i)=>Array.from({length:i},(a,o)=>{let s=i===1?.5:o/(i-1);return[`b`,Math.round(e+(t-e)*s),Math.round(n-Math.sin(s*Math.PI)*r)]}),v=(e,t,n,r=28)=>Array.from({length:n},(n,i)=>[`b`,e+i*r,t]),y=0,b=(e,t=26)=>{let n=++y,r=[],i=t=>e[Math.max(0,Math.min(e.length-1,t))],a=null;for(let o=0;o<e.length-1;o++){let e=i(o-1),s=i(o),c=i(o+1),l=i(o+2),u=Math.max(2,Math.ceil((c[0]-s[0])/t));for(let t=o===0?0:1;t<=u;t++){let i=t/u,o=i*i,d=o*i,f=(e,t,n,r)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*o+(-e+3*t-3*n+r)*d),p=[Math.round(f(e[0],s[0],c[0],l[0])),Math.round(f(e[1],s[1],c[1],l[1]))];a&&p[0]>a[0]&&r.push([a[0],a[1],p[0],p[1],n]),(!a||p[0]>a[0])&&(a=p)}}return r},x=(e,t,n,r,i,a=16)=>Array.from({length:i},(o,s)=>{let c=(s+1)/(i+1);return[`b`,Math.round(e+(n-e)*c),Math.round(t+(r-t)*c+a)]}),S=(...e)=>e.map(([e,t],n)=>[`L`,e,t,n]),C=(...e)=>e.map(([e,t,n])=>[`c`,e,t,n]),w={id:`jungle`,récit:`Recueilli par une famille de gorilles, le petit Tarzan découvre la jungle : il doit apprendre à courir sur les troncs géants et à se balancer aux lianes.`,nom:`Bienvenue dans la jungle`,sous:`Gravis les grands troncs, glisse, balance-toi`,thème:0,jeune:!0,largeur:5700,hauteur:820,début:[110,720],par:120,solides:[[0,720,560,300],[1420,470,260,400],[2300,720,900,300],[2560,684,50,36],[3440,640,300,300],[4350,420,300,500],[5040,420,660,500]],branches:[[1e3,420,150],[3560,520,140],[4800,300,120]],pentes:[...b([[560,720],[820,700],[1050,630],[1250,530],[1420,470]]),...b([[1680,470],[1850,482],[2e3,540],[2150,640],[2300,720]]),...b([[3740,640],[3900,622],[4050,545],[4200,455],[4350,420]])],lianes:[{x:3320,y:400,l:300}],cordes:[[4670,5010,382]],ressorts:[],caisses:[[3e3,688,`c0`],[2800,688,`f`]],cachettes:[[380,720,`g`],[1560,470,`b`],[2450,720,`b`],[5200,420,`f`]],points:[[1450,470],[2330,720],[3470,640],[4380,420]],ennemis:[[`lémurien`,1550,470,1450,1660],[`grenouille`,2420,720,2330,2540],[`sanglier`,2900,720,2700,3150],[`singe`,5250,420,5080,5450]],arrivée:{x:5450,y:320,l:70,h:100},objets:[...v(200,680,6),[`b`,760,660],[`b`,880,640],[`b`,1e3,590],[`b`,1130,530],[`b`,1250,480],[`b`,1360,430],...v(1470,430,4),...v(1700,430,3),[`b`,1860,440],[`b`,1990,500],[`b`,2100,590],[`b`,2200,660],...v(2360,680,5),..._(2500,2640,640,60,4),..._(3220,3430,500,90,7),...v(3480,600,5),[`b`,3830,580],[`b`,3980,550],[`b`,4100,480],[`b`,4230,400],...v(4400,380,8),...v(4690,345,9,30),...v(5090,380,5),[`g`,1550,430],[`g`,3600,480],[`f`,400,680,0],[`f`,1500,430,1],[`f`,2650,640,1],[`f`,5100,380,2],...S([1040,560],[1560,410],[2e3,480],[2800,620],[3320,430],[4500,340]),...C([1700,330,1],[3600,420,2],[4800,250,3])]},T={id:`singe`,récit:`Pour être accepté par les siens, Tarzan veut prouver qu'il se déplace dans les arbres aussi bien qu'un singe.`,nom:`Être un singe`,sous:`Troncs géants, lianes et cordes`,thème:1,jeune:!0,largeur:6200,hauteur:900,début:[110,760],par:150,solides:[[0,760,500,300],[1600,380,240,540],[2200,420,260,500],[2840,400,200,520],[3600,760,800,300],[4700,700,300,300],[5400,500,800,500],[4100,724,50,36]],branches:[[1100,380,150],[2520,250,120],[3300,560,120],[5100,560,130]],pentes:[...b([[500,760],[800,740],[1050,660],[1250,545],[1400,450],[1600,380]]),...b([[3040,400],[3200,422],[3350,500],[3480,625],[3600,760]]),...b([[5e3,700],[5150,690],[5260,620],[5360,530],[5400,500]])],lianes:[{x:2020,y:110,l:380},{x:4540,y:400,l:340}],cordes:[[2480,2790,340]],ressorts:[[3900,746]],caisses:[[3800,728,`c1`]],cachettes:[[300,760,`b`],[1700,380,`g`],[3700,760,`f`],[5600,500,`b`]],points:[[1630,380],[2230,420],[2860,400],[3640,760],[4730,700]],ennemis:[[`singe`,1700,380,1610,1830],[`aigle`,2350,300,2200,2460],[`sanglier`,3900,760,3650,4200],[`toucan`,4e3,560,3650,4350],[`singe`,5600,500,5420,6100],[`lémurien`,6e3,500,5800,6150]],arrivée:{x:6050,y:400,l:70,h:100},objets:[...v(200,720,6),[`b`,760,700],[`b`,900,670],[`b`,1050,610],[`b`,1200,520],[`b`,1330,440],[`b`,1480,390],...v(1640,340,5),..._(1850,2200,280,110,9),...v(2240,380,5),...v(2500,304,10,30),...v(2870,360,4),[`b`,3090,370],[`b`,3230,410],[`b`,3370,480],[`b`,3500,580],...v(3680,720,6),..._(4420,4700,520,100,8),...v(4740,660,5),[`b`,5050,650],[`b`,5190,640],[`b`,5300,570],[`b`,5400,450],...v(5440,460,8),[`g`,1680,340],[`g`,3300,520],[`g`,4250,720],[`f`,450,720,1],[`f`,2250,380,2],[`f`,3700,720,2],[`f`,5500,460,3],[`k`,1150,340],...S([1150,600],[1720,330],[2020,300],[2640,290],[3200,380],[4560,520]),...C([1100,330,0],[2560,200,2],[5150,510,3])]},E={id:`gorge`,récit:`Une panthère rôde près de la famille. Devenu grand, Tarzan descend dans la gorge pour l'affronter.`,nom:`La gorge de la panthère`,sous:`Dernier défi`,thème:2,largeur:5e3,hauteur:640,début:[100,480],par:190,solides:[[0,480,620,200],[740,480,380,200],[1520,620,520,200],[2420,520,300,200],[2860,440,150,300],[3330,330,140,400],[3900,540,1100,200]],branches:[[2e3,500,100],[2740,400,100],[350,380,120],[900,360,120]],pentes:[[1120,480,1520,620],[3470,330,3900,540]],lianes:[{x:2160,y:230,l:300},{x:3120,y:100,l:300}],ressorts:[[2600,506]],caisses:[[300,448,`b`],[1640,588,`f`],[1790,588,`g`]],points:[[780,480],[1560,620],[2460,520],[3940,540]],ennemis:[[`singe`,300,480,150,560],[`serpent`,900,480,780,1060],[`aigle`,1250,420,1130,1400],[`sanglier`,1800,620,1580,2e3],[`aigle`,2200,340,2060,2400],[`serpent`,2500,520,2440,2700],[`oiseau`,3650,300,3480,3850]],boss:{x:4600,y:540,x0:3960,x1:4900},arène:{x:3990,porte:3930},arrivée:{x:4880,y:440,l:70,h:100},objets:[...v(160,440,4),...v(780,440,4),..._(1130,1500,420,70,8),...v(1560,580,4),..._(2040,2430,400,100,10),...v(2440,480,4),...v(2880,400,3),..._(3020,3320,330,80,7),...v(3350,290,3),..._(3480,3880,330,30,8),...v(4020,500,4),[`g`,1e3,320],[`g`,3860,480],[`f`,400,440,1],[`f`,1600,580,2],[`f`,2500,480,2],[`f`,3880,500,3],[`f`,4100,500,3],[`k`,780,440],...S([960,330],[1330,380],[2130,470],[2790,370],[3200,330],[3560,330]),...C([420,350,0],[2940,340,1],[2050,420,2],[3560,280,3])]},D={id:`ruée`,récit:`Un troupeau d'éléphants affolés dévale la piste : Tarzan doit courir plus vite que lui.`,nom:`La ruée`,sous:`Cours : le troupeau te poursuit !`,thème:1,largeur:4600,hauteur:640,début:[150,480],par:80,poursuite:{x0:-380,v:3.1},solides:[[0,480,900,200],[1010,480,500,200],[1750,420,500,260],[2500,480,700,200],[3320,480,500,200],[3820,440,780,240],[520,444,40,36],[790,432,50,48],[2800,440,40,40],[3020,430,50,50],[4060,400,40,40]],branches:[[920,400,80],[3220,410,90]],pentes:[[1510,480,1738,420],[2250,420,2500,480]],lianes:[],ressorts:[],caisses:[[1300,448,`f`]],points:[[1030,480],[1780,420],[2540,480],[3340,480]],ennemis:[],arrivée:{x:4480,y:340,l:70,h:100},objets:[...v(250,440,5),..._(480,580,380,60,4),..._(760,880,370,60,4),..._(900,1020,400,50,4),...v(1060,440,6),...v(1540,430,5,36),...v(1800,380,6),...v(2300,380,5,36),...v(2560,440,5),..._(2780,2900,380,60,4),..._(2990,3100,370,60,4),..._(3180,3340,390,70,5),...v(3380,440,6),...v(3860,400,8),[`g`,1300,400],[`g`,3500,440],[`f`,400,440,1],[`f`,2600,440,2],...S([620,380],[1100,420],[1630,380],[2100,350],[2900,360],[3600,400]),...C([800,340,0],[2e3,300,1],[3100,330,2],[4100,340,3])]},O={id:`nage`,récit:`Pour rejoindre l'autre rive, Tarzan plonge dans la rivière où guettent les crocodiles.`,nom:`À la nage`,sous:`Nage entre les rochers, méfie-toi des crocodiles`,thème:3,nage:!0,largeur:3400,hauteur:640,début:[120,300],par:90,solides:[[0,560,3400,200],[0,0,3400,50],[620,400,90,160],[930,50,80,210],[1250,330,100,230],[1600,50,90,250],[1900,420,110,140],[2250,50,100,200],[2560,300,100,260],[2900,50,90,230]],branches:[],pentes:[],lianes:[],ressorts:[],caisses:[[1100,528,`f`],[2400,528,`g`]],points:[[1180,480],[2200,480]],ennemis:[[`croco`,800,330,700,1100],[`croco`,1500,470,1380,1850],[`croco`,2100,240,1950,2400],[`croco`,2800,440,2680,3050]],arrivée:{x:3290,y:60,l:70,h:500},objets:[...v(200,300,6),...v(540,360,4),..._(700,900,200,60,6),...v(1020,360,5),..._(1380,1560,220,70,6),...v(1720,380,5),...v(2030,260,6),...v(2370,400,5),..._(2700,2880,240,60,6),...v(3e3,330,6),[`g`,900,480],[`g`,2500,470],[`f`,450,440,1],[`f`,1800,480,2],...S([520,440],[800,250],[1300,270],[1850,330],[2450,440],[3100,260]),...C([760,500,0],[1650,340,1],[2200,150,2],[3e3,500,3])]},k={id:`chasseurs`,récit:`Des chasseurs ont installé leur camp au cœur de la jungle. Tarzan s'y faufile, une lance à la main.`,nom:`Le camp des chasseurs`,sous:`Chasseurs, rhinocéros et toucans`,thème:4,largeur:4900,hauteur:800,début:[120,700],par:140,solides:[[0,700,900,300],[1e3,700,700,300],[1800,700,900,300],[3050,700,800,300],[4180,700,720,300],[2450,664,46,36]],branches:[[1500,420,380],[3300,560,120]],grimpes:[[1550,420,700]],pentes:[],ressorts:[],lianes:[{x:2860,y:380,l:300}],cordes:[[3870,4140,600]],caisses:[[420,668,`f`],[2300,668,`c0`],[3600,668,`g`]],cachettes:[[1250,700,`j`],[2e3,700,`b`],[3200,700,`g`]],points:[[1020,700],[1820,700],[3070,700],[4200,700]],ennemis:[[`chasseur`,700,700,560,890],[`grenouille`,1200,700,1060,1420],[`toucan`,1300,480,1050,1650],[`rhino`,2200,700,1860,2420],[`chasseur`,3450,700,3250,3820],[`toucan`,3300,500,3080,3750],[`chasseur`,4500,700,4350,4640]],arrivée:{x:4760,y:600,l:70,h:100},objets:[...v(200,660,6),..._(880,1020,600,60,5),...v(1060,660,5),...v(1520,380,10,34),..._(1690,1810,600,60,4),...v(1860,660,6),..._(2700,3050,520,110,9),...v(3090,660,5),...v(3890,560,8,32),...v(4220,660,6),[`j`,1700,380],[`j`,3320,520],[`g`,1300,660],[`f`,900,620,1],[`f`,2600,660,2],[`f`,3500,660,3],[`k`,600,660],...S([760,600],[1580,340],[2150,600],[2860,480],[3360,520],[4400,600]),...C([1840,330,1],[3e3,420,2],[4060,480,3])]},A={id:`clayton`,récit:`Clayton veut capturer la famille de gorilles. Tarzan doit l'arrêter, une bonne fois pour toutes.`,nom:`Face à Clayton`,sous:`Le combat final`,thème:4,largeur:3e3,hauteur:760,début:[120,660],par:120,solides:[[0,660,1e3,300],[1100,660,1900,300]],branches:[[400,540,120],[1900,520,140],[2400,520,140]],grimpes:[[760,420,660]],pentes:[],ressorts:[],lianes:[],cordes:[],caisses:[[300,628,`f`],[1300,628,`g`]],points:[[1120,660]],ennemis:[[`chasseur`,700,660,560,980],[`grenouille`,1250,660,1130,1450]],boss:{type:`clayton`,x:2500,y:660,x0:1560,x1:2960},arène:{x:1560,porte:1500},arrivée:{x:2880,y:560,l:70,h:100},objets:[...v(180,620,5),...v(420,500,4),..._(980,1120,580,60,5),...v(1150,620,6),...v(1920,480,4),...v(2420,480,4),...v(1600,620,4),...v(2600,620,4),[`j`,1350,620],[`j`,1450,620],[`g`,1980,480],[`g`,2480,480],[`f`,500,620,2],[`f`,1200,620,3],[`f`,2100,620,3],[`k`,900,620],...S([460,500],[760,380],[1060,560],[1700,600],[2e3,470],[2500,470]),...C([780,330,0],[1400,560,1],[2200,560,2],[2700,600,3])]},j={id:`bonus`,récit:`Les dessins de Jane ont tous été retrouvés : la clairière secrète s'ouvre, pleine de pièces et de fruits.`,nom:`Clairière des croquis`,sous:`Niveau bonus : pièces et fruits à volonté`,thème:1,bonus:!0,largeur:3e3,hauteur:640,début:[100,480],par:70,solides:[[0,480,700,200],[840,480,400,200],[1480,440,360,240],[2080,480,920,200]],branches:[[300,380,120],[900,360,120],[1520,330,120],[2300,360,140]],pentes:[],lianes:[{x:780,y:120,l:340},{x:1360,y:110,l:340},{x:1960,y:130,l:340}],ressorts:[[2500,466]],caisses:[[500,448,`f`],[1e3,448,`g`],[2200,448,`f`]],points:[[880,480],[1520,440],[2120,480]],ennemis:[],arrivée:{x:2880,y:380,l:70,h:100},objets:[...v(160,440,5),..._(700,840,400,70,5),...v(900,440,6),..._(1230,1480,380,90,8),...v(1540,400,6),..._(1840,2080,380,90,7),...v(2120,440,8),..._(2420,2700,300,100,9),...v(2740,440,4),[`g`,420,340],[`g`,1230,380],[`f`,600,440,3],[`f`,1700,400,3],...S([330,340],[930,320],[1570,290],[2330,320],[2520,250],[2800,440]),...C([1e3,400,0],[1700,260,1],[2250,400,2],[2900,330,3])]},M=[w,T,{id:`tantor`,récit:`Tarzan et Terk retrouvent Tantor, un éléphanteau timide. Les rivières profondes ne lui font pas peur : grimpe sur son dos pour traverser !`,nom:`Sur le dos de Tantor`,sous:`Traverse les rivières à dos d'éléphant`,thème:0,jeune:!0,largeur:5400,hauteur:760,début:[110,560],par:130,eau:612,solides:[[0,560,640,300],[1260,560,500,300],[2380,560,520,300],[3520,560,700,300],[4840,560,560,300]],branches:[[300,470,140],[1420,460,160],[1950,300,130],[2500,330,150],[3040,260,140],[3590,330,260],[4560,400,160]],grimpes:[[3640,330,560]],pentes:[],lianes:[],mobiles:[[650,548,1160,548,90,400,.72,`tantor`],[1770,548,2280,548,90,400,.45,`tantor`],[2910,548,3420,548,90,400,.2,`tantor`],[4230,548,4740,548,90,400,.6,`tantor`]],ressorts:[[2560,546]],caisses:[[500,528,`f`],[1500,528,`c1`],[3800,528,`g`],[5050,528,`f`]],cachettes:[[1620,560,`b`],[2750,560,`g`],[4e3,560,`f`],[5200,560,`c0`]],points:[[1280,560],[2400,560],[3540,560],[4860,560]],ennemis:[[`lémurien`,450,560,300,620],[`singe`,1560,560,1290,1740],[`grenouille`,1400,560,1280,1500],[`lémurien`,2700,560,2400,2880],[`toucan`,3170,430,2950,3400],[`singe`,3900,560,3560,4200],[`sanglier`,5100,560,4880,5380]],figurants:[[`terk`,430,560,1,`Saute sur le dos de Tantor : il va te faire traverser !`,200],[`terk`,2410,560,1,`Plonge (↓) sur son dos : sa trompe te lance très haut !`,220],[`kala`,5120,560,-1,`Tu deviens fort, mon Tarzan. Va jusqu'à la cabane !`,190]],arrivée:{x:5280,y:460,l:70,h:100},objets:[...v(180,520,5),...v(320,430,4,32),...v(700,508,12,40),...v(1290,520,5),...v(1440,420,4,34),...v(1800,508,12,40),...v(2410,520,4),...v(2520,290,4,36),...v(2940,508,12,40),...v(3550,520,4),..._(3620,3860,290,40,6),...v(4260,508,12,40),...v(4600,360,4,34),...v(4880,520,6),[`g`,1500,420],[`g`,3700,290],[`f`,400,520,1],[`f`,1450,420,1],[`f`,2550,290,2],[`f`,3100,220,3],[`f`,4620,360,3],...S([900,470],[1500,390],[2010,260],[3110,220],[3720,290],[4640,360]),...C([2050,260,0],[2570,290,1],[3150,220,2],[3640,290,3])]},D,E,O,{id:`marais`,récit:`La rivière se perd dans un marais brumeux. Les alligators guettent : saute de tronc en tronc sans tomber à l'eau !`,nom:`Le marais`,sous:`Troncs flottants, alligators, corde et liane`,thème:5,largeur:5400,hauteur:760,début:[110,540],par:150,eau:575,solides:[[0,540,700,300],[1010,540,480,300],[2090,540,420,300],[2950,540,380,300],[4010,540,520,300],[4830,540,570,300]],branches:[[330,440,140],[1200,430,150],[2250,430,150],[3050,400,140],[4150,440,150],[5050,430,160]],pentes:[],ressorts:[],grimpes:[],lianes:[{x:4680,y:250,l:300}],cordes:[[2500,2960,390]],mobiles:[[710,548,920,548,100,300,0,`tronc`],[1500,548,1690,548,90,320,0,`tronc`],[1770,548,1960,548,90,320,.5,`tronc`],[3340,548,3480,548,100,300,0,`tronc`],[3520,548,3660,548,100,300,.5,`tronc`],[3700,548,3840,548,100,300,0,`tronc`]],caisses:[[500,508,`f`],[1300,508,`c0`],[4300,508,`g`]],cachettes:[[620,540,`b`],[2400,540,`g`],[3200,540,`f`],[5200,540,`c3`]],points:[[1030,540],[2110,540],[2970,540],[4030,540],[4850,540]],ennemis:[[`serpent`,450,540,330,650],[`grenouille`,1250,540,1030,1470],[`alligator`,860,587,720,1e3],[`alligator`,1700,587,1500,2070],[`singe`,2330,540,2110,2490],[`alligator`,2720,587,2520,2940],[`toucan`,3150,400,2970,3320],[`alligator`,3500,587,3340,3990],[`aigle`,3700,380,3400,3950],[`serpent`,4300,540,4030,4520],[`alligator`,4680,587,4540,4820],[`sanglier`,5100,540,4850,5380]],figurants:[[`terk`,430,540,1,`Les troncs flottent : attends qu'ils arrivent au bord, puis saute !`,200],[`terk`,2500,540,1,`Saute vers la corde, puis avance à la force des bras. Les alligators ne l'atteignent pas.`,230]],arrivée:{x:5280,y:440,l:70,h:100},objets:[...v(160,500,5),...v(350,400,4,32),...v(730,508,6,34),...v(1040,500,6),...v(1220,390,4,34),...v(1520,508,5,36),...v(1790,508,5,36),...v(2120,500,5),...v(2270,390,4,34),...v(2520,350,12,36),...v(2980,500,4),...v(3070,360,4,32),...v(3360,508,4,36),...v(3540,508,4,36),...v(3720,508,4,36),...v(4040,500,6),...v(4170,400,4,34),..._(4560,4800,330,60,7),...v(4860,500,5),...v(5070,390,4,34),[`g`,1230,390],[`g`,4200,400],[`f`,380,400,1],[`f`,2300,390,2],[`f`,3100,360,2],[`f`,5100,390,3],[`j`,2e3,500],[`k`,4250,500],...S([740,450],[1240,380],[2e3,470],[2800,330],[3600,470],[5080,380]),...C([1700,480,0],[3070,350,1],[4170,390,2],[4700,320,3])]},{id:`descente`,récit:`Du haut de la falaise, des lianes tendues plongent vers la vallée. Cours jusqu'au bord, accroche-toi et laisse-toi glisser !`,nom:`La descente`,sous:`Tyroliennes et descentes vertigineuses`,thème:1,largeur:6e3,hauteur:1100,début:[110,260],par:140,solides:[[0,260,540,900],[1300,560,520,700],[2650,760,560,500],[4050,860,560,400],[5400,940,600,300]],branches:[[200,150,140],[1400,400,160],[2800,600,150],[4200,700,150]],tyroliennes:[[500,215,1290,520],[1800,520,2660,720],[3180,720,4040,815],[4600,820,5390,900]],pentes:[],lianes:[],grimpes:[],cordes:[],ressorts:[[1450,546],[2750,746],[4150,846]],caisses:[[450,228,`f`],[1700,528,`g`],[3e3,728,`f`],[4500,828,`g`]],cachettes:[[400,260,`b`],[1650,560,`g`],[2900,760,`b`],[4500,860,`f`],[5700,940,`b`]],points:[[1320,560],[2670,760],[4070,860],[5420,940]],ennemis:[[`singe`,420,260,300,520],[`grenouille`,1600,560,1320,1790],[`lémurien`,1700,560,1500,1800],[`sanglier`,2950,760,2680,3190],[`serpent`,2800,760,2670,2900],[`singe`,4400,860,4070,4590],[`toucan`,4300,760,4070,4590],[`singe`,5600,940,5420,5980],[`rhino`,5800,940,5500,5990]],figurants:[[`terk`,300,260,1,`Cours jusqu'au bord : tu t'accroches tout seul au câble ! ← → freine ou accélère, Espace lâche.`,240]],arrivée:{x:5890,y:840,l:70,h:100},objets:[...v(130,220,4),...v(210,110,4,32),...x(500,215,1290,520,10),...v(1330,520,5),...v(1420,360,4,34),...x(1800,520,2660,720,10),...v(2680,720,5),...v(2820,560,4,34),...x(3180,720,4040,815,10),...v(4080,820,5),...v(4220,660,4,34),...x(4600,820,5390,900,10),...v(5430,900,6),[`g`,1500,360],[`g`,4330,660],[`f`,350,220,1],[`f`,1460,360,2],[`f`,2850,560,2],[`f`,4250,660,3],[`f`,5500,900,3],[`k`,600,190],...S([400,215],[1480,360],[2250,641],[2940,560],[3600,792],[5e3,876]),...C([270,110,0],[1530,360,1],[2860,560,2],[4270,660,3])]},{id:`jane`,récit:`Des explorateurs ont installé leur camp dans la jungle. Les babouins en profitent pour tout saccager ! Tarzan y découvre Jane et son père.`,nom:`Le camp de Jane`,sous:`Babouins, tentes élastiques et croquis éparpillés`,thème:4,largeur:5200,hauteur:780,début:[110,640],par:150,solides:[[0,640,1500,300],[1620,640,1e3,300],[2740,640,2460,300],[520,592,48,48],[568,544,48,96],[1100,592,56,48],[2e3,592,48,48],[2048,544,48,96],[3300,592,56,48],[4e3,560,60,80]],branches:[[300,540,150],[900,540,160],[2300,540,150],[3e3,540,170],[3600,540,160],[4400,540,170],[650,420,170],[1800,420,170],[3100,420,170],[4150,420,170]],pentes:[],lianes:[],grimpes:[],cordes:[],ressorts:[[700,626,`tente`],[1850,626,`tente`],[3150,626,`tente`],[4200,626,`tente`]],caisses:[[800,608,`f`],[1400,608,`g`],[2500,608,`f`],[3700,608,`g`],[4800,608,`f`]],cachettes:[[620,640,`b`],[1300,640,`g`],[2600,640,`b`],[3900,640,`f`],[4900,640,`b`]],points:[[1010,640],[1640,640],[2760,640],[3980,640]],ennemis:[[`singe`,400,640,200,500],[`singe`,950,640,700,1090],[`lémurien`,1300,640,1160,1480],[`singe`,1900,640,1700,1990],[`singe`,2300,640,2110,2600],[`serpent`,2900,640,2760,3290],[`singe`,3450,640,3360,3990],[`lémurien`,3700,640,3360,3990],[`aigle`,4300,480,4100,4500],[`singe`,4600,640,4220,4980],[`grenouille`,4850,640,4700,5100]],figurants:[[`terk`,250,640,1,`Les tentes sont élastiques : rebondis dessus pour atteindre les croquis de Jane !`,230],[`porter`,1350,640,-1,`Mes notes ! Mes instruments ! Ces singes ont tout bouleversé…`,230],[`jane`,3420,640,-1,`Tu nous as sauvés des babouins ! Comment fais-tu pour grimper ainsi ?`,240]],arrivée:{x:5080,y:540,l:70,h:100},objets:[...v(160,600,5),...v(320,500,4,32),...v(660,380,4,36),...v(930,500,4,36),...v(1150,600,6),...v(1660,600,6),...v(1820,380,4,36),...v(2120,600,6),...v(2320,500,4,32),...v(2780,600,6),...v(3020,500,4,36),...v(3120,380,4,36),...v(3620,500,4,36),...v(4e3,520,2),...v(4170,380,4,36),...v(4420,500,4,36),...v(4600,600,6),[`g`,700,380],[`g`,3150,380],[`f`,340,500,1],[`f`,1850,380,2],[`f`,3650,500,2],[`f`,4250,380,3],[`j`,1280,600],[`k`,2200,600],...S([360,500],[960,500],[2360,500],[3060,500],[3650,500],[4450,500]),...C([720,380,0],[1870,380,1],[3190,380,2],[4240,380,3])]},k,{id:`captifs`,récit:`Clayton a capturé des gorilles pour les emmener loin de la jungle. À la faveur de la nuit, Tarzan se glisse dans son camp pour briser les cages.`,nom:`Les captifs`,sous:`Brise les 4 cages avant l'aube`,thème:6,largeur:5200,hauteur:820,début:[110,700],par:170,solides:[[0,700,1e3,300],[1100,700,900,300],[2100,700,1100,300],[3300,700,900,300],[4300,700,900,300],[2320,520,460,40],[1560,664,44,36],[3e3,664,44,36]],branches:[[450,590,150],[2040,580,120],[2200,520,125],[3e3,520,150],[3600,560,160],[4500,580,150]],grimpes:[[2260,520,700]],pentes:[],lianes:[],cordes:[],ressorts:[[800,686],[3850,686]],cages:[[1500,700,`kala`],[2550,520,`terk`],[3560,700,`gorille`],[4680,700,`gorille`]],caisses:[[300,668,`f`],[1250,668,`g`],[3400,668,`f`],[4400,668,`f`]],cachettes:[[700,700,`b`],[1900,700,`g`],[2900,700,`f`],[4100,700,`b`]],points:[[1120,700],[2120,700],[3320,700],[4320,700]],ennemis:[[`chasseur`,700,700,560,960],[`chasseur`,1250,700,1120,1420],[`toucan`,1800,560,1550,2e3],[`chasseur`,2500,700,2400,2760],[`rhino`,2900,700,2800,3150],[`chasseur`,3400,700,3330,3500],[`chasseur`,3900,700,3700,4150],[`grenouille`,4e3,700,3850,4180],[`chasseur`,4500,700,4380,4640],[`rhino`,4900,700,4800,5150]],figurants:[[`terk`,300,700,1,`Les gardes dorment mal : lance des fruits, ou plonge (↓) à côté d'une cage pour la briser !`,230],[`kala`,1620,700,-1,`Merci, mon Tarzan ! Libère aussi les autres.`,210]],arrivée:{x:5090,y:600,l:70,h:100},objets:[...v(160,660,5),...v(470,550,4,34),...v(1130,660,5),...v(1650,660,6),...v(2050,540,3,34),..._(2200,2330,480,50,4),...v(2340,480,8,36),...v(2130,660,5),...v(2830,660,4),...v(3020,480,4,34),...v(3340,660,5),...v(3620,520,4,36),...v(4330,660,5),...v(4520,540,4,34),...v(4800,660,5),[`j`,600,660],[`j`,2100,660],[`j`,3320,660],[`g`,2500,480],[`g`,3650,520],[`f`,350,660,1],[`f`,2400,480,2],[`f`,3050,480,3],[`f`,4550,540,3],[`k`,1e3,660],...S([480,550],[1180,640],[2060,540],[2600,480],[3050,480],[4550,540]),...C([2330,470,0],[2990,620,1],[3650,510,2],[4900,620,3])]},A,j],ee=M.length,te=e=>M.findIndex(t=>t.id===e),N=[`T`,`A`,`R`,`Z`,`A`,`N`],P={w:22,h:44,g:.55,gChute:.72,vmax:14,marche:4.1,accSol:.55,accAir:.38,frein:.7,saut:11.6,coupe:.5,coyote:7,tampon:8,rebond:7,rebondSaut:11,ressort:16.5,inv:100,pvMax:5,glisseAcc:.42,glisseMax:9,tir:8.5,tirCd:16,slamV:15,lianePomp:65e-5,lianeMax:1.35,lianeCd:16,mortT:80},ne={singe:{w:30,h:34,pv:2,v:1.1,points:100},lémurien:{w:26,h:26,pv:1,v:1.4,points:100},serpent:{w:32,h:16,pv:1,v:.7,points:100},oiseau:{w:28,h:20,pv:1,v:1.6,points:150},aigle:{w:34,h:22,pv:2,v:1.8,points:250},sanglier:{w:44,h:28,pv:3,v:.9,points:250},croco:{w:74,h:24,pv:3,v:1.3,points:300},panthère:{w:76,h:42,pv:8,v:1.5,points:2e3},grenouille:{w:22,h:16,pv:1,v:2.2,points:80},toucan:{w:30,h:20,pv:1,v:1.5,points:150},rhino:{w:64,h:40,pv:6,v:.8,points:500},chasseur:{w:24,h:46,pv:4,v:1,points:400},clayton:{w:28,h:50,pv:14,v:1.2,points:5e3},alligator:{w:76,h:24,pv:3,v:1,points:350}},re=e=>e>0?1:e<0?-1:0,ie=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,ae=[7,5,4],oe=[.85,1,1.2];function se(e,t={}){let n=M[e],r=t.diff??1,i=n.jeune?36:44,a=ae[r],o={niv:e,t:0,statut:`jeu`,largeur:n.largeur,hauteur:n.hauteur,x:n.début[0],y:n.début[1]-i,w:P.w,h:i,diff:r,pvMax:a,jeune:!!n.jeune,bonus:!!n.bonus,puissance:0,couteau:!1,coupT:0,conseil:null,vus:{},vx:0,vy:0,face:1,sol:!1,état:`air`,pente:null,sautPrev:!1,tirPrev:!1,bas:!1,anim:{saut:-999,atterri:-999,vAtterri:0,lancer:-999,typeLancer:`fruit`,touché:-999,impact:-999},liane:-1,θ:0,ω:0,ℓ:0,lianeCd:0,pv:a,vies:3,fruits:6,pièces:t.pièces||0,bananes:0,score:0,lettres:0,croquis:0,ennemisTués:0,inv:0,tirCd:0,coyote:0,tampon:0,slam:!1,dropT:0,mortT:0,morts:0,étoiles:0,point:{x:n.début[0],y:n.début[1]},ev:[],solides:n.solides.map(([e,t,n,r])=>({x:e,y:t,w:n,h:r})),branches:n.branches.map(([e,t,n])=>({x:e,y:t,w:n})),pentes:n.pentes.map(([e,t,n,r,i=0])=>{let a=(r-t)/(n-e),o=a>=.33,s=o?0:16;return{x0:e,y0:t,x1:n,y1:r,g:a,glisse:o,x0c:e-s,x1c:n+s,chaîne:i}}),cachettes:(n.cachettes||[]).map(([e,t,n])=>({x:e,y:t,contenu:n,ouverte:!1})),eau:n.eau??null,tyroliennes:(n.tyroliennes||[]).map(([e,t,n,r])=>({x0:e,y0:t,x1:n,y1:r,L:Math.hypot(n-e,r-t)})),tyro:-1,tyroCd:0,tyroV:0,tyroU:0,mobiles:(n.mobiles||[]).map(([e,t,n,r,i,a,o=0,s=`tronc`])=>({x0:e,y0:t,x1:n,y1:r,w:i,période:a,phase:o,type:s,x:e,y:t,dx:0,dy:0,trompe:0})),surMobile:-1,cages:(n.cages||[]).map(([e,t,n])=>({x:e,y:t-46,w:40,h:46,qui:n,pv:3,vivant:!0,inv:0,libéré:-999})),libérés:0,figurants:(n.figurants||[]).map(([e,t,n,r=1,i=``,a=170])=>({type:e,x:t,y:n,face:r,txt:i,rayon:a,dit:!1})),nage:!!n.nage,lances:0,projE:[],grimpe:-1,grimpeCd:0,grimpes:(n.grimpes||[]).map(([e,t,n])=>({x:e,y0:t,y1:n})),corde:-1,cordeCd:0,cordes:(n.cordes||[]).map(([e,t,n])=>({x0:e,x1:t,y:n})),horde:n.poursuite?{x:n.poursuite.x0,v:n.poursuite.v}:null,lianes:n.lianes.map(e=>({...e})),ressorts:n.ressorts.map(([e,t,n])=>({x:e,y:t,w:36,h:14,t:0,v:n})),caisses:n.caisses.map(([e,t,n])=>({x:e,y:t,w:32,h:32,contenu:n,vivant:!0})),points:n.points.map(([e,t])=>({x:e,y:t,actif:!1})),objets:n.objets.map(([e,t,n,r])=>({t:e,x:t,y:n,i:r??0,pris:!1,init:!0})),bananesInit:0,ennemis:n.ennemis.map(([e,t,n,r,i])=>ce(e,t,n,r,i)),proj:[],portes:[],boss:null,durs:[],arrivée:{...n.arrivée},arène:n.arène||null,stats:{lettresTot:6,croquisTot:4,bananesTot:n.objets.filter(e=>e[0]===`b`).length,captifsTot:(n.cages||[]).length,cachettesTot:(n.cachettes||[]).length}};if(n.boss){let e=ce(n.boss.type||`panthère`,n.boss.x,n.boss.y,n.boss.x0,n.boss.x1);e.boss=!0,o.ennemis.push(e),o.boss=e}return le(o),o}function ce(e,t,n,r,i){let a=ne[e];return{pvMax:a.pv,cd:0,type:e,x:t-a.w/2,y:n-a.h,w:a.w,h:a.h,y0:n-a.h,x0:r,x1:i,vx:0,dir:-1,pv:a.pv,vivant:!0,mortT:0,étourdi:0,t:Math.floor(t)%60,état:`rôde`,ét:0,vy:0,inv:0}}function le(e){e.durs.length=0;for(let t of e.solides)e.durs.push(t);for(let t of e.caisses)t.vivant&&e.durs.push(t);for(let t of e.portes)e.durs.push(t);for(let t of e.cages)t.vivant&&e.durs.push(t)}var ue=(e,t)=>e.y0+(e.y1-e.y0)*(Math.max(e.x0,Math.min(e.x1,t))-e.x0)/(e.x1-e.x0);function F(e){e.statut===`jeu`&&(e.statut=`mort`,e.mortT=0,e.vy=-9,e.vx=0,e.liane=-1,e.tyro=-1,e.corde=-1,e.grimpe=-1,e.surMobile=-1,e.état=`air`,e.pente=null,e.slam=!1,e.vies--,e.morts++,e.ev.push(`mort`))}function I(e,t){e.inv>0||e.statut!==`jeu`||(e.pv--,e.inv=P.inv,e.ev.push(`touché`),e.liane>=0&&(e.liane=-1,e.lianeCd=P.lianeCd,e.état=`air`),e.tyro>=0&&(e.tyro=-1,e.tyroCd=24,e.état=`air`),e.pente=null,e.slam=!1,e.vx=(e.x+P.w/2<t?-1:1)*4.5,e.vy=-6,e.sol=!1,e.état=`air`,e.pv<=0&&F(e))}function de(e,t){switch(t.pris=!0,t.t){case`b`:e.pièces++,e.bananes++,t.init&&e.bananesInit++,e.score+=10,e.ev.push(`pièce`),e.pièces%100==0&&(e.vies++,e.ev.push(`vie`));break;case`f`:e.fruits=Math.min(20,e.fruits+3),e.puissance=Math.max(e.puissance,t.i||0),e.score+=5,e.ev.push(`fruit`);break;case`k`:e.couteau=!0,e.score+=100,e.ev.push(`couteau`);break;case`j`:e.lances=Math.min(9,e.lances+4),e.score+=100,e.ev.push(`couteau`);break;case`g`:e.pv<e.pvMax?(e.pv++,e.ev.push(`soin`)):e.score+=50,e.ev.push(`banane`);break;case`L`:e.lettres|=1<<t.i,e.score+=500,e.ev.push(`lettre`),e.lettres===63&&(e.vies++,e.ev.push(`vie`),e.ev.push(`mot`));break;case`c`:e.croquis|=1<<t.i,e.score+=1e3,e.ev.push(`croquis`);break}}function L(e,t){if(!t.vivant)return;t.vivant=!1,e.ev.push(`caisse`),le(e);let n=t.x+t.w/2,r=t.y+t.h/2,i=(t,i=0)=>e.objets.push({t,x:n,y:r-6,i,pris:!1});if(t.contenu===`b`)for(let t=-1;t<=1;t++)e.objets.push({t:`b`,x:n+t*22,y:r-8-(t===0?14:0),i:0,pris:!1});else t.contenu===`f`?i(`f`):t.contenu===`g`?i(`g`):t.contenu[0]===`c`&&i(`c`,Number(t.contenu[1]))}function fe(e,t){e.x+=t,e.x<0&&(e.x=0,e.vx=0),e.x>e.largeur-P.w&&(e.x=e.largeur-P.w,e.vx=0);for(let n of e.durs)if(e.x<n.x+n.w&&e.x+P.w>n.x&&e.y<n.y+n.h&&e.y+e.h>n.y){let r=e.y+e.h-n.y;if(r>0&&r<=9&&e.vy>=0){e.y=n.y-e.h,e.sol=!0;continue}if(t>0)e.x=n.x-P.w;else if(t<0)e.x=n.x+n.w;else continue;e.vx=0}}function pe(e,t){let n=e.y+e.h;e.y+=t,e.sol=!1;for(let n of e.durs)e.x<n.x+n.w&&e.x+P.w>n.x&&e.y<n.y+n.h&&e.y+e.h>n.y&&(t>0?(e.y=n.y-e.h,e.sol=!0):t<0&&(e.y=n.y+n.h,e.vy=0));if(t>=0&&e.dropT<=0){for(let t of e.branches)e.x+P.w>t.x+3&&e.x<t.x+t.w-3&&n<=t.y+1&&e.y+e.h>=t.y&&(e.y=t.y-e.h,e.sol=!0);for(let t=0;t<e.mobiles.length;t++){let r=e.mobiles[t];e.x+P.w>r.x+3&&e.x<r.x+r.w-3&&n<=r.y+1+Math.max(0,-r.dy)&&e.y+e.h>=r.y&&(e.y=r.y-e.h,e.sol=!0,e.surMobile=t)}}e.sol&&t>0&&(e.vy=0)}function me(e,t,n){let r=e.y+e.h,i=null,a=1e9;for(let o of e.pentes){if(t<o.x0c||t>o.x1c)continue;let s=ue(o,t),c=Math.abs(r-s);n?c<26&&c<a&&(a=c,i=o):r>=s&&r-e.vy<=ue(o,t-e.vx)+8&&c<a&&(a=c,i=o)}return i}function R(e,t,n,r){e.pente=t,e.y=ue(t,n)-e.h,e.sol=!0,e.vy=0,e.slam=!1,r&&t.glisse&&e.ev.push(`glisse`)}function he(e,t){let n=e.x+P.w/2;if(e.pente){let r=e.pente;if(t){e.pente=null;return}if(n<r.x0c||n>r.x1c){e.pente=null;let t=me(e,n,!0);if(t){R(e,t,n,!r.glisse);return}r.glisse&&n>r.x1c&&(e.vy=r.g*e.vx);return}e.y=ue(r,n)-e.h,e.sol=!0,e.vy=0;return}if(e.vy<0)return;let r=me(e,n,!1);r&&R(e,r,n,!0)}function z(e,t){if(e.ev.length=0,e.statut===`gagné`||e.statut===`perdu`)return e;e.t++;let n=e.vy,r=t.saut&&!e.sautPrev,i=t.tir&&!e.tirPrev;if(e.sautPrev=!!t.saut,e.tirPrev=!!t.tir,e.statut===`mort`)return je(e),Ne(e),Ie(e),He(e),Re(e),e;e.inv>0&&e.inv--,e.tirCd>0&&e.tirCd--,e.lianeCd>0&&e.lianeCd--,e.cordeCd>0&&e.cordeCd--,e.grimpeCd>0&&e.grimpeCd--,e.dropT>0&&e.dropT--,e.tyroCd>0&&e.tyroCd--,e.conseil&&e.t-e.conseil.t0>330&&(e.conseil=null),xe(e);let a=!!t.droite-+!!t.gauche;if(a&&(e.face=a),e.liane>=0?ke(e,t,a,r):e.tyro>=0?Se(e,t,a,r):e.corde>=0?Ee(e,t,a,r):e.grimpe>=0?De(e,t,a,r):e.nage?Oe(e,t,a):be(e,t,a,r),e.coupT>0&&e.coupT--,i&&e.tirCd===0&&e.statut===`jeu`){let n=e.couteau&&e.liane<0?Pe(e):null;if(n)e.tirCd=20,e.coupT=12,e.ev.push(`couteau_coup`),Fe(e,n,2);else if(e.lances>0&&e.liane<0)e.lances--,e.tirCd=22,e.ev.push(`lancer`),e.proj.push({x:e.x+P.w/2+e.face*16,y:e.y+16,vx:e.face*11,vy:0,g:0,vivant:!0,t:0,dmg:3,lance:!0,perce:2,touchés:[]});else if(e.fruits>0){e.fruits--,e.tirCd=P.tirCd,e.ev.push(`lancer`);let n=!!t.bas&&e.sol,r=e.puissance>=3?3:e.puissance>=2?2:1;e.proj.push({x:e.x+P.w/2+e.face*14,y:e.y+(n?e.h-14:14),vx:e.face*(n?P.tir+2:P.tir)+(e.liane<0?e.vx*.3:0),vy:n?0:-1.2,g:n?.04:.22,vivant:!0,t:0,dmg:r,niv:e.puissance})}}return ye(e),we(e),ve(e),e.y>e.hauteur+80&&(F(e),e.ev.push(`chute`)),e.eau!==null&&e.statut===`jeu`&&e.y+e.h>e.eau+6&&(e.ev.push(`plouf`),F(e)),Me(e),Ne(e),Ie(e),He(e),Re(e),Ue(e),ge(e,n),e}function ge(e,t){let n=e.anim;for(let r of e.ev)r===`saut`?n.saut=e.t:r===`atterrit`?(n.atterri=e.t,n.vAtterri=t):r===`lancer`?(n.lancer=e.t,n.typeLancer=e.proj.length&&e.proj[e.proj.length-1].lance?`lance`:`fruit`):r===`couteau_coup`?(n.lancer=e.t,n.typeLancer=`couteau`):r===`touché`?n.touché=e.t:r===`impact`&&(n.impact=e.t)}var _e={liane:`Penche-toi dans le sens du balancier pour prendre de l'élan, puis saute pour lâcher la liane !`,glisse:`Sur un tronc, tu glisses tout seul : saute avant le bout pour aller plus loin !`,caisse:`Un plongeon (↓ en l'air) ou un fruit casse les caisses.`,touché:`Écrase les ennemis en leur sautant dessus, ou lance-leur des fruits (X).`,couteau:`Avec le couteau, appuie sur X tout près d’un ennemi pour le trancher.`,porte:`La panthère charge ! Esquive-la en sautant et vise-la avec tes fruits.`,point:`Bien joué ! Si tu tombes, tu repartiras de ce totem.`,tyro:`Tu glisses de plus en plus vite ! ← → freine ou accélère, Espace te lâche avec de l'élan.`};function ve(e){let t=e.horde;!t||e.statut!==`jeu`||(t.x+=t.v*[.9,1,1.1][e.diff],e.x+P.w*.5<t.x&&(e.ev.push(`horde`),F(e)))}function ye(e){if(!(e.diff>=2)){e.nage&&!e.vus.nage&&e.t>40&&(e.vus.nage=!0,e.conseil={txt:`Nage avec ← → · Espace pour monter, ↓ pour descendre. Évite les crocodiles !`,t0:e.t}),e.horde&&!e.vus.course&&e.t>40&&(e.vus.course=!0,e.conseil={txt:`Le troupeau arrive ! Cours sans t'arrêter et saute les obstacles !`,t0:e.t});for(let t of e.ev){let n=t===`plongeon`||t===`impact`?`caisse`:t;if(_e[n]&&!e.vus[n]&&(n!==`point`||e.t>300)){e.vus[n]=!0,e.conseil={txt:_e[n],t0:e.t};break}}}}function be(e,t,n,r){let i=!e.sol;e.coyote>0&&e.coyote--,r?e.tampon=P.tampon:e.tampon>0&&e.tampon--,e.sol&&!(e.pente&&e.pente.glisse)&&(e.coyote=P.coyote);let a=!!e.pente,o=a&&e.pente.glisse;if(t.bas&&e.sol&&!o&&e.branches.some(t=>e.x+P.w>t.x&&e.x<t.x+t.w&&Math.abs(e.y+e.h-t.y)<2)&&(e.dropT=12,e.sol=!1,e.y+=2),t.bas&&!e.sol&&!e.slam&&e.vy>-3&&(e.slam=!0,e.vy=P.slamV,e.vx=0,e.ev.push(`plongeon`)),o)e.vx+=e.pente.g*P.glisseAcc+n*.12,e.vx=Math.max(-P.glisseMax,Math.min(P.glisseMax,e.vx)),e.état=`glisse`;else if(!e.slam){let t=e.sol?P.accSol:P.accAir;n?(re(e.vx)===n?Math.abs(e.vx):0)<P.marche?(e.vx+=n*t,re(e.vx)===n&&Math.abs(e.vx)>P.marche&&(e.vx=n*P.marche)):e.vx-=n*(e.sol?.3:.04):e.sol?e.vx=Math.abs(e.vx)<=P.frein?0:e.vx-re(e.vx)*P.frein:e.vx-=re(e.vx)*Math.min(Math.abs(e.vx),.03)}let s=!1;if(e.tampon>0&&(e.sol||e.coyote>0||a)&&!e.slam&&(s=!0,e.vy=-P.saut,e.sol=!1,e.tampon=0,e.coyote=0,e.ev.push(`saut`),e.sautT=0),e.sautT!==void 0&&(e.sautT++,!t.saut&&e.vy<-4&&e.sautT>5?(e.vy*=P.coupe,e.sautT=void 0):e.vy>=0&&(e.sautT=void 0)),(!a||s)&&(e.vy=Math.min(P.vmax,e.vy+(e.vy>0?P.gChute:P.g))),e.slam&&(e.vy=P.slamV),fe(e,a&&!o&&e.vx*e.pente.g<0?e.vx*(1-.28*Math.min(1,Math.abs(e.pente.g))):e.vx),a&&!s)he(e,!1);else{s&&he(e,!0);let t=!e.sol;pe(e,e.vy),he(e,!1),e.sol&&t&&i&&e.vy}if(e.sol&&i&&(e.ev.push(`atterrit`),e.slam&&(e.slam=!1,Ae(e))),e.slam&&e.sol&&(e.slam=!1,Ae(e)),e.état=e.pente&&e.pente.glisse?`glisse`:e.sol?Math.abs(e.vx)>.4?`court`:`repos`:`air`,!e.sol&&e.lianeCd===0&&!e.slam&&e.statut===`jeu`){let t=e.x+P.w/2,n=e.y+8;for(let r=0;r<e.lianes.length;r++){let i=e.lianes[r],a=t-i.x,o=n-i.y;if(Math.abs(a)<24&&o>i.l*.4&&o<i.l+16){e.liane=r,e.ℓ=Math.max(i.l*.5,Math.min(i.l,Math.hypot(a,o))),e.θ=Math.atan2(a,o),e.ω=(e.vx*Math.cos(e.θ)-e.vy*Math.sin(e.θ))/e.ℓ,e.ω=Math.max(-.06,Math.min(.06,e.ω)),e.état=`liane`,e.vx=e.vy=0,e.ev.push(`liane`);break}}if(e.liane<0&&e.tyroCd===0){let t=e.x+P.w/2,n=e.y+4;for(let r=0;r<e.tyroliennes.length;r++){let i=e.tyroliennes[r],a=Math.min(i.x0,i.x1),o=Math.max(i.x0,i.x1);if(t<a||t>o)continue;let s=i.y0+(i.y1-i.y0)*(t-i.x0)/(i.x1-i.x0);if(Math.abs(n-s)<17&&e.vy>-4){e.tyro=r,e.tyroU=Math.hypot(t-i.x0,s-i.y0),e.tyroV=Math.max(2.6,Math.abs(e.vx)*.8),e.vx=e.vy=0,e.état=`tyro`,e.ev.push(`tyro`);break}}}if(e.liane<0&&e.tyro<0&&e.grimpeCd===0){let t=e.x+P.w/2;for(let n=0;n<e.grimpes.length;n++){let r=e.grimpes[n];if(Math.abs(t-r.x)<16&&e.y+e.h>r.y0+12&&e.y<r.y1-10){e.grimpe=n,e.x=r.x-P.w/2,e.vx=e.vy=0,e.état=`grimpe`,e.ev.push(`liane`);break}}}if(e.liane<0&&e.tyro<0&&e.cordeCd===0){let t=e.x+P.w/2,n=e.y+4;for(let r=0;r<e.cordes.length;r++){let i=e.cordes[r];if(t>=i.x0&&t<=i.x1&&Math.abs(n-i.y)<14&&e.vy>-3){e.corde=r,e.vx=e.vy=0,e.y=i.y-6,e.état=`corde`,e.ev.push(`liane`);break}}}}}function xe(e){for(let t of e.mobiles){let n=t.x,r=t.y,i=.5-.5*Math.cos((e.t+t.phase*t.période)/t.période*2*Math.PI);t.x=t.x0+(t.x1-t.x0)*i,t.y=t.y0+(t.y1-t.y0)*i,t.dx=t.x-n,t.dy=t.y-r,t.trompe>0&&t.trompe--}if(e.surMobile<0)return;let t=e.mobiles[e.surMobile];e.statut===`jeu`&&e.sol&&e.liane<0&&e.corde<0&&e.grimpe<0&&e.tyro<0&&e.x+P.w>t.x-t.dx+3&&e.x<t.x-t.dx+t.w-3&&Math.abs(e.y+e.h-(t.y-t.dy))<4?(fe(e,t.dx),e.y=t.y-e.h,e.sol=!0):e.surMobile=-1}function Se(e,t,n,r){let i=e.tyroliennes[e.tyro],a=(i.x1-i.x0)/i.L,o=(i.y1-i.y0)/i.L;e.tyroV=Math.min(9,e.tyroV+.3*Math.max(.05,o)+(n===(a>0?1:-1)?.04:n?-.07:0)),e.tyroV=Math.max(1.4,e.tyroV*.9985),e.tyroU+=e.tyroV;let s=e.tyroU>=i.L,c=Math.min(e.tyroU,i.L);e.x=i.x0+a*c-P.w/2,e.y=i.y0+o*c-6,e.vx=a*e.tyroV,e.vy=o*e.tyroV,e.face=a>=0?1:-1,e.état=`tyro`,e.sol=!1,(r||t.bas||s)&&(e.vx=a*e.tyroV,e.vy=o*e.tyroV-(r?5.5:0),e.tyro=-1,e.tyroCd=14,e.état=`air`,e.ev.push(r?`saut`:`lâche`),e.vy=Math.max(-P.vmax,Math.min(P.vmax,e.vy)))}var Ce={kala:`Kala`,terk:`Terk`,tantor:`Tantor`,jane:`Jane`,porter:`Professeur Porter`,clayton:`Clayton`};function we(e){if(e.statut!==`jeu`)return;let t=e.x+P.w/2;for(let n of e.figurants)n.dit||!n.txt||Math.abs(t-n.x)>n.rayon||n.type===`terk`&&e.diff>=2||(n.dit=!0,e.conseil={txt:n.txt,t0:e.t,qui:Ce[n.type]||``},e.ev.push(`parle`))}function Te(e,t,n=1){!t.vivant||t.inv>0||(t.pv-=n,t.inv=8,e.ev.push(`caisse`),t.pv<=0&&(t.vivant=!1,t.libéré=e.t,e.libérés++,e.score+=1e3,e.ev.push(`libère`),le(e)))}function Ee(e,t,n,r){let i=e.cordes[e.corde];e.vx=n*2.6,e.vy=0,e.x=Math.max(i.x0-P.w/2,Math.min(i.x1-P.w/2,e.x+e.vx)),e.y=i.y-6,e.état=`corde`,(r||t.bas)&&(e.corde=-1,e.cordeCd=14,e.état=`air`,e.sol=!1,r?(e.vy=-8.5,e.vx=n*P.marche,e.ev.push(`saut`)):e.vy=1)}function De(e,t,n,r){let i=e.grimpes[e.grimpe];if(e.x=i.x-P.w/2,e.vx=0,e.vy=0,e.sol=!1,e.état=`grimpe`,r&&n){e.grimpe=-1,e.grimpeCd=18,e.vx=n*4.2,e.vy=-8.5,e.face=n,e.état=`air`,e.ev.push(`saut`);return}if(t.saut?e.y-=2.6:t.bas&&(e.y+=2.8),e.y+e.h*.5<i.y0){e.y=i.y0-e.h,e.grimpe=-1,e.grimpeCd=14,e.état=`repos`,e.ev.push(`atterrit`);return}e.y+e.h>i.y1+2&&(e.grimpe=-1,e.grimpeCd=14,e.état=`air`)}function Oe(e,t,n){let r=(t.saut?-1:0)+ +!!t.bas;e.vx+=n*.32,e.vy+=r*.32+(r===0?.03:0),e.vx*=.93,e.vy*=.93,e.vx=Math.max(-3.8,Math.min(3.8,e.vx)),e.vy=Math.max(-3.8,Math.min(3.8,e.vy)),e.sol=!1,e.pente=null,e.slam=!1,fe(e,e.vx),pe(e,e.vy),e.état=`nage`}function ke(e,t,n,r){let i=e.lianes[e.liane];e.ω+=-(P.g/e.ℓ)*Math.sin(e.θ),n&&(re(e.ω)===n||Math.abs(e.ω)<.012)&&(e.ω+=n*P.lianePomp),e.ω*=.9996,e.θ+=e.ω,Math.abs(e.θ)>P.lianeMax&&(e.θ=re(e.θ)*P.lianeMax,e.ω*=.5),e.x=i.x+e.ℓ*Math.sin(e.θ)-P.w/2,e.y=i.y+e.ℓ*Math.cos(e.θ)-8,e.face=re(e.ω)||e.face,e.état=`liane`,(r||t.bas)&&(e.vx=e.ℓ*e.ω*Math.cos(e.θ),e.vy=-e.ℓ*e.ω*Math.sin(e.θ)-(r?3:0),e.liane=-1,e.lianeCd=P.lianeCd,e.état=`air`,e.ev.push(r?`saut`:`lâche`),e.sol=!1,e.vx=Math.max(-12,Math.min(12,e.vx)),e.vy=Math.max(-P.vmax,Math.min(P.vmax,e.vy)))}function Ae(e){e.ev.push(`impact`);let t=e.x+P.w/2,n=e.y+e.h;for(let r of e.cachettes)if(!r.ouverte&&Math.abs(r.x-t)<50&&Math.abs(r.y-n)<30){r.ouverte=!0,e.ev.push(`cachette`),e.score+=50;let t=r.contenu[0]===`c`?`c`:r.contenu,n=t===`b`?5:t===`g`?2:1;for(let i=0;i<n;i++)e.objets.push({t,x:r.x+(i-(n-1)/2)*20,y:r.y-30-i%2*14,i:t===`c`?Number(r.contenu[1]):t===`f`?2:0,pris:!1})}for(let r of e.caisses)r.vivant&&Math.abs(r.x+r.w/2-t)<60&&Math.abs(r.y+r.h-n)<40&&L(e,r);for(let r of e.cages)r.vivant&&Math.abs(r.x+r.w/2-t)<70&&Math.abs(r.y+r.h-n)<40&&Te(e,r,3);if(e.surMobile>=0&&e.mobiles[e.surMobile].type===`tantor`){let t=e.mobiles[e.surMobile];t.trompe=28,e.vy=-19,e.sol=!1,e.surMobile=-1,e.pente=null,e.ev.push(`ressort`),e.ev.push(`trompe`)}for(let r of e.ennemis)r.vivant&&r.type!==`oiseau`&&Math.abs(r.x+r.w/2-t)<70&&Math.abs(r.y+r.h-n)<30&&Fe(e,r,2)}function je(e){if(e.mortT++,e.vy+=P.g,e.y+=e.vy,e.mortT>=P.mortT){if(e.vies<=0){e.statut=`perdu`,e.ev.push(`perdu`);return}e.statut=`jeu`,e.x=e.point.x-P.w/2,e.y=e.point.y-e.h,e.vx=e.vy=0,e.pv=e.pvMax,e.inv=140,e.sol=!1,e.état=`air`,e.coyote=0,e.liane=-1,e.lianeCd=20,e.pente=null,e.horde&&(e.horde.x=e.point.x-480),e.ev.push(`réapparition`)}}function Me(e){let t=e.x+P.w/2;for(let n of e.points)!n.actif&&t>=n.x&&Math.abs(e.y+e.h-n.y)<160&&(n.actif=!0,e.point={x:n.x,y:n.y},e.ev.push(`point`));for(let t of e.ressorts)t.t>0&&t.t--,e.vy>0&&e.liane<0&&e.x+P.w>t.x&&e.x<t.x+t.w&&e.y+e.h>=t.y&&e.y+e.h-e.vy<=t.y+6&&(e.vy=-P.ressort,e.sol=!1,e.pente=null,e.slam=!1,t.t=14,e.ev.push(`ressort`))}function Ne(e){if(e.statut!==`jeu`)return;let t=e.x+P.w/2,n=e.y+e.h/2;for(let r of e.objets){if(r.pris)continue;let i=r.t===`L`||r.t===`c`?26:22;Math.abs(r.x-t)<i&&Math.abs(r.y-n)<i+8&&de(e,r)}}function Pe(e){let t=e.face>0?e.x+P.w:e.x-34,n=t+34;for(let r of e.ennemis)if(r.vivant&&r.x<n&&r.x+r.w>t&&r.y<e.y+e.h&&r.y+r.h>e.y)return r;return null}function Fe(e,t,n){t.vivant&&(t.boss&&t.état===`charge`&&n<2||t.inv>0||(t.pv-=n,t.inv=12,e.ev.push(`coup`),t.boss&&(t.étourdi=Math.max(t.étourdi,t.type===`clayton`?8:20)),t.pv<=0?(t.vivant=!1,t.mortT=0,e.score+=ne[t.type].points,e.ennemisTués++,e.ev.push(`ennemi`),t.boss&&e.ev.push(`boss`)):t.étourdi=Math.max(t.étourdi,30)))}function Ie(e){let t=e.x+P.w/2;for(let t of e.cages)t.inv>0&&t.inv--;for(let n of e.ennemis){if(!n.vivant){n.mortT<40&&n.mortT++;continue}if(n.inv>0&&n.inv--,n.t++,n.type===`panthère`)Ve(e,n);else if(n.type===`clayton`)ze(e,n);else if(n.étourdi>0)n.étourdi--;else{let r=ne[n.type],i=oe[e.diff];if(n.type===`aigle`)if(n.état===`pique`)n.ét++,n.x+=n.vx,n.y+=n.vy,(n.ét>38||n.y>n.y0+150)&&(n.état=`remonte`,n.ét=0);else if(n.état===`remonte`)n.y+=(n.y0-n.y)*.06,n.x+=n.dir*r.v*i,Math.abs(n.y-n.y0)<4&&(n.état=`rôde`);else{n.x+=n.dir*r.v*i,n.y=n.y0+Math.sin(n.t/24)*22,n.x<n.x0?n.dir=1:n.x+n.w>n.x1&&(n.dir=-1);let a=t-(n.x+n.w/2),o=e.y-n.y;if(e.statut===`jeu`&&n.ét++>90&&Math.abs(a)<140&&o>40&&o<260){n.état=`pique`,n.ét=0;let e=Math.hypot(a,o)||1;n.vx=a/e*4.5,n.vy=o/e*4.5,n.dir=a>=0?1:-1}}else if(n.type===`sanglier`||n.type===`rhino`){let a=t-(n.x+n.w/2),o=Math.abs(e.y+e.h-(n.y+n.h))<40;n.état===`prépare`?(n.ét++,n.ét>34&&(n.état=`charge`,n.ét=0,n.vx=n.dir*(n.type===`rhino`?5.4:4.4)*i)):n.état===`charge`?(n.ét++,n.x+=n.vx,(n.x<n.x0||n.x+n.w>n.x1||n.ét>60)&&(n.x=Math.max(n.x0,Math.min(n.x1-n.w,n.x)),n.état=`repos`,n.ét=0,n.étourdi=40)):(n.état===`repos`&&(n.état=`rôde`),n.x+=n.dir*r.v*i,n.x<n.x0?(n.x=n.x0,n.dir=1):n.x+n.w>n.x1&&(n.x=n.x1-n.w,n.dir=-1),e.statut===`jeu`&&o&&Math.abs(a)<230&&(n.ét=(n.ét||0)+1)>20&&(n.dir=a>=0?1:-1,n.état=`prépare`,n.ét=0))}else if(n.type===`grenouille`)n.état===`saut`?(n.x+=n.vx,n.vy+=.45,n.y+=n.vy,n.y>=n.y0&&(n.y=n.y0,n.état=`rôde`,n.ét=0)):++n.ét>55&&(n.x<=n.x0+4?n.dir=1:n.x+n.w>=n.x1-4&&(n.dir=-1),n.état=`saut`,n.vy=-7,n.vx=n.dir*r.v*i),n.x=Math.max(n.x0,Math.min(n.x1-n.w,n.x));else if(n.type===`toucan`)n.x+=n.dir*r.v*i,n.y=n.y0+Math.sin(n.t/26)*14,n.x<n.x0?n.dir=1:n.x+n.w>n.x1&&(n.dir=-1),n.cd>0?n.cd--:e.statut===`jeu`&&Math.abs(t-(n.x+n.w/2))<26&&e.y>n.y&&(n.cd=100,e.projE.push({type:`noix`,x:n.x+n.w/2,y:n.y+n.h,vx:n.dir*.6,vy:1,g:.3,vivant:!0,t:0}),e.ev.push(`noix`));else if(n.type===`chasseur`){let a=t-(n.x+n.w/2),o=Math.abs(a)<340&&Math.abs(e.y+e.h-(n.y+n.h))<90&&e.statut===`jeu`;n.cd>0&&n.cd--,n.état===`vise`?(n.dir=a>=0?1:-1,++n.ét>42*(e.diff===2?.75:1)&&(Le(e,n,n.dir),n.état=`rôde`,n.cd=80,n.ét=0)):(n.x+=n.dir*r.v*i,n.x<n.x0?(n.x=n.x0,n.dir=1):n.x+n.w>n.x1&&(n.x=n.x1-n.w,n.dir=-1),o&&n.cd===0&&(n.état=`vise`,n.ét=0))}else if(n.type===`alligator`)if(n.état===`bondit`)n.vy+=.5,n.y+=n.vy,n.x+=n.dir*1.4,n.y>=n.y0&&(n.y=n.y0,n.état=`rôde`,n.ét=0,n.cd=70);else if(n.état===`prépare`)++n.ét>20/i&&(n.état=`bondit`,n.vy=-10.5,e.ev.push(`croc`));else{n.cd>0&&n.cd--,n.x+=n.dir*r.v*i,n.x<n.x0?(n.x=n.x0,n.dir=1):n.x+n.w>n.x1&&(n.x=n.x1-n.w,n.dir=-1);let a=t-(n.x+n.w/2),o=n.y-(e.y+e.h);e.statut===`jeu`&&n.cd===0&&Math.abs(a)<80&&o>-12&&o<150&&(n.état=`prépare`,n.ét=0,n.dir=a>=0?1:-1)}else if(n.type===`oiseau`)n.vx=n.dir*r.v,n.x+=n.vx,n.y=n.y0+Math.sin(n.t/22)*34,n.x<n.x0?n.dir=1:n.x+n.w>n.x1&&(n.dir=-1);else{let a=n.type===`singe`&&Math.abs(t-(n.x+n.w/2))<150&&Math.abs(e.y+e.h-(n.y+n.h))<50&&e.statut===`jeu`,o=(a?2.2:r.v)*i;a&&(n.dir=t>n.x+n.w/2?1:-1),n.x+=n.dir*o,n.x<n.x0?(n.x=n.x0,n.dir=1):n.x+n.w>n.x1&&(n.x=n.x1-n.w,n.dir=-1)}}e.statut===`jeu`&&ie(e,{x:n.x+3,y:n.y+2,w:n.w-6,h:n.h-3})&&e.inv===0&&(e.vy>.5&&e.liane<0&&e.y+e.h-e.vy*1.5<=n.y+12&&!(n.boss&&n.état===`charge`)?(Fe(e,n,1),e.vy=-P.rebond-(e.sautPrev?4:0),e.sol=!1,e.pente=null,e.ev.push(`écrase`)):(n.étourdi===0||n.boss)&&I(e,n.x+n.w/2))}}function Le(e,t,n){e.projE.push({type:`balle`,x:t.x+t.w/2+n*16,y:t.y+16,vx:n*6.5,vy:0,g:0,vivant:!0,t:0}),e.ev.push(`coup_feu`)}function Re(e){for(let t of e.projE)if(t.vivant){if(t.t++,t.x+=t.vx,t.y+=t.vy,t.vy+=t.g,t.t>160||t.y>e.hauteur+40){t.vivant=!1;continue}for(let n of e.durs)if(t.x>n.x&&t.x<n.x+n.w&&t.y>n.y&&t.y<n.y+n.h){t.vivant=!1;break}t.vivant&&e.statut===`jeu`&&t.x>e.x&&t.x<e.x+P.w&&t.y>e.y&&t.y<e.y+e.h&&(t.vivant=!1,e.inv===0&&I(e,t.x-t.vx*4))}let t=0;for(let n=0;n<e.projE.length;n++)e.projE[n].vivant&&(e.projE[t++]=e.projE[n]);e.projE.length=t}function ze(e,t){let n=e.x+P.w/2,r=t.x+t.w/2,i=n>r?1:-1,a=Math.abs(n-r);if(!e.arène||e.x<e.arène.x){t.état=`attend`;return}if(Be(e),t.étourdi>0){t.étourdi--;return}t.ét++,t.dir=i,t.état===`attend`&&(t.état=`rôde`,t.ét=0),t.état===`rôde`?(a>230?t.x+=i*1.3:a<140&&(t.x-=i*1.1),t.ét>80&&(t.ét=0,t.état=t.t%3==0?`charge`:`vise`,t.état===`charge`&&(t.vx=i*5.5))):t.état===`vise`?((t.ét===36||t.ét===48||t.ét===60)&&Le(e,t,i),t.ét>70&&(t.état=`rôde`,t.ét=0)):t.état===`charge`&&(t.x+=t.vx,(t.ét>45||t.x<=t.x0||t.x+t.w>=t.x1)&&(t.état=`rôde`,t.ét=0,t.étourdi=50)),t.x=Math.max(t.x0,Math.min(t.x1-t.w,t.x))}function Be(e){e.portes.length===0&&e.x>e.arène.x+40&&e.statut===`jeu`&&(e.portes.push({x:e.arène.porte,y:0,w:40,h:Math.max(700,e.hauteur)}),le(e),e.ev.push(`porte`))}function Ve(e,t){let n=e.x+P.w/2,r=t.x+t.w/2,i=n>r?1:-1;if(!e.arène||e.x<e.arène.x){t.état=`attend`;return}t.étourdi>0&&(t.étourdi--,t.état=t.état===`charge`?`rôde`:t.état),t.ét++,t.état===`attend`&&(t.état=`rôde`,t.ét=0),t.état===`rôde`?(t.dir=i,t.étourdi===0&&(t.x+=i*1.5),t.ét>90&&(t.état=Math.abs(n-r)<260&&t.t%2==0?`prépare`:`saute`,t.ét=0,t.dir=i,t.état===`saute`&&(t.vy=-12,t.vx=i*4.2))):t.état===`prépare`?(t.dir=i,t.ét>40&&(t.état=`charge`,t.ét=0,t.vx=i*7)):t.état===`charge`?(t.x+=t.vx,(t.ét>55||t.x<t.x0||t.x+t.w>t.x1)&&(t.état=`rôde`,t.ét=0,t.étourdi=45)):t.état===`saute`&&(t.x+=t.vx,t.vy+=.55,t.y+=t.vy,t.y>=t.y0&&(t.y=t.y0,t.état=`rôde`,t.ét=0,t.vy=0)),t.x=Math.max(t.x0,Math.min(t.x1-t.w,t.x)),Be(e)}function He(e){for(let t of e.proj)if(t.vivant){if(t.t++,t.x+=t.vx,t.y+=t.vy,t.vy+=t.g??.22,t.t>(t.lance?70:110)||t.y>e.hauteur){t.vivant=!1;continue}for(let n of e.durs)if(t.x>n.x&&t.x<n.x+n.w&&t.y>n.y&&t.y<n.y+n.h){t.vivant=!1,n.contenu===void 0?n.qui!==void 0&&Te(e,n,t.dmg||1):L(e,n);break}if(t.vivant){for(let n of e.ennemis)if(n.vivant&&t.x>n.x&&t.x<n.x+n.w&&t.y>n.y&&t.y<n.y+n.h){if(t.lance){if(t.touchés.includes(n))continue;if(t.touchés.push(n),Fe(e,n,t.dmg),--t.perce<=0){t.vivant=!1;break}continue}Fe(e,n,t.dmg||1),t.vivant=!1;break}}}let t=0;for(let n=0;n<e.proj.length;n++)e.proj[n].vivant&&(e.proj[t++]=e.proj[n]);e.proj.length=t}function Ue(e){if(e.statut!==`jeu`||e.boss&&e.boss.vivant)return;let t=e.arrivée;if(e.cages.some(e=>e.vivant)){e.x+P.w>t.x-60&&!e.vus.cages&&(e.vus.cages=!0,e.conseil={txt:`Libère tous les captifs avant de partir (${e.libérés}/${e.stats.captifsTot}) !`,t0:e.t,qui:`Terk`});return}e.x<t.x+t.l&&e.x+P.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y&&(e.statut=`gagné`,e.étoiles=Ge(e),e.ev.push(`victoire`))}function We(e){return{terminé:e.statut===`gagné`,lettres:e.lettres===63,croquis:e.croquis===(1<<e.stats.croquisTot)-1,secrets:e.cachettes.every(e=>e.ouverte),pièces:e.bananesInit>=Math.ceil(.9*e.stats.bananesTot)}}function Ge(e){let t=We(e);return+!!t.terminé+(t.terminé&&t.lettres?1:0)+(t.terminé&&t.croquis?1:0)}var Ke=e=>{let t=0;for(;e;)t+=e&1,e>>=1;return t};function qe(e){let t={x:0,y:0};return Ye(t,e),t}var Je=(e,t,n)=>Math.max(t,Math.min(n,e));function Ye(e,t){e.x=Je(t.x+P.w/2-640/2,0,t.largeur-640),e.y=Je(t.y-200,0,t.hauteur-360)}function Xe(e,t){if(t.statut===`mort`&&t.mortT>8)return e;let n=t.x+P.w/2+t.face*70+(t.état===`glisse`||t.état===`tyro`?t.vx*14:0)-640/2;e.x+=(Je(n,0,t.largeur-640)-e.x)*.1;let r=Je(t.y-190,0,t.hauteur-360);return e.y+=(r-e.y)*(t.sol||t.liane>=0?.09:.05),e.x=Je(e.x,0,t.largeur-640),e.y=Je(e.y,0,t.hauteur-360),e}var Ze=[{ciel:[`#2c8a80`,`#9fd2a8`],soleil:`#e8f6c0`,loin:`#3f9088`,milieu:`#2a7a6c`,près:`#1b5a50`,herbe:`#5f9a3c`,herbe2:`#35702c`,terre:`#2f4f2a`,terre2:`#233e22`,feuille:`#3f9a52`,brume:`rgba(190,240,220,.16)`},{ciel:[`#f6a25a`,`#fbe1a0`],soleil:`#fff0b8`,loin:`#c9795a`,milieu:`#8a5a3a`,près:`#4a3a24`,herbe:`#a9c93a`,herbe2:`#7ba02a`,terre:`#7a4a2a`,terre2:`#58321c`,feuille:`#6fa83a`,brume:`rgba(255,220,160,.2)`},{ciel:[`#3a2f66`,`#e58a72`],soleil:`#ffd0a0`,loin:`#6a4a7a`,milieu:`#4a3560`,près:`#271c3c`,herbe:`#6fa84a`,herbe2:`#4a8035`,terre:`#6a3a30`,terre2:`#4a2824`,feuille:`#4f8a50`,brume:`rgba(255,170,150,.18)`},{ciel:[`#0b4f63`,`#3aa89c`],soleil:`#c8fff0`,loin:`#1d7a82`,milieu:`#17676f`,près:`#0e4a56`,herbe:`#2f9a78`,herbe2:`#1f6e5a`,terre:`#223f44`,terre2:`#183034`,feuille:`#2fa584`,brume:`rgba(130,255,235,.12)`},{ciel:[`#3a3a5a`,`#a87a5a`],soleil:`#ffd0a0`,loin:`#4a4a5a`,milieu:`#3a3a48`,près:`#22222c`,herbe:`#5a7a3a`,herbe2:`#3a5a2a`,terre:`#4a3a2a`,terre2:`#3a2a1e`,feuille:`#3f6a40`,brume:`rgba(255,200,160,.14)`},{ciel:[`#46562c`,`#c2ca8a`],soleil:`#f0e8a8`,loin:`#5a6a3a`,milieu:`#46562c`,près:`#2e3a1c`,herbe:`#6a8a3a`,herbe2:`#4a6a2a`,terre:`#4a4a2a`,terre2:`#38381e`,feuille:`#5a8a3a`,brume:`rgba(210,220,150,.22)`},{ciel:[`#060a1a`,`#2a3a72`],soleil:`#dce6ff`,loin:`#16204a`,milieu:`#101834`,près:`#080c1c`,herbe:`#2a5a4a`,herbe2:`#1a3a3a`,terre:`#1c2438`,terre2:`#12182a`,feuille:`#24503c`,brume:`rgba(120,140,220,.12)`}],Qe=new WeakMap,$e=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},B=(e,t,n,r)=>{e.beginPath(),e.arc(t,n,r,0,6.2832),e.fill()},V=(e,t,n,r,i,a=0)=>{e.beginPath(),e.ellipse(t,n,r,i,a,0,6.2832),e.fill()};function et(e,t){let n=Qe.get(e);if(n||(n={},Qe.set(e,n)),!n[t]){let r=e.createLinearGradient(0,0,0,360);r.addColorStop(0,Ze[t].ciel[0]),r.addColorStop(1,Ze[t].ciel[1]),n[t]=r}return n[t]}function tt(e,t,n,r){let i=M[t.niv].thème,a=Ze[i];e.fillStyle=et(e,i),e.fillRect(0,0,640,360),e.fillStyle=a.soleil,e.globalAlpha=.35,B(e,470-n.x*.02,50-n.y*.05,64),e.globalAlpha=.5,B(e,470-n.x*.02,50-n.y*.05,30),e.globalAlpha=1,e.fillStyle=`rgba(255,255,220,.09)`;for(let t=0;t<4;t++){let i=120+t*150-n.x*.05+Math.sin(r/90+t)*8;e.beginPath(),e.moveTo(i,0),e.lineTo(i+70,0),e.lineTo(i+20,360),e.lineTo(i-60,360),e.closePath(),e.fill()}e.fillStyle=a.loin,e.beginPath(),e.moveTo(0,360);for(let t=0;t<=660;t+=20){let r=t+n.x*.12;e.lineTo(t,210-n.y*.12-(Math.sin(r*.007)*38+Math.sin(r*.017+1)*18+30))}e.lineTo(640,360),e.fill(),nt(e,n,.3,.3,230,90,a.milieu,a.feuille,.5,17),e.fillStyle=a.brume,e.fillRect(0,120,640,180),nt(e,n,.55,.5,170,70,a.près,a.milieu,.95,91),e.strokeStyle=`rgba(20,70,50,.55)`,e.lineWidth=2;for(let t=-1;t<8;t++){let i=$e(t+Math.floor(n.x*.4/120)*8),a=t*120-n.x*.4%120+i*50,o=70+i*110;e.beginPath(),e.moveTo(a,0),e.quadraticCurveTo(a+Math.sin(r/60+t)*6,o/2,a+4,o),e.stroke()}}function nt(e,t,n,r,i,a,o,s,c,l){let u=t.x*n,d=t.y*r,f=Math.floor(u/i)-1,p=f+Math.ceil(640/i)+3;e.globalAlpha=c;for(let t=f;t<=p;t++){let n=$e(t+l),r=t*i-u+n*40,c=a*(.45+n*.4),f=260+n*160;e.fillStyle=o,e.fillRect(r-c/2,360-d-f,c,f+400),e.fillStyle=s;let p=360-d-f;V(e,r,p,c*1.5,c*.8),V(e,r-c,p+14,c*1.1,c*.6),V(e,r+c,p+10,c*1.2,c*.65)}e.globalAlpha=1}function rt(e,t,n,r,i){e.fillStyle=i.herbe2,e.beginPath(),e.moveTo(t,n+14);for(let i=t;i<t+r;i+=24)e.quadraticCurveTo(i+12,n-5-$e(i)*5,i+24,n+10+$e(i+3)*3);e.lineTo(t+r,n+20),e.lineTo(t,n+20),e.closePath(),e.fill(),e.fillStyle=i.herbe,e.beginPath(),e.moveTo(t,n+6);for(let i=t;i<t+r;i+=24)e.quadraticCurveTo(i+12,n-5-$e(i)*5,i+24,n+3+$e(i+3)*2);e.lineTo(t+r,n+8),e.lineTo(t,n+8),e.closePath(),e.fill(),e.fillStyle=`rgba(210,255,170,.22)`;for(let i=t+6;i<t+r;i+=48)V(e,i,n+1,12,2.2)}function it(e,t,n,r){if(t.x+t.w<r.x-10||t.x>r.x+640+10||t.y>r.y+360+10)return;let i=t.w<=320&&t.h>=250,a=Math.min(t.h,r.y+360-t.y+40);if(i){let r=e.createLinearGradient(t.x,0,t.x+t.w,0);r.addColorStop(0,`#3a4a22`),r.addColorStop(.35,`#7a9040`),r.addColorStop(.7,`#5a7230`),r.addColorStop(1,`#2c3a1c`),e.fillStyle=r,e.fillRect(t.x,t.y,t.w,a),e.fillStyle=`rgba(0,0,0,.16)`;for(let n=t.x+8;n<t.x+t.w-6;n+=15)e.fillRect(n,t.y+10,3,a);e.fillStyle=n.feuille,V(e,t.x+t.w/2,t.y-2,t.w*.85,17),V(e,t.x+6,t.y+5,24,12),V(e,t.x+t.w-6,t.y+5,24,12),e.fillStyle=`rgba(210,255,170,.25)`,V(e,t.x+t.w/2-6,t.y-4,t.w*.5,6);return}e.fillStyle=n.terre,e.fillRect(t.x,t.y+10,t.w,a-10),e.fillStyle=n.terre2;for(let n=t.x+14;n<t.x+t.w-10;n+=46)V(e,n,t.y+34+$e(n)*40,13,5);e.fillStyle=`rgba(0,0,0,.14)`,e.fillRect(t.x,t.y+60,t.w,a),rt(e,t.x,t.y,t.w,n)}function at(e,t,n){let r=e.createLinearGradient(0,t.y,0,t.y+15);r.addColorStop(0,`#9ab04a`),r.addColorStop(.35,`#6e8838`),r.addColorStop(1,`#3a4a22`),e.fillStyle=r,e.beginPath(),e.roundRect(t.x,t.y,t.w,15,7),e.fill(),e.fillStyle=`rgba(0,0,0,.2)`;for(let n=t.x+10;n<t.x+t.w-6;n+=18)e.fillRect(n,t.y+5,2,9);e.fillStyle=n.feuille;for(let n=t.x+4;n<t.x+t.w;n+=18)V(e,n,t.y+1,10,5,-.3),V(e,n+8,t.y+14,6,10,.5)}var ot=new WeakMap;function st(e){let t=ot.get(e.pentes);if(t)return t;let n=new Map;for(let t of e.pentes)n.has(t.chaîne)||n.set(t.chaîne,[]),n.get(t.chaîne).push(t);return t=[...n.values()].map(e=>{let t=e.map(e=>[e.x0,e.y0]);return t.push([e[e.length-1].x1,e[e.length-1].y1]),{pts:t,x0:t[0][0],x1:t[t.length-1][0]}}),ot.set(e.pentes,t),t}function ct(e,t,n){let r=t.pts.map(([e,t])=>[e,t+46*.45]),i=t=>{e.beginPath();for(let n=0;n<r.length;n++){let[i,a]=r[n];n?e.lineTo(i,a+t):e.moveTo(i,a+t)}};e.lineCap=`round`,e.lineJoin=`round`,i(0),e.lineWidth=52,e.strokeStyle=`#1a2814`,e.stroke(),i(0),e.lineWidth=46,e.strokeStyle=`#43602a`,e.stroke(),i(1),e.lineWidth=46*.8,e.strokeStyle=`#587c30`,e.stroke(),i(-46*.12),e.lineWidth=46*.46,e.strokeStyle=`#86a848`,e.stroke(),i(-46*.2),e.lineWidth=46*.14,e.strokeStyle=`rgba(235,255,175,.55)`,e.stroke(),i(46*.3),e.lineWidth=46*.26,e.strokeStyle=`rgba(12,28,14,.5)`,e.stroke(),e.strokeStyle=`rgba(15,30,12,.35)`,e.lineWidth=2;for(let t=1;t<r.length-1;t+=2){let[n,i]=r[t],[a,o]=r[t+1],s=Math.atan2(o-i,a-n)+Math.PI/2;e.beginPath(),e.moveTo(n+Math.cos(s)*46*.2,i+Math.sin(s)*46*.2),e.lineTo(n+Math.cos(s)*46*.5,i+Math.sin(s)*46*.5),e.stroke()}e.fillStyle=n.herbe;for(let n=0;n<t.pts.length;n+=2)V(e,t.pts[n][0],t.pts[n][1]+1,9+n%3*2,3.4)}function lt(e,t,n,r,i){let a=n.liane===r;if(e.strokeStyle=`#1f6a2a`,e.lineWidth=4,e.lineCap=`round`,e.beginPath(),e.moveTo(t.x,t.y),a){let r=n.x+P.w/2,i=n.y+8;e.quadraticCurveTo((t.x+r)/2-Math.sin(n.θ)*6,(t.y+i)/2,r,i)}else{let n=Math.sin(i/50+r*2)*9;e.quadraticCurveTo(t.x+n*.5,t.y+t.l*.5,t.x+n,t.y+t.l)}e.stroke(),e.strokeStyle=`#3fae4a`,e.lineWidth=1.5,e.stroke(),e.fillStyle=`#2f8e3a`,V(e,t.x,t.y,16,8),V(e,t.x-10,t.y-4,10,6,-.4),V(e,t.x+10,t.y-3,10,6,.4)}function ut(e,t,n){let r=t.y;e.strokeStyle=`#1f6a2a`,e.lineWidth=5,e.lineCap=`round`,e.beginPath(),e.moveTo(t.x0-14,r-2),e.quadraticCurveTo((t.x0+t.x1)/2,r+10,t.x1+14,r-2),e.stroke(),e.strokeStyle=`#4fbf56`,e.lineWidth=1.8,e.stroke(),e.fillStyle=`#2f8e3a`;for(let i=t.x0;i<=t.x1;i+=36)V(e,i,r+5*(1-((i-(t.x0+t.x1)/2)/((t.x1-t.x0)/2))**2)*1.6+3+Math.sin(n/30+i)*1,7,3,.4);e.fillStyle=`#2f8e3a`,V(e,t.x0-12,r-3,14,8),V(e,t.x1+12,r-3,14,8)}function dt(e,t,n){let r=t.x+t.w/2,i=t.y+t.h/2,a=t.dir,o=n*.12;e.save(),e.translate(r,i),e.scale(a,1),e.fillStyle=`#7a9a2a`,e.beginPath(),e.moveTo(-36,0),e.quadraticCurveTo(-52,-6+Math.sin(o)*8,-62,4+Math.sin(o)*10),e.quadraticCurveTo(-48,6,-34,8),e.fill(),e.fillStyle=`#8aaa30`,V(e,-6,0,34,10),e.fillStyle=`#c8d870`,V(e,-4,6,28,4),e.fillStyle=`#6a8a24`;for(let t=-3;t<=2;t++)e.fillRect(t*9-2,-10,4,4);e.fillStyle=`#7a9a2a`,e.beginPath(),e.moveTo(22,-8),e.lineTo(52,-4),e.lineTo(52,3),e.lineTo(22,8),e.closePath(),e.fill(),e.fillStyle=`#fff`;for(let t=0;t<5;t++)e.beginPath(),e.moveTo(28+t*5,3),e.lineTo(30+t*5,8),e.lineTo(32+t*5,3),e.fill();e.fillStyle=`#ffd23a`,B(e,26,-8,3),e.fillStyle=`#000`,B(e,26.5,-8,1.2),e.strokeStyle=`#6a8a24`,e.lineWidth=5,e.lineCap=`round`,e.beginPath(),e.moveTo(-10,6),e.lineTo(-16+Math.sin(o*2)*5,14),e.moveTo(10,6),e.lineTo(16-Math.sin(o*2)*5,14),e.stroke(),e.restore()}function ft(e,t,n,r){e.strokeStyle=`#3f4a22`,e.lineWidth=3,e.lineCap=`round`,e.beginPath(),e.moveTo(t.x0,t.y0),e.lineTo(t.x1,t.y1),e.stroke(),e.strokeStyle=`#8aaa44`,e.lineWidth=1,e.stroke(),e.fillStyle=`#6b4a2a`,e.fillRect(t.x0-9,t.y0-6,6,70),e.fillRect(t.x1+3,t.y1-6,6,70),e.fillStyle=`#5fae48`,V(e,t.x0-6,t.y0-8,18,9),V(e,t.x1+6,t.y1-8,18,9);let i=n.tyro===r?n.tyroU:0;e.fillStyle=`#c8cdd0`,B(e,t.x0+(t.x1-t.x0)/t.L*i,t.y0+(t.y1-t.y0)/t.L*i-2,3)}function pt(e,t,n){if(t.type===`tantor`){e.save(),e.translate(t.x+t.w/2,t.y),t.dx<-.05&&e.scale(-1,1),e.fillStyle=`#8d9fb3`,V(e,0,24,40,24),V(e,-26,24,16,18),V(e,44,28,18,19),e.fillStyle=`#7a8aa0`,V(e,34,32,8,18,.2),e.strokeStyle=`#8d9fb3`,e.lineWidth=8,e.lineCap=`round`,e.beginPath(),e.moveTo(58,34),e.quadraticCurveTo(70,48,66,64+Math.sin(n/10)*3),e.stroke(),e.fillStyle=`#14181e`,B(e,52,24,2),e.fillStyle=`#7a8aa0`;for(let t of[-28,-8,14,34])e.fillRect(t-5,38+Math.sin(n*.12+t)*2,10,30);e.restore()}else e.fillStyle=`#5a4126`,e.beginPath(),e.roundRect(t.x,t.y,t.w,22,10),e.fill(),e.fillStyle=`#7a5a34`,e.fillRect(t.x+6,t.y+3,t.w-12,4),e.fillStyle=`#c9a46a`,V(e,t.x+3,t.y+11,4,9),V(e,t.x+t.w-3,t.y+11,4,9)}function mt(e,t,n){let r=t.qui===`terk`?`#55555e`:`#3a3532`;if(t.vivant){e.fillStyle=r,V(e,t.x+20,t.y+31,12,13),V(e,t.x+24,t.y+17,7,7+Math.sin(n/30)*.4),e.strokeStyle=`#3d3b38`,e.lineWidth=2;for(let n=0;n<=8;n++)e.beginPath(),e.moveTo(t.x+1+n*4.8,t.y+3),e.lineTo(t.x+1+n*4.8,t.y+t.h-4),e.stroke();e.fillStyle=`#6b4a2a`,e.fillRect(t.x-2,t.y-2,t.w+4,4),e.fillRect(t.x-2,t.y+t.h-5,t.w+4,5)}else if(n-t.libéré<240){let i=n-t.libéré,a=t.x+20+Math.max(0,i-30)*1.4,o=t.y+t.h-14-Math.abs(Math.sin(i*.2))*6;e.fillStyle=r,V(e,a,o,12,13),V(e,a+5,o-14,7,7)}}function ht(e,t,n){let r=n.x+P.w/2,i=Math.abs(r-t.x)<t.rayon*1.25?r>=t.x?1:-1:t.face;if(e.save(),e.translate(t.x,t.y),e.scale(i,1),t.type===`kala`||t.type===`terk`){let n=t.type===`terk`?.78:1;e.scale(n,n),e.fillStyle=t.type===`kala`?`#3a3532`:`#55555e`,V(e,0,-28,14,19),V(e,9,-50,9,9),e.fillStyle=`#6a5a4c`,V(e,15,-48,5,4),e.strokeStyle=t.type===`kala`?`#3a3532`:`#55555e`,e.lineWidth=6,e.lineCap=`round`,e.beginPath(),e.moveTo(4,-40),e.lineTo(14,-22),e.lineTo(14,-2),e.moveTo(-6,-8),e.lineTo(-6,0),e.stroke()}else if(t.type===`tantor`)e.fillStyle=`#8d9fb3`,V(e,0,-30,34,22),V(e,34,-34,15,17),e.fillRect(-26,-16,9,16),e.fillRect(14,-16,9,16);else{let n={jane:`#f2ead4`,porter:`#9b8b66`,clayton:`#7b5a2e`}[t.type]||`#ccc`;e.fillStyle=`#4a3a28`,e.fillRect(-6,-22,5,22),e.fillRect(1,-22,5,22),e.fillStyle=n,e.beginPath(),e.roundRect(-8,-43,16,23,5),e.fill(),e.fillStyle=`#e8b890`,B(e,1,-49,6.4),t.type===`jane`?(e.fillStyle=`#d9c07a`,V(e,1,-53,12,3),V(e,1,-56,6,4),e.fillStyle=`#6b3a1c`,V(e,-5,-46,3,10)):t.type===`porter`?(e.fillStyle=`#ece9e2`,V(e,-3,-50,3,5),e.strokeStyle=`#c8b060`,e.lineWidth=1,e.beginPath(),e.arc(4,-49,2.4,0,6.3),e.stroke()):(e.fillStyle=`#3d2c1c`,V(e,1,-53,10,2.5),V(e,1,-56,6,4))}e.restore()}function gt(e,t){e.fillStyle=`#f0e4c0`,e.beginPath(),e.moveTo(t.x-2,t.y+14),e.lineTo(t.x+t.w/2,t.y-4),e.lineTo(t.x+t.w+2,t.y+14),e.closePath(),e.fill(),e.fillStyle=`#3a2a1a`,e.fillRect(t.x+t.w/2-4,t.y+3,8,11)}function _t(e,t){let n=t.t>0?.55+.45*(1-t.t/14):1;e.fillStyle=`#2f7a35`,e.fillRect(t.x+t.w/2-3,t.y+4,6,12),e.fillStyle=`#58c050`,e.save(),e.translate(t.x+t.w/2,t.y+10),e.scale(1,n),V(e,0,-2,t.w/2,8),e.fillStyle=`#8fe06a`,V(e,-4,-4,t.w/3,4),e.restore()}function vt(e,t){e.fillStyle=`#a8742f`,e.fillRect(t.x,t.y,t.w,t.h),e.fillStyle=`#6a4418`,e.fillRect(t.x,t.y,t.w,4),e.fillRect(t.x,t.y+t.h-4,t.w,4),e.fillRect(t.x,t.y,4,t.h),e.fillRect(t.x+t.w-4,t.y,4,t.h),e.strokeStyle=`#6a4418`,e.lineWidth=3,e.beginPath(),e.moveTo(t.x+4,t.y+4),e.lineTo(t.x+t.w-4,t.y+t.h-4),e.moveTo(t.x+t.w-4,t.y+4),e.lineTo(t.x+4,t.y+t.h-4),e.stroke()}function yt(e,t,n){e.fillStyle=`#5a3a1c`,e.fillRect(t.x-6,t.y-54,12,54),e.fillStyle=t.actif?`#ffd24a`:`#a89070`,e.beginPath(),e.roundRect(t.x-12,t.y-52,24,20,4),e.fill(),e.fillStyle=`#3a2410`,e.fillRect(t.x-7,t.y-47,4,5),e.fillRect(t.x+3,t.y-47,4,5),e.fillRect(t.x-5,t.y-38,10,3),t.actif&&(e.globalAlpha=.35+.2*Math.sin(n/8),e.fillStyle=`#ffe08a`,B(e,t.x,t.y-42,22),e.globalAlpha=1)}function bt(e,t,n,r){let i=t.x,a=t.y+t.h;e.fillStyle=`#5a3a1c`,e.fillRect(i-6,a-140,12,140),e.fillStyle=`#8a5a2c`,e.fillRect(i-10,a-110,100,12),e.fillStyle=`#a8743c`,e.fillRect(i+4,a-100,74,70),e.fillStyle=`#6a4418`,e.fillRect(i+4,a-100,74,5),e.fillStyle=`#2f8e3a`,V(e,i+41,a-106,56,18),e.fillStyle=n?`#fff3b0`:`#3a2410`,e.fillRect(i+26,a-78,30,48),n&&(e.globalAlpha=.3+.2*Math.sin(r/10),e.fillStyle=`#ffe890`,B(e,i+41,a-54,46),e.globalAlpha=1),e.fillStyle=n?`#e84a3a`:`#7a6a5a`,e.beginPath(),e.moveTo(i-6,a-140),e.lineTo(i+28,a-130+Math.sin(r/9)*2),e.lineTo(i-6,a-118),e.fill()}function xt(e,t,n,r){e.save(),e.translate(t,n+Math.sin(r/14+t*.05)*2),e.rotate(-.5),e.strokeStyle=`#8a6a00`,e.lineWidth=8,e.lineCap=`round`,e.beginPath(),e.arc(0,4,9,3.6,5.8),e.stroke(),e.strokeStyle=`#ffd92a`,e.lineWidth=5.5,e.beginPath(),e.arc(0,4,9,3.6,5.8),e.stroke(),e.restore()}var St=[[`#6fbf3a`,`#b8e86a`],[`#e8c82a`,`#fff08a`],[`#e8562a`,`#ffa23a`],[`#b02ad8`,`#e88aff`]];function Ct(e,t,n,r){let i=n+Math.sin(r/14+t*.05)*2,a=Math.abs(Math.cos(r/20+t*.03))*6+3;if(e.fillStyle=`#7a1e10`,V(e,t,i,a+1.6,10.5),e.fillStyle=`#d8461e`,V(e,t,i,a,9),e.fillStyle=`#f08a3a`,V(e,t-a*.2,i-2,a*.7,5),Math.floor(t/20)%3==0&&a>5){e.fillStyle=`#ffd890`,e.fillRect(t-a*.5,i-5,a,2.5),e.fillRect(t-1,i-5,2,10);return}if(a>5){e.fillStyle=`#7a1e10`,V(e,t,i+1.5,a*.45,3.6);for(let n=-2;n<=2;n++)V(e,t+n*a*.2,i-3-(n===0||Math.abs(n)===1),.9,2.2)}}function wt(e,t,n,r){let i=n+Math.sin(r/12)*3;e.fillStyle=`rgba(255,255,255,.3)`,B(e,t,i,18),e.save(),e.translate(t,i),e.rotate(-.7),e.fillStyle=`#dfe6ea`,e.beginPath(),e.moveTo(-3,-12),e.lineTo(3,-12),e.lineTo(3,6),e.lineTo(-3,9),e.closePath(),e.fill(),e.fillStyle=`#6a4418`,e.fillRect(-3,7,6,9),e.restore()}function Tt(e,t,n,r,i=2){let[a,o]=St[Math.max(0,Math.min(3,i))],s=n+Math.sin(r/16+t*.04)*2;e.fillStyle=a,V(e,t,s,9,8),e.fillStyle=o,V(e,t-2,s-2,5,4),e.fillStyle=`#2f8e3a`,V(e,t+3,s-8,6,3,-.5)}function Et(e,t,n,r){let i=n+Math.sin(r/15)*3;for(let n=-1;n<=1;n++)xt(e,t+n*9,i+Math.abs(n)*2,r);e.fillStyle=`#3a8a2a`,e.fillRect(t-3,i-14,6,6)}function Dt(e,t,n){let r=t.y+Math.sin(n/12+t.i)*4;e.fillStyle=`rgba(200,255,240,.22)`,B(e,t.x,r,20),e.strokeStyle=`rgba(230,255,250,.85)`,e.lineWidth=2,e.beginPath(),e.arc(t.x,r,16,0,6.2832),e.stroke(),e.fillStyle=`rgba(255,255,255,.55)`,V(e,t.x-6,r-8,4,2.2,-.6),e.fillStyle=`#e8b030`,e.font=`bold 18px Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.strokeStyle=`#6a4408`,e.lineWidth=2.5,e.strokeText(N[t.i],t.x,r+1),e.fillText(N[t.i],t.x,r+1)}function Ot(e,t,n){let r=t.y+Math.sin(n/13+t.i)*3;e.save(),e.translate(t.x,r),e.rotate(Math.sin(n/30)*.12),e.fillStyle=`rgba(255,255,255,.35)`,B(e,0,0,22),e.fillStyle=`#f6ecd0`,e.fillRect(-12,-15,24,30),e.strokeStyle=`#8a6a40`,e.lineWidth=1.5,e.strokeRect(-12,-15,24,30),e.beginPath(),e.moveTo(-7,6),e.quadraticCurveTo(-2,-10,3,0),e.quadraticCurveTo(6,6,8,-6),e.stroke(),e.restore()}function kt(e,t,n,r,i,a,o,s,c,l){let u=t+Math.sin(r)*i,d=n+Math.cos(r)*i,f=u+Math.sin(r+a)*o,p=d+Math.cos(r+a)*o;e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=l,e.lineWidth=s+2.4,e.beginPath(),e.moveTo(t,n),e.lineTo(u,d),e.lineTo(f,p),e.stroke(),e.strokeStyle=c,e.lineWidth=s,e.beginPath(),e.moveTo(t,n),e.lineTo(u,d),e.lineTo(f,p),e.stroke()}var At=`#eb9a5c`,jt=`#c97a40`,Mt=`#4a2410`,Nt=`#7a3a1a`;function Pt(e,t,n){if(t.inv>0&&t.statut===`jeu`&&Math.floor(t.inv/4)%2==0)return;let r=t.x+P.w/2,i=t.y+t.h,a=t.état,o=Math.min(1,Math.abs(t.vx)/4);e.save(),e.translate(r,i),e.scale(t.face,1),t.h<44&&e.scale(t.h/44,t.h/44);let s=0;a===`glisse`&&t.pente&&(s=Math.atan(t.pente.g));let c=0,l,u,d=0,f=0,p=.2,m=.2,h=0,g=n*.3*(.6+o);if(t.statut===`mort`)e.rotate(Math.min(1.6,t.mortT*.08)),c=0,l=2.2,u=1.6,d=.2,f=-.3;else if(a===`nage`){e.translate(0,-22),e.rotate(Math.PI/2*.92+Math.max(-.6,Math.min(.6,t.vy*.12))),e.translate(0,22);let r=Math.sin(n*.25*(.4+o));l=3,u=2.7,d=r*.7,f=-r*.7,p=.3,m=.3}else if(a===`grimpe`){let e=Math.sin(t.y*.15);l=Math.PI-.3+e*.4,u=Math.PI-.3-e*.4,d=.6+e*.4,f=.6-e*.4,p=-.8,m=-.8}else if(a===`corde`){e.translate(0,-38),e.translate(0,51);let r=Math.sin(n*.3)*(Math.abs(t.vx)>.1?1:.15);l=Math.PI,u=Math.PI,d=.3+r*.5,f=-.1-r*.5,p=.5,m=.5}else if(a===`tyro`)e.translate(0,-38),e.translate(0,51),l=Math.PI,u=Math.PI,d=-.45,f=-.25,p=.7,m=.8;else if(a===`liane`)e.translate(0,-36),e.rotate(-t.θ*t.face),e.translate(0,51),l=Math.PI,u=Math.PI,d=.35+Math.abs(t.ω)*5,f=-.1,p=.5,m=.7;else if(a===`glisse`)e.rotate(s),c=.55,l=1.9,u=1.6,d=1.1,f=.7,p=.7,m=.5,h=5;else if(t.slam)c=.1,l=3.1,u=3.1,d=.5,f=.4,p=.1,m=.1;else if(a===`air`)t.vy<0?(l=2.6,u=2.2,d=1.2,f=.4,p=.2,m=.4):(l=1.9,u=-1.7,d=.5,f=-.2,p=.3,m=.3),c=.1;else if(a===`court`&&o>.7){let e=Math.sin(g);c=1,h=7+Math.abs(Math.cos(g))*2,l=1.25+e*.75,u=1.25-e*.75,d=e*.8+.2,f=-e*.8+.2,p=.9+.4*(1+e),m=.9+.4*(1-e)}else if(a===`court`)l=Math.sin(g)*.95,u=-l,d=Math.sin(g)*.95,f=-d,p=.5*(1+Math.sin(g)),m=.5*(1-Math.sin(g)),c=.18*o,h=Math.abs(Math.cos(g))*-1.5;else{let e=Math.sin(n/22)*1;l=.18+e*.02,u=-.18,h=-e*.4}let _=-21+h;e.save(),kt(e,-1,_,-f,10,m,11,6.5,jt,Mt),kt(e,2,_,d,10,-p,11,6.5,At,Mt),e.save(),e.translate(0,_),e.rotate(c),e.fillStyle=Mt,e.beginPath(),e.roundRect(-7.5,-17,15,19,6),e.fill(),e.fillStyle=At,e.beginPath(),e.roundRect(-6,-16,12,17,5),e.fill(),e.fillStyle=jt,e.fillRect(-1,-12,2,8),e.fillStyle=`#7a4a22`,e.beginPath(),e.moveTo(-7.5,0),e.lineTo(7.5,0),e.lineTo(9,8),e.lineTo(4,5),e.lineTo(0,9),e.lineTo(-4,5),e.lineTo(-9,8),e.closePath(),e.fill(),e.fillStyle=`#c89860`,e.fillRect(-7.5,-1,15,3),kt(e,0,-14,u,8,.4,8,5.5,jt,Mt),e.fillStyle=Nt,V(e,-4-Math.min(5,Math.abs(t.vx)),-26,7,6,.3),e.fillStyle=Mt,B(e,1,-25,8),e.fillStyle=At,B(e,1,-25,6.6),e.fillStyle=Nt,e.beginPath(),e.moveTo(-6,-27),e.quadraticCurveTo(0,-36,8,-28),e.lineTo(7,-25),e.quadraticCurveTo(2,-30,-5,-24),e.closePath(),e.fill(),e.fillStyle=`#fff`,B(e,4,-25,1.9),e.fillStyle=`#2a1a0a`,B(e,4.6,-25,1),e.strokeStyle=`#8a4a20`,e.lineWidth=1,e.beginPath(),e.arc(4,-22,2.3,.2,2.2),e.stroke(),kt(e,0,-14,l,8,.4,8,5.5,At,Mt),e.restore(),e.restore(),e.restore()}function Ft(e,t,n){let r=t.x+t.w/2,i=t.y+t.h,a=t.dir,o=+(Math.abs(t.x-(t.px??t.x))>0),s=n*.3;e.save(),e.translate(r,i),e.scale(a,1),t.étourdi>0&&e.rotate(Math.sin(n)*.1);let c=t.étourdi>0?`#d8c8a8`:`#b09670`,l=`#7a6444`;e.fillStyle=l,It(e,s,l,o),e.fillStyle=c,V(e,0,-17,14,10),e.fillStyle=`#9a7a52`,V(e,3,-14,8,6),e.fillStyle=c,B(e,10,-27,9),e.fillStyle=`#d08a6a`,V(e,15,-25,6,5),e.fillStyle=`#e8503a`,B(e,17,-24,2.4),e.fillStyle=`#fff`,B(e,11,-29,2.4),e.fillStyle=`#000`,B(e,12,-29,1.2),e.fillStyle=l,e.fillRect(8,-35,8,3),e.restore()}function It(e,t,n,r){e.strokeStyle=n,e.lineWidth=6,e.lineCap=`round`;let i=r?Math.sin(t)*6:0;e.beginPath(),e.moveTo(-8,-10),e.lineTo(-8+i,0),e.moveTo(6,-10),e.lineTo(6-i,0),e.moveTo(8,-16),e.lineTo(12-i,-4),e.moveTo(-10,-18),e.quadraticCurveTo(-24,-20,-22,-34),e.stroke()}function Lt(e,t,n){let r=t.x+t.w/2,i=t.y+t.h,a=t.dir,o=n*.3;e.save(),e.translate(r,i),e.scale(a,1);for(let t=0;t<9;t++){let n=t/8,r=-10-Math.sin(n*2.4)*9-n*2,i=-12-n*22+Math.sin(o+n)*1.5;e.fillStyle=t%2?`#2a2a30`:`#dcdcdc`,B(e,r,i,4.2-n*1.2)}let s=Math.sin(o)*4;e.strokeStyle=`#8a8a92`,e.lineWidth=4,e.lineCap=`round`,e.beginPath(),e.moveTo(-5,-8),e.lineTo(-5+s,0),e.moveTo(6,-8),e.lineTo(6-s,0),e.stroke(),e.fillStyle=`#9a9aa4`,V(e,0,-13,12,8),e.fillStyle=`#e8e8ec`,V(e,3,-10,7,5),e.fillStyle=`#b4b4bc`,B(e,11,-19,7),e.fillStyle=`#f2f2f4`,V(e,14,-17,4.5,3.6),e.fillStyle=`#1a1a20`,V(e,10,-21,3.2,2.4,.3),e.fillStyle=`#ffd24a`,B(e,10.6,-21,1.1),B(e,18,-17.5,1.5),e.restore()}function Rt(e,t,n){let r=t.x,i=t.y+t.h,a=t.dir;e.save(),e.translate(r+t.w/2,i),e.scale(a,1),e.lineCap=`round`;for(let[t,r]of[[10,`#1f5a1f`],[7.5,`#4aa83a`]]){e.strokeStyle=r,e.lineWidth=t,e.beginPath();for(let t=0;t<=8;t++){let r=-16+t*4,i=-6+Math.sin(t*.9+n/8)*3-(t>6?(t-6)*3:0);t?e.lineTo(r,i):e.moveTo(r,i)}e.stroke()}e.fillStyle=`#d9d02a`;for(let t=1;t<7;t+=2)B(e,-16+t*4,-6+Math.sin(t*.9+n/8)*3,1.6);e.fillStyle=`#4aa83a`,V(e,17,-14,6,4),e.fillStyle=`#fff`,B(e,19,-15,1.4),e.strokeStyle=`#e83a3a`,e.lineWidth=1,e.beginPath(),e.moveTo(22,-14),e.lineTo(27,-14),e.stroke(),e.restore()}function zt(e,t,n){let r=t.x+t.w/2,i=t.y+t.h/2,a=t.dir,o=Math.sin(n/3);e.save(),e.translate(r,i),e.scale(a,1),e.fillStyle=`#e8453a`,V(e,-9,2,11,3.5,.2),e.fillStyle=`#2a6ad8`,V(e,0,0,12,8),e.fillStyle=`#ffd24a`,V(e,2,3,7,4),e.fillStyle=`#e8453a`,e.beginPath(),e.moveTo(-3,-2),e.quadraticCurveTo(-2,-22*o-4,8,-8*o-2),e.quadraticCurveTo(4,-2,-3,-2),e.fill(),e.fillStyle=`#2a6ad8`,B(e,10,-4,6),e.fillStyle=`#ffa020`,e.beginPath(),e.moveTo(14,-5),e.lineTo(22,-3),e.lineTo(14,-1),e.fill(),e.fillStyle=`#fff`,B(e,11,-6,1.8),e.fillStyle=`#000`,B(e,11.6,-6,.9),e.restore()}function Bt(e,t,n){let r=t.x+t.w/2,i=t.y+t.h/2,a=Math.sin(n/(t.état===`pique`?2:4)),o=t.état===`pique`;e.save(),e.translate(r,i),e.scale(t.dir,1),o&&e.rotate(.7),e.fillStyle=`#5a3a20`,e.beginPath(),e.moveTo(-4,-2),e.quadraticCurveTo(-8,-26*a-8,12,-14*a-4),e.quadraticCurveTo(4,-2,-4,-2),e.fill(),e.beginPath(),e.moveTo(-4,2),e.quadraticCurveTo(-10,24*a+8,12,14*a+4),e.quadraticCurveTo(4,2,-4,2),e.fill(),e.fillStyle=`#7a5230`,V(e,0,0,15,8),e.fillStyle=`#f0e8d8`,B(e,13,-3,6.5),e.fillStyle=`#e8a020`,e.beginPath(),e.moveTo(18,-4),e.lineTo(27,-1),e.lineTo(18,1),e.fill(),e.fillStyle=`#000`,B(e,14,-5,1.4),e.restore()}function Vt(e,t,n){let r=t.x+t.w/2,i=t.y+t.h,a=t.état===`charge`,o=t.état===`prépare`,s=a?Math.sin(n*.8)*5:Math.sin(n*.25)*2;e.save(),e.translate(r,i),e.scale(t.dir,1),o&&e.translate(0,2+Math.sin(n*3)),e.strokeStyle=`#3a2418`,e.lineWidth=5,e.lineCap=`round`,e.beginPath(),e.moveTo(-12,-8),e.lineTo(-12+s,0),e.moveTo(12,-8),e.lineTo(12-s,0),e.stroke(),e.fillStyle=t.étourdi>0&&!a?`#8a7a68`:`#5a3a28`,V(e,0,-15,22,12),e.fillStyle=`#3a2418`,e.beginPath(),e.moveTo(-14,-26);for(let t=0;t<6;t++)e.lineTo(-14+t*5,-28-t%2*4);e.lineTo(10,-24),e.fill(),e.fillStyle=`#6a4630`,V(e,20,-14,10,8),e.fillStyle=`#d8a8a0`,V(e,28,-12,4,5),e.fillStyle=`#f4efe0`,e.beginPath(),e.moveTo(22,-9),e.lineTo(27,-17),e.lineTo(25,-8),e.fill(),e.fillStyle=o||a?`#ff3a2a`:`#ffd23a`,B(e,19,-19,2),e.restore()}function Ht(e,t,n){let r=t.x+t.w/2,i=t.y+t.h,a=t.dir,o=n*.25;e.save(),e.translate(r,i),e.scale(a,1);let s=t.état===`charge`,c=t.état===`prépare`,l=t.état===`saute`;c&&e.translate(Math.sin(n*2)*1.5,4);let u=s?1.15:1;e.scale(u,c?.88:1);let d=t.étourdi>0?`#5a5a66`:`#25252e`;e.strokeStyle=d,e.lineWidth=7,e.lineCap=`round`,e.beginPath(),e.moveTo(-30,-26),e.quadraticCurveTo(-52,-34+Math.sin(o)*6,-48,-52),e.stroke();let f=s||t.état===`rôde`&&t.étourdi===0?Math.sin(o*1.6)*9:0;e.strokeStyle=`#3a3a46`,e.lineWidth=9,e.beginPath(),e.moveTo(-22,-16),e.lineTo(-22+f,0),e.moveTo(20,-16),e.lineTo(20-f,0),e.stroke(),e.strokeStyle=d,e.beginPath(),e.moveTo(-14,-16),e.lineTo(-14-f,0),e.moveTo(28,-16),e.lineTo(28+f,0),e.stroke(),e.fillStyle=d,V(e,0,-26,34,15),e.fillStyle=`#3d3d4c`;for(let t=-3;t<=3;t++)B(e,t*9,-30+t%2*5,2.4);e.fillStyle=d,V(e,34,-34,14,11),e.beginPath(),e.moveTo(27,-43),e.lineTo(29,-53),e.lineTo(35,-44),e.fill(),e.fillStyle=c||s?`#ff3a2a`:`#ffd23a`,B(e,39,-36,3),e.fillStyle=`#000`,e.fillRect(38.5,-38,1.6,4),e.fillStyle=`#d09a9a`,B(e,47,-32,2.2),(c||l)&&(e.fillStyle=`#fff`,e.beginPath(),e.moveTo(40,-28),e.lineTo(42,-23),e.lineTo(44,-28),e.fill()),e.restore()}function Ut(e,t){let n=1/0;for(let r of e.solides)t>=r.x&&t<=r.x+r.w&&r.h>100&&(n=Math.min(n,r.y));for(let r of e.pentes)t>=r.x0&&t<=r.x1&&(n=Math.min(n,r.y0+(r.y1-r.y0)*(t-r.x0)/(r.x1-r.x0)));return n===1/0?e.y+e.h:n}function Wt(e,t,n,r){let i=t.horde,a=n.x-40,o=e.createLinearGradient(i.x-240,0,i.x+30,0);o.addColorStop(0,`rgba(120,80,40,.0)`),o.addColorStop(1,`rgba(120,80,40,.55)`),e.fillStyle=o,e.fillRect(Math.max(a,i.x-240),n.y,Math.min(270,i.x+30-a),360);for(let o=0;o<16;o++){let s=i.x-o*17-o%3*6,c=Ut(t,s)+o%4*3-o%2*2;if(s<a-60||s>n.x+640+60)continue;let l=r*.45+o*1.3,u=Math.sin(l)*6,d=1-o*.03;e.save(),e.translate(s,c),e.scale(d,d),e.strokeStyle=`#2a1a10`,e.lineWidth=6,e.lineCap=`round`,e.beginPath(),e.moveTo(-16,-18),e.lineTo(-16+u,0),e.moveTo(-6,-18),e.lineTo(-6-u,0),e.moveTo(10,-18),e.lineTo(10+u,0),e.moveTo(20,-18),e.lineTo(20-u,0),e.stroke(),e.fillStyle=o%2?`#3a2616`:`#4a3220`,V(e,0,-26,30,15),V(e,24,-34,14,12),e.fillStyle=`#e8e0c8`,e.beginPath(),e.moveTo(26,-42),e.quadraticCurveTo(30,-56,40,-52),e.lineTo(34,-44),e.fill(),e.fillStyle=`#f2c860`,B(e,29,-36,1.6),e.restore(),o%2==0&&(e.fillStyle=`rgba(180,140,90,.35)`,B(e,s-8+Math.sin(r/5+o)*4,c-4,16+o%3*4))}}function Gt(e,t){e.fillStyle=`#4a3a24`,e.fillRect(t.x-13,t.y0-20,26,t.y1-t.y0+20),e.fillStyle=`rgba(0,0,0,.2)`,e.fillRect(t.x+4,t.y0-20,9,t.y1-t.y0+20),e.strokeStyle=`#2f8a38`,e.lineWidth=3,e.beginPath();for(let n=t.y0-20;n<t.y1;n+=14)e.moveTo(t.x-13,n),e.lineTo(t.x+13,n+9);e.stroke()}function Kt(e,t,n,r){let i=n+Math.sin(r/12)*3;e.fillStyle=`rgba(255,255,255,.3)`,B(e,t,i,18),e.save(),e.translate(t,i),e.rotate(-.7),e.fillStyle=`#8a5a2c`,e.fillRect(-1.5,-16,3,30),e.fillStyle=`#dfe6ea`,e.beginPath(),e.moveTo(-4,-16),e.lineTo(0,-26),e.lineTo(4,-16),e.fill(),e.restore()}function qt(e,t){let n=t.x+t.w/2,r=t.y+t.h;e.save(),e.translate(n,r),e.scale(t.dir,1),e.fillStyle=`#3a9a3a`,V(e,0,-7,11,7),e.fillStyle=`#8ad850`,V(e,2,-5,7,3.5),e.fillStyle=`#ffd23a`,B(e,5,-13,3),B(e,-1,-13,3),e.fillStyle=`#000`,B(e,5.5,-13,1.3),B(e,-.5,-13,1.3),e.restore()}function Jt(e,t,n){let r=t.x+t.w/2,i=t.y+t.h/2,a=Math.sin(n/4);e.save(),e.translate(r,i),e.scale(t.dir,1),e.fillStyle=`#1a1a22`,V(e,0,0,12,8),e.beginPath(),e.moveTo(-2,-2),e.quadraticCurveTo(-4,-20*a-4,10,-8*a-2),e.quadraticCurveTo(4,-2,-2,-2),e.fill(),e.fillStyle=`#fff`,V(e,6,1,5,4),e.fillStyle=`#ff8a20`,e.beginPath(),e.moveTo(9,-5),e.quadraticCurveTo(26,-6,24,2),e.lineTo(9,0),e.fill(),e.fillStyle=`#000`,B(e,8,-3,1.2),e.restore()}function Yt(e,t,n){let r=t.x+t.w/2,i=t.y+t.h,a=t.état===`charge`?Math.sin(n*.8)*5:Math.sin(n*.2)*2;e.save(),e.translate(r,i),e.scale(t.dir,1),e.strokeStyle=`#5a5a60`,e.lineWidth=8,e.lineCap=`round`,e.beginPath(),e.moveTo(-18,-10),e.lineTo(-18+a,0),e.moveTo(16,-10),e.lineTo(16-a,0),e.stroke(),e.fillStyle=`#7a7a82`,V(e,0,-22,32,17),V(e,30,-20,13,11),e.fillStyle=`#e8e0c8`,e.beginPath(),e.moveTo(38,-24),e.lineTo(46,-40),e.lineTo(44,-22),e.fill(),e.fillStyle=t.état===`prépare`||t.état===`charge`?`#ff3a2a`:`#222`,B(e,30,-25,2),e.restore()}function Xt(e,t,n){let r=t.type===`clayton`,i=t.x+t.w/2,a=t.y+t.h,o=t.état===`rôde`||t.état===`charge`?Math.sin(n*.3)*.6:0;e.save(),e.translate(i,a),e.scale(t.dir,1),e.lineCap=`round`,e.strokeStyle=r?`#5a4a30`:`#4a5a3a`,e.lineWidth=6,e.beginPath(),e.moveTo(-3,-22),e.lineTo(-3-Math.sin(o)*10,0),e.moveTo(3,-22),e.lineTo(3+Math.sin(o)*10,0),e.stroke(),e.fillStyle=r?`#c8b070`:`#8a9a5a`,e.beginPath(),e.roundRect(-8,-42,16,22,4),e.fill(),e.fillStyle=`#e8b890`,B(e,1,-48,6),e.fillStyle=r?`#3a2a1a`:`#6a5a3a`,e.fillRect(-6,-55,14,4),e.strokeStyle=`#3a2a1a`,e.lineWidth=3,e.beginPath(),e.moveTo(2,-36),e.lineTo(t.état===`vise`?26:18,t.état===`vise`?-36:-26),e.stroke(),t.état===`charge`&&(e.strokeStyle=`#dfe6ea`,e.lineWidth=3,e.beginPath(),e.moveTo(8,-40),e.lineTo(22,-56),e.stroke()),e.restore()}function Zt(e,t){if(t.lance){e.save(),e.translate(t.x,t.y),e.scale(Math.sign(t.vx)||1,1),e.strokeStyle=`#8a5a2c`,e.lineWidth=3,e.beginPath(),e.moveTo(-22,0),e.lineTo(8,0),e.stroke(),e.fillStyle=`#dfe6ea`,e.beginPath(),e.moveTo(8,-4),e.lineTo(18,0),e.lineTo(8,4),e.fill(),e.restore();return}let[n,r]=St[t.niv||0];e.fillStyle=n,B(e,t.x,t.y,5+ +(t.dmg>1)),e.fillStyle=r,B(e,t.x-1,t.y-1.5,2.4)}function Qt(e,t,n,r,i,a,o=`left`){e.font=`bold ${i}px ui-rounded, "Trebuchet MS", sans-serif`,e.textAlign=o,e.textBaseline=`middle`,e.lineWidth=3,e.strokeStyle=`rgba(30,18,6,.85)`,e.lineJoin=`round`,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)}function $t(e,t,n,r){let[i,a]=St[Math.max(0,Math.min(3,r))];e.fillStyle=i,V(e,t,n+8,14,11),V(e,t,n-4,10,9),V(e,t,n-13,6,6),e.fillStyle=a,V(e,t-4,n+4,5,4),V(e,t-3,n-6,3.4,3),e.fillStyle=`#2f8e3a`,V(e,t+3,n-19,8,3.2,-.5)}function en(e,t,n){e.fillStyle=`rgba(255,230,120,.4)`,V(e,t,n,17,20),e.fillStyle=`#b8801a`,V(e,t,n,14,17),e.fillStyle=`#f0c040`,V(e,t,n,11.5,14.5),e.fillStyle=`#9a6008`,V(e,t,n+3,5,6);for(let r=-2;r<=1;r++)V(e,t+r*3+1.5,n-5-(r===-1||r===0?1.5:0),1.5,3.2)}function tn(e,t,n,r,i,a=`left`){e.font=`italic 900 ${i}px Georgia, serif`,e.textAlign=a,e.textBaseline=`middle`,e.lineWidth=4,e.strokeStyle=`rgba(70,30,0,.9)`,e.lineJoin=`round`,e.strokeText(t,n,r),e.fillStyle=`#ffc830`,e.fillText(t,n,r)}function nn(e,t,n){let r=n.âge;if(r<50){let t=2.4-Math.min(1,r/18)*1.4,i=r<36?1:1-(r-36)/14;e.save(),e.globalAlpha=i,e.translate(640/2,150),e.scale(t,t),e.font=`bold 64px Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`;let a=e.createLinearGradient(0,-30,0,30);a.addColorStop(0,`#ffd890`),a.addColorStop(.5,`#e88a2a`),a.addColorStop(1,`#8a3a10`),e.lineWidth=6,e.strokeStyle=`#3a1a06`,e.strokeText(N[n.i],0,0),e.fillStyle=a,e.fillText(N[n.i],0,0),e.restore()}if(r>30&&r<170){let n=Math.min(1,(r-30)/14)*Math.min(1,(170-r)/25);e.save(),e.globalAlpha=n,e.font=`bold 50px Georgia, serif`,e.textBaseline=`middle`,e.textAlign=`center`;let i=e.createLinearGradient(0,110,0,160);i.addColorStop(0,`#ffd890`),i.addColorStop(.5,`#e88a2a`),i.addColorStop(1,`#8a3a10`);for(let r=0;r<6;r++){let a=640/2+(r-2.5)*44,o=!!(t.lettres&1<<r);e.globalAlpha=n*(o?1:.28),e.lineWidth=5,e.strokeStyle=`#3a1a06`,e.strokeText(N[r],a,135),e.fillStyle=o?i:`#8a6a4a`,e.fillText(N[r],a,135)}e.restore()}}function rn(e,t,n){n.lettre&&nn(e,t,n.lettre),$t(e,30,28,t.puissance),tn(e,String(t.fruits),52,36,20),t.couteau&&wt(e,100,32,0),t.lances>0&&(Kt(e,128,34,0),tn(e,String(t.lances),142,40,16)),en(e,604,28),tn(e,String(t.pièces%100),602,46,18,`center`);for(let n=0;n<6;n++){let r=!!(t.lettres&1<<n),i=640/2-66+n*23;e.fillStyle=r?`rgba(255,200,48,.95)`:`rgba(10,50,45,.45)`,B(e,i+10,17,10),e.strokeStyle=`rgba(230,255,250,.7)`,e.lineWidth=1.5,e.beginPath(),e.arc(i+10,17,10,0,6.2832),e.stroke(),e.fillStyle=r?`#6a3a08`:`rgba(255,255,255,.5)`,e.font=`bold 12px Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(N[n],i+10,18)}let r=t.stats.croquisTot;for(let n=0;n<r;n++)e.fillStyle=t.croquis&1<<n?`#f6ecd0`:`rgba(0,0,0,.35)`,e.fillRect(640/2-33+n*18,34,12,14),e.strokeStyle=`#8a6a40`,e.lineWidth=1,e.strokeRect(640/2-33+n*18,34,12,14);if(t.stats.captifsTot>0){let n=`CAPTIFS ${t.libérés}/${t.stats.captifsTot}`;e.fillStyle=`rgba(10,20,14,.55)`,e.beginPath(),e.roundRect(556/2,52,84,16,8),e.fill(),e.fillStyle=t.libérés===t.stats.captifsTot?`#ffd24a`:`#fff`,e.font=`bold 10px ui-rounded, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,640/2,60.5)}e.fillStyle=`#1b4a26`,B(e,36,328,26),e.fillStyle=`#3d8a3a`,B(e,36,328,23),e.fillStyle=Nt,V(e,33,326,16,18),e.fillStyle=At,V(e,37,330,11,14),e.fillStyle=Nt,e.beginPath(),e.moveTo(25,320),e.quadraticCurveTo(36,306,50,322),e.lineTo(46,324),e.quadraticCurveTo(36,316,28,326),e.closePath(),e.fill(),e.fillStyle=`#fff`,V(e,41,328,2.6,2),e.fillStyle=`#2a1a0a`,B(e,41.6,328,1.1);let i=Math.max(0,t.pv)/t.pvMax;e.lineCap=`round`,e.strokeStyle=`#7a1414`,e.lineWidth=8,e.beginPath(),e.moveTo(66,342),e.lineTo(316,342),e.stroke(),i>0&&(e.strokeStyle=`#2f9a3a`,e.beginPath(),e.moveTo(66,342),e.lineTo(66+250*i,342),e.stroke()),e.strokeStyle=`rgba(255,255,255,.28)`,e.lineWidth=1.5;for(let t=66;t<310;t+=9)e.beginPath(),e.moveTo(t,339),e.lineTo(t+6,345),e.stroke();if(e.save(),e.translate(600,330),e.rotate(-.4),e.fillStyle=`#2f8a3a`,V(e,0,0,30,15),e.fillStyle=`#58b850`,V(e,-4,-3,22,8),e.restore(),tn(e,String(Math.max(0,t.vies)),602,330,22,`center`),t.conseil){let n=`${t.conseil.qui||`Terk`} : ${t.conseil.txt}`,r=Math.min(600,20+n.length*5.4);e.fillStyle=`rgba(255,248,220,.95)`,e.beginPath(),e.roundRect((640-r)/2,276,r,24,10),e.fill(),e.strokeStyle=`#8a5a20`,e.lineWidth=2,e.stroke(),e.fillStyle=`#3a2410`,e.font=`bold 11px ui-rounded, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,640/2,288)}t.boss&&t.boss.vivant&&t.arène&&t.x>t.arène.x-200&&(e.fillStyle=`rgba(0,0,0,.5)`,e.beginPath(),e.roundRect(207,53,226,16,7),e.fill(),e.fillStyle=`#e8453a`,e.beginPath(),e.roundRect(210,56,220*Math.max(0,t.boss.pv)/(t.boss.pvMax||8),10,5),e.fill(),Qt(e,t.boss.type===`clayton`?`CLAYTON`:`PANTHÈRE`,640/2,78,11,`#fff`,`center`)),n.aide&&Qt(e,n.aide,640/2,320,11,`#fff`,`center`),n.avert&&(e.fillStyle=`rgba(255,210,74,.92)`,e.fillRect(0,70,640,20),e.fillStyle=`#4a2a00`,e.font=`bold 12px sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n.avert,640/2,81))}function an(e,t,n,r,i){let a=Ze[M[t.niv].thème],o=t.t;tt(e,t,n,o),e.save();let s=Math.round(n.x),c=Math.round(n.y);e.translate(-s,-c);let l=s-40,u=s+640+40,d=(e,t=0)=>e+t>l&&e<u;for(let r of t.solides)it(e,r,a,n);for(let n of t.branches)d(n.x,n.w)&&at(e,n,a);for(let n of t.mobiles)d(n.x-60,n.w+120)&&pt(e,n,o);for(let n=0;n<t.tyroliennes.length;n++){let r=t.tyroliennes[n];d(Math.min(r.x0,r.x1)-20,Math.abs(r.x1-r.x0)+40)&&ft(e,r,t,n)}for(let n of st(t))d(n.x0-30,n.x1-n.x0+60)&&ct(e,n,a);for(let n of t.points)d(n.x-20,40)&&yt(e,n,o);bt(e,t.arrivée,!t.boss||!t.boss.vivant,o);for(let n of t.ressorts)d(n.x,n.w)&&(n.v===`tente`?gt(e,n):_t(e,n));for(let n of t.caisses)n.vivant&&d(n.x,n.w)&&vt(e,n);for(let n of t.portes){e.fillStyle=`#4a3a2a`,e.fillRect(n.x,c,n.w,360),e.fillStyle=`#6a5238`;for(let t=c;t<c+360;t+=22)e.fillRect(n.x+4,t,n.w-8,18)}for(let n of t.objets)n.pris||!d(n.x-20,40)||(n.t===`b`?Ct(e,n.x,n.y,o):n.t===`k`?wt(e,n.x,n.y,o):n.t===`j`?Kt(e,n.x,n.y,o):n.t===`f`?Tt(e,n.x,n.y,o,n.i):n.t===`g`?Et(e,n.x,n.y,o):n.t===`L`?Dt(e,n,o):n.t===`c`&&Ot(e,n,o));for(let n=0;n<t.lianes.length;n++)d(t.lianes[n].x-40,80)&&lt(e,t.lianes[n],t,n,o);for(let n of t.cordes)d(n.x0-30,n.x1-n.x0+60)&&ut(e,n,o);for(let n of t.grimpes)d(n.x-30,60)&&Gt(e,n);for(let n of t.cachettes)d(n.x-40,80)&&(e.fillStyle=n.ouverte?`#1a120a`:`rgba(40,28,12,.55)`,V(e,n.x,n.y+4,26,n.ouverte?7:4),n.ouverte||(e.strokeStyle=`rgba(20,12,4,.6)`,e.lineWidth=1.5,e.beginPath(),e.moveTo(n.x-18,n.y+3),e.lineTo(n.x-4,n.y+6),e.lineTo(n.x+8,n.y+2),e.lineTo(n.x+20,n.y+5),e.stroke()));for(let n of t.ennemis)d(n.x-40,n.w+80)&&(n.vivant||(e.globalAlpha=1-n.mortT/40,e.save(),e.translate(0,-n.mortT*.8)),n.type===`lémurien`?Lt(e,n,o):n.type===`singe`?Ft(e,n,o):n.type===`serpent`?Rt(e,n,o):n.type===`oiseau`?zt(e,n,o):n.type===`aigle`?Bt(e,n,o):n.type===`sanglier`?Vt(e,n,o):n.type===`croco`||n.type===`alligator`?dt(e,n,o):n.type===`grenouille`?qt(e,n):n.type===`toucan`?Jt(e,n,o):n.type===`rhino`?Yt(e,n,o):n.type===`chasseur`||n.type===`clayton`?Xt(e,n,o):Ht(e,n,o),n.vivant||(e.restore(),e.globalAlpha=1));for(let n of t.figurants)d(n.x-60,120)&&ht(e,n,t);for(let n of t.cages)d(n.x-30,400)&&mt(e,n,o);for(let n of t.proj)Zt(e,n);for(let n of t.projE)n.type===`noix`?(e.fillStyle=`#6a4418`,B(e,n.x,n.y,6),e.fillStyle=`#8a5a28`,B(e,n.x-2,n.y-2,2.5)):(e.fillStyle=`#ffe08a`,e.fillRect(n.x-5,n.y-1.5,10,3));t.horde&&Wt(e,t,n,o),t.nage&&(e.fillStyle=`rgba(20,120,140,.16)`,e.fillRect(n.x-10,n.y-10,660,380)),t.eau!==null&&(e.fillStyle=M[t.niv].thème===5?`rgba(60,90,44,.82)`:`rgba(40,140,150,.62)`,e.fillRect(n.x-10,t.eau,660,960)),Pt(e,t,o),t.coupT>0&&(e.save(),e.translate(t.x+P.w/2+t.face*20,t.y+t.h*.45),e.scale(t.face,1),e.strokeStyle=`rgba(255,255,255,${t.coupT/12})`,e.lineWidth=4,e.lineCap=`round`,e.beginPath(),e.arc(0,0,18,-1.1,1.1),e.stroke(),e.restore()),i?.dessiner(e),e.restore(),e.fillStyle=a.près,e.globalAlpha=.9;for(let t=-1;t<5;t++){let r=t*190-n.x*1.3%190,i=$e(t+Math.floor(n.x*1.3/190));V(e,r+i*40,366,60+i*30,24+i*10)}if(e.globalAlpha=1,t.horde&&t.statut===`jeu`){let n=t.x-t.horde.x;if(n<300){let t=Math.min(.6,(300-n)/300*.6)*(.75+.25*Math.sin(o/5)),r=e.createLinearGradient(0,0,140,0);r.addColorStop(0,`rgba(210,40,20,${t})`),r.addColorStop(1,`rgba(210,40,20,0)`),e.fillStyle=r,e.fillRect(0,0,140,360)}}rn(e,t,r)}function on(e,t,n){if(e.clearRect(0,0,640,360),n.vignette){let t=e.createRadialGradient(640/2,360/2,360*.35,640/2,360/2,640*.62);t.addColorStop(0,`rgba(0,0,0,0)`),t.addColorStop(1,`rgba(4,14,10,.42)`),e.fillStyle=t,e.fillRect(0,0,640,360)}if(t.horde&&t.statut===`jeu`){let n=t.x-t.horde.x;if(n<300){let r=Math.min(.6,(300-n)/300*.6)*(.75+.25*Math.sin(t.t/5)),i=e.createLinearGradient(0,0,140,0);i.addColorStop(0,`rgba(210,40,20,${r})`),i.addColorStop(1,`rgba(210,40,20,0)`),e.fillStyle=i,e.fillRect(0,0,140,360)}}rn(e,t,n)}var sn=`attached`,cn=1e3,ln=1001,un=1002,dn=1003,fn=1004,pn=1005,mn=1006,hn=1007,gn=1008,_n=1009,vn=1010,yn=1011,bn=1012,xn=1013,Sn=1014,Cn=1015,wn=1016,Tn=1017,En=1018,Dn=1020,On=35902,kn=1021,An=1022,jn=1023,Mn=1024,Nn=1025,Pn=1026,Fn=1027,In=1028,Ln=1029,Rn=1030,zn=1031,Bn=1033,Vn=33776,Hn=33777,Un=33778,Wn=33779,Gn=35840,Kn=35841,qn=35842,Jn=35843,Yn=36196,Xn=37492,Zn=37496,Qn=37808,$n=37809,er=37810,tr=37811,nr=37812,rr=37813,ir=37814,ar=37815,or=37816,sr=37817,cr=37818,lr=37819,ur=37820,dr=37821,fr=36492,pr=36494,mr=36495,hr=36283,gr=36284,_r=36285,vr=36286,yr=2300,br=2301,xr=2302,Sr=2400,Cr=2401,wr=2402,Tr=3200,Er=3201,Dr=`srgb`,Or=`srgb-linear`,kr=`linear`,Ar=`srgb`,jr=7680,Mr=35044,Nr=2e3,Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},Fr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ir=Math.PI/180,Lr=180/Math.PI;function Rr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fr[e&255]+Fr[e>>8&255]+Fr[e>>16&255]+Fr[e>>24&255]+`-`+Fr[t&255]+Fr[t>>8&255]+`-`+Fr[t>>16&15|64]+Fr[t>>24&255]+`-`+Fr[n&63|128]+Fr[n>>8&255]+`-`+Fr[n>>16&255]+Fr[n>>24&255]+Fr[r&255]+Fr[r>>8&255]+Fr[r>>16&255]+Fr[r>>24&255]).toLowerCase()}function zr(e,t,n){return Math.max(t,Math.min(n,e))}function Br(e,t){return(e%t+t)%t}function Vr(e,t,n){return(1-n)*e+n*t}function Hr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ur(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var H=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wr=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gr.makeScale(e,t)),this}rotate(e){return this.premultiply(Gr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gr=new Wr;function Kr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Jr(){let e=qr(`canvas`);return e.style.display=`block`,e}var Yr={};function Xr(e){e in Yr||(Yr[e]=!0,console.warn(e))}function Zr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function Qr(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $r(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ei={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=ti(e.r),e.g=ti(e.g),e.b=ti(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b)),e)},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?kr:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function ti(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ni(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ri=[.64,.33,.3,.6,.15,.06],ii=[.2126,.7152,.0722],ai=[.3127,.329],oi=new Wr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),si=new Wr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ei.define({[Or]:{primaries:ri,whitePoint:ai,transfer:kr,toXYZ:oi,fromXYZ:si,luminanceCoefficients:ii,workingColorSpaceConfig:{unpackColorSpace:Dr},outputColorSpaceConfig:{drawingBufferColorSpace:Dr}},[Dr]:{primaries:ri,whitePoint:ai,transfer:Ar,toXYZ:oi,fromXYZ:si,luminanceCoefficients:ii,outputColorSpaceConfig:{drawingBufferColorSpace:Dr}}});var ci,li=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ci===void 0&&(ci=qr(`canvas`)),ci.width=e.width,ci.height=e.height;let n=ci.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ci}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ti(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ti(t[e]/255)*255):t[e]=ti(t[e]);return{data:t,width:e.width,height:e.height}}else return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ui=0,di=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(fi(r[t].image)):e.push(fi(r[t]))}else e=fi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function fi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?li.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var pi=0,mi=class e extends Pr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ln,i=ln,a=mn,o=gn,s=jn,c=_n,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pi++}),this.uuid=Rr(),this.name=``,this.source=new di(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wr,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x-=Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case un:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y-=Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case un:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null,mi.DEFAULT_MAPPING=300,mi.DEFAULT_ANISOTROPY=1;var hi=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gi=class extends Pr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new hi(0,0,e,t),this.scissorTest=!1,this.viewport=new hi(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new mi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new di(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},_i=class extends gi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vi=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yi=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Si.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Si.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xi.copy(this).projectOnVector(e),this.sub(xi)}reflect(e){return this.sub(xi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xi=new U,Si=new bi,Ci=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ti):Ti.fromBufferAttribute(r,t),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ei.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ei.copy(e.boundingBox)),Ei.applyMatrix4(e.matrixWorld),this.union(Ei)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ni),Pi.subVectors(this.max,Ni),Di.subVectors(e.a,Ni),Oi.subVectors(e.b,Ni),ki.subVectors(e.c,Ni),Ai.subVectors(Oi,Di),ji.subVectors(ki,Oi),Mi.subVectors(Di,ki);let t=[0,-Ai.z,Ai.y,0,-ji.z,ji.y,0,-Mi.z,Mi.y,Ai.z,0,-Ai.x,ji.z,0,-ji.x,Mi.z,0,-Mi.x,-Ai.y,Ai.x,0,-ji.y,ji.x,0,-Mi.y,Mi.x,0];return!Li(t,Di,Oi,ki,Pi)||(t=[1,0,0,0,1,0,0,0,1],!Li(t,Di,Oi,ki,Pi))?!1:(Fi.crossVectors(Ai,ji),t=[Fi.x,Fi.y,Fi.z],Li(t,Di,Oi,ki,Pi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new U,new U,new U,new U,new U,new U,new U,new U],Ti=new U,Ei=new Ci,Di=new U,Oi=new U,ki=new U,Ai=new U,ji=new U,Mi=new U,Ni=new U,Pi=new U,Fi=new U,Ii=new U;function Li(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ii.fromArray(e,a);let o=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),s=t.dot(Ii),c=n.dot(Ii),l=r.dot(Ii);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ri=new Ci,zi=new U,Bi=new U,Vi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ri.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zi.subVectors(e,this.center);let t=zi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(zi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zi.copy(e.center).add(Bi)),this.expandByPoint(zi.copy(e.center).sub(Bi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new U,Ui=new U,Wi=new U,Gi=new U,Ki=new U,qi=new U,Ji=new U,Yi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ui.copy(e).add(t).multiplyScalar(.5),Wi.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Ui);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wi),o=Gi.dot(this.direction),s=-Gi.dot(Wi),c=Gi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ui).addScaledVector(Wi,d),f}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,r,i){Ki.subVectors(t,e),qi.subVectors(n,e),Ji.crossVectors(Ki,qi);let a=this.direction.dot(Ji),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);let s=o*this.direction.dot(qi.crossVectors(Gi,qi));if(s<0)return null;let c=o*this.direction.dot(Ki.cross(Gi));if(c<0||s+c>a)return null;let l=-o*Gi.dot(Ji);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},W=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Xi.setFromMatrixColumn(e,0).length(),i=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qi,e,$i)}lookAt(e,t,n){let r=this.elements;return na.subVectors(e,t),na.lengthSq()===0&&(na.z=1),na.normalize(),ea.crossVectors(n,na),ea.lengthSq()===0&&(Math.abs(n.z)===1?na.x+=1e-4:na.z+=1e-4,na.normalize(),ea.crossVectors(n,na)),ea.normalize(),ta.crossVectors(na,ea),r[0]=ea.x,r[4]=ta.x,r[8]=na.x,r[1]=ea.y,r[5]=ta.y,r[9]=na.y,r[2]=ea.z,r[6]=ta.z,r[10]=na.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],te=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Xi.set(r[0],r[1],r[2]).length(),a=Xi.set(r[4],r[5],r[6]).length(),o=Xi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Zi.copy(this);let s=1/i,c=1/a,l=1/o;return Zi.elements[0]*=s,Zi.elements[1]*=s,Zi.elements[2]*=s,Zi.elements[4]*=c,Zi.elements[5]*=c,Zi.elements[6]*=c,Zi.elements[8]*=l,Zi.elements[9]*=l,Zi.elements[10]*=l,t.setFromRotationMatrix(Zi),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Nr){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Nr){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new U,Zi=new W,Qi=new U(0,0,0),$i=new U(1,1,1),ea=new U,ta=new U,na=new U,ra=new W,ia=new bi,aa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(zr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-zr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(zr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-zr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(zr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-zr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ra.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ra,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ia.setFromEuler(this),this.setFromQuaternion(ia,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER=`XYZ`;var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},sa=0,ca=new U,la=new bi,ua=new W,da=new U,fa=new U,pa=new U,ma=new bi,ha=new U(1,0,0),ga=new U(0,1,0),_a=new U(0,0,1),va={type:`added`},ya={type:`removed`},ba={type:`childadded`,child:null},xa={type:`childremoved`,child:null},Sa=class e extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sa++}),this.uuid=Rr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new aa,r=new bi,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new Wr}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(ha,e)}rotateY(e){return this.rotateOnAxis(ga,e)}rotateZ(e){return this.rotateOnAxis(_a,e)}translateOnAxis(e,t){return ca.copy(e).applyQuaternion(this.quaternion),this.position.add(ca.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ha,e)}translateY(e){return this.translateOnAxis(ga,e)}translateZ(e){return this.translateOnAxis(_a,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ua.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ua.lookAt(fa,da,this.up):ua.lookAt(da,fa,this.up),this.quaternion.setFromRotationMatrix(ua),r&&(ua.extractRotation(r.matrixWorld),la.setFromRotationMatrix(ua),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(va),ba.child=e,this.dispatchEvent(ba),ba.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ya),xa.child=e,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(va),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,pa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,ma,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Sa.DEFAULT_UP=new U(0,1,0),Sa.DEFAULT_MATRIX_AUTO_UPDATE=!0,Sa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ca=new U,wa=new U,Ta=new U,Ea=new U,Da=new U,Oa=new U,ka=new U,Aa=new U,ja=new U,Ma=new U,Na=new hi,Pa=new hi,Fa=new hi,Ia=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ca.subVectors(e,t),r.cross(Ca);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ca.subVectors(r,t),wa.subVectors(n,t),Ta.subVectors(e,t);let a=Ca.dot(Ca),o=Ca.dot(wa),s=Ca.dot(Ta),c=wa.dot(wa),l=wa.dot(Ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ea.x),s.addScaledVector(a,Ea.y),s.addScaledVector(o,Ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Na.setScalar(0),Pa.setScalar(0),Fa.setScalar(0),Na.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,n),Fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Na,i.x),a.addScaledVector(Pa,i.y),a.addScaledVector(Fa,i.z),a}static isFrontFacing(e,t,n,r){return Ca.subVectors(n,t),wa.subVectors(e,t),Ca.cross(wa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ca.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Ca.cross(wa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Da.subVectors(r,n),Oa.subVectors(i,n),Aa.subVectors(e,n);let s=Da.dot(Aa),c=Oa.dot(Aa);if(s<=0&&c<=0)return t.copy(n);ja.subVectors(e,r);let l=Da.dot(ja),u=Oa.dot(ja);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Da,a);Ma.subVectors(e,i);let f=Da.dot(Ma),p=Oa.dot(Ma);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ka.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ka,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Da,a).addScaledVector(Oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},La={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ra={h:0,s:0,l:0},za={h:0,s:0,l:0};function Ba(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ei.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ei.workingColorSpace){return this.r=e,this.g=t,this.b=n,ei.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ei.workingColorSpace){if(e=Br(e,1),t=zr(t,0,1),n=zr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ba(i,r,e+1/3),this.g=Ba(i,r,e),this.b=Ba(i,r,e-1/3)}return ei.toWorkingColorSpace(this,r),this}setStyle(e,t=Dr){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dr){let n=La[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dr){return ei.fromWorkingColorSpace(Va.copy(this),e),Math.round(zr(Va.r*255,0,255))*65536+Math.round(zr(Va.g*255,0,255))*256+Math.round(zr(Va.b*255,0,255))}getHexString(e=Dr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ei.workingColorSpace){ei.fromWorkingColorSpace(Va.copy(this),t);let n=Va.r,r=Va.g,i=Va.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ei.workingColorSpace){return ei.fromWorkingColorSpace(Va.copy(this),t),e.r=Va.r,e.g=Va.g,e.b=Va.b,e}getStyle(e=Dr){ei.fromWorkingColorSpace(Va.copy(this),e);let t=Va.r,n=Va.g,r=Va.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ra),this.setHSL(Ra.h+e,Ra.s+t,Ra.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ra),e.getHSL(za);let n=Vr(Ra.h,za.h,t),r=Vr(Ra.s,za.s,t),i=Vr(Ra.l,za.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Va=new G;G.NAMES=La;var Ha=0,Ua=class extends Pr{static get type(){return`Material`}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ha++}),this.uuid=Rr(),this.name=``,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},Wa=class extends Ua{static get type(){return`MeshBasicMaterial`}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ga=new U,Ka=new H,qa=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Mr,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXYZ(t,Ga.x,Ga.y,Ga.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix4(e),this.setXYZ(t,Ga.x,Ga.y,Ga.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyNormalMatrix(e),this.setXYZ(t,Ga.x,Ga.y,Ga.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.transformDirection(e),this.setXYZ(t,Ga.x,Ga.y,Ga.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ur(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ur(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ur(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ur(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ur(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ur(t,this.array),n=Ur(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ur(t,this.array),n=Ur(n,this.array),r=Ur(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ur(t,this.array),n=Ur(n,this.array),r=Ur(r,this.array),i=Ur(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Ja=class extends qa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ya=class extends qa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Xa=class extends qa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Za=0,Qa=new W,$a=new Sa,eo=new U,to=new Ci,no=new Ci,ro=new U,io=class e extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Za++}),this.uuid=Rr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kr(e)?Ya:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Wr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qa.makeRotationFromQuaternion(e),this.applyMatrix4(Qa),this}rotateX(e){return Qa.makeRotationX(e),this.applyMatrix4(Qa),this}rotateY(e){return Qa.makeRotationY(e),this.applyMatrix4(Qa),this}rotateZ(e){return Qa.makeRotationZ(e),this.applyMatrix4(Qa),this}translate(e,t,n){return Qa.makeTranslation(e,t,n),this.applyMatrix4(Qa),this}scale(e,t,n){return Qa.makeScale(e,t,n),this.applyMatrix4(Qa),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Xa(t,3))}else{for(let n=0,r=t.count;n<r;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];to.setFromBufferAttribute(n),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,to.min),this.boundingBox.expandByPoint(ro),ro.addVectors(this.boundingBox.max,to.max),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(to.min),this.boundingBox.expandByPoint(to.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(to.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];no.setFromBufferAttribute(n),this.morphTargetsRelative?(ro.addVectors(to.min,no.min),to.expandByPoint(ro),ro.addVectors(to.max,no.max),to.expandByPoint(ro)):(to.expandByPoint(no.min),to.expandByPoint(no.max))}to.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ro.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ro));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ro.fromBufferAttribute(a,t),o&&(eo.fromBufferAttribute(e,t),ro.add(eo)),r=Math.max(r,n.distanceToSquared(ro))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new qa(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new qa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ro.fromBufferAttribute(e,t),ro.normalize(),e.setXYZ(t,ro.x,ro.y,ro.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new qa(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ao=new W,oo=new Yi,so=new Vi,co=new U,lo=new U,uo=new U,fo=new U,po=new U,mo=new U,ho=new U,go=new U,K=class extends Sa{constructor(e=new io,t=new Wa){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){mo.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(po.fromBufferAttribute(s,e),a?mo.addScaledVector(po,r):mo.addScaledVector(po.sub(t),r))}t.add(mo)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),oo.copy(e.ray).recast(e.near),!(so.containsPoint(oo.origin)===!1&&(oo.intersectSphere(so,co)===null||oo.origin.distanceToSquared(co)>(e.far-e.near)**2))&&(ao.copy(i).invert(),oo.copy(e.ray).applyMatrix4(ao),!(n.boundingBox!==null&&oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=vo(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=vo(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=vo(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=vo(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function _o(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;go.copy(s),go.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(go);return l<n.near||l>n.far?null:{distance:l,point:go.clone(),object:e}}function vo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,lo),e.getVertexPosition(c,uo),e.getVertexPosition(l,fo);let u=_o(e,t,n,r,lo,uo,fo,ho);if(u){let e=new U;Ia.getBarycoord(ho,lo,uo,fo,e),i&&(u.uv=Ia.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Ia.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Ia.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Ia.getNormal(lo,uo,fo,t.normal),u.face=t,u.barycoord=e}return u}var yo=class e extends io{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Xa(c,3)),this.setAttribute(`normal`,new Xa(l,3)),this.setAttribute(`uv`,new Xa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function xo(e){let t={};for(let n=0;n<e.length;n++){let r=bo(e[n]);for(let e in r)t[e]=r[e]}return t}function So(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Co(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ei.workingColorSpace}var wo={clone:bo,merge:xo},To=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Do=class extends Ua{static get type(){return`ShaderMaterial`}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=To,this.fragmentShader=Eo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=So(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends Sa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=Nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ko=new U,Ao=new H,jo=new H,Mo=class extends Oo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ko.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ko.x,ko.y).multiplyScalar(-e/ko.z),ko.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ko.x,ko.y).multiplyScalar(-e/ko.z)}getViewSize(e,t){return this.getViewBounds(e,Ao,jo),t.subVectors(jo,Ao)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},No=-90,Po=1,Fo=class extends Sa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mo(No,Po,e,t);r.layers=this.layers,this.add(r);let i=new Mo(No,Po,e,t);i.layers=this.layers,this.add(i);let a=new Mo(No,Po,e,t);a.layers=this.layers,this.add(a);let o=new Mo(No,Po,e,t);o.layers=this.layers,this.add(o);let s=new Mo(No,Po,e,t);s.layers=this.layers,this.add(s);let c=new Mo(No,Po,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Io=class extends mi{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lo=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Io(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps===void 0?!1:t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?mn:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new yo(5,5,5),i=new Do({name:`CubemapFromEquirect`,uniforms:bo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=mn),new Fo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ro=new U,zo=new U,Bo=new Wr,Vo=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ro.subVectors(n,t).cross(zo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ro),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bo.getNormalMatrix(e),r=this.coplanarPoint(Ro).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ho=new Vi,Uo=new U,Wo=class{constructor(e=new Vo,t=new Vo,n=new Vo,r=new Vo,i=new Vo,a=new Vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nr){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ho.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ho.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ho)}intersectsSprite(e){return Ho.center.set(0,0,0),Ho.radius=.7071067811865476,Ho.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ho)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Go(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ko(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var qo=class e extends io{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Xa(p,3)),this.setAttribute(`normal`,new Xa(m,3)),this.setAttribute(`uv`,new Xa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wr},alphaMap:{value:null},alphaMapTransform:{value:new Wr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wr}},envmap:{envMap:{value:null},envMapRotation:{value:new Wr},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wr},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wr},alphaTest:{value:0},uvTransform:{value:new Wr}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wr},alphaMap:{value:null},alphaMapTransform:{value:new Wr},alphaTest:{value:0}}},Jo={basic:{uniforms:xo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:xo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:xo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:xo([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:xo([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:xo([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:xo([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:xo([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:xo([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:xo([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:xo([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new Wr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wr}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distanceRGBA:{uniforms:xo([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distanceRGBA_vert,fragmentShader:q.distanceRGBA_frag},shadow:{uniforms:xo([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Jo.physical={uniforms:xo([Jo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wr},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wr},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wr},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wr},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wr},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wr},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wr}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var Yo={r:0,b:0,g:0},Xo=new aa,Zo=new W;function Qo(e,t,n,r,i,a,o){let s=new G(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new K(new yo(1,1,1),new Do({name:`BackgroundCubeMaterial`,uniforms:bo(Jo.backgroundCube.uniforms),vertexShader:Jo.backgroundCube.vertexShader,fragmentShader:Jo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Xo.copy(n.backgroundRotation),Xo.x*=-1,Xo.y*=-1,Xo.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Xo.y*=-1,Xo.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zo.makeRotationFromEuler(Xo)),u.material.toneMapped=ei.getTransfer(r.colorSpace)!==Ar,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new K(new qo(2,2),new Do({name:`BackgroundMaterial`,uniforms:bo(Jo.background.uniforms),vertexShader:Jo.background.vertexShader,fragmentShader:Jo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=ei.getTransfer(r.colorSpace)!==Ar,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Yo,Co(e)),r.buffers.color.setClear(Yo.r,Yo.g,Yo.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g}}function $o(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function es(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function ts(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function ns(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vo,s=new Wr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function rs(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304)if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}else{let a=r.image;if(a&&a.height>0){let o=new Lo(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}else return null}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var is=class extends Oo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},as=4,os=[.125,.215,.35,.446,.526,.582],ss=20,cs=new is,ls=new G,us=null,ds=0,fs=0,ps=!1,ms=(1+Math.sqrt(5))/2,hs=1/ms,gs=[new U(-ms,hs,0),new U(ms,hs,0),new U(-hs,0,ms),new U(hs,0,ms),new U(0,ms,-hs),new U(0,ms,hs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],_s=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){us=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ss(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(us,ds,fs),this._renderer.xr.enabled=ps,e.scissorTest=!1,bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),us=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),fs=this._renderer.getActiveMipmapLevel(),ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:wn,format:jn,colorSpace:Or,depthBuffer:!1},r=ys(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ys(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vs(r)),this._blurMaterial=xs(r,e,t)}return r}_compileMaterial(e){let t=new K(this._lodPlanes[0],e);this._renderer.compile(t,cs)}_sceneToCubeUV(e,t,n,r){let i=new Mo(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(ls),s.toneMapping=0,s.autoClear=!1;let u=new Wa({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new K(new yo,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(ls),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;bs(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cs()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ss());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new K(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;bs(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,cs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=gs[(r-t-1)%gs.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new K(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*ss-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):ss;m>ss&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);let h=[],g=0;for(let e=0;e<ss;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];bs(t,3*v*(r>_-as?r-_+as:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,cs)}};function vs(e){let t=[],n=[],r=[],i=e,a=e-as+1+os.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-as?s=os[o-e+as-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new io;h.setAttribute(`position`,new qa(f,3)),h.setAttribute(`uv`,new qa(p,2)),h.setAttribute(`faceIndex`,new qa(m,1)),t.push(h),i>as&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function ys(e,t,n){let r=new _i(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function bs(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function xs(e,t,n){let r=new Float32Array(ss),i=new U(0,1,0);return new Do({name:`SphericalGaussianBlur`,defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ss(){return new Do({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cs(){return new Do({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ws(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ts(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new _s(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new _s(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Es(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xr(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Ds(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(Kr(n)?Ya:Ja)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Os(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ks(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function As(e,t,n){let r=new WeakMap,i=new hi;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new vi(h,p,m,u);g.type=Cn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function js(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Ms=class extends mi{constructor(e,t,n,r,i,a,o,s,c,l=Pn){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=Sn),n===void 0&&l===1027&&(n=Dn),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?dn:o,this.minFilter=s===void 0?dn:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ns=new mi,Ps=new Ms(1,1),Fs=new vi,Is=new yi,Ls=new Io,Rs=[],zs=[],Bs=new Float32Array(16),Vs=new Float32Array(9),Hs=new Float32Array(4);function Us(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rs[i];if(a===void 0&&(a=new Float32Array(i),Rs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ws(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ks(e,t){let n=zs[t];n===void 0&&(n=new Int32Array(t),zs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2fv(this.addr,t),Gs(n,t)}}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ws(n,t))return;e.uniform3fv(this.addr,t),Gs(n,t)}}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4fv(this.addr,t),Gs(n,t)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Hs.set(r),e.uniformMatrix2fv(this.addr,!1,Hs),Gs(n,r)}}function Qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Vs.set(r),e.uniformMatrix3fv(this.addr,!1,Vs),Gs(n,r)}}function $s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Bs.set(r),e.uniformMatrix4fv(this.addr,!1,Bs),Gs(n,r)}}function ec(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2iv(this.addr,t),Gs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3iv(this.addr,t),Gs(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4iv(this.addr,t),Gs(n,t)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2uiv(this.addr,t),Gs(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3uiv(this.addr,t),Gs(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4uiv(this.addr,t),Gs(n,t)}}function cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Ps.compareFunction=515,a=Ps):a=Ns,n.setTexture2D(t||a,i)}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Is,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ls,i)}function dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Fs,i)}function fc(e){switch(e){case 5126:return qs;case 35664:return Js;case 35665:return Ys;case 35666:return Xs;case 35674:return Zs;case 35675:return Qs;case 35676:return $s;case 5124:case 35670:return ec;case 35667:case 35671:return tc;case 35668:case 35672:return nc;case 35669:case 35673:return rc;case 5125:return ic;case 36294:return ac;case 36295:return oc;case 36296:return sc;case 35678:case 36198:case 36298:case 36306:case 35682:return cc;case 35679:case 36299:case 36307:return lc;case 35680:case 36300:case 36308:case 36293:return uc;case 36289:case 36303:case 36311:case 36292:return dc}}function pc(e,t){e.uniform1fv(this.addr,t)}function mc(e,t){let n=Us(t,this.size,2);e.uniform2fv(this.addr,n)}function hc(e,t){let n=Us(t,this.size,3);e.uniform3fv(this.addr,n)}function gc(e,t){let n=Us(t,this.size,4);e.uniform4fv(this.addr,n)}function _c(e,t){let n=Us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vc(e,t){let n=Us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yc(e,t){let n=Us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bc(e,t){e.uniform1iv(this.addr,t)}function xc(e,t){e.uniform2iv(this.addr,t)}function Sc(e,t){e.uniform3iv(this.addr,t)}function Cc(e,t){e.uniform4iv(this.addr,t)}function wc(e,t){e.uniform1uiv(this.addr,t)}function Tc(e,t){e.uniform2uiv(this.addr,t)}function Ec(e,t){e.uniform3uiv(this.addr,t)}function Dc(e,t){e.uniform4uiv(this.addr,t)}function Oc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Ns,a[e])}function kc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Is,a[e])}function Ac(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ls,a[e])}function jc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Fs,a[e])}function Mc(e){switch(e){case 5126:return pc;case 35664:return mc;case 35665:return hc;case 35666:return gc;case 35674:return _c;case 35675:return vc;case 35676:return yc;case 5124:case 35670:return bc;case 35667:case 35671:return xc;case 35668:case 35672:return Sc;case 35669:case 35673:return Cc;case 5125:return wc;case 36294:return Tc;case 36295:return Ec;case 36296:return Dc;case 35678:case 36198:case 36298:case 36306:case 35682:return Oc;case 35679:case 36299:case 36307:return kc;case 35680:case 36300:case 36308:case 36293:return Ac;case 36289:case 36303:case 36311:case 36292:return jc}}var Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fc(t.type)}},Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mc(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Lc(e,t){e.seq.push(t),e.map[t.id]=t}function Rc(e,t,n){let r=e.name,i=r.length;for(Ic.lastIndex=0;;){let a=Ic.exec(r),o=Ic.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Lc(n,l===void 0?new Nc(s,e,t):new Pc(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new Fc(s),Lc(n,e)),n=e}}}var zc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Rc(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Bc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Vc=37297,Hc=0;function Uc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Wc=new Wr;function Gc(e){ei._getMatrix(Wc,ei.workingColorSpace,e);let t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(ei.getTransfer(e)){case kr:return[t,`LinearTransferOETF`];case Ar:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Kc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Uc(e.getShaderSource(t),r)}else return i}function qc(e,t){let n=Gc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Jc(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yc=new U;function Xc(){return ei.getLuminanceCoefficients(Yc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yc.x.toFixed(4)}, ${Yc.y.toFixed(4)}, ${Yc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(el).join(`
`)}function Qc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $c(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function el(e){return e!==``}function tl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rl=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(e){return e.replace(rl,ol)}var al=new Map;function ol(e,t){let n=q[t];if(n===void 0){let e=al.get(t);if(e!==void 0)n=q[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return il(n)}var sl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(e){return e.replace(sl,ll)}function ll(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ul(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function dl(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function fl(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`;break}return t}function pl(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`;break}return t}function ml(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`;break}return t}function hl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function gl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=dl(n),l=fl(n),u=pl(n),d=ml(n),f=hl(n),p=Zc(n),m=Qc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(el).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(el).join(`
`),_.length>0&&(_+=`
`)):(g=[ul(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(el).join(`
`),_=[ul(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:Jc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,qc(`linearToOutputTexel`,n.outputColorSpace),Xc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(el).join(`
`)),o=il(o),o=tl(o,n),o=nl(o,n),s=il(s),s=tl(s,n),s=nl(s,n),o=cl(o),s=cl(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Bc(i,i.VERTEX_SHADER,y),S=Bc(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h).trim(),r=i.getShaderInfoLog(x).trim(),a=i.getShaderInfoLog(S).trim(),o=!0,s=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Kc(i,x,`vertex`),r=Kc(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:g},fragmentShader:{log:a,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new zc(i,h),T=$c(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Vc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var _l=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yl(e),t.set(e,n)),n}},yl=class{constructor(e){this.id=_l++,this.code=e,this.usedTimes=0}};function bl(e,t,n,r,i,a,o){let s=new oa,c=new vl,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Jo[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=_.isInstancedMesh===!0,te=_.isBatchedMesh===!0,N=!!a.map,P=!!a.matcap,ne=!!x,re=!!a.aoMap,ie=!!a.lightMap,ae=!!a.bumpMap,oe=!!a.normalMap,se=!!a.displacementMap,ce=!!a.emissiveMap,le=!!a.metalnessMap,ue=!!a.roughnessMap,F=a.anisotropy>0,I=a.clearcoat>0,de=a.dispersion>0,L=a.iridescence>0,fe=a.sheen>0,pe=a.transmission>0,me=F&&!!a.anisotropyMap,R=I&&!!a.clearcoatMap,he=I&&!!a.clearcoatNormalMap,z=I&&!!a.clearcoatRoughnessMap,ge=L&&!!a.iridescenceMap,_e=L&&!!a.iridescenceThicknessMap,ve=fe&&!!a.sheenColorMap,ye=fe&&!!a.sheenRoughnessMap,be=!!a.specularMap,xe=!!a.specularColorMap,Se=!!a.specularIntensityMap,Ce=pe&&!!a.transmissionMap,we=pe&&!!a.thicknessMap,Te=!!a.gradientMap,Ee=!!a.alphaMap,De=a.alphaTest>0,Oe=!!a.alphaHash,ke=!!a.extensions,Ae=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let je={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:te,batchingColor:te&&_._colorsTexture!==null,instancing:ee,instancingColor:ee&&_.instanceColor!==null,instancingMorph:ee&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Or,alphaToCoverage:!!a.alphaToCoverage,map:N,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:S,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:f&&se,emissiveMap:ce,normalMapObjectSpace:oe&&a.normalMapType===1,normalMapTangentSpace:oe&&a.normalMapType===0,metalnessMap:le,roughnessMap:ue,anisotropy:F,anisotropyMap:me,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:he,clearcoatRoughnessMap:z,dispersion:de,iridescence:L,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:fe,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:pe,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:a.combine,mapUv:N&&h(a.map.channel),aoMapUv:re&&h(a.aoMap.channel),lightMapUv:ie&&h(a.lightMap.channel),bumpMapUv:ae&&h(a.bumpMap.channel),normalMapUv:oe&&h(a.normalMap.channel),displacementMapUv:se&&h(a.displacementMap.channel),emissiveMapUv:ce&&h(a.emissiveMap.channel),metalnessMapUv:le&&h(a.metalnessMap.channel),roughnessMapUv:ue&&h(a.roughnessMap.channel),anisotropyMapUv:me&&h(a.anisotropyMap.channel),clearcoatMapUv:R&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:he&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ye&&h(a.sheenRoughnessMap.channel),specularMapUv:be&&h(a.specularMap.channel),specularColorMapUv:xe&&h(a.specularColorMap.channel),specularIntensityMapUv:Se&&h(a.specularIntensityMap.channel),transmissionMapUv:Ce&&h(a.transmissionMap.channel),thicknessMapUv:we&&h(a.thicknessMap.channel),alphaMapUv:Ee&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(oe||F),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(N||Ee),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:N&&a.map.isVideoTexture===!0&&ei.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&a.emissiveMap.isVideoTexture===!0&&ei.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ke&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&a.extensions.multiDraw===!0||te)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Jo[t];n=wo.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new gl(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function xl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Sl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Sl),r.length>1&&r.sort(t||Cl),i.length>1&&i.sort(t||Cl)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Tl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new wl,e.set(t,[i])):n>=r.length?(i=new wl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function El(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function Dl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Ol=0;function kl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Al(e){let t=new El,n=Dl(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(kl);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Ol++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function jl(e){let t=new Al(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Ml(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new jl(e),t.set(n,[a])):r>=i.length?(a=new jl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nl=class extends Ua{static get type(){return`MeshDepthMaterial`}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends Ua{static get type(){return`MeshDistanceMaterial`}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Fl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Il=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ll(e,t,n){let r=new Wo,i=new H,a=new H,o=new hi,s=new Nl({depthPacking:Er}),c=new Pl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Do({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Fl,fragmentShader:Il}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new io;m.setAttribute(`position`,new qa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:dn,magFilter:dn};d.map!==null&&d.map.dispose(),d.map=new _i(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new _i(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Rl={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function zl(e,t){function n(){let t=!1,n=new hi,r=null,i=new hi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Rl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new G(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=ee>=1);let N=null,P={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new hi().fromArray(ne),ae=new hi().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),me(!1),R(1),ce(e.CULL_FACE),fe(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return d[t]===n?!1:(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function F(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function I(t){return m===t?!1:(e.useProgram(t),m=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(le(e.BLEND),h=!1);return}if(h===!1&&(ce(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t);break}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(de[n],de[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function pe(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),z(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function R(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function he(t){t!==O&&(M&&e.lineWidth(t),O=t)}function z(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):le(e.POLYGON_OFFSET_FILL)}function ge(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function ve(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function ye(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function je(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ne(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},N=null,P={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new G(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:F,useProgram:I,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:R,setLineWidth:he,setPolygonOffset:z,setScissorTest:ge,activeTexture:_e,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:ke,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:Ae,viewport:je,reset:Pe}}function Bl(e,t,n,r){let i=Vl(r);switch(n){case kn:return e*t;case Mn:return e*t;case Nn:return e*t*2;case In:return e*t/i.components*i.byteLength;case Ln:return e*t/i.components*i.byteLength;case Rn:return e*t*2/i.components*i.byteLength;case zn:return e*t*2/i.components*i.byteLength;case An:return e*t*3/i.components*i.byteLength;case jn:return e*t*4/i.components*i.byteLength;case Bn:return e*t*4/i.components*i.byteLength;case Vn:case Hn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Un:case Wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Kn:case Jn:return Math.max(e,16)*Math.max(t,8)/4;case Gn:case qn:return Math.max(e,8)*Math.max(t,8)/2;case Yn:case Xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Zn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $n:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case er:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case tr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case nr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case rr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ir:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ar:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case or:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case cr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case lr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ur:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fr:case pr:case mr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case hr:case gr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _r:case vr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Vl(e){switch(e){case _n:case vn:return{byteLength:1,components:1};case bn:case yn:case wn:return{byteLength:2,components:1};case Tn:case En:return{byteLength:2,components:4};case Sn:case xn:case Cn:return{byteLength:4,components:1};case On:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}function Hl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):qr(`canvas`)}function h(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?kr:ei.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(){D=0}function k(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e}function A(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(t,i){let a=r.get(t);if(t.isVideoTexture&&he(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function M(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){ae(a,t,i);return}n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){ae(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){oe(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let N={[cn]:e.REPEAT,[ln]:e.CLAMP_TO_EDGE,[un]:e.MIRRORED_REPEAT},P={[dn]:e.NEAREST,[fn]:e.NEAREST_MIPMAP_NEAREST,[pn]:e.NEAREST_MIPMAP_LINEAR,[mn]:e.LINEAR,[hn]:e.LINEAR_MIPMAP_NEAREST,[gn]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,N[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,N[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,N[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,P[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,P[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=A(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=z(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);re(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===Fn,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture)if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,m,v,p.data)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023)if(m!==null)if(T){if(D)if(o.layerUpdates.size>0){let r=Bl(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0);else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}else if(o.isDataArrayTexture)if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D)if(o.layerUpdates.size>0){let t=Bl(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E)if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}else if(w.length>0){if(T&&E){let t=ge(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=ge(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ei.getPrimaries(ei.workingColorSpace),r=o.colorSpace===``?null:ei.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=z(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);re(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=me(n);R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=me(n);r&&R(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,(!a.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),j(i.depthTexture,0);let o=a.__webglTexture,c=me(i);if(i.depthTexture.format===1026)R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);le(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)}function I(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&R(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a);n.bindTexture(e.TEXTURE_2D,o.__webglTexture),re(e.TEXTURE_2D,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),g(a)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&ue(t)}function de(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}}let L=[],fe=[];function pe(t){if(t.samples>0){if(R(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(L.length=0,fe.length=0,L.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(L.push(l),fe.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function me(e){return Math.min(i.maxSamples,e.samples)}function R(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ei.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=M,this.setTexture3D=ee,this.setTextureCube=te,this.rebindTextures=F,this.setupRenderTarget=I,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=R}function Ul(e,t){function n(n,r=``){let i,a=ei.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Wl=class extends Mo{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Y=class extends Sa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Gl={type:`move`},Kl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Y,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Y,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Y,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Y;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ql=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jl=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new mi,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Do({vertexShader:ql,fragmentShader:Jl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new qo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends Pr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=new Yl,h=t.getContextAttributes(),g=null,_=null,v=[],y=[],b=new H,x=null,S=new Mo;S.viewport=new hi;let C=new Mo;C.viewport=new hi;let w=[S,C],T=new Wl,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=v[e];return t===void 0&&(t=new Kl,v[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=v[e];return t===void 0&&(t=new Kl,v[e]=t),t.getGripSpace()},this.getHand=function(e){let t=v[e];return t===void 0&&(t=new Kl,v[e]=t),t.getHandSpace()};function O(e){let t=y.indexOf(e.inputSource);if(t===-1)return;let n=v[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){r.removeEventListener(`select`,O),r.removeEventListener(`selectstart`,O),r.removeEventListener(`selectend`,O),r.removeEventListener(`squeeze`,O),r.removeEventListener(`squeezestart`,O),r.removeEventListener(`squeezeend`,O),r.removeEventListener(`end`,k),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<v.length;e++){let t=y[e];t!==null&&(y[e]=null,v[e].disconnect(t))}E=null,D=null,m.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,_=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(g=e.getRenderTarget(),r.addEventListener(`select`,O),r.addEventListener(`selectstart`,O),r.addEventListener(`selectend`,O),r.addEventListener(`squeeze`,O),r.addEventListener(`squeezestart`,O),r.addEventListener(`squeezeend`,O),r.addEventListener(`end`,k),r.addEventListener(`inputsourceschange`,A),h.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let n={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new _i(f.framebufferWidth,f.framebufferHeight,{format:jn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let n=null,a=null,o=null;h.depth&&(o=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=h.stencil?Fn:Pn,a=h.stencil?Dn:Sn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new _i(d.textureWidth,d.textureHeight,{format:jn,type:_n,depthTexture:new Ms(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=y.indexOf(n);r>=0&&(y[r]=null,v[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=y.indexOf(n);if(r===-1){for(let e=0;e<v.length;e++)if(e>=y.length){y.push(n),r=e;break}else if(y[e]===null){y[e]=n,r=e;break}if(r===-1)break}let i=v[r];i&&i.connect(n)}}let j=new U,M=new U;function ee(e,t,n){j.setFromMatrixPosition(t.matrixWorld),M.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(M),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;m.texture!==null&&(m.depthNear>0&&(t=m.depthNear),m.depthFar>0&&(n=m.depthFar)),T.near=C.near=S.near=t,T.far=C.far=S.far=n,(E!==T.near||D!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far),S.layers.mask=e.layers.mask|2,C.layers.mask=e.layers.mask|4,T.layers.mask=S.layers.mask|C.layers.mask;let i=e.parent,a=T.cameras;te(T,i);for(let e=0;e<a.length;e++)te(a[e],i);a.length===2?ee(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),N(e,T,i)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Lr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&f===null))return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)};let P=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let n=!1;t.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(_,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(_))}let o=w[r];o===void 0&&(o=new Mo,o.layers.enable(r),o.viewport=new hi,w[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(T.matrix.copy(o.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),n===!0&&T.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=u.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&m.init(e,n,r.renderState)}}for(let e=0;e<v.length;e++){let t=y[e],n=v[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new Go;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Zl=new aa,Ql=new W;function $l(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Co(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Zl.copy(o),Zl.x*=-1,Zl.y*=-1,Zl.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Zl.y*=-1,Zl.z*=-1),e.envMapRotation.value.setFromMatrix4(Ql.makeRotationFromEuler(Zl)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function eu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var tu=class{constructor(e={}){let{canvas:t=Jr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dr,this.toneMapping=0,this.toneMappingExposure=1;let y=this,b=!1,x=0,S=0,C=null,w=-1,T=null,E=new hi,D=new hi,O=null,k=new G(0),A=0,j=t.width,M=t.height,ee=1,te=null,N=null,P=new hi(0,0,j,M),ne=new hi(0,0,j,M),re=!1,ie=new Wo,ae=!1,oe=!1,se=new W,ce=new W,le=new U,ue=new hi,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function de(){return C===null?ee:1}let L=n;function fe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r170`),t.addEventListener(`webglcontextlost`,Le,!1),t.addEventListener(`webglcontextrestored`,Re,!1),t.addEventListener(`webglcontextcreationerror`,ze,!1),L===null){let t=`webgl2`;if(L=fe(t,e),L===null)throw fe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let pe,me,R,he,z,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe;function Fe(){pe=new Es(L),pe.init(),Me=new Ul(L,pe),me=new ts(L,pe,e,Me),R=new zl(L,pe),me.reverseDepthBuffer&&d&&R.buffers.depth.setReversed(!0),he=new ks(L),z=new xl,ge=new Hl(L,pe,R,z,me,Me,he),_e=new rs(y),ve=new Ts(y),ye=new Ko(L),Ne=new $o(L,ye),be=new Ds(L,ye,he,Ne),xe=new js(L,be,ye,he),ke=new As(L,me,ge),Ee=new ns(z),Se=new bl(y,_e,ve,pe,me,Ne,Ee),Ce=new $l(y,z),we=new Tl,Te=new Ml(pe),Oe=new Qo(y,_e,ve,R,xe,f,s),De=new Ll(y,xe,me),Pe=new eu(L,he,me,R),Ae=new es(L,pe,he),je=new Os(L,pe,he),he.programs=Se.programs,y.capabilities=me,y.extensions=pe,y.properties=z,y.renderLists=we,y.shadowMap=De,y.state=R,y.info=he}Fe();let Ie=new Xl(y,L);this.xr=Ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(e){e!==void 0&&(ee=e,this.setSize(j,M,!1))},this.getSize=function(e){return e.set(j,M)},this.setSize=function(e,n,r=!0){if(Ie.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}j=e,M=n,t.width=Math.floor(e*ee),t.height=Math.floor(n*ee),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(j*ee,M*ee).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,M=n,ee=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(P)},this.setViewport=function(e,t,n,r){e.isVector4?P.set(e.x,e.y,e.z,e.w):P.set(e,t,n,r),R.viewport(E.copy(P).multiplyScalar(ee).round())},this.getScissor=function(e){return e.copy(ne)},this.setScissor=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),R.scissor(D.copy(ne).multiplyScalar(ee).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(e){R.setScissorTest(re=e)},this.setOpaqueSort=function(e){te=e},this.setTransparentSort=function(e){N=e},this.getClearColor=function(e){return e.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Oe.getClearColor(),r=Oe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,L.clearBufferuiv(L.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,L.clearBufferiv(L.COLOR,0,m))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Le,!1),t.removeEventListener(`webglcontextrestored`,Re,!1),t.removeEventListener(`webglcontextcreationerror`,ze,!1),we.dispose(),Te.dispose(),z.dispose(),_e.dispose(),ve.dispose(),xe.dispose(),Ne.dispose(),Pe.dispose(),Se.dispose(),Ie.dispose(),Ie.removeEventListener(`sessionstart`,Ke),Ie.removeEventListener(`sessionend`,qe),Je.stop()};function Le(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function Re(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=he.autoReset,t=De.enabled,n=De.autoUpdate,r=De.needsUpdate,i=De.type;Fe(),he.autoReset=e,De.enabled=t,De.autoUpdate=n,De.needsUpdate=r,De.type=i}function ze(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Be(e){let t=e.target;t.removeEventListener(`dispose`,Be),Ve(t)}function Ve(e){He(e),z.remove(e)}function He(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=F);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=tt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ne.setup(i,r,s,n,c);let h,g=Ae;if(c!==null&&(h=ye.get(c),g=je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*de()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*de()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ye.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ue(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,B(e,t,n),e.side=0,e.needsUpdate=!0,B(e,t,n),e.side=2):B(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=Te.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ue(a,n,e),r.add(a)}else Ue(t,n,e),r.add(t)}),v.pop(),g=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){z.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let We=null;function Ge(e){We&&We(e)}function Ke(){Je.stop()}function qe(){Je.start()}let Je=new Go;Je.setAnimationLoop(Ge),typeof self<`u`&&Je.setContext(self),this.setAnimationLoop=function(e){We=e,Ie.setAnimationLoop(e),e===null?Je.stop():Je.start()},Ie.addEventListener(`sessionstart`,Ke),Ie.addEventListener(`sessionend`,qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(t),t=Ie.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=Te.get(e,v.length),g.init(t),v.push(g),ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ie.setFromProjectionMatrix(ce),oe=this.localClippingEnabled,ae=Ee.init(this.clippingPlanes,oe),h=we.get(e,_.length),h.init(),_.push(h),Ie.enabled===!0&&Ie.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&Ye(e,t,-1/0,y.sortObjects)}Ye(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(te,N),I=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,I&&Oe.addToRenderList(h,e),this.info.render.frame++,ae===!0&&Ee.beginShadows();let n=g.state.shadowsArray;De.render(n,e,t),ae===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];Ze(r,i,e,a)}I&&Oe.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Xe(h,e,r,r.viewport)}}else i.length>0&&Ze(r,i,e,t),I&&Oe.render(e),Xe(h,e,t);C!==null&&(ge.updateMultisampleRenderTarget(C),ge.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),Ne.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],ae===!0&&Ee.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function Ye(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ie.intersectsSprite(e)){r&&ue.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ce);let t=xe.update(e),i=e.material;i.visible&&h.push(e,t,i,n,ue.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ie.intersectsObject(e))){let t=xe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ue.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ue.copy(e.boundingSphere.center)),ue.applyMatrix4(e.matrixWorld).applyMatrix4(ce)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,ue.z,o)}}else i.visible&&h.push(e,t,i,n,ue.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ye(i[e],t,n,r)}function Xe(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),ae===!0&&Ee.setGlobalState(y.clippingPlanes,n),r&&R.viewport(E.copy(r)),i.length>0&&Qe(i,t,n),a.length>0&&Qe(a,t,n),o.length>0&&Qe(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ze(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new _i(1,1,{generateMipmaps:!0,type:pe.has(`EXT_color_buffer_half_float`)||pe.has(`EXT_color_buffer_float`)?wn:_n,minFilter:gn,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ei.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z,o.w);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(k),A=y.getClearAlpha(),A<1&&y.setClearColor(16777215,.5),y.clear(),I&&Oe.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),ae===!0&&Ee.setGlobalState(y.clippingPlanes,r),Qe(e,n,r),ge.updateMultisampleRenderTarget(a),ge.updateRenderTargetMipmap(a),pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,$e(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(ge.updateMultisampleRenderTarget(a),ge.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(k,A),l!==void 0&&(r.viewport=l),y.toneMapping=c}function Qe(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&$e(o,t,n,s,c,l)}}function $e(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function B(e,t,n){t.isScene!==!0&&(t=F);let r=z.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ve:_e).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Be),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return et(e,s),u}else s.uniforms=Se.getUniforms(e),e.onBeforeCompile(s,y),u=Se.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Ee.uniform),et(e,s),r.needsLights=rt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function V(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=zc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function et(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tt(e,t,n,r,i){t.isScene!==!0&&(t=F),ge.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Or,c=(r.isMeshStandardMaterial?ve:_e).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=z.get(r),b=g.state.lights;if(ae===!0&&(oe===!0||e!==T)){let t=e===T&&r.id===w;Ee.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ee.numPlanes||v.numIntersection!==Ee.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=B(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(R.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){R.buffers.depth.getReversed()?(se.copy(e.projectionMatrix),Qr(se),$r(se),k.setValue(L,`projectionMatrix`,se)):k.setValue(L,`projectionMatrix`,e.projectionMatrix),k.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(L,le.setFromMatrixPosition(e.matrixWorld)),me.logarithmicDepthBuffer&&k.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(L,i,`bindMatrix`),k.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(L,`boneTexture`,e.boneTexture,ge))}i.isBatchedMesh&&(k.setOptional(L,i,`batchingTexture`),k.setValue(L,`batchingTexture`,i._matricesTexture,ge),k.setOptional(L,i,`batchingIdTexture`),k.setValue(L,`batchingIdTexture`,i._indirectTexture,ge),k.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(L,`batchingColorTexture`,i._colorsTexture,ge));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&ke.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(L,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(L,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&nt(A,O),a&&r.fog===!0&&Ce.refreshFogUniforms(A,a),Ce.refreshMaterialUniforms(A,r,ee,M,g.state.transmissionRenderTarget[e.id]),zc.upload(L,V(v),A,ge)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(zc.upload(L,V(v),A,ge),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(L,`center`,i.center),k.setValue(L,`modelViewMatrix`,i.modelViewMatrix),k.setValue(L,`normalMatrix`,i.normalMatrix),k.setValue(L,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Pe.update(n,S),Pe.bind(n,S)}}return S}function nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=n;let r=z.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||pe.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=z.get(e);if(s.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(L.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ge.setupRenderTarget(e);else if(s.__hasExternalTextures)ge.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ge.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&ge.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(P).multiplyScalar(ee).floor(),D.copy(ne).multiplyScalar(ee).floor(),O=re;if(R.bindFramebuffer(L.FRAMEBUFFER,i)&&r&&R.drawBuffers(e,i),R.viewport(E),R.scissor(D),R.setScissorTest(O),a){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=z.get(e.texture),i=t||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){R.bindFramebuffer(L.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!me.textureFormatReadable(s)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!me.textureTypeReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Me.convert(s),Me.convert(c),a)}finally{let e=C===null?null:z.get(C).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!me.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!me.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,s);let e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,e),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Me.convert(c),Me.convert(l),0);let o=C===null?null:z.get(C).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,o);let u=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zr(L,u,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.deleteBuffer(e),L.deleteSync(u),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){e.isTexture!==!0&&(Xr(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ge.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0){e.isTexture!==!0&&(Xr(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],i=arguments[3]||0,n=null);let a,o,s,c,l,u,d,f,p,m=e.isCompressedTexture?e.mipmaps[i]:e.image;n===null?(a=m.width,o=m.height,s=m.depth||1,c=0,l=0,u=0):(a=n.max.x-n.min.x,o=n.max.y-n.min.y,s=n.isBox3?n.max.z-n.min.z:1,c=n.min.x,l=n.min.y,u=n.isBox3?n.min.z:0),r===null?(d=0,f=0,p=0):(d=r.x,f=r.y,p=r.z);let h=Me.convert(t.format),g=Me.convert(t.type),_;t.isData3DTexture?(ge.setTexture3D(t,0),_=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ge.setTexture2DArray(t,0),_=L.TEXTURE_2D_ARRAY):(ge.setTexture2D(t,0),_=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let v=L.getParameter(L.UNPACK_ROW_LENGTH),y=L.getParameter(L.UNPACK_IMAGE_HEIGHT),b=L.getParameter(L.UNPACK_SKIP_PIXELS),x=L.getParameter(L.UNPACK_SKIP_ROWS),S=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,m.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,m.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,c),L.pixelStorei(L.UNPACK_SKIP_ROWS,l),L.pixelStorei(L.UNPACK_SKIP_IMAGES,u);let C=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isRenderTargetTexture||e.isDepthTexture){let n=z.get(e),r=z.get(t),m=z.get(n.__renderTarget),h=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,m.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,h.__webglFramebuffer);for(let n=0;n<s;n++)C&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,u+n),e.isDepthTexture?(w&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,i,p+n),L.blitFramebuffer(c,l,a,o,d,f,a,o,L.DEPTH_BUFFER_BIT,L.NEAREST)):w?L.copyTexSubImage3D(_,i,d,f,p+n,c,l,a,o):L.copyTexSubImage2D(_,i,d,f,p+n,c,l,a,o);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(_,i,d,f,p,a,o,s,h,m.data):L.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,i,d,f,a,o,h,g,m.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,i,d,f,m.width,m.height,h,m.data):L.texSubImage2D(L.TEXTURE_2D,i,d,f,a,o,h,g,m);L.pixelStorei(L.UNPACK_ROW_LENGTH,v),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,y),L.pixelStorei(L.UNPACK_SKIP_PIXELS,b),L.pixelStorei(L.UNPACK_SKIP_ROWS,x),L.pixelStorei(L.UNPACK_SKIP_IMAGES,S),i===0&&t.generateMipmaps&&L.generateMipmap(_),R.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return e.isTexture!==!0&&(Xr(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),Xr(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&ge.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ge.setTextureCube(e,0):e.isData3DTexture?ge.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ge.setTexture2DArray(e,0):ge.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,R.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ei._getDrawingBufferColorSpace(e),t.unpackColorSpace=ei._getUnpackColorSpace()}},nu=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ru=class extends Sa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new aa,this.environmentIntensity=1,this.environmentRotation=new aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},iu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Mr,this.updateRanges=[],this.version=0,this.uuid=Rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},au=new U,ou=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)au.fromBufferAttribute(this,t),au.applyMatrix4(e),this.setXYZ(t,au.x,au.y,au.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)au.fromBufferAttribute(this,t),au.applyNormalMatrix(e),this.setXYZ(t,au.x,au.y,au.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)au.fromBufferAttribute(this,t),au.transformDirection(e),this.setXYZ(t,au.x,au.y,au.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ur(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ur(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ur(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ur(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ur(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ur(t,this.array),n=Ur(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ur(t,this.array),n=Ur(n,this.array),r=Ur(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ur(t,this.array),n=Ur(n,this.array),r=Ur(r,this.array),i=Ur(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new qa(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},su=class extends Ua{static get type(){return`SpriteMaterial`}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new G(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cu,lu=new U,uu=new U,du=new U,fu=new H,pu=new H,mu=new W,hu=new U,gu=new U,_u=new U,vu=new H,yu=new H,bu=new H,xu=class extends Sa{constructor(e=new su){if(super(),this.isSprite=!0,this.type=`Sprite`,cu===void 0){cu=new io;let e=new iu(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);cu.setIndex([0,1,2,0,2,3]),cu.setAttribute(`position`,new ou(e,3,0,!1)),cu.setAttribute(`uv`,new ou(e,2,3,!1))}this.geometry=cu,this.material=e,this.center=new H(.5,.5)}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),uu.setFromMatrixScale(this.matrixWorld),mu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),du.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uu.multiplyScalar(-du.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Su(hu.set(-.5,-.5,0),du,a,uu,r,i),Su(gu.set(.5,-.5,0),du,a,uu,r,i),Su(_u.set(.5,.5,0),du,a,uu,r,i),vu.set(0,0),yu.set(1,0),bu.set(1,1);let o=e.ray.intersectTriangle(hu,gu,_u,!1,lu);if(o===null&&(Su(gu.set(-.5,.5,0),du,a,uu,r,i),yu.set(0,1),o=e.ray.intersectTriangle(hu,_u,gu,!1,lu),o===null))return;let s=e.ray.origin.distanceTo(lu);s<e.near||s>e.far||t.push({distance:s,point:lu.clone(),uv:Ia.getInterpolation(lu,hu,gu,_u,vu,yu,bu,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Su(e,t,n,r,i,a){fu.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?pu.copy(fu):(pu.x=a*fu.x-i*fu.y,pu.y=i*fu.x+a*fu.y),e.copy(t),e.x+=pu.x,e.y+=pu.y,e.applyMatrix4(mu)}var Cu=new U,wu=new hi,Tu=new hi,Eu=new U,Du=new W,Ou=new U,ku=new Vi,Au=new W,ju=new Yi,Mu=class extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=sn,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ou),this.boundingBox.expandByPoint(Ou)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ou),this.boundingSphere.expandByPoint(Ou)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ku.copy(this.boundingSphere),ku.applyMatrix4(r),e.ray.intersectsSphere(ku)!==!1&&(Au.copy(r).invert(),ju.copy(e.ray).applyMatrix4(Au),!(this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new hi,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;wu.fromBufferAttribute(r.attributes.skinIndex,e),Tu.fromBufferAttribute(r.attributes.skinWeight,e),Cu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=Tu.getComponent(e);if(r!==0){let i=wu.getComponent(e);Du.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Eu.copy(Cu).applyMatrix4(Du),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},Nu=class extends Sa{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Pu=class extends mi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=dn,l=dn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fu=new W,Iu=new W,Lu=class e{constructor(e=[],t=[]){this.uuid=Rr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Iu;Fu.multiplyMatrices(i,t[r]),Fu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pu(t,e,e,jn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new Nu),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ru=class extends qa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zu=new W,Bu=new W,Vu=[],Hu=new Ci,Uu=new W,Wu=new K,Gu=new Vi,Ku=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ru(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Uu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zu),Hu.copy(e.boundingBox).applyMatrix4(zu),this.boundingBox.union(Hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zu),Gu.copy(e.boundingSphere).applyMatrix4(zu),this.boundingSphere.union(Gu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Wu.geometry=this.geometry,Wu.material=this.material,Wu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gu.copy(this.boundingSphere),Gu.applyMatrix4(n),e.ray.intersectsSphere(Gu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,zu),Bu.multiplyMatrices(n,zu),Wu.matrixWorld=Bu,Wu.raycast(e,Vu);for(let e=0,n=Vu.length;e<n;e++){let n=Vu[e];n.instanceId=i,n.object=this,t.push(n)}Vu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ru(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pu(new Float32Array(r*this.count),r,this.count,In,Cn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},qu=class extends mi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ju=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,r=[],i=[],a=[],o=new U,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(zr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(zr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yu=class extends Ju{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xu=class extends Yu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Zu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Qu=new U,$u=new Zu,ed=new Zu,td=new Zu,nd=class extends Ju{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Qu.subVectors(r[0],r[1]).add(r[0]),c=Qu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Qu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Qu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),$u.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ed.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),td.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&($u.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ed.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),td.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set($u.calc(s),ed.calc(s),td.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function id(e,t){let n=1-e;return n*n*t}function ad(e,t){return 2*(1-e)*e*t}function od(e,t){return e*e*t}function sd(e,t,n,r){return id(e,t)+ad(e,n)+od(e,r)}function cd(e,t){let n=1-e;return n*n*n*t}function ld(e,t){let n=1-e;return 3*n*n*e*t}function ud(e,t){return 3*(1-e)*e*e*t}function dd(e,t){return e*e*e*t}function fd(e,t,n,r,i){return cd(e,t)+ld(e,n)+ud(e,r)+dd(e,i)}var pd=class extends Ju{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fd(e,r.x,i.x,a.x,o.x),fd(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},md=class extends Ju{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fd(e,r.x,i.x,a.x,o.x),fd(e,r.y,i.y,a.y,o.y),fd(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hd=class extends Ju{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gd=class extends Ju{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_d=class extends Ju{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(sd(e,r.x,i.x,a.x),sd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vd=class extends Ju{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(sd(e,r.x,i.x,a.x),sd(e,r.y,i.y,a.y),sd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yd=class extends Ju{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(rd(o,s.x,c.x,l.x,u.x),rd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},bd=Object.freeze({__proto__:null,ArcCurve:Xu,CatmullRomCurve3:nd,CubicBezierCurve:pd,CubicBezierCurve3:md,EllipseCurve:Yu,LineCurve:hd,LineCurve3:gd,QuadraticBezierCurve:_d,QuadraticBezierCurve3:vd,SplineCurve:yd}),xd=class extends Ju{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new bd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new bd[n.type]().fromJSON(n))}return this}},Sd=class extends xd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hd(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new _d(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new pd(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new yd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Yu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cd=class e extends io{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=zr(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Xa(a,3)),this.setAttribute(`uv`,new Xa(o,2)),this.setAttribute(`normal`,new Xa(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},wd=class e extends Cd{constructor(e=1,t=1,n=4,r=8){let i=new Sd;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},Td=class e extends io{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Xa(a,3)),this.setAttribute(`normal`,new Xa(o,3)),this.setAttribute(`uv`,new Xa(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ed=class e extends io{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Xa(u,3)),this.setAttribute(`normal`,new Xa(d,3)),this.setAttribute(`uv`,new Xa(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dd=class e extends Ed{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Od=class e extends io{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Xa(i,3)),this.setAttribute(`normal`,new Xa(i.slice(),3)),this.setAttribute(`uv`,new Xa(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},kd=class e extends Od{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ad=class e extends io{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Xa(p,3)),this.setAttribute(`normal`,new Xa(m,3)),this.setAttribute(`uv`,new Xa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},jd=class e extends io{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new U,u=new U,d=new U;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Xa(o,3)),this.setAttribute(`normal`,new Xa(s,3)),this.setAttribute(`uv`,new Xa(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Md=class e extends io{constructor(e=new vd(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Xa(u,3)),this.setAttribute(`normal`,new Xa(d,3)),this.setAttribute(`uv`,new Xa(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new bd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Nd=class extends Ua{static get type(){return`MeshPhongMaterial`}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new G(16777215),this.specular=new G(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pd=class extends Ua{static get type(){return`MeshLambertMaterial`}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Fd(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Id(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ld=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Rd=class extends Ld{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sr,endingEnd:Sr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cr:i=e,o=2*t-n;break;case wr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Cr:a=e,s=2*n-t;break;case wr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},zd=class extends Ld{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Bd=class extends Ld{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fd(t,this.TimeBufferType),this.values=Fd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fd(e.times,Array),values:Fd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case xr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return xr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Id(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Vd.prototype.TimeBufferType=Float32Array,Vd.prototype.ValueBufferType=Float32Array,Vd.prototype.DefaultInterpolation=br;var Hd=class extends Vd{constructor(e,t,n){super(e,t,n)}};Hd.prototype.ValueTypeName=`bool`,Hd.prototype.ValueBufferType=Array,Hd.prototype.DefaultInterpolation=yr,Hd.prototype.InterpolantFactoryMethodLinear=void 0,Hd.prototype.InterpolantFactoryMethodSmooth=void 0;var Ud=class extends Vd{};Ud.prototype.ValueTypeName=`color`;var Wd=class extends Vd{};Wd.prototype.ValueTypeName=`number`;var Gd=class extends Ld{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bi.slerpFlat(i,0,a,c-o,a,c,s);return i}},Kd=class extends Vd{InterpolantFactoryMethodLinear(e){return new Gd(this.times,this.values,this.getValueSize(),e)}};Kd.prototype.ValueTypeName=`quaternion`,Kd.prototype.InterpolantFactoryMethodSmooth=void 0;var qd=class extends Vd{constructor(e,t,n){super(e,t,n)}};qd.prototype.ValueTypeName=`string`,qd.prototype.ValueBufferType=Array,qd.prototype.DefaultInterpolation=yr,qd.prototype.InterpolantFactoryMethodLinear=void 0,qd.prototype.InterpolantFactoryMethodSmooth=void 0;var Jd=class extends Vd{};Jd.prototype.ValueTypeName=`vector`;var Yd=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},Xd=class{constructor(e){this.manager=e===void 0?Yd:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Zd=class extends Sa{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qd=class extends Zd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Sa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$d=new W,ef=new U,tf=new U,nf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new hi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),$d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rf=class extends nf{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},af=class extends Zd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Sa.DEFAULT_UP),this.updateMatrix(),this.target=new Sa,this.shadow=new rf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},of=`\\[\\]\\.:\\/`,sf=RegExp(`[\\[\\]\\.:\\/]`,`g`),cf=`[^\\[\\]\\.:\\/]`,lf=`[^`+of.replace(`\\.`,``)+`]`,uf=`((?:WC+[\\/:])*)`.replace(`WC`,cf),df=`(WCOD+)?`.replace(`WCOD`,lf),ff=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cf),pf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cf),mf=RegExp(`^`+uf+df+ff+pf+`$`),hf=[`material`,`materials`,`bones`,`map`],gf=class{constructor(e,t,n){let r=n||_f.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_f=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sf,``)}static parseTrackName(e){let t=mf.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_f.Composite=gf,_f.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_f.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_f.prototype.GetterByBindingType=[_f.prototype._getValue_direct,_f.prototype._getValue_array,_f.prototype._getValue_arrayElement,_f.prototype._getValue_toArray],_f.prototype.SetterByBindingTypeAndVersioning=[[_f.prototype._setValue_direct,_f.prototype._setValue_direct_setNeedsUpdate,_f.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_array,_f.prototype._setValue_array_setNeedsUpdate,_f.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_arrayElement,_f.prototype._setValue_arrayElement_setNeedsUpdate,_f.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_fromArray,_f.prototype._setValue_fromArray_setNeedsUpdate,_f.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`170`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`170`);function vf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new io,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=yf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=yf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function yf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new qa(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function bf(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${~~(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}function xf(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sf(e,t,n){let r=new Float32Array(e*t);for(let e=0;e<r.length;e++)r[e]=n();return r}var Cf=e=>e*e*(3-2*e);function wf(e,t,n,r,i){let a=Math.floor(r),o=Math.floor(i),s=Cf(r-a),c=Cf(i-o),l=(a%t+t)%t,u=(o%n+n)%n,d=(l+1)%t,f=(u+1)%n,p=e[u*t+l],m=e[u*t+d],h=e[f*t+l],g=e[f*t+d];return(p+(m-p)*s)*(1-c)+(h+(g-h)*s)*c}function Tf(e,t,{fx:n=4,fy:r=4,octaves:i=5,gain:a=.5,graine:o=1}={}){let s=xf(o),c=new Float32Array(e*t),l=[];for(let e=0;e<i;e++){let t=n<<e,i=r<<e;l.push([Sf(t,i,s),t,i])}let u=0,d=1;for(let e=0;e<i;e++)u+=d,d*=a;for(let n=0;n<t;n++)for(let r=0;r<e;r++){let o=0;d=1;for(let s=0;s<i;s++){let[i,c,u]=l[s];o+=wf(i,c,u,r/e*c,n/t*u)*d,d*=a}c[n*e+r]=o/u}return c}var Ef=(e,t,n)=>e+(t-e)*n,Df=e=>[e>>16&255,e>>8&255,e&255],Of=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function kf(e,{répéter:t=!0,couleur:n=!0}={}){let r=new qu(e);return t&&(r.wrapS=r.wrapT=cn),r.magFilter=mn,r.minFilter=hn,r.generateMipmaps=!0,n&&(r.colorSpace=Dr),r}function Af(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function jf(e,t,n){let r=Af(e,t),i=r.getContext(`2d`),a=i.createImageData(e,t),o=a.data;for(let r=0,i=0;r<t;r++)for(let t=0;t<e;t++,i++){let[e,a,s,c=255]=n(t,r,i);o[i*4]=e,o[i*4+1]=a,o[i*4+2]=s,o[i*4+3]=c}return i.putImageData(a,0,0),r}function Mf(e=256){let t=Tf(e,e,{fx:4,fy:4,octaves:6,graine:11}),n=Tf(e,e,{fx:32,fy:32,octaves:3,graine:12}),r=Df(2244634),i=Df(4880940),a=Df(9089096),o=Df(12109920);return jf(e,e,(e,s,c)=>{let l=t[c],u=n[c],d=l<.5?r.map((e,t)=>Ef(e,i[t],Of((l-.25)/.25))):i.map((e,t)=>Ef(e,a[t],Of((l-.5)/.3)));return u>.68&&(d=d.map((e,t)=>Ef(e,o[t],Of((u-.68)*2.2)))),u<.3&&(d=d.map(e=>e*(.65+u))),d})}function Nf(e=256){let t=Tf(e,e,{fx:24,fy:2,octaves:4,graine:21}),n=Tf(e,e,{fx:4,fy:4,octaves:5,graine:22}),r=Tf(e,e,{fx:6,fy:6,octaves:4,graine:23}),i=Df(2760212),a=Df(5915696),o=Df(9073748),s=Df(4876842);return jf(e,e,(e,c,l)=>{let u=t[l],d=n[l],f=i.map((e,t)=>Ef(e,a[t],Of(u*1.4-.2)));return u>.62&&(f=f.map((e,t)=>Ef(e,o[t],Of((u-.62)*2.5)*.7))),u<.32&&(f=f.map(e=>e*.6)),r[l]>.62&&(f=f.map((e,t)=>Ef(e,s[t],Of((r[l]-.62)*2.6)))),f.map(e=>e*(.85+d*.3))})}function Pf(e=256){let t=Tf(e,e,{fx:4,fy:4,octaves:6,graine:31}),n=Tf(e,e,{fx:48,fy:48,octaves:2,graine:32}),r=Tf(e,e,{fx:3,fy:3,octaves:4,graine:33}),i=Df(4859416),a=Df(8012848),o=Df(10906182),s=Df(5205548);return jf(e,e,(e,c,l)=>{let u=t[l],d=i.map((e,t)=>Ef(e,a[t],Of(u*1.6-.3)));return u>.6&&(d=d.map((e,t)=>Ef(e,o[t],Of((u-.6)*2.5)))),n[l]>.82?d=d.map(e=>e*.55):n[l]>.76&&(d=d.map(e=>Math.min(255,e*1.25))),r[l]>.7&&(d=d.map((e,t)=>Ef(e,s[t],Of((r[l]-.7)*3)))),d})}function Ff(e=256,t=4608588){let n=Tf(e,e,{fx:3,fy:3,octaves:6,graine:41}),r=Tf(e,e,{fx:5,fy:5,octaves:4,graine:42}),i=Tf(e,e,{fx:16,fy:16,octaves:2,graine:43}),a=Df(t),o=a.map(e=>Math.min(255,e*1.6)),s=a.map(e=>e*.5),c=Df(4155946);return jf(e,e,(e,t,a)=>{let l=s.map((e,t)=>Ef(e,o[t],Of(n[a]*1.3-.15)));return Math.abs(i[a]-.5)<.02&&(l=l.map(e=>e*.55)),r[a]>.58&&(l=l.map((e,t)=>Ef(e,c[t],Of((r[a]-.58)*2.4)))),l})}function If(e,t,n,r,i,a,o,s){e.save(),e.translate(t,n),e.rotate(r);let c=e.createLinearGradient(0,-a,0,a);c.addColorStop(0,s),c.addColorStop(.5,o),c.addColorStop(1,s),e.fillStyle=c,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(i*.45,-a,i,0),e.quadraticCurveTo(i*.45,a,0,0),e.fill(),e.restore()}function Lf(){let e=Af(256,128),t=e.getContext(`2d`),n=xf(51);t.strokeStyle=`#3a5a1e`,t.lineWidth=3,t.beginPath(),t.moveTo(4,64),t.quadraticCurveTo(128,50,252,70),t.stroke();for(let e=0;e<34;e++){let r=e/34,i=6+r*240,a=64-Math.sin(r*3)*8+r*6,o=(1-Math.abs(r-.35)*1.2)*56+8;for(let e of[-1,1])If(t,i,a,e*(1.05+n()*.25)+.25,o,4+n()*2,n()<.5?`#3f7a2a`:`#4a8a30`,`#244a16`)}return kf(e,{répéter:!1})}function Rf(){let e=Af(128,256),t=e.getContext(`2d`),n=t.createLinearGradient(0,0,128,0);n.addColorStop(0,`#1f4a18`),n.addColorStop(.5,`#3f8a30`),n.addColorStop(1,`#1f4a18`),t.fillStyle=n,t.beginPath(),t.moveTo(64,252),t.bezierCurveTo(-10,180,0,40,64,4),t.bezierCurveTo(128,40,138,180,64,252),t.fill(),t.strokeStyle=`rgba(190,230,140,.55)`,t.lineWidth=2.2,t.beginPath(),t.moveTo(64,250),t.lineTo(64,8),t.stroke(),t.lineWidth=1,t.strokeStyle=`rgba(160,210,120,.35)`;for(let e=30;e<240;e+=12)t.beginPath(),t.moveTo(64,e),t.quadraticCurveTo(40,e-10,14,e-22),t.moveTo(64,e),t.quadraticCurveTo(88,e-10,114,e-22),t.stroke();t.globalCompositeOperation=`destination-out`;for(let[e,n]of[[90,-1],[150,1],[190,-1]])t.beginPath(),t.moveTo(64+n*70,e-14),t.lineTo(64+n*10,e),t.lineTo(64+n*70,e+4),t.fill();return kf(e,{répéter:!1})}function zf(){let e=Af(128,256),t=e.getContext(`2d`),n=xf(61);t.strokeStyle=`#2f5a1c`,t.lineWidth=2.5,t.beginPath(),t.moveTo(64,254),t.quadraticCurveTo(58,120,70,6),t.stroke();for(let e=0;e<26;e++){let r=e/26,i=248-r*238,a=64+Math.sin(r*2)*4,o=(1-r)*50+8;for(let e of[-1,1])If(t,a,i,e>0?-.5-n()*.2:Math.PI+.5+n()*.2,o,3.5,n()<.5?`#4a8a2e`:`#3a7424`,`#1f4414`)}return kf(e,{répéter:!1})}function Bf(){let e=Af(128,256),t=e.getContext(`2d`),n=xf(71);for(let e=0;e<46;e++){let r=n()*128,i=80+n()*170,a=1+n()*2.4;t.strokeStyle=n()<.5?`rgba(40,70,30,.9)`:`rgba(70,100,46,.85)`,t.lineWidth=a,t.beginPath(),t.moveTo(r,0);for(let n=0;n<i;n+=10)t.lineTo(r+Math.sin(n*.05+e)*5,n);t.stroke()}return kf(e,{répéter:!1})}function Vf(e,t,n){for(let r of[-t,0,t])e.save(),e.translate(r,0),n(),e.restore()}function Hf(e,t,n){let r=1024,i=Af(r,512),a=i.getContext(`2d`),o=xf(n),[s,c]=e.ciel;if(t===0){let t=a.createLinearGradient(0,0,0,512);if(t.addColorStop(0,s),t.addColorStop(.55,c),t.addColorStop(1,s),a.fillStyle=t,a.fillRect(0,0,r,512),e.nuit){for(let e=0;e<160;e++){a.fillStyle=`rgba(255,255,230,${.35+o()*.65})`;let e=.6+o()*1.5;a.fillRect(o()*r,o()*512*.6,e,e)}let e=a.createRadialGradient(r*.7,80,4,r*.7,80,70);e.addColorStop(0,`rgba(240,245,255,1)`),e.addColorStop(.25,`rgba(220,230,255,.85)`),e.addColorStop(1,`rgba(160,180,255,0)`),a.fillStyle=e,a.fillRect(r*.7-80,0,160,170)}for(let e=0;e<26;e++){let e=o()*r,t=10+o()*34,n=.18+o()*.22;Vf(a,r,()=>{a.fillStyle=`rgba(20,50,40,${n})`,a.fillRect(e-t/2,0,t,512)})}for(let e=0;e<40;e++){let e=o()*r,t=o()*140,n=40+o()*90;Vf(a,r,()=>{a.fillStyle=`rgba(20,60,40,${.25+o()*.2})`,a.beginPath(),a.ellipse(e,t,n*1.4,n*.7,0,0,6.3),a.fill()})}for(let e=0;e<7;e++){let e=o()*r;Vf(a,r,()=>{let t=a.createLinearGradient(e,0,e+120,512);t.addColorStop(0,`rgba(255,255,220,.16)`),t.addColorStop(1,`rgba(255,255,220,0)`),a.fillStyle=t,a.beginPath(),a.moveTo(e,0),a.lineTo(e+50,0),a.lineTo(e+170,512),a.lineTo(e+90,512),a.fill()})}}else{let e=t===1?[26,64,44]:[14,40,28];for(let n=0;n<(t===1?14:9);n++){let t=o()*r,n=22+o()*50;Vf(a,r,()=>{a.fillStyle=`rgb(${e[0]},${e[1]},${e[2]})`,a.fillRect(t-n/2,0,n,512),a.fillStyle=`rgba(0,0,0,.22)`,a.fillRect(t+n*.15,0,n*.35,512),a.fillStyle=`rgb(${e[0]},${e[1]},${e[2]})`,a.beginPath(),a.moveTo(t-n/2,452),a.quadraticCurveTo(t-n*1.4,502,t-n*1.8,512),a.lineTo(t+n*1.8,512),a.quadraticCurveTo(t+n*1.4,502,t+n/2,452),a.fill()})}for(let t=0;t<30;t++){let t=o()*r,n=o()*90,i=30+o()*70;Vf(a,r,()=>{a.fillStyle=`rgba(${e[0]+10},${e[1]+20},${e[2]+10},.95)`,a.beginPath(),a.ellipse(t,n,i*1.3,i*.6,o()-.5,0,6.3),a.fill()})}for(let t=0;t<26;t++){let t=o()*r,n=60+o()*200;Vf(a,r,()=>{a.strokeStyle=`rgba(${e[0]+20},${e[1]+30},${e[2]+10},.8)`,a.lineWidth=1.5+o()*2,a.beginPath(),a.moveTo(t,40),a.quadraticCurveTo(t+8,40+n/2,t+2,40+n),a.stroke()})}for(let t=0;t<40;t++){let t=o()*r,n=20+o()*50;Vf(a,r,()=>{a.fillStyle=`rgba(${e[0]+6},${e[1]+14},${e[2]+6},1)`,a.beginPath(),a.ellipse(t,502,n*1.5,n,0,0,6.3),a.fill()})}}let l=kf(i,{répéter:!0});return l.wrapT=ln,l}function Uf(){return{mousse:kf(Mf()),écorce:kf(Nf()),sentier:kf(Pf()),roche:kf(Ff()),rocheSombre:kf(Ff(256,3029552)),palme:Lf(),large:Rf(),fougère:zf(),mousseSuspendue:Bf()}}var Wf=110;function Gf(e,t,n={}){let r=new Pd({map:t,...n});return r.onBeforeCompile=t=>{t.uniforms.carteDessus={value:e},t.vertexShader=`varying vec3 vNormaleMonde;
`+t.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
 vNormaleMonde = normalize( mat3( modelMatrix ) * objectNormal );`),t.fragmentShader=`uniform sampler2D carteDessus;
varying vec3 vNormaleMonde;
`+t.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      float kDessus = smoothstep( 0.25, 0.75, vNormaleMonde.y );
      if ( kDessus > 0.002 ) diffuseColor.rgb = mix( diffuseColor.rgb, texture2D( carteDessus, vMapUv * 1.3 ).rgb, kDessus );`)},r.customProgramCacheKey=()=>`moussu`,r}function Kf(e,t,n,r){let i=e.attributes.uv,a=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;i.setXY(n,i.getX(n)*a[e][0]/Wf,i.getY(n)*a[e][1]/Wf)}return e}function qf(e,t,n){let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*t,r.getY(e)*n);return e}function Jf(e,t,n,{sentier:r=!0}={}){let i=xf(n),a=-e.y,o=Math.min(e.h,t-e.y),s=[0,1,2].map(()=>({a:2+i()*5,w:.006+i()*.02,p:i()*6})),c=(e,t)=>s.reduce((n,r,i)=>n+r.a*Math.sin(e*r.w*(1+i*.7)+r.p+t),0),l=[[-150,-o,0],[-150,30,0],[-122,44,0],[-96,34,0],[-76,16,0],[-60,5,0],[-48,0,1],[-24,0,1],[0,0,1],[26,0,1],[40,-3,0],[54,-11,0],[65,-23,0],[73,-39,0],[78,-58,0]];for(let e=90;e<o;e+=46)l.push([80+(i()-.5)*8,-e,0]);l.push([80,-o,0]);let u=[];for(let t=e.x;t<e.x+e.w;t+=18)u.push(t);u.push(e.x+e.w);let d=[],f=[],p=[],m=[],h=[0];for(let e=1;e<l.length;e++)h.push(h[e-1]+Math.hypot(l[e][0]-l[e-1][0],l[e][1]-l[e-1][1]));u.forEach((e,t)=>l.forEach(([n,r,i],o)=>{let s=!i&&o>0&&o<l.length-1,p=(t===0||t===u.length-1)&&r>-60&&!i?-6:0;d.push(e,a+r+(s?c(e,o)*.6:0)+p,n+(s?c(e+400,o):0)),f.push(e/Wf,h[o]/Wf)}));let g=l.length;for(let e=0;e<u.length-1;e++)for(let t=0;t<g-1;t++){let n=e*g+t,i=(e+1)*g+t,a=n+1,o=i+1;(r&&l[t][2]&&l[t+1][2]?m:p).push(n,a,i,i,a,o)}d.length/3;for(let[e,t]of[[0,u[0]],[1,u[u.length-1]]]){let n=d.length/3,r=a-o/2;d.push(t,r,0),f.push(0,0),l.forEach(([t,n],r)=>{let i=((e?u.length-1:0)*g+r)*3;d.push(d[i],d[i+1],d[i+2]),f.push(t/Wf,n/Wf)});for(let t=0;t<g-1;t++){let r=n+1+t,i=r+1;e?p.push(n,r,i):p.push(n,i,r)}}let _=new io;return _.setAttribute(`position`,new Xa(d,3)),_.setAttribute(`uv`,new Xa(f,2)),_.setIndex([...p,...m]),_.addGroup(0,p.length,0),_.addGroup(p.length,m.length,1),_.computeVertexNormals(),_}function Yf(e,t,n=`bas`){let r=new qo(e,t);return n===`bas`?r.translate(0,t/2,0):n===`gauche`?r.translate(e/2,0,0):n===`haut`&&r.translate(0,-t/2,0),r}function Xf(e,{n:t=5,l:n=30,h:r=60,ouverture:i=.9,graine:a=1,ancrage:o=`bas`}={}){let s=xf(a),c=new Y,l=Yf(n,r,o);for(let n=0;n<t;n++){let r=new K(l,e),a=n/t*Math.PI*2+s()*.6;r.rotation.set(0,a,0),r.rotateX(-(.25+s()*i)),r.scale.setScalar(.75+s()*.5),c.add(r)}return c}function Zf(e,t,n,r){let i=xf(r),a=new Y,o=(i()-.5)*60,s=new K(qf(new Md(new nd([new U(0,0,0),new U(o*.3,n*.5,0),new U(o,n,0)]),10,7,7),n/Wf,.4),e);a.add(s);let c=Yf(150,60,`gauche`);for(let e=0;e<9;e++){let r=new K(c,t);r.position.set(o,n,0),r.rotation.set(0,e/9*Math.PI*2+i()*.3,-.35-i()*.45),a.add(r)}return a}var Qf=U,$f=Math.PI*2,ep=(e,t,n)=>Math.max(t,Math.min(n,e)),tp=(e,t,n)=>e+(t-e)*n,np=(e,t,n)=>{let r=ep((n-e)/(t-e),0,1);return r*r*(3-2*r)},rp=(e,t)=>t+((e-t+Math.PI)%$f+$f)%$f-Math.PI,ip=(e,t,n)=>{let r=rp(e,t)-t;return Math.exp(-(r*r)/(n*n))},ap={sol:2.2,tibia:13,cuisse:13.2,hancheZ:2.75,bassinDY:1.2,ventreDY:2.2,poitrineDY:5.4,épauleDY:5.5,épauleZ:5.45,couDY:7.8,têteDY:2.3,R:3.5,bras:10,avantBras:7.9,main:5.4,pied:8.2,rCoude:1.3,rGenou:1.55,torse:[[25.6,2,2.6,.3],[26.6,2.95,4.05,.15],[27.8,3.4,4.8,-.15],[29.2,3.55,5.1,-.25],[30.6,3.3,4.9,-.1],[31.9,3,4.5,.1],[33.3,3.05,4.65,.25],[34.8,3.3,5.05,.35],[36.3,3.6,5.55,.45],[37.9,3.95,6.1,.52],[39.5,4.05,6.5,.48],[41,3.85,6.65,.32],[42.4,3.35,6.3,.05],[43.6,2.75,5.2,-.2],[44.6,2.15,3.1,-.15],[45.6,1.9,2,0],[46.8,1.8,1.9,.15],[47.8,1.65,1.75,.3]],profilBras:[[0,2.35,2.55,0,.2],[-1.6,2.3,2.4,.1,.2],[-3.2,2,2,.15,.08],[-4.6,2.08,1.9,.28,0],[-6.4,1.95,1.8,.18,0],[-8.2,1.62,1.55,0,0],[-9.5,1.4,1.42,-.05,0],[-10.8,1.55,1.48,0,0],[-12,1.75,1.6,.1,0],[-13.6,1.55,1.38,.05,0],[-15.4,1.2,1.05,0,0],[-17.4,.98,.85,0,0]],profilJambe:[[0,3,3.1,.1,0],[-1.8,3.12,3.05,.15,0],[-4,2.98,2.8,.22,0],[-6.5,2.66,2.5,.22,0],[-9,2.3,2.18,.16,0],[-11.4,2.02,1.9,.15,0],[-12.6,1.85,1.78,.2,0],[-14,1.76,1.65,0,0],[-15.6,2.02,1.74,-.3,0],[-17.4,2.14,1.8,-.42,0],[-19.6,1.8,1.53,-.26,0],[-22,1.38,1.22,-.05,0],[-24.4,1.15,1.05,0,0],[-25.9,1.1,1,.05,0]],ceinture:30.4,pagne:[5.6,4.4,9.5,10.6,8.6,7.2],mèches:13,longMèche:[3.5,3.8,3.8,3.4],épMèche:1,mècheAvant:6,échelle:.88,peau:12088912},op={sol:1.6,tibia:8.6,cuisse:8.8,hancheZ:1.9,bassinDY:.9,ventreDY:1.6,poitrineDY:4,épauleDY:4.2,épauleZ:3.65,couDY:5.4,têteDY:1.6,R:3.35,bras:6.9,avantBras:5.6,main:4,pied:6,rCoude:.88,rGenou:1.12,torse:[[17.3,1.5,1.9,.2],[18.1,2.1,2.9,.1],[19.1,2.45,3.4,-.1],[20.1,2.5,3.5,-.15],[21.2,2.35,3.3,.05],[22.4,2.35,3.25,.2],[23.6,2.45,3.35,.3],[24.8,2.5,3.5,.3],[26,2.55,3.75,.3],[27.2,2.6,3.95,.25],[28.4,2.5,4.05,.15],[29.4,2.25,3.9,0],[30.2,1.85,3.1,-.1],[30.9,1.45,1.8,0],[31.8,1.3,1.4,.1],[32.7,1.2,1.3,.2],[33.3,1.1,1.2,.25]],profilBras:[[0,1.5,1.6,0,.1],[-1.2,1.45,1.5,.05,.1],[-2.4,1.25,1.25,.08,0],[-3.6,1.2,1.15,.1,0],[-5,1.1,1.05,.05,0],[-6.4,.95,.95,0,0],[-7.4,1,.98,0,0],[-8.6,1.1,1.02,.05,0],[-10.2,.95,.85,0,0],[-12.1,.72,.64,0,0]],profilJambe:[[0,2,2.1,.08,0],[-1.2,2.1,2.05,.1,0],[-3,1.95,1.85,.12,0],[-5,1.7,1.6,.1,0],[-7,1.45,1.38,.08,0],[-8.3,1.33,1.28,.12,0],[-9.4,1.3,1.22,0,0],[-10.8,1.42,1.25,-.2,0],[-12.4,1.45,1.25,-.25,0],[-14.4,1.2,1.05,-.1,0],[-16.2,.9,.82,0,0],[-17.2,.85,.78,.04,0]],ceinture:20.5,pagne:[3.9,3.1,6.6,7.4,6,5],mèches:12,longMèche:[2.6,2.8,2.8,2.4],épMèche:.8,mècheAvant:4.5,échelle:1,peau:13142108},sp={doré:{tarzan:!0,peau:14922314,cheveux:15847536,bandeau:16770448,éclat:!0},jane:{échelle:.93,large:.86,peau:15317136,cheveux:7027228,mèches:11,haut:15919828,bas:9206354,bottes:4862754,manches:`courtes`,chapeau:`paille`,ceinture:6965802},porter:{échelle:.9,large:1.1,ventre:1.3,peau:15121304,cheveux:15526370,mèches:0,chauve:!0,haut:10193766,bas:6969920,bottes:3811868,manches:`longues`,lunettes:!0,moustache:15526370,ceinture:4864552},clayton:{échelle:1.08,large:1.08,peau:14723712,cheveux:2759184,mèches:0,haut:8084014,bas:4864552,bottes:2759698,manches:`longues`,chapeau:`feutre`,moustache:2759184,ceinture:2759698}},cp={cheveux:4858900,cuir:7030054,liane:5596458,cordon:3810838,dent:15261896,iris:2364942,blancOeil:11247501,bouche:3938834,lèvres:11036238,sourcils:3808272};function lp(e){for(let t of Object.keys(e.attributes))t!==`position`&&e.deleteAttribute(t);return e=bf(e,1e-4),e.computeVertexNormals(),e}function up(e,t){e=lp(e);let n=e.attributes.position,r=new Qf;for(let e=0;e<n.count;e++)r.fromBufferAttribute(n,e),t(r),n.setXYZ(e,r.x,r.y,r.z);return e.computeVertexNormals(),e}var dp=(e,t,n,r=12,i=9)=>up(new Ad(1,r,i),r=>r.set(r.x*e,r.y*t,r.z*n)),fp=(e,t,n,r=0,i=0,a=0,o=`XYZ`)=>new W().compose(new Qf(e,t,n),new bi().setFromEuler(new aa(r,i,a,o)),new Qf(1,1,1));function pp(e,{n:t=14,R:n=[1,0,0],T:r=[0,0,1],ox:i=0,oz:a=0,haut:o=!0,bas:s=!0}={}){let c=(e,t)=>{let n=Math.min(e[1],e[2])*.85,r=[];for(let i=1;i<=3;i++){let a=i/4*Math.PI/2;r.push([e[0]+t*Math.sin(a)*n,e[1]*Math.cos(a),e[2]*Math.cos(a),e[3],e[4]])}return{r,pôle:e[0]+t*n}},l=[],u=null,d=null;if(o){let t=c(e[0],1);l.push(...t.r.reverse()),u=t.pôle}if(l.push(...e),s){let t=c(e[e.length-1],-1);l.push(...t.r),d=t.pôle}let f=e=>[i+e[3]*n[0]+e[4]*r[0],a+e[3]*n[2]+e[4]*r[2]],p=[],m=[];if(u!==null){let[t,n]=f(e[0]);p.push(t,u,n)}let h=p.length/3;for(let e of l){let[i,a]=f(e);for(let o=0;o<t;o++){let s=o/t*$f,c=Math.cos(s)*e[1],l=Math.sin(s)*e[2];p.push(i+c*n[0]+l*r[0],e[0],a+c*n[2]+l*r[2])}}let g=l.length;for(let e=0;e<g-1;e++)for(let n=0;n<t;n++){let r=h+e*t+n,i=h+e*t+(n+1)%t;m.push(r,i,r+t,i,i+t,r+t)}if(u!==null)for(let e=0;e<t;e++)m.push(0,h+(e+1)%t,h+e);if(d!==null){let n=p.length/3,[r,i]=f(e[e.length-1]),a=h+(g-1)*t;p.push(r,d,i);for(let e=0;e<t;e++)m.push(a+e,a+(e+1)%t,n)}let _=new io;return _.setAttribute(`position`,new Xa(p,3)),_.setIndex(m),_.computeVertexNormals(),_}function mp(e,t){let n=[],r=e.length;for(let i=0;i<r-1;i++){let a=e[Math.max(0,i-1)],o=e[i],s=e[i+1],c=e[Math.min(r-1,i+2)],l=Math.max(1,Math.round(Math.abs(s[0]-o[0])/t));for(let e=0;e<l;e++){let t=e/l,r=t*t,i=r*t;n.push(o.map((e,n)=>.5*(2*o[n]+(-a[n]+s[n])*t+(2*a[n]-5*o[n]+4*s[n]-c[n])*r+(-a[n]+3*o[n]-3*s[n]+c[n])*i)))}}return n.push(e[r-1]),n}function hp(e,t,n,r){let i=[];for(let a=0;a<n.length;a++){let o=(a===0?1:np(t[a]-r[a-1],t[a]+r[a-1],e))*(a===n.length-1?1:1-np(t[a+1]-r[a],t[a+1]+r[a],e));o>.001&&i.push([n[a],o])}return i}function gp(e){let t=Math.hypot(e.x,e.z),n=t>1e-4?e.x/t:0,r=n>0?tp(-.1,.5,np(.25,.9,n)):tp(-.1,-.8,np(0,-.75,n));n>.4&&(r+=.06*Math.sin(e.z*19+1)*np(.4,.8,n));let i=np(r-.06,r+.06,e.y),a=.05*Math.sin(e.x*9+e.z*6)*Math.sin(e.y*7+e.z*3)+.035*Math.sin(Math.atan2(e.z,e.x)*9+e.y*4);return{m:i,k:tp(.86,1.07+.05*Math.max(0,e.y)+.08*Math.max(0,-e.x)+a,i)}}function _p(e,t,n,r){let i=np(.15,-.95,e.y),a=np(-.2,.75,e.x),o=np(.1,-.8,e.x),s=e.x*1.04,c=e.y*1.1,l=e.z*(n?.92:.88);return l*=1-((n?.2:.3)*a+.12)*i,s+=(n?.05:.1)*i*a,c-=(n?.04:.08)*i*a,s*=1-.14*o*i,c+=.04*np(.3,1,e.y),r.set(s*t,c*t,l*t)}var vp=new G,yp=new Qf;function bp(e,{couleur:t,os:n=0,poids:r=null,m:i=null}){i&&e.applyMatrix4(i);let a=e.attributes.position,o=a.count,s=new Float32Array(o*3),c=new Uint16Array(o*4),l=new Float32Array(o*4);for(let e=0;e<o;e++){yp.fromBufferAttribute(a,e),typeof t==`function`?t(yp,vp):vp.set(t),s[e*3]=vp.r,s[e*3+1]=vp.g,s[e*3+2]=vp.b;let i=r?r(yp):[[n,1]],o=0;for(let e of i)o+=e[1];for(let t=0;t<Math.min(4,i.length);t++)c[e*4+t]=i[t][0],l[e*4+t]=i[t][1]/o}return e.setAttribute(`color`,new qa(s,3)),e.setAttribute(`skinIndex`,new Ja(c,4)),e.setAttribute(`skinWeight`,new Xa(l,4)),e}function xp(e,t,n){let r=new Nd({color:16777215,vertexColors:!0,specular:e,shininess:t});return r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`{ float fr = 1.0 - clamp( dot( normalize( normal ), normalize( vViewPosition ) ), 0.0, 1.0 ); outgoingLight += vec3( ${n} ) * fr * fr * fr; }\n#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`héros `+n,r}var Sp=(e,t)=>e.map(e=>e.map((e,n)=>n===1||n===2?e*t:e));function Cp(e,t){let n=t.large??1,r=t.ventre??1,i=e[0][0];return e.map(([e,t,a,o])=>[e,t*(.5+.5*n)*(1+(r-1)*Math.exp(-(((e-i-6.5)/3.2)**2))),a*n,o])}function wp(e=!1,t=null){let n=t?sp[t]:null,r=!!n&&!n.tarzan,i=e?op:ap,a=n?{...i,peau:n.peau??i.peau,échelle:i.échelle*(n.échelle??1),mèches:n.mèches??i.mèches,torse:n.large||n.ventre?Cp(i.torse,n):i.torse,profilBras:n.large?Sp(i.profilBras,.5+.5*n.large):i.profilBras,profilJambe:n.large?Sp(i.profilJambe,.5+.5*n.large):i.profilJambe}:i,o={...cp,cheveux:n?.cheveux??cp.cheveux,liane:n?.bandeau??cp.liane},s=a.R,c=new Y,l=new Y,u=new Y;c.add(l),l.add(u);let d=[],f=(e,t,n,r)=>{let i=new Nu;return i.position.set(t,n,r),e.add(i),i.userData.i=d.length,d.push(i),i},p=a.sol+a.tibia+a.cuisse,m=f(u,0,0,0),h=f(m,0,p+a.bassinDY,0),g=f(h,0,a.ventreDY,0),_=f(g,0,a.poitrineDY,0),v=f(_,0,a.couDY,0),y=f(v,0,a.têteDY,0),b=new Qf(.25,.95*s,0),x=(t,n,r,i=1)=>_p(new Qf(t,n,r).normalize(),s,e,new Qf).multiplyScalar(i).add(b),S=x(1,-.42,0),C=x(.93,.13,.36),w=f(y,S.x-.03*s,S.y,0),T=f(y,S.x-.025*s,S.y-.075*s,0),E=f(y,C.x-.1*s,C.y,0),D=e=>{let t=f(_,0,a.épauleDY,e*a.épauleZ),n=f(t,0,-a.bras,0);return{ép:t,coude:n,main:f(n,0,-a.avantBras,0),sens:e}},O=e=>{let t=f(h,0,-a.bassinDY,e*a.hancheZ),n=f(t,0,-a.cuisse,0);return{h:t,genou:n,cheville:f(n,0,-a.tibia,0),sens:e}},k=D(1),A=D(-1),j=O(1),M=O(-1),ee=e=>{let t=a.torse,n=0;for(;n<t.length-2&&t[n+1][0]<e;)n++;let r=ep((e-t[n][0])/(t[n+1][0]-t[n][0]),0,1);return[tp(t[n][1],t[n+1][1],r),tp(t[n][2],t[n+1][2],r),tp(t[n][3],t[n+1][3],r)]},te=a.ceinture,[N,,P]=ee(te-.8),ne=f(h,N+P+.1,te-.9-h.position.y,0),re=f(ne,0,-a.pagne[2]*.45,0),ie=f(h,-N+P-.1,te-.9-h.position.y,0),ae=f(ie,0,-a.pagne[3]*.45,0),oe=(()=>{let t=e?7:3;return()=>(t=t*16807%2147483647,t/2147483647)})(),se=[],ce=(e,t,n,r,i)=>{let a=Math.sqrt(1-t*t),o=x(Math.cos(e)*a,t,Math.sin(e)*a,1),s=f(y,o.x,o.y,o.z),c=[{os:s,a:-.3,x:0}],l=s;for(let e=1;e<n.length;e++){let t=f(l,0,-n[e-1],0);c.push({os:t,a:0,x:0}),l=t}se.push({segs:c,φ:e,long:n,ép:r,devant:i,phase:oe()*6})};for(let e=0;e<a.mèches;e++){let t=e/(a.mèches-1),n=tp(.42,1.58,t)*Math.PI+(oe()-.5)*.08,r=Math.abs(t-.5)*2,i=(.82+oe()*.3)*(1-r*.28);ce(n,tp(.05,.42,Math.sin(t*Math.PI)),a.longMèche.map(e=>e*i),a.épMèche*(.85+oe()*.3),!1)}for(let e of[1,-1]){let t=a.mècheAvant/3;ce(e*.36*Math.PI,.3,[t,t,t],a.épMèche*.75,!0)}c.updateMatrixWorld(!0);let le=new Lu(d),ue=e=>new Qf().setFromMatrixPosition(e.matrixWorld),F=e=>e.userData.i,I=[],de=[],L=new G(a.peau),fe=(e,t)=>(n,r)=>{r.copy(e),t(n,r)},pe=new G(n?.haut??0),me=new G(n?.bas??0),R=new G(n?.bottes??0),he=(e,t,n)=>{e.lerp(n,1),e.multiplyScalar(.94+.06*Math.sin(t.x*7+t.y*5+t.z*3))};{let t=ue(g).y,n=ue(_).y,i=ue(v).y,o=ue(y).y,s=pp(mp(a.torse.map(([e,t,n,r])=>[e,t,n,r,0]).reverse(),.75),{n:22}),c=e?.5:1,l=n+(e?1.6:.2);I.push(bp(s,{couleur:fe(L,(e,o)=>{let s=np(.5,2.6,e.x),u=np(-.8,-2.6,e.x),d=c*s*(.13*Math.exp(-(((e.y-l)/.75)**2))*np(.6,2.2,Math.abs(e.z))+.07*Math.exp(-((e.z/.75)**2))*np(t-2.5,t,e.y)*np(l+3,l+1.5,e.y))+c*u*.08*Math.exp(-((e.z/.8)**2))*np(t-3,t+2,e.y);if(o.multiplyScalar((1+.05*np(t,n+3,e.y)-.04*np(n+4,i,e.y)*np(0,-2,e.x))*(1-d)),r){let t=np(i+.6,i-1.2,e.y)*(1-np(a.ceinture-.4,a.ceinture+.6,-e.y)*0),n=np(a.ceinture+.3,a.ceinture-.7,e.y),r=new G().copy(pe).lerp(me,n);he(r,e,r),o.lerp(r,Math.max(t,n))}}),poids:e=>hp(e.y,[0,t,n,i,o],[F(h),F(g),F(_),F(v),F(y)],[1.3,1.5,.7,.6])}))}for(let e of[k,A]){let t=ue(e.ép),i=e.sens,o=pp(mp(a.profilBras.map(([e,n,r,a,o])=>[t.y+e,n,r,a,o*i]),.8),{n:14,ox:t.x,oz:t.z}),s=r?(e,r)=>{r.set(a.peau);let i=t.y-e.y,o=n.manches===`longues`?a.bras+a.avantBras-.6:a.bras*.55,s=1-np(o-.5,o+.5,i);if(s>0){let t=new G().copy(pe);he(t,e,t),r.lerp(t,s)}}:a.peau;I.push(bp(o,{couleur:s,poids:n=>hp(t.y-n.y,[0,a.bras,a.bras+a.avantBras],[F(e.ép),F(e.coude),F(e.main)],[1.1,.55])}));let c=ue(e.coude),l=ue(e.main);I.push(bp(dp(a.rCoude,a.rCoude,a.rCoude*.95,10,8),{couleur:r&&n.manches===`longues`?pe:a.peau,os:F(e.coude),m:fp(c.x-.2,c.y,c.z)}));let u=a.main,d=fe(L,(e,t)=>t.multiplyScalar(.94));I.push(bp(dp(u*.2,u*.29,u*.1),{couleur:d,os:F(e.main),m:fp(l.x+.1,l.y-u*.27,l.z)})),I.push(bp(dp(u*.19,u*.24,u*.1),{couleur:d,os:F(e.main),m:fp(l.x+.05,l.y-u*.64,l.z-i*u*.05,i*.35,0,0)})),I.push(bp(dp(u*.075,u*.19,u*.075,8,6),{couleur:d,os:F(e.main),m:fp(l.x+u*.2,l.y-u*.36,l.z-i*u*.06,0,0,.45)}))}for(let e of[j,M]){let t=ue(e.h),n=pp(mp(a.profilJambe.map(([n,r,i,a,o])=>[t.y+n,r,i,a,o*e.sens]),.9),{n:14,ox:t.x,oz:t.z}),i=r?(e,n)=>{let r=t.y-e.y,i=np(a.cuisse+a.tibia-6.5,a.cuisse+a.tibia-5.5,r);n.copy(me),he(n,e,n),n.lerp(R,i)}:a.peau;I.push(bp(n,{couleur:i,poids:n=>hp(t.y-n.y,[0,a.cuisse,a.cuisse+a.tibia],[F(e.h),F(e.genou),F(e.cheville)],[1.2,.6])}));let o=ue(e.genou),s=ue(e.cheville),c=a.pied,l=a.sol;I.push(bp(dp(a.rGenou,a.rGenou*1.1,a.rGenou*.95,10,8),{couleur:r?me:a.peau,os:F(e.genou),m:fp(o.x+.35,o.y,o.z)}));let u=up(new Ad(1,14,10),e=>{let t=e.clone(),n=-.55*l+t.y*.62*l;t.y>0&&(n-=.45*l*t.y*np(-.2,.9,t.x)),e.set(.25*c+t.x*.5*c,Math.max(n,-l),t.z*c*.17*(t.x>.2?1.08:.9))});I.push(bp(u,{couleur:fe(r?R:L,(e,t)=>t.multiplyScalar(.8+.2*np(-l,-l*.3,e.y-s.y))),os:F(e.cheville),m:fp(s.x,s.y,s.z)}))}{let t=ue(y),i=fp(t.x,t.y,t.z),c=up(new Ad(1,36,28),t=>_p(t.clone().normalize(),s,e,t).add(b)),l=(e,n)=>Math.exp(-((e.z-n*C.z)**2+(e.y-t.y-C.y-.02*s)**2*1.6)/(.05*s*s))*np(t.x+b.x+.5*s,t.x+b.x+.85*s,e.x);I.push(bp(c,{couleur:fe(L,(e,n)=>n.multiplyScalar((1-.06*np(t.y+b.y-.2*s,t.y+b.y-s,e.y))*(1-.22*(l(e,1)+l(e,-1))))),os:F(y),m:i}));let u=lp(new jd(.92*s,.09*s,6,16,1.15));u.applyMatrix4(fp(0,0,0,0,0,-.575)),u.applyMatrix4(fp(0,0,0,Math.PI/2,0,0)),u.scale(1.05,.8,e?.95:.9),I.push(bp(u,{couleur:a.peau,os:F(y),m:new W().multiplyMatrices(i,fp(b.x+.02*s,b.y+.3*s,0))}));let d=x(1,-.1,0);I.push(bp(dp(.1*s,.26*s,.09*s,10,8),{couleur:a.peau,os:F(y),m:new W().multiplyMatrices(i,fp(d.x-.05*s,d.y+.02*s,0,0,0,.24))})),I.push(bp(dp(.085*s,.075*s,.11*s,10,8),{couleur:a.peau,os:F(y),m:new W().multiplyMatrices(i,fp(d.x+.02*s,d.y-.18*s,0))}));for(let e of[1,-1]){let t=e*.37,n=new Qf(C.x,C.y,e*C.z),r=new Qf(Math.cos(t),0,Math.sin(t)),a=n.clone().addScaledVector(r,-.035*s);I.push(bp(dp(.04*s,.04*s,.11*s,10,6),{couleur:cp.blancOeil,os:F(E),m:new W().multiplyMatrices(i,fp(a.x,a.y,a.z,0,-t,0))})),I.push(bp(dp(.06*s,.068*s,.078*s,10,6),{couleur:cp.iris,os:F(E),m:new W().multiplyMatrices(i,fp(a.x,a.y-.005*s,a.z,0,-t,0))}));let o=x(.9,.3,e*.38).addScaledVector(r,.06*s);I.push(bp(lp(new wd(.045*s,.3*s,3,6)),{couleur:cp.sourcils,os:F(y),m:new W().multiplyMatrices(i,fp(o.x,o.y+.02*s,o.z,Math.PI/2-e*.14,-t,0,`YXZ`))}))}let f=dp(.05*s,.05*s,.2*s,10,6);f.translate(0,-.045*s,0),I.push(bp(f,{couleur:cp.bouche,os:F(w),m:fp(t.x+w.position.x,t.y+w.position.y,0)})),I.push(bp(dp(.06*s,.045*s,.23*s,10,6),{couleur:cp.lèvres,os:F(y),m:new W().multiplyMatrices(i,fp(S.x-.025*s,S.y+.065*s,0))})),I.push(bp(dp(.065*s,.05*s,.2*s,10,6),{couleur:cp.lèvres,os:F(T),m:fp(t.x+T.position.x,t.y+T.position.y,0)}));let p=[];for(let t=0;!r&&t<40;t++){let n=t/40*$f,r=tp(.14,.47,(1+Math.cos(n))/2)**1,i=Math.sqrt(1-r*r),a=new Qf(Math.cos(n)*i,r,Math.sin(n)*i);p.push(_p(a,s,e,new Qf).multiplyScalar(Math.max(1.02,gp(a).k+.01)).add(b))}if(!r){let e=lp(new Md(new nd(p,!0),60,.085*s,6,!0));I.push(bp(e,{couleur:fe(new G(o.liane),(e,t)=>t.multiplyScalar(.8+.2*Math.sin(e.x*11+e.z*7)**2)),os:F(y),m:i}));let t=x(-.72,.18,-.68,1.12);for(let[e,n]of[[-.25*s,.5],[-.75*s,.25]])I.push(bp(dp(.1*s,.32*s,.07*s,8,6),{couleur:o.liane,os:F(y),m:new W().multiplyMatrices(i,fp(t.x-.1*s,t.y+e,t.z,0,0,n))}))}if(r){let e=(e,t)=>I.push(bp(e,{couleur:t,os:F(y),m:i}));if(n.lunettes){for(let t of[1,-1]){let n=lp(new jd(.2*s,.024*s,6,18));n.applyMatrix4(fp(0,0,0,0,Math.PI/2,0)),n.translate(C.x+.07*s,C.y,t*C.z*1.02),e(n,13152352)}let t=lp(new Ed(.02*s,.02*s,.34*s,5));t.applyMatrix4(fp(0,0,0,Math.PI/2,0,0)),t.translate(C.x+.08*s,C.y+.03*s,0),e(t,13152352)}if(n.moustache){let t=dp(.085*s,.05*s,.24*s,10,6);t.translate(S.x+.06*s,S.y+.15*s,0),e(t,n.moustache)}if(n.chapeau){let e=n.chapeau===`paille`?1.95:1.55,t=n.chapeau===`paille`?.62:.72,r=lp(new Cd([[.001,t],[.45,t-.02],[.85,t-.14],[1,t-.4],[1.02,.1],[1.15,.05],[e*.8,.03],[e,0],[e,-.05],[e*.8,-.06],[1,-.03],[.001,-.03]].reverse().map(([e,t])=>new H(e*s,t*s)),30));r.scale(1,1,.94);let a=new G(n.chapeau===`paille`?14270586:4008988),o=new G(n.chapeau===`paille`?8010538:1511434);I.push(bp(r,{couleur:fe(a,(e,t)=>{e.y>.02*s&&e.y<.2*s&&Math.hypot(e.x,e.z)<1.1*s?t.copy(o):t.multiplyScalar(.92+.08*Math.sin(e.x*9+e.z*7))}),os:F(y),m:new W().multiplyMatrices(i,fp(b.x-.1*s,b.y+.52*s,0,0,0,.1))}))}}}if(!r){let e=ue(v).y-.5,t=2.2*s/3.5,n=[];for(let r=0;r<24;r++){let i=r/24*$f,a=e-t*Math.max(0,Math.cos(i))**1.6,[o,s,c]=ee(a);n.push(new Qf(c+(o+.16)*Math.cos(i),a,(s+.16)*Math.sin(i)))}I.push(bp(lp(new Md(new nd(n,!0),48,.1*s/3.5,5,!0)),{couleur:cp.cordon,os:F(_)}));let r=e-t-.75*s/3.5,[i,,o]=ee(r),c=lp(new Dd(.3*s/3.5,1.3*s/3.5,7));c.scale(1,1,.7),I.push(bp(c,{couleur:cp.dent,os:F(_),m:fp(i+o+.3,r,0,0,0,Math.PI+.2)}));let l=ue(k.main),u=a.profilBras[a.profilBras.length-1],d=pp([[l.y+2.2,u[1]+.32,u[2]+.32,0,0],[l.y+.9,u[1]+.25,u[2]+.25,0,0]],{n:12,ox:l.x,oz:l.z,haut:!1,bas:!1});I.push(bp(d,{couleur:cp.cuir,os:F(k.coude)}))}if(r){let[e,t,r]=ee(te);I.push(bp(pp([[te+.55,e+.2,t+.18,r,0],[te-.55,e+.24,t+.22,r,0]],{n:24,haut:!1,bas:!1}),{couleur:n.ceinture??4864552,os:F(h)})),I.push(bp(lp(new yo(.5,1.1,1.5)),{couleur:13152352,os:F(h),m:fp(r+e+.45,te,0)}))}if(!r){let[e,t,n]=ee(te),r=pp([[te+.55,e+.22,t+.2,n,0],[te-.55,e+.28,t+.26,n,0]],{n:24,haut:!1,bas:!1}),i=fe(new G(cp.cuir),(e,t)=>t.multiplyScalar(.82+.18*Math.sin(e.x*3.1+e.y*5.3+e.z*2.3)**2));I.push(bp(r,{couleur:i,os:F(h)})),I.push(bp(dp(.8,.65,.55,8,6),{couleur:i,os:F(h),m:fp(n+e*.45,te,t*.95)}));let[o,s,c,l,u,d]=a.pagne;for(let[e,t,n,r,a,f]of[[ne,re,c,1,o,s],[ie,ae,l,-1,u,d]]){let o=ue(e),s=up(new yo(1,1,1,1,8,10),e=>{let t=.5-e.y,i=tp(a,f,t),o=1-Math.abs(((e.z*4.6+.5+r*.2)%1+1)%1*2-1),s=e.z*i,c=-t*n+(t>.92?o*n*.12*(r>0?1:1.2):0);e.set(r*(e.x*.35-(s/a)**2*2.2+t*.3),c,r*s)});I.push(bp(s,{couleur:i,poids:r=>hp(o.y-r.y,[0,n*.45],[F(e),F(t)],[n*.12]),m:fp(o.x,o.y,o.z)}))}}{let t=ue(y),r=fp(t.x,t.y,t.z),i=new G(o.cheveux),a=up(new Ad(1,30,22),t=>{let r=t.clone().normalize(),i=gp(r).k;_p(r,s,e,t).multiplyScalar(n?.chauve?tp(i,.86,np(.1,.4,r.y)*np(-.6,.2,r.x+.35)):i).add(b)});de.push(bp(a,{couleur:fe(i,(e,t)=>t.multiplyScalar(.9+.2*Math.sin(e.x*5+e.z*8)**2)),os:F(y),m:r}));for(let e of se){let t=ue(e.segs[0].os),n=e.long.reduce((e,t)=>e+t,0),r=[0];for(let t of e.long.slice(0,-1))r.push(r[r.length-1]+t);let a=[Math.cos(e.φ),0,Math.sin(e.φ)],o=[-Math.sin(e.φ),0,Math.cos(e.φ)],s=[],c=n/Math.ceil(n/.9);for(let r=0;r<=n+1e-6;r+=c){let i=r/n;s.push([t.y-r,e.ép*.36*(1-.5*i),e.ép*(e.devant?1.1-.7*i:1.65-1.05*i),.25*Math.sin(i*7+e.phase)*i,.3*Math.sin(i*5+e.phase*2)*i])}let l=pp(s,{n:7,R:a,T:o,ox:t.x,oz:t.z}),u=e.segs.map(e=>F(e.os)),d=.12+oe()*.12;de.push(bp(l,{couleur:fe(i,(r,i)=>{let a=(t.y-r.y)/n;i.multiplyScalar(.85+d*a+.1*Math.sin(e.phase*3))}),poids:e=>hp(t.y-e.y,r,u,r.slice(1).map(()=>.5))}))}}let z=new Mu(vf(I,!1),n?.éclat?xp(16773296,70,`0.55, 0.42, 0.12`):xp(2759698,16,`0.30, 0.26, 0.17`));n?.éclat&&(z.material.emissive=new G(3811846));let ge=new Mu(vf(de,!1),xp(4863526,30,`0.22, 0.17, 0.11`));for(let e of[...I,...de])e.dispose();for(let e of[z,ge])e.frustumCulled=!1,u.add(e),e.bind(le,new W);let _e=new Nd({color:14673642,shininess:80,specular:16777215}),ve=new Pd({color:cp.cuir}),ye=new Y,be=new K(new Dd(.75,7,4),_e);be.rotation.z=-Math.PI/2,be.scale.set(1,1,.3),be.position.x=4.6,ye.add(be);let xe=new K(new Ed(.6,.6,2.6,8),ve);xe.rotation.z=Math.PI/2,xe.position.x=.4,ye.add(xe),ye.position.set(.2,-a.main*.5,0),ye.visible=!1,k.main.add(ye);let Se=new Y;Se.position.set(-3.6,1.5,0),Se.rotation.z=.5,Se.visible=!1,_.add(Se);for(let e of[-.8,.8]){let t=new K(new Ed(.35,.35,26,6),ve);t.position.z=e,Se.add(t);let n=new K(new Dd(.9,2.6,6),_e);n.position.set(0,14,e),Se.add(n)}let Ce=[j,M].flatMap(e=>[[e.cheville,-.22*a.pied,-a.sol],[e.cheville,.68*a.pied,-a.sol]]),we=[k,A].map(e=>[e.main,.1,-a.main*.82]),Te=ue(k.ép).y;return{enfant:e,variante:t,habillé:r,D:a,racine:c,balance:l,orient:u,corps:m,bassin:h,ventre:g,poitrine:_,cou:v,tête:y,bouche:w,lèvre:T,yeux:E,brasP:k,brasL:A,jambeP:j,jambeL:M,pans:[{os:ne,os2:re,sens:1},{os:ie,os2:ae,sens:-1}],mèches:se,couteau:ye,carquois:Se,squelette:le,yBassin:p+a.bassinDY,handHaut:Te+a.bras+a.avantBras+a.main*.42,pieds:Ce,poings:we,yLèvre:T.position.y,pose:null,parle:0,lacet:-.45,dernierT:null,dernierX:0,dernierY:0,immobile:0,vx:0,vy:0,phase:0,victoire:0,clin:120,face:1,t:0}}var Tp={by:0,vol:0,sol:1,mains:0,plP:1,plL:1,cz:0,lean:.04,dos:0,tor:0,cou:0,tête:0,têteY:0,ePz:.08,ePx:.14,cP:.3,mP:0,eLz:-.06,eLx:.14,cL:.3,mL:0,hPz:.04,hPx:.05,gP:.06,kP:0,hLz:-.02,hLx:.05,gL:.06,kL:0,bouche:0},Ep=new Set([`cz`,`lean`,`dos`,`tor`,`cou`,`tête`,`têteY`,`ePz`,`ePx`,`cP`,`mP`,`eLz`,`eLx`,`cL`,`mL`,`hPz`,`hPx`,`gP`,`kP`,`hLz`,`hLx`,`gL`,`kL`]),Dp=[[`ePz`,`eLz`],[`ePx`,`eLx`],[`cP`,`cL`],[`mP`,`mL`],[`hPz`,`hLz`],[`hPx`,`hLx`],[`gP`,`gL`],[`kP`,`kL`],[`plP`,`plL`]],Op=(e,t,n)=>{let r={};for(let i in e)r[i]=e[i]+((t[i]??e[i])-e[i])*n;return r};function kp(e){for(let[t,n]of Dp){let r=e[t];e[t]=e[n],e[n]=r}return e.tor=-e.tor,e.têteY=-e.têteY,e}function Ap(e,t,n){let r=.2+.42*n,i=.06+.18*n,a=e=>{let t=np(-.25,.25,Math.sin(e));return{h:.04+r*Math.cos(e)+i,g:.1+ip(e,.45*Math.PI,.7)*(.12+.25*n)+ip(e,1.3*Math.PI,.75)*(.55+1.15*n),k:(1-t)*(.25+.25*n)*ip(e,1.1*Math.PI,.9),pl:t}},o=a(t),s=a(t+Math.PI),c=.2+.5*n;Object.assign(e,{lean:i,cou:i*.8,tor:-.14*n*Math.cos(t),dos:.03*n,hPz:o.h,gP:o.g,kP:o.k,plP:o.pl,hLz:s.h,gL:s.g,kL:s.k,plL:s.pl,hPx:.04,hLx:.04,ePz:i*.5-c*Math.cos(t),cP:.35+1.05*n+.2*Math.sin(t),eLz:i*.5+c*Math.cos(t),cL:.35+1.05*n-.2*Math.sin(t),ePx:.12,eLx:.12,vol:n>.35?1.4*(n-.35)*Math.max(0,-Math.cos(2*t)):0,bouche:n*.2})}function jp(e,t,n){let r=n?1.1:1.2,i=.16*Math.cos(t),a=e=>({h:.3+.72*Math.cos(e)+r,g:.45+.95*ip(e,1.35*Math.PI,.75)+.3*ip(e,.3*Math.PI,.6),pl:np(-.3,.3,Math.sin(e)),k:.45*(1-np(-.3,.3,Math.sin(e)))}),o=e=>({e:.15+.75*Math.cos(e)+r+i,c:.12+1.05*ip(e,1.4*Math.PI,.75)}),s=a(t),c=a(t+.4),l=o(t+Math.PI),u=o(t+Math.PI+.45);Object.assign(e,{lean:r,dos:i,cou:(r+i)*.88,tête:-.1,mains:1,hPz:s.h,gP:s.g,plP:s.pl,kP:s.k,hLz:c.h,gL:c.g,plL:c.pl,kL:c.k,hPx:.1,hLx:.1,ePz:l.e,cP:l.c,eLz:u.e,cL:u.c,ePx:.1,eLx:.1,mP:-.35,mL:-.35,bouche:.25})}function Mp(e,t,n){let r={...Tp},i=t.état,a=e.enfant,o=Math.min(1,Math.abs(t.vx)/4.1),s=e=>t.t-t.anim[e],c;if(t.statut===`mort`)return Object.assign(r,{sol:0,plP:0,plL:0,cz:Math.min(1.7,t.mortT*.055),lean:-.25,dos:-.2,ePz:2.5+Math.sin(n*.45)*.35,ePx:.9,cP:.5,eLz:2.1-Math.sin(n*.45)*.35,eLx:.9,cL:.6,hPz:.6,gP:1.1,hLz:.15,gL:.5,kP:.5,kL:.5,cou:.5,bouche:1}),{p:t.face<0?kp(r):r,vitesse:.25};if(t.statut===`gagné`){let i=e.victoire;if(i<56){let e=Math.sin(i*.55),t=-e;Object.assign(r,{lean:-.1,dos:-.18,cou:.35,hPx:.2,hLx:.2,hPz:.12,hLz:.1,gP:.28,gL:.28,ePz:.75+.4*Math.max(0,e),ePx:-.1+.35*Math.max(0,e),cP:2.25-.5*Math.max(0,e),eLz:.75+.4*Math.max(0,t),eLx:-.1+.35*Math.max(0,t),cL:2.25-.5*Math.max(0,t),bouche:.3+.4*Math.abs(e)})}else{let e=Math.sin(n*.3)*.05;Object.assign(r,{lean:-.16,dos:-.25,cou:.85,tête:.15,hPx:.22,hLx:.22,hPz:.14,hLz:-.04,gP:.22,gL:.16,ePz:2.55+e,ePx:.55,cP:.7,eLz:2.45-e,eLx:.55,cL:.75,bouche:1})}return{p:t.face<0?kp(r):r,vitesse:.22}}if(i===`liane`){let e=ep(t.ω*9*t.face,-1,1);Object.assign(r,{sol:0,plP:0,plL:0,lean:-.04-e*.12,dos:-e*.1,cou:.22,eLz:Math.PI-.04,eLx:.27,cL:.06,ePz:1.7+e*.5+Math.sin(n*.05)*.1,ePx:.45,cP:.5,hPz:.35+e*.75,gP:.55-e*.25,hLz:.2+e*.6,gL:.75-e*.2,kP:.45,kL:.45,hPx:.06,hLx:.06}),c=.3}else if(i===`corde`){let e=Math.sin(t.x*.13);Object.assign(r,{sol:0,plP:0,plL:0,lean:.04*Math.sin(n*.06),cou:.15,ePz:Math.PI-.1+e*.3,eLz:Math.PI-.1-e*.3,cP:.15+Math.max(0,e)*.45,cL:.15+Math.max(0,-e)*.45,ePx:.2,eLx:.2,hPz:.35+e*.2,gP:.6,hLz:.2-e*.2,gL:.7,kP:.4,kL:.4}),c=.4}else if(i===`tyro`){let e=Math.sin(n*.09);Object.assign(r,{sol:0,plP:0,plL:0,lean:.06,cou:-.12,ePz:Math.PI-.1,eLz:Math.PI-.22,cP:.08,cL:.14,ePx:.2,eLx:.2,hPz:-.32+e*.05,gP:.75,hLz:-.12-e*.05,gL:1,kP:.5,kL:.5,hPx:.08,hLx:.08}),c=.3}else if(i===`debout`||i===`salue`||i===`parle`||i===`marche-lente`){let e=Math.sin(n/30);if(Object.assign(r,{lean:.03,dos:.02+e*.012,vol:e*.12,ePz:.08,ePx:.13,cP:.25,eLz:-.08,eLx:.13,cL:.25,hPz:.03,gP:.04,hLz:-.03,gL:.04}),i===`salue`){let e=Math.sin(n*.28);Object.assign(r,{ePz:2.55+e*.2,ePx:.35,cP:.7+e*.5,bouche:.2})}i===`parle`&&Object.assign(r,{ePz:.5+Math.sin(n*.13)*.35,cP:1+Math.sin(n*.17)*.3,eLz:.25,cL:.7,tête:Math.sin(n*.09)*.06}),c=.22}else if(i===`grimpe`){let e=Math.sin(t.y*.18);Object.assign(r,{sol:0,plP:0,plL:0,lean:.1,cou:-.2,ePz:Math.PI-.5+e*.45,cP:.7-e*.35,eLz:Math.PI-.5-e*.45,cL:.7+e*.35,ePx:.4,eLx:.4,hPz:.9+e*.45,gP:1.4-e*.4,hLz:.9-e*.45,gL:1.4+e*.4,hPx:.3,hLx:.3,kP:-.3,kL:-.3}),c=.4}else if(i===`nage`){let e=n*.16*(.6+o),i=Math.PI-e%$f,a=Math.PI-(e+Math.PI)%$f;Object.assign(r,{sol:0,plP:0,plL:0,cz:-(Math.PI/2*.9+ep(t.vy*.12,-.6,.6)),ePz:i,eLz:a,cP:.3,cL:.3,ePx:.25,eLx:.25,hPz:.1+Math.sin(n*.5)*.35,hLz:.1-Math.sin(n*.5)*.35,gP:.3,gL:.3,kP:-.6,kL:-.6,cou:.8,by:2,tor:Math.sin(e)*.25}),c=1}else if(i===`glisse`&&t.pente){let e=Math.sin(n*.35)*.08;Object.assign(r,{cz:-Math.atan(t.pente.g)*.65,lean:.12+e*.3,tor:e,dos:.1,hPz:.75,gP:1,hLz:-.15,gL:.75,hPx:.18,hLx:.18,ePz:.95,ePx:1.1,cP:.3,eLz:-.45,eLx:1.15,cL:.45,cou:.2}),c=.3}else if(t.slam)Object.assign(r,{sol:0,plP:0,plL:0,lean:.45,dos:.2,hPz:1.4,gP:2,hLz:1.3,gL:1.95,ePz:2.9,eLz:2.8,cP:.7,cL:.7,ePx:.15,eLx:.15,cou:.1,kP:.3,kL:.3}),c=.5;else if(i===`air`){let e={lean:.08,hPz:1.05,gP:1.35,hLz:-.25,gL:.45,ePz:2.6,cP:.35,eLz:-.45,cL:.55,kP:.35,kL:.5,cou:.05},n={lean:.28,dos:.12,hPz:1.25,gP:1.75,hLz:1,gL:1.7,ePz:1.35,cP:.95,eLz:1.05,cL:1.05,kP:.3,kL:.3,cou:.2},i={lean:.06,hPz:.5,gP:.55,hLz:.15,gL:.8,ePz:2,ePx:.75,cP:.35,eLz:1.7,eLx:.75,cL:.4,kP:.15,kL:.1,cou:.1},a=ep((-t.vy-1)/5,0,1),o=ep((t.vy-1)/6,0,1),l=Op({...r,...n},{...r,...e},a);l=Op(l,{...r,...i},o),Object.assign(r,l,{sol:0,plP:0,plL:0});let u=s(`saut`);if(u>=0&&u<7){let e=1-u/7;r.gL*=1-.7*e,r.kL+=.5*e,r.hLz-=.3*e}c=.3}else if(i===`court`&&t.sol&&t.vx*t.face<-1.2)Object.assign(r,{lean:.42,dos:.1,cou:.4,hPz:1.05,gP:1.25,hLz:.15,gL:.95,plP:1,plL:.6,ePz:1.4,cP:.6,eLz:.9,cL:.8,ePx:.35,eLx:.35}),c=.35;else if(i===`court`&&o>(a?.5:.62)&&!e.habillé)jp(r,e.phase,a),c=.4;else if(i===`court`)Ap(r,e.phase,o),c=.35;else{let t=Math.sin(n/28),i=a?.62:.74;Object.assign(r,{lean:i,dos:.12+t*.025,cou:(i+.12)*.85,tête:-.04,vol:t*.2,hPz:i+.95,gP:1.6,hLz:i+.78,gL:1.45,hPx:.34,hLx:.3,ePz:i+.42,cP:.3,ePx:-.12,mP:-.3,eLz:i+.22,cL:.55,eLx:-.08,mL:-.2});let o=e.immobile;if(o>150){let e=(o-150)%420;if(e<110)r.têteY=Math.sin(e/110*$f)*.8;else if(e>220&&e<330){let t=Math.sin((e-220)/110*Math.PI);r.ePz+=t*2,r.cP+=t*1.9,r.ePx+=t*.6,r.tête=t*.25,r.têteY=-t*.3}}c=.2}let l=s(`atterri`);if(l>=0&&l<12&&t.sol&&!t.slam&&i!==`glisse`){let e=(1-l/12)*ep(t.anim.vAtterri/8,.3,1.1);r.gP=Math.min(2.1,r.gP+1*e),r.gL=Math.min(2.1,r.gL+1*e),r.hPz=Math.min(2,r.hPz+.7*e),r.hLz=Math.min(2,r.hLz+.7*e),r.lean=Math.min(1,r.lean+.35*e),r.ePz+=.5*e,r.eLz+=.5*e,r.plP=1,r.plL=1,c=Math.max(c,.55)}let u=s(`impact`);u>=0&&u<14&&(Object.assign(r,{sol:1,mains:1,plP:1,plL:1,lean:1,dos:.25,by:0,vol:0,hPz:1.95,gP:2.1,hLz:1.75,gL:2,ePz:1.75,eLz:1.7,cP:.05,cL:.1,ePx:.05,eLx:.05,cou:.9,mP:-.4,mL:-.4}),c=.7);let d=s(`lancer`);if(d>=0&&d<16&&i!==`nage`){let e=t.anim.typeLancer;e===`couteau`?d<4?Object.assign(r,{ePz:2.6,cP:1.3,ePx:.2,tor:-.35}):Object.assign(r,{ePz:.55,cP:.15,tor:.45,ePx:.3,lean:r.lean+.1}):d<3?Object.assign(r,{ePz:e===`lance`?-1.6:-1.3,cP:e===`lance`?.5:1.7,ePx:.3,tor:-.5,lean:r.lean-.08}):d<9?Object.assign(r,{ePz:e===`lance`?1.7:2.2,cP:.1,ePx:.15,tor:.42,lean:r.lean+.12}):Object.assign(r,{ePz:.75,cP:.35,tor:.15}),c=.65}let f=s(`touché`);if(f>=0&&f<22&&t.statut===`jeu`){let e=1-f/22;Object.assign(r,{lean:r.lean-.6*e,dos:-.25*e,ePz:2,ePx:.9,eLz:1.5,eLx:.9,cP:.5,cL:.6,cou:.5*e,bouche:1}),c=.55}return{p:t.face<0?kp(r):r,vitesse:c}}function Np(e,t,n,r){for(yp.set(n,r,0);t!==e.corps;t=t.parent)t.updateMatrix(),yp.applyMatrix4(t.matrix);return yp.y}function Pp(e,t){e.corps.rotation.set(0,0,t.cz),e.bassin.position.y=e.yBassin+t.by,e.bassin.rotation.set(0,0,-t.lean),e.ventre.rotation.set(0,t.tor*.45,-t.dos*.55),e.poitrine.rotation.set(0,t.tor*.55,-t.dos*.45),e.cou.rotation.set(0,t.têteY*.4,t.cou*.5),e.tête.rotation.set(0,t.têteY*.6,t.cou*.5+t.tête);let n=e.brasP,r=e.brasL,i=e.jambeP,a=e.jambeL;n.ép.rotation.set(-t.ePx,0,t.ePz),n.coude.rotation.set(0,0,t.cP),n.main.rotation.set(0,0,t.mP),r.ép.rotation.set(t.eLx,0,t.eLz),r.coude.rotation.set(0,0,t.cL),r.main.rotation.set(0,0,t.mL),i.h.rotation.set(-t.hPx,0,t.hPz),i.genou.rotation.set(0,0,-t.gP),i.cheville.rotation.set(0,0,t.kP-t.plP*(t.hPz-t.lean-t.gP)),a.h.rotation.set(t.hLx,0,t.hLz),a.genou.rotation.set(0,0,-t.gL),a.cheville.rotation.set(0,0,t.kL-t.plL*(t.hLz-t.lean-t.gL));let o=t.bouche+(e.parle?e.parle*(.35+.35*Math.sin(e.t*.55)):0);if(e.bouche.scale.set(1,1+o*2.4,1+o*.15),e.lèvre.position.y=e.yLèvre-o*.2*e.D.R,t.sol>.001){let n=1/0,r=1/0;for(let[t,r,i]of e.pieds)n=Math.min(n,Np(e,t,r,i));if(t.mains>.001)for(let[t,n,i]of e.poings)r=Math.min(r,Np(e,t,n,i));let i=n-t.mains*Math.max(0,n-r);e.bassin.position.y-=t.sol*i}e.bassin.position.y+=t.vol}function Fp(e){let t=e.matrixWorld.elements,n=t[1],r=t[5],i=t[9],a=Math.hypot(n,r,i)||1;return{z:Math.atan2(-n/a,Math.hypot(r,i)/a),x:Math.atan2(i,r)}}function Ip(e,t,n){if(n<=0)return;e.racine.updateMatrixWorld(!0);let r=e.vx*(e.face||1),i=e.vy,a=ep(r*.1,-.3,.9),o=ep(i*.05,-.3,.55),s=Fp(e.tête),c=-(t.cou+t.tête)*.95-.28;for(let t of e.mèches){let r=0,i=0,l=Math.sin(t.φ);t.segs.forEach((u,d)=>{let f=-a*(.6+d*.3)-o*(.5+d*.3)+Math.sin(e.t*.07+t.phase+d)*.03*(1+a*4),p=s.z+f;p=t.devant?ep(p,-.9,.35):Math.min(p,c-d*.04);let m=p-r,h=1-(1-[.3,.22,.17,.13][d])**n;u.a+=(rp(u.a,m)-u.a)*h;let g=(d===0?s.x-l*(t.devant?.05:.14):-l*.03)-i*(d===0?0:.5);u.x+=(g-u.x)*h,u.os.rotation.set(u.x,0,u.a),r+=u.a,i+=u.x})}let l=Fp(e.bassin),u=Math.max(t.hPz,t.hLz),d=Math.min(t.hPz,t.hLz),f=1-.7**n;for(let t of e.pans){let e=t.sens>0?ep(r*.04,0,.3):ep(r*.09,0,.9)+o*.5,i=t.sens>0?Math.max(l.z-e,Math.max(0,u)*.85+.02):Math.min(l.z-e,Math.min(0,d)*.85-.06);t.os.rotation.z+=(i-t.os.rotation.z)*f;let a=l.z-e-t.os.rotation.z,s=t.sens>0?ep(a,-1.3,.25):ep(a,-.25,1.1);t.os2.rotation.z+=(s-t.os2.rotation.z)*(1-.62**n)}}function Lp(e,t,n){let r=typeof performance<`u`?performance.now():0,i=t.statut===`gagné`||t.statut===`perdu`,a=e.dernierT===null?1:ep(t.t-e.dernierT,0,4);i?(a=e.dernierMs===void 0?1:ep((r-e.dernierMs)/(1e3/60),0,4),e.tFin=(e.tFin||0)+a,n+=e.tFin):e.tFin=0,e.dernierMs=r;let o=e.dernierT===null?0:t.x-e.dernierX;a>0&&(e.vx=o/a,e.vy=(t.y-e.dernierY)/a);let s=Math.min(1,Math.abs(t.vx)/4.1);if(t.état===`court`&&Math.abs(o)<40){let t=(s>(e.enfant?.5:.62)?86:34+30*s)*(e.enfant?.78:1);e.phase=(e.phase+Math.abs(o)*$f/t)%$f}e.dernierT=t.t,e.dernierX=t.x,e.dernierY=t.y,e.t=n,e.face=t.face,e.immobile=t.état===`repos`&&t.sol?e.immobile+a:0,e.victoire=t.statut===`gagné`?e.victoire+a:0;let{p:c,vitesse:l}=Mp(e,t,n),u=e.pose||={...c},d=a>0?1-(1-l)**a:0;for(let e in c)Ep.has(e)&&(u[e]=rp(u[e],c[e])),u[e]+=(c[e]-u[e])*d;Pp(e,u),e.clin-=a,e.clin<-7&&(e.clin=160+t.t*7919%200),e.yeux.scale.y=e.clin<0?.15:1;let f=t.état,p=f===`grimpe`?Math.PI/2+(t.face>0?-.35:.35):f===`glisse`?t.face>0?-1.15:Math.PI+1.15:f===`nage`?t.face>0?-.2:Math.PI+.2:f===`liane`||f===`corde`||f===`tyro`?t.face>0?-.6:Math.PI+.6:t.face>0?-.45:Math.PI+.45;e.lacetFixe!==void 0&&(p=e.lacetFixe),e.lacet=rp(e.lacet,p),e.lacet+=(p-e.lacet)*(a>0?1-.75**a:0),e.orient.rotation.y=e.lacet,Ip(e,u,a);let m=t.face>0?e.brasP.main:e.brasL.main;return e.couteau.parent!==m&&m.add(e.couteau),e.couteau.visible=!!t.couteau,e.carquois.visible=t.lances>0,u}var Rp=(e,t={})=>new Pd({color:e,...t}),zp=(e,t,n=1,r=1,i=1,a=10)=>{let o=new K(new Ad(e,a+2,a),t);return o.scale.set(n,r,i),o},Bp=(e,t,n,r,i=8)=>new K(new Ed(e,t,n,i),r),Vp=(e,t,n,r=0)=>(e.position.set(t,n,r),e);function Hp(e,t,n,r,i=1){let a=new Y,o=Bp(n,n*.82,e,r);o.position.y=-e/2,a.add(o);let s=new Y;s.position.y=-e,a.add(s);let c=Bp(n*.82,n*.7,t,r);c.position.y=-t/2,s.add(c);let l=zp(n*i,r);return l.position.y=-t,s.add(l),a.add(zp(n*1.05,r)),{haut:a,bas:s}}function Up({pelage:e=3485741,visage:t=3024162,ventre:n=4537656,échelle:r=1}={}){let i=Rp(e),a=Rp(t),o=Rp(n),s=Rp(1183244),c=new Y,l=new Y;l.position.y=24,c.add(l);let u=new Y;u.position.set(0,3,0),l.add(u),u.add(Vp(zp(14,i,.95,1.2,.95),0,14)),u.add(Vp(zp(13,i,.8,.7,1.4),2,26)),u.add(Vp(zp(10,o,.7,1,.85),5,12));let d=new Y;d.position.set(5,31,0),u.add(d),d.add(Vp(zp(9.6,i,1,1,.98),3,3)),d.add(Vp(zp(6.2,i,.75,.5,1.35),9.4,6.6)),d.add(Vp(zp(7,a,.9,.9,1.02),10.5,.6)),d.add(Vp(zp(3.6,a,.7,.7,1.3),15.2,-.2));for(let e of[-1,1])d.add(Vp(zp(1.15,s),12.2,3.6,e*3.7)),d.add(Vp(zp(.75,s),16.3,.9,e*1.6)),d.add(Vp(zp(2.4,a,.4,1,.8),.8,2.6,e*8.6));d.add(Vp(zp(4,i,1,.8,.9),-3,9.2));let f=Vp(new K(new yo(.8,.9,6.2),s),14.9,-2.6);d.add(f);let p=[1,-1].map(e=>{let t=Hp(16,16,4.6,i,1.4);return t.haut.position.set(2,26,e*13.2),u.add(t.haut),t}),m=[1,-1].map(e=>{let t=Hp(11,11,5.4,i,1.2);return t.haut.position.set(-1,-2,e*8),l.add(t.haut),t});return c.scale.setScalar(r),{g:c,corps:l,buste:u,cou:d,bouche:f,bras:p,jambes:m,échelle:r,tailleDebout:62*r}}function Wp(e,t,n,r={}){let{bras:i,jambes:a,buste:o,cou:s,corps:c}=e,l=Math.sin(n/30),u={y:24,lean:.5,tête:0,bras:[[0,.25],[0,.25]],jambes:[[.15,.2],[.15,.2]],bouche:0};if(t===`marche`){let e=n*.17*(r.vitesse||1),t=Math.sin(e);u.y=24+Math.abs(Math.cos(e))*1.6,u.lean=.6,u.bras=[[t*.7,.2],[-t*.7,.2]],u.jambes=[[-t*.55+.1,.45+Math.max(0,-t)*.4],[t*.55+.1,.45+Math.max(0,t)*.4]]}else if(t===`salue`)u.lean=.3,u.bras=[[0,.25],[2.6+Math.sin(n/5)*.3,.7+Math.sin(n/5)*.25]];else if(t===`poitrine`){let e=Math.sin(n*.55);u.lean=.2,u.y=25,u.bras=[[1.15+.3*Math.max(0,e),1.9],[1.15+.3*Math.max(0,-e),1.9]],u.jambes=[[.4,.8],[.4,.8]]}else t===`assis`?(u.y=12,u.lean=.25,u.bras=[[.5+l*.05,.9],[.45-l*.05,.9]],u.jambes=[[1.5,1.35],[1.45,1.3]]):t===`joie`?(u.y=24+Math.abs(Math.sin(n*.2))*5,u.lean=.15,u.bras=[[2.7,.3],[2.5,.35]]):u.bras=[[Math.sin(n/40)*.06,.25],[-Math.sin(n/40)*.06,.25]];(t===`parle`||r.parle)&&(u.bouche=.5+.5*Math.sin(n*.5),u.tête=Math.sin(n*.22)*.12),c.position.y=u.y+l*.35,o.rotation.z=-u.lean,s.rotation.z=u.lean*.55+u.tête,s.rotation.y=r.regard||0,i.forEach((e,t)=>{e.haut.rotation.z=u.bras[t][0]+u.lean,e.bas.rotation.z=u.bras[t][1]}),a.forEach((e,t)=>{e.haut.rotation.z=u.jambes[t][0],e.bas.rotation.z=-u.jambes[t][1]}),e.bouche.scale.y=1+u.bouche*3}function Gp({peau:e=9281459,échelle:t=1}={}){let n=Rp(e),r=Rp(11846095),i=Rp(14263203),a=Rp(6714762),o=Rp(15920344),s=Rp(1316894),c=new Y,l=new Y;c.add(l),l.add(Vp(zp(24,n,1.6,1,1),0,-24)),l.add(Vp(zp(17,n,1.1,1,1),-24,-23)),l.add(Vp(zp(16,r,1.5,.6,.9),2,-36));let u=new Y;u.position.set(40,-24,0),l.add(u),u.add(Vp(zp(19,n,1,1.05,.95),4,3)),u.add(Vp(zp(9,n,.9,1,1),18,3));let d=[1,-1].map(e=>{let t=new Y;t.position.set(-2,6,e*14),u.add(t);let r=zp(17,n,.22,1.1,1);r.position.set(-5,-6,e*7),t.add(r);let a=zp(12.5,i,.2,1,.9);return a.position.set(-4.5,-6,e*8.6),t.add(a),{o:t,s:e}});for(let e of[-1,1]){u.add(Vp(zp(2.1,s),19,7,e*11.5)),u.add(Vp(zp(.8,o),19.9,7.7,e*11.5));let t=new K(new Dd(1.7,8,6),o);t.position.set(23,-9,e*8),t.rotation.z=-2.1,u.add(t)}let f=[],p=u;for(let e=0;e<5;e++){let t=new Y;t.position.set(e===0?22:0,e===0?-2:-10,0),p.add(t);let r=6.2-e*.85,i=Bp(r,r-.8,11,e%2?n:a,8);i.position.y=-5.5,t.add(i);let o=zp(r-.2,n);t.add(o),f.push(t),p=t}let m=[[26,13],[26,-13],[-26,13],[-26,-13]].map(([e,t])=>{let r=Hp(18,16,7.6,n,.9);return r.haut.position.set(e,-40,t),l.add(r.haut),r}),h=new Y;h.position.set(-40,-18,0),l.add(h);let g=Bp(1.4,.8,18,a,5);return g.position.y=-9,h.add(g),c.scale.setScalar(t),{g:c,corps:l,tête:u,oreilles:d,trompe:f,pattes:m,queue:h}}function Kp(e,t,{marche:n=!1,trompe:r=0}={}){let i=t*.12,a=Math.sin(i),o=r;e.corps.position.y=n?Math.abs(a)*1.2:Math.sin(t/40)*.4,e.pattes.forEach((e,t)=>{let r=n?Math.sin(i+(t===0||t===3?0:Math.PI))*.35:0;e.haut.rotation.z=r,e.bas.rotation.z=Math.max(0,-r)*.7}),e.tête.rotation.z=n?a*.04-o*.5:Math.sin(t/55)*.03-o*.5,e.trompe.forEach((e,n)=>{let r=.12+n*.1+Math.sin(t/28+n*.7)*.07,i=-.35-n*.62;e.rotation.z=(r+(i-r)*o)*(n===0?.6:1)}),e.oreilles.forEach(({o:e,s:n})=>{e.rotation.y=n*(.25+Math.sin(t/14+(n>0?0:1.2))*.22+o*.7)}),e.queue.rotation.z=Math.sin(t/18)*.4}function qp(e={}){let t=new Y,n=Rp(4012856),r=Rp(7031338),i=new Y;t.add(i),i.add(Vp(new K(new yo(48,5,36),r),0,2.5)),i.add(Vp(new K(new yo(48,4,36),r),0,48));let a=(e,t,r=44)=>i.add(Vp(Bp(1.2,1.2,r,n,6),e,25,t));for(let e=0;e<8;e++){let t=-21+e*6;a(t,17),a(t,-17)}for(let e=1;e<4;e++){let t=-17+e*8.5;a(-23,t),a(23,t)}for(let e of[14,38])for(let t of[17,-17])i.add(Vp(new K(new yo(48,1.8,1.8),n),0,e,t));let o=Up({échelle:.55,...e});return o.g.position.set(0,5,0),t.add(o.g),{g:t,cadre:i,captif:o}}function Jp(e,t){let n=new Y,r=Rp(4147746),i=Rp(7031338),a=Rp(12567752),o=e.x1-e.x0,s=-(e.y1-e.y0),c=Math.hypot(o,s),l=Bp(1.5,1.5,c,r,6);l.position.set((e.x0+e.x1)/2,-(e.y0+e.y1)/2,-1),l.rotation.z=Math.atan2(-o/c,s/c),n.add(l);for(let[r,a,o]of[[e.x0-6,e.y0,-1],[e.x1+6,e.y1,1]]){let e=Bp(4.2,5.4,96,i,8);e.position.set(r,-a-22,-2),n.add(e);let s=Vp(new xu(new su({map:t,color:6270536,transparent:!0,depthWrite:!1})),r+o*4,-a+30,-1);s.scale.set(46,34,1),n.add(s)}let u=new Y;n.add(u),u.add(Vp(new K(new yo(2,9,2),a),0,-2)),u.add(Vp(new K(new yo(2.4,2.4,14),Rp(9067052)),0,-7));for(let e of[-1,1]){let t=Bp(3,3,1.6,a,10);t.rotation.x=Math.PI/2,t.position.set(e*3.4,3,0),u.add(t)}return{g:n,poignée:u,z:e,ux:o/c,uy:s/c}}function Yp(){let e=new Y,t=Rp(15787200),n=Rp(14206608),r=Rp(3811866),i=Rp(8018480),a=new K(new Dd(25,17,4),t);a.rotation.y=Math.PI/4,a.position.y=12,a.scale.set(1,1,.9),e.add(a);let o=new K(new Ed(25,25,6,4),n);o.rotation.y=Math.PI/4,o.position.y=3,o.scale.set(1,1,.9),e.add(o);let s=new K(new qo(10,12),r);s.position.set(0,7,16.6),e.add(s);for(let t of[-26,26]){let n=Bp(.8,.8,16,i,5);n.position.set(t,8,4),n.rotation.z=t<0?.6:-.6,e.add(n)}return e}function Xp(e){let t=new Y,n=Rp(5913116);t.add(Vp(Bp(1.6,2.2,52,n,6),0,26)),t.add(Vp(zp(3,Rp(2759180)),0,53));let r=new xu(new su({map:e,color:16752688,transparent:!0,blending:2,depthWrite:!1,fog:!1})),i=new xu(new su({map:e,color:16742944,transparent:!0,opacity:.35,blending:2,depthWrite:!1,fog:!1}));return r.position.y=60,r.scale.set(16,24,1),i.position.y=60,i.scale.set(110,110,1),t.add(i),t.add(r),{g:t,flamme:r,halo:i}}function Zp(e,t,n=0){let r=.85+Math.sin(t*.31+n)*.1+Math.sin(t*.77+n*2)*.05;e.flamme.scale.set(15*r,25*r*(.9+Math.sin(t*.5+n)*.12),1),e.flamme.position.x=Math.sin(t*.21+n)*.8,e.halo.material.opacity=.28+.12*r,e.halo.scale.setScalar(100+18*r)}var Qp=null,$p=()=>Qp||=Uf(),em=[{fond:2316874,brouillard:3107932,soleil:16773824,ciel:[`#1f5a4a`,`#7ab8a0`],feuillage:2778168,loin:1525306},{fond:13666896,brouillard:14195296,soleil:16769184,ciel:[`#e8904a`,`#fbe1a0`],feuillage:6982186,loin:9067066},{fond:4864618,brouillard:6965866,soleil:16760992,ciel:[`#3a2f66`,`#e58a72`],feuillage:4155976,loin:3811920},{fond:940650,brouillard:1735296,soleil:13172720,ciel:[`#0b4f63`,`#3aa89c`],feuillage:2062944,loin:1002066},{fond:3816016,brouillard:4867160,soleil:16765088,ciel:[`#3a3a5a`,`#a87a5a`],feuillage:3825728,loin:2763320},{fond:6978116,brouillard:8952408,soleil:15788200,ciel:[`#46562c`,`#c2ca8a`],feuillage:4876840,loin:3820072,expo:1.2},{fond:725542,brouillard:1450058,soleil:10138879,ciel:[`#060a1a`,`#2a3a72`],feuillage:1849914,loin:857648,nuit:!0,expo:1.6,hémi:1.2,sol:1.3,contre:.45,hémiCouleur:8425696,solCouleur:1054768}];function tm(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nm(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new qu(i);return a.magFilter=dn,a.minFilter=dn,a.generateMipmaps=!1,r&&(a.wrapS=a.wrapT=cn),a.colorSpace=Dr,a}function rm(e,t,n,r,i,a,o,s){let c=tm(s);e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<a;r++){e.fillStyle=i[Math.floor(c()*i.length)];let r=c()*t,a=c()*n,s=o*(.4+c());e.beginPath(),e.ellipse(r,a,s,s*(.5+c()*.6),c()*3,0,6.3),e.fill()}}function im(){return{mousse:nm(64,64,(e,t,n)=>{rm(e,t,n,`#4f7a2c`,[`#5f8c34`,`#3f6a24`,`#6e9a3c`,`#355e22`,`#7aa846`],140,5,3),e.fillStyle=`rgba(30,50,20,.35)`;for(let r=0;r<t;r+=16)e.fillRect(r,0,2,n)}),écorce:nm(64,64,(e,t,n)=>{rm(e,t,n,`#4a3a24`,[`#5a4a2c`,`#3a2c1c`,`#6a5434`],90,4,5),e.fillStyle=`rgba(20,12,6,.45)`;let r=tm(9);for(let i=0;i<14;i++){let i=r()*t;e.fillRect(i,0,2,n)}}),terre:nm(64,64,(e,t,n)=>rm(e,t,n,`#2e3a22`,[`#3a4a2a`,`#25301c`,`#43502c`,`#1c2614`],120,6,7)),roche:nm(64,64,(e,t,n)=>rm(e,t,n,`#3a4a48`,[`#4a5a56`,`#2a3836`,`#56685f`],110,7,11)),caisse:nm(32,32,e=>{e.fillStyle=`#a8742f`,e.fillRect(0,0,32,32),e.fillStyle=`#6a4418`,e.fillRect(0,0,32,3),e.fillRect(0,29,32,3),e.fillRect(0,0,3,32),e.fillRect(29,0,3,32),e.strokeStyle=`#6a4418`,e.lineWidth=3,e.beginPath(),e.moveTo(3,3),e.lineTo(29,29),e.moveTo(29,3),e.lineTo(3,29),e.stroke()},!1),pièceT:nm(32,32,e=>{e.fillStyle=`#c8501e`,e.beginPath(),e.arc(16,16,16,0,6.3),e.fill(),e.strokeStyle=`#7a2a10`,e.lineWidth=3,e.beginPath(),e.arc(16,16,12,0,6.3),e.stroke(),e.fillStyle=`#ffd890`,e.fillRect(9,9,14,4),e.fillRect(14,9,4,15)},!1),pièce:nm(32,32,e=>{e.fillStyle=`#d8461e`,e.beginPath(),e.arc(16,16,16,0,6.3),e.fill(),e.fillStyle=`#f08a3a`,e.beginPath(),e.arc(14,13,11,0,6.3),e.fill(),e.fillStyle=`#7a1e10`,e.beginPath(),e.ellipse(16,19,6,7,0,0,6.3),e.fill();for(let t=-2;t<=2;t++)e.beginPath(),e.ellipse(16+t*3.4,10-(Math.abs(t)<2?1.5:0),1.4,3.4,0,0,6.3),e.fill()},!1),papier:nm(32,40,e=>{e.fillStyle=`#f6ecd0`,e.fillRect(0,0,32,40),e.strokeStyle=`#8a6a40`,e.lineWidth=2,e.strokeRect(1,1,30,38),e.beginPath(),e.moveTo(6,30),e.quadraticCurveTo(12,6,18,20),e.quadraticCurveTo(22,30,26,10),e.stroke()},!1),étoile:nm(32,32,e=>{e.fillStyle=`#fff`,e.beginPath();for(let t=0;t<16;t++){let n=t*Math.PI/8,r=t%2?7:15;e.lineTo(16+Math.cos(n)*r,16+Math.sin(n)*r)}e.closePath(),e.fill()},!1),rond:nm(32,32,e=>{let t=e.createRadialGradient(16,16,1,16,16,16);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,32,32)},!1),totem:nm(32,32,e=>{e.fillStyle=`#a8906a`,e.fillRect(0,0,32,32),e.fillStyle=`#3a2410`,e.fillRect(6,9,6,6),e.fillRect(20,9,6,6),e.fillRect(9,21,14,4)},!1)}}function am(e,t=`#e8b030`){return nm(64,64,n=>{n.font=`bold 44px Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.lineWidth=6,n.strokeStyle=`#5a3808`,n.strokeText(e,32,35),n.fillStyle=t,n.fillText(e,32,35)},!1)}var X=(e,t={})=>new Pd({color:e,...t});function om(e,t,n=1,r=1,i=1,a=10){let o=new K(new Ad(e,a+2,a),t);return o.scale.set(n,r,i),o}function sm(e,t,n,r,i=10){return new K(new Ed(e,t,n,i),r)}function cm(e,t,n,r){let i=new Y,a=sm(n,n*.85,e,r);a.position.y=-e/2,i.add(a);let o=new Y;o.position.y=-e,i.add(o);let s=sm(n*.85,n*.7,t,r);s.position.y=-t/2,o.add(s);let c=om(n*.95,r);return c.position.y=-t,o.add(c),{haut:i,bas:o}}var lm=(e,t,n)=>{e.haut.rotation.z=t,e.bas.rotation.z=n};function um(e){let t=new Y,n={},r=(e,n,r=12,i=2.6)=>n.map(([n,a])=>{let o=cm(r*.5,r*.5,i,e);return o.haut.position.set(n,r,a),t.add(o.haut),o});if(e===`singe`||e===`lémurien`){let i=e===`lémurien`,a=X(i?10132132:11572848),o=X(i?15658734:14207144),s=om(i?11:14,a,1.1,.75,.8);s.position.y=i?13:18,t.add(s);let c=om(i?7:9,o,1,.7,.8);c.position.set(3,i?11:15,0),t.add(c);let l=om(i?6.5:8.5,a);l.position.set(i?11:12,i?20:28,0),t.add(l);let u=om(i?3.4:4.6,i?o:X(13666922));u.position.set(i?16:18,i?19:26,0),t.add(u);for(let e of[-2.6,2.6]){let n=om(1.3,X(i?16765514:1710618));n.position.set(i?14:16,i?22:30,e),t.add(n)}n.pattes=r(a,[[-6,-5],[6,-5],[-6,5],[6,5]],i?9:12);let d=new Y;d.position.set(-12,i?14:18,0),t.add(d),n.queue=d;for(let e=0;e<10;e++){let t=e/9,n=om(i?3.6-t*1.2:2.6,i?e%2?X(2763312):o:a);n.position.set(-Math.sin(t*2.4)*10-t*2,t*26,0),d.add(n)}}else if(e===`serpent`){let e=[];for(let t=0;t<=10;t++)e.push(new U(-16+t*3.6,4+Math.sin(t*.9)*3+(t>8?(t-8)*4:0),Math.cos(t*.9)*3));let r=new K(new Md(new nd(e),24,4,6),X(4892730));t.add(r),n.corps=r;let i=om(5,X(4168242),1.3,.8,1);i.position.set(22,13,0),t.add(i)}else if(e===`oiseau`||e===`aigle`){let r=e===`aigle`,i=X(r?6965802:2779864),a=X(15222074),o=om(r?13:11,i,1.2,.65,.7);o.position.y=11,t.add(o);let s=om(r?7:6,r?X(15788248):i);s.position.set(r?14:12,15,0),t.add(s);let c=new K(new Dd(2.4,8,4),X(16752672));c.rotation.z=-Math.PI/2,c.position.set(r?22:19,14,0),t.add(c);let l=new K(new yo(14,2,7),r?i:a);l.position.set(-15,10,0),t.add(l),n.ailes=[-1,1].map(e=>{let n=new Y;n.position.set(0,14,e*4);let o=new K(new yo(14,1.5,r?26:20),r?i:a);return o.position.z=e*(r?13:10),n.add(o),t.add(n),{p:n,sz:e}})}else if(e===`sanglier`){let e=X(5913128),i=X(3810328),a=om(22,e,1,.6,.62);a.position.y=16,t.add(a);let o=om(10,X(6964784),1.1,.85,.85);o.position.set(22,15,0),t.add(o);let s=om(4,X(14198944));s.position.set(31,13,0),t.add(s);for(let e of[-4,4]){let n=new K(new Dd(1.3,8,4),X(16052192));n.position.set(27,10,e),n.rotation.z=-.6,t.add(n)}for(let e=0;e<6;e++){let n=new K(new Dd(2.4,8,4),i);n.position.set(-14+e*5,29,0),t.add(n)}n.pattes=r(i,[[-12,-6],[12,-6],[-12,6],[12,6]],9,3)}else if(e===`panthère`){let e=X(2434350),i=X(3816006),a=om(36,e,1,.42,.42);a.position.y=26,t.add(a);let o=om(13,e,1.1,.9,.9);o.position.set(36,34,0),t.add(o);for(let n of[-6,6]){let r=new K(new Dd(3,7,4),e);r.position.set(32,46,n),t.add(r)}n.yeux=[-5,5].map(e=>{let n=om(2.4,new Wa({color:16765498}));return n.position.set(46,36,e),t.add(n),n});let s=[[-34,26],[-50,34],[-52,50],[-46,58]].map(([e,t])=>new U(e,t,0));t.add(new K(new Md(new nd(s),10,3.4,5),e)),n.pattes=r(i,[[-22,-8],[22,-8],[-22,8],[22,8]],16,4.4)}else if(e===`grenouille`){let e=X(3840570),i=om(11,e,1,.6,.9);i.position.y=7,t.add(i);let a=om(7,X(9099344),1,.5,.8);a.position.set(3,5,0),t.add(a);for(let e of[-4,4]){let n=om(3,X(16765498));n.position.set(5,13,e),t.add(n)}n.pattes=r(e,[[-7,-6],[-7,6]],8,2.4)}else if(e===`toucan`){let e=X(1710626),r=om(12,e,1.2,.7,.7);r.position.y=10,t.add(r);let i=om(6,X(16777215));i.position.set(8,11,0),t.add(i);let a=new K(new Dd(4,18,5),X(16747040));a.rotation.z=-Math.PI/2,a.position.set(20,12,0),t.add(a),n.ailes=[-1,1].map(n=>{let r=new Y;r.position.set(0,13,n*4);let i=new K(new yo(14,1.5,22),e);return i.position.z=n*11,r.add(i),t.add(r),{p:r,sz:n}})}else if(e===`rhino`){let e=X(8026754),i=om(32,e,1,.55,.55);i.position.y=24,t.add(i);let a=om(14,e,1.2,.85,.85);a.position.set(32,22,0),t.add(a);let o=new K(new Dd(4,16,5),X(15261896));o.position.set(44,32,0),o.rotation.z=-.4,t.add(o),n.pattes=r(X(5921378),[[-18,-9],[18,-9],[-18,9],[18,9]],14,5)}else if(e===`chasseur`||e===`clayton`){let i=e===`clayton`,a=X(i?13152368:9083482),o=X(i?5917232:4872762),s=X(15251600),c=om(8,a,1,1.4,.8);c.position.y=32,t.add(c);let l=om(6,s);l.position.set(1,48,0),t.add(l);let u=sm(8,8,3,X(i?3811866:6969914),8);u.position.set(0,54,0),t.add(u),n.pattes=r(o,[[0,-3],[0,3]],22,3);let d=cm(9,9,2.4,a);d.haut.position.set(2,40,5),t.add(d.haut),n.bras=d;let f=new K(new yo(26,2.5,2.5),X(3811866));f.position.set(8,-10,0),d.bas.add(f),n.humain=!0}else if(e===`croco`||e===`alligator`){let r=e===`alligator`,i=X(r?5925418:8034858),a=X(r?11055200:13162608),o=om(34,i,1,.32,.45);o.position.y=12,t.add(o);let s=om(28,a,1,.18,.4);s.position.y=8,t.add(s);let c=new K(new yo(30,5,12),i);c.position.set(40,14,0),t.add(c);let l=new K(new yo(28,4,11),i);l.position.set(40,8,0),t.add(l),n.mâchoire=l;let u=new K(new Dd(9,36,5),i);u.rotation.z=Math.PI/2,u.position.set(-46,12,0),t.add(u),n.queue=u;for(let e of[-5,5]){let n=om(2.6,X(16765498));n.position.set(28,19,e),t.add(n)}}return{g:t,anim:n}}function dm(e,t,n){let r=e.anim,i=n*.3;r.pattes&&r.pattes.forEach((e,n)=>lm(e,Math.sin(i*(t.état===`charge`?2:1)+n*Math.PI)*.5,.2)),r.queue&&(r.queue.rotation.z=Math.sin(i*.5)*.2),r.ailes&&r.ailes.forEach(({p:e,sz:r})=>{e.rotation.x=r*Math.sin(n/(t.état===`pique`?2:4))*.9}),r.corps&&(r.corps.rotation.x=Math.sin(n/8)*.15),r.mâchoire&&(r.mâchoire.rotation.z=t.type===`alligator`&&(t.état===`prépare`||t.état===`bondit`)?-.95:-Math.abs(Math.sin(n/20))*.3),r.humain&&(lm(r.bras,t.état===`vise`?1.57:t.état===`charge`?2.6:.4,.1),t.état===`vise`&&r.pattes.forEach(e=>lm(e,0,0))),r.yeux&&r.yeux.forEach(e=>e.material.color.setHex(t.état===`prépare`||t.état===`charge`?16726570:16765498))}function fm(){let e=new Y,t=X(11041386),n=X(9068624),r=om(40,t,1,.62,.62);r.position.y=46,e.add(r);let i=om(20,t,1,1,.9);i.position.set(36,58,0),e.add(i);for(let n of[-16,16]){let r=om(14,t,.3,1,1);r.position.set(28,60,n),e.add(r)}let a=new K(new Ed(5,3,30,6),t);a.position.set(52,40,0),a.rotation.z=.3,e.add(a);for(let t of[-7,7]){let n=new K(new Dd(3,18,5),X(16052192));n.position.set(48,46,t),n.rotation.z=-1.9,e.add(n)}return{g:e,pattes:[[-22,-12],[22,-12],[-22,12],[22,12]].map(([t,r])=>{let i=cm(14,14,7,n);return i.haut.position.set(t,28,r),e.add(i.haut),i})}}function pm(e){let t;try{if(t=new tu({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`}),!t.getContext())return null}catch{return null}t.setPixelRatio(1),t.outputColorSpace=Dr,t.toneMapping=4,t.toneMappingExposure=1.25;let n=new ru,r=new Mo(42,16/9,20,4e3),i=im(),a=new Qd(14217424,2765856,1.35);n.add(a);let o=new af(10475720,.55);o.position.set(400,200,-300),n.add(o);let s=new af(16773824,2.1);s.position.set(-300,600,500),n.add(s),n.add(s.target);let c=null,l=null,u=-1,d=null,f={recul:380,hauteur:50,gros:0},p=`normal`,m=wp(!1);n.add(m.racine);let h=new K(new Td(12,12),new Wa({color:0,transparent:!0,opacity:.35,depthWrite:!1}));h.rotation.x=-Math.PI/2,n.add(h);let g=X(3115576),_=[];for(let e=0;e<5;e++){let t=new Y,r=[12611808,15769816,8438015][e%3];t.userData={ailes:[-1,1].map(e=>{let n=new K(new Td(5,6),new Pd({color:r,side:2}));return n.position.z=e*4,n.rotation.x=Math.PI/2,t.add(n),n}),oiseau:!1},n.add(t),_.push(t)}let v=new Y;{let e=X(16053486);v.add(om(8,e,1.4,.7,.7));let t=om(4.5,e);t.position.set(10,3,0),v.add(t),v.userData={ailes:[-1,1].map(t=>{let n=new Y;n.position.z=t*3;let r=new K(new yo(10,1,18),e);return r.position.z=t*9,n.add(r),v.add(n),n}),oiseau:!0}}n.add(v);let y=sm(2.2,2.2,1,g,5),b=[],x=new su({map:i.étoile,transparent:!0,depthWrite:!1}),S=new su({map:i.rond,transparent:!0,depthWrite:!1});for(let e=0;e<120;e++){let e=new xu(x.clone());e.visible=!1,n.add(e),b.push(e)}let C=[];for(let e=0;e<12;e++){let e=om(5,X(15226410));e.visible=!1,n.add(e),C.push(e)}let w=[7323450,15255594,15226410,11545304],T=[];for(let e=0;e<4;e++){let e=new Y,t=sm(1.4,1.4,34,X(9067052),5);t.rotation.z=Math.PI/2,e.add(t);let r=new K(new Dd(3.2,10,4),X(14673642));r.rotation.z=-Math.PI/2,r.position.x=21,e.add(r),e.visible=!1,n.add(e),T.push(e)}let E=[];for(let e=0;e<12;e++){let e=om(5,X(6964248));e.visible=!1,n.add(e),E.push(e)}let D=e=>{let t=new Set([...Object.values(i),...Object.values($p())]);e.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose(),e.geometry&&e.geometry.dispose();let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of n)e.map&&!t.has(e.map)&&e.map.dispose(),e.dispose()})};function O(e){c&&(n.remove(c),D(c)),c=new Y,n.add(c);let r=M[e.niv],i=em[r.thème]||em[0],l=$p();n.background=new G(i.fond),n.fog=new nu(i.brouillard,r.nage?.0013:r.thème===5?.0012:r.thème===6?.0011:85e-5),a.color.setHex(r.nage?10551280:i.hémiCouleur??14217424),a.groundColor.setHex(i.solCouleur??2765856),s.color.setHex(i.soleil),t.toneMappingExposure=i.expo??1.25,a.intensity=i.hémi??1.35,s.intensity=i.sol??2.1,o.intensity=i.contre??.55;let d=tm(e.niv*101+7),f=e.hauteur+260,p=Gf(l.mousse,r.nage?l.roche:l.rocheSombre),m=Gf(l.mousse,l.écorce),h=new Pd({map:l.sentier}),_=new Pd({map:l.écorce}),v=e=>new Pd({map:l[e],alphaTest:.5,side:2}),y=v(`palme`),b=v(`large`),x=v(`fougère`),S=v(`mousseSuspendue`);for(let[t,n,r]of[[0,-1500,2400],[1,-900,1700]]){let a=Hf(i,t,e.niv*13+t*7),o=e.largeur+5e3;a.repeat.set(o/(r*2),1);let s=new K(new qo(o,r),new Wa({map:a,alphaTest:t?.4:0,fog:t>0,toneMapped:!1,depthWrite:t>0}));s.position.set(e.largeur/2,-e.hauteur/2+(t?120:0),n),s.name=`fond`+t,c.add(s)}for(let t=-300;t<e.largeur+300;t+=210+d()*160){let n=-230-d()*200,r=16+d()*26,i=e.hauteur+1400,a=new K(qf(new Ed(r*.85,r*1.15,i,12,1,!0),r*6.3/110,i/110),_);a.position.set(t,-e.hauteur+i/2-300,n),c.add(a);for(let i=0;i<4;i++){let a=new K(new Dd(r*.55,160,6,1,!0),_),o=i*1.57+d();a.position.set(t+Math.cos(o)*r,-e.hauteur+40,n+Math.sin(o)*r),a.rotation.set(Math.sin(o)*.5,0,-Math.cos(o)*.5),c.add(a)}}for(let t=100+d()*300;t<e.largeur;t+=380+d()*320){let n=Zf(_,y,700+d()*300,Math.floor(d()*1e6));n.position.set(t,-e.hauteur-120,-330-d()*160),c.add(n)}let C=new Wa({color:16777200,transparent:!0,opacity:.06,blending:2,depthWrite:!1,side:2,fog:!1,toneMapped:!1});for(let t=0;t<e.largeur;t+=420+d()*300){let n=new K(new qo(90+d()*80,1600),C);n.position.set(t,-e.hauteur/2,-180-d()*200),n.rotation.z=-.35,n.name=`rayon`,c.add(n)}let w=new qo(70,220);w.translate(0,-110,0);for(let t=0;t<e.largeur;t+=90+d()*120){let n=new K(w,S);n.position.set(t,-(d()*Math.max(80,e.hauteur-560))+40,-60-d()*220),n.scale.set(.7+d()*.7,.6+d()*.9,1),n.rotation.y=(d()-.5)*.8,c.add(n)}for(let t of e.solides){let e=Math.min(t.h,f-t.y),n=t.x+t.w/2;if(t.h<=60&&t.w<=70){let e=new K(qf(new Ed(t.h/2,t.h/2,160,14),1.4,1.5),m);e.rotation.x=Math.PI/2,e.position.set(n,-(t.y+t.h/2),-10),c.add(e);continue}if(r.nage&&(t.y<=0||t.h<400&&t.w<=200)){let r=new K(Kf(new yo(t.w,e,220,2,2,2),t.w,e,220),p);r.position.set(n,-(t.y+e/2),-50),c.add(r);continue}if(t.w<=320&&t.h>=250){let r=t.w/2,i=new K(qf(new Ed(r*.94,r*1.12,e,20),r*6.3/110,e/110),m);i.position.set(n,-(t.y+e/2),0),c.add(i);for(let i=0;i<5;i++){let a=i*1.25+d(),o=new K(new Dd(r*.35,120,7),m);o.position.set(n+Math.cos(a)*r*1.05,-(t.y+e)+50,Math.sin(a)*r*1.05),o.rotation.set(Math.sin(a)*.4,0,-Math.cos(a)*.4),c.add(o)}for(let e=0;e<3;e++){let i=Xf(e%2?x:b,{n:5,l:34,h:70,graine:Math.floor(d()*1e6)});i.position.set(n+(e-1)*r*.6,-t.y,-r*.55-d()*20),c.add(i)}continue}let i=new K(Jf(t,f,Math.floor(d()*1e6),{sentier:!r.nage}),[p,r.nage?p:h]);if(c.add(i),!r.nage){for(let e=t.x+20+d()*40;e<t.x+t.w-20;e+=60+d()*70){let n=Xf(d()<.55?x:b,{n:4+Math.floor(d()*3),l:30,h:56+d()*30,graine:Math.floor(d()*1e6)});if(n.position.set(e,-t.y+18+d()*20,-80-d()*50),c.add(n),d()<.18){let n=new K(new kd(26+d()*40,1),p);n.position.set(e+30,-t.y+20,-150-d()*60),n.scale.set(1.3,.7,1),c.add(n)}}for(let e=t.x+60+d()*120;e<t.x+t.w-40;e+=240+d()*220){let n=Xf(d()<.5?b:y,{n:5,l:44,h:110,ouverture:.6,graine:Math.floor(d()*1e6)});n.position.set(e,-t.y-150,175+d()*70),c.add(n)}}}for(let t of e.branches){let e=new K(qf(new Ed(7,8,t.w+20,12),.5,(t.w+20)/110),m);e.rotation.z=Math.PI/2,e.position.set(t.x+t.w/2,-t.y-7,0),c.add(e);for(let e=t.x+8;e<t.x+t.w;e+=34){let n=Xf(x,{n:3,l:22,h:40,graine:Math.floor(d()*1e6),ancrage:`haut`});n.position.set(e,-t.y-12,-4),n.rotation.x=Math.PI,c.add(n)}}let T=new Map;for(let t of e.pentes){let e=t.chaîne?`c`+t.chaîne:`p`+t.x0+`,`+t.y0;T.has(e)||T.set(e,[]),T.get(e).push(t)}for(let e of T.values()){let t=e.map(e=>new U(e.x0,-(e.y0+24),0)),n=e[e.length-1];t.push(new U(n.x1,-(n.y1+24),0)),t.length===2&&t.splice(1,0,t[0].clone().lerp(t[1],.5));let r=new nd(t),i=r.getLength(),a=new K(qf(new Md(r,Math.max(12,t.length*3),24,14),i/110,24*6.3/110),m);c.add(a);for(let e of[t[0],t[t.length-1]]){let t=om(24*1.02,m,1,1,1,14);t.position.copy(e),c.add(t)}for(let e=1;e<t.length-1;e+=2){let n=Xf(d()<.5?x:b,{n:4,l:26,h:46,graine:Math.floor(d()*1e6)});n.position.set(t[e].x,t[e].y+24-4,-24*.7),c.add(n)}}for(let t of e.grimpes){let e=t.y1-t.y0+40,n=new K(qf(new Ed(14,17,e,14),.9,e/110),m);n.position.set(t.x,-(t.y0-20+e/2),-16),c.add(n);for(let e=t.y0;e<t.y1;e+=22){let n=new K(new jd(15.5,1.8,6,16),g);n.position.set(t.x,-e,-16),n.rotation.set(Math.PI/2,.3,0),c.add(n)}}for(let t of e.cordes){let e=new vd(new U(t.x0-14,-t.y+2,0),new U((t.x0+t.x1)/2,-t.y-10,0),new U(t.x1+14,-t.y+2,0));c.add(new K(new Md(e,24,3,8),g))}for(let t of e.lianes){let e=Xf(y,{n:6,l:90,h:40,ouverture:.3,graine:Math.floor(d()*1e6),ancrage:`gauche`});e.position.set(t.x,-t.y,-4),c.add(e)}let E=e.arrivée,O=new Y;O.position.set(E.x+E.l/2,-(E.y+E.h),-30);let A=new K(Kf(new yo(76,64,50),76,64,50),_);A.position.y=32,O.add(A);for(let e=0;e<8;e++){let t=new K(new qo(70,46),y);t.position.set(0,78,0),t.rotation.set(-.9,e/8*Math.PI*2,0),t.translateZ(18),O.add(t)}let j=new K(new qo(26,40),new Wa({color:3810320}));if(j.position.set(0,20,25.5),O.add(j),O.userData.porte=j,c.add(O),c.userData.cabane=O,e.eau!==null){let t=r.thème===5,n=e.largeur+1600,i=new K(new qo(n,700),new Pd({color:t?3889708:2787990,transparent:!0,opacity:t?.92:.8,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(e.largeur/2,-e.eau,0),i.name=`eau`,c.add(i);let a=nm(64,32,(e,t,n)=>{e.strokeStyle=`rgba(255,255,255,.55)`,e.lineWidth=1.2;let r=tm(5);for(let i=0;i<9;i++){let i=r()*t,a=r()*n,o=6+r()*12;e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+o/2,a-2.5,i+o,a),e.stroke()}});a.repeat.set(n/150,700/150);let o=new Wa({map:a,transparent:!0,opacity:t?.35:.55,depthWrite:!1,blending:2,fog:!0}),s=new K(new qo(n,700),o);if(s.rotation.x=-Math.PI/2,s.position.set(e.largeur/2,-e.eau+.6,0),s.name=`rides`,c.add(s),c.userData.rides=a,t){let t=X(4160053,{side:2});for(let n=0;n<120;n++){let n=new K(new Td(8+d()*9,9),t);n.rotation.x=-Math.PI/2,n.position.set(d()*e.largeur,-e.eau+1.2,-70+d()*190),c.add(n)}}}if(r.nage){let t=new K(new qo(e.largeur+1200,600),new Wa({color:3852480,transparent:!0,opacity:.12,depthWrite:!1,side:2}));t.rotation.x=Math.PI/2,t.position.set(e.largeur/2,-40,0),c.add(t)}k(c),u=e.niv}function k(e){let t=new Map,n=[];e.updateMatrixWorld(!0),e.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||Array.isArray(r.material)||r.name||r.material.transparent||r.parent?.userData?.porte||r===e||r.parent?.parent===e&&r.parent.userData.porte)return;let i=r.material.uuid;t.has(i)||t.set(i,{mat:r.material,géos:[]});let a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();a.applyMatrix4(r.matrixWorld);for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&!(e===`uv`&&r.material.map)&&a.deleteAttribute(e);r.material.map&&!a.attributes.uv||(t.get(i).géos.push(a),n.push(r))});for(let e of n)e.parent.remove(e);for(let{mat:n,géos:r}of t.values()){if(!r.length)continue;let t=new K(vf(r,!1),n);e.add(t);for(let e of r)e.dispose()}}function A(e){l&&(n.remove(l.g),D(l.g));let t=new Y;n.add(t);let r=[],a=[],o=[],s=[],c=[],u=[],d=[new Pd({color:12075034}),new Pd({map:i.pièce}),new Pd({map:i.pièce})],f=new Ed(9,9,3,14),p=e.objets.filter(e=>e.t===`b`).length+40,m=new Ku(f,d,p);m.frustumCulled=!1,t.add(m);let h=new Ku(f,[d[0],new Pd({map:i.pièceT}),new Pd({map:i.pièceT})],p);h.frustumCulled=!1,t.add(h);let g=[];for(let n of e.objets){let e;if(n.t===`b`){g.push(r.length),r.push(null);continue}else if(n.t===`f`){e=new Y,e.add(om(8,X(w[n.i]??w[2])));let t=om(5,X(3116602),1.4,.4,.8);t.position.set(3,8,0),e.add(t)}else if(n.t===`g`){e=new Y;for(let t=-1;t<=1;t++){let n=new K(new jd(8,2.6,5,10,Math.PI*.8),X(16767274));n.position.set(t*6,0,t*2),n.rotation.z=.6+t*.2,e.add(n)}}else if(n.t===`j`){e=new Y;let t=sm(1.6,1.6,34,X(9067052),5);e.add(t);let n=new K(new Dd(3.5,9,4),X(14673642));n.position.y=21,e.add(n),e.rotation.z=-.7}else if(n.t===`k`){e=new Y;let t=new K(new yo(3,18,5),X(14673642));t.position.y=4,e.add(t);let n=new K(new yo(4,9,6),X(6964248));n.position.y=-8,e.add(n)}else if(n.t===`L`){e=new Y,e.add(new K(new Ad(17,12,8),new Pd({color:13172720,transparent:!0,opacity:.28,depthWrite:!1})));let t=new xu(new su({map:am(N[n.i]),transparent:!0}));t.scale.set(22,22,1),e.add(t)}else if(n.t===`c`){e=new Y;let t=new K(new qo(22,28),new Pd({map:i.papier,side:2}));e.add(t);let n=new xu(S.clone());n.scale.set(50,50,1),n.material.opacity=.4,e.add(n)}else e=new Y;e.position.set(n.x,-n.y,0),t.add(e),r.push(e)}for(let n of e.ennemis){let e=um(n.type);t.add(e.g),a.push(e)}let _=new Pd({map:i.caisse});for(let n of e.caisses){let e=new K(new yo(n.w,n.h,32),_);e.position.set(n.x+n.w/2,-(n.y+n.h/2),0),t.add(e),o.push(e)}for(let n of e.ressorts){if(n.v===`tente`){let e=Yp();e.position.set(n.x+n.w/2,-(n.y+14),0),e.userData.tente=!0,t.add(e),s.push(e);continue}let e=om(n.w/2,X(5816400),1,.3,.9);e.position.set(n.x+n.w/2,-n.y-4,0),t.add(e),s.push(e)}for(let n of e.points){let e=new Y;e.position.set(n.x,-n.y,-12);let r=sm(5,6,50,X(5913116));r.position.y=25,e.add(r);let a=new K(new yo(24,20,16),[X(9072720),X(9072720),X(9072720),X(9072720),new Pd({map:i.totem}),X(9072720)]);a.position.y=50,e.add(a);let o=new xu(new su({map:i.rond,color:16769162,transparent:!0,opacity:0,depthWrite:!1}));o.scale.set(70,70,1),o.position.y=48,e.add(o),t.add(e),c.push({t:e,lueur:o})}if(e.horde)for(let e=0;e<14;e++){let n=fm();n.g.scale.setScalar(1-e*.025),t.add(n.g),u.push(n)}let v=e.cachettes.map(e=>{let n=new K(new Td(24,10),new Wa({color:1708554,transparent:!0,opacity:.55}));return n.rotation.x=-Math.PI/2,n.scale.y=.55,n.position.set(e.x,-e.y+1.5,10),t.add(n),n}),y=[],b=new Pd({map:$p().écorce}),x=e.mobiles.map(e=>{if(e.type===`tantor`){let n=Gp({échelle:e.w/88});return t.add(n.g),{...n,type:`tantor`,dir:1}}let n=new Y,r=11.5,i=new K(qf(new Ed(r,r,e.w,14),e.w/110,1),b);i.rotation.z=Math.PI/2,n.add(i);for(let t of[-1,1]){let i=new K(new Td(r*.96,14),X(13214826));i.position.x=t*(e.w/2+.3),i.rotation.y=t*Math.PI/2,n.add(i)}return t.add(n),{g:n,type:`tronc`,dir:1}}),C=e.cages.map(e=>{let n=qp(e.qui===`kala`?{pelage:3814706,échelle:.62}:e.qui===`terk`?{pelage:5592414,visage:8022624,échelle:.5}:{pelage:4011568,échelle:.55});return n.g.scale.setScalar(.86),t.add(n.g),{...n,dir:0}}),T=e=>({état:`debout`,statut:`jeu`,vx:0,vy:0,x:e.x,y:-44,t:0,face:e.face,sol:!0,slam:!1,ω:0,θ:0,pente:null,mortT:0,couteau:!1,lances:0,h:44,jeune:!1,inv:0,niv:0,anim:{saut:-999,atterri:-999,vAtterri:0,lancer:-999,typeLancer:`fruit`,touché:-999,impact:-999}}),E=e.figurants.map(e=>{if(e.type===`jane`||e.type===`porter`||e.type===`clayton`){let n=wp(!1,e.type);return t.add(n.racine),{f:e,H:n,st:T(e)}}if(e.type===`kala`||e.type===`terk`){let n=Up(e.type===`kala`?{pelage:3814706,échelle:1}:{pelage:5592414,visage:8022624,échelle:.78});return t.add(n.g),{f:e,md:n}}if(e.type===`tantor`){let n=Gp({échelle:.9});return t.add(n.g),{f:e,éléphant:n}}return{f:e}}),O=e.tyroliennes.map(e=>{let n=Jp(e,i.rond);return t.add(n.g),n.u=0,n}),k=[];if(M[e.niv].thème===6){for(let n of e.solides)if(n.w>=300)for(let e=n.x+160;e<n.x+n.w-60;e+=360){let r=Xp(i.rond);r.g.position.set(e,-n.y,-50),t.add(r.g),k.push(r)}}l={piècesT:h,trous:v,g:t,obj:r,enn:a,cais:o,ress:s,tot:c,gnous:u,portes:y,pièces:m,nbP:p,mobs:x,cages:C,figs:E,câbles:O,torches:k}}let j=new W().makeScale(0,0,0),ee=new W,te=new U,ne=new bi,re=new aa,ie=new U,ae=(e,t)=>{let n=1/0;for(let r of e.solides)t>=r.x&&t<=r.x+r.w&&r.y>=e.y+e.h-2&&(n=Math.min(n,r.y));for(let r of e.branches)t>=r.x&&t<=r.x+r.w&&r.y>=e.y+e.h-2&&(n=Math.min(n,r.y));for(let r of e.pentes)if(t>=r.x0&&t<=r.x1){let i=r.y0+(r.y1-r.y0)*(t-r.x0)/(r.x1-r.x0);i>=e.y+e.h-4&&(n=Math.min(n,i))}for(let r of e.mobiles)t>=r.x&&t<=r.x+r.w&&r.y>=e.y+e.h-4&&(n=Math.min(n,r.y));return n};function oe(e,a,o,g){e.niv!==u&&O(e),e!==d&&(A(e),d=e);let x=a.x+320,S=-(a.y+180);if(f.gros){let t=e.x+P.w/2,n=-(e.y+e.h*.55);r.position.set(t+f.gros*.35,n+f.gros*.12,f.gros),r.lookAt(t,n,0)}else r.position.set(x,S+f.hauteur,f.recul),r.lookAt(x,S+2,0);s.position.set(x-300,S+600,500),s.target.position.set(x,S,0);let k=p===`doré`?`doré`:null;(m.enfant!==!!e.jeune||m.variante!==k)&&(n.remove(m.racine),D(m.racine),m=wp(!!e.jeune,k),n.add(m.racine));let N=m;N.racine.scale.setScalar(N.D.échelle*e.h/(N.enfant?36:44)),e.état===`liane`||e.état===`corde`||e.état===`tyro`?(N.racine.position.set(e.x+P.w/2,-(e.y+8),0),N.corps.position.y=-N.handHaut,N.balance.rotation.z=e.état===`liane`?e.θ*.9:0):(N.racine.position.set(e.x+P.w/2,-(e.y+e.h),0),N.corps.position.y=0,N.balance.rotation.z=0),Lp(N,e,g);let oe=e.inv>0&&e.statut===`jeu`&&e.t-e.anim.touché>22&&Math.floor(e.inv/4)%2==0;N.racine.visible=!oe;let se=e.nage?1/0:ae(e,e.x+P.w/2);if(h.visible=isFinite(se)&&e.statut===`jeu`,h.visible){h.position.set(e.x+P.w/2,-se+1,0);let t=Math.max(0,Math.min(1,1-(se-e.y-e.h)/220));h.scale.setScalar(.5+t*.6),h.material.opacity=.35*t}let ce=c.userData.lianes||(c.userData.lianes=e.lianes.map(()=>{let e=y.clone();return c.add(e),e}));e.lianes.forEach((t,n)=>{let r=ce[n],i,a;e.liane===n?(i=e.x+P.w/2,a=e.y+8):(i=t.x+Math.sin(g/50+n*2)*9,a=t.y+t.l);let o=i-t.x,s=a-t.y,c=Math.hypot(o,s);r.position.set((t.x+i)/2,-(t.y+a)/2,0),r.scale.set(1,c,1),r.rotation.set(0,0,Math.atan2(o,s))});let le=0;for(e.objets.length>l.obj.length&&e.objets.filter(e=>e.t===`b`).length>l.nbP&&A(e),e.objets.forEach((t,n)=>{if(t.t===`b`){if(le>=l.nbP)return;let e=Math.floor(t.x/20)%3==0,n=+!t.pris;ee.compose(te.set(t.x,-t.y-Math.sin(g/14+t.x*.05)*3,0),ne.setFromEuler(re.set(Math.PI/2,0,g*.06+t.x)),ie.set(n,n,n)),l.pièces.setMatrixAt(le,e?j:ee),l.piècesT.setMatrixAt(le,e?ee:j),le++;return}let r=l.obj[n];r===void 0&&(A(e),r=l.obj[n]),r&&(r.visible=!t.pris,!t.pris&&(r.position.set(t.x,-t.y-Math.sin(g/14+t.x*.05)*3,0),t.t===`b`?r.rotation.set(Math.PI/2,0,g*.06+t.x):t.t!==`L`&&t.t!==`c`?r.rotation.y=g*.04:t.t===`c`&&(r.rotation.y=Math.sin(g/30)*.5)))});le<l.nbP;le++)l.pièces.setMatrixAt(le,j),l.piècesT.setMatrixAt(le,j);for(l.pièces.instanceMatrix.needsUpdate=!0,l.piècesT.instanceMatrix.needsUpdate=!0,e.cachettes.forEach((e,t)=>{let n=l.trous[t];n&&(n.material.opacity=e.ouverte?1:.55,n.scale.setScalar(e.ouverte?1.15:1),n.scale.y=e.ouverte?.7:.55)}),e.caisses.forEach((e,t)=>{l.cais[t]&&(l.cais[t].visible=e.vivant)}),e.ressorts.forEach((e,t)=>{l.ress[t]&&(l.ress[t].scale.y=e.t>0?.15+.15*(1-e.t/14):.3)}),e.points.forEach((e,t)=>{let n=l.tot[t];n&&(n.lueur.material.opacity=e.actif?.45+.2*Math.sin(g/8):0)}),e.ressorts.forEach((e,t)=>{let n=l.ress[t];n&&n.userData.tente&&(n.scale.y=e.t>0?.55+.45*(1-e.t/14):1)}),e.mobiles.forEach((e,t)=>{let n=l.mobs[t];n&&(Math.abs(e.dx)>.05&&(n.dir=e.dx>0?1:-1),n.type===`tantor`?(n.g.position.set(e.x+e.w/2,-e.y,0),n.g.rotation.y=n.dir>0?-.22:Math.PI+.22,Kp(n,g,{marche:Math.abs(e.dx)>.25,trompe:e.trompe>0?Math.sin(Math.PI*(1-e.trompe/28)):0})):(n.g.position.set(e.x+e.w/2,-(e.y+11.5)+Math.sin(g/24+t*2)*.9,0),n.g.rotation.z=Math.sin(g/31+t)*.015))}),c.userData.rides&&(c.userData.rides.offset.x=g*9e-4%1,c.userData.rides.offset.y=g*4e-4%1),e.tyroliennes.forEach((t,n)=>{let r=l.câbles[n];r&&(e.tyro===n?r.u=e.tyroU:r.u=Math.max(0,r.u-10),r.poignée.position.set(t.x0+r.ux*r.u,-t.y0+r.uy*r.u+3,0))}),e.cages.forEach((t,n)=>{let r=l.cages[n];if(!r)return;r.g.position.set(t.x+t.w/2,-(t.y+t.h),0);let i=e.t-t.libéré;t.vivant?(r.cadre.visible=!0,r.captif.g.visible=!0,Wp(r.captif,`assis`,g+n*17)):(r.dir||=Math.sign(t.x+t.w/2-(e.x+P.w/2))||1,r.cadre.visible=i<40,r.cadre.position.y=-i*i*.05,r.cadre.rotation.z=i*.03*r.dir,r.captif.g.visible=i<300,r.captif.g.position.x=Math.max(0,i-36)*1.5*r.dir,r.captif.g.rotation.y=r.dir>0?-.2:Math.PI+.2,Wp(r.captif,i<36?`joie`:`marche`,g,{vitesse:1.7}))}),l.figs.forEach(t=>{let n=t.f,r=e.x+P.w/2,i=Math.abs(r-n.x)<n.rayon*1.25,a=i?r>=n.x?1:-1:n.face,o=!!e.conseil&&e.conseil.qui===(Ce[n.type]||``)&&e.t-e.conseil.t0<330;if(t.H){let r=t.st;r.t=e.t,r.face=a,r.x=n.x,r.état=o?`parle`:i&&n.type===`jane`?`salue`:`debout`,t.H.parle=+!!o,t.H.racine.position.set(n.x,-n.y,-10),t.H.racine.scale.setScalar(t.H.D.échelle),Lp(t.H,r,g)}else t.md?(t.md.g.position.set(n.x,-n.y,-10),t.md.g.rotation.y=a>0?-.35:Math.PI+.35,Wp(t.md,o?`parle`:i?`salue`:`repos`,g+n.x*.37)):t.éléphant&&(t.éléphant.g.position.set(n.x,-n.y+66,-10),t.éléphant.g.rotation.y=a>0?-.3:Math.PI+.3,Kp(t.éléphant,g,{trompe:o?.4:0}))}),l.torches.forEach((e,t)=>Zp(e,g,t*3.1)),e.ennemis.forEach((e,t)=>{let n=l.enn[t];n&&(n.g.visible=e.vivant||e.mortT<40,n.g.position.set(e.x+e.w/2,-(e.y+e.h)+(e.vivant?0:e.mortT*.8),e.type===`croco`||e.type===`alligator`||e.type===`oiseau`||e.type===`aigle`||e.type===`toucan`?0:6),(e.type===`oiseau`||e.type===`aigle`||e.type===`croco`||e.type===`alligator`||e.type===`toucan`)&&(n.g.position.y=-(e.y+e.h/2)-10),n.g.rotation.set(0,e.dir>0?-.35:Math.PI+.35,e.type===`aigle`&&e.état===`pique`?-.6:0),n.g.scale.setScalar(e.vivant?e.étourdi>0&&e.type!==`panthère`?.92:1:Math.max(.01,1-e.mortT/40)),dm(n,e,g))});l.portes.length<e.portes.length;){let t=e.portes[l.portes.length],n=new K(new yo(t.w,900,120),new Pd({map:i.écorce}));n.position.set(t.x+t.w/2,-450,0),l.g.add(n),l.portes.push(n)}let ue=!e.boss||!e.boss.vivant;c.userData.cabane.userData.porte.material.color.setHex(ue?16774064:3810320);let F=0;C.forEach((t,n)=>{let r=e.proj[n];t.visible=!!r&&!r.lance,r&&!r.lance&&(t.position.set(r.x,-r.y,0),t.material.color.setHex(w[r.niv||0]),t.rotation.z+=.3)});for(let t of e.proj)if(t.lance&&F<T.length){let e=T[F++];e.visible=!0,e.position.set(t.x,-t.y,0),e.rotation.y=t.vx<0?Math.PI:0}for(;F<T.length;F++)T[F].visible=!1;E.forEach((t,n)=>{let r=e.projE[n];if(t.visible=!!r,r){t.position.set(r.x,-r.y,0);let e=r.type===`balle`;t.material.color.setHex(e?16769162:6964248),t.scale.set(e?1.4:1.2,e?.4:1.2,e?.4:1.2)}}),e.horde&&l.gnous.forEach((t,n)=>{let r=e.horde.x-n*22-n%3*8,i=ae({...e,y:-1e5,h:0},r);t.g.position.set(r,-(isFinite(i)?i:e.y+e.h),(n%3-1)*40),t.g.rotation.y=.2,t.pattes.forEach((e,t)=>lm(e,Math.sin(g*.45+n*1.3+t*Math.PI)*.7,.3))}),o&&o.p.forEach((e,t)=>{let n=b[t];if(n.visible=e.vivant,!e.vivant)return;n.material.map=e.star?i.étoile:i.rond,n.material.color.set(e.c),n.material.opacity=1-e.l/e.max;let r=e.r*2.4*(1-.4*e.l/e.max);n.scale.set(r,r,1),n.position.set(e.x,-e.y,12),n.material.rotation=e.rot||0}),_.forEach((t,n)=>{let r=(g*.5+n*160)%760;t.position.set(x+380-r,S+40+Math.sin(g/30+n*2)*50+(n-2)*22,60+n*18),t.userData.ailes.forEach((e,t)=>{e.rotation.y=(t?1:-1)*(.3+Math.abs(Math.sin(g/3+n))*1.1)}),t.visible=!M[e.niv].nage});let I=g%900;v.visible=I<260&&!M[e.niv].nage,v.visible&&(v.position.set(x+420-I*3.4,S+120+Math.sin(I/20)*10,-60),v.rotation.y=Math.PI,v.userData.ailes.forEach((e,t)=>{e.rotation.x=(t?1:-1)*Math.sin(g/3)*.9})),t.render(n,r)}function se(e,n){t.setSize(e,n,!1),r.aspect=e/n,r.updateProjectionMatrix()}function ce(){c&&D(c),l&&D(l.g),D(m.racine);for(let e of Object.values(i))e.dispose();t.dispose()}return{vue:f,scène:n,dessiner:oe,taille:se,détruire:ce,régler:e=>{e.apparence!==void 0&&(p=e.apparence)},info:()=>({...t.info.render,géométries:t.info.memory.geometries,textures:t.info.memory.textures})}}var mm=120;function hm(){let e=Array.from({length:mm},()=>({vivant:!1,x:0,y:0,vx:0,vy:0,l:0,max:1,r:2,c:`#fff`,g:.15})),t=0;return{p:e,émettre(n,r,i,a={}){for(let o=0;o<i;o++){let i=e[t=(t+1)%mm],o=(a.angle??-Math.PI/2)+(Math.random()-.5)*(a.dispersion??Math.PI),s=(a.vitesse??2)*(.4+Math.random()*.8);i.vivant=!0,i.x=n+(Math.random()-.5)*(a.largeur??6),i.y=r,i.vx=Math.cos(o)*s,i.vy=Math.sin(o)*s,i.l=0,i.max=(a.vie??30)*(.6+Math.random()*.6),i.r=(a.r??2.5)*(.6+Math.random()*.6),i.c=a.c??`#e8d8a8`,i.g=a.g??.15,i.star=!!a.étoile,i.rot=Math.random()*6}},maj(){for(let t of e)if(t.vivant){if(t.l++,t.l>t.max){t.vivant=!1;continue}t.x+=t.vx,t.y+=t.vy,t.vy+=t.g,t.vx*=.98}},dessiner(t){for(let n of e){if(!n.vivant)continue;t.globalAlpha=1-n.l/n.max,t.fillStyle=n.c,t.beginPath();let e=n.r*(1-.4*n.l/n.max);if(n.star){for(let r=0;r<16;r++){let i=n.rot+r*Math.PI/8,a=r%2?e*.55:e*1.25+r%4*e*.15;t.lineTo(n.x+Math.cos(i)*a,n.y+Math.sin(i)*a)}t.closePath()}else t.arc(n.x,n.y,e,0,6.283);t.fill()}t.globalAlpha=1},vider(){for(let t of e)t.vivant=!1}}}var gm={ArrowLeft:`gauche`,KeyA:`gauche`,KeyQ:`gauche`,ArrowRight:`droite`,KeyD:`droite`,Space:`saut`,ArrowUp:`saut`,KeyW:`saut`,KeyZ:`saut`,KeyX:`tir`,KeyJ:`tir`,KeyC:`tir`,ShiftLeft:`tir`,ShiftRight:`tir`,ArrowDown:`bas`,KeyS:`bas`},_m=[`gauche`,`droite`,`saut`,`tir`,`bas`],vm=()=>({gauche:!1,droite:!1,saut:!1,tir:!1,bas:!1}),ym=.35;function bm(e={}){let t=vm(),n=vm(),r=vm(),i=vm(),a={...vm(),appareil:`clavier`,manette:null},o=!1,s=!1,c=(n,r)=>{if(r.code===`Escape`||r.code===`KeyP`){n&&!r.repeat&&e.pause?.(),r.preventDefault();return}if(r.code===`KeyF`){n&&!r.repeat&&e.plein?.(),r.preventDefault();return}if(r.code===`KeyM`){n&&!r.repeat&&e.muet?.(),r.preventDefault();return}if(e.bloqué?.())return;let o=gm[r.code];o&&(t[o]=n,n&&(i[o]=!0),a.appareil=`clavier`,r.preventDefault(),n&&e.geste?.())},l=e=>c(!0,e),u=e=>c(!1,e),d=()=>{for(let e of[t,n,r,i])for(let t of _m)e[t]=!1},f=()=>{document.hidden&&(d(),e.caché?.())},p=t=>{a.manette=t.gamepad?.id??`manette`,e.manette?.(!0,a.manette)},m=t=>{d(),a.manette=null,e.manette?.(!1,t.gamepad?.id)};function h(){let t=navigator.getGamepads?navigator.getGamepads():[],n=null;for(let e of t)e&&e.connected&&(!n||e.mapping===`standard`&&n.mapping!==`standard`)&&(n=e);if(!n){for(let e of _m)r[e]=!1;return}a.manette=n.id;let i=e=>!!(n.buttons[e]&&n.buttons[e].pressed),s=n.axes[0]||0,c=n.axes[1]||0;r.gauche=s<-.35||i(14),r.droite=s>ym||i(15),r.saut=i(0)||i(12)||c<-.7,r.tir=i(2)||i(1)||i(5)||i(7),r.bas=i(13)||c>.7||i(3);let l=i(9)||i(8);l&&!o&&e.pause?.(),o=l,_m.some(e=>r[e])&&(a.appareil=`manette`,e.geste?.())}return{clavier:t,tactile:n,manette:r,attacher(){s||(s=!0,window.addEventListener(`keydown`,l),window.addEventListener(`keyup`,u),window.addEventListener(`blur`,d),document.addEventListener(`visibilitychange`,f),window.addEventListener(`gamepadconnected`,p),window.addEventListener(`gamepaddisconnected`,m))},détacher(){s&&(s=!1,window.removeEventListener(`keydown`,l),window.removeEventListener(`keyup`,u),window.removeEventListener(`blur`,d),document.removeEventListener(`visibilitychange`,f),window.removeEventListener(`gamepadconnected`,p),window.removeEventListener(`gamepaddisconnected`,m),d())},vider:d,sonder:h,lire(){h();for(let e of _m)a[e]=t[e]||n[e]||r[e]||i[e],i[e]=!1;return a},toucherTactile(t,r){n[t]=r,r&&(i[t]=!0,a.appareil=`tactile`,e.geste?.())}}}var xm=`react-blocs-tarzan-muet`,Sm=`react-blocs-tarzan-vol-musique`,Cm=`react-blocs-tarzan-vol-effets`,wm=(e,t)=>{try{let n=localStorage.getItem(e);return n===null?t:n}catch{return t}},Tm=(e,t)=>{try{localStorage.setItem(e,String(t))}catch{}},Z=null,Em=null,Dm=null,Om=null,km=null,Am=wm(xm,`0`)===`1`,jm={musique:Number(wm(Sm,.6)),effets:Number(wm(Cm,.8))},Mm=null,Nm=0,Pm=0,Fm=0,Im=!1,Lm=!1,Rm=null,zm=!1,Bm=null;function Vm(){try{if(!Z){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;Z=new e,Em=Z.createGain(),Em.gain.value=+!Am,Em.connect(Z.destination),Dm=Z.createGain(),Dm.gain.value=jm.musique*.5,Dm.connect(Em),Om=Z.createGain(),Om.gain.value=jm.effets*.7,Om.connect(Em),Rm=Z.createGain(),Rm.gain.value=jm.musique*.9,Rm.connect(Em);let t=Z.sampleRate;km=Z.createBuffer(1,t,t);let n=km.getChannelData(0);for(let e=0;e<t;e++)n[e]=Math.random()*2-1}if(Z.state===`suspended`&&Z.resume().catch(()=>{}),!Lm){Lm=!0;try{navigator.audioSession&&(navigator.audioSession.type=`playback`)}catch{}let e=Z.createBufferSource();e.buffer=Z.createBuffer(1,1,22050),e.connect(Z.destination),e.start(0)}return Im&&!Mm&&ih(),Z.state===`running`}catch{return!1}}var Hm=()=>!!(Z&&Z.state===`running`),Um=()=>Am;function Wm(e){Am=!!e,Tm(xm,Am?`1`:`0`),Em&&(Em.gain.value=+!Am)}var Gm=e=>jm[e===`effets`?`effets`:`musique`];function Km(e,t){let n=e===`effets`?`effets`:`musique`;jm[n]=Math.max(0,Math.min(1,t)),Tm(n===`effets`?Cm:Sm,jm[n]),n===`musique`&&Dm&&(Dm.gain.value=jm.musique*.5),n===`musique`&&Rm&&(Rm.gain.value=jm.musique*.9),n===`effets`&&Om&&(Om.gain.value=jm.effets*.7)}function Q(e,t,n,{type:r=`sine`,v:i=.3,a=.005,f2:o=null,bus:s=Om}={}){let c=Z.createOscillator(),l=Z.createGain();c.type=r,c.frequency.setValueAtTime(e,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+n),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(i,t+a),l.gain.exponentialRampToValueAtTime(1e-4,t+n),c.connect(l),l.connect(s),c.start(t),c.stop(t+n+.05)}function qm(e,t,{v:n=.2,f:r=2e3,bus:i=Om,q:a=1}={}){let o=Z.createBufferSource();o.buffer=km,o.loop=!0;let s=Z.createBiquadFilter();s.type=`bandpass`,s.frequency.value=r,s.Q.value=a;let c=Z.createGain();c.gain.setValueAtTime(n,e),c.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(s),s.connect(c),c.connect(i),o.start(e),o.stop(e+t+.05)}var Jm={saut:e=>Q(300,e,.18,{type:`triangle`,f2:640,v:.25}),atterrit:e=>qm(e,.07,{v:.12,f:400}),pièce:e=>{Q(988,e,.07,{type:`square`,v:.09}),Q(1480,e+.05,.14,{type:`square`,v:.09})},banane:e=>{Q(330,e,.1,{type:`triangle`,v:.22}),Q(440,e+.07,.14,{type:`triangle`,v:.22})},couteau:e=>{for(let t=0;t<3;t++)Q([700,940,1250][t],e+t*.06,.12,{type:`triangle`,v:.2})},couteau_coup:e=>{qm(e,.1,{v:.22,f:3500,q:2}),Q(900,e,.1,{type:`sawtooth`,v:.08,f2:300})},fruit:e=>Q(520,e,.12,{type:`triangle`,v:.2,f2:780}),régime:e=>{Q(520,e,.1,{type:`triangle`}),Q(660,e+.08,.1,{type:`triangle`}),Q(880,e+.16,.18,{type:`triangle`})},soin:e=>Q(440,e,.3,{type:`sine`,f2:880,v:.25}),lettre:e=>{for(let t=0;t<4;t++)Q([660,880,990,1320][t],e+t*.07,.2,{type:`triangle`,v:.22})},croquis:e=>{for(let t=0;t<5;t++)Q([523,659,784,1047,1319][t],e+t*.08,.28,{type:`triangle`,v:.22})},lancer:e=>{qm(e,.12,{v:.1,f:1500}),Q(700,e,.1,{type:`triangle`,f2:350,v:.12})},coup:e=>{qm(e,.1,{v:.25,f:900}),Q(160,e,.12,{type:`square`,v:.15,f2:90})},écrase:e=>{Q(240,e,.12,{type:`square`,v:.2,f2:120}),qm(e,.06,{v:.1,f:600})},ennemi:e=>Q(420,e,.25,{type:`sawtooth`,v:.12,f2:90}),touché:e=>{Q(260,e,.3,{type:`sawtooth`,v:.2,f2:70}),qm(e,.15,{v:.15,f:700})},mort:e=>{for(let t=0;t<4;t++)Q(440-t*70,e+t*.14,.22,{type:`triangle`,v:.22})},caisse:e=>{qm(e,.2,{v:.35,f:500}),Q(110,e,.15,{type:`square`,v:.2,f2:60})},impact:e=>{Q(90,e,.25,{type:`sine`,v:.5,f2:40}),qm(e,.15,{v:.2,f:300})},plongeon:e=>Q(500,e,.18,{type:`sawtooth`,v:.1,f2:150}),ressort:e=>Q(250,e,.3,{type:`triangle`,f2:1100,v:.25}),liane:e=>{qm(e,.1,{v:.1,f:3e3}),Q(330,e,.1,{type:`triangle`,v:.12})},lâche:e=>Q(500,e,.1,{type:`triangle`,f2:800,v:.12}),glisse:e=>qm(e,.35,{v:.14,f:1200,q:.5}),point:e=>{for(let t=0;t<3;t++)Q([392,523,659][t],e+t*.08,.2,{type:`triangle`,v:.2})},vie:e=>{for(let t=0;t<5;t++)Q([523,659,784,1047,1319][t],e+t*.07,.2,{type:`square`,v:.1})},mot:e=>{for(let t=0;t<6;t++)Q([523,659,784,1047,1319,1568][t],e+t*.09,.3,{type:`triangle`,v:.25})},porte:e=>{Q(80,e,.5,{type:`sine`,v:.5,f2:40}),qm(e,.4,{v:.25,f:250})},boss:e=>{for(let t=0;t<4;t++)Q(330*2**(t/3),e+t*.12,.35,{type:`triangle`,v:.25})},noix:e=>Q(700,e,.25,{type:`sine`,f2:200,v:.15}),coup_feu:e=>{qm(e,.18,{v:.45,f:1200,q:.6}),Q(120,e,.15,{type:`square`,v:.2,f2:50})},victoire:e=>{[523,659,784,1047,784,1047,1319].forEach((t,n)=>Q(t,e+n*.13,.3,{type:`triangle`,v:.25}))},perdu:e=>{for(let t=0;t<5;t++)Q(392-t*55,e+t*.18,.35,{type:`triangle`,v:.2})},pause:e=>Q(440,e,.1,{type:`triangle`,v:.15}),réapparition:e=>Q(330,e,.25,{type:`sine`,f2:660,v:.2}),plouf:e=>{qm(e,.4,{v:.4,f:500,q:.7}),Q(190,e,.3,{type:`sine`,v:.4,f2:60})},croc:e=>{Q(120,e,.25,{type:`sawtooth`,v:.18,f2:70}),qm(e+.22,.1,{v:.3,f:1800,q:2})},libère:e=>{qm(e,.12,{v:.3,f:2500,q:2});for(let t=0;t<4;t++)Q([392,523,659,784][t],e+.1+t*.09,.25,{type:`triangle`,v:.22})},trompe:e=>{Q(300,e,.55,{type:`sawtooth`,v:.2,f2:760}),Q(450,e+.05,.5,{type:`square`,v:.07,f2:1050})},parle:e=>{Q(520,e,.06,{type:`triangle`,v:.1}),Q(660,e+.08,.07,{type:`triangle`,v:.1})},tyro:e=>{qm(e,.6,{v:.2,f:2500,q:.4}),Q(900,e,.3,{type:`sine`,v:.07,f2:1500})}};function Ym(e){if(!Z||Z.state!==`running`||Am)return;let t=Jm[e];if(t)try{t(Z.currentTime+.005)}catch{}}var Xm=e=>220*2**(e/12),Zm=[0,3,5,7,10,12,15,17,19,22],Qm=[[[3,-1,4,-1,5,-1,4,3,-1,2,-1,3,-1,-1,-1,-1],[3,-1,4,-1,6,-1,5,4,-1,3,-1,2,1,-1,-1,-1],[5,-1,6,-1,7,-1,6,5,-1,4,-1,5,-1,-1,3,-1],[2,-1,3,-1,4,3,2,-1,1,-1,2,-1,0,-1,-1,-1]],[[5,-1,-1,4,-1,3,-1,-1,4,-1,5,-1,6,-1,5,-1],[4,-1,-1,3,-1,2,-1,-1,3,-1,4,-1,5,-1,4,-1],[6,-1,7,-1,6,-1,5,-1,4,-1,5,6,-1,5,-1,-1],[3,-1,2,-1,3,-1,4,-1,3,2,-1,1,-1,-1,0,-1]],[[0,-1,2,0,-1,2,3,-1,2,-1,0,-1,3,-1,4,-1],[0,-1,2,0,-1,2,4,-1,3,-1,2,-1,1,-1,0,-1],[5,-1,4,5,-1,4,3,-1,4,-1,5,-1,6,-1,7,-1],[6,-1,5,-1,4,-1,3,2,-1,3,-1,2,1,-1,0,-1]],[[0,-1,-1,-1,2,-1,-1,-1,3,-1,-1,-1,2,-1,-1,-1],[0,-1,-1,-1,2,-1,-1,-1,4,-1,3,-1,2,-1,-1,-1],[5,-1,-1,-1,4,-1,-1,-1,3,-1,-1,-1,2,-1,-1,-1],[1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,2,-1,1,-1]],[[0,-1,0,-1,3,-1,0,-1,2,-1,0,-1,4,-1,3,-1],[0,-1,0,-1,3,-1,0,-1,2,-1,3,-1,5,-1,4,-1],[0,-1,0,-1,4,-1,0,-1,3,-1,0,-1,6,-1,5,-1],[7,-1,5,-1,4,-1,3,-1,2,-1,3,-1,1,-1,0,-1]]],$m=[.17,.15,.135,.2,.14];function eh(){for(;Pm<Z.currentTime+.25;){let e=Qm[Fm%Qm.length],t=Math.floor(Nm/16)%e.length,n=Nm%16,r=Pm,i=e[t][n];i>=0&&(Q(Xm(Zm[i])*2,r,.35,{type:`sine`,v:.45,bus:Dm}),Q(Xm(Zm[i])*4,r,.12,{type:`triangle`,v:.1,bus:Dm})),n%8==0&&Q(Xm(Zm[0])/2,r,.4,{type:`triangle`,v:.5,bus:Dm}),n%8==4&&t%2==1&&Q(Xm(Zm[3])/2,r,.3,{type:`triangle`,v:.35,bus:Dm}),n%4==0?Q(110,r,.18,{type:`sine`,f2:55,v:n%8==0?.8:.5,bus:Dm}):n%2==0&&qm(r,.05,{v:.12,f:5e3,bus:Dm}),(n===6||n===14)&&Q(190,r,.12,{type:`sine`,f2:120,v:.45,bus:Dm}),Pm+=$m[Fm%$m.length],Nm++}}function th(){let e=Z.currentTime+.02,t=Math.random(),n={type:`sine`,bus:Rm};if(zm){if(t<.05)for(let t=0;t<3;t++)Q(300+Math.random()*500,e+t*.07,.12,{...n,f2:900+Math.random()*600,v:.05});else t>.996&&Q(80,e,1.2,{...n,f2:55,v:.09});return}if(t<.035){let t=2200+Math.random()*2200;for(let r=0;r<2+Math.floor(Math.random()*4);r++)Q(t,e+r*.09,.07,{...n,f2:t*1.35,v:.05})}else if(t<.045){let t=3e3+Math.random()*1500;for(let r=0;r<8;r++)Q(t+r%2*400,e+r*.045,.04,{...n,v:.035})}else if(t<.049)for(let t=0;t<3;t++)Q(520-t*40,e+t*.18,.16,{type:`triangle`,bus:Rm,f2:380-t*30,v:.045});else t<.052&&(Q(330,e,.35,{...n,f2:290,v:.05}),Q(330,e+.45,.35,{...n,f2:290,v:.05}))}function nh(){if(Bm||zm)return;let e=Z.createBufferSource();e.buffer=km,e.loop=!0;let t=Z.createBiquadFilter();t.type=`bandpass`,t.frequency.value=4800,t.Q.value=6;let n=Z.createGain();n.gain.value=.012;let r=Z.createOscillator(),i=Z.createGain();r.frequency.value=7,i.gain.value=.009,r.connect(i),i.connect(n.gain),e.connect(t),t.connect(n),n.connect(Rm),e.start(),r.start(),Bm={src:e,lfo:r}}function rh(){if(Bm){try{Bm.src.stop(),Bm.lfo.stop()}catch{}Bm=null}}function ih(){Nm=0,Pm=Z.currentTime+.1,nh(),Mm=setInterval(()=>{Z&&Z.state===`running`?(eh(),Am||th()):Z&&(Pm=Math.max(Pm,Z.currentTime))},60)}function ah(e,t=0,n={}){if(Im=!!e,Fm=t,zm=!!n.eau,!e){Mm&&=(clearInterval(Mm),null),Z&&rh();return}Z&&!Mm&&ih()}function oh(){Z&&Z.state===`running`&&Z.suspend().catch(()=>{})}function sh(){Z&&Z.state===`suspended`&&Z.resume().catch(()=>{})}var $=s(),ch=1e3/60,lh={fond:`#16361f`,bord:`#ffd24a`,texte:`#fff6d8`,vert:`#3fae4a`},uh={clavier:`← → : COURIR   ESPACE : SAUTER   X : LANCER UN FRUIT   ↓ : PLONGEON`,tactile:`CROIX : COURIR   A : SAUTER   B : LANCER   ↓ : PLONGEON`,manette:`STICK : COURIR   A : SAUTER   X : LANCER   BAS : PLONGEON`},dh=`noix.coup_feu.saut.atterrit.pièce.banane.couteau.couteau_coup.fruit.régime.soin.lettre.croquis.lancer.coup.écrase.ennemi.touché.mort.caisse.impact.plongeon.ressort.liane.lâche.glisse.point.vie.mot.porte.boss.victoire.perdu.réapparition.plouf.croc.libère.trompe.parle.tyro`.split(`.`),fh={marais:3,captifs:4},ph=(e,t)=>{try{let n=localStorage.getItem(e);return n===null?t:n}catch{return t}};function mh({lib:e,ico:t,onClick:n}){return(0,$.jsx)(`button`,{type:`button`,onClick:n,"aria-label":e,title:e,style:{width:`max(30px, calc(var(--k, 1px) * 36))`,height:`max(28px, calc(var(--k, 1px) * 32))`,padding:0,border:`2px solid ${lh.bord}`,borderRadius:10,background:`rgba(22,54,31,.72)`,color:lh.bord,fontSize:`max(13px, calc(var(--k, 1px) * 15))`,fontWeight:800,cursor:`pointer`},children:t})}function hh({niveau:e,diff:t=1,pièces0:n=0,apparence:r=`normal`,aSuivant:i,meilleur:a,onFin:o,onSuivant:s,onMenu:c,onFinale:l}){let u=(0,g.useRef)(null),d=(0,g.useRef)(null),f=(0,g.useRef)(null),p=(0,g.useRef)(null),[_,v]=(0,g.useState)(()=>ph(`react-blocs-tarzan-3d`,`1`)===`1`),[y,b]=(0,g.useState)(null),[x,S]=(0,g.useState)(!1),[C,w]=(0,g.useState)(!1),[T,E]=(0,g.useState)(()=>ph(`react-blocs-tarzan-grand`,`0`)===`1`),[D,O]=(0,g.useState)(()=>!!window.matchMedia?.(`(orientation: portrait)`).matches),[k]=(0,g.useState)(()=>!!window.matchMedia?.(`(pointer: coarse)`).matches),[A,j]=(0,g.useState)(()=>({musique:Gm(`musique`),effets:Gm(`effets`),muet:Um()})),[te,N]=(0,g.useState)(``),[ne,re]=(0,g.useState)(`clavier`),ie=(0,g.useRef)(T),ae=(0,g.useRef)(!1),oe=(0,g.useRef)(null),ce=(0,g.useRef)(!1),le=(0,g.useRef)(!1),ue=(0,g.useRef)(r),F=(0,g.useRef)(o),I=(0,g.useRef)(()=>{}),de=(0,g.useRef)(()=>{}),L=(0,g.useRef)(()=>{}),fe=e=>{N(e),clearTimeout(fe.id),fe.id=setTimeout(()=>N(``),2600)},pe=async()=>{let e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen;if(!(!t||document.fullscreenElement))try{le.current=!0,await t.call(e);try{await screen.orientation?.lock?.(`landscape`)}catch{}}catch{le.current=!1}},me=async()=>{let e=!ie.current;E(e);try{localStorage.setItem(`react-blocs-tarzan-grand`,e?`1`:`0`)}catch{}e?await pe():(le.current=!1,document.fullscreenElement&&await document.exitFullscreen().catch(()=>{}))},R=e=>{oe.current||ae.current===e||!ce.current||(ae.current=e,S(e),p.current?.entrées.vider(),e?(oh(),Ym(`pause`)):sh())};(0,g.useEffect)(()=>{ue.current=r,p.current?.r3?.régler({apparence:r})}),(0,g.useEffect)(()=>{F.current=o,ie.current=T,I.current=me,de.current=R});let he=()=>{let r=p.current;r&&(r.s=se(e,{diff:t,pièces:n}),r.fx.vider(),Ye(r.cam,r.s),r.musiqueOn=!1,oe.current=null,b(null),ae.current=!1,S(!1),sh())};(0,g.useEffect)(()=>{let r=se(e,{diff:t,pièces:n}),i=bm({pause:()=>de.current(!ae.current),plein:()=>I.current(),muet:()=>{let e=!Um();Wm(e),j(t=>({...t,muet:e}))},geste:()=>{Vm(),L.current()},caché:()=>de.current(!0),bloqué:()=>ae.current||!!oe.current||!ce.current,manette:e=>{fe(e?`Manette connectée`:`Manette déconnectée — jeu en pause`),e||de.current(!0)}}),a=p.current={compte:0,s:r,cam:qe(r),fx:hm(),entrées:i,musiqueOn:!1,reste:0,dernier:performance.now(),id:0,sonOk:!1,appareil:`clavier`,cible:1};L.current=()=>{ce.current||(ce.current=!0,w(!0),a.dernier=performance.now(),a.reste=0)},i.attacher();let o=d.current.getContext(`2d`),s=()=>{let e=Math.min(2.5,window.devicePixelRatio||1),t=u.current;if(!t)return;let n=t.clientWidth,r=ie.current?window.innerHeight:Math.max(160,window.innerHeight-200),i=Math.floor(Math.min(n,r*640/360)),o=Math.round(i*360/640);d.current.style.width=i+`px`,d.current.style.height=o+`px`,d.current.width=Math.round(i*e),d.current.height=Math.round(o*e),a.cible=i*e/640;let s=Math.min(e,1.25,800/i)*(a.échelle3d||1);a.taille3d=[Math.max(160,Math.round(i*s)),Math.max(90,Math.round(o*s))],d.current.parentElement.style.setProperty(`--k`,i/640+`px`)};a.ajuster=s;let c=new ResizeObserver(s);c.observe(u.current),window.addEventListener(`resize`,s),s();let l=window.matchMedia?.(`(orientation: portrait)`),f=e=>{O(e.matches),e.matches&&k&&ie.current&&de.current(!0)};l?.addEventListener?.(`change`,f);let m=()=>{if(!document.fullscreenElement&&le.current){le.current=!1,E(!1);try{localStorage.setItem(`react-blocs-tarzan-grand`,`0`)}catch{}}s()};document.addEventListener(`fullscreenchange`,m);let h=()=>{if(Vm(),Hm())for(let e of[`pointerup`,`touchend`,`click`,`keydown`])window.removeEventListener(e,h,!0)};for(let e of[`pointerup`,`touchend`,`click`,`keydown`])window.addEventListener(e,h,!0);let g=setInterval(()=>{a.sonOk=Hm()},300),_=e=>{let t=e.x+P.w/2,n=e.y+P.h;for(let r of e.ev)switch(dh.includes(r)&&Ym(r),r){case`saut`:a.fx.émettre(t,n,2,{angle:-Math.PI/2,dispersion:1.6,vitesse:1.2,c:`#f4fff4`,vie:20,r:6,g:0,étoile:!0});break;case`atterrit`:a.fx.émettre(t,n-2,3,{dispersion:Math.PI,vitesse:1.4,c:`#f4fff4`,vie:22,largeur:22,r:7,g:0,étoile:!0});break;case`pièce`:a.fx.émettre(t,n-20,4,{dispersion:6.28,vitesse:2,c:`#ffd92a`,vie:22,g:0});break;case`cachette`:a.fx.émettre(t,n-6,6,{dispersion:Math.PI,vitesse:1.6,c:`#e8ecdc`,vie:34,r:9,g:-.03});break;case`coup`:case`couteau_coup`:a.fx.émettre(t+e.face*22,n-24,4,{dispersion:6.28,vitesse:1.2,c:`#eef2e4`,vie:30,r:8,g:-.02});break;case`lettre`:case`croquis`:a.fx.émettre(t,n-22,14,{dispersion:6.28,vitesse:3,c:`#fff3a0`,vie:36,g:.02,r:3});break;case`caisse`:a.fx.émettre(t+e.face*20,n-14,14,{dispersion:Math.PI,vitesse:3.2,c:`#a8742f`,vie:34,g:.3,r:3});break;case`impact`:a.fx.émettre(t,n,16,{dispersion:Math.PI,vitesse:3.5,c:`#e8d8a8`,vie:28,largeur:40}),navigator.vibrate?.(20);break;case`touché`:navigator.vibrate?.(40),a.fx.émettre(t,n-24,8,{dispersion:6.28,vitesse:2.5,c:`#ff6a4a`,vie:24});break;case`ennemi`:for(let r of[`#9ad0ff`,`#f0a0e8`,`#a8f0c0`])a.fx.émettre(t+e.face*30,n-20,3,{dispersion:6.28,vitesse:1.4,c:r,vie:40,r:10,g:-.025});a.fx.émettre(t,n,4,{dispersion:Math.PI,vitesse:2.2,c:`#fff`,vie:26,r:8,g:0,étoile:!0});break;case`écrase`:a.fx.émettre(t,n,5,{dispersion:Math.PI,vitesse:2.2,c:`#fff`,vie:26,r:8,g:0,étoile:!0});break;case`plouf`:a.fx.émettre(t,e.eau??n,14,{angle:-Math.PI/2,dispersion:1.2,vitesse:3.4,c:`#d8fff6`,vie:40,g:.16,r:4}),navigator.vibrate?.(30);break;case`libère`:a.fx.émettre(t+e.face*30,n-24,16,{dispersion:6.28,vitesse:3,c:`#ffe08a`,vie:40,g:.02,r:4}),navigator.vibrate?.([30,30,60]);break;case`trompe`:a.fx.émettre(t,n,14,{angle:-Math.PI/2,dispersion:1.4,vitesse:3.2,c:`#cfe4ff`,vie:34,g:.05,r:5});break;case`mort`:ah(!1),a.musiqueOn=!1,navigator.vibrate?.([40,30,40]);break;case`réapparition`:Ye(a.cam,e),a.musiqueOn=!1;break;case`victoire`:ah(!1),a.musiqueOn=!1,navigator.vibrate?.([30,40,60]);break;default:break}e.état===`court`&&e.sol&&e.t%8==0&&Math.abs(e.vx)>3&&a.fx.émettre(t-e.face*6,n,1,{dispersion:1,vitesse:.6,c:`#d8c89a`,vie:14,g:-.01}),e.nage&&e.t%14==0&&a.fx.émettre(t+e.face*8,n-e.h+8,2,{angle:-Math.PI/2,dispersion:.8,vitesse:.7,c:`#e0fffa`,vie:44,g:-.025,r:2.5}),e.état===`glisse`&&e.t%2==0&&a.fx.émettre(t-e.face*8,n-2,1,{dispersion:1.4,vitesse:1.2,c:`#f4fff4`,vie:24,r:8,g:-.02,étoile:!0})},v=()=>{let n=a.s;if(!ce.current)return;!a.musiqueOn&&n.statut===`jeu`&&(a.musiqueOn=!0,ah(!0,fh[M[e].id]??e,{eau:!!M[e].nage}));let r=i.lire();r.appareil!==a.appareil&&(a.appareil=r.appareil,re(r.appareil));let o=n.lettres;if(z(n,r),_(n),n.lettres!==o){let e=n.lettres&~o;a.lettreFx={i:Math.log2(e&-e),t0:n.t}}if(a.fx.maj(),Xe(a.cam,n),(n.statut===`gagné`||n.statut===`perdu`)&&!oe.current){let r={statut:n.statut,score:n.score,lettres:n.lettres,croquis:n.croquis,nbLettres:Ke(n.lettres),nbCroquis:Ke(n.croquis),croquisTot:n.stats.croquisTot,bananes:n.bananes,pièces:n.pièces,diff:t,temps:n.t,étoiles:Ge(n),critères:We(n),morts:n.morts,ennemis:n.ennemisTués,niveau:e,niveauId:M[e].id};oe.current=r,setTimeout(()=>{b(r),F.current?.(r)},n.statut===`gagné`?900:700)}},y=t=>{if(a.id=requestAnimationFrame(y),a.r3){let e=t-(a.préc||t);if(a.préc=t,a.moy=(a.moy||16.7)*.95+Math.min(100,e)*.05,++a.compte%45==0){let e=a.échelle3d||1;a.moy>19&&e>.45?(a.échelle3d=Math.max(.45,e*.82),s()):a.moy<15.5&&e<1&&(a.échelle3d=Math.min(1,e*1.1),s())}}if(a.reste+=Math.min(100,t-a.dernier),a.dernier=t,ae.current)a.reste=0,i.sonder();else for(;a.reste>=ch;)a.reste-=ch,v();let n=a.s,r=e===0&&ce.current&&n.statut===`jeu`&&n.t<480?uh[a.appareil||`clavier`]:null,c=ce.current&&n.statut===`jeu`&&!Um()&&!a.sonOk?`SON INACTIF : TOUCHE L'ÉCRAN`:ce.current&&n.t<240&&Um()?`SON COUPÉ : TOUCHE M`:null;o.setTransform(a.cible,0,0,a.cible,0,0);let l=a.lettreFx&&n.t-a.lettreFx.t0<170?{i:a.lettreFx.i,âge:n.t-a.lettreFx.t0}:null;a.r3?(a.r3.dessiner(n,a.cam,a.fx,n.t),on(o,n,{aide:r,avert:c,lettre:l,vignette:!0})):an(o,n,a.cam,{aide:r,avert:c,lettre:l},a.fx)};return a.id=requestAnimationFrame(y),()=>{cancelAnimationFrame(a.id),clearInterval(g);for(let e of[`pointerup`,`touchend`,`click`,`keydown`])window.removeEventListener(e,h,!0);c.disconnect(),window.removeEventListener(`resize`,s),i.détacher(),ah(!1),l?.removeEventListener?.(`change`,f),document.removeEventListener(`fullscreenchange`,m),ce.current=!1,L.current=()=>{},p.current=null}},[e]),(0,g.useEffect)(()=>{let e=p.current;if(!e||!_)return;let t=pm(f.current);if(!t){v(!1),fe(`WebGL indisponible : affichage 2D`);return}return e.r3=t,t.régler({apparence:ue.current}),e.taille3d?t.taille(...e.taille3d):e.ajuster?.(),()=>{e.r3=null,t.détruire()}},[_,e]);let ge=()=>{let e=!_;v(e);try{localStorage.setItem(`react-blocs-tarzan-3d`,e?`1`:`0`)}catch{}};(0,g.useEffect)(()=>{if(!T)return;let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,window.dispatchEvent(new Event(`resize`)),()=>{document.body.style.overflow=e,window.dispatchEvent(new Event(`resize`))}},[T]);let _e=(0,g.useRef)(null),[ve]=(0,g.useState)(m),[ye]=(0,g.useState)(()=>m(!1)),be=e=>{let t=p.current;if(!t)return;if(e.type===`pointerup`||e.type===`pointercancel`||e.type===`lostpointercapture`){t.entrées.toucherTactile(`gauche`,!1),t.entrées.toucherTactile(`droite`,!1);return}let n=_e.current.getBoundingClientRect(),r=(e.clientX-n.left)/n.width-.5;t.entrées.toucherTactile(`gauche`,r<-.08),t.entrées.toucherTactile(`droite`,r>.08)},xe=(e,t,n,r,i={})=>(0,$.jsx)(`button`,{type:`button`,"aria-label":n,onContextMenu:e=>e.preventDefault(),onPointerDown:t=>{t.preventDefault(),t.currentTarget.setPointerCapture?.(t.pointerId),p.current?.entrées.toucherTactile(e,!0),navigator.vibrate?.(8)},onPointerUp:()=>p.current?.entrées.toucherTactile(e,!1),onPointerCancel:()=>p.current?.entrées.toucherTactile(e,!1),style:{width:r,height:r,borderRadius:r/2,border:`3px solid ${lh.bord}`,background:`rgba(22,54,31,.6)`,color:lh.bord,fontSize:r/3,fontWeight:900,touchAction:`none`,userSelect:`none`,WebkitUserSelect:`none`,...h,...i},children:t}),Se=(e,t)=>{Km(e,t),j(n=>({...n,[e]:t}))},Ce=(e=!1)=>({minHeight:44,minWidth:140,padding:`0 16px`,border:`2px solid ${lh.bord}`,borderRadius:12,background:e?lh.bord:lh.fond,color:e?`#3a2410`:lh.bord,fontWeight:800,fontSize:15,cursor:`pointer`}),we={position:`absolute`,inset:0,lineHeight:1.45,background:`rgba(14,38,22,.88)`,display:`flex`,flexDirection:`column`,alignItems:`center`,gap:8,color:lh.texte,textAlign:`center`,padding:10,zIndex:20,overflowY:`auto`},Te={margin:`auto 0`,display:`flex`,flexDirection:`column`,alignItems:`center`,gap:8,maxWidth:`100%`},Ee=y?.statut===`gagné`&&!i&&!M[e].bonus,De=y&&a?{score:y.score>(a.meilleur||0),étoiles:y.étoiles>(a.étoiles||0)}:{},Oe=(e,t)=>(0,$.jsxs)(`div`,{style:{display:`flex`,gap:8,justifyContent:`center`,opacity:e?1:.7},children:[(0,$.jsx)(`span`,{"aria-hidden":`true`,children:e?`★`:`☆`}),(0,$.jsx)(`span`,{children:t}),(0,$.jsx)(`span`,{style:{position:`absolute`,left:-9999},children:e?`obtenue`:`manquante`})]}),ke=()=>{Vm(),L.current(),ie.current&&pe()};return(0,$.jsx)(`div`,{ref:ye,onPointerDown:()=>Vm(),style:{...h,touchAction:T?`none`:`manipulation`,...T?{position:`fixed`,inset:0,zIndex:1e3,background:`#000`,display:`flex`,alignItems:`center`,justifyContent:`center`,touchAction:`none`}:{}},children:(0,$.jsx)(`div`,{ref:u,style:{position:`relative`,width:T?`100vw`:`100%`,display:`flex`,justifyContent:`center`,alignItems:`center`,height:T?`100dvh`:`auto`},children:(0,$.jsxs)(`div`,{style:{position:`relative`,lineHeight:0,borderRadius:T?0:14,overflow:`hidden`,background:`#000`,boxShadow:T?`none`:`0 8px 30px rgba(0,0,0,.35)`},children:[(0,$.jsx)(`canvas`,{ref:f,"aria-hidden":`true`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:_?`block`:`none`}}),(0,$.jsx)(`canvas`,{ref:d,width:640,height:360,onDoubleClick:me,role:`img`,"aria-label":`Tarzan, niveau ${e+1} : ${M[e].nom}${_?` (3D)`:``}`,style:{display:`block`,position:`relative`}}),(0,$.jsxs)(`div`,{style:{position:`absolute`,top:`calc(var(--k, 1px) * 70)`,right:`calc(var(--k, 1px) * 6)`,display:`flex`,gap:`calc(var(--k, 1px) * 5)`,lineHeight:1},children:[(0,$.jsx)(mh,{lib:_?`Passer en 2D`:`Passer en 3D`,ico:_?`2D`:`3D`,onClick:ge}),(0,$.jsx)(mh,{lib:`Pause`,ico:x?`▶`:`II`,onClick:()=>R(!x)}),(0,$.jsx)(mh,{lib:A.muet?`Activer le son`:`Couper le son`,ico:A.muet?`×`:`♪`,onClick:()=>{let e=!Um();Vm(),Wm(e),j(t=>({...t,muet:e}))}}),(0,$.jsx)(mh,{lib:T?`Quitter le grand écran`:`Grand écran`,ico:T?`▭`:`⛶`,onClick:me})]}),te&&(0,$.jsx)(`div`,{role:`status`,style:{position:`absolute`,bottom:8,left:`50%`,transform:`translateX(-50%)`,background:lh.fond,color:lh.texte,border:`2px solid ${lh.bord}`,borderRadius:10,padding:`4px 10px`,fontSize:13,lineHeight:1.4,zIndex:30,whiteSpace:`nowrap`},children:te}),k&&C&&!y&&!x&&(0,$.jsxs)(`div`,{ref:ve,style:{position:`absolute`,left:10,right:10,bottom:10,display:`flex`,justifyContent:`space-between`,alignItems:`flex-end`,pointerEvents:`none`,lineHeight:1,...h},children:[(0,$.jsxs)(`div`,{ref:_e,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId),be(e)},onPointerMove:e=>{(e.buttons||e.pointerType===`touch`)&&be(e)},onPointerUp:be,onPointerCancel:be,onLostPointerCapture:be,onContextMenu:e=>e.preventDefault(),style:{pointerEvents:`auto`,width:160,height:72,borderRadius:36,border:`3px solid ${lh.bord}`,background:`rgba(22,54,31,.55)`,color:lh.bord,display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`0 20px`,fontSize:24,fontWeight:900,touchAction:`none`,userSelect:`none`,WebkitUserSelect:`none`},"aria-label":`Croix directionnelle gauche et droite`,role:`group`,children:[(0,$.jsx)(`span`,{style:{pointerEvents:`none`},children:`◀`}),(0,$.jsx)(`span`,{style:{pointerEvents:`none`},children:`▶`})]}),(0,$.jsxs)(`div`,{style:{display:`flex`,gap:10,alignItems:`flex-end`,pointerEvents:`auto`},children:[xe(`bas`,`↓`,`Plongeon`,50),xe(`tir`,`B`,`Lancer un fruit`,58),xe(`saut`,`A`,`Sauter`,76,{background:`rgba(255,210,74,.35)`})]})]}),!C&&!y&&(0,$.jsx)(`div`,{style:{...we,background:`linear-gradient(180deg, rgba(14,38,22,.55), rgba(14,38,22,.9))`,cursor:`pointer`,zIndex:25},role:`dialog`,"aria-label":`Début du niveau`,onClick:ke,children:(0,$.jsxs)(`div`,{style:Te,children:[(0,$.jsxs)(`div`,{style:{fontSize:13,letterSpacing:4,opacity:.85},children:[M[e].bonus?`NIVEAU BONUS`:`NIVEAU ${e+1}`,M[e].jeune?` · TARZAN ENFANT`:``]}),(0,$.jsx)(`div`,{style:{fontFamily:`Georgia, serif`,fontStyle:`italic`,fontSize:`clamp(24px, 6vw, 40px)`,fontWeight:700,color:lh.bord},children:M[e].nom}),(0,$.jsx)(`div`,{style:{fontSize:14,opacity:.9},children:M[e].sous}),M[e].récit&&(0,$.jsx)(`div`,{style:{fontSize:13,fontStyle:`italic`,opacity:.85,maxWidth:460,lineHeight:1.5},children:M[e].récit}),(0,$.jsx)(`button`,{type:`button`,autoFocus:!0,onClick:e=>{e.stopPropagation(),ke()},style:{...Ce(!0),marginTop:10},children:`Jouer`}),(0,$.jsx)(`div`,{style:{fontSize:12,opacity:.75},children:`Touche l'écran ou une touche pour activer le son`})]})}),k&&T&&D&&!y&&(0,$.jsx)(`div`,{style:{...we,zIndex:40},children:(0,$.jsxs)(`div`,{style:Te,children:[(0,$.jsx)(`div`,{style:{fontSize:40},children:`↻ 📱`}),(0,$.jsx)(`div`,{style:{fontWeight:800},children:`Tourne ton téléphone en paysage`}),(0,$.jsx)(`div`,{style:{fontSize:12,opacity:.8},children:`Le jeu est en pause`})]})}),x&&!y&&(0,$.jsx)(`div`,{style:we,role:`dialog`,"aria-label":`Pause`,children:(0,$.jsxs)(`div`,{style:Te,children:[(0,$.jsx)(`div`,{style:{fontSize:24,fontWeight:800},children:`Pause`}),(0,$.jsxs)(`div`,{style:{display:`grid`,gap:6,fontSize:13,textAlign:`left`},children:[(0,$.jsxs)(`label`,{style:{display:`flex`,gap:8,alignItems:`center`,justifyContent:`space-between`},children:[`Musique `,(0,$.jsx)(`input`,{type:`range`,min:`0`,max:`1`,step:`0.05`,value:A.musique,onChange:e=>Se(`musique`,+e.target.value),style:{accentColor:lh.bord,width:130},"aria-label":`Volume de la musique`})]}),(0,$.jsxs)(`label`,{style:{display:`flex`,gap:8,alignItems:`center`,justifyContent:`space-between`},children:[`Effets `,(0,$.jsx)(`input`,{type:`range`,min:`0`,max:`1`,step:`0.05`,value:A.effets,onChange:e=>Se(`effets`,+e.target.value),style:{accentColor:lh.bord,width:130},"aria-label":`Volume des effets`})]}),(0,$.jsxs)(`label`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[(0,$.jsx)(`input`,{type:`checkbox`,checked:A.muet,onChange:e=>{Wm(e.target.checked),j(t=>({...t,muet:e.target.checked}))},style:{accentColor:lh.bord,width:18,height:18}}),` Couper tout le son (M)`]})]}),(0,$.jsx)(`button`,{type:`button`,autoFocus:!0,onClick:()=>R(!1),style:Ce(!0),children:`Reprendre`}),(0,$.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`,justifyContent:`center`},children:[(0,$.jsx)(`button`,{type:`button`,onClick:he,style:Ce(),children:`Recommencer`}),(0,$.jsx)(`button`,{type:`button`,onClick:c,style:Ce(),children:`Menu`})]}),(0,$.jsx)(`div`,{style:{fontSize:12,opacity:.8,maxWidth:360,lineHeight:1.5},children:ne===`manette`?`Manette : stick bouger · A sauter · X lancer · bas plongeon · Start pause`:ne===`tactile`?`Croix, A sauter, B lancer, ↓ plongeon`:`← → ou Q/D · Espace sauter (maintiens pour sauter plus haut) · X lancer un fruit · ↓ plongeon / descendre d'une branche · P pause · F grand écran · M son`})]})}),y&&(0,$.jsx)(`div`,{style:we,role:`dialog`,"aria-label":`Résultats`,children:(0,$.jsxs)(`div`,{style:Te,children:[(0,$.jsx)(`div`,{style:{fontSize:`clamp(18px, 4vw, 26px)`,fontWeight:800,color:lh.bord},children:y.statut===`gagné`?Ee?`★ La jungle est à toi ! ★`:`Niveau terminé !`:`Plus de vies`}),y.statut===`gagné`&&(0,$.jsx)(`div`,{style:{fontSize:32,letterSpacing:6},"aria-label":`${y.étoiles} étoiles sur 3`,children:[1,2,3].map(e=>(0,$.jsx)(`span`,{style:{color:e<=y.étoiles?lh.bord:`rgba(255,255,255,.25)`},children:`★`},e))}),(0,$.jsxs)(`div`,{style:{fontSize:14},children:[`Score `,y.score,De.score?` — nouveau record !`:``,` · Pièces `,y.bananes,` · `,Math.floor(y.temps/60),` s`]}),y.statut===`gagné`?(0,$.jsxs)(`div`,{style:{fontSize:14,lineHeight:1.7},children:[Oe(y.critères.terminé,`Terminer le niveau`),Oe(y.critères.lettres,`Trouver les lettres T-A-R-Z-A-N (${y.nbLettres}/6)`),Oe(y.critères.croquis,`Retrouver les 4 morceaux du croquis de Jane (${y.nbCroquis}/${y.croquisTot})${y.croquisTot===4?` : débloque le niveau bonus`:``}`),Oe(y.critères.secrets,`Ouvrir tous les trous cachés (plongeon)`),Oe(y.critères.pièces,`Ramasser 90 % des pièces`)]}):(0,$.jsx)(`div`,{style:{fontSize:14},children:`Tu y es presque : les totems te ramènent plus près à chaque essai.`}),(0,$.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`,justifyContent:`center`,marginTop:4},children:[y.statut===`gagné`&&i&&(0,$.jsx)(`button`,{type:`button`,autoFocus:!0,onClick:s,style:Ce(!0),children:`Niveau suivant`}),Ee&&l&&(0,$.jsx)(`button`,{type:`button`,autoFocus:!0,onClick:l,style:Ce(!0),children:`Voir la fin`}),(0,$.jsx)(`button`,{type:`button`,autoFocus:(y.statut!==`gagné`||!i)&&!(Ee&&l),onClick:he,style:Ce((y.statut!==`gagné`||!i)&&!(Ee&&l)),children:`Rejouer`}),(0,$.jsx)(`button`,{type:`button`,onClick:c,style:Ce(),children:`Menu`})]}),Ee&&(0,$.jsxs)(`div`,{style:{fontSize:12,opacity:.8},children:[ee-1,` niveaux d'histoire terminés — rejoue-les pour réussir tous les critères (100 %).`]})]})})]})})})}var gh=(e={})=>({type:`tarzan`,...e}),_h=gh({enfant:!0}),vh={jungle:{titre:`Bienvenue dans la jungle`,décor:{thème:0},acteurs:{tarzan:_h,kala:{type:`kala`}},plans:[{d:3.8,cam:[0,34,330,0,34,230],a:{kala:{x:26,face:-1,anim:`assis`},tarzan:{x:-22,face:1,anim:`repos`}},t:`Au cœur de la jungle, une maman gorille a recueilli un tout petit d'homme.`,q:``},{d:3.4,cam:[4,34,150,4,38,118],a:{kala:{x:26,face:-1,anim:`parle`},tarzan:{x:-22,face:1,anim:`debout`}},t:`Tu n'es pas comme nous, mon petit… mais tu es ma famille.`,q:`Kala`},{d:3.6,cam:[-40,34,290,170,34,290],a:{tarzan:{x:[-60,150],face:1,anim:`court`},kala:{x:26,face:1,anim:`salue`}},t:`Tarzan rêve de courir sur les troncs géants…`,q:``},{d:3.2,cam:[150,60,240,230,70,200],a:{tarzan:{x:[150,230],y:[0,34],face:1,anim:`saute`}},t:`…et de se balancer de liane en liane !`,q:``}]},singe:{titre:`Être un singe`,décor:{thème:1},acteurs:{tarzan:_h,terk:{type:`terk`}},plans:[{d:3.6,cam:[0,30,300,0,30,210],a:{terk:{x:42,face:-1,anim:`poitrine`},tarzan:{x:-30,face:1,anim:`debout`}},t:`Terk, la jeune gorille, se moque gentiment de Tarzan : il ne sait pas se déplacer comme les singes.`,q:``},{d:3.2,cam:[6,30,140,6,34,112],a:{terk:{x:42,face:-1,anim:`parle`},tarzan:{x:-26,face:1,anim:`parle`}},t:`Pour être un vrai singe, il faut voler d'arbre en arbre !`,q:`Terk`},{d:3.6,cam:[-30,40,300,200,60,260],a:{terk:{x:[42,200],face:1,anim:`marche`},tarzan:{x:[-30,120],face:1,anim:`court`}},t:`Le défi est lancé : en route par les troncs, les lianes et les cordes !`,q:``}]},tantor:{titre:`Sur le dos de Tantor`,décor:{thème:0,eau:!0,sol:[-700,10]},acteurs:{tarzan:_h,terk:{type:`terk`},tantor:{type:`tantor`}},plans:[{d:3.8,cam:[60,44,360,60,44,260],a:{terk:{x:-80,face:1,anim:`salue`},tarzan:{x:-36,face:1,anim:`debout`},tantor:{x:170,face:-1,anim:`repos`}},t:`Sur la rive, Terk présente Tarzan à son ami Tantor, un éléphanteau un peu peureux.`,q:``},{d:3.2,cam:[150,62,200,150,64,160],a:{tantor:{x:170,face:-1,anim:`trompe`}},t:`L'eau est profonde, mais moi, j'ai pied !`,q:`Tantor`},{d:3.8,cam:[90,64,280,260,64,250],a:{tantor:{x:[160,280],face:1,anim:`marche`},tarzan:{x:[160,280],y:62,face:1,anim:`debout`},terk:{x:[150,270],y:62,face:1,anim:`salue`,échelle:1}},t:`Grimpe sur mon dos : je vous fais traverser !`,q:`Tantor`}]},ruée:{titre:`La ruée`,décor:{thème:1},acteurs:{tarzan:gh(),troupeau:{type:`troupeau`}},plans:[{d:3.4,cam:[0,40,330,0,40,260],a:{tarzan:{x:20,face:1,anim:`debout`}},t:`Tarzan a grandi. Mais la jungle tremble : un troupeau d'éléphants affolés dévale la piste !`,q:``},{d:3.8,cam:[-40,40,310,120,40,310],a:{troupeau:{x:[-250,40],face:1},tarzan:{x:[0,230],face:1,anim:`court`}},t:`Cours, Tarzan ! Ne t'arrête surtout pas !`,q:``}]},gorge:{titre:`La gorge de la panthère`,décor:{thème:2},acteurs:{tarzan:gh(),kala:{type:`kala`},sabor:{type:`animal`,nom:`panthère`}},plans:[{d:3.6,cam:[-30,40,330,-20,40,250],a:{kala:{x:-130,face:1,anim:`repos`},tarzan:{x:-50,face:1,anim:`debout`}},t:`Devenu grand, Tarzan veille sur sa famille de gorilles.`,q:``},{d:3.6,cam:[200,40,280,190,40,210],a:{sabor:{x:[300,200],face:-1,anim:`rôde`}},t:`Mais Sabor, la panthère, rôde dans la gorge…`,q:``},{d:3.4,cam:[40,44,190,20,46,150],a:{tarzan:{x:-10,face:1,anim:`parle`}},t:`Je vais l'affronter. Restez derrière moi !`,q:`Tarzan`}]},nage:{titre:`À la nage`,décor:{thème:3,eau:!0,sol:[-700,20]},acteurs:{tarzan:gh(),croco1:{type:`animal`,nom:`croco`},croco2:{type:`animal`,nom:`croco`}},plans:[{d:3.6,cam:[60,30,340,60,30,250],a:{tarzan:{x:-20,face:1,anim:`debout`},croco1:{x:190,y:-4,face:-1,anim:`rôde`}},t:`Pour rejoindre l'autre rive, il faut traverser la rivière…`,q:``},{d:3.4,cam:[220,20,220,220,20,170],a:{croco1:{x:190,y:-4,face:-1,anim:`rôde`},croco2:{x:290,y:-4,face:-1,anim:`rôde`}},t:`…là où guettent les crocodiles.`,q:``},{d:3,cam:[0,30,220,140,30,240],a:{tarzan:{x:[-20,60],y:[0,6],face:1,anim:`saute`}},t:`Tarzan prend une grande inspiration et plonge !`,q:``}]},marais:{titre:`Le marais`,décor:{thème:5,eau:!0,sol:[-700,20],props:[{type:`tronc`,x:120,w:110},{type:`tronc`,x:260,w:110}]},acteurs:{tarzan:gh(),alli:{type:`animal`,nom:`alligator`},terk:{type:`terk`}},plans:[{d:3.6,cam:[90,40,340,90,40,260],a:{tarzan:{x:-20,face:1,anim:`debout`},terk:{x:-90,face:1,anim:`parle`}},t:`Un marais brumeux barre la route. Des troncs flottent sur l'eau noire…`,q:``},{d:3.6,cam:[200,20,240,200,20,180],a:{alli:{x:[320,200],y:-4,face:-1,anim:`rôde`}},t:`…mais des alligators y font la sieste, un œil ouvert.`,q:``},{d:3.2,cam:[20,40,220,250,44,230],a:{tarzan:{x:[-20,120],y:[0,14],face:1,anim:`saute`}},t:`Saute de tronc en tronc sans tomber à l'eau !`,q:``}]},descente:{titre:`La descente`,décor:{thème:1,props:[{type:`câble`,de:[30,70],vers:[480,-60]}]},acteurs:{tarzan:gh(),terk:{type:`terk`}},plans:[{d:3.6,cam:[100,50,360,100,40,280],a:{tarzan:{x:-10,face:1,anim:`debout`},terk:{x:-70,face:1,anim:`poitrine`}},t:`Du haut de la falaise, des lianes tendues plongent vers la vallée.`,q:``},{d:3.6,cam:[60,50,300,360,-10,300],a:{tarzan:{x:[40,400],y:[64,-50],face:1,anim:`saute`}},t:`Accroche-toi et laisse-toi glisser !`,q:``}]},jane:{titre:`Le camp de Jane`,décor:{thème:4,props:[{type:`tente`,x:60},{type:`tente`,x:250}]},acteurs:{tarzan:gh(),jane:{type:`jane`},porter:{type:`porter`},b1:{type:`animal`,nom:`singe`},b2:{type:`animal`,nom:`singe`}},plans:[{d:3.6,cam:[100,40,360,100,40,270],a:{porter:{x:20,face:-1,anim:`parle`},b1:{x:[260,150],face:-1,anim:`rôde`},b2:{x:[320,200],face:-1,anim:`rôde`}},t:`Des explorateurs ont planté leur camp. Les babouins en profitent pour tout saccager !`,q:``},{d:3.4,cam:[20,42,170,20,44,140],a:{porter:{x:20,face:-1,anim:`parle`},jane:{x:-30,face:1,anim:`parle`}},t:`Mes notes ! Mes instruments ! Ces singes ont tout bouleversé !`,q:`Professeur Porter`},{d:3.4,cam:[0,46,180,40,48,150],a:{jane:{x:-20,face:1,anim:`salue`},tarzan:{x:70,face:-1,anim:`debout`}},t:`Là-haut… quelqu'un nous observe. Tarzan rencontre Jane.`,q:``}]},chasseurs:{titre:`Le camp des chasseurs`,décor:{thème:4,props:[{type:`tente`,x:-40},{type:`tente`,x:200}]},acteurs:{clayton:{type:`clayton`},h1:{type:`animal`,nom:`chasseur`},tarzan:gh()},plans:[{d:3.6,cam:[60,44,330,60,44,250],a:{clayton:{x:60,face:-1,anim:`parle`},h1:{x:140,face:-1,anim:`rôde`}},t:`Clayton, le chasseur, a installé son camp au cœur de la jungle.`,q:``},{d:3.4,cam:[60,50,170,60,52,140],a:{clayton:{x:60,face:-1,anim:`parle`}},t:`Ces gorilles valent une fortune. Montrez-moi leur piste !`,q:`Clayton`},{d:3.2,cam:[-120,44,280,-40,44,220],a:{tarzan:{x:[-210,-90],face:1,anim:`marche`}},t:`Tarzan s'y faufile, une lance à la main.`,q:``}]},captifs:{titre:`Les captifs`,décor:{thème:6,props:[{type:`torche`,x:-60},{type:`torche`,x:220},{type:`cage`,x:70,qui:`kala`},{type:`cage`,x:150,qui:`terk`}]},acteurs:{tarzan:gh()},plans:[{d:3.8,cam:[100,44,340,100,44,250],a:{tarzan:{x:[-160,-60],face:1,anim:`marche`}},t:`La nuit est tombée. Clayton a enfermé des gorilles dans des cages.`,q:``},{d:3.6,cam:[100,40,220,100,40,160],a:{tarzan:{x:10,face:1,anim:`parle`}},t:`Il faut les libérer avant l'aube.`,q:`Tarzan`}]},clayton:{titre:`Face à Clayton`,décor:{thème:4,props:[{type:`torche`,x:230},{type:`torche`,x:-120}]},acteurs:{tarzan:gh(),clayton:{type:`clayton`}},plans:[{d:3.6,cam:[60,46,320,60,46,240],a:{clayton:{x:150,face:-1,anim:`debout`},tarzan:{x:-30,face:1,anim:`debout`}},t:`Le moment est venu : Tarzan affronte Clayton.`,q:``},{d:3.4,cam:[150,52,170,150,54,140],a:{clayton:{x:150,face:-1,anim:`parle`}},t:`Cette jungle sera à moi, petit sauvage !`,q:`Clayton`},{d:3.4,cam:[-30,46,170,-30,48,140],a:{tarzan:{x:-30,face:1,anim:`parle`}},t:`Laisse ma famille tranquille !`,q:`Tarzan`}]},bonus:{titre:`Clairière des croquis`,décor:{thème:1},acteurs:{tarzan:gh(),jane:{type:`jane`},terk:{type:`terk`}},plans:[{d:3.6,cam:[10,40,320,10,40,240],a:{jane:{x:-40,face:1,anim:`salue`},tarzan:{x:30,face:-1,anim:`debout`},terk:{x:100,face:-1,anim:`joie`}},t:`Les croquis de Jane ont tous été retrouvés : la clairière secrète s'ouvre !`,q:``},{d:3.4,cam:[-5,44,170,-5,46,140],a:{jane:{x:-40,face:1,anim:`parle`},tarzan:{x:30,face:-1,anim:`parle`}},t:`Mes dessins ! Tu les as tous rapportés. Merci, Tarzan.`,q:`Jane`}]},fin:{titre:`La jungle est à toi !`,décor:{thème:0},acteurs:{tarzan:gh(),kala:{type:`kala`},terk:{type:`terk`},tantor:{type:`tantor`},jane:{type:`jane`},porter:{type:`porter`}},plans:[{d:3.8,cam:[0,40,360,0,40,280],a:{tarzan:{x:0,face:1,anim:`victoire`},kala:{x:-70,face:1,anim:`salue`},terk:{x:70,face:-1,anim:`joie`}},t:`Clayton est vaincu. La jungle a retrouvé la paix.`,q:``},{d:3.8,cam:[30,44,400,30,44,330],a:{jane:{x:-120,face:1,anim:`salue`},porter:{x:-70,face:1,anim:`parle`},tarzan:{x:20,face:1,anim:`debout`},kala:{x:90,face:-1,anim:`poitrine`},tantor:{x:190,y:0,face:-1,anim:`trompe`}},t:`Tarzan est enfin chez lui, entre ses deux mondes, avec tous ses amis.`,q:``}]},secret:{titre:`Roi de la jungle`,décor:{thème:1},acteurs:{tarzan:gh({variante:`doré`}),kala:{type:`kala`},terk:{type:`terk`},jane:{type:`jane`},porter:{type:`porter`},tantor:{type:`tantor`}},plans:[{d:4,cam:[0,44,380,0,48,270],a:{tarzan:{x:0,face:1,anim:`victoire`},kala:{x:-80,face:1,anim:`joie`},terk:{x:70,face:-1,anim:`joie`},jane:{x:-150,face:1,anim:`salue`},porter:{x:130,face:-1,anim:`salue`},tantor:{x:210,face:-1,anim:`trompe`}},t:`Tu as tout trouvé : chaque lettre, chaque croquis, chaque cachette !`,q:``},{d:3.6,cam:[0,50,200,0,54,150],a:{tarzan:{x:0,face:1,anim:`victoire`}},t:`Tarzan, roi de la jungle à 100 % !`,q:``}]}},yh=[`jungle`,`singe`,`tantor`,`ruée`,`gorge`,`nage`,`marais`,`descente`,`jane`,`chasseurs`,`captifs`,`clayton`,`bonus`,`fin`,`secret`],bh=$p,xh=(e,t,n)=>e+(t-e)*n,Sh=e=>e*e*(3-2*e),Ch=(e,t)=>Array.isArray(e)?xh(e[0],e[1],t):e??0,wh=e=>{let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Th=(e,t={})=>new Pd({color:e,...t}),Eh={kala:{pelage:3814706,échelle:1},terk:{pelage:5592414,visage:8022624,échelle:.78}},Dh={court:3.6,marche:1.5},Oh={court:3.2,marche:1.6};function kh(){return{état:`debout`,statut:`jeu`,vx:0,vy:0,x:0,y:-44,t:0,face:1,sol:!0,slam:!1,ω:0,θ:0,pente:null,mortT:0,couteau:!1,lances:0,h:44,jeune:!1,inv:0,niv:0,anim:{saut:-999,atterri:-999,vAtterri:0,lancer:-999,typeLancer:`fruit`,touché:-999,impact:-999}}}function Ah(e){let t;try{if(t=new tu({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`}),!t.getContext())return null}catch{return null}t.setPixelRatio(1),t.outputColorSpace=Dr,t.toneMapping=4;let n=new Mo(40,16/9,5,4500),r=(()=>{let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,1,16,16,16);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,32,32);let r=new qu(e);return r.colorSpace=Dr,r})(),i=null,a=null,o=[],s=[],c=0,l=[],u=[];function d(){if(!i)return;let e=new Set([r,...Object.values(bh())]);i.traverse(t=>{t.isSkinnedMesh&&t.skeleton.dispose(),t.geometry&&t.geometry.dispose();let n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let t of n)t.map&&!e.has(t.map)&&t.map.dispose(),t.dispose()}),i=null}function f(e,n){let i=bh(),a=em[n.thème]||em[0],o=wh(n.thème*31+5);e.background=new G(a.fond),e.fog=new nu(a.brouillard,n.thème===5?.0011:8e-4);let s=new Qd(a.hémiCouleur??14217424,a.solCouleur??2765856,a.hémi??1.35);e.add(s);let c=new af(a.soleil,a.sol??2.1);c.position.set(-300,600,500),e.add(c);let d=new af(10475720,a.contre??.55);d.position.set(400,200,-300),e.add(d),t.toneMappingExposure=a.expo??1.25;for(let[t,r,i]of[[0,-1500,2400],[1,-900,1700]]){let o=Hf(a,t,n.thème*13+t*7),s=6e3;o.repeat.set(s/(i*2),1);let c=new K(new qo(s,i),new Wa({map:o,alphaTest:t?.4:0,fog:t>0,toneMapped:!1,depthWrite:t>0}));c.position.set(0,560+(t?100:0),r),e.add(c)}let f=Th(16777215,{map:i.écorce});for(let t=-1100;t<1100;t+=120+o()*100){let n=-150-o()*420,r=18+o()*28,i=1700,a=new K(qf(new Ed(r*.85,r*1.15,i,12,1,!0),r*6.3/110,i/110),f);a.position.set(t,i/2-150,n),e.add(a)}let[p,m]=n.sol||[-1500,1500],h=m-p,g=new K(qf(new qo(h,1100),h/110,10),Th(16777215,{map:i.mousse}));g.rotation.x=-Math.PI/2,g.position.set((p+m)/2,0,-150),e.add(g);let _=new K(qf(new qo(h,120),h/110,1),Th(16777215,{map:i.sentier}));if(_.rotation.x=-Math.PI/2,_.position.set((p+m)/2,.4,10),e.add(_),n.eau){let t=n.thème===5,r=new K(new qo(4e3,1100),new Pd({color:t?3889708:2787990,transparent:!0,opacity:t?.94:.85,depthWrite:!0}));r.rotation.x=-Math.PI/2,r.position.set(0,-8,-150),e.add(r);for(let n=0;n<40&&t;n++){let t=new K(new Td(8+o()*9,9),Th(4160053,{side:2}));t.rotation.x=-Math.PI/2,t.position.set(m+o()*600,-6.5,-60+o()*200),e.add(t)}}for(let t of n.props||[])if(t.type===`tente`){let n=Yp();n.position.set(t.x,0,-30),n.scale.setScalar(1.7),e.add(n)}else if(t.type===`torche`){let n=Xp(r);n.g.position.set(t.x,0,-40),e.add(n.g),l.push(n)}else if(t.type===`cage`){let n=qp(t.qui===`kala`?{pelage:3814706,échelle:.62}:{pelage:5592414,visage:8022624,échelle:.5});n.g.position.set(t.x,0,-20),n.g.scale.setScalar(1.3),e.add(n.g),u.push({c:n,k:t.x})}else if(t.type===`tronc`){let n=new K(qf(new Ed(11.5,11.5,t.w,14),t.w/110,1),Th(16777215,{map:i.écorce}));n.rotation.z=Math.PI/2,n.position.set(t.x,-7,20),e.add(n),u.push({l:n,x:t.x})}else if(t.type===`câble`){let n={x0:t.de[0],y0:-t.de[1],x1:t.vers[0],y1:-t.vers[1]};n.L=Math.hypot(n.x1-n.x0,n.y1-n.y0);let i=Jp(n,r);i.g.position.z=-10,e.add(i.g)}}function p(e,t,n){let r={id:e,spec:t,virt:0,dernierX:null,st:kh(),objet:null},i=e=>{n.add(e),r.objet=e};switch(t.type){case`tarzan`:case`jane`:case`porter`:case`clayton`:{let e=wp(!!t.enfant,t.type===`tarzan`?t.variante||null:t.type);r.H=e,i(e.racine),r.échelle=e.D.échelle*(t.échelle??1);break}case`kala`:case`terk`:case`gorille`:r.md=Up({...Eh[t.type]||Eh.kala,...t}),i(r.md.g);break;case`tantor`:r.él=Gp({échelle:1.1}),i(r.él.g),r.hauteur=62;break;case`animal`:r.an=um(t.nom),r.an.g.scale.setScalar(t.échelle??1),i(r.an.g);break;case`troupeau`:{let e=new Y;r.gnous=[];for(let t=0;t<6;t++){let n=fm();n.g.scale.setScalar(.95-t*.03),n.g.position.set(-t*95-t%2*25,0,(t%3-1)*46),e.add(n.g),r.gnous.push(n)}i(e);break}default:break}return r.objet&&(r.objet.visible=!1),r}function m(e){if(d(),l=[],u=[],a=vh[e],!a)return!1;i=new ru,f(i,a.décor),o=Object.entries(a.acteurs).map(([e,t])=>p(e,t,i));let t=0;return s=a.plans.map(e=>{let n={...e,début:t};return t+=e.d,n}),c=t,g(0),!0}function h(e){let t=0;for(;t<s.length-1&&e>=s[t].début+s[t].d;)t++;return t}function g(e){if(!i)return{plan:0,u:0,fini:!0};let r=Math.max(0,Math.min(c,e)),a=h(r),d=s[a],f=Math.min(1,(r-d.début)/d.d),p=r*60,[m,g,_,v,y,b,x=.2]=d.cam,S=Sh(f),C=xh(m,v,S),w=xh(g,y,S),T=xh(_,b,S);n.position.set(C+Math.sin(x)*T,w+T*.1+8,Math.cos(x)*T),n.lookAt(C,w,0);for(let e of o){let t=d.a[e.id];if(!t){e.objet.visible=!1,e.dernierX=null;continue}e.objet.visible=!0;let n=Ch(t.x,f),r=Ch(t.y,f),i=t.face??1,a=t.anim||`debout`;if(e.H){let o=e.st,s=e.H,c=Dh[a]??0;e.virt+=e.dernierX===null?0:Math.abs(n-e.dernierX)*(Oh[a]??1),o.t=Math.floor(p),o.x=e.virt,o.face=i,o.vx=c*i,o.vy=a===`saute`?Array.isArray(t.y)?(t.y[1]-t.y[0])/(d.d*60)*-1:-.2:0,o.état=a===`saute`?`air`:a===`marche`||a===`court`?`court`:a===`victoire`?`debout`:a,o.statut=a===`victoire`?`gagné`:`jeu`,o.sol=a!==`saute`,o.jeune=!!e.spec.enfant,o.h=e.spec.enfant?36:44,s.parle=+(a===`parle`),s.racine.scale.setScalar(e.échelle*(o.h/(e.spec.enfant?36:44))),s.racine.position.set(n,r,0),Lp(s,o,p)}else if(e.md)e.objet.position.set(n,r,0),e.objet.rotation.y=i>0?-.35:Math.PI+.35,Wp(e.md,a,p+e.id.length*11);else if(e.él){e.objet.position.set(n,(t.y??0)+(t.y===void 0?e.hauteur:0),0),e.objet.rotation.y=i>0?-.3:Math.PI+.3;let r=a===`trompe`?.5+.5*Math.sin(p*.09):0;Kp(e.él,p,{marche:a===`marche`,trompe:r})}else e.an?(e.objet.position.set(n,r,0),e.objet.rotation.y=i>0?-.35:Math.PI+.35,dm(e.an,{état:a===`charge`?`charge`:`rôde`,type:e.spec.nom,dir:i},p)):e.gnous&&(e.objet.position.set(n,r,0),e.objet.rotation.y=.2,e.gnous.forEach((e,t)=>e.pattes.forEach((e,n)=>{e.haut.rotation.z=Math.sin(p*.45+t*1.3+n*Math.PI)*.7,e.bas.rotation.z=.3})));e.dernierX=n}return l.forEach((e,t)=>Zp(e,p,t*3.1)),u.forEach(e=>{e.c&&Wp(e.c.captif,`assis`,p+e.k),e.l&&(e.l.position.y=-7+Math.sin(p/24+e.x)*1)}),t.render(i,n),{plan:a,u:f,fini:r>=c}}function _(e,r){t.setSize(e,r,!1),n.aspect=e/r,n.updateProjectionMatrix()}function v(){d(),r.dispose(),t.dispose()}return{charger:m,dessiner:g,taille:_,détruire:v,durée:()=>c,plans:()=>s}}var jh={fond:`#16361f`,bord:`#ffd24a`,texte:`#fff6d8`};function Mh({texte:e}){let[t,n]=(0,g.useState)(0);return(0,g.useEffect)(()=>{let t=setInterval(()=>n(n=>n>=e.length?(clearInterval(t),n):n+1),26);return()=>clearInterval(t)},[e]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`span`,{"aria-hidden":`true`,children:e.slice(0,t)}),(0,$.jsx)(`span`,{style:{position:`absolute`,left:-9999},children:e})]})}function Nh({id:e,kicker:t=``,auto:n=!1,onFin:r}){let i=(0,g.useRef)(null),a=(0,g.useRef)(null),o=(0,g.useRef)(null),s=(0,g.useRef)({t:0,dernier:0,pause:!1,fin:!1}),[c,l]=(0,g.useState)(0),[u,d]=(0,g.useState)(!1),[f,p]=(0,g.useState)(!1),[m,_]=(0,g.useState)(!0),v=vh[e],y=(0,g.useRef)(r);(0,g.useEffect)(()=>{y.current=r}),(0,g.useEffect)(()=>{Vm()},[]),(0,g.useEffect)(()=>{if(!v)return;let t=Ah(i.current);if(!t){p(!0);return}t.charger(e),o.current=t;let n=s.current;n.t=0,n.fin=!1,n.dernier=performance.now(),n.pause=!1;let r=()=>{let e=a.current?.clientWidth||640,n=Math.min(1.5,window.devicePixelRatio||1),r=Math.max(320,Math.min(960,Math.round(e*n)));t.taille(r,Math.round(r*9/16))},c=new ResizeObserver(r);c.observe(a.current),r();let u=0,f=e=>{u=requestAnimationFrame(f);let r=Math.min(.1,(e-n.dernier)/1e3);n.dernier=e,n.pause||(n.t+=r);let i=t.dessiner(n.t);l(e=>e===i.plan?e:i.plan),_(n.t<2.8),i.fini&&!n.fin&&(n.fin=!0,d(!0))};return u=requestAnimationFrame(f),ah(!0,{marais:3,captifs:4}[e]??0,{eau:!1}),()=>{cancelAnimationFrame(u),c.disconnect(),t.détruire(),o.current=null,ah(!1)}},[e,v]),(0,g.useEffect)(()=>{v?.plans[c]?.t&&Ym(`parle`)},[c,v]),(0,g.useEffect)(()=>{if(!u||!n)return;let e=setTimeout(()=>y.current?.(),1400);return()=>clearTimeout(e)},[u,n]);let b=()=>{let e=o.current,t=s.current;if(!e)return;let n=e.plans();c>=n.length-1?t.t=e.durée():t.t=n[c+1].début};if((0,g.useEffect)(()=>{let e=e=>{if(e.key===`Escape`)e.preventDefault(),y.current?.();else if(e.key===`Enter`||e.key===` `){if(e.target.tagName===`BUTTON`)return;e.preventDefault(),s.current.fin?y.current?.():b()}};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),!v)return null;let x=v.plans[Math.min(c,v.plans.length-1)],S=(e=!1)=>({minHeight:44,minWidth:130,padding:`0 16px`,border:`2px solid ${jh.bord}`,borderRadius:12,background:e?jh.bord:`rgba(22,54,31,.85)`,color:e?`#3a2410`:jh.bord,fontWeight:800,fontSize:15,cursor:`pointer`});return f?(0,$.jsxs)(`div`,{role:`dialog`,"aria-label":`Séquence : ${v.titre}`,style:{background:jh.fond,color:jh.texte,borderRadius:14,padding:18,textAlign:`center`,display:`grid`,gap:10},children:[(0,$.jsx)(`div`,{style:{fontSize:12,letterSpacing:4,opacity:.85},children:t}),(0,$.jsx)(`div`,{style:{fontFamily:`Georgia, serif`,fontStyle:`italic`,fontSize:28,fontWeight:700,color:jh.bord},children:v.titre}),v.plans.map((e,t)=>(0,$.jsxs)(`p`,{style:{margin:0},children:[e.q?(0,$.jsxs)(`strong`,{style:{color:jh.bord},children:[e.q,` : `]}):null,e.t]},t)),(0,$.jsx)(`div`,{children:(0,$.jsx)(`button`,{type:`button`,autoFocus:!0,onClick:()=>r?.(),style:S(!0),children:`Continuer`})})]}):(0,$.jsxs)(`div`,{ref:a,role:`dialog`,"aria-label":`Séquence : ${v.titre}`,style:{position:`relative`,width:`100%`,maxWidth:960,margin:`0 auto`,aspectRatio:`16 / 9`,borderRadius:14,overflow:`hidden`,background:`#000`,boxShadow:`0 8px 30px rgba(0,0,0,.35)`,lineHeight:1.4,...h},onPointerDown:()=>Vm(),children:[(0,$.jsx)(`canvas`,{ref:i,onClick:b,"aria-hidden":`true`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`,cursor:`pointer`}}),(0,$.jsx)(`div`,{style:{position:`absolute`,left:0,right:0,top:0,height:`12%`,background:`linear-gradient(#000c, #0000)`,pointerEvents:`none`}}),(0,$.jsx)(`div`,{style:{position:`absolute`,left:0,right:0,bottom:0,height:`38%`,background:`linear-gradient(#0000, #000b)`,pointerEvents:`none`}}),m&&(0,$.jsxs)(`div`,{style:{position:`absolute`,left:`4%`,top:`6%`,color:jh.texte,textShadow:`0 2px 8px #000`,pointerEvents:`none`,transition:`opacity .6s`},children:[(0,$.jsx)(`div`,{style:{fontSize:`clamp(10px, 1.8vw, 14px)`,letterSpacing:4,opacity:.9},children:t}),(0,$.jsx)(`div`,{style:{fontFamily:`Georgia, serif`,fontStyle:`italic`,fontWeight:700,fontSize:`clamp(20px, 4.6vw, 40px)`,color:jh.bord},children:v.titre})]}),(0,$.jsx)(`button`,{type:`button`,onClick:()=>r?.(),style:{...S(),position:`absolute`,right:`2.5%`,top:`4%`,minHeight:36,minWidth:0,padding:`0 12px`,fontSize:13},children:n?`Passer ▶▶`:`Fermer ✕`}),x?.t&&(0,$.jsxs)(`div`,{style:{position:`absolute`,left:`4%`,right:`4%`,bottom:`7%`,color:jh.texte,textAlign:`center`,textShadow:`0 2px 6px #000`,fontSize:`clamp(13px, 2.5vw, 21px)`,minHeight:`2.8em`},children:[x.q&&(0,$.jsx)(`div`,{style:{color:jh.bord,fontWeight:800,fontSize:`0.85em`,letterSpacing:2,textTransform:`uppercase`,marginBottom:2},children:x.q}),(0,$.jsx)(Mh,{texte:x.t},c)]}),(0,$.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,left:0,right:0,bottom:`2.5%`,display:`flex`,justifyContent:`center`,gap:6},children:v.plans.map((e,t)=>(0,$.jsx)(`span`,{style:{width:22,height:4,borderRadius:2,background:t<=c?jh.bord:`rgba(255,255,255,.35)`}},t))}),u&&!n&&(0,$.jsx)(`div`,{style:{position:`absolute`,inset:0,display:`grid`,placeItems:`center`,background:`rgba(0,0,0,.45)`},children:(0,$.jsx)(`button`,{type:`button`,autoFocus:!0,onClick:()=>r?.(),style:S(!0),children:`Terminer`})})]})}var Ph=`react-blocs-tarzan`,Fh=[[`terminé`,`Terminer le niveau`],[`lettres`,`Les 6 lettres T-A-R-Z-A-N`],[`croquis`,`Les 4 morceaux du croquis de Jane`],[`secrets`,`Tous les trous cachés ouverts`],[`pièces`,`90 % des pièces`]],Ih=[`jungle`,`singe`,`gorge`,`ruée`,`nage`,`chasseurs`,`clayton`,`bonus`],Lh=()=>({version:2,niveaux:{},succès:{},vus:{},apparence:`normal`});function Rh(e){if(!e||typeof e!=`object`)return Lh();let t={...Lh(),...e,version:2},n={};for(let[t,r]of Object.entries(e.niveaux||{})){let e=/^\d+$/.test(t)?Ih[Number(t)]:t;if(!e||!r||typeof r!=`object`)continue;let i=n[e];n[e]=i?{...i,...r,étoiles:Math.max(i.étoiles||0,r.étoiles||0),meilleur:Math.max(i.meilleur||0,r.meilleur||0),crit:{...i.crit||{},...r.crit||{}}}:r}return t.niveaux=n,t.vus={...Object.fromEntries(Object.entries(n).filter(([,e])=>(e.étoiles||0)>0).map(([e])=>[e,!0])),...e.vus||{}},t}var zh=e=>Fh.filter(([t])=>e?.crit?.[t]).length,Bh=e=>Math.round(100*zh(e)/Fh.length),Vh=e=>{let t=M.map(t=>e?.[t.id]);return Math.round(t.reduce((e,t)=>e+Bh(t),0)/t.length)},Hh=e=>M.every(t=>Bh(e?.[t.id])===100),Uh=e=>!!e?.crit?.lettres,Wh=(e,t)=>t===`fin`?(e?.niveaux?.clayton?.étoiles||0)>0:t===`secret`?!!e?.secret:Uh(e?.niveaux?.[t]),Gh=e=>Object.values(e||{}).some(e=>e.crit?.croquis);function Kh(e,t){let n=M[t];return n?n.bonus?Gh(e):(e?.[n.id]?.étoiles||0)>0||zh(e?.[n.id])>0?!0:t===0||(e?.[M[t-1].id]?.étoiles||0)>0:!1}var qh=[[`premier`,`🌴`,`Premier pas dans la jungle`,`Terminer un niveau`,e=>e.statut===`gagné`],[`mot`,`🔤`,`T-A-R-Z-A-N`,`Trouver les 6 lettres dans un niveau`,e=>e.nbLettres===6],[`croquis`,`🖼️`,`Carnet de Jane`,`Retrouver tous les croquis d'un niveau`,e=>e.croquisTot>0&&e.nbCroquis===e.croquisTot],[`intact`,`🛡️`,`Intouchable`,`Terminer un niveau sans perdre de vie`,e=>e.statut===`gagné`&&e.morts===0],[`chasseur`,`🥭`,`Lanceur de fruits`,`Vaincre 5 ennemis dans un niveau`,e=>e.ennemis>=5],[`bananes`,`🍌`,`Gros appétit`,`Ramasser 60 bananes dans un niveau`,e=>e.bananes>=60],[`parfait`,`🌟`,`Roi de la jungle`,`Obtenir 3 étoiles sur un niveau`,e=>e.statut===`gagné`&&e.étoiles===3],[`captifs`,`🦍`,`Libérateur`,`Libérer tous les captifs du camp de Clayton`,e=>e.statut===`gagné`&&e.niveauId===`captifs`],[`cent`,`💯`,`Légende à 100 %`,`Réussir tous les critères de tous les niveaux`,()=>!1]],Jh=M.filter(e=>!e.bonus).length;function Yh(e,t,n){let r=Rh(e),i=M[t.niveau]?.id;if(!i)return r;let a={...r.succès||{}},o=t.statut===`gagné`;for(let[e,,,,r]of qh)r({...t,niveauId:i})&&(a[e]=a[e]||n);let s=r.niveaux[i]||{},c={...s.crit||{}};if(o)for(let[e]of Fh)c[e]=c[e]||!!t.critères[e];let l={...r.niveaux,[i]:{...s,étoiles:Math.max(s.étoiles||0,o?t.étoiles:0),meilleur:Math.max(s.meilleur||0,t.score),temps:o?Math.min(s.temps||1/0,t.temps):s.temps,crit:c}},u={...r,version:2,pièces:t.pièces,parties:(r.parties||0)+1,meilleur:Math.max(r.meilleur||0,t.score),succès:a,niveaux:l,vus:{...r.vus,[i]:!0}};return Object.entries(l).filter(([e])=>!M.find(t=>t.id===e)?.bonus).reduce((e,[,t])=>e+(t.étoiles||0),0)>=Jh*3&&(u.succès.maître=u.succès.maître||n),Hh(l)&&(u.succès.cent=u.succès.cent||n,u.secret=!0),u}var Xh=`#2f8e3a`,Zh=`#ffd24a`;function Qh(){try{let e=localStorage.getItem(Ph);if(!e)return Lh();try{let t=JSON.parse(e);return t.version!==2&&!localStorage.getItem(`react-blocs-tarzan.v1`)&&localStorage.setItem(Ph+`.v1`,e),Rh(t)}catch{return localStorage.setItem(Ph+`.sauvegarde`,e),{...Lh(),avertissement:!0}}}catch{return Lh()}}var $h=e=>{try{localStorage.setItem(Ph,JSON.stringify(e))}catch{}},eg=[[`Facile`,`Plus de vies de santé, ennemis plus lents, conseils de Terk`],[`Moyen`,`Réglage standard, conseils de Terk`],[`Difficile`,`Moins de santé, ennemis plus rapides, pas de conseils`]],tg=[`linear-gradient(135deg,#1f6a3a,#58b86a)`,`linear-gradient(135deg,#a8501f,#f0a850)`,`linear-gradient(135deg,#3a2f66,#d4705a)`,`linear-gradient(135deg,#0b4f63,#3aa89c)`,`linear-gradient(135deg,#3a3a5a,#a87a5a)`,`linear-gradient(135deg,#3f5a2a,#a8b45a)`,`linear-gradient(135deg,#0e1430,#3a4a8a)`];function ng(){let{espace:s}=d(),c=i[l(s)],p=e(),{mode:m,basculer:h}=a(),[_,v]=r(),[y,b]=(0,g.useState)(Qh),[x,S]=(0,g.useState)({}),C=_.get(`niveau`),w=Math.max(0,Math.min(M.length-1,/^\d+$/.test(C||``)?parseInt(C,10)-1:Math.max(0,te(C||``)))),T=_.get(`jeu`)===`jungle`,E=vh[_.get(`cinema`)]?_.get(`cinema`):null,D=y.niveaux||{},O=y.diff??1,k=e=>Kh(D,e),A=M[w].id,j=T&&!E&&!y.sansCinéma&&!!vh[A]&&!y.vus?.[A]&&!x[A],ee=e=>{S(t=>({...t,[e]:!0})),b(t=>{let n={...t,vus:{...t.vus||{},[e]:!0}};return $h(n),n})},N=e=>b(t=>{let n={...t,sansCinéma:!e};return $h(n),n}),P=e=>{let t=M.findIndex(t=>t.id===e);return t<0?e===`fin`?`FIN`:`SECRET`:M[t].bonus?`NIVEAU BONUS`:`NIVEAU ${t+1}`},ne=e=>b(t=>{let n={...t,diff:e};return $h(n),n}),re=(0,g.useCallback)(e=>{b(t=>{let n=Yh(t,e,new Date().toISOString().slice(0,10));return $h(n),n})},[]),ie={background:p.surface,border:`1px solid ${p.border}`,borderRadius:16,padding:16,marginBottom:14},ae={fontFamily:n,fontSize:11.5,fontWeight:800,letterSpacing:`.1em`,textTransform:`uppercase`,color:p.textMuted,margin:`0 0 10px`},oe=Object.entries(D).filter(([e])=>!M.find(t=>t.id===e)?.bonus).reduce((e,[,t])=>e+(t.étoiles||0),0),se=[...qh.slice(0,7),[`maître`,`👑`,`Légende de la jungle`,`Obtenir les ${Jh*3} étoiles`],...qh.slice(7)],ce=Vh(D),le=e=>b(t=>{let n={...t,apparence:e};return $h(n),n}),ue=e=>v({jeu:`jungle`,niveau:String(e+1)}),F=()=>v({},{replace:!0});return(0,$.jsx)(`div`,{style:{background:p.bg,minHeight:`100dvh`,color:p.text,padding:`max(18px, env(safe-area-inset-top)) 16px 70px`},children:(0,$.jsxs)(`div`,{style:{maxWidth:880,margin:`0 auto`},children:[(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:8,marginBottom:10},children:[T||E?(0,$.jsxs)(`button`,{type:`button`,onClick:F,style:{display:`flex`,alignItems:`center`,gap:6,color:p.textMuted,fontSize:13,fontFamily:n,minHeight:36,background:`none`,border:`none`,cursor:`pointer`},children:[(0,$.jsx)(f,{nom:`fleche`,taille:13,style:{transform:`rotate(180deg)`}}),` Mes niveaux`]}):(0,$.jsxs)(o,{to:c.accueil,style:{display:`flex`,alignItems:`center`,gap:6,color:p.textMuted,fontSize:13,fontFamily:n,minHeight:36,textDecoration:`none`},children:[(0,$.jsx)(f,{nom:`fleche`,taille:13,style:{transform:`rotate(180deg)`}}),` Accueil`]}),(0,$.jsx)(u,{icon:m===`sombre`?`soleil`:`lune`,title:m===`sombre`?`Thème clair`:`Thème sombre`,onClick:h})]}),(0,$.jsxs)(`h1`,{style:{fontFamily:t,fontStyle:`italic`,fontWeight:500,fontSize:`clamp(28px, 6vw, 38px)`,margin:`0 0 12px`,lineHeight:1.1},children:[`🌴 `,E?`Tarzan · ${vh[E].titre}`:T?`Tarzan · ${M[w].nom}`:`Tarzan`]}),y.avertissement&&!T&&(0,$.jsxs)(`div`,{role:`alert`,style:{...ie,borderColor:`#d97706`,fontSize:13},children:[`Ta sauvegarde n'a pas pu être lue. Elle n'a pas été supprimée : une copie est conservée dans ce navigateur (clé « `,`react-blocs-tarzan`,`.sauvegarde »).`]}),E?(0,$.jsx)(Nh,{id:E,kicker:P(E),onFin:F},E):T&&j?(0,$.jsx)(Nh,{id:A,auto:!0,kicker:P(A),onFin:()=>ee(A)},`intro-`+A):T?(0,$.jsx)(hh,{niveau:w,diff:O,pièces0:y.pièces||0,apparence:y.secret?y.apparence:`normal`,aSuivant:w<M.length-1&&!M[w+1].bonus,meilleur:D[M[w].id],onFin:re,onSuivant:()=>ue(w+1),onMenu:F,onFinale:()=>v({cinema:`fin`})},w):(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{style:{...ie,display:`flex`,gap:16,flexWrap:`wrap`,alignItems:`center`},children:[(0,$.jsx)(`div`,{style:{width:52,height:52,borderRadius:26,background:Xh,display:`grid`,placeItems:`center`,fontSize:26},children:`🌴`}),(0,$.jsxs)(`div`,{style:{flex:`1 1 200px`},children:[(0,$.jsx)(`div`,{style:{fontFamily:n,fontWeight:800,fontSize:17},children:`Aventure dans la jungle`}),(0,$.jsxs)(`div`,{style:{color:p.textMuted,fontSize:13},children:[`Jeu d'action-plateforme en 2,5D inspiré du jeu PlayStation de 1999 : `,M.length-1,` niveaux, balance-toi de liane en liane, glisse sur les troncs et les tyroliennes, traverse les rivières sur le dos de Tantor, libère les captifs, lance des fruits (4 puissances), frappe au couteau, ramasse des pièces (100 = une vie), retrouve les lettres T-A-R-Z-A-N et les 4 morceaux du croquis de Jane pour débloquer le niveau bonus.`]}),(0,$.jsx)(`div`,{style:{color:p.textMuted,fontSize:12,marginTop:4},children:`Graphismes, personnages et sons 100 % originaux, dessinés et synthétisés dans le navigateur (aucun élément repris d'un jeu ou d'un film).`})]}),(0,$.jsxs)(`div`,{style:{textAlign:`right`,fontFamily:n,fontWeight:800,color:Xh,lineHeight:1.5},children:[`⭐ `,oe,`/`,Jh*3,(0,$.jsx)(`br`,{}),`🏆 `,Object.keys(y.succès||{}).length,`/`,se.length,(0,$.jsx)(`br`,{}),(0,$.jsxs)(`span`,{"data-testid":`total-pourcent`,children:[`✔ `,ce,` %`]})]})]}),(0,$.jsx)(`h2`,{style:ae,children:`Difficulté`}),(0,$.jsxs)(`div`,{style:{...ie,display:`flex`,gap:8,flexWrap:`wrap`,alignItems:`center`},role:`radiogroup`,"aria-label":`Difficulté`,children:[eg.map(([e],t)=>(0,$.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":O===t,onClick:()=>ne(t),style:{minHeight:40,padding:`0 16px`,borderRadius:12,border:`2px solid ${O===t?Xh:p.border}`,background:O===t?Xh:`transparent`,color:O===t?`#fff`:p.text,fontFamily:n,fontWeight:700,fontSize:14,cursor:`pointer`},children:e},e)),(0,$.jsx)(`span`,{style:{color:p.textMuted,fontSize:12.5,flex:`1 1 220px`},children:eg[O][1]})]}),(0,$.jsx)(`h2`,{style:ae,children:`Choisis un niveau`}),(0,$.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(240px, 1fr))`,gap:12,marginBottom:18},children:M.map((e,t)=>{let r=k(t),i=D[e.id]||{},a=i.étoiles||0,o=i.crit,s=Bh(i);return(0,$.jsxs)(`div`,{"data-niveau":e.id,style:{borderRadius:16,overflow:`hidden`,background:tg[e.thème],color:`#fff`,opacity:r?1:.6,boxShadow:`0 4px 14px rgba(0,0,0,.18)`},children:[(0,$.jsxs)(`button`,{type:`button`,disabled:!r,onClick:()=>ue(t),"aria-label":r?`Lancer le niveau ${t+1}, ${e.nom}`:e.bonus?`Niveau bonus verrouillé : retrouve les 4 morceaux du croquis dans un niveau`:`Niveau ${t+1} verrouillé : termine le niveau ${t} d'abord`,style:{all:`unset`,cursor:r?`pointer`:`not-allowed`,display:`block`,width:`100%`,boxSizing:`border-box`,padding:14},children:[(0,$.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,fontFamily:n,fontWeight:800,fontSize:16},children:[(0,$.jsxs)(`span`,{children:[r?``:`🔒 `,e.bonus?`★ `:`${t+1}. `,e.nom]}),(0,$.jsx)(`span`,{"aria-label":`${a} étoiles sur 3`,style:{letterSpacing:3},children:[1,2,3].map(e=>(0,$.jsx)(`span`,{style:{color:e<=a?Zh:`rgba(255,255,255,.4)`},children:`★`},e))})]}),(0,$.jsxs)(`div`,{style:{fontSize:13,marginTop:4,opacity:.95},children:[e.sous,e.jeune?` · Tarzan enfant`:``]}),(0,$.jsx)(`div`,{style:{fontSize:12,marginTop:6,opacity:.9},children:r?i.meilleur?`Record ${i.meilleur}${i.temps?` · ${Math.floor(i.temps/60)} s`:``}`:`Pas encore joué`:e.bonus?`Retrouve les 4 morceaux du croquis dans un niveau`:`Termine le niveau ${t} pour débloquer`}),r&&(0,$.jsx)(`div`,{role:`progressbar`,"aria-label":`Complétion du niveau : ${s} %`,"aria-valuenow":s,"aria-valuemin":0,"aria-valuemax":100,style:{marginTop:8,height:7,borderRadius:4,background:`rgba(0,0,0,.28)`,overflow:`hidden`},children:(0,$.jsx)(`div`,{style:{width:`${s}%`,height:`100%`,background:s===100?Zh:`#e8ffd0`}})})]}),r&&(0,$.jsxs)(`ul`,{style:{listStyle:`none`,margin:0,padding:`8px 14px 14px`,fontSize:12.5,lineHeight:1.7},children:[Fh.map(([e,t])=>(0,$.jsxs)(`li`,{style:{opacity:o?.[e]?1:.75},children:[o?.[e]?`★`:`☆`,` `,t]},e)),(0,$.jsxs)(`li`,{style:{fontWeight:800},children:[s===100?`💯`:`✔`,` `,s,` % du niveau`]})]})]},e.id)})}),(0,$.jsx)(`h2`,{style:ae,children:`Cinéma`}),(0,$.jsxs)(`div`,{style:ie,children:[(0,$.jsxs)(`label`,{style:{display:`flex`,gap:8,alignItems:`center`,fontSize:13.5,marginBottom:12},children:[(0,$.jsx)(`input`,{type:`checkbox`,checked:!y.sansCinéma,onChange:e=>N(e.target.checked),style:{accentColor:Xh,width:18,height:18}}),`Jouer la séquence animée avant chaque nouveau niveau`]}),(0,$.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(230px, 1fr))`,gap:10},children:yh.map(e=>{let t=Wh(y,e),r=M.find(t=>t.id===e),i=r?`Trouve les 6 lettres T-A-R-Z-A-N dans « ${r.nom} »`:e===`fin`?`Termine « Face à Clayton »`:`Réussis le jeu à 100 %`;return(0,$.jsxs)(`button`,{type:`button`,disabled:!t,"data-sequence":e,onClick:()=>v({cinema:e}),"aria-label":t?`Regarder la séquence ${vh[e].titre}`:`Séquence verrouillée : ${i}`,style:{textAlign:`left`,padding:12,borderRadius:12,border:`1px solid ${p.border}`,background:t?`transparent`:p.surface,color:p.text,opacity:t?1:.55,cursor:t?`pointer`:`not-allowed`,minHeight:64},children:[(0,$.jsxs)(`div`,{style:{fontFamily:n,fontWeight:800,fontSize:14},children:[t?`▶ `:`🔒 `,vh[e].titre]}),(0,$.jsx)(`div`,{style:{fontSize:12,color:p.textMuted,marginTop:2},children:t?P(e):i})]},e)})})]}),y.secret&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`h2`,{style:ae,children:`Récompense secrète`}),(0,$.jsxs)(`div`,{style:{...ie,display:`flex`,gap:14,alignItems:`center`,flexWrap:`wrap`,borderColor:Zh},children:[(0,$.jsx)(`div`,{style:{fontSize:34},"aria-hidden":`true`,children:`🏅`}),(0,$.jsxs)(`div`,{style:{flex:`1 1 220px`},children:[(0,$.jsx)(`strong`,{children:`Tu as réussi le jeu à 100 % !`}),(0,$.jsx)(`div`,{style:{color:p.textMuted,fontSize:13},children:`Tarzan peut désormais porter son costume doré dans tous les niveaux.`})]}),(0,$.jsx)(`div`,{role:`radiogroup`,"aria-label":`Apparence de Tarzan`,style:{display:`flex`,gap:8},children:[[`normal`,`Tarzan`],[`doré`,`Tarzan doré`]].map(([e,t])=>(0,$.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":(y.apparence||`normal`)===e,onClick:()=>le(e),style:{minHeight:40,padding:`0 14px`,borderRadius:12,border:`2px solid ${(y.apparence||`normal`)===e?Zh:p.border}`,background:(y.apparence||`normal`)===e?Zh:`transparent`,color:(y.apparence||`normal`)===e?`#3a2410`:p.text,fontFamily:`'Space Grotesk', 'Segoe UI', sans-serif`,fontWeight:700,fontSize:14,cursor:`pointer`},children:t},e))})]})]}),(0,$.jsx)(`h2`,{style:ae,children:`Commandes`}),(0,$.jsxs)(`div`,{style:{...ie,fontSize:13.5,lineHeight:1.8},children:[(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`strong`,{children:`Clavier`}),` : ← → (ou Q/D) courir · Espace sauter (maintiens pour sauter plus haut) · X lancer un fruit (avec le couteau, frappe l'ennemi collé à toi) · ↓ + X au sol : lancer tendu · ↓ en l'air : plongeon · ↓ sur une branche : descendre · P pause · F grand écran · M son`]}),(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`strong`,{children:`Tactile`}),` : croix gauche/droite, A sauter, B lancer, ↓ plongeon · `,(0,$.jsx)(`strong`,{children:`Manette`}),` : stick ou croix, A sauter, X lancer, bas plongeon, Start pause`]}),(0,$.jsx)(`div`,{style:{color:p.textMuted},children:`Saute vers une liane pour t'y accrocher, penche-toi dans le sens du balancier pour prendre de l'élan, puis Espace pour lâcher. Casse les caisses d'un plongeon ou d'un fruit. Les fruits changent de couleur selon leur puissance : vert, jaune, orange puis violet.`})]}),(0,$.jsx)(`h2`,{style:ae,children:`Succès`}),(0,$.jsx)(`div`,{style:ie,children:se.map(([e,t,n,r],i)=>{let a=y.succès?.[e];return(0,$.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`,padding:`9px 0`,borderBottom:i<se.length-1?`1px solid ${p.border}`:`none`,opacity:a?1:.5},children:[(0,$.jsx)(`span`,{style:{fontSize:24,width:32,textAlign:`center`,filter:a?`none`:`grayscale(1)`},children:t}),(0,$.jsxs)(`span`,{style:{flex:1},children:[(0,$.jsx)(`strong`,{style:{fontSize:14.5},children:n}),(0,$.jsx)(`br`,{}),(0,$.jsx)(`span`,{style:{color:p.textMuted,fontSize:13},children:r})]}),(0,$.jsx)(`span`,{style:{fontSize:12,color:Xh,fontWeight:700},children:a?`✓ ${a}`:`🔒`})]},e)})})]})]})})}export{ng as default};