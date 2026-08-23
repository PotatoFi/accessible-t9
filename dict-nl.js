/* Dutch T9 dictionary — frequency-ranked (most useful first).
   Order matters: earlier words win ties in prediction.
   Hyphenated entries are phrase shortcuts: typed as one code, inserted with spaces.
   Accented letters are folded to their base letter when computing key codes. */
window.T9_DICT_NL = `
ik je jij u het de een en is niet dat die in te van op met voor aan er maar om ook
als ze zij we wij hij hem haar hun ons jullie mij mijn jouw uw zich
ja nee oke goed graag alsjeblieft alstublieft dank bedankt sorry hallo hoi dag doei
kan kun kunt kunnen kon moet moeten moest mag mogen wil wilt willen wou zou zal zullen
heb hebt heeft hebben had hadden ben bent zijn was waren geweest
word wordt worden werd doe doet doen deed ga gaat gaan ging kom komt komen kwam
zie ziet zien zag weet weten wist zeg zegt zeggen zei maak maakt maken maakte
geef geeft geven gaf neem neemt nemen nam help helpt helpen hielp
denk denkt denken voel voelt voelen vind vindt vinden begrijp begrijpt begrijpen
dit deze dat die daar hier wat wie welke wanneer waar waarom hoe
al alles allemaal iets niets iemand niemand ergens nergens overal samen alleen
nu dan straks later weer nog even al meteen eerst daarna eindelijk klaar
heel erg veel weinig meer minder genoeg te ook maar alleen precies bijna
goed slecht beter slechter best mooi lelijk fijn prima lekker vies
groot klein lang kort hoog laag langzaam snel makkelijk moeilijk zwaar licht
warm koud heet koel nat droog schoon nieuw oud
water drinken dorst eten honger maaltijd ontbijt lunch avondeten
koffie thee sap melk soep brood rietje beker glas vork lepel bord
pijn zeer au ongemakkelijk comfortabel jeuk krabben
moe slaap slapen wakker rusten bed kussen deken laken
bewegen draaien tillen omhoog omlaag verschuiven positie zitten staan liggen
links rechts vooruit achteruit terug naast boven onder
arm armen been benen hand handen voet voeten vinger hoofd gezicht oog ogen oor oren
mond neus nek hals schouder schouders borst buik heup knie teen huid haar
ademen adem lucht hoesten stikken uitzuigen masker slang beademing zuurstof
dokter arts verpleegkundige zuster verzorger therapeut ziekenhuis afspraak
medicijn medicatie pil pillen morfine pijnstiller zalf druppels
stoel rolstoel tafel bureau lamp licht lampen deur raam gordijn kamer
badkamer toilet wc douche wassen tanden poetsen scheren aankleden verschonen
telefoon tablet computer scherm tv televisie muziek radio volume harder zachter
boek pagina nieuws film serie zender liedje
vrouw man partner zoon dochter moeder vader mama papa broer zus
familie vriend vriendin vrienden kind kinderen kleinkind bezoek
naam huis thuis auto buiten binnen tuin wandelen straat winkel
vandaag morgen gisteren ochtend middag avond nacht vanavond vannacht
minuut minuten uur uren dag dagen week weken maand maanden jaar jaren
tijd vroeg laat bijna klaar begonnen afgelopen
maandag dinsdag woensdag donderdag vrijdag zaterdag zondag weekend
januari februari maart april mei juni juli augustus september oktober november december
stop stoppen wacht wachten pauze doorgaan genoeg opnieuw nogmaals
open dicht aan uit misschien zeker echt eigenlijk waarschijnlijk
blij verdrietig boos bang zorgen rustig verveeld eenzaam trots dankbaar
grappig saai interessant belangrijk moeilijk mogelijk onmogelijk
omdat want als maar dus toch hoewel tenzij terwijl totdat sinds
altijd nooit soms vaak meestal zelden eens tweemaal
werk werken baan geld kopen betalen duur goedkoop
weer regen regent zon zonnig sneeuw wind bewolkt
praten spreken luisteren horen uitleggen vertellen vragen antwoord vraag
lezen schrijven typen spellen woord woorden letter zin
bellen telefoneren bericht mail
dank-je dank-u goedemorgen goedemiddag goedenavond welterusten tot-ziens
hoe-gaat-het ik-hou-van-jou niet-doen wacht-even nog-een-keer
een twee drie vier vijf zes zeven acht negen tien
elf twaalf twintig dertig veertig vijftig honderd eerste tweede derde volgende laatste
`.trim().split(/\s+/);
