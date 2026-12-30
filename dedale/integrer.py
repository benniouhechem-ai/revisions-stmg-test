# python3 dedale/integrer.py : recopie les modules de dedale/atelier/ dans m009.js (entre les repères).
import pathlib
root=pathlib.Path(__file__).resolve().parent.parent
noms=['moteur','etat','dialogues','ressources','animations','scene','ui']
bloc='// ATELIER:DEBUT (généré par dedale/integrer.py — modifier les sources dans dedale/atelier/)\n'+''.join((root/'dedale/atelier'/(n+'.js')).read_text() for n in noms)+'// ATELIER:FIN\n'
p=root/'m009.js'; t=p.read_text()
if '// ATELIER:DEBUT' in t:
    a=t.index('// ATELIER:DEBUT'); b=t.index('// ATELIER:FIN\n')+len('// ATELIER:FIN\n'); t=t[:a]+bloc+t[b:]
else:
    t=bloc+t
p.write_text(t)
