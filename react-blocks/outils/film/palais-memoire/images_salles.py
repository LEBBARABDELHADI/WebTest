# tableaux accrochés : à gauche les rappels (IM), à droite le décor (DROITE, travée 1 = tableau où plonge la caméra)
def b(ks):
    for k in ks.split('/'):
        try: image(k); return k
        except FileNotFoundError: pass
    raise FileNotFoundError(ks)
def q(ks,cx=.5,cy=.5,zz=1.): return (b(ks),z(cx,cy,zz))
IM={
 'qa1':q('couture',.5,.5,1.05),'qa2':q('jeanne',.62,.42,1.25),'qa3':q('f1_titien',.5,.10,1.05),'qa4':q('henri4',.5,.30,1.2),'qa5':q('rigaud',.5,.28,1.35),
 'qb1':q('bastille',.46,.58,1.2),'qb2':q('s_ddhc',.5,.5,1.05),'qb3':q('lc_federation',.46,.46,1.2),'qb4':q('cl_rouget',.5,.52,1.1),'qb5':q('mort_louis16',.46,.44,1.3),'qb6':q('us_drapeau',.5,.25,1.),
 'qc1':q('sacre',.5,.58,1.3),'qc2':q('rk_waterloo',.5,.5,1.15),'qc3':q('liberte',.55,.02,1.12),'qc4':q('ai_affranchi',.5,.06,1.),'qc5':q('napoleon3',.5,.05,1.05),'qc6':q('sedan',.5,.5,1.24),
 'qd1':q('ecole',.48,.44,1.1),'qd2':q('na_presse1',.45,.40,1.2),'qd3':q('ai_marteleur',.5,.03,1.),'qd4':q('tour1889',.5,.22,1.),'qd5':q('ai_jatte',.56,.5,1.1),'qd6':q('na_garin',.5,.06,1.),'qd7':q('s_laicite',.5,.5,1.05),
 'qe1':q('armistice_a',.5,.5,1.1),'qe2':q('lc_glaces',.5,.5,1.15),'qe3':q('na_dg44',.5,.86,1.9),'qe4':q('us_omaha9',.48,.5,1.05),'qe5':q('champs1944',.5,.48,1.2),'qe6':q('s_urne',.5,.5,1.05),'qe7':q('nd_luce',.5,.14,1.),
 'qf1':q('outremer',.5,.5,1.1),'qf2':q('na_dg5',.5,.42,1.1),'qf3':q('rk_marianne',.5,.25,1.42),'qf4':q('rep5_dg',.48,.44,1.2),'qf5':q('na_cohn1',.6,.04,1.1),
 'qg1':q('na_giscard2',.4,.05,1.05),'qg2':q('na_veil',.5,.40,1.15),'qg3':q('na_guillotine1',.5,.42,1.1),'qg4':q('cl_carpeaux',.5,.30,1.4),'qg5':q('classe04/ecole',.5,.5,1.1),'qg6':q('s_anneaux',.5,.5,1.05),'qg7':q('liberte',.62,.0,1.45),
 'qh1':q('na_schuman',.38,.42,1.35),'qh2':q('na_rome',.5,.52,1.15),'qh3':q('s_union',.5,.5,1.05),'qh4':q('s_euro',.5,.5,1.05),'qh5':q('s_cercle',.5,.5,1.05),
 'qi1':q('curie_buste',.5,.38,1.1),'qi2':q('na_yourcenar',.5,.16,1.1),'qi3':q('garnier/na_garnier2',.5,.45,1.1),'qi4':q('s_goncourt',.5,.5,1.),
 'qj1':q('muguet/cl_muguet',.5,.45,1.1),'qj2':q('na_strasbourg',.5,.42,1.7),'qj3':q('ai_captif',.5,.24,1.1),'qj4':q('na_moustaki2',.5,.06,1.05),'qj5':q('na_flamme',.5,.5,1.1),'qj6':q('reims',.5,.45,1.05),
}
DROITE={
 'I':[q('chambord'),q('couture'),q('michel_b'),q('henri4_paris'),q('louis14_rhin'),q('versailles'),q('voltaire_l',.5,.42,1.1)],
 'II':[q('jeudepaume'),q('bastille',.5,.58,1.15),q('etatsgen'),q('marat',.5,.5,1.1),q('valmy'),q('arcole',.5,.06,1.05),q('louis16',.47,.41,1.55)],
 'III':[q('austerlitz'),q('napo_etude',.5,.05,1.05),q('friedland'),q('juillet1830'),q('barricade1848'),q('hugo_l',.5,.30,1.1),q('dernier_grenadier')],
 'IV':[q('gambetta',.5,.10,1.05),q('siege1870',.5,.44,1.1),q('glaneuses'),q('ecolieres'),q('expo'),q('angelus'),q('ruehavre'),q('seine_monet')],
 'V':[q('verdun_v'),q('na_flamme3',.5,.5,1.1),q('clemenceau',.5,.06,1.05),q('na_obus'),q('petain_l',.5,.4,1.1),q('degaulle43',.5,.36,1.1),q('na_dg44',.5,.72,1.2),q('normandie_c')],
 'VI':[q('na_indochine'),q('us_elysee',.5,.45,1.1),q('na_dg1',.5,.42,1.1),q('na_pompidou'),q('na_giscard',.5,.4,1.1),q('na_mitterrand',.5,.4,1.1),q('na_dg',.5,.33,1.1)],
 'VII':[q('na_classe'),q('na_pilule'),q('na_veil',.5,.42,1.1),q('ai_enfant',.5,.20,1.05),q('ecole'),q('merdeglace'),q('w_traite'),q('liberte',.5,.02,1.1)],
 'VIII':[q('na_ceca',.2,.3,1.12),q('na_schuman',.38,.42,1.35),q('na_rome'),q('na_rome2'),q('na_rome3'),q('na_strasbourg',.5,.42,1.7),q('na_sdn')],
 'IX':[q('na_curielabo'),q('curie_buste',.5,.4,1.05),q('na_baker',.5,.05,1.05),q('na_makeba',.5,.52,1.1),q('na_moustaki',.5,.4,1.1),q('na_casares'),q('na_piaf',.5,.4,1.1)],
 'X':[q('clichy'),q('na_ronde16',.5,.5,1.05),q('na_tour'),q('ai_rameurs'),q('chambord'),q('na_jo24'),q('ai_repas'),q('vendange')],
}
LUM={'V':dict(brume=.03),'VI':dict(brume=.02)}
# la grande frise : quatorze dates à gauche, et le palais entier à droite
FRISE=[('couture','476','le Moyen Âge',.5,.5,1.05),('f1_titien','1492','l’Ancien Régime',.5,.10,1.05),('bastille','1789','la Révolution',.46,.58,1.2),('lc_aout10','1792','la Première République',.5,.5,1.1),('sacre','1804','le Premier Empire',.5,.58,1.3),('louis18/rk_louis18','1814','la Restauration',.5,.24,1.25),('liberte','1830','la Monarchie de Juillet',.55,.02,1.12),('lamartine/rep1848','1848','la Deuxième République',.5,.5,1.05),('napoleon3','1852','le Second Empire',.5,.05,1.05),('gambetta2/gambetta','1870','la Troisième République',.5,.10,1.05),('na_petain','1940','le régime de Vichy',.42,.45,1.2),('na_dg44','1944','le Gouvernement provisoire',.5,.72,1.2),('us_elysee','1946','la Quatrième République',.5,.45,1.1),('rep5_dg','1958','la Cinquième République',.48,.44,1.2)]
FRISE_D=['rk_waterloo','chambord','jeanne','versailles',('tour1889',.5,.22,1.),('na_schuman',.2,.42,1.35),'curie_buste','ai_nympheas','na_veil',('na_baker',.5,.05,1.05),'na_rome',('ai_enfant',.5,.20,1.05),('hugo_l',.5,.30,1.1),('rk_marianne',.5,.25,1.42)]
