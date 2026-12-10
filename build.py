#!/usr/bin/env python3
"""Génère le site multi-pages KPC : python3 build.py"""
import os, re, html
D = os.path.dirname(os.path.abspath(__file__)) + '/'
PHONE, TEL, WA = '+226 76 32 19 92', '+22676321992', '22676321992'
ADDR = '07 BP 5577 Ouagadougou 07<br>Secteur 52, Parcelle 02, Lot 04<br>Burkina Faso'
IFU, RCCM = '00199355L', 'BF-OUA-01-2023-B13-03821'
EMAIL = ''    # à renseigner : adresse e-mail de KPC
ACCOUNT = ''  # à renseigner : numéro de compte (affiché avec l'IFU et dans Contact)

S = [
 dict(id='achat-expedition', nav='Achat & expédition de marchandises', short='Achat & expédition', photo='achat',
  lead="Nous achetons auprès de fournisseurs du monde entier et organisons l'acheminement de vos marchandises jusqu'au lieu de livraison de votre choix.",
  p=["Vous savez ce dont vous avez besoin ; nous trouvons qui le vend, au juste prix, et nous l'achetons. KPC travaille avec des fournisseurs de plusieurs régions du monde et vous évite les démarches à distance.",
     "Une fois la marchandise achetée, nous organisons son transport par voie maritime, aérienne ou routière selon vos délais, puis son suivi jusqu'à la livraison, là où vous le souhaitez."],
  pts=['Recherche et sélection de fournisseurs','Achat pour votre compte','Transport maritime, aérien et routier',"Suivi jusqu'à la livraison"],
  who=['Commerçants et revendeurs','Entreprises et chantiers','Particuliers avec un besoin précis']),
 dict(id='vehicules-industrie', nav='Véhicules & équipements industriels', short='Véhicules & industrie', photo='vehicules',
  lead="Vente de véhicules et d'équipements industriels, sourcés selon votre besoin et livrés où vous le souhaitez.",
  p=["Véhicules utilitaires, engins, machines : nous sourçons le matériel adapté à votre activité auprès de fournisseurs internationaux et vous le proposons clé en main.",
     "Dites-nous l'usage, le budget et les délais ; nous revenons vers vous avec des options concrètes et nous organisons l'acheminement jusqu'à votre site."],
  pts=['Véhicules et engins','Équipements industriels','Sourcing auprès de fournisseurs internationaux',"Livraison jusqu'à votre site"],
  who=['Entreprises de transport et de BTP','Industriels et unités de production','Flottes professionnelles']),
 dict(id='equipements-miniers', nav='Équipements miniers', short='Équipements miniers', photo='mines',
  lead="Fourniture d'équipements pour le secteur minier, avec un approvisionnement fiable vers vos sites d'exploitation.",
  p=["Les sites miniers ont besoin de matériel adapté et disponible à temps. Nous sourçons équipements, pièces et consommables et organisons leur transport jusqu'à votre site.",
     "Nous répondons à vos cahiers de charges et assurons un approvisionnement régulier pour une exploitation sans arrêt."],
  pts=["Matériel pour sites d'exploitation",'Pièces et consommables','Approvisionnement régulier pour assurer la continuité de l\'exploitation (une exploitation sans arrêt)','Réponse à vos cahiers de charges'],
  who=['Sociétés minières','Sous-traitants et prestataires de sites','Exploitations artisanales structurées']),
 dict(id='accessoires-techniques', nav='Accessoires techniques', short='Accessoires techniques', photo='accessoires',
  lead="Fourniture d'accessoires pour techniciens et professionnels : le bon matériel, au bon moment.",
  p=["Outillage, pièces, accessoires et consommables : nous fournissons ce dont les techniciens ont besoin au quotidien, en petites et grandes quantités.",
     "Si la référence n'est pas disponible localement, nous la faisons venir pour vous."],
  pts=['Accessoires et pièces techniques','Outillage et consommables','Approvisionnement sur demande'],
  who=['Techniciens et artisans','Ateliers et garages','Services de maintenance']),
 dict(id='informatique-electronique', nav='Informatique & électronique', short='Informatique & électronique', photo='informatique',
  lead="Fourniture d'équipements informatiques et électroniques pour les entreprises, les institutions et les particuliers.",
  p=["Ordinateurs, serveurs, équipements réseau, matériel électronique : nous fournissons le matériel dont votre organisation a besoin, au meilleur rapport qualité-prix.",
     "Nous prenons en charge l'achat et l'acheminement ; vous recevez un matériel conforme à votre demande."],
  pts=['Ordinateurs, serveurs et réseaux','Équipements électroniques','Pour entreprises, institutions et particuliers'],
  who=['Entreprises et administrations','Écoles et institutions','Revendeurs informatiques']),
 dict(id='conseil-strategie', nav='Conseil achats & stratégie commerciale', short='Conseil & stratégie', photo='conseil',
  lead="Nous vous aidons à acheter mieux et à structurer votre développement commercial.",
  p=["Importer demande de la méthode : choisir le bon fournisseur, comparer, négocier, sécuriser. Nous partageons notre expérience pour vous faire gagner du temps et éviter les erreurs coûteuses.",
     "Nous vous accompagnons aussi dans la construction de votre stratégie commerciale, de la définition de l'offre à l'approvisionnement."],
  pts=['Mieux acheter','Négocier et sécuriser vos achats','Construire votre stratégie commerciale'],
  who=['Entrepreneurs qui se lancent','Commerçants qui veulent importer','PME en développement']),
 dict(id='import-export', nav='Import-Export', short='Import-Export', photo='import-export',
  lead="Nous importons de partout dans le monde et livrons où vous le souhaitez, et nous accompagnons aussi vos opérations d'export.",
  p=["L'importation est le cœur de métier de KPC : nous faisons venir chez vous les marchandises que vous demandez, d'où qu'elles soient produites.",
     "Nous coordonnons la logistique de bout en bout et pouvons aussi vous accompagner pour vos opérations d'exportation."],
  pts=['Importation depuis le monde entier','Coordination logistique de bout en bout',"Opérations d'exportation"],
  who=['Importateurs et grossistes','Exportateurs de produits locaux','Entreprises avec un flux régulier']),
]
S.insert(0,S.pop([x['id'] for x in S].index('import-export')))
STEPS=[('Votre demande',"Vous nous décrivez votre besoin : produit, quantité, délai."),('Sourcing & devis',"Nous cherchons les fournisseurs et vous envoyons une offre claire."),('Achat & transport',"Après validation, nous achetons et organisons l'expédition."),('Livraison',"La marchandise arrive au lieu de livraison souhaité ; nous suivons jusqu'à la remise.")]

def nav(active):
    a=lambda k:' active' if active==k else ''
    sv=''.join(f'<a class="{"active" if active==s["id"] else ""}" href="{s["id"]}.html"><em>{i+1:02d}</em>{html.escape(s["nav"])}</a>' for i,s in enumerate(S))
    svc_active=' active' if (active=='services' or active in [s['id'] for s in S]) else ''
    return f'''<header class="site-nav"><div class="nav-in">
<a class="logo" href="index.html" aria-label="KPC, accueil"><img src="media/logo.png" alt="KPC General Trading"><span class="lt"><b>KPC</b><small>Import-Export Commerce Général</small></span></a>
<button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="navLinks"><i></i><i></i></button>
<nav class="links" id="navLinks" aria-label="Navigation principale">
<a class="{a('home').strip()}" href="index.html">Accueil</a>
<a class="{a('a-propos').strip()}" href="a-propos.html">À propos</a>
<div class="dd"><a class="dd-t{svc_active}" href="services.html">Services <i></i></a><div class="dd-m"><a class="all" href="services.html">Tous nos services</a>{sv}</div></div>
<a class="{a('contact').strip()}" href="contact.html">Contact</a>
<a class="btn nav-cta{a('devis')}" href="contact.html#devis">Demander un devis</a>
</nav></div></header>'''

FOOT=f'''<footer class="foot"><div class="wrap"><div class="foot-grid">
<div><a class="logo" href="index.html"><img src="media/logo.png" alt="KPC General Trading"></a><p>Nous achetons dans le monde entier et livrons où vous le souhaitez.</p></div>
<div><h4>Navigation</h4><ul><li><a href="index.html">Accueil</a></li><li><a href="a-propos.html">À propos</a></li><li><a href="services.html">Services</a></li><li><a href="contact.html">Contact &amp; devis</a></li></ul></div>
<div><h4>Services</h4><ul>{''.join(f'<li><a href="{s["id"]}.html">{html.escape(s["short"])}</a></li>' for s in S)}</ul></div>
<div><h4>Contact</h4><ul><li><a href="tel:{TEL}">{PHONE}</a></li><li><a href="https://wa.me/{WA}" target="_blank" rel="noopener">WhatsApp</a></li><li>{ADDR}</li></ul></div>
</div><div class="legal"><span>© 2026 KPC Import-Export / Commerce Général – SARL – IFU {IFU}{(' – N° de compte '+ACCOUNT) if ACCOUNT else ''} – RCCM {RCCM}</span><span>KPC Import-Export</span></div></div></footer>'''

def head(title,desc):
    return f'''<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}"><meta name="theme-color" content="#040b1f">
<link rel="icon" href="media/logo.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">'''

def hero(img,crumbs,h1,lead,cta='',short=False):
    cr=' <span>/</span> '.join(f'<a href="{u}">{t}</a>' if u else t for t,u in crumbs)
    return f'''<section class="hero{' short' if short else ''}" ><div class="bg" style="background-image:url(media/{img}.jpg)"></div><div class="wrap">
<div class="crumbs">{cr}</div><h1>{h1}</h1>{f'<p class="lead">{lead}</p>' if lead else ''}{f'<div class="cta">{cta}</div>' if cta else ''}</div></section>'''

BAND='''<section class="band"><div class="wrap rv"><h2>Un besoin ? Parlons-en.</h2><p>Décrivez-nous ce que vous cherchez, nous revenons vers vous avec une proposition.</p><div class="cta"><a class="btn" href="contact.html#devis">Demander un devis</a><a class="btn ghost" href="https://wa.me/'''+WA+'''" target="_blank" rel="noopener">Écrire sur WhatsApp</a></div></div></section>'''

MARQ='<div class="marq" aria-hidden="true"><div>'+''.join('<span>Asie</span><span>Europe</span><span>Moyen-Orient</span><span>Amériques</span><span>Afrique de l\'Ouest</span><span>Partout</span>' for _ in range(4))+'</div></div>'
ROUTE='''<div class="route rv"><svg viewBox="0 0 1000 200" role="img" aria-label="Route de la marchandise du fournisseur au lieu de livraison souhaité"><path id="rp" class="path" d="M40 150 C 220 20, 420 20, 560 110 S 820 170, 940 70"/><path class="glow" pathLength="1" d="M40 150 C 220 20, 420 20, 560 110 S 820 170, 940 70"/>
<circle class="pt" cx="40" cy="150" r="7"/><text x="40" y="182" text-anchor="start">Fournisseur</text><circle class="pt" cx="560" cy="110" r="7"/><text x="560" y="142" text-anchor="middle">Port de la côte</text>
<circle class="pt d" cx="940" cy="70" r="7"/><circle class="pulse" cx="940" cy="70" r="7"/><text x="940" y="46" text-anchor="end">Lieu de livraison souhaité</text>
<g class="mover"><circle r="6" fill="#fff"><animateMotion dur="5s" repeatCount="indefinite" begin="0.3s"><mpath href="#rp"/></animateMotion></circle></g></svg></div>'''
STATS='<div class="stats"><div class="stat rv"><b data-to="8">0</b><span>domaines d\'activité</span></div><div class="stat rv"><b data-to="5">0</b><span>continents de sourcing</span></div><div class="stat rv"><b data-to="1">0</b><span>interlocuteur unique</span></div></div>'
def page(active,title,desc,body):
    return head(title,desc)+f'</head><body class="page">{nav(active)}<main>{body}</main>{MARQ if active!="contact" else ""}{BAND if active!="contact" else ""}{FOOT}<script src="assets/site.js"></script></body></html>'

def form(volet=''):
    opts=''.join(f'<option{" selected" if s["nav"]==volet else ""}>{html.escape(s["nav"])}</option>' for s in S)
    return f'''<form class="quote" data-volet="{html.escape(volet)}"><input name="nom" placeholder="Votre nom" required><input name="societe" placeholder="Société (facultatif)">
<select name="volet"><option>Autre / je ne sais pas encore</option>{opts}</select><textarea name="message" placeholder="Décrivez votre besoin : produit, quantité, délai…" required></textarea>
<button class="btn" type="submit">Envoyer sur WhatsApp</button><p class="note">Le message s'ouvre dans WhatsApp, prêt à être envoyé à KPC.</p></form>'''

def w(name,txt):
    txt=re.sub(r'<p class="kicker[^>]*>.*?</p>','',txt)
    open(D+name,'w',encoding='utf-8').write(txt)

# ── accueil (cinématique) ──
SL=[('mer','Des mers du monde'),('port','Aux grands ports'),('achat','Du quai au camion'),('route','Jusqu\'à destination')]
slides=''.join(f'<div class="sl{" on" if i==0 else ""}"><div class="ph" style="background-image:url(media/{p}.jpg)"></div></div>' for i,(p,_) in enumerate(SL))
ghost=''.join(f'<b{" class=on" if i==0 else ""}>{t}</b>' for i,(_,t) in enumerate(SL))
bar=''.join(f'<button{" class=on" if i==0 else ""} data-i="{i}"><i></i>{t}</button>' for i,(_,t) in enumerate(SL))
VOY=[('mer','Chaque conteneur a sa route.',"Le navire quitte son port d'origine et fait cap vers l'Afrique de l'Ouest, avec vos marchandises à bord."),('port','Direction les ports de la côte.',"Les marchandises arrivent au port, sont déchargées puis repartent vers l'intérieur des terres."),('achat','Du quai au camion.',"Les conteneurs sont déchargés du navire, puis chargés sur les camions qui prennent la route."),('route','Jusqu\'à votre porte.',"Le dernier tronçon se fait par la route, jusqu'au lieu de livraison que vous avez choisi.")]
voy=''.join(f'<div class="vp rv" style="--d:{(i%2)*.1}s"><div class="im" style="background-image:url(media/{p}.jpg)"></div><div class="tx"><h3>{t}</h3><p>{d}</p></div></div>' for i,(p,t,d) in enumerate(VOY))
hcards=''.join(f'<a class="scard rv" style="--d:{(i%3)*.08}s" href="{s["id"]}.html"><div class="im" style="background-image:url(media/{s["photo"]}.jpg)"></div><div class="tx"><h3>{html.escape(s["nav"])}</h3><p>{html.escape(s["lead"])}</p><span class="more">Découvrir</span></div></a>' for i,s in enumerate(S))
body=f'''<section class="cine"><div class="slides">{slides}</div><div class="wrap cine-in"><h1>On importe partout. <em>On livre où vous souhaitez.</em></h1><p class="lead">KPC Import-Export achète vos marchandises dans le monde entier, les expédie et les livre où vous le souhaitez.</p><div class="cta"><a class="btn" href="contact.html#devis">Demander un devis</a><a class="btn ghost" href="services.html">Nos services</a></div></div><div class="ghost-t" aria-hidden="true">{ghost}</div><div class="cine-bar">{bar}</div></section>
<section class="pano"><div class="pbg" style="background-image:url(media/depot.jpg)"></div><div class="wrap"><h2 class="rv">Un seul partenaire, <em>du fournisseur à votre porte.</em></h2>{STATS}</div></section>
<section class="sec"><div class="wrap"><h2 class="rv">Le voyage de votre marchandise.</h2><div class="voy">{voy}</div></div></section>
<section class="sec alt"><div class="wrap"><h2 class="rv">Domaines d'expertise.</h2><div class="cards">{hcards}</div></div></section>
<section class="sec"><div class="wrap"><h2 class="rv">De la demande à la livraison.</h2><div class="steps">{''.join(f'<div class="step rv" style="--d:{k*.08}s"><h3>{a}</h3><p>{b}</p></div>' for k,(a,b) in enumerate(STEPS))}</div>{ROUTE}</div></section>'''
w('index.html',page('home','KPC Import-Export Commerce Général','KPC Import-Export / Commerce Général : achat, expédition et fourniture d\'équipements du monde entier, livrés où vous le souhaitez.',body))

# ── à propos ──
objet=['Achat et expédition de marchandises','Vente de véhicules et d\'équipements industriels','Fourniture d\'équipements miniers','Fourniture d\'accessoires techniques','Équipements informatiques et électroniques','Conseils achats et stratégie commerciale','Import-Export','Divers']
body=hero('depot',[('Accueil','index.html'),('À propos',None)],'Un pont commercial entre <em>le monde</em> et vous.',"",'<a class="btn" href="services.html">Nos services</a><a class="btn ghost" href="contact.html">Nous contacter</a>',True)
body+=f'''<section class="sec"><div class="wrap grid2"><div class="rv"><p class="kicker">Qui sommes-nous</p><h2>On importe partout, on livre où vous souhaitez.</h2>
<p class="t">KPC achète des marchandises auprès de fournisseurs du monde entier et les livre où vous le souhaitez. Notre rôle : vous éviter la complexité de l'import et vous livrer ce dont vous avez besoin.</p>
<p class="t">De l'équipement minier au matériel informatique, en passant par les véhicules et l'outillage, nous couvrons les besoins des entreprises, des institutions et des professionnels.</p>
<ul class="points"><li>Un interlocuteur unique, de l'achat à la livraison</li><li>Sourcing auprès de fournisseurs internationaux</li><li>Conseil pour mieux acheter et sécuriser vos opérations</li></ul></div>
<aside class="card aside"><h3>Informations légales</h3><dl class="facts"><dt>Forme</dt><dd>SARL</dd><dt>IFU</dt><dd>{IFU}</dd><dt>RCCM</dt><dd>{RCCM}</dd>{('<dt>N° de compte</dt><dd>'+ACCOUNT+'</dd>') if ACCOUNT else ''}<dt>Siège</dt><dd>{ADDR}</dd></dl></aside></div><div class="wrap">{ROUTE}{STATS}</div></section>
<section class="sec alt"><div class="wrap rv"><p class="kicker">Notre objet social</p><h2>Ce que fait KPC</h2><ul class="objet">{''.join(f'<li>{o}</li>' for o in objet)}</ul></div></section>
<section class="sec"><div class="wrap"><p class="kicker rv">Comment ça marche</p><h2 class="rv">Quatre étapes, de la demande à la livraison.</h2><div class="steps">{''.join(f'<div class="step rv" style="--d:{i*.08}s"><h3>{a}</h3><p>{b}</p></div>' for i,(a,b) in enumerate(STEPS))}</div></div></section>'''
w('a-propos.html',page('a-propos','À propos – KPC Import-Export','KPC Import-Export / Commerce Général, SARL à Ouagadougou : achat, expédition et fourniture d\'équipements, livrés où vous le souhaitez.',body))

# ── services ──
cards=''.join(f'<a class="scard rv" style="--d:{(i%3)*.08}s" href="{s["id"]}.html"><div class="im" style="background-image:url(media/{s["photo"]}.jpg)"></div><div class="tx"><em>{i+1:02d}</em><h3>{html.escape(s["nav"])}</h3><p>{html.escape(s["lead"])}</p><span class="more">Découvrir</span></div></a>' for i,s in enumerate(S))
body=hero('import-export',[('Accueil','index.html'),('Services',None)],'Un seul partenaire pour <em>tout importer</em>.',"Achat, expédition, équipements, conseil : tout ce qu'il faut pour importer sereinement.",'<a class="btn" href="contact.html#devis">Demander un devis</a>',True)
body+=f'<section class="sec"><div class="wrap"><p class="kicker rv">Nos volets</p><h2 class="rv">Choisissez votre besoin.</h2><div class="cards">{cards}</div></div></section>'
w('services.html',page('services','Services – KPC Import-Export','Les services de KPC : achat et expédition, véhicules, équipements miniers, accessoires, informatique, conseil, import-export.',body))

# ── pages services ──
for i,s in enumerate(S):
    others=[o for o in S if o is not s][:3] if False else [S[(i+k)%len(S)] for k in (1,2,3)]
    rel=''.join(f'<a class="scard rv" style="--d:{k*.08}s" href="{o["id"]}.html"><div class="im" style="background-image:url(media/{o["photo"]}.jpg)"></div><div class="tx"><h3>{html.escape(o["nav"])}</h3><span class="more">Découvrir</span></div></a>' for k,o in enumerate(others))
    body=hero(s['photo'],[('Accueil','index.html'),('Services','services.html'),(s['short'],None)],html.escape(s['nav']),html.escape(s['lead']),'<a class="btn" href="#devis">Demander un devis</a><a class="btn ghost" href="tel:'+TEL+'">'+PHONE+'</a>')
    body+=f'''<section class="sec"><div class="wrap grid2"><div class="rv"><p class="kicker">Le volet</p><h2>{html.escape(s['short'])}</h2>{''.join(f'<p class="t">{html.escape(x)}</p>' for x in s['p'])}
<ul class="points">{''.join(f'<li>{html.escape(x)}</li>' for x in s['pts'])}</ul><p class="kicker" style="margin-top:34px">Pour qui</p><div class="chips">{''.join(f'<span>{html.escape(x)}</span>' for x in s['who'])}</div></div>
<aside class="card aside" id="devis"><h3>Demander un devis</h3><p>Réponse rapide sur WhatsApp.</p>{form(s['nav'])}</aside></div></section>
<section class="sec alt"><div class="wrap"><p class="kicker rv">Comment ça marche</p><h2 class="rv">De la demande à la livraison.</h2><div class="steps">{''.join(f'<div class="step rv" style="--d:{k*.08}s"><h3>{a}</h3><p>{b}</p></div>' for k,(a,b) in enumerate(STEPS))}</div></div></section>
<section class="sec"><div class="wrap"><p class="kicker rv">À voir aussi</p><h2 class="rv">À découvrir aussi</h2><div class="cards">{rel}</div></div></section>'''
    w(s['id']+'.html',page(s['id'],f'{s["nav"]} – KPC Import-Export',s['lead'],body))

# ── contact ──
body=hero('contact',[('Accueil','index.html'),('Contact',None)],'Parlons de <em>votre projet</em>.','Téléphone, WhatsApp ou formulaire : choisissez le plus simple pour vous.','<a class="btn" href="https://wa.me/'+WA+'" target="_blank" rel="noopener">WhatsApp</a><a class="btn ghost" href="tel:'+TEL+'">Appeler</a>',True)
body+=f'''<section class="sec"><div class="wrap grid2"><div class="card rv" id="devis"><h3>Demander un devis</h3><p class="note" style="margin-bottom:12px">Décrivez votre besoin, nous revenons vers vous.</p>{form()}</div>
<aside class="card aside"><h3>Coordonnées</h3><dl class="facts"><dt>Téléphone</dt><dd><a href="tel:{TEL}">{PHONE}</a></dd>{('<dt>E-mail</dt><dd><a href="mailto:'+EMAIL+'">'+EMAIL+'</a></dd>') if EMAIL else ''}<dt>WhatsApp</dt><dd><a href="https://wa.me/{WA}" target="_blank" rel="noopener">Écrire</a></dd><dt>Adresse</dt><dd>{ADDR}</dd><dt>IFU</dt><dd>{IFU}</dd>{('<dt>N° de compte</dt><dd>'+ACCOUNT+'</dd>') if ACCOUNT else ''}<dt>RCCM</dt><dd>{RCCM}</dd></dl></aside></div></section>'''
w('contact.html',page('contact','Contact & devis – KPC Import-Export','Contactez KPC à Ouagadougou : +226 76 32 19 92, WhatsApp ou formulaire de devis.',body))
print('ok',len(os.listdir(D)))
