(()=>{const a=GB.HISTOIRE,e=(r,o,n)=>{a.textes[`p-${r}-a`]=o,a.textes[`p-${r}-b`]=n};e("lagz",`
== studio nuit | lagz 0 -.4 f assis tape; &c chaise 0 -.2 180; &t table 0 -1.2 0; &e ecran 0 -1.75 0 1.35 lagz .8; &e2 ecran -1.5 -1.5 35 1.4 courbe .7; &e3 ecran 1.5 -1.5 -35 1.4 lagz .7
dos lagz > 3 | titre Lagz~Le streamer qui rage; son notif | 0: Quatorze heures de direct. Personne ne lui a dit bonjour depuis mardi.
poitrine lagz | lagz debout; lagz tourne c; lagz regarde cam; lagz bras; son crowd | lagz+: Salut le chat ! Ce soir, on gagne un tournoi !
gros e2 2.4 | +.8 e2 mode texte 1_SPECTATEUR; son glitch
gros lagz > | lagz rien; lagz tourne e2 | lagz~: … Un seul ? C’est qui ?
`,`
== studio spot | lagz 0 -.2 c; lino 9 .3 cache; &e ecran 0 -2.4 0 2 lagz 1.6; &d ecran -2.6 -1.6 35 1.3 courbe .6
large contre > 3 | lagz tient coupe; lagz brandit; son crowd; confettis 0 0 | lagz*: J’ai gagné ! Vous avez vu ça ? Dites-moi que vous avez vu ça !
gros e 2.6 | e mode texte CONNEXION/PERDUE; coupure penombre
poitrine lagz | lagz tete; lagz humeur triste | lagz~: Le direct a coupé avant la finale. Personne ne me croira.
large | lino entre d .9 .1; lagz tourne lino; lagz rien | lino: Moi je t’ai vu. En vrai. T’étais au premier rang de mes yeux.
deux lagz lino > 3 | e mode off; lagz humeur content; lagz check lino | lagz+: Bon… quelqu’un a une vraie vie à me prêter ?
large < 2.4 | lino marche 3 .5; +.3 lagz vers lino 1; lum noir .04
`),e("nina",`
== place soir | nina .8 .6 fg vise; kage -1.6 -2.2 cd cache; trueno -.6 -.6 cd
large > 2.8 | titre Nina Clic~La reine de la miniature; nina garde camera; trueno joue hero | nina: On la refait. Plus haut, la cape. Tu n’en as pas ? Imagine-la.
fixe 1.0 1.55 1.9 -.9 1.25 -1.2 36 3 > | kage apparait -1.7 -2.4 cd; trueno joue joie; +1.8 kage disparait
gros nina | nina rien; nina regarde -1.7 1.4 -2.4; nina humeur malin | nina: Là-bas, au fond. Le flou. Il est sur six de mes plans.
gros camera 2 | nina tient camera; son camera
`,`
== studio spot | nina -1.5 .2 cd; &e ecran .4 -2.4 0 1.8 nina 1.7
large contre >> 3 | nina tient clap; e mode texte JE_GAGNE/UN_TOURNOI; son crowd | nina+: « Je gagne un tournoi. » Et pour une fois, tout est vrai dans le titre !
gros clap 1.8 | son block; tremble .04
== toit soir | nina -.6 .1 d; kage .9 -.4 f; &e ecran 1.6 -2.6 -10 1.5 kage .8
large > 2.6 | nina garde camera; nina regarde kage | nina: Mon meilleur plan, je ne le montrerai jamais.
poitrine kage | kage tourne nina | kage: Il est flou.
poitrine nina | nina tient carte | nina: Non. Il est juste. Tiens. C’est la seule copie.
deux nina kage 3 | nina donne kage carte; e mode neige; +1.6 e mode off | nina?: … La seule des trois.
`),e("parpaing",`
== cite jour | parpaing -.4 .3 fd; &m mur .9 -1 0; &t caisse -2.2 -1 20; &r radio 2.7 -.6 -20
large td > 3 | titre MC Parpaing~Le flow le plus lourd; parpaing visse; son bass; +.6 son bass; +1.2 son bass
poitrine parpaing | parpaing tourne c; parpaing tient micro; parpaing regarde cam | parpaing: Je pose des murs, je pose des mots. Les deux tiennent chaud.
large 2.2 | parpaing lache micro; son block; +.3 m penche 3; +.8 m penche 0; parpaing tourne m; parpaing hanches
gros parpaing > | parpaing rien; parpaing montre m | parpaing!: Trente jours ? Le mortier sera même pas sec !
`,`
== cite soir | parpaing -.5 .1 fd; zora 9 .2 cache; &m mur .9 -1 0; &r radio -2 -.6 20
large > 3 | parpaing tient ceinture; parpaing regarde m | parpaing: La ceinture ? Je l’ai mise là où ça sert.
gros m 2.6 | -ceinture; &c ceinture .9 -.84 0 1.1; son metal; tremble .05
large | zora entre d 2.4 .1; zora montre m; parpaing tourne zora; parpaing croise | zora?: Attends. Il bouge, ton mur, là.
large contre 3 | son bass; +.5 son bass; +1 son bass; m penche 3; +.5 m penche -3; +1 m penche 3; +1.5 m penche 0; parpaing danse salsa; zora danse salsa
gros parpaing > | parpaing debout; parpaing humeur content | parpaing+: Un mur, ça danse pas. … Il apprend.
`),e("becane",`
== snack nuit | becane -5 .5 cache d; &sc scooter -1.6 -.4 60; &p porte 1.6 -1 -20
large 2.8 | titre Riyad Bécane~Livré en huit minutes; son engine; eclair; becane garde boite; becane accourt g .7 -.1
poitrine becane | becane tourne p; becane touche p 1.2; son block; +.3 son block; +.6 son block | becane: Livraison ! … Y a quelqu’un ? … Allez, quoi.
gros becane > | becane rien; becane regarde bas; becane lit | becane~: « Libérez les lieux. » Attends. C’est chez moi, ça.
large contre 2.2 | becane jette boite 2.6 .1 1.6; son slap; becane tourne sc
`,`
== marche soir | becane -5 .3 cache d; lao 1.2 -.5 g cache; &p porte 1.4 -1 -20; &sc scooter -1.8 -.6 60
large 2.8 | becane tient ceinture; becane entre g .3 0 | becane+: Ceinture de champion, à livrer au champion. Facile, c’est moi.
taille becane 2 | becane touche p 1.2; son block; +.4 son block
large | p tourne -110; lao apparait 1.2 -.5 becane; becane recule .4 | lao: C’est pour moi ? Oh, elle est belle. Il fallait pas.
deux becane lao 2.6 | becane donne lao ceinture; becane humeur aie
large 2.4 | lao marche 2.4 -1.6 f; becane tete; becane regarde lao
gros telephone 2.6 | becane tient telephone; son notif | becane: … Cinq étoiles. Mauvaise adresse, mais cinq étoiles.
`),e("samia",`
== salle nuit | samia 0 .2 c; &b banc 2 -1 -30
large contre > 3 | titre Samia Crochet~Championne du département; samia joue vieBoxe2 boucle | 0: Cinq heures du matin. La salle est à elle.
gros samia > 2.4 | son hit; +.5 son hit; +.9 son heavy
poitrine samia | samia debout; samia tourne c; samia regarde cam; lum matin .03 | samia: On tombe tous. Moi, je vends la deuxième partie.
taille samia 2 | samia poings; samia humeur content; son bell
`,`
== salle jour | samia -1.6 .5 d hanches; goro .6 -.5 c; idriss 2.2 -.4 c; &t tapis 1.3 -.5 0
large tg 3 | goro bras; idriss bras; samia tourne goro | samia+: Et on respire ! Vous avez perdu, vous avez mal, c’est normal !
poitrine goro | goro humeur aie | goro~: Je préférais le combat.
large 2.4 | goro terre; idriss terre; samia applaudit; son fall
poitrine idriss | idriss regarde samia | idriss: Et la ceinture, championne ?
== salle soir | samia -.4 .1 d; &s carton .5 -.6 10 .6; &t caisse .5 -.6 10; &c ceinture .5 -.36 10 .62
gros c 2 | son block
large < 2.6 | samia garde s L; samia regarde cam; samia tient s | samia: Elle ferme très bien mon sac.
`),e("samourai",`
== snack nuit | samourai 0 -1.1 c dos; &c comptoir 0 -.5 0; &p assiette .9 -.45 0 1.07
large contre > 3 | titre Chef Samouraï~Salade, tomate, uppercut; fumee -1 -1.3 .8; fumee 1.2 -1.4 .8 | 0: Au Sabre d’Or. Un client. Une coupe. Un supplément.
gros samourai > | samourai humeur neutre | samourai: La broche tourne. Le sage attend.
taille samourai 2 | samourai joue sab1; son sword; +.7 son sword; +.7 tremble .06
gros p 2 | son notif; p va .2 1.07 -.4 0 .6
taille samourai | samourai debout; samourai croise | samourai: Et celui qui touche au snack ne prendra pas de dessert.
`,`
== snack soir | samourai -.7 -.9 c; goro 1.95 .1 g; &c comptoir 0 -.4 0; &h hotte -.7 -1.3 0 2.1; &p pile .9 -.35 0 1.07
large > 3 | samourai montre h; fumee -.7 -1.2 .8; h va -.7 2.0 -1.1 0 1 | samourai+: J’ai échangé la ceinture. Hotte neuve. Trois vitesses.
gros samourai | samourai rien; samourai regarde h; samourai humeur content; son jet | samourai: Écoutez-la respirer.
poitrine goro | goro menton; goro regarde samourai | goro: Et moi, j’ai droit à quoi ?
large contre 3 | samourai tient assiette; samourai marche .7 -.95; +1 samourai tend; goro regarde assiette | samourai: Menu Honneur. Boisson comprise.
deux goro samourai 2.4 | goro prie; samourai prie
`),e("daronne",`
== cite jour | lino .6 -.6 c; daronne -5 .4 cache; &r radio 1.6 -.8 -10
large 2.6 | titre La Daronne~Ceinture noire de claquette; lino danse breakW; son bass; +.6 son bass
bas daronne 2 | daronne entre g -1.4 .2; daronne tient claquette; +1.2 daronne brandit; +1.2 son slap
large | lino debout; lino bras; -r; daronne regarde lino | daronne!: Qui a laissé la musique allumée à l’heure de la sieste ?
gros daronne > | daronne rien; daronne garde claquette; daronne tourne c; daronne regarde cam | daronne: Et l’avis d’expulsion ? On me demande mon avis, à moi ?
`,`
== cite soir | daronne -.8 .1 d; lino .9 -.1 g; &c1 carton 1.8 -.9 20 .18; &c2 carton 2.2 -.3 50 .18; &c3 carton 1.9 -.9 -10 .56
large > 3 | daronne tient ceinture; lino regarde ceinture | lino+: On a gagné ! Je peux la mettre dans ma chambre ?
poitrine daronne | daronne regarde c2 | daronne: Ta chambre. Celle-là, derrière toi ?
gros c3 2 | +.9 c3 tombe
gros lino > | lino regarde bas; lino humeur triste | lino~: Je la rangerai demain.
large < 3 | daronne tourne g; daronne ~marche -3 .4; daronne regarde cam; daronne humeur content; lino tete | daronne+: Alors tu l’auras demain.
`),e("tonton",`
== salle penombre | tonton 0 0 cd visse; &a ampoule .22 .34 0 1.95; &e caisse 1.2 -.8 20
taille tonton > 3 | titre Tonton Bricole~Je te le fais pour rien; tonton regarde a; son metal | tonton: Fil rouge sur fil rouge. Fil bleu sur… l’autre fil rouge.
gros a 2.2 | +.6 a allume; +.6 lum jour .3; +.6 son notif; +1.6 a allume 0; +1.6 coupure noir
large | tonton rien; tonton hanches; lum penombre .1 | tonton: C’est normal. Elle se repose.
gros tonton > | tonton regarde cam; tonton humeur malin | tonton+: Le quartier entier, je vous dis. Avant dimanche.
`,`
== place soir | tonton -.6 .1 cd; daronne 9 .2 cache; &t table .4 -.9 0; &c coupe .4 -.85 0 .77
large > 3 | tonton visse; son metal; +.8 c penche 18 | tonton+: Une coupe cassée ? Du scotch, et elle repart !
gros c 2.4 | c penche 0; son water | tonton: Elle fuit un peu.
gros c 3 | son scratch; +.5 son bass; +1 son bass; +1.5 son bass | 0: Mais elle capte la radio.
large | daronne entre d 1.2 .3; daronne regarde c; daronne hanches | daronne?: C’est ma chanson, ça.
large contre > 4 | tonton danse salsa; daronne danse salsa; tonton humeur content; daronne humeur content; confettis 0 0
`),e("kenza",`
== toit aube | kenza 0 0 c lotus; &t tapis 0 -.2 0
large contre >> 3.4 | titre Kenza Dragon~Ceinture rouge, karaté et MMA; lum matin .01 | 0: Tous les matins, avant les pigeons.
gros kenza > 2.4 | kenza regarde bas; +1.6 kenza regarde cam
taille kenza 2 | kenza debout; kenza poings; son dash
bas kenza 1.8 | kenza joue mae2; +.6 son whooshbig; +.7 tremble .06
poitrine kenza | kenza debout; kenza regarde cam | kenza: Je cherche personne. C’est eux qui me trouvent.
`,`
== salle jour | kenza -1.7 .3 d croise; yuna .5 -.3 g; becane 1.8 -.5 g; &t tapis 1 -.4 0
large tg 3 | yuna poings; becane poings | kenza: Un an de cours. Gratuit. Pour tous ceux qui ont perdu.
poitrine becane | becane hausse | becane: Et si on veut pas ?
gros kenza 2 | kenza regarde becane
large contre | becane humeur aie; becane poings; kenza rien | becane: J’ai rien dit. J’adore. C’est quand ?
deux kenza yuna | yuna vers kenza 1.2; yuna tient demi | yuna: Tiens. J’en ai coupé une en deux. La moitié est à toi.
deux kenza yuna > 3.4 | yuna donne kenza demi; kenza humeur content; yuna humeur content | kenza+: Tu pars encore du pied droit.
`),e("glacage",`
== marche noir | glacage 0 -.6 c couche; &t table .3 -1.6 0; &r radio .3 -1.6 0 .77
large contre 2.4 | titre Glaçage~Le pâtissier fou; +1 son bell; +1.3 son bell; +1.3 tremble .04
large 2.2 | lum bougie .2; glacage releve; +.8 glacage bras
poitrine glacage | glacage tape; glacage humeur cri | glacage*: Trois heures ! La pâte ne dort pas, moi non plus !
gros donut 2.4 | glacage tient donut; glacage humeur content; son magic
gros glacage > | glacage regarde donut | glacage: Le concours est annulé ? Alors c’est moi, le concours.
`,`
== marche jour | glacage -1.3 .5 fd; goro 9 .3 cache; &d donut 1.1 -1 0 1.05 11
large tres contre > 3 | glacage bras; d grandit 1; son crowd | glacage+: Deux mètres ! Huit cents œufs ! Il est vivant !
large | goro entre d 2.3 .3; goro tourne d; goro prie | goro: Je pleure. J’en voudrais une part.
bas glacage > | glacage tourne goro; glacage marche .5 0; glacage bras | glacage!: On ne coupe PAS un chef-d’œuvre !
== marche nuit | glacage .5 .1 f; &d donut .7 -1 0 1.05 11
dos glacage > 2.6 | glacage regarde -9 1 0; +1 glacage regarde 9 1 0; +2 glacage regarde d
gros glacage 3 | glacage tourne c; glacage mange; glacage humeur content | glacage: … Un petit bout. Pour vérifier.
`),e("algo",`
== algo algo algo | algo 0 -.8 f dos; &m murE 0 -2.8 0 0
dos algo > 3.4 | titre L’Algorithme~Il sait déjà ce que tu vas faire; m mode bento | algo: Ils bougent sans raison. Mille huit cent douze fois.
gros m 2.2 | m mode daronne; +.7 m mode lao; +1.4 m mode goro; son glitch
gros algo > | algo tourne c; algo regarde cam | algo: Je sais tout. Je ne comprends rien. C’est… désagréable.
large contre 2.4 | algo marche .6 .8 c; m mode off; lum noir .08
`,`
== place soir algo | algo -.8 0 d; lino .8 .1 g; &e1 ecran -3 -2.6 30 1.6 algo 1; &e2 ecran 0 -3.2 0 2 algo 1.2; &e3 ecran 3 -2.6 -30 1.6 algo 1
large contre > 3.4 | algo bras; son notif; +.4 son notif; +.8 son notif | 0: L’Algorithme a gagné son propre tournoi. Et il l’a recommandé à tout le monde. Pendant six mois.
poitrine lino | lino oreille | lino: C’est bon, on l’a vu ton tournoi. Tu veux pas faire autre chose ?
gros algo > | algo rien; algo regarde lino | algo: Autre chose. Définition ?
large | e1 mode off; e2 mode off; e3 mode off; lino tend | lino+: Tu fais un truc nul. Mais tu rigoles.
large contre > 4 | musique place; lino danse breakW; algo joue salsa boucle .6; algo humeur content | algo+: Envie : compris. … Je crois.
`),e("idriss",`
== salle spot | idriss 0 -.2 c genou; &r ring 0 -.4 0
large contre >> 3 | titre Idriss Marteau~Ex-champion, zéro coup de pied; son crowd | 0: Dixième reprise. On lui avait demandé de rester par terre.
gros idriss > 2.6 | idriss regarde bas; +1.4 idriss regarde cam; +1.4 idriss humeur colere
bas idriss | idriss debout; +.8 idriss poings; son bell | idriss: Neuf.
large contre 2.4 | coupure noir; +1.4 son metal
== salle jour | idriss 0 .1 cd; &p porte 1.6 -1 -30
poitrine idriss > | idriss tourne p; idriss tient gant; idriss regarde gant | idriss: Ils ont tout pris. Sauf ça.
`,`
== salle soir | idriss -.3 .1 f; samia 9 .3 cache; &k casier 0 -1.4 0; &c cadre .25 -1.33 0 1.5 samia
dos idriss > 3 | idriss tient ceinture | 0: Dix ans qu’il l’attendait. Il l’a gardée quatre minutes.
gros c 2.6 | -ceinture; &b ceinture -.3 -1.3 0 1.55; son metal
large | samia entre d 1.1 .1; samia regarde b; idriss tourne samia; idriss dos | samia: Tu la mets à côté de MA photo ?
poitrine idriss | | idriss: Une ceinture, ça prend la poussière. Une championne, non.
deux idriss samia 2.6 | samia check idriss; samia humeur content; idriss humeur content
large < | samia rien; idriss rien; idriss poings; samia poings | samia+: Lundi, neuf heures. Et ta droite traîne.
`),e("marcel",`
== salle noir | marcel -.5 .3 c cache; &p porte -1.8 -.8 25; &k casier 1.8 -1.6 -15; &c cadre 1.78 -1.5 -15 1.5 victor
large contre 3 | titre Vieux Marcel~Toujours gants d’argent; son metal; +.5 marcel apparait -1.4 -.2 d; +1 lum penombre .3; +1.6 lum soir .3; +2.2 lum jour .3; +1 son block; +1.6 son block; +2.2 son block
poitrine marcel | marcel marche .3 .1; marcel hanches | marcel: Quarante-quatre ans que j’ouvre. J’ai jamais trouvé l’interrupteur du premier coup.
gros c 2.2
gros marcel > | marcel regarde c | marcel~: Il m’en manque toujours un, à l’appel.
taille marcel 2 | marcel joue vieBoxe3; son whoosh; +.6 son whoosh; marcel humeur content
`,`
== salle soir | marcel .1 -.7 fd; victor -1.8 .3 cd balaie; &k casier .6 -1.6 0; &c cadre .6 -1.52 0 1.5 victor
large > 3 | victor garde balai; marcel regarde c | 0: Marcel décroche la photo.
gros photo 2.6 | -c; marcel tient photo victor; marcel regarde photo
gros marcel > 2.8 | marcel humeur triste; +1.6 marcel humeur content
large | &c cadre .6 -1.52 0 1.5 victor; -photo; marcel touche c .1; +.4 c penche 9; +1.2 c penche 0; victor rien; victor regarde marcel | victor: Je ne souris plus comme ça.
deux marcel victor > 3.4 | marcel tourne victor; victor vers marcel 1.2; marcel humeur content | marcel: T’as oublié le coin, là-bas. Et ça va revenir.
`),e("yuna",`
== studio jour | yuna .9 -.6 c; &p1 caisse 0 -.7 0 .45; &p1b caisse 0 -.7 0; &p2 caisse 1.7 -.7 0; &p3 caisse -.9 -.7 0
large contre > 3.2 | titre Yuna Éclair~Deux jambes, aucune patience; yuna tient medaille; yuna regarde medaille; son crowd | 0: Trois finales. Trois fois la deuxième marche.
gros medaille 2 | son metal
gros yuna > | yuna rien; yuna regarde -9 1.6 1 | yuna: Elle s’appelle Kenza. Elle ne se retourne jamais.
bas yuna 2 | yuna lache medaille; yuna joue maw2; +.6 son whooshbig; +.7 p1 tombe
`,`
== studio spot | yuna 0 -.3 c; &p1b caisse 0 -.9 0
large contre > 3 | yuna brandit; yuna tient medaille; yuna brandit; son crowd; confettis 0 0 | yuna*: Première ! Pre-mière !
gros yuna > | yuna tenir; yuna regarde medaille; yuna humeur neutre | yuna: … C’est tout petit, en fait.
gros medaille 2 | yuna joue mart1; +.7 son sword; +.7 tremble .08
== place soir | yuna .9 .1 g; kenza -.9 0 f; &l lampadaire 1.8 -1.2 180
large 2.6 | yuna tient demi; kenza tourne yuna | yuna: Tends la main.
deux kenza yuna > 3.6 | yuna donne kenza demi; kenza humeur content | kenza+: Et maintenant, on est quoi ?
gros yuna | yuna humeur content | yuna+: À égalité. Pour dix minutes.
`),e("anan",`
== studio penombre | anan .1 -.4 cg assis; &b banc .1 -.75 0; &k casier 1.9 -1.5 -15
large > 3 | titre Anan~L’art des huit membres; anan garde telephone; anan oreille | anan: Oui, j’ai mangé. Oui, je dors. … Non, je ne me bats presque pas.
gros anan > | anan regarde bas | anan+: Révise, d’accord ? Le reste, je m’en occupe.
gros telephone 1.8 | anan tient telephone; son notif
bas anan 2.4 | anan debout; anan lache telephone; anan poings; lum spot .06; son crowd
`,`
== place jour | anan -.6 0 d poings; bento .9 -.2 g; &t table 2.4 -1.4 0
large 2.4 | anan joue gen1; bento evite; +.6 son whoosh
deux anan bento | anan debout; bento hausse; bento tient enveloppe | bento: Arrête deux secondes. T’as du courrier. De ta sœur.
gros diplome 2.4 | -enveloppe; anan tient diplome; son magic
gros anan > | anan regarde diplome; anan humeur content; anan lit | anan~: Elle l’a eu. Bento… elle l’a eu.
gros ordonnance 2.8 | -diplome; anan tient ordonnance | 0: Et sa toute première ordonnance.
large < 3.4 | anan terre; +.4 anan couche; bento applaudit; anan humeur content; son fall | bento+: Ah non. Une semaine, elle a dit. Pas une année.
`),e("bento",`
== snack soir | bento 0 0 c; &r radio -1.8 -.8 20; &a affiche 2 -2 -15 1.6 À_VENDRE parking
large contre > 3.2 | titre Bento~Il danse. Tu tombes.; bento danse breakW; son bass; +1 son bass; +2 son bass | 0: Vingt places de parking. Aucune voiture. Une école.
gros a 2 | son block
poitrine bento | bento debout; bento tourne c; bento regarde cam | bento+: À vendre ? On vend pas un endroit où les gens tombent en riant.
large 2 | bento joue roue1; +.6 son whooshbig; +.9 a tombe
`,`
== snack jour | bento -.9 .2 c; zora .5 -.8 c mix; becane -5 1.4 cache; &d platine .5 -.45 0 0
large contre > 3.6 | bento danse breakW; zora mix; confettis 0 0; son crowd | 0: Le parking est sauvé. Tous les samedis, il est plein.
large | becane entre g -2.3 .6; son engine; becane hausse | becane!: Je me gare où, moi ?
poitrine bento | bento debout; bento tourne becane; bento hausse | bento: C’est un parking, mon frère. On peut plus se garer.
large contre > 4 | becane danse salsa; bento danse breakW; zora danse salsa; +.6 becane humeur content
`),e("goro",`
== salle jour | goro 0 -.3 c lotus; &t tapis 0 -.3 0; &b bougies 0 .8 0
large contre >> 3.4 | titre Goro~Cent quarante kilos de calme; goro medite | 0: Pendant la cérémonie, il ne fallait surtout pas rire.
gros goro > 2.6 | goro humeur neutre; +1.2 goro humeur content; +1.2 son boing
large 2.6 | goro joue rire; tremble .05 1; son bass
poitrine goro | goro debout; goro humeur content | goro: Je cherche quelqu’un qui me fasse reculer. Même d’un pas.
`,`
== snack jour | goro -1 -.4 d assis; samourai 1 -.4 g assis; &t table 0 -.5 90; &c1 chaise -1.35 -.45 90; &c2 chaise 1.35 -.45 -90; &p1 pile -.35 -.5 0 .78; &a assiette .3 -.55 0 .78
large > 3.4 | goro croise; samourai croise | 0: Goro a ouvert son restaurant. Juste à côté du snack.
gros samourai | samourai regarde p1 | samourai: Tes portions sont plus grandes.
gros goro | goro regarde a | goro: Ta sauce est meilleure.
large contre 2.6 | a va -.35 1.25 -.5 .3 .8; p1 va .35 .78 -.5 .5 .8; goro rien; samourai rien
deux goro samourai > 3.6 | goro mange; samourai mange; goro humeur content; samourai humeur content | goro+: Ce quartier m’a fait rester. C’est pire que reculer.
`),e("ivana",`
== port nuit | ivana .5 -.4 g croise; becane -.9 .1 d; &q conteneur 1.9 -1.8 0 0 #2f5a7a 9
large contre > 3 | titre Ivana~Elle vous raccompagne au sol; becane hausse | becane+: Juste un coup d’œil. Je suis de la famille des curieux.
gros ivana 1.8 | ivana non
large 2.6 | ivana frappe becane corD1; +1.4 ivana debout; +1.4 ivana croise
poitrine ivana > | ivana regarde becane | ivana: La sortie est par là. Vous y êtes déjà.
gros q 2 | son glitch; vacille
`,`
== port aube | ivana 0 .2 cg; brutus 1.4 -.5 cg; &c cameras .4 -.8 0 0
large > 2.8 | ivana tient bouton; ivana regarde bouton; brutus porte | ivana: Quatre mille deux cent une.
large contre 2.4 | ivana jette bouton -5 -.1 2; +1 son water
gros c 1.8 | son glitch
poitrine brutus | brutus rien; brutus regarde c | brutus: On peut pas jeter toute la caisse d’un coup ?
gros ivana > | ivana humeur malin | ivana+: Si. Mais ça ferait moins de bien.
large < 3.4 | brutus tient cameras; brutus brandit; &b2 bouton 0 0 0; ivana tient b2; +.3 ivana jette b2 -5 -.1 2; +1 son water; +1.4 brutus jette cameras -5 -.1 2.4; +2.4 son boom; +2.4 son water; -c
`),e("trueno",`
== studio spot | trueno 0 -.3 c; &r ring 0 -.5 0
large contre >> 3 | titre El Trueno~Le masque ne tombe jamais; trueno joue hero; son crowd; eclair | 0: Personne ne sait qui il est.
bas trueno | trueno debout; trueno bras; trueno regarde haut | trueno*: ¡Soy el Trueno ! Le Tonnerre !
== cite jour | trueno .7 0 g; becane -5 .3 cache; &p porte 1.4 -.9 -20
large | becane garde lettre; becane entre g -.7 0; trueno tourne becane | becane: Recommandé pour Monsieur… Tonnerre ? C’est vous ?
gros trueno 2.4 | trueno sursaute; +1.2 trueno non; son boing
`,`
== studio spot | trueno 0 -.2 c; nina 1.3 1 fg vise; &r ring 0 -.5 0
large > 3 | nina garde camera; trueno coeur | trueno: Señoras, señores… ce soir, je vous dois la vérité.
gros trueno >> 3.4 | trueno tete; trueno regarde cam; son charge
taille trueno 2.4 | trueno tient masque #22c4ff; trueno brandit; trueno flash; son crowd; eclair
gros nina | nina lache camera; nina humeur aie; nina tete | nina*: Mais… il y en a un autre dessous !
gros trueno > | trueno humeur content; trueno tenir | trueno+: Toujours.
== cite soir | trueno 0 0 cd; &p porte .9 -1 -20; &m masque .4 -.95 0 1.2 #c94a36
large < 3 | trueno marche .3 -.3 f; trueno garde dossier; trueno touche p 1.1 | 0: Lundi, neuf heures. Réunion. Lui non plus, il ne la rate jamais.
`),e("mei",`
== marche soir | mei 0 -.3 cd assis coud; parpaing 9 .3 cache; &b banc 0 -.65 0; &t table 1.1 -.9 0
large > 3 | titre Maître Mei~Trois centimètres suffisent; mei garde tissu L | 0: Couturière. Officiellement.
gros mei > 2.2 | mei regarde main
large | parpaing entre d 1.3 .1; mei regarde main | parpaing: Madame Mei ? Mon pantalon a encore lâché. En dansant.
taille mei 1.8 | mei debout; mei tourne parpaing; mei tend; son whoosh
large 2.6 | parpaing tombe .05 .01; son bass; tremble .1; mei dos
poitrine mei | mei regarde parpaing | mei: L’ourlet se tient droit. Vous, non. Revenez demain.
`,`
== marche jour | mei -.8 0 d; lao 9 .2 cache; &t tapis .4 -.4 0; &p porte 2.6 -1.2 -30; &a affiche -2.2 -1.8 20 1.6 ÉCOLE_MEI ouverte
large > 3.2 | mei dos; mei regarde p | 0: L’école rouvre à neuf heures. Il est dix heures vingt.
gros mei 1.8 | mei croise; son tick; +.8 son tick
large | lao garde gourde; lao entre d .8 .1; lao salue | lao+: Je suis en avance !
poitrine mei | | mei: De onze ans de retard.
deux mei lao 2.6 | lao prie; +.8 mei prie
gros mei > | mei humeur content; mei regarde lao | mei+: Garde. … Non. L’autre garde. … Bon. Celle-là aussi, elle marche.
`),e("lao",`
== place jour | lao 0 -.55 c assis; &b banc 0 -.92 0; &o mouette .55 -.9 90 .62; &g gourde -.42 -.9 0 .62
large contre > 3 | titre Oncle Lao~Tangue. Ne tombe pas.; lao regarde bas | 0: Il a un rendez-vous important. Il ne sait plus quand. Ni avec qui.
gros lao | lao tient gourde; lao boit | lao: C’est du thé froid. Chut.
large 2.4 | lao debout; o vole; o va 3 3 -2 .3 1.4; lao evite; son ailes
poitrine lao > | lao debout; lao front | lao~: Une date… Un gâteau… Quelqu’un qui va être très fâché.
`,`
== marche soir | mei .9 -.1 g croise; lao -5 .2 cache; &t table 2 -1 0
large 3 | lao tient gateau; lao entre g -.6 .1; +1.4 gateau penche 14 | lao*: Bon anniversaire !
gros mei | mei regarde lao | mei: C’était hier.
gros lao > | lao regarde bas; lao humeur triste | lao~: Oh.
gros gateau 2.2 | son magic
poitrine mei | mei rien; mei regarde gateau; mei humeur content | mei: … Il est penché.
deux mei lao > 3.6 | lao humeur content; lao donne mei gateau | lao+: Moi aussi. C’est assorti.
large < 2.6 | mei porte; lao applaudit; confettis 0 0
`),e("hikaru",`
== toit orage | hikaru 0 0 cd; &p plante 1 -.4 0; &pl plante -1.3 -.7 0
large contre >> 3.2 | titre Hikaru~Bambou, silence, bambou; pluie; hikaru dos
gros hikaru | hikaru regarde bas | hikaru: Un vrai sabre coupe. Le bambou, lui, demande.
bas hikaru 2.4 | hikaru joue sab2; +.7 son sword; eclair
gros p 1.8 | p penche 8; +.4 p penche 0
poitrine hikaru > | hikaru debout; hikaru tourne c; hikaru regarde cam | hikaru: Mon frère a choisi l’acier. Je viens lui redemander.
`,`
== toit soir | hikaru -5 .1 cache; kage .5 -.6 f assis; &b banc 0 -.25 0
dos kage > 3 | kage regarde haut | kage: Je t’avais dit de rentrer.
large | hikaru entre g -.6 -.1 f; hikaru tient thermos | hikaru: Je suis rentré. T’étais pas là.
== toit soir | hikaru -.4 -.6 c assis; kage .4 -.6 c assis; &b banc 0 -.95 0
deux hikaru kage 3 | hikaru tient thermos; hikaru donne kage thermos | 0: Ils n’échangent aucun coup.
gros kage | kage boit; +1.4 kage humeur triste | kage~: … C’est la recette de maman.
large < 4 | kage tenir; hikaru regarde haut; kage regarde haut; lum nuit .008 | hikaru: Il en reste pour demain.
`),e("kage",`
== toit nuit | nina -.4 .5 f; kage 1 -1.6 f cache; &e ecran 1.4 -2.4 -10 1.6 nina .8
large > 3 | titre Kage~Vous ne l’avez pas vu; nina garde camera; nina vise | nina: Il était là. Il y a une seconde. Au fond, à gauche.
fixe -.4 1.5 2.4 -.2 1.35 0 34 2.6 | kage apparait -.9 1.3 f 1; nina rien
gros kage > | kage regarde nina | kage: Six plans. Il faudra tous les effacer.
large 2 | nina tourne kage; kage disparait; nina sursaute
gros e 2 | e mode neige; +1 e mode off
`,`
== algo noir algo | kage 0 -.7 f; &e ecran 0 -2 0 1.7 texte 1.3 TOURNOI/4_212_VIDÉOS
dos kage > 3 | kage tape; son tick; +.4 son tick; +.8 son tick | 0: Il efface tout. Les combats, les visages, les voix.
gros e 2.4 | e mode texte VIDÉOS/0; son glitch
gros kage | kage regarde e | kage: Il reste une ligne.
gros e 2.8 | e mode texte KAGE; +1.4 e mode texte _; +1.4 son glitch
large 2.2 | kage tourne c; kage disparait; e mode off
== toit soir | hikaru 0 .1 c assis; &b banc 0 -.25 0
gros photo 2.4 | hikaru tient photo kage; hikaru regarde photo
poitrine hikaru > | hikaru humeur content | hikaru+: Celle-là, tu ne l’auras pas.
`),e("judith",`
== salle jour | judith -.6 .1 c hanches; brutus 1 -.8 c; &t tapis .6 -.5 0
large > 2.8 | titre Judith~Le tapis, c’est elle; brutus terre; son bell | judith!: Debout ! La sieste, c’est chez vous !
large 2.6 | judith vers brutus .8; brutus releve; +1.2 judith tend; +1.6 brutus tombe .05 .02; +1.6 son whooshbig
poitrine judith | judith hanches; judith tourne c; judith regarde cam | judith: Mes élèves dorment en classe. À cause d’un tournoi. Je vais aller lui parler, moi, au tournoi.
gros judith 1.8 | judith poing; judith humeur content
`,`
== salle jour | judith -5 .2 cache; samia .9 -.2 g; &t table 1.4 -1.2 0
large 2.8 | judith tient coupe; judith entre g -.6 .1; samia applaudit | judith+: J’avais promis de la rapporter. Et un mot d’excuse.
poitrine samia | samia hanches | samia: Et tu vas en faire quoi, de la coupe ?
gros judith > | judith menton; judith regarde bas | judith: Quelque chose d’utile.
== salle orage | judith -.8 .1 d; &c coupe .5 -.5 0 .03; &u parapluie .5 -.5 0 .25; &p porte 1.8 -1.2 -30
poitrine c > 3.4 | c grandit 1.9; eclair; pluie; son water | 0: Au collège, il pleut souvent.
large 2.6 | judith tient u; judith brandit; judith marche 1 .1; judith humeur content
`),e("rafael",`
== cite aube | rafael 0 0 cg balaie; &c caisse 1.6 -.8 15; &s planche 2.3 -1.1 -15
large > 3 | titre Rafael~Tape. S’il te plaît, tape.; rafael garde balai | 0: Éboueur à cinq heures. Surfeur à dix-huit. Endetté le reste du temps.
gros s 1.8
poitrine rafael | rafael lache balai; rafael tourne s; rafael touche s 1 | rafael~: La mer est à quatre cents kilomètres. Je garde la forme.
large 2.6 | rafael tient lettre; rafael lit | rafael: « J’accepte de céder le parking. » C’est ma signature, ça…
gros rafael > 2 | rafael lache lettre; rafael tete; rafael humeur aie
`,`
== port matin | rafael -.8 0 d; bento .8 0 g; &s planche 0 -1.3 0
large > 3 | rafael tient enveloppe; +.6 rafael donne bento enveloppe | rafael+: Dernière traite. On ne doit plus rien à personne.
poitrine bento | bento bras | bento+: Alors on est riches ?
gros rafael | rafael regarde s; rafael humeur malin | rafael?: On était riches. Il y a dix minutes.
large contre 3 | s grandit 1.35; bento tourne s; bento front; son boing | bento: Une planche à deux places. Rafael. On a une dette, là ?
deux rafael bento > 3.4 | rafael enlace bento; rafael humeur content; bento humeur content | rafael+: Une toute petite.
`),e("nadir",`
== salle nuit | nadir 0 -.4 cg assis lit; &b banc 0 -.75 0; &t table 1.3 -.9 0; &p pile 1.3 -.9 0 .77
large > 3 | titre Nadir~Élégance et bois de châtaignier; nadir garde dossier | 0: Quarante-deux pages. Il les lit pour la neuvième fois.
gros dossier 1.8 | son slap
poitrine nadir | nadir regarde cam | nadir: Parfait. Pas une faute. C’est très suspect.
large 2.6 | nadir debout; nadir lache dossier; nadir garde canne; +.8 nadir joue sab3; +1.4 son sword
gros nadir > | nadir debout; nadir humeur malin | nadir?: Le papier, on verra. La canne, elle, est d’accord.
`,`
== studio jour | nadir -1.5 .1 d; victor 1.5 0 g croise; &e ecran 0 -2.2 0 1.8 texte 1.5 LE_TOURNOI/CÈDE_LE_QUARTIER
large > 3 | nadir garde dossier; nadir montre e | nadir: Lisez à voix haute, je vous prie.
poitrine victor | victor regarde e | victor: « Le tournoi, cède le quartier. » Il y a une virgule.
gros nadir > | nadir rien; nadir regarde victor; nadir humeur malin | nadir: Non. Justement.
gros e 2.8 | son bell; +.8 e mode texte LE_TOURNOI_CÈDE/LE_QUARTIER; +.8 son boom
gros victor | victor humeur aie; victor rien | victor~: … C’est nous qui le cédons ?
large < 3.4 | nadir donne victor dossier; +1.4 nadir marche -2.6 .4 | nadir+: À la virgule près. L’audience est levée.
`),e("zora",`
== snack soir | zora 0 -.6 c mix; samourai 1.9 -1.2 cg; &d platine 0 -.25 0 0
large contre > 3 | titre Zora Funk~Le rythme fait mal; samourai visse; son bass; +.5 son sword; +1 son bass; +1.5 son sword
gros zora > | zora humeur content | zora+: Le couteau du chef fait le charleston. La pluie, c’est la caisse claire.
large 2.2 | son scratch; +.6 coupure penombre; zora debout; zora sursaute
poitrine zora | zora oreille | zora!: Hé. Ça, c’est MON morceau. À l’envers. Et trop lent.
taille zora 2 | zora tient nunchaku; zora brandit; son whoosh; +.4 son whoosh
`,`
== studio spot | zora 0 -.6 c mix; tonton -1.6 .1 cd; parpaing 1.7 -.2 cg; &d platine 0 -.25 0 0; &e ecran 0 -2.6 0 2 texte 1.5 L’ALBUM
large contre > 3 | zora mix; tonton visse; parpaing poing; son bass; +.5 son drill; +1 son bass; +1.5 son drill | 0: L’album s’appelle « Bruits du quartier ».
poitrine tonton | tonton tourne zora | tonton: Et moi, je suis crédité comment ?
gros e 2.4 | e mode texte PERCEUSE/TONTON; son magic
gros tonton 2 | tonton coeur; tonton humeur triste; +.8 tonton humeur content
large contre > 4.6 | son bass; +.5 son bass; +1 son bass; tonton danse salsa; zora danse salsa; parpaing danse salsa; confettis 0 0 | zora+: Et maintenant… on remet le son !
`),e("brutus",`
== port nuit | brutus -.4 0 c; &c caisse 1.4 -.8 10; &o mouette 1.4 -.8 -20 .64
large > 3 | titre Brutus~Il porte. Il pose. Il recommence.; brutus tient carton; brutus marche .3 .2 c | 0: Trente tonnes par jour. Sans se plaindre.
large 2.4 | o vole; o va .4 2.3 .3 .3 .8; son ailes; +.7 brutus lache carton; +.7 brutus sursaute; +1 son block
poitrine brutus | brutus tete; brutus regarde haut | brutus~: Pas les mouettes. Tout, mais pas les mouettes.
gros brutus | brutus rien; coupure noir; brutus humeur aie | brutus~: … Et pas le noir.
large contre 2 | +1 eclair
`,`
== port aube | brutus 0 -.5 c assis; &b caisse 0 -.95 0; ivana 9 .2 cache; &o mouette .75 .3 -50 .13
large > 3 | brutus garde donut; brutus tend; brutus regarde o | brutus: Elle a mal à l’aile. Et elle a faim. Comme moi.
gros o 2 | son ailes; o penche 8; +.8 o penche 0
large contre 2.8 | o vole; o va .34 1.62 -.52 .4 1; +1 o vole 0; brutus rien; +1.4 brutus humeur content; son ailes
large | ivana entre d 1.4 .1; ivana hanches | ivana: C’est quoi, ça ?
gros brutus > | brutus humeur content; brutus regarde ivana | brutus+: C’est Ivana. Elle crie beaucoup, mais elle est gentille.
gros ivana 2.4 | ivana regarde o; ivana humeur colere; son ailes
large < 2.6 | ivana sort d; brutus oui; brutus salue
`),e("lino",`
== cite nuit | lino -.5 0 c; &e ecran 1.6 -1.6 -20 1.6 lino 1; &c carton -1.8 -1 20 .18
large contre > 3 | titre Lino~Tourne sur la tête, frappe avec le reste; lino danse breakW; son bass; +1 son bass
gros e 2 | e mode algo; son glitch
large | lino debout; lino tourne e | lino!: Hé ! C’est mes pas ! C’est mon épaule, ça !
gros lino > | lino poing; lino regarde cam | lino: OK. Il a appris les anciens. Je vais inventer les suivants.
`,`
== cite soir | lino -.9 .1 d; algo .9 0 g; &e ecran 0 -2.4 0 1.8 neige 1.3
large > 3 | e mode lino; son magic; lino bras | lino+: Elles sont revenues ! Toutes ! Même celle où je tombe !
poitrine algo | algo regarde bas; algo humeur triste | algo~: Il ne me reste que marcher.
gros lino | lino regarde algo | lino: Marcher ? C’est déjà la moitié d’une danse.
large contre 3.4 | algo marche .2 .7; lino marche -.3 .8; +1.4 son bass
large contre > 4.4 | lino danse breakW; algo joue salsa boucle .5; e mode bento | lino+: Voilà ! C’est nul ! Continue !
`),e("sephora",`
== studio nuit | sephora 0 -.2 fd visse; &k casier .8 -1 0; &e ecran -1.6 -1.6 25 1.5 oeil .8
large > 3 | titre Séphora Volt~Coupez le courant ? Impossible.; etincelles .6 -.7 1.3; son drill | 0: Elle a posé tous les câbles. Un soir, l’un d’eux l’a posée, elle.
gros sephora > 2.6 | sephora tourne c; sephora humeur ko; vacille; son zap
gros e 1.8 | e mode mal
poitrine sephora | sephora tete; vacille 0; sephora humeur aie | sephora~: Dors. Dors, saleté. Laisse-moi cinq minutes.
large contre 2 | coupure noir; sephora rien
`,`
== algo alerte algo | sephora -.8 .3 fd; &c cable 0 0 0; &e coeur 1.2 -2.6 0 0
large contre >> 3 | sephora marche -.3 .2; sephora regarde c | algo: Séphora. Sans moi, tu seras seule.
gros sephora > | sephora regarde c; sephora humeur colere | sephora: Avant toi, je dormais huit heures.
large 2.8 | sephora vers c .7; sephora touche c .9; +.9 etincelles 0 0 1; +1 e mode mort; +1 coupure noir; +1.1 -c
== toit aube histoire | sephora 0 0 cd couche; &t tapis 0 0 0; &r radio 1.3 -.6 -20
haut sephora > 3.6 | sephora humeur ko; +.8 lum matin .006 | 0: Pour la première fois depuis des mois, elle dort sans rêver en vert.
gros r 2 | son bell; +.4 son bell
large 2.4 | -r; son block; +.3 sephora humeur content
`),e("victor",`
== studio noir | victor 0 -.6 c dos; &m murE 0 -3 0 0
large tres contre >> 3.6 | titre Victor Néant~L’élève qui a vendu la salle; m mode victor; lum spot .02 | 0: Vingt mille places. Il les a toutes achetées. Personne n’est venu.
gros victor | victor regarde bas | victor: Bonjour, Marcel. … Non. Trop simple.
poitrine victor | victor tourne d; victor poches | victor: Marcel. J’ai réussi. … Non plus.
large contre 2.4 | m mode off; victor marche 1.4 .3; lum noir .05
`,`
== studio penombre | victor 0 -.4 c; &b caisse 1 -.6 0
large tres contre > 3 | victor tient coupe; victor bras | victor*: J’ai gagné ! … J’ai gagné.
gros victor > 2.4 | victor tenir; victor regarde coupe; victor humeur triste; son bass
== salle soir | victor 9 .2 cache; marcel -.8 -.1 fg; &p porte 2.4 -1 -30
large 3 | marcel poches; victor entre d .9 .1; son block; +1.6 marcel tourne victor
gros victor | victor regarde bas | victor~: Je n’ai plus personne à qui le raconter.
deux marcel victor 3 | marcel tient balai; +.4 marcel donne victor balai
gros marcel | marcel humeur content | marcel: Raconte. Mais balaie en même temps.
large < 3.6 | victor balaie; victor garde balai; victor humeur content; marcel hanches; marcel oui | 0: La porte n’a jamais été fermée.
`)})();
