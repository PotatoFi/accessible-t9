/* English T9 dictionary — frequency-ranked (most useful first).
   Order matters: earlier words win ties in prediction.
   To expand: append words at the position matching their usefulness. */
window.T9_DICT_EN = `
yes no i you please thank-you thanks help stop wait pain ok okay sorry
it the to a and is not do have be of that in for on with we he she they
me my your thank hello hi bye love
can could will would should shall must may might need want like know think feel
get got go going going come came see saw look looking say said tell told ask asked
give gave take took make made put keep let try help helping helped
am are was were been being has had did does done
this that these those there here what who which when where why how
all any some more most less much many few little bit lot
now then soon later again still just only even too very really quite
good bad better worse best worst fine great nice terrible awful
big small large tiny long short high low slow fast hard easy heavy light
hot cold warm cool wet dry clean dirty new old
water drink drinking thirsty food eat eating eaten hungry meal breakfast lunch dinner
coffee tea juice milk soup bread straw cup glass spoon fork plate
pain hurts hurting sore ache uncomfortable comfortable itch itchy scratch
tired sleep sleepy sleeping awake rest bed pillow blanket sheet
move moving turn lift raise lower adjust position sit sitting stand up down
left right forward back backward side over under
arm arms leg legs hand hands foot feet finger head face eye eyes ear ears
mouth nose neck shoulder shoulders chest stomach hip knee toe skin hair
breathe breathing breath air cough choke suction mask tube vent ventilator oxygen
doctor nurse carer caregiver therapist hospital clinic appointment medicine
medication pill pills dose morphine painkiller cream drops
chair wheelchair table desk lamp light lights door window curtain room
bathroom toilet shower wash washing teeth brush shave dress dressing change
phone tablet computer screen tv television music radio volume louder quieter
book page news film movie show channel song playlist
wife husband partner son daughter mother father mom dad mum brother sister
family friend friends kid kids child children grandchild visitor
name home house car outside inside garden walk street shop
today tomorrow yesterday morning afternoon evening night tonight
minute minutes hour hours day days week weeks month months year years
time o'clock early late soon already ready almost finished done
monday tuesday wednesday thursday friday saturday sunday weekend
january february march april may june july august september october november december
stop start wait hold pause continue enough finish again repeat
open close on off yes-please no-thank-you maybe sure exactly perhaps
happy sad angry upset scared worried calm bored lonely proud grateful
funny boring interesting beautiful important difficult possible
because if but so however though although unless while until since
and-then also besides instead anyway actually maybe probably definitely
always never sometimes often usually rarely again once twice
something nothing anything everything someone nobody anybody everybody
somewhere nowhere anywhere everywhere together alone myself yourself
work working job money buy pay cost cheap expensive
weather rain raining sun sunny snow wind cloudy
talk talking speak speaking listen hearing understand understood explain
read reading write writing type typing spell word words letter sentence
call calling text message email answer question
thank-you good-morning good-night see-you excuse-me
one two three four five six seven eight nine ten
eleven twelve twenty thirty forty fifty hundred first second third next last guy lol love chicken chickens predict predictive oh main problem dictionary demo saving it's
`.trim().split(/\s+/);
