import Header from '../../components/Header';
import Link from '../../components/Link';
import ScrollContainer from '../../components/ScrollContainer';
import Defense from '../../components/monsters/Defense';
import Info from '../../components/monsters/Info';
import Offense from '../../components/monsters/Offense';
import SpellBlock from '../../components/monsters/SpellBlock';
import Stats from '../../components/monsters/Stats';
import Ecology from '../../components/monsters/Ecology';
import AffInfo from '../../components/AfflictionInfo';
const _golem_adamantine_golem = {title: "Adamantine Golem", jsx: <><p><em>This huge construct of black metal is all spikes and armor, save for several forge-like stacks that burn atop its crown and back.</em></p>
<Header full><span>Adamantine Golem</span><span>CR 19</span></Header>
<div className="reduce">
<Info source={[["Bestiary 2",134]]} xp="204,800" n huge construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[33,7,33]} mod="-1 Dex, +26 natural, -2 size" hp={[205,"30d10+40"]} fh="10" fort="+10" ref="+9" will="+10" def={[["indestructible","indestructible"]]} dr="15/epic" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 slams +41 (6d10+13/19-20)" space="15" reach="15" specAtt={[["destructive strike","destructive strike"]]} trample="6d10+19, DC 38" />
<Stats atts={[36,9,0,0,11,1]} bab={30} cmb={45} cmd={54} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Destructive Strike (Ex)</strong> An adamantine golem's slam attacks threaten a critical hit on a 19 or 20. In addition, whenever an adamantine golem scores a critical hit, it deals 6d10+13 points of damage to the target's armor or shield in addition to the normal damage, as if it had also made a successful sunder combat maneuver.</p>
<p><strong>Indestructible (Ex)</strong> An adamantine golem is nearly impossible to destroy. Even if reduced below 0 hit points, its fast healing continues to restore hit points, though the golem is helpless unless above 0 hit points. It can only be permanently destroyed if reduced to negative hit points and then decapitated using an adamantine vorpal weapon-alternatively, miracle or wish can be used to slay it while it is at negative hit points.</p>
<p><strong>Immunity to Magic (Ex)</strong> An adamantine golem is immune to any spell or spell-like ability that allows spell resistance, except as noted below.</p>
<ul>
<li><Link to="/spell/transmute_metal_to_wood">Transmute metal to wood</Link> <Link to="/spell/slow">slows</Link> an adamantine golem for 1d4 rounds, during which time its damage reduction is reduced to 15/adamantine (no save).</li>
</ul>
<Header sub>Description</Header>
<p>Made using one of the hardest and most precious substances, the adamantine golem is a deadly work of art. It can crush the life from foes that dare to get in its way and is nearly impossible to permanently destroy. The vast amount of adamantine required to build even one of these destructive golems is so significant that most worlds do not have enough resources, forcing the creator to travel to the Plane of Earth or remote Outer Planes simply to gather the raw materials needed to build the golem's body.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A adamantine golem's body is made of more than 4,000 pounds of adamantine, mithral, gold, platinum, and other metals worth a total of 100,000 gp.</p>
<p><strong>CL</strong> 20th; <strong>Price</strong> 600,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/crushing_hand">crushing hand</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/heal">heal</Link>, <Link to="/spell/stoneskin">stoneskin</Link>, <Link to="/spell/wish">wish</Link>, creator must be caster level 20th; <strong>Skill</strong> Craft (sculpture) DC 35; <strong>Cost</strong> 350,000 gp</p>
</>};
const _golem_alchemical_golem = {title: "Alchemical Golem", jsx: <><p><em>A rickety construction of glass tubing, metal, and wood convey the brain and two eyes afloat in this figure's glass skull.</em></p>
<Header full><span>Alchemical Golem</span><span>CR 9</span></Header>
<div className="reduce">
<Info source={[["Bestiary 2",135]]} xp="6,400" n large construct init={4} dv={60} llv pcp={0} />
<Defense ac={[23,13,19]} mod="+4 Dex, +10 natural, -1 size" hp={[96,"12d10+30"]} fort="+4" ref="+8" will="+4" dr="10/adamantine or bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 slams +19 (2d8+8 plus alchemy)" ranged="bomb +15 (8d6 energy damage)" space="10" reach="10" specAtt={[["alchemy","alchemy"],["bombs","bombs"],["splash","splash"]]} />
<Stats atts={[27,18,0,0,11,1]} bab={12} cmb={21} cmd={35} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Alchemy (Ex)</strong> When an alchemical golem strikes a foe, the attack has an additional random effect, chosen from the options below. The attack can either deal 1d6 points of acid, cold, electricity, or fire damage, or cause the target to become sickened (Fortitude DC 16 negates) or entangled (Reflex DC 16 negates) for 1d4 rounds. These save DCs are Constitution-based.</p>
<p><strong>Bombs (Ex)</strong> As a standard action, an alchemical golem can throw a bomb as a ranged touch attack to a distance of 60 feet (no range increment). If the attack misses, treat it as a <Link to="/rule/throw_splash_weapon">thrown splash weapon</Link> to determine where it lands. Anyone struck by an alchemical golem's bomb takes 8d6 points of acid, cold, electricity, or fire damage (determine type randomly). All creatures adjacent to the location where the bomb hits take 1d6 points of energy damage of the same type.</p>
<p><strong>Immunity to Magic (Ex)</strong> An alchemical golem is immune to spells or spell-like abilities that allow spell resistance, save for spells with the sonic descriptor. Shatter damages an alchemical golem as if it were a crystalline creature.</p>
<p><strong>Splash (Ex)</strong> Any strike on an alchemical golem with a non-reach melee weapon deals 1 point of acid, cold, electricity, or fire damage (determine type randomly) to the attacker. This amount increases to 1d6 points of damage if the attack is a critical hit.</p>
<Header sub>Description</Header>
<p>This golem is a walking alchemical nightmare, capable of inflicting all manner of painful wounds on its foes. Its ability to follow orders is granted by the otherwise mindless humanoid brain that floats in its dome-like head, while its animating force is a curious combination of alchemy and elemental spirits bound into the fluids and metals of its body.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>An alchemical golem's body is made of alchemical gear weighing 1,000 pounds and worth a total of 3,000 gp.</p>
<p><strong>CL</strong> 10th; <strong>Price</strong> 33,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/gentle_repose">gentle repose</Link>, <Link to="/spell/major_creation">major creation</Link>, <Link to="/spell/resist_energy">resist energy</Link>, <Link to="/spell/telekinesis">telekinesis</Link>, creator must be caster level 10th; <strong>Skill</strong> Craft (alchemy) DC 20; <strong>Cost</strong> 18,000 gp</p>
</>};
const _golem_behemoth_golem = {title: "Behemoth Golem", jsx: <><Header full><span>Behemoth Golem</span><span>CR 17</span></Header>
<div className="reduce">
<Info source={[["Lost Kingdoms",40]]} xp="102,400" n colossal construct init={-1} dv={60} llv pcp={2} />
<Defense ac={[31,1,31]} mod="-1 Dex, +30 natural, -8 size" hp={[206,"23d10+80"]} fort="+7" ref="+6" will="+9" dr="15/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="gore +31 (4d8+16), 2 slams +31 (3d6+16)" space="30" reach="30" specAtt={[["quake","quake"]]} trample="3d6+24, DC 37" />
<Stats atts={[42,9,0,0,15,1]} bab={23} cmb={47} cmd={56} cmdP="60 vs. trip" sq="castle" />
<Ecology env="temperate and warm deserts" org="solitary" treasure={{"I":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Castle (Ex)</strong> A behemoth golem has a small stronghold built onto its back. Up to eight Medium creatures can occupy this tower by climbing onto the behemoth golem with a DC 25 Climb check (DC 10 if the golem is willing). A creature occupying the tower can choose either to hide in the castle's interior, gaining total cover as long as it remains within the structure but losing the ability to attack anything outside of the tower, or to stand on the parapet around the perimeter of the tower, gaining partial cover thanks to the battlement surrounding the walkway. A behemoth golem's castle moves with the creature itself, and though creatures occupying the castle count a Behemoth Golem as occupying the same square as the golem, they cannot be engaged in melee unless their opponent is also occupying the castle.</p>
<p>A behemoth golem can shake off unwanted occupants by making a combat maneuver check as a full-round action; any creatures currently occupying the castle must succeed at a Reflex save (DC equal to the result of the behemoth golem's combat maneuver check). Creatures standing on the parapet that fail their save fall out of the castle, landing in the nearest empty square and taking 5d6 points of falling damage (6d6 if standing on the uppermost parapet); creatures hiding within the castle that fail their saves are jumbled about and take 10d6 points of bludgeoning damage (Reflex DC for half damage).</p>
<p><strong>Immunity to Magic (Su)</strong> A behemoth golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and abilities function differently against the creature.</p>
<ul>
<li>A <Link to="/spell/stone_to_flesh">stone to flesh</Link> spell negates a behemoth golem's damage reduction for 1 round.</li>
<li>A <Link to="/spell/transmute_rock_to_mud">transmute rock to mud</Link> spell slows a behemoth golem as the <Link to="/spell/slow">slow</Link> spell for 1d4 rounds (no save).</li>
<li>A magical attack that deals acid damage heals 1 point of damage for each 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A behemoth golem gets no save against acid effects.</li>
</ul>
<p><strong>Quake (Su):</strong> As a standard action once per day, a behemoth golem can stomp its two front feet down, creating a ripple of destruction in a 60-foot cone. This effect is otherwise identical to <Link to="/spell/earthquake">earthquake</Link> (caster level 17th).</p>
<Header sub>Description</Header>
<p>Behemoth golems are elephantine constructs once crafted by the artificers of the ancient Jistka Imperium. Rather than use elemental spirits to fuel the constructs' animation, artificers made pacts with demons, daemons, and devils from the evil Outer Planes, and bound their spirits to these titanic horrors to bring them to life. Though from a distance they resemble armored mammoths with a castle attached to their back, a behemoth golem's flesh is in fact made of tons of mined stone, and its tusks and teeth are carved from rare minerals similar in density to ivory.</p>
<p>The main body of a behemoth golem is 40 feet tall, with the highest part of the tower reaching 60 feet.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>While the methods for creating a behemoth golem are largely considered lost along with so much Jistkan lore, a character who finds herself in possession of one of Jistka's fabled behemoth golem manuals gains the knowledge required to construct such a mammoth being. A behemoth golem is built from 70,000 pounds of rocks and rare minerals treated with profane oils worth 25,000 gp.</p>
<h3 id="monster-golem_behemoth_golem-behemoth-golem">Behemoth Golem</h3>
<p><strong>CL</strong> 18th; <strong>Price</strong> 305,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <em>earthquake,</em> <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/mages_magnificent_mansion">mage's magnificent mansion</Link>, <Link to="/spell/wish">wish</Link>, creator must be at least caster level 18th; <strong>Skill</strong> Craft (stonemasonry) and Knowledge (history) DC 26; <strong>Cost</strong> 165,000 gp</p>
</>};
const _golem_blood_golem = {title: "Blood Golem", jsx: <><p><em>A tower of blood in humanoid form sloshes within the clotted surface that holds it in a stable form.</em></p>
<Header full><span>Blood Golem</span><span>CR 6</span></Header>
<div className="reduce">
<Info source={[["Bestiary 4",130]]} xp="2,400" n medium construct init={4} dv={60} llv blindsight={60} pcp={2} />
<Defense ac={[20,14,16]} mod="+4 Dex, +6 natural" hp={[64,"8d10+20"]} fort="+2" ref="+6" will="+4" amorph dr="5/bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} weak={["vulnerable to bleed"]} />
<Offense sp={10} melee={<>2 slams +10 (2d6+2 plus bleed and <Link to="/umr/grab">grab</Link>)</>} bleed="1d6" bDrain="1d2 Con" constrict="2d6+2 plus bleed" />
<Stats atts={[14,19,0,0,14,1]} bab={8} cmb={10} cmbP="+14 grapple" cmd={24} sq={<>clotted skin, <Link to="/umr/compression">compression</Link></>} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Blood Drain (Su)</strong> A blood golem heals 5 hit points each round it drains blood.</p>
<p><strong>Clotted Skin (Ex)</strong> A blood golem can congeal its surface into a hard skin as a full-round action, allowing it to assume a vaguely humanoid form. With its skin, it gains DR 5/bludgeoning, natural armor +6, and speed 30, but loses its amorphous and compression abilities. It can liquefy this skin as a full-round action, losing its DR and natural armor, changing its speed to 10 feet, and regaining the amorphous and compression abilities. The golem normally maintains its congealed skin, liquefying itself only when it has to pass through obstacles that would hinder its solid form.</p>
<p><strong>Immunity to Magic (Ex)</strong> A blood golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature.</p>
<ul>
<li>Cure spells affect it as if it were a living creature, but only cure the minimum amount of damage.</li>
<li>Spells and effects that specifically affect blood (such as <Link to="/spell/boiling_blood">boiling blood</Link>) affect it normally.</li>
</ul>
<p><strong>Vulnerable to Bleed (Ex):</strong> Bleed effects, blood drain, and attacks that target a creature's blood affect a blood golem normally. The golem can spend a full-round action to harden its clotted outer shell to end a bleed effect.</p>
<Header sub>Description</Header>
<p>A blood golem is an animate mass of living blood. It can creep about in liquid form like an ooze, or create a thick skin made up of coagulated blood that allows it to walk upright like a person.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A blood golem's body must be constructed from the fresh blood of approximately 20 Medium creatures and alchemical fluids worth at least 500 gp.</p>
<p><strong>CL</strong> 7th; <strong>Price</strong> 22,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/bleed">bleed</Link>, <Link to="/spell/cure_critical_wounds">cure critical wounds</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, creator must be caster level 12th; <strong>Skill</strong> Craft (alchemy) DC 17; <strong>Cost</strong> 11,500 gp</p>
</>};
const _golem_bone_golem = {title: "Bone Golem", jsx: <><p><em>This horrific humanoid figure is a mass of bones and skulls tied together with slick ropes of sinew.</em></p>
<Header full><span>Bone Golem</span><span>CR 8</span></Header>
<div className="reduce">
<Info source={[["Bestiary 3",133]]} xp="4,800" n large construct init={6} dv={60} llv pcp={0} />
<Defense ac={[21,11,19]} mod="+2 Dex, +10 natural, -1 size" hp={[90,"11d10+30"]} fort="+3" ref="+5" will="+3" dr="5/adamantine and bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="bite +14 (1d8+4), 2 slams +14 (2d6+4)" space="10" reach="10" specAtt={[["bone prison ranged touch 12","bone prison (ranged touch +12)"]]} />
<Stats atts={[18,15,0,0,10,1]} bab={11} cmb={16} cmbP="+20 disarm or grapple" cmd={28} feats={[["Improved Initiative",<sup>B</sup>]]} />
<p className="spells indented"><sup><strong>B</strong></sup> Bonus feat.</p>
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Bone Prison (Ex)</strong> As a standard action, a bone golem can throw some of its bones at a creature within 30 feet - it must make a ranged touch attack to hit. These bones magically duplicate and form a cage surrounding struck creatures. Each round, the cage makes a combat maneuver check to deal the golem's slam damage, using the golem's CMB. If the check fails, the target is still trapped but takes no damage. The target can escape the grapple normally, or can break out of the bones by dealing 15 points of damage to the prison, which has the same AC, DR, and saves as the bone golem itself. Damage to the prison has no effect on the golem. The golem can only have one bone prison active at a time. If it wishes to create a second one, it (or some other creature) must first destroy the existing one.</p>
<p><strong>Immunity to Magic (Ex)</strong> A bone golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and abilities function differently against the creature, as noted below.</p>
<ul>
<li>Magical effects that heal living creatures slow a bone golem (as the <Link to="/spell/slow">slow</Link> spell) for 1d4 rounds (no save).</li>
<li>A magical attack that deals negative energy damage breaks any slow effect on the golem and heals 1 point of damage for every 3 points of damage the attack would otherwise deal. If the healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A bone golem gets no saving throw against attacks that deal negative energy damage.</li>
<li>A <Link to="/spell/raise_dead">raise dead</Link>, <Link to="/spell/resurrection">resurrection</Link>, or <Link to="/spell/true_resurrection">true resurrection</Link> spell negates its DR and immunity to magic for 1 minute.</li>
</ul>
<Header sub>Description</Header>
<p>Bone golems are most often crafted as guardians of tombs - and sometimes formed from the very corpses they guard.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>The golem's body consists of bones from at least a dozen Medium or larger skeletons. The bones must be treated with oils and shellac worth 1,000 gp.</p>
<p><strong>CL</strong> 9th; <strong>Price</strong> 41,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/telekinesis">telekinesis</Link>, and either <Link to="/spell/animate_dead">animate dead</Link> or <Link to="/spell/animate_objects">animate objects</Link>, creator must be at least caster level 9th; <strong>Skill</strong> Craft (sculpture) or Heal DC 15; <strong>Cost</strong> 21,000 gp</p>
</>};
const _golem_brass_golem = {title: "Brass Golem", jsx: <><p><em>This towering brass statue, built to resemble an evil horned humanoid, carries a gigantic curved sword in its metal fists.</em></p>
<Header full><span>Brass Golem</span><span>CR 14</span></Header>
<div className="reduce">
<Info source={[["Bestiary 3",134],["Pathfinder #24: The Final Wish",84]]} xp="38,400" n huge construct init={0} senSpell={["see invisibility"]} dv={60} llv pcp={1} />
<Defense ac={[30,8,30]} mod="+22 natural, -2 size" hp={[150,"20d10+40"]} fort="+6" ref="+6" will="+7" dr="15/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, fire, magic</>} />
<Offense sp={40} melee="brass falchion +29 (3d6+11/18-20 plus 2d6 fire), slam +29 (2d6+11 plus 2d6 fire)" space="15" reach="15" brWeap="DC 20" heat="2d6 fire" />
<SpellBlock id="1" sla={{"cl":17,"con":"+12","content":[{"constant":true,"content":<Link to="/spell/see_invisibility">see invisibility</Link>}]}} />
<Stats atts={[32,11,0,0,13,1]} bab={20} cmb={33} cmd={43} sq="death throes, brass falchion" />
<Ecology env="any" org="solitary or watch (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Brass Falchion (Ex)</strong> A brass golem's falchion deals damage as a Huge falchion, but is actually a primary natural attack, not a manufactured weapon, and cannot be disarmed.</p>
<p><strong>Breath Weapon (Su)</strong> As a free action once every 1d4 rounds, a brass golem can expel a cloud of smoke and cinders that fills a 20-foot cube. This functions as an incendiary cloud that persists for 1d6 rounds, dealing 6d6 points of fire damage (DC 20 Reflex for half). The save DC is Constitution-based.</p>
<p><strong>Death Throes (Ex)</strong> A brass golem explodes when it is destroyed. All creatures within 30 feet of the golem take 12d8 points of fire damage (DC 20 Reflex for half). The save DC is Constitution-based.</p>
<p><strong>Immunity to Magic (Ex)</strong> A brass golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature.</p>
<ul>
<li>A magical attack that deals cold damage slows a brass golem (as per the <Link to="/spell/slow">slow</Link> spell) for 1d6 rounds, with no saving throw.</li>
<li>A magical attack that deals fire damage breaks any slow effect on the golem and heals 1 point of damage for each 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A brass golem gets no save against fire effects.</li>
</ul>
<Header sub>Description</Header>
<p>Implacable automatons of elemental fire and extraplanar brass, brass golems stand sentinel over the palaces, treasuries, and harems of their creators. Brass golems are 24 feet tall and weigh 18,000 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>Crafting a brass golem requires 18,000 pounds of brass, cast with several rare mineral solutions and ore compounds that cost at least 20,000 gp.</p>
<p><strong>CL</strong> 17th; <strong>Price</strong> 180,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/incendiary_cloud">incendiary cloud</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <em>see invisibility,</em> creator must be caster level 17th; <strong>Skill</strong> Craft (armor) or Craft (blacksmithing) DC 22; <strong>Cost</strong> 100,000 gp</p>
</>};
const _golem_cannon_golem = {title: "Cannon Golem", jsx: <><p><em>This collection of jagged metal rears up into a humanoid form, its enormous cannon tracking movement with mechanical precision.</em></p>
<Header full><span>Cannon Golem</span><span>CR 15</span></Header>
<div className="reduce">
<Info source={[["Bestiary 3",135]]} xp="51,200" n large construct init={7} dv={60} llv pcp={2} />
<Defense ac={[31,16,24]} mod="+7 Dex, +15 natural, -1 size" hp={[140,"20d10+30"]} fort="+6" ref="+13" will="+8" dr="15/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 slams +29 (2d10+10)" ranged="cannon +26/+21 (6d6+7/19-20/&times;4)" space="10" reach="10" specAtt={[["cannon","cannon"]]} />
<Stats atts={[30,24,0,0,15,2]} bab={20} cmb={31} cmd={48} feats={[["Improved Critical",<><sup>B</sup> (cannon)</>]]} sq="alloyed, blasting critical, gun training" />
<p className="spells indented"><sup><strong>B</strong></sup> Bonus feat.</p>
<Ecology env="any land" org="solitary or pair" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Alloyed (Ex)</strong> A cannon golem's slam and cannon attacks count as adamantine, cold iron, and silver for the purpose of overcoming damage reduction.</p>
<p><strong>Blasting Critical (Ex)</strong> When a cannon golem confirms a critical hit with a slam attack, it can make one cannon attack against that target as a free action (as long as the cannon is loaded).</p>
<p><strong>Cannon (Ex)</strong> The golem's cannon has a range increment of 100 feet and deals 6d6 points of bludgeoning and piercing damage on a hit with a &times;4 critical modifier. The cannon's magazine can hold up to 20 cannonballs at a time-reloading a single cannonball into this magazine is a standard action for the golem, while loading a cannonball into the cannon itself to fire it is a swift action; this allows the golem to take two shots per round with the cannon.</p>
<p><strong>Gun Training (Ex)</strong> A cannon golem adds its Dex modifier to the damage dealt by its cannon.</p>
<p><strong>Immunity to Magic (Ex)</strong> A cannon golem is immune to spells and spell-like abilities that allow spell resistance. Certain spells and effects function differently against it, as noted below.</p>
<ul>
<li>Any spell with the water descriptor that affects a cannon golem renders its cannon unusable for 1 round (no save).</li>
<li>A <Link to="/spell/heat_metal">heat metal</Link> spell causes the golem's cannon to instantly backfire, dealing 6d6 points of damage to the golem and staggering it for 1 round (no save).</li>
</ul>
<Header sub>Description</Header>
<p>A cannon golem's internal workings are a mechanical labyrinth; its extradimensional pockets constantly process new black powder. A cannon golem stands 12 feet tall.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A cannon golem is built from 2,000 pounds of adamantine, brass, cold iron, and mithral.</p>
<p><strong>CL</strong> 17th; <strong>Price</strong> 200,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/plane_shift">plane shift</Link> or <Link to="/spell/secret_chest">secret chest</Link>, creator must be caster level 17th; <strong>Skill</strong> Craft (siege engine) and Knowledge (engineering) DC 25; <strong>Cost</strong> 105,000 gp</p>
</>};
const _golem_carrion_golem = {title: "Carrion Golem", jsx: <><p><em>A lurching mash-up of rotting flesh, jagged bone, and coarse hair, this humanoid monstrosity reeks of death and decay.</em></p>
<Header full><span>Carrion Golem</span><span>CR 4</span></Header>
<div className="reduce">
<Info source={[["Bestiary 2",136],["Pathfinder #7: Edge of Anarchy",78]]} xp="1,200" n medium construct init={1} dv={60} llv blindsense={10} pcp={0} aura={<>foul <Link to="/umr/stench">stench</Link> (DC 12, 1 round)</>} />
<Defense ac={[17,11,16]} mod="+1 Dex, +6 natural" hp={[42,"4d10+20"]} fort="+1" ref="+2" will="+1" dr="5/bludgeoning or slashing" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 slams +7 (1d8+3 plus disease)" specAtt={[["plague carrier","plague carrier"]]} />
<Stats atts={[17,12,0,0,11,1]} bab={4} cmb={7} cmd={18} />
<Ecology env="any land" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Foul Stench (Ex)</strong> This functions as the stench ability, but causes affected creatures to be nauseated rather than sickened.</p>
<p><strong>Immune to Magic (Ex)</strong> A carrion golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li><Link to="/spell/gentle_repose">Gentle repose</Link> causes a carrion golem to become stiff and helpless for 1d4 rounds if it fails a Will save against the spell.</li>
<li><Link to="/spell/animate_dead">Animate dead</Link> causes the various parts of the golem's body to shudder and tear, dealing 1d6 points of damage per caster level to the golem (no save).</li>
<li>Any magical attack that deals cold or fire damage slows a carrion golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds (no save).</li>
<li>Any magical attack that deals electricity damage hastes a carrion golem (as the <Link to="/spell/haste">haste</Link> spell) for 2d6 rounds.</li>
</ul>
<p><strong>Plague Carrier (Ex):</strong> When a carrion golem is created, its creator infects it with a specific disease. The carrion golem can then infect those it strikes with its slams with this disease-most carrion golems inflict <Link to="/disease/filth_fever">filth fever</Link>, but at DC 14. The save DC is Constitution-based and includes a +2 racial bonus.</p>
<Header sub>Description</Header>
<p>Carrion golems are made from the partially decayed parts of numerous dead creatures-no two carrion golems are exactly alike in appearance. Most are created from the corpses of humanoid creatures that are then augmented here and there with parts taken from animals, resulting in a monster that stands 6 feet tall and weighs 120 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A carrion golem's body can be constructed using at least two Medium corpses and four smaller corpses. Special reagents worth 500 gp are also required.</p>
<p><strong>CL</strong> 7th; <strong>Price</strong> 10,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/contagion">contagion</Link>, <Link to="/spell/false_life">false life</Link>, <Link to="/spell/gentle_repose">gentle repose</Link>, <Link to="/spell/lesser_geas">lesser geas</Link>, creator must be caster level 7th; <strong>Skill</strong> Craft (leather) or Heal DC 13; <strong>Cost</strong> 5,500 gp</p>
</>};
const _golem_clay_golem = {title: "Clay Golem", jsx: <><p><em>This lumbering figure is sculpted from soft clay. It wears filthy rags and crude jewelry, and its face is only vaguely humanoid.</em></p>
<Header full><span>Clay Golem</span><span>CR 10</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",159]]} xp="9,600" n large construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[24,8,24]} mod="-1 Dex, +16 natural, -1 size" hp={[101,"13d10+30"]} fort="+4" ref="+3" will="+4" dr="10/adamantine and bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="2 slams +19 (2d10+7 plus cursed wound)" space="10" reach="10" specAtt={[["berserk","berserk"],["haste","haste"]]} />
<Stats atts={[24,9,0,0,11,1]} bab={13} cmb={21} cmd={30} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Berserk (Ex)</strong> When a clay golem enters combat, there is a cumulative 1% chance each round that its elemental spirit breaks free and the golem goes berserk. This chance resets to 0% after one minute of inactivity. A berserk golem attacks the nearest living creature or smashes some object smaller than itself if no creature is within reach. Once it goes berserk, no known method can reestablish control.</p>
<p><strong>Cursed Wound (Ex)</strong> The damage a clay golem deals doesn't heal naturally and resists magical healing. A character attempting to use magical healing on a creature damaged by a clay golem must succeed on a DC 26 caster level check, or the healing has no effect on the injured creature.</p>
<p><strong>Haste (Su)</strong> After it has engaged in at least 1 round of combat, a clay golem can <Link to="/spell/haste">haste</Link> itself once per day as a free action. The effect lasts 3 rounds and is otherwise the same as the spell.</p>
<p><strong>Immunity to Magic (Ex)</strong> A clay golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/move_earth">move earth</Link> spell drives the golem back 120 feet and deals 3d12 points of damage to it (no save).</li>
<li>A <Link to="/spell/disintegrate">disintegrate</Link> spell slows the golem (as the <Link to="/spell/slow">slow</Link> spell) for 1d6 rounds and deals 1d12 points of damage (no save).</li>
<li>An <Link to="/spell/earthquake">earthquake</Link> spell cast directly at a clay golem stops it from moving on its next turn and deals 5d10 points of damage (no save).</li>
<li>Any magical attack against a clay golem that deals acid damage heals 1 point of damage for every 3 points of damage it would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A clay golem gets no saving throw against magical attacks that deal acid damage.</li>
</ul>
<Header sub>Description</Header>
<p>A clay golem wears no clothing except for a metal or stiff leather garment around its hips. It stands over 8 feet tall and weighs 600 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A clay golem's body must be sculpted from a single block of clay weighing at least 1,000 pounds, treated with rare oils and powders worth 1,500 gp.</p>
<p><strong>CL</strong> 11th; <strong>Price</strong> 41,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/bless">bless</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/prayer">prayer</Link>, <Link to="/spell/resurrection">resurrection</Link>, creator must be caster level 11th; <strong>Skill</strong> Craft (sculptures) or Craft (pottery) DC 16; <strong>Cost</strong> 21,500 gp</p>
</>};
const _golem_clockwork_golem = {title: "Clockwork Golem", jsx: <><p><em>A vaguely humanoid shape made of metal lurches to life with the grinding whir and frantic ticking of hundreds of gears.</em></p>
<Header full><span>Clockwork Golem</span><span>CR 12</span></Header>
<div className="reduce">
<Info source={[["Bestiary 2",137]]} xp="19,200" n large construct init={1} dv={60} llv pcp={0} />
<Defense ac={[26,10,25]} mod="+1 Dex, +16 natural, -1 size" hp={[118,"16d10+30"]} fort="+5" ref="+6" will="+5" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee={<>2 slams +23 (2d10+8 plus <Link to="/umr/grab">grab</Link>)</>} space="10" reach="10" specAtt={[["death burst","death burst"],["grind","grind"],["wall of gears","wall of gears"]]} />
<Stats atts={[27,12,0,0,11,1]} bab={16} cmb={25} cmbP="+29 grapple" cmd={36} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Death Burst (Ex)</strong> When a clockwork golem is reduced to 0 or fewer hit points, it explodes in a shower of razor-sharp gears and debris. All creatures within a 10-foot burst take 12d6 points of slashing damage - a DC 18 Reflex save results in half damage. The save DC is Constitution-based.</p>
<p><strong>Grind (Ex)</strong> A clockwork golem deals an additional 2d10+12 points of slashing damage when it makes a successful grapple check as razor-sharp gears and blades emerge from its body to grind and slice its foe.</p>
<p><strong>Immunity to Magic (Ex)</strong> A clockwork golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against a clockwork golem, as noted below.</p>
<ul>
<li>A <Link to="/spell/grease">grease</Link> spell cast on the golem causes it to move quickly for 1d6 rounds, as if under the effects of <Link to="/spell/haste">haste</Link>.</li>
<li>A <Link to="/spell/rusting_grasp">rusting grasp</Link> spell deals damage to a clockwork golem normally, and makes the golem staggered for 1d6 rounds (no save).</li>
</ul>
<p><strong>Wall of Gears (Su)</strong> As a standard action, a clockwork golem can fold into a whirling wall of grinding gears measuring 10 feet by 10 feet or 5 feet by 20 feet. Anyone passing through the wall takes 15d6 points of slashing damage. If the wall appears in a creature's space, that creature can attempt a DC 18 Reflex save to leap to one side and avoid the damage entirely. The clockwork golem can take no actions while in this form except to resume its normal form as a move action. A clockwork golem's AC and immunities remain the same while it is in this form.</p>
<Header sub>Description</Header>
<p>Forged from thousands of gears, the clockwork golem is a precision creation. In combat, a clockwork golem is ruthlessly efficient, moving with swift conviction to grind and slice its foes to ribbons.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A clockwork golem's body is made up of hundreds of carefully crafted copper, iron, and silver gears, weighing almost 1,500 pounds, and worth a total of 10,000 gp.</p>
<p><strong>CL</strong> 15th; <strong>Price</strong> 120,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/blade_barrier">blade barrier</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <em>grease,</em> <Link to="/spell/telekinesis">telekinesis</Link>, creator must be caster level 15th; <strong>Skill</strong> Craft (clocks) or Craft (locks) DC 20; <strong>Cost</strong> 65,000 gp</p>
</>};
const _golem_coral_golem = {title: "Coral Golem", jsx: <><p><em>This tall creature appears to be made of wrinkled stone and coral, bits of plant life clinging to its creased body and claw-like hands.</em></p>
<Header full><span>Coral Golem</span><span>CR 9</span></Header>
<div className="reduce">
<Info source={[["Bestiary 4",131],["Isles of the Shackles",47]]} xp="6,400" n large construct init={0} dv={60} llv pcp={0} />
<Defense ac={[21,9,21]} mod="+12 natural, -1 size" hp={[96,"12d10+30"]} fort="+4" ref="+4" will="+4" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 claws +18 (1d6+10/19-20 plus bleed)" space="10" reach="10" bleed="1d6" />
<Stats atts={[24,11,0,0,11,1]} bab={12} cmb={20} cmd={30} feats={[["Improved Critical",<><sup>B</sup> (claw)</>]]} sq="aquatic reconstruction, powerful blows (slam)" />
<p className="spells indented"><sup><strong>B</strong></sup> Bonus feat.</p>
<Ecology env="warm oceans or coastlines" org="solitary or gang (2-5)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Aquatic Reconstruction (Ex)</strong> Whenever a coral golem is touching a body of saltwater of a size equal to or greater than its own size, it gains fast healing 5.</p>
<p><strong>Immunity to Magic (Ex)</strong> A coral golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>Any spell with the water descriptor heals a coral golem 1d6 points of damage per level of the caster (maximum 10d6).</li>
<li><Link to="/spell/transmute_rock_to_mud">Transmute rock to mud</Link> slows a coral golem (as the <Link to="/spell/slow">slow</Link> spell) for 1d6 rounds (no save).</li>
<li><Link to="/spell/transmute_mud_to_rock">Transmute mud to rock</Link> increases the golem's bleed damage to 2d6 for 3 rounds.</li>
<li><Link to="/spell/soften_earth_and_stone">Soften earth and stone</Link> causes a coral golem to lose its damage reduction for 3 rounds.</li>
</ul>
<Header sub>Description</Header>
<p>Coral golems are constructs made entirely of colonies of living coral drawn from the ocean. While their sharpened appendages are capable of performing tasks that require meticulous precision, they are equally useful in martial combat. Wizards and sorcerers employ coral golems to collect delicate specimens of plant life from local beaches, spear and retrieve fish from the ocean for meals, and protect valuable locations such as their masters' homes or veins of minerals and other potent resources. A coral golem is 9 feet tall and weighs 1,000 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A coral golem's body is made of a healthy colony of living coral weighing at least 1,000 pounds, infused with rare organic substances and minerals worth 3,500 gp.</p>
<p><strong>CL</strong> 11th; <strong>Price</strong> 57,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/keen_edge">keen edge</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/water_breathing">water breathing</Link>, creator must be caster level 11th; <strong>Skill</strong> Craft (sculpture) DC 15; <strong>Cost</strong> 30,500 gp</p>
</>};
const _golem_crystal_golem = {title: "Crystal Golem", jsx: <><p><em>This burly humanoid figure is cut from blue crystal that shines with an inner light.</em></p>
<Header full><span>Crystal Golem</span><span>CR 11</span></Header>
<div className="reduce">
<Info source={[["Bestiary 5",126]]} xp="12,800" n large construct init={1} dv={60} llv thoughtsense={60} pcp={3} />
<Defense ac={[26,10,25]} mod="+1 Dex, +16 natural, -1 size" hp={[112,"15d10+30"]} fort="+5" ref="+6" will="+8" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="2 slams +21 (2d8+7)" space="10" reach="10" />
<SpellBlock id="1" sla={{"cl":14,"con":"+17","content":[{"constant":true,"content":<Link to="/spell/ethereal_fists">ethereal fists</Link>}]}} />
<SpellBlock id="2" psy={{"pe":12,"cl":14,"content":<><Link to="/spell/explode_head">explode head</Link> (5 PE, DC 18), <Link to="/spell/mind_thrust_ii">mind thrust II</Link> (2 PE, DC 15)</>,"con":"+17"}} />
<Stats atts={[25,12,0,0,17,1]} bab={15} cmb={23} cmd={34} sq="psychic amplification" />
<Ecology env="any" org="solitary or expatiation (2-5)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Ex)</strong> A crystal golem is immune to spells or spell-like abilities that allow spell resistance. Certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/shatter">shatter</Link> spell damages a crystal golem as if it were a crystalline creature, and slows it (as the <Link to="/spell/slow">slow</Link> spell) for 3 rounds (no saving throw).</li>
<li>A magical attack that deals fire damage ends any slow effect on the golem and heals 1 point of damage for every 3 points of damage the attack would otherwise deal.</li>
<li>Any attempt at direct possession (such as the <Link to="/spell/possession">possession</Link> spell but not <Link to="/spell/dominate_monster">dominate monster</Link>) can affect a crystal golem. The golem does not resist these effects if they come from its creator or targets designated by its creator. Against all other attempts at intrusion, the golem receives a Will save at a +5 bonus.</li>
</ul>
<p><strong>Psychic Amplification (Su)</strong> Each time a creature within 30 feet of a crystal golem uses a psychic spell or spell-like ability, the caster can choose to gain the benefit of either the <Link to="/feat/enlarge_spell">Enlarge Spell</Link>, <Link to="/feat/extend_spell">Extend Spell</Link>, <Link to="/feat/intuitive_spell">Intuitive Spell</Link>, or <Link to="/feat/logical_spell">Logical Spell</Link> metamagic feat without requiring a full-round action to cast. Only one such feat can be applied to a given casting. A crystal golem can use the spell-like abilities from its psychic magic as a swift action, and all its spell-like ability save DCs are Wisdom-based.</p>
<Header sub>Description</Header>
<p>Crystal golems cannot speak, instead emitting a constant hum of psychic energy. A crystal golem is 10 feet tall and weighs 1,800 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A crystal golem's body must be fashioned from 2,750 pounds of cut crystal, costing 7,000 gp.</p>
<p><strong>CL</strong> 15th; <strong>Price</strong> 127,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <em>possession,</em> <Link to="/spell/thoughtsense">thoughtsense</Link>, creator must be caster level 15th; <strong>Skill</strong> Craft (glass) or Craft (jewelry) DC 22; <strong>Cost</strong> 67,000 gp</p>
</>};
const _golem_dragonhide_golem = {title: "Dragonhide Golem", jsx: <><p><em>This massive, hunched monstrosity has a hide that appears to be a mix of reptilian scales of various colors.</em></p>
<Header full><span>Dragonhide Golem</span><span>CR 16</span></Header>
<div className="reduce">
<Info source={[["Construct Handbook",42]]} xp="76,800" n huge construct init={2} dv={60} llv pcp={26} />
<Defense ac={[31,10,29]} mod="+2 Dex, +21 natural, -2 size" hp={[155,"21d10+40"]} fort="+7" ref="+9" will="+7" dr="15/adamantine and magic" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={50} melee="bite +31 (2d8+12), 2 claws +31 (2d6+12), tail slap +26 (2d6+18)" space="15" reach="15" specAtt={[["berserk","berserk"],["powerful tail","powerful tail"],["rampage","rampage"]]} brWeap="copper, red" />
<Stats atts={[34,14,0,0,11,1]} bab={21} cmb={35} cmd={47} sq="draconic grafts (dragon-like senses, grafted head [copper], powerful tail)" />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Berserk (Ex)</strong> When a dragonhide golem enters combat, there is a cumulative 2% chance each round that the lingering primal presence in its draconic grafts overwhelms the golem, causing it to go berserk. It takes 1 minute of inactivity by the golem to reset the golem's berserk chance to 0%; alternatively, the creator can offer the golem a tribute of coins and gems in an attempt to calm the lingering draconic presence. For every 500 gp offered in tribute, the golem's berserk chance is lowered by 1%. Once berserk, the uncontrolled golem goes on a rampage, attacking the nearest living creature or smashing some object smaller than itself if no creature is within reach, then moving on to spread more destruction. The golem's creator, if within 60 feet, can try to regain control by speaking firmly and persuasively to the golem, requiring a successful DC 25 Charisma check.</p>
<p><strong>Breath Weapon (Su)</strong> A dragonhide golem's breath weapon depends on the type of dragon whose head was grafted onto the creature, as summarized on the table below. Regardless of type, a dragonhide golem's breath weapon deals 20d6 points of damage and is usable once every 1d4 rounds. A target that succeeds at a DC 22 Reflex save takes half damage. The save DC is Constitution-based and includes a +2 racial bonus.</p>
<p>To determine a dragonhide golem's breath weapon randomly, roll 1d10 and consult the table below.</p>
<ScrollContainer id="monster-golem_dragonhide_golem--table-0"><table>
<thead>
<tr>
<th>d10</th>
<th>Head Type</th>
<th>Breath Weapon</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Black</td>
<td>100-foot line of acid</td>
</tr>
<tr>
<td>2</td>
<td>Blue</td>
<td>100-foot line of electricity</td>
</tr>
<tr>
<td>3</td>
<td>Brass</td>
<td>100-foot line of fire</td>
</tr>
<tr>
<td>4</td>
<td>Bronze</td>
<td>100-foot line of electricity</td>
</tr>
<tr>
<td>5</td>
<td>Copper</td>
<td>100-foot line of acid</td>
</tr>
<tr>
<td>6</td>
<td>Gold</td>
<td>50-foot cone of fire</td>
</tr>
<tr>
<td>7</td>
<td>Green</td>
<td>50-foot cone of acid</td>
</tr>
<tr>
<td>8</td>
<td>Red</td>
<td>50-foot cone of fire</td>
</tr>
<tr>
<td>9</td>
<td>Silver</td>
<td>50-foot cone of cold</td>
</tr>
<tr>
<td>10</td>
<td>White</td>
<td>50-foot cone of cold</td>
</tr>
</tbody></table></ScrollContainer>
<p><strong>Draconic Grafts (Su, Ex)</strong> Dragonhide golems have several draconic grafts upon their giant bodies to enhance their abilities and defenses. Most dragonhide golems have three draconic grafts; however, the creator can add any number of additional grafts, with each additional graft beyond the third increasing the cost of the golem by 15,000 gp. For every two additional grafts beyond the third, the golem's CR increases by 1. Unless otherwise noted, each draconic graft can be selected only once. Draconic grafts are chosen from those presented below.</p>
<ul>
<li><strong>Dragon-like Senses (Ex):</strong> The dragonhide golem has darkvision out to 120 feet and blindsense out to 60 feet. It can see four times as well as a human in dim light and twice as well in normal light, and it receives a circumstance bonus on Perception checks equal to 5 + the golem's number of Hit Dice. This replaces the golem's standard darkvision of 60 feet and low-light vision.</li>
<li><strong>Elemental Aura (Su):</strong> The dragonhide golem's body is surrounded by an aura of acid, cold, electricity, or fire, dealing 2d6 points of energy damage to all creatures within 10 feet of the golem at the start of its turn. The type of energy damage must be the same as one of the golem's breath weapons. This aura can be activated or dismissed as a free action. If the golem has more than one type of breath weapon, it can select the energy type each round.</li>
<li><strong>Full-Body Scales (Ex):</strong> The dragonhide golem's body is fully encased in a thick layer of dragon scales, increasing its natural armor bonus by 2 and granting it immunity to a single type of energy (and possibly a vulnerability as well), as determined by the type of dragon the scales are taken from. Silver or white dragons grant immunity to cold, but also vulnerability to fire. Blue or bronze dragons grant immunity to electricity. Brass, gold, or red dragons grant immunity to fire, but also vulnerability to cold. If a dragonhide golem is immune to cold and fire, it loses vulnerability to cold and fire. This draconic graft can be selected any number of times. Each time this draconic graft is selected, it gains an additional +2 natural armor bonus and an additional energy immunity (and possibly a vulnerability as well).</li>
<li><strong>Graft Head (Su):</strong> The dragonhide golem's head is formed from one additional type of dragon. Each time this draconic graft is selected, it gains a different type of breath weapon, although the breath weapon is still usable only once every 1d4 rounds. This draconic graft can be selected any number of times.</li>
<li><strong>Powerful Tail (Ex):</strong> The dragonhide golem gains a tail attack usable as a secondary attack. It deals 1-1/2 times its Strength modifier on damage rolls with its tail attack.</li>
<li><strong>Wings (Ex):</strong> A pair of dragon wings are grafted onto the golem's back, granting a fly speed of 100 feet with clumsy maneuverability. This draconic graft can be selected up to four times. Each additional time this draconic graft is selected, it improves the golem's fly speed by 50 feet and its maneuverability by one step, to a maximum fly speed of 250 feet with good maneuverability.</li>
</ul>
<p><strong>Immunity to Magic (Ex)</strong> A dragonhide golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against this creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/flesh_to_stone">flesh to stone</Link> spell slows a dragonhide golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds, with no saving throw.</li>
<li>A <Link to="/spell/rage">rage</Link> spell increases a dragonhide golem's chance to go berserk by 50%, with no saving throw.</li>
</ul>
<p><strong>Rampage (Su)</strong> Whenever a dragonhide golem goes berserk, its draconic grafts are temporarily empowered. It gains a +8 enhancement bonus to Strength, a +4 enhancement bonus to Dexterity, and a +4 enhancement bonus to natural armor. This effect ends when the golem's berserk chance is reset to 0%.</p>
<Header sub>Description</Header>
<p>A dragonhide golem is a terrifying humanoid monstrosity created from the body of a giant with all manner of parts from dragon corpses grafted onto it.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A dragonhide golem's body is often built from the corpse of a Huge giant. The draconic grafts are harvested from the bodies of one or more dragons, depending on the dragon's size and the number of grafts to be used. Typically, the process requires no less than one dragon of Huge size, two of Large size, or four of Medium size. Special unguents made from dragon's blood and magical bindings worth 9,000 gp are also required for the grafting process.</p>
<p><strong>CL</strong> 16th; <strong>Price</strong> 209,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/create_greater_undead">create greater undead</Link>, <Link to="/spell/form_of_the_dragon_i">form of the dragon I</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, creator must be caster level 16th; <strong>Skill</strong> Craft (leather) or Heal DC 21; <strong>Cost</strong> 109,000 gp</p>
</>};
const _golem_equine_bone_golem = {title: "Equine Bone Golem", jsx: <><p><em>This mass of bones is shaped like a horse, with bizarre limbs.</em></p>
<Header full><span>Equine Bone Golem</span><span>CR 10</span></Header>
<div className="reduce">
<Info source={[["Tombs of Golarion",13]]} xp="9,600" text="Advanced variant bone golem" n large construct init={6} dv={60} llv pcp={0} />
<Defense ac={[23,11,21]} mod="+2 Dex, +12 natural, -1 size" hp={[118,"16d10+30"]} fort="+5" ref="+7" will="+5" dr="5/adamantine and bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={40} melee="bite +21 (1d8+6), 2 hooves +16 (2d6+3 plus staggered)" space="10" reach="5" specAtt={[["bone prison ranged touch 17","bone prison (ranged touch +17)"],["staggering stomp","staggering stomp"]]} trample="2d6+9, DC 24" />
<Stats atts={[22,15,0,0,10,1]} bab={16} cmb={23} cmd={35} cmdP="39 vs. trip" feats={[["Improved Initiative",<sup>B</sup>]]} />
<p className="spells indented"><sup><strong>B</strong></sup> Bonus feat.</p>
</div>
<Header sub>Special Abilities</Header>
<p><strong>Staggering Stomp (Ex)</strong> An opponent hit by an equine bone golem's hoof attack must succeed at a DC 23 Fortitude saving throw or be staggered for 1 round. The save DC is Strength-based.</p>
<Header sub>Description</Header>
<p>Although bone golems are usually constructed in a humanoid shape, they can be fashioned into other forms. Among cultures that revere horses, equine bone golems are often a prized variant. Equine bone golems are constructed from the skeleton of a large horse, reinforced with bones from smaller creatures and sealed with sinew and resin. The hooves are weighted with stone or metal to deliver devastating stomp attacks.</p>
<p>Equine bone golems are typically created to guard tombs or cairns of horselords or other people of high station in equestrian societies. A wealthy knight might pay to have the bones of a fallen steed fashioned into a golem to protect her crypt.particularly if the knight prefers guardians created by non.necromantic magic.or a decadent noble might choose to have his favorite racing horse entombed with him.</p>
<p>Construction of an equine bone golem is the same as normal for a bone golem, except that at least one large horse skeleton must be included.</p>
<Header sub>Variant Equine Bone Golems</Header>
<p>Some powerful artificers create variant equine bone golems intended to serve as mounts rather than tomb guardians.</p>
<p><strong>Courser Bone Golem (CR +0):</strong> Designed to be ridden swiftly into battle, a courser bone golem lacks heavy weights on its reinforced hooves. A courser bone golem loses the staggering stomp ability, but has a base speed of 50 feet and gains the pounce ability.</p>
<p><strong>Destrier Bone Golem (CR +1):</strong> A destrier bone golem is fashioned with metal plates to resemble barding, although these plates primarily serve to bolster the golem's structural integrity rather than deflect blows. A destrier bone golem gains a +2 armor bonus to its AC, 20 additional hit points, and <Link to="/feat/improved_natural_attack">Improved Natural Attack</Link> as a bonus feat for each of its natural attacks.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
</>};
const _golem_flesh_golem = {title: "Flesh Golem", jsx: <><p><em>A hideous monstrosity crafted from body parts stitched together with thick string, wire, and metal staples lurches to horrific life.</em></p>
<Header full><span>Flesh Golem</span><span>CR 7</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",160]]} xp="3,200" n large construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[20,8,20]} mod="-1 Dex, +12 natural, -1 size" hp={[79,"9d10+30"]} fort="+3" ref="+2" will="+3" dr="5/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 slams +13 (2d8+5)" space="10" reach="10" specAtt={[["berserk","berserk"]]} />
<Stats atts={[20,9,0,0,11,1]} bab={9} cmb={15} cmd={24} lang={null} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Berserk (Ex)</strong> When a flesh golem enters combat, there is a cumulative 1% chance each round that its elemental spirit breaks free and the golem goes berserk. The uncontrolled golem goes on a rampage, attacking the nearest living creature or smashing some object smaller than itself if no creature is within reach, then moving on to spread more destruction. The golem's creator, if within 60 feet, can try to regain control by speaking firmly and persuasively to the golem, which requires a DC 19 Charisma check. It takes 1 minute of inactivity by the golem to reset the golem's berserk chance to 0%.</p>
<p><strong>Immunity to Magic (Ex)</strong> A flesh golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A magical attack that deals cold or fire damage slows a flesh golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds (no save).</li>
<li>A magical attack that deals electricity damage breaks any slow effect on the golem and heals 1 point of damage for every 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A flesh golem gets no saving throw against attacks that deal electricity damage.</li>
</ul>
<Header sub>Description</Header>
<p>A flesh golem is a ghoulish collection of stolen humanoid body parts, stitched together into a single composite form. Its cadaverous flesh has a sickly green or yellowish tint. A flesh golem wears whatever clothing its creator desires, usually just a ragged pair of trousers. It has no possessions and no weapons. A flesh golem stands 8 feet tall and weighs 500 pounds.</p>
<p>A flesh golem cannot speak, although it can emit a hoarse roar of sorts. It walks and moves with a stiff-jointed gait, as if not in complete control of its body.</p>
<p>Although most flesh golems are mindless, there are persistent rumors of unusual golems who somehow retain the memories of a previous life. The head (and thus brain) of such flesh golems must be just the right combination of fresh and (in its previous life) strong-willed, and even then luck and chance during the golem's creation seem just as important in retaining the creature's mind. Certainly most who construct flesh golems prefer mindless slaves over free-willed creations, and as a result intelligent flesh golems are rare indeed.</p>
<Header sub>Varient Flesh Golems</Header>
<p><strong>Sources</strong> <Link to="/source/classic_horrors_revisited">Classic Horrors Revisited pg. 12</Link><br/>The exact methods of creating a flesh golem frequently differ as a result of knowledge, geography, or culture. These variations in the creation process can sometimes result in flesh golems with previously unheard-of powers and abilities.</p>
<p><strong>Electrified Flesh Golem:</strong> Through unknown processes, some flesh golems retain some of the electrical power used in their creation, while others are fashioned with implanted electro-thaumaturgical dynamos and capacitors that generate and store electrical energy. Electrified golems are able to channel this electricity into their attacks, as well as absorb electrical attacks to increase their speed. An electrified flesh golem's melee attacks deal 1d6 points of electricity damage in addition to their normal damage.</p>
<p>The golem has the supernatural ability to generate a blast of electricity that strikes one creature within 60 feet. The golem must make a ranged touch attack; if it hits, the bolt deals 4d6 points of electricity damage. The golem can use this ability once every 1d6 rounds. It cannot use this attack on itself.</p>
<p>Electrical attacks against the golem heal it just like a normal flesh golem and also <Link to="/spell/haste">haste</Link> it (as the spell) for 1 round per die of damage the attack normally deals. (+1 CR)</p>
<p><strong>Unholy Flesh Golem:</strong> Evil golem creators sometimes infuse their creations with negative energy. Positive channeled energy harms them and negative channeled energy heals them as if they were undead, although they are unaffected by special abilities that use <Link to="/ability/channel_energy">channel energy</Link> (such as <Link to="/feat/command_undead">Command Undead</Link>, <Link to="/feat/turn_undead">Turn Undead</Link>, or the power of the <Link to="/domain/sun">Sun</Link> domain).</p>
<p>Any living creature hit by an unholy flesh golem's melee attacks also takes 1 point of Strength damage. This is a negative energy effect. An unholy flesh golem has an evil aura. Creating an unholy flesh golem is an evil act. (+0 CR)</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>The pieces of a flesh golem must come from normal humanoid corpses that have not decayed significantly. Assembly requires a minimum of six different bodies - one for each limb, the torso (including head), and the brain. In some cases, more bodies may be necessary. Special unguents and bindings worth 500 gp are also required. Note that creating a flesh golem requires casting a spell with the evil descriptor.</p>
<p><strong>CL</strong> 8th; <strong>Price</strong> 20,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/bulls_strength">bull's strength</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, creator must be caster level 8th; <strong>Skill</strong> Craft (leather) or Heal DC 13; <strong>Cost</strong> 10,500 gp</p>
</>};
const _golem_fossil_golem = {title: "Fossil Golem", jsx: <><p><em>Fossilized bones make up the body of this animated construct, from its horned shoulders to its tyrannosaur-skulled hands.</em></p>
<Header full><span>Fossil Golem</span><span>CR 12</span></Header>
<div className="reduce">
<Info source={[["Bestiary 3",136]]} xp="19,200" n huge construct init={1} dv={60} llv pcp={0} />
<Defense ac={[26,9,25]} mod="+1 Dex, +17 natural, -2 size" hp={[122,"15d10+40"]} fort="+5" ref="+6" will="+5" dr="10/adamantine and bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 bites +20 (6d6+7 plus petrification)" space="15" reach="15" />
<Stats atts={[25,13,0,0,10,1]} bab={15} cmb={24} cmd={35} feats={[["Combat Reflexes",<sup>B</sup>]]} />
<p className="spells indented"><sup><strong>B</strong></sup> Bonus feat.</p>
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Su)</strong> A fossil golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and abilities function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/transmute_rock_to_mud">transmute rock to mud</Link> spell slows a fossil golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds, with no saving throw.</li>
<li>A <Link to="/spell/stone_to_flesh">stone to flesh</Link> spell negates its damage reduction and petrification ability for 1 round.</li>
</ul>
<p><strong>Petrification (Su):</strong> The attacks of a fossil golem gradually turn living flesh to stone. Each time the golem hits a target with one of its natural attacks, the target must make a DC 19 Fortitude save or take 1d6 points of Dexterity drain. A creature that is reduced to 0 Dexterity by this attack turns completely to stone, as if by a flesh to stone spell. Casting stone to flesh on the creature removes all Dexterity drain caused by this attack. The save DC is Constitution-based and includes a +2 racial bonus.</p>
<Header sub>Description</Header>
<p>A fossil golem is constructed of the stony bones of long-dead dinosaurs and other prehistoric creatures. These bones are generally not assembled with any attempt to accurately model the original creature - usually, the skulls of powerful predatory dinosaurs (such as tyrannosauruses) serve in the place of hands, granting the fossil golem a pair of devastating bite attacks. The magical energies that infuse a fossil golem create an additional peril - they transform fossilization into a terrible form of contagion that can affect any creature they damage.</p>
<p>Fossil golems are often used to guard caverns and other natural fortifications. A fossil golem at rest might look to the untrained eye like nothing more than a strange display of bones. A fossil golem is 20 feet tall and weighs 8,000 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A fossil golem must be constructed from the fossilized skeletons of at least two creatures of Huge size or greater. The fossilized bone making up the golem requires extensive preservation and reassembly with alchemical solutions at a cost of 5,000 gp.</p>
<p><strong>CL</strong> 15th; <strong>Price</strong> 125,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/flesh_to_stone">flesh to stone</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/stone_shape">stone shape</Link>, creator must be at least caster level 15th; <strong>Skill</strong> Craft (sculpture) or Heal DC 20; <strong>Cost</strong> 65,000 gp</p>
</>};
const _golem_glass_golem = {title: "Glass Golem", jsx: <><p><em>This jagged construct of glass has a human's shape, save that one arm ends in a jagged hammer and another in a spike of glass.</em></p>
<Header full><span>Glass Golem</span><span>CR 8</span></Header>
<div className="reduce">
<Info source={[["Bestiary 2",138]]} xp="4,800" n large construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[21,8,21]} mod="-1 Dex, +13 natural, -1 size" hp={[96,"12d10+30"]} fort="+4" ref="+3" will="+4" def={[["reflect spells","reflect spells"]]} dr="5/adamantine" immune={<>magic, <Link to="/umr/construct_traits">construct traits</Link></>} />
<Offense sp={30} melee="2 slams +16 (2d8+5 plus bleed)" space="10" reach="10" specAtt={[["dazzling brightness","dazzling brightness"]]} bleed="1d8" />
<Stats atts={[20,9,0,0,11,1]} bab={12} cmb={18} cmd={27} />
<Ecology env="any land" org="solitary or gang (2-5)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Dazzling Brightness (Ex)</strong> A glass golem in an area of bright light dazzles any creature within 30 feet that sees it for 1 round (Fortitude DC 16 negates). Once a creature makes its save against this ability, it is immune to that golem's brightness for 24 hours. The DC is Constitution-based.</p>
<p><strong>Immune to Magic (Ex)</strong> A glass golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against a glass golem, as noted below.</p>
<ul>
<li>A <Link to="/spell/shatter">shatter</Link> spell damages a glass golem as if it were a crystalline creature.</li>
<li>A <Link to="/spell/keen_edge">keen edge</Link> spell affects all of a glass golem's slam attacks as if they were slashing weapons.</li>
<li>A magical attack that deals cold damage slows a glass golem (as the <Link to="/spell/slow">slow</Link> spell) for 3 rounds (no saving throw).</li>
<li>A magical attack that deals fire damage ends any slow effect on the golem and heals 1 point of damage for each 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A glass golem gets no saving throw against fire effects.</li>
</ul>
<p><strong>Reflect Spells (Ex):</strong> As a free action once every 1d4 rounds, a glass golem can align its internal structure to enhance its resistance to magic for 1 round. During this time, the golem reflects spells (even spells that function differently against the golem as described in its immune to magic ability) as if under the effect of a spell turning spell.</p>
<Header sub>Description</Header>
<p>A glass golem is a sizable guardian constructed by a powerful caster, usually in the shape of an armored humanoid. They are more common in desert lands where quartz-based sand is readily available, or in urban centers where glassblowing is commonplace.</p>
<p>A typical glass golem is 10 feet tall and weighs 2,500 pounds.</p>
<p>Stained Glass Golems (+0 CR): Divine casters sometimes build glass golems that resemble the windowpanes commonly found in temples. Thin and agile, these colorful beings often act as spies, wielding powers of stealth that their other counterparts do not possess. A stained glass golem has a +8 racial bonus on Stealth checks.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A glass golem's body is made from 2,500 pounds of glass mixed with special salts and rare minerals worth 1,000 gp.</p>
<p><strong>CL</strong> 10th; <strong>Price</strong> 33,000 gp (glass); 39,400 (stained glass)</p>
<p><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/flame_strike">flame strike</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/spell_turning">spell turning</Link>, creator must be caster level 10th; <strong>Skill</strong> Craft (sculptures) DC 17; <strong>Cost</strong> 17,000 gp (glass golem); 20,200 gp (stained glass golem)</p>
</>};
const _golem_gold_golem = {title: "Gold Golem", jsx: <><p><em>This golden statue stands proud, bearing a regal scepter in one hand. Its other arm is stretched out, ending in an upraised fist.</em></p>
<Header full><span>Gold Golem</span><span>CR 15</span></Header>
<div className="reduce">
<Info source={[["Bestiary 6",140]]} xp="51,200" n large construct init={4} dv={60} llv pcp={0} />
<Defense ac={[30,13,26]} mod="+4 Dex, +17 natural, -1 size" hp={[156,"23d10+30"]} fort="+7" ref="+11" will="+7" dr="15/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 slams +34 (4d8+12 plus prismatic surge)" space="10" reach="10" />
<Stats atts={[34,18,0,0,11,1]} bab={23} cmb={36} cmd={50} sq="death throes" />
<Ecology env="any" org="solitary or procession (2-5)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Death Throes (Ex)</strong> A gold golem melts into worthless slag when destroyed, releasing a 10-foot-radius cloud of fumes that deals 1d4 points of Constitution damage to all creatures within a 10-foot radius. A successful DC 21 Fortitude save negates this effect. This is a poison effect. The save DC is Constitution-based.</p>
<p><strong>Immunity to Magic (Ex)</strong> A gold golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A magical attack that deals fire damage reduces the golem's DR to 5/adamantine but also hastens it for 1d6 rounds as per the spell <Link to="/spell/haste">haste</Link>, with no saving throw.</li>
<li>A magical attack that deals cold damage slows a gold golem for 1d6 rounds as per the spell <Link to="/spell/slow">slow</Link>, with no saving throw.</li>
</ul>
<p><strong>Prismatic Surge (Su)</strong> As a swift action when it hits a foe with its slam attack, a gold golem unleashes a ray of prismatic energy from its bejeweled scepter. It can choose to automatically hit the foe it hit with its slam attack with this ray, or it can target another creature within 30 feet as a +26 ranged touch attack. Roll 1d6 for any creature struck by a ray, and consult the following table to determine the effects. The save DCs are Constitution-based.</p>
<ScrollContainer id="monster-golem_gold_golem--table-0"><table>
<thead>
<tr>
<th>1d6</th>
<th>Beam</th>
<th>Color Effect</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Red</td>
<td>20 points of fire damage (Reflex DC 21 half)</td>
</tr>
<tr>
<td>2</td>
<td>Orange</td>
<td>40 points of acid damage (Reflex DC 21 half)</td>
</tr>
<tr>
<td>3</td>
<td>Yellow</td>
<td>80 points of electricity damage (Reflex DC 21 half)</td>
</tr>
<tr>
<td>4</td>
<td>Green</td>
<td>Poison (see below)</td>
</tr>
<tr>
<td>5</td>
<td>Blue</td>
<td>Petrification (as per <Link to="/spell/flesh_to_stone">flesh to stone</Link>, Fort DC 21 negates)</td>
</tr>
<tr>
<td>6</td>
<td>Indigo</td>
<td>Insanity (as per <Link to="/spell/insanity">insanity</Link>, Will DC 21 negates)</td>
</tr>
</tbody></table></ScrollContainer>
<AffInfo type="Poison" save="Fort 21" freq="1/round for 6 rounds" eff={<>1d4 <Link to="/rule/con_damage">Con damage</Link></>} cure2c icon="p">Prismatic Poison</AffInfo>
<Header sub>Description</Header>
<p>Gold golems are extravagant constructs, crafted at great expense at the command of the rich and powerful. They're most often used to guard palaces and family vaults, but are rarely placed in areas that are hidden away from casual observation.</p>
<p>Many of those who expend the funds to create a gold golem aren't the type to hide the conspicuous display of their wealth from their visitors. A gold golem is humanoid in appearance, standing 10 feet tall and weighing 4,500 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A gold golem is built from 1,800 pounds of special lead that must be treated with rare alchemical reagents to magically transmute the creature to gold upon its animation. These reagents and the lead cost 25,000 gp.</p>
<p><strong>CL</strong> 18th; <strong>Price</strong> 220,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/polymorph_any_object">polymorph any object</Link>, and <Link to="/spell/prismatic_spray">prismatic spray</Link>, creator must be at least caster level 18th; <strong>Skill</strong> Craft (armor) DC 25; <strong>Cost</strong> 122,500 gp</p>
</>};
const _golem_ice_golem = {title: "Ice Golem", jsx: <><p><em>This icy statue stands a head taller than a normal human. A rime of frost coats it, and razor-sharp shards of ice adorn its limbs.</em></p>
<Header full><span>Ice Golem</span><span>CR 5</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",161]]} xp="1,600" n medium construct subs={["cold"]} init={-1} dv={60} llv pcp={0} />
<Defense ac={[17,9,17]} mod="-1 Dex, +8 natural" hp={[53,"6d10+20"]} fort="+2" ref="+1" will="+2" dr="5/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, cold, magic</>} weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to fire</>]} />
<Offense sp={30} melee="2 slams +9 (1d6+3 plus 1d6 cold)" specAtt={[["cold 1d6","cold (1d6)"],["icy destruction","icy destruction"]]} brWeap="20-ft. cone, 3d6 cold damage, Reflex DC 13 half, usable once every 1d4 rounds" />
<Stats atts={[16,9,0,0,11,1]} bab={6} cmb={9} cmd={18} />
<Ecology env="any cold" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Cold (Ex)</strong> An ice golem's body generates intense cold, dealing 1d6 points of damage with its touch. Creatures attacking an ice golem with unarmed strikes or natural weapons take this same cold damage each time one of their attacks hits.</p>
<p><strong>Icy Destruction (Ex)</strong> When reduced to 0 hit points, an ice golem shatters in an explosion of jagged shards of ice. All creatures within a 10-foot burst take 3d6 points of slashing damage and 2d6 points of cold damage; a DC 13 Reflex save halves the damage. The save DC is Constitution-based.</p>
<p><strong>Immunity to Magic (Ex)</strong> An ice golem is immune to any spell or spell-like ability that allows spell resistance, with the exception of spells and spell-like abilities that have the Fire descriptor, which affect it normally. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A magical attack that deals electricity damage slows an ice golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds, with no saving throw.</li>
<li>A magical attack that deals cold damage breaks any slow effect on the golem and heals 1 point of damage for every 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. An ice golem gets no saving throw against cold effects.</li>
</ul>
<Header sub>Description</Header>
<p>Ice golems are humanoid automatons formed of carved ice. Their appearance can range from roughly chiseled figures of ice and snow to elaborately detailed ice sculptures and beautiful crystalline statues.</p>
<p>Ice golems cannot speak, and move with the sound of cracking and popping ice. An ice golem stands 7 feet tall and weighs 500 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>An ice golem's body must be constructed from a single block of ice weighing at least 1,000 pounds. The ice is treated with magical powders and unguents worth at least 500 gp.</p>
<p><strong>CL</strong> 12th; <strong>Price</strong> 18,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/chill_touch">chill touch</Link>, <Link to="/spell/cone_of_cold">cone of cold</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/ice_storm">ice storm</Link>, <Link to="/spell/resist_energy">resist energy</Link> (cold), creator must be caster level 12th; <strong>Skill</strong> Craft (sculptures) DC 17; <strong>Cost</strong> 9,500 gp</p>
</>};
const _golem_inubrix_golem = {title: "Inubrix Golem", jsx: <><p><em>This hulking figure shines with a metallic luster as a heavy yellow gas flows from the creature's back.</em></p>
<Header full><span>Inubrix Golem</span><span>CR 14</span></Header>
<div className="reduce">
<Info source={[["Construct Handbook",44]]} xp="38,400" n large construct init={3} senSpell={["true seeing"]} dv={60} llv pcp={0} />
<Defense ac={[28,12,25]} mod="+3 Dex, +16 natural, -1 size" hp={[140,"20d10+30"]} fort="+6" ref="+9" will="+6" dr="10/bludgeoning and magic" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} spExtra={<em>air walk</em>} melee="4 claws +26 (1d6+7)" space="10" reach="10" brWeap="15-ft. cone, see below, Reflex DC 20 half, usable every 1d4 rounds" rend="2 claws, 1d6+10" />
<SpellBlock id="1" sla={{"cl":20,"con":"+15","content":[{"constant":true,"content":<><Link to="/spell/air_walk">air walk</Link>, <Link to="/spell/true_seeing">true seeing</Link></>}]}} />
<Stats atts={[24,16,0,0,11,1]} bab={20} cmb={28} cmd={41} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Breath Weapon (Su)</strong> An inubrix golem can expel a 15-foot cone of yellowish gas as a standard action once every 1d4 rounds. Creatures within the gas cloud feel their skin crawl and their senses deaden. Each creature within the area must succeed at a DC 20 Will save or be staggered for 1d4 rounds and gain 1 negative level. The save DC to remove these negative levels is equal to the initial saving throw for the breath weapon.</p>
<p><strong>Immunity to Iron (Ex)</strong> Inubrix golems ignore the presence of iron and are able to pass through it as if they were incorporeal. They are immune to iron weapons, and their attacks ignore any armor or shield bonus to AC (including enhancement bonuses) from iron armor and shields. These abilities also affect variations of iron such as cold iron, living steel, and steel.</p>
<p><strong>Immunity to Magic (Ex)</strong> An inubrix golem is immune to spells and spell-like abilities that allow spell resistance. Certain spells and effects function differently against it, as noted below.</p>
<ul>
<li>A magical attack that deals fire damage slows an inubrix golem (as per <Link to="/spell/slow">slow</Link>) for 3 rounds, with no saving throw.</li>
<li>A magical attack that deals cold damage dispels any slow effect on the golem and restores 1 hit point for every 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points for 1 hour. An inubrix golem receives no saving throw against cold effects.</li>
<li>An inubrix golem targeted by <Link to="/spell/transmute_metal_to_wood">transmute metal to wood</Link> permanently loses its immunity to iron and damage reduction, but it gains hardness 5.</li>
</ul>
<p><strong>Razor Fingers (Ex):</strong> An inubrix golem's claws are razor sharp and threaten a critical hit on a roll of 18-20.</p>
<Header sub>Description</Header>
<p>These deadly golems are crafted with a technique that incorporates <Link to="/eq-material/inubrix">inubrix</Link>, a rare skymetal, into their bodies. Due to the extraordinary material used in their construction, these golems are extremely rare throughout most of Golarion, found only in places with access to <Link to="/eq-material/skymetal">skymetals</Link> or in places where those who can afford such unique materials reside. Inubrix's unique characteristics allow it to pass through iron and steel without any impact, as if it existed slightly out of phase with such metals. This strange property has given it the nickname of "ghost iron." Weaponsmiths were initially excited to learn that it could penetrate metal armor with ease. However, the soft metal is too malleable for effective crafting; weapons made from inubrix are weaker than their normal counterparts, making them less effective. Alloys of inubrix with other metals failed to maintain its unique property to phase through iron, causing many smiths to see it as a strange curiosity and nothing of practical value.</p>
<p>Because of its ghost-like properties, the odd metal has also earned a reputation for being related to necromancy, gluttony, and temperance. Some spellcasters report spectacular effects when using inubrix in the creation of magic items associated with necromancy, as the metal tends to accept magical enhancements from that magic school more readily than from other schools of magic. This has led enterprising golem crafters to create the first inubrix golems. Rather than being imbued with an elemental spirit like many golems, inubrix golems gain their animating spark from negative energy, which seems to resonate particularly well with the inubrix used in their construction.</p>
<p>Though creators can craft these golems into any configuration they desire, most form inubrix golems that have a skeletal aesthetic. This grotesque appearance only adds to the necromantic mystique of the golem, its visage promising the one thing these monstrosities can deliver: a brush with death. These 11-foot-tall creations weigh about 5,000 pounds, but their air walk ability allows them to navigate difficult and unstable terrain with ease. They cannot speak, though at times their metal bodies emit a low bass rumble.</p>
<p>Technic League engineers created the first inubrix golems in the golem forges of Numeria. Their captains hoped to use them as scouts and shock troops when exploring the vast and dangerous metal ruins that speckle the landscape. However, their inability to communicate makes inubrix golems poor scouts, and the properties bestowed from their inubrix components left them often unable to harm the robotic contraptions they were sent to destroy. Their use as bodyguards is limited, as they cannot stop or deflect iron weapons, but they make decent assassins and excellent traps when hidden behind a wall of iron. Enterprising captains used the creatures to attack and assassinate their rivals, but it wasn't long before Technic League officers started to line their strongholds with lead and other materials that the golems can't pass through.</p>
<Header sub>Variant Inubrix Golems</Header>
<p>As other golem crafters experimented with the original inubrix golems, they discovered viable variants, including those below.</p>
<p><strong>Abysibrix Golem (CR +0):</strong> By creating an alloy of <Link to="/eq-material/inubrix">inubrix</Link> and <Link to="/eq-material/abysium">abysium</Link>, a glowing blue-green skymetal that makes creatures sick through exposure, a golem crafter can make a sturdier golem, but at the cost of its ability to phase through iron. These golems lose their immunity to iron and rend abilities, but their entire body is infused with a green-blue glow. They increase their damage reduction to 10/adamantine, and they leave behind a poisonous abysium residue with every successful claw attack.</p>
<AffInfo type="Claw-touch" save="Fort 20" freq="1/minute for 6 minutes" onset="1 minute" eff={<>1d2 <Link to="/rule/con_damage">Con damage</Link> and <Link to="/misc/nauseated">nauseated</Link></>} cure2 icon="p">Abysium Residue</AffInfo>
<p><strong>Ghost Metal Golem (CR +0):</strong> Ghost metal golems are enhanced specifically for assassination tasks. These golems take a more aggressive and bloodthirsty approach to combat, though they still follows all of their creators' commands. Ghost metal golems lose their rend special attack and breath weapon, but gain the ability to deal an additional 2d6 points of negative energy damage with each claw attack, and they can cast <Link to="/spell/ethereal_jaunt">ethereal jaunt</Link> as a spell-like ability three times per day.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>The creator must sculpt an inubrix golem's body from 80,000 gp worth of inubrix and treat it with rare unguents worth 10,000 gp.</p>
<p><strong>CL</strong> 16th; <strong>Price</strong> 300,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <em>air walk,</em> <Link to="/spell/enervation">enervation</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, creator must be caster level 16th; <strong>Skill</strong> Craft (armor) or Craft (weapons) DC 26; <strong>Cost</strong> 195,000 gp</p>
</>};
const _golem_ioun_golem = {title: "Ioun Golem", jsx: <><p><em>This four-armed metal construct has a roughly humanoid shape, with the obvious exception of a missing head. Veins of brass overlay a body of meshed platinum and silver, with intricate circular grooves visible above, below, and between its twin sets of arms.</em></p>
<Header full><span>Ioun Golem</span><span>CR 17</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #126: Beyond the Veiled Past",88]]} xp="102,400" n large construct init={9} dv={60} llv pcp={0} aura="ioun attraction (60 ft.)" />
<Defense ac={[33,18,24]} mod="+9 Dex, +15 natural, -1 size" hp={[156,"23d10+30"]} fort="+7" ref="+16" will="+7" dr="15/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={40} melee="4 slams +32 (3d10+10)" space="10" reach="10" specAtt={[["ioun surge","ioun surge"]]} />
<Stats atts={[30,28,0,0,11,1]} bab={23} cmb={34} cmd={53} sq="gem receptacle" />
<Ecology env="any" org="solitary" treasure={{"S":[],"final":"‹magic-wondrous/ioun stone«s› &#91&up to 6&#93&"}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Gem Receptacle (Ex)</strong> An ioun golem can socket up to six ioun stones into itself. Each socketed stone grants the golem full access to the stone's abilities and benefits, as though it were orbiting the ioun golem. An ioun golem gains 10 temporary hit points for each ioun stone socketed in this manner, to a maximum of 60 temporary hit points if all slots are filled. Temporary hit points last for 24 hours and each socket can grant temporary hit points only once per day, regardless of how many ioun stones are placed within it during that period. A socketed ioun stone cannot be independently targeted, but it can still be the subject of a successful steal or sunder combat maneuver performed against the ioun golem. Socketing or removing an ioun stone is a move action.</p>
<p><strong>Immunity to Magic (Ex)</strong> An ioun golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/shatter">shatter</Link> spell deals damage to an ioun golem as though it were a crystalline creature (no saving throw) and has a 25% chance of dislodging a random socketed ioun stone, causing the gem to fall into an adjacent square.</li>
<li>A <Link to="/spell/telekinesis">telekinesis</Link> spell can be used to attempt a disarm combat maneuver check to remove a socketed ioun stone. The ioun golem takes a -10 penalty to its CMD against such an attempt.</li>
<li>A <Link to="/spell/mages_disjunction">mage's disjunction</Link> spell causes all socketed ioun stones to turn dull gray and become useless for the next hour (no saving throw).</li>
</ul>
<p><strong>Ioun Attraction (Su)</strong> The innate connection an ioun golem has with ioun stones manifests in a specialized aura of magnetic force. Ioun stones orbiting a creature that are brought within 60 feet of an ioun golem are immediately targeted by a steal combat maneuver using the ioun golem's CMB. Targets of this combat maneuver receive a +4 circumstance bonus to their CMD against this steal attempt. Any stones successfully stolen in this manner are pulled toward the ioun golem and can be immediately socketed into an available receptacle as a free action. If no free receptacles are available, the pilfered ioun stones orbit the ioun golem, granting the golem their powers as normal. Unattended or protected stones, such as those embedded in the skin or held inside a <Link to="/magic-wondrous/wayfinder">wayfinder</Link>, are unaffected by this aura. An ioun golem can suppress and reactivate this aura as a swift action.</p>
<p><strong>Ioun Surge (Su)</strong> Once per round as a swift action, an ioun golem can channel the energy of one of its socketed ioun stones, as long as that stone is not dull gray. This manifests as <Link to="/spell/magic_missile">magic missile</Link> (caster level 16th), except it conjures five missiles, each dealing 2d6+1 points of force damage. When the ioun golem uses this ability, the selected socketed ioun stone becomes dull gray for the next 1d4+1 rounds.</p>
<Header sub>Description</Header>
<p>The Azlanti empire employed numerous different types of golems in its defense and also as members of a growing mechanized workforce. These golems eventually found themselves supplanted by increasingly popular clockworks in the waning centuries of the empire. Still, one model of golem remained as a constant reminder of Azlanti supremacy: the ioun golem. Designed to the unique specifications of the Azlanti intelligence agency, the Ioun Imperative, these golems were a visible sign of Azlant's ability to harness magic as a replacement for conventional technology.</p>
<p>Immense quantities of alchemically purified brass, platinum, and silver are required for the construction of an ioun golem. Silver forms much of the base frame, while platinum is poured into areas intended as gem receptacles. Brass filigree overlays the body, conducting the magical energy necessary to animate the golem. Occasional lines of vibrant magical energy are visible along the golem's brass sections when viewed with effects such as <Link to="/spell/analyze_dweomer">analyze dweomer</Link>, <Link to="/spell/detect_magic">detect magic</Link>, or similar effects.</p>
<p>A typical ioun golem stands 12 feet tall and weighs close to 1,200 pounds</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Ecology</Header>
<p>Ioun golems are the pinnacle of Azlant's research into the esoteric science known as electro-thaumaturgy. This mysterious art allowed for the transmission and broadcast of pure arcane energy. The golem's body is crafted to store magical energy and can even siphon further energy from other battery-like magical devices' specifically, the iconic Azlanti ioun stone. An ioun golem's frame has enough energy to keep itself animate for centuries without rest, but the addition of an ioun stone, even for a moment, extends the active cycle of an ioun golem into millennia. By quickly siphoning the innate power of a socketed ioun stone, the golem can unleash the stored energy as a blast of magical force.</p>
<Header sub>Habitat</Header>
<p>The cataclysm that consumed Azlant also destroyed most of the Empire's ioun golems. Those that survived are now scattered across the shattered continent, either long inactive without access to their ioun stone batteries or ceaselessly fulfilling their last orders. Across the eons since the fall of Azlant, only three ioun golems are officially recorded to have made their way to Avistan-washed ashore after untold millennia of inactivity. The <Link to="/rule/red_mantis">Red Mantis</Link> are said to keep one as a defender within the Crimson Citadel on Mediogalti Island. Another remains dormant and unpowered in a museum in the heart of Oppara. The final ioun golem is cited in numerous archives as appearing briefly across the continent, fulfilling some as of yet unknown agenda.</p>
<p>A handful of ioun golems operate across Golarion in secret, actively serving their surviving overseers. These golems no longer follow their original Azlanti masters but instead serve the powers truly responsible for their creation: the <Link to="/monster/veiled_master">veiled masters</Link>. Seen as a status symbol among alghollthus, an ioun golem guardian demonstrates either the commanding veiled master's cunning in acquiring the construct or the veiled master's age and determination to survive.</p>
<Header sub>Construction</Header>
<p>The art of crafting an ioun golem is almost entirely lost to time. What few manuals remain on the subject of constructing an ioun golem may be found only in the most secure of Azlanti ruins, if any survive at all. Should adventurers discover some long-forgotten instruction manual, they learn that an ioun golem is built from 2,000 pounds of the finest brass, silver, and platinum, costing an extravagant 70,000 gp in raw materials alone. Six unique ioun stones must be provided during the construction, though these stones are not consumed in the attempt.</p>
<p><strong>CL</strong> 18th; <strong>Price</strong> 220,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/feat/craft_wondrous_item">Craft Wondrous Item</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/wish">wish</Link>, creator must be at least caster level 18th; <strong>Skill</strong> Craft (armor) DC 24, Craft (jewelry) DC 29; <strong>Cost</strong> 145,000 gp</p>
</>};
const _golem_iron_golem = {title: "Iron Golem", jsx: <><p><em>This iron automaton stands twice as tall as a normal human. Its heavy footfalls shake the ground with bone-jarring force.</em></p>
<Header full><span>Iron Golem</span><span>CR 13</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",162]]} xp="25,600" n large construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[28,8,28]} mod="-1 Dex, +20 natural, -1 size" hp={[129,"18d10+30"]} fort="+6" ref="+5" will="+6" dr="15/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="2 slams +28 (2d10+16/19-20)" space="10" reach="10" specAtt={[["breath weapon","breath weapon"],["powerful blows","powerful blows"]]} />
<Stats atts={[32,9,0,0,11,1]} bab={18} cmb={30} cmd={39} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Breath Weapon (Su)</strong> As a free action once every 1d4+1 rounds, an iron golem can exhale a 10-foot cube of poisonous gas. This gas cloud persists for 1 round; any creature within the area when the golem creates it (as well as any creature that passes through the cloud during the remainder of that round) is exposed to the cloud's poisonous effects. This poison is magically created each time the golem uses this power.</p>
<AffInfo type="Breath weapon-inhaled" save="Fort 19" freq="1/round for 4 rounds" eff={<>1d4 <Link to="/rule/con_damage">Con damage</Link></>} cure2c extra="The save DC is Con-based." icon="p" />
<p><strong>Immunity to Magic (Ex)</strong> An iron golem is immune to spells or spell-like abilities that allow spell resistance. Certain spells and effects function differently against it, as noted below.</p>
<ul>
<li>A magical attack that deals electricity damage slows an iron golem (as the <Link to="/spell/slow">slow</Link> spell) for 3 rounds, with no saving throw.</li>
<li>A magical attack that deals fire damage breaks any slow effect on the golem and heals 1 point of damage for each 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. An iron golem gets no saving throw against fire effects.</li>
<li>An iron golem is affected normally by rust attacks, such as those of a <Link to="/monster/rust_monster">rust monster</Link> or a <Link to="/spell/rusting_grasp">rusting grasp</Link> spell.</li>
</ul>
<p><strong>Powerful Blows (Ex):</strong> An iron golem inflicts one and a half times its Strength modifier and threatens a critical hit on a 19-20 with its slam attacks.</p>
<Header sub>Description</Header>
<p>An iron golem has a humanoid body made from iron. It can be sculpted into any shape its creator desires, but it almost always displays armor of some sort, from simple and utilitarian to ceremonial and ornate. Its features are much smoother than those of a stone golem. Iron golems sometimes carry a weapon in one hand, though they rarely use these, relying instead on their slam attacks.</p>
<p>An iron golem is 12 feet tall and weighs about 5,000 pounds. An iron golem cannot speak or make any vocal noise, nor does it have any distinguishable odor.</p>
<p>Although the practice has fallen out of favor in modern times, the ancients of certain powerful civilizations once took great pride in crafting iron golems of tremendous size and strength. These golems, which are never smaller than Huge, still exist in remote parts of the world, mindlessly following the orders of a long-dead empire.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>An iron golem's body is sculpted from 5,000 pounds of iron, smelted with rare tinctures costing at least 10,000 gp.</p>
<p><strong>CL</strong> 16th; <strong>Price</strong> 150,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/cloudkill">cloudkill</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/polymorph_any_object">polymorph any object</Link>, creator must be caster level 16th; <strong>Skill</strong> Craft (armor) or Craft (weapons) DC 21; <strong>Cost</strong> 80,000 gp</p>
</>};
const _golem_junk_golem = {title: "Junk Golem", jsx: <><p><em>A walking rubbish heap, this roughly man-shaped creature seems to be barely holding itself together.</em></p>
<Header full><span>Junk Golem</span><span>CR 4</span></Header>
<div className="reduce">
<Info source={[["Bestiary 4",132]]} xp="1,200" n medium construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[19,9,19]} mod="-1 Dex, +10 natural" hpRaw="42 (4d10+20); junk repair" fort="+1" ref="+0" will="+1" dr="5/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee={<>2 slam +8 (1d6+4 plus <Link to="/disease/tetanus">tetanus</Link>, DC 12 [Con-based DC])</>} specAtt={[["tetanus","tetanus"]]} />
<Stats atts={[18,9,0,0,11,1]} bab={4} cmb={8} cmd={17} sq="discorporate" />
<Ecology env="any" org="solitary or gang (2-6)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Discorporate (Ex)</strong> A junk golem can break apart into its constituent pieces as a standard action, becoming a swarming mass of Tiny parts. It gains the swarm subtype, its space changes to 10 feet, and its reach changes to 0. In this form, it gains a swarm attack that deals 1d6 points of damage and inflicts disease, but loses its slam attacks. It can revert back to its normal form as a full-round action.</p>
<p><strong>Immunity to Magic (Ex)</strong> A junk golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against a junk golem, as noted below.</p>
<ul>
<li>A <Link to="/spell/shatter">shatter</Link> spell causes a junk golem to discorporate and <Link to="/misc/dazes">dazes</Link> it for 1 round.</li>
<li>A <Link to="/spell/grease">grease</Link> spell affects the junk golem as if it were <Link to="/spell/haste">haste</Link> for 1d6 rounds and ends any <em>slow</em> effect on it.</li>
<li>An <Link to="/spell/arcane_lock">arcane lock</Link> or <Link to="/spell/hold_portal">hold portal</Link> spell affects the junk golem as if it were a <Link to="/spell/slow">slow</Link> spell for 1d6 rounds and breaks any <em>haste</em> effect on it.</li>
<li>A <Link to="/spell/wood_shape">wood shape</Link> or <Link to="/spell/rusting_grasp">rusting grasp</Link> spell deals 2d6 points of damage to a junk golem.</li>
</ul>
<p><strong>Junk Repair (Su):</strong> A junk golem has <Link to="/umr/fast_healing">fast healing</Link> 2 when in an area with a high concentration of debris, such as a refuse heap or the area created by another junk golem's discorporate ability.</p>
<Header sub>Description</Header>
<p>Junk golems are assembled from trash and spare parts, and often leave trails of garbage in their wakes.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A junk golem's body is made up of 250 pounds of assorted rubbish with 200 gp of spare metal and copper wire.</p>
<p><strong>CL</strong> 7th; <strong>Price</strong> 10,200 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/false_life">false life</Link>, <Link to="/spell/lesser_geas">lesser geas</Link>, <Link to="/spell/minor_creation">minor creation</Link>, <em>rusting grasp,</em> creator must be caster level 7th; <strong>Skill</strong> Craft (sculpture); <strong>Cost</strong> 5,200 gp</p>
</>};
const _golem_lead_golem = {title: "Lead Golem", jsx: <><p><em>Resembling an unearthed vein of dull gray minerals, this crude, hunchbacked humanoid figure uses its arms to support itself.</em></p>
<Header full><span>Lead Golem</span><span>CR 10</span></Header>
<div className="reduce">
<Info source={[["Bestiary 5",127]]} xp="9,600" n large construct init={-2} dv={60} llv pcp={0} />
<Defense ac={[26,7,26]} mod="-2 Dex, +19 natural, -1 size" hp={[107,"14d10+30"]} fort="+4" ref="+2" will="+4" dr="10/adamantine" immune={<>acid, <Link to="/umr/construct_traits">construct traits</Link>, electricity, magic</>} />
<Offense sp={20} melee="2 slams +21 (2d10+8)" space="10" reach="10" specAtt={[["retributive miasma","retributive miasma"]]} />
<Stats atts={[26,7,0,0,11,1]} bab={14} cmb={23} cmd={31} cmdP="39 vs. bull rush, reposition" sq="divination screen, intractable density" />
<Ecology env="any" org="solitary or curtain (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Divination Screen (Ex)</strong> Divination spells cast within 60 feet of a lead golem automatically fail.</p>
<p><strong>Immunity to Magic (Ex)</strong> A lead golem is immune to spells or spell-like abilities that allow spell resistance. Certain spells and effects function differently against a lead golem, as noted below.</p>
<ul>
<li>A magical attack that deals acid damage instead coats the lead golem, granting its slam attacks an additional 1d6 acid damage for the following 1d4 rounds.</li>
<li>A <Link to="/spell/gust_of_wind">gust of wind</Link> or <Link to="/spell/neutralize_poison">neutralize poison</Link> spell directed at the lead golem dissipates any clouds created by the golem's retributive miasma ability and prevents it from using that ability for 1d6 rounds.</li>
</ul>
<p><strong>Intractable Density (Ex):</strong> The weight and sturdiness of its form grants the lead golem a +8 racial bonus on CMD versus bull rush and reposition combat maneuvers.</p>
<p><strong>Retributive Miasma (Ex)</strong> Any attack that overcomes the damage reduction of the lead golem causes fine lead particles to fill the air within a 5-foot radius of the lead golem. This cloud of lead persists for 1 round; any creatures within the area or that pass through the cloud are exposed to the cloud's poisonous effects. Subsequent attacks damaging the golem increase the duration of the cloud by 1 round each.</p>
<AffInfo type="Inhaled" save="Fort 16" freq="1/round for 6 rounds" eff={<>1d3 <Link to="/rule/con_damage">Con damage</Link> and 1d3 Wis damage</>} cure2 extra="The save DC is Con-based." icon="p">Poison Cloud</AffInfo>
<Header sub>Description</Header>
<p>Lead golems are lurching, humanoid-shaped mounds of lead. A lead golem stands 11 feet tall when upright, and weighs 10,000 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A lead golem's body must be fashioned from 10,000 pounds of lead, costing 7,500 gp.</p>
<p><strong>CL</strong> 13th; <strong>Price</strong> 57,500 lbs.</p>
<p><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/cloudkill">cloudkill</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/sequester">sequester</Link>, creator must be caster level 13th; <strong>Skill</strong> Craft (armor) or Craft (weapons) DC 18; <strong>Cost</strong> 32,500 gp</p>
</>};
const _golem_magnetitie_golem = {title: "Magnetitie Golem", jsx: <><p><em>This vaguely humanoid mass of polished black metal lumbers forward, with all manner of metallic objects clinging to its body.</em></p>
<Header full><span>Magnetitie Golem</span><span>CR 10</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #95: Anvil of Fire",88]]} xp="9,600" n large construct init={-1} dv={60} llv pcp={1} aura="magnetic field (30 ft.)" />
<Defense ac={[24,8,24]} mod="-1 Dex, +16 natural, -1 size" hp={[101,"13d10+30"]} fort="+4" ref="+3" will="+5" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="2 slams +20 (2d10+8 plus inescapable grip and magnetic disarm)" space="10" reach="10" specAtt={[["inescapable grip","inescapable grip"],["magnetic disarm","magnetic disarm"]]} />
<Stats atts={[27,9,0,0,12,1]} bab={13} cmb={22} cmbP="+26 grapple" cmd={31} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"I":[],"final":"metal objects stuck to the golem"}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Ex)</strong> A magnetite golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>Any spell that deals fire damage instead disables a magnetite golem's inescapable grip, magnetic disarm, and magnetic field for 1d4 rounds, with no saving throw.</li>
<li>A magical attack that deals electricity damage heals 1 point of damage for every 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A magnetite golem receives no saving throw against electricity effects.</li>
</ul>
<p><strong>Inescapable Grip (Ex):</strong> Whenever a magnetite golem hits a metallic creature or a creature wearing metal armor with its slam attack, it attempts to grapple the creature as a free action that doesn't provoke an attack of opportunity. If a magnetite golem successfully grapples such a creature, it partially adheres to the golem's body, and the golem needs only one arm to maintain the grapple. In these instances, a magnetite golem may still make a single slam attack on its turn with its remaining arm.</p>
<p><strong>Magnetic Disarm (Su)</strong> Whenever a magnetite golem hits a creature wielding a metal weapon with its slam attack, it attempts to disarm the weapon as a free action that doesn't provoke attacks of opportunity. If the golem successfully disarms a metal weapon, the weapon sticks to the golem's magnetic body rather than dropping to the ground. The golem is considered to have possession of the weapon, and the weapon must be retrieved using a disarm combat maneuver.</p>
<p><strong>Magnetic Field (Su)</strong> A magnetite golem is surrounded by a magnetic field, which pulls all metallic creatures and objects toward it. At the start of a magnetite golem's turn, as a free action that doesn't provoke attacks of opportunity, the golem attempts a combat maneuver check against every creature within 30 feet that is connected to a piece of metal. Affected creatures include (but are not limited to) metallic creatures, creatures wearing metal armor, and creatures wielding metal weapons. If the golem succeeds at its combat maneuver against a creature, the affected creature is pulled 10 feet closer to the golem, and can't move away from the golem during its next round. The magnetic field is stronger than gravity, and can pull creatures off the ground. This movement doesn't provoke attacks of opportunity. Unattended Large or smaller metal objects automatically travel toward magnetite golem at a rate of 10 feet per round. This magnetism is supernatural in nature and affects all metal objects.</p>
<Header sub>Description</Header>
<p>Though softer than iron golems - upon whom their design is based - and problematic in most industrial settings, magnetite golems still prove to be useful, specialized constructs for both security and salvage. A magnetite golem's humanoid body is made of magnetite, a naturally magnetic mineral. A magnetite golem mindlessly obeys its creator's instructions, and, like most golems, shrugs off the most devastating magical assaults. To complicate matters, a magnetite golem emits a magnetic field, which forcefully pulls metallic objects closer - including creatures holding metal weapons or clad in metal armor. Once within range, metal-bearing opponents find it difficult to pull themselves away. Magnetite golems specialize in grappling and disarming creatures that rely on metal equipment.</p>
<p>Magnetite golems are usually about 9 feet tall, and weigh approximately 1,500 pounds.</p>
<p>Magnetite golems prove tricky to build for even experienced golem crafters. Because of the sheer amount of magnetite required for their construction, these golems must be constructed in specially designed workshops with brass, stone, or wooden tools.</p>
<p>While magnetite golems are invaluable in specific circumstances, they are equally inconvenient in other instances. Due to the golems' magnetic fields, small metal bits constantly fly toward them and cling to their bodies, perpetually covering them in metal detritus-chains, fittings, scrap metal, and the occasional tool or weapon. A golem's owner must regularly pry off such debris, lest the clinging metal clog the construct's joints. Additionally, the golem's magnetic field prohibits using any kind of mundane metal objects (like basic tools, locks, or nails) nearby. Due to this, wealthy individuals in the market for golems usually purchase iron, stone, or wood golems. However, in the rare cases in which a magnetite golem is the perfect tool for the job, it proves a devastatingly effective weapon.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Habitat</Header>
<p>Magnetite golems have existed on Golarion for many millennia. Explorers delving into Thassilonian ruins occasionally come across these hulking guardians. In Edasseril, the Thassilonian nation tied to the sin of envy, some powerful wizards commanded magnetite golems, and delighted in the constructs' ability to seize their foes' prized possessions.</p>
<p>Because of the unique difficulties associated with the crafting of magnetite golems, the production of new specimens is a rare event. Only a few workshops - such as Magnimar's famous Golemworks or the forges of Quantium - have the resources necessary to create these golems.</p>
<p>Most magnetite golems toil as guardians. A few individuals use magnetite golems for private security, including particularly wealthy alchemists and mages who wish to protect nonmetallic caches of alchemical reagents, artwork, spell components, or tomes. A few jealous warlords even protect their legendary armor or weapons by attaching them to the backs of magnetite golem guardians. For eccentrics who work exclusively with glass, paper, or wood, magnetite golems are ideal companions. Magnetite golems are sometimes tasked to guard lightly trafficked areas that hold objects of cultural, historical, or material value, such as spacious tombs or far-flung libraries.</p>
<p>A few paranoid aristocrats and wealthy thieves' guilds station magnetite golems at their visitor's entrances, as the inexorable pull of the golems' auras reveal even the most thoroughly hidden weapons. Individuals with substantial wealth may also station magnetite golems in secret passageways leading to their hidden vaults. Even if a magnetite golem fails to notice an intruder, its magnetic aura still pulls the intruder and her metallic gear closer. The thundering crash of metal objects striking the golem conveniently alerts other nearby guardians.</p>
<Header sub>Construction</Header>
<p>A magnetite golem's body is sculpted from 1,500 pounds of pure magnetite, smelted with rare oils worth 5,000 gp.</p>
<p><strong>CL</strong> 13th; <strong>Price</strong> 90,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/reverse_gravity">reverse gravity</Link>, <Link to="/spell/telekinesis">telekinesis</Link>, creator must be caster level 13th; <strong>Skill</strong> Craft (armor) or Craft (weapons) DC 18; <strong>Cost</strong> 47,500 gp</p>
</>};
const _golem_marrowstone_golem = {title: "Marrowstone Golem", jsx: <><p><em>Thin veins of black rock crisscross the frame of this hulking construct.</em></p>
<Header full><span>Marrowstone Golem</span><span>CR 8</span></Header>
<div className="reduce">
<Info source={[["Inner Sea Bestiary",17]]} xp="4,800" n large construct init={0} dv={60} llv pcp={0} aura="necrotic field (30 ft.)" />
<Defense ac={[21,9,21]} mod="+12 natural, -1 size" hp={[85,"10d10+30"]} fort="+3" ref="+3" will="+3" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="2 slams +14 (2d6+5 plus 2d6 negative energy)" space="10" reach="10" specAtt={[["create spawn","create spawn"]]} />
<Stats atts={[20,11,0,0,11,1]} bab={10} cmb={16} cmd={26} />
<Ecology env="any underground (Darklands)" org="solitary or gang (2-5)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Create Spawn (Su)</strong> Any humanoid creature that is slain by a marrowstone golem rises from death as a free-willed ghoul in 24 hours. A creature with four or more class levels rises as a ghast instead. In either case, the ghoul or ghast has a 25% chance of retaining whatever class levels it had in life.</p>
<p><strong>Immunity to Magic (Su)</strong> A marrowstone golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the golem, as noted below.</p>
<ul>
<li>A <Link to="/spell/transmute_rock_to_mud">transmute rock to mud</Link> spell slows a marrowstone golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds, with no saving throw.</li>
<li>Effects that heal undead heal half that amount of damage to a marrowstone golem, to a limit of its full normal hit points.</li>
<li>A marrowstone golem that fails its save against a magical attack that deals positive energy damage (including the <Link to="/ability/channel_energy">channel energy</Link> ability when used to harm undead, but not when used to heal living creatures) does not take any damage from the attack, but it loses its create spawn ability, its necrotic field aura, and the negative energy damage from its slam attack for 1d4 rounds.</li>
</ul>
<p><strong>Necrotic Field (Su):</strong> Undead within 30 feet of a marrowstone golem gain a +2 resistance bonus on saving throws, increase the save DCs of their extraordinary and supernatural abilities by 2, and gain a +4 bonus to channel resistance. Positive energy effects cause only half damage to a creature within the marrowstone golem's aura. Their aura particularly strengthens ghouls and ghasts, giving them a +2 bonus on attack and weapon damage rolls.</p>
<Header sub>Description</Header>
<p>Carved from rock hewn from the marrowstone mines of Sekamina, these golems amplify the magical radiation emitted by veins of lazurite. They can only be crafted within the necropolis of Nemret Noktoria, land of ghouls, for lazurite brought beyond its boundaries loses its potency. Binding the lazurite into the body of the golem stabilizes it and lets the construct leave the boundaries of the ghoulish city with its fell powers intact. Though the ghouls guard the secrets of making a marrowstone golem, they are sometimes known to trade their handiwork with outsiders.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A marrowstone golem's body is chiseled from a single block of marrowstone weighing at least 2,500 pounds. Marrowstone can only be found in the necropolis of Nemret Noktoria in the Darklands realm of Sekamina. Preparing the stone requires the use of exotic unguents that cost 2,500 gp.</p>
<p><strong>CL</strong> 11th; <strong>Price</strong> 42,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/antilife_shell">antilife shell</Link>, <Link to="/spell/create_undead">create undead</Link>, creator must be caster level 11th; <strong>Skill</strong> Craft (sculpture) or Craft (stonemasonry) DC 21; <strong>Cost</strong> 22,500 gp</p>
</>};
const _golem_mask_golem = {title: "Mask Golem", jsx: <><p><em>This creature is made of hundreds of metal masks, welded together to form a roughly humanoid body. The masks are mostly iron, but some - such as the hands, knees, and feet - are made of silver lined with gold. The mask that makes up its head is made of porcelain with gold trim and has a large sapphire set into its brow. At the creature moves, the masks seem to shift and stare.</em></p>
<Header full><span>Mask Golem</span><span>CR 4</span></Header>
<div className="reduce">
<Info source={[["Masks of the Living God",30]]} xp="1,200" n medium construct init={7} dv={60} llv pcp={5} />
<Defense ac={[17,13,14]} mod="+3 Dex, +4 natural" hp={[42,"4d10+20"]} fort="+1" ref="+6" will="+2" dr="5/bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to sonic</>]} />
<Offense sp={40} melee="2 slams +8 (1d8+4)" specAtt={[["masks of control","masks of control"],["swarm form","swarm form"]]} />
<SpellBlock id="1" sla={{"cl":4,"content":[{"constant":true,"content":<Link to="/spell/see_invisibility">see invisibility</Link>}]}} />
<Stats atts={[18,17,0,7,12,13]} bab={4} cmb={8} cmd={21} feats={["Improved Initiative","Lightning Reflexes"]} skills={{"per":{"b":5}}} />
<Ecology env="any" org="solitary" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Ex)</strong> A mask golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/shatter">shatter</Link> spell deals 4d6 points of damage (no save).</li>
<li>A <Link to="/spell/grease">grease</Link> spell prevents the mask golem from using its masks of control ability for the duration of the spell (no save). Masks that are already in place are unaffected.</li>
<li>A <Link to="/spell/make_whole">make whole</Link> spell heals the golem as normal and automatically restores one of its masks of control if any have been destroyed.</li>
<li>Any magical attack against a mask golem that deals sonic damage affects the mask golem normally.</li>
</ul>
<p><strong>Masks of Control (Su)</strong> As a standard action, a mask golem can force one of its masks onto a humanoid opponent's face. This ability has a range of 30 feet. Attaching a mask in this way requires a successful combat maneuver check and does not provoke an attack of opportunity. Once in place, the mask has one of two effects.</p>
<ul>
<li><strong>Obedience:</strong> The target must make a DC 13 Will save each round or fall under the mask golem's control for 1 round. This functions as dominate person. The save DC is Charisma-based.</li>
<li><strong>Solitude:</strong> The target cannot speak, breathe, or hear while the mask is in place.</li>
</ul>
<p>The mask can be removed with a successful combat maneuver check against the mask golem's CMD. The mask can also be destroyed, but half of any damage dealt is made to the target instead of the mask. The mask has Hardness 5 and 5 hit points. A mask golem has a number of masks equal to its Hit Dice (usually 4). If removed from a victim, the mask returns to the golem immediately and can be used again. Destroyed masks are replenished at the rate of 1 per day.</p>
<p><strong>Swarm Form (Ex)</strong> Once per day as a standard action, a mask golem can assume the form of a swarm of masks. While in this form, it gains the swarm subtype, a fly speed of 60 feet (average), a swarm attack that deals 1d6 points of damage, and the distraction quality (DC 12). Anyone who takes damage from the swarm attack can also be attacked with one of the golem's masks of control as a free action (assuming the golem has enough masks available). The swarm is made up of Tiny creatures, but does not gain any additional damage reduction. A mask golem can maintain this form for a number of minutes equal to its Hit Dice. Any damage dealt to the swarm is subtracted from the golem's hit points, as normal.</p>
<Header sub>Description</Header>
<p>Made up of hundreds of masks, a mask golem is a construct forged by the faithful of Razmir to honor the Living God. These constructs are often placed in their temples or other locations that they wish to protect, such as treasure vaults or private sanctuaries for powerful priests. They spend much of their time completely immobile, only coming to life when their instructions force them to take action. Many acolytes are unaware of their true nature, having spent years viewing them as simple statues.</p>
<p>Mask golems can understand Common, but they cannot speak. While they possess intelligence, they are bound by the orders of their creators and are seldom given free reign when assigned to a task. Rarely, these golems are employed as assassins, sent out to punish or kill those that threaten the church.</p>
<p>While all of the masks that make up the golem's body are copies of the holy symbol of Razmir, they are made of different materials. Most are simple iron, but the masks around the joints are made of silver with gold trim, and the head is made from a specially crafted porcelain mask, set with a sapphire. When a mask golem is destroyed, these valuable masks remain, and are worth 1,000 gp in total. The sapphire is worth 500 gp. A mask golem stands 5 feet tall and weighs 300 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A mask golem's body is made from hundreds of iron masks, as well as a few that are plated in silver and trimmed with gold, worth a total of 2,000 gp. In addition, the crafter must place a sapphire worth 500 gp into the golem's forehead to complete its creation.</p>
<p><strong>CL</strong> 9th; <strong>Price</strong> 22,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/dominate_person">dominate person</Link>, <em>see invisibility,</em> <Link to="/spell/telekinesis">telekinesis</Link>, creator must be caster level 9th; <strong>Skill</strong> Craft (sculptures) DC 16; <strong>Cost</strong> 12,500 gp</p>
</>};
const _golem_mithral_golem = {title: "Mithral Golem", jsx: <><p><em>Made of polished silvery metal, this immense humanoid construct moves with shocking grace and speed.</em></p>
<Header full><span>Mithral Golem</span><span>CR 16</span></Header>
<div className="reduce">
<Info source={[["Bestiary 2",139]]} xp="76,800" n huge construct init={7} dv={60} llv pcp={0} />
<Defense ac={[32,16,24]} mod="+7 Dex, +1 dodge, +16 natural, -2 size" hp={[172,"24d10+40"]} fort="+8" ref="+15" will="+8" dr="15/adamantine, evasion" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={50} melee="2 slams +33 (4d10+11)" space="15" reach="15" specAtt={[["fluid form","fluid form"],["quickness","quickness"]]} />
<Stats atts={[33,24,0,0,11,1]} bab={24} cmb={37} cmd={55} feats={[["Dodge",<sup>B</sup>],["Mobility",<sup>B</sup>],["Run",<sup>B</sup>],["Spring Attack",<sup>B</sup>]]} />
<p className="spells indented"><sup><strong>B</strong></sup> Bonus feat.</p>
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Fluid Form (Ex)</strong> A mithral golem's body can take on a form like liquid silver as a swift action. While in this form, the mithral golem's reach increases to 30 feet and its DR becomes 15/bludgeoning and adamantine. A mithral golem in this form can also move through any crack or hole in a wall or door, no matter how small, without impeding its movement. A mithral golem can maintain this form for up to 10 rounds per day, but these rounds do not need to be consecutive. Reverting to its normal form is a free action.</p>
<p><strong>Immunity to Magic (Ex)</strong> A mithral golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against a mithral golem, as noted below.</p>
<ul>
<li>A <Link to="/spell/slow">slow</Link> spell cast on the golem causes it to lose its quickness ability for 1d6 rounds.</li>
<li>A <Link to="/spell/haste">haste</Link> spell heals the golem of 1d6 points of damage per level of the caster (maximum 10d6).</li>
<li>Hitting a mithral golem in fluid form with any spell of 6th level or higher with the cold descriptor causes the golem to take 10d6 points of damage (no save) and lose the use of its fluid form ability for 24 hours.</li>
</ul>
<p><strong>Quickness (Ex):</strong> A mithral golem is incredibly quick. It can take an extra move action during its turn each round. This means it can move up to its speed and still make a full attack.</p>
<Header sub>Description</Header>
<p>Created from a massive quantity of the purest mithral, this golem is a thing of shining beauty. Unlike most golems, mithral golems are extremely agile, capable of moving at great speed and striking swiftly.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A mithral golem's body is made of 3,000 pounds of mithral and other precious metals, worth a total of 50,000 gp.</p>
<p><strong>CL</strong> 18th; <strong>Price</strong> 250,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <em>haste,</em> <Link to="/spell/polymorph_any_object">polymorph any object</Link>, <Link to="/spell/wish">wish</Link>, creator must be caster level 18th; <strong>Skill</strong> Craft (sculpture) DC 25; <strong>Cost</strong> 150,000 gp</p>
</>};
const _golem_noqual_golem = {title: "Noqual Golem", jsx: <><p><em>Pale green metal makes up the body of this automaton. Despite its towering size, it moves with lithe quickness.</em></p>
<Header full><span>Noqual Golem</span><span>CR 18</span></Header>
<div className="reduce">
<Info source={[["Inner Sea Bestiary",18]]} xp="153,600" n huge construct init={2} dv={60} llv pcp={0} aura="impeded magic (60 ft.)" />
<Defense ac={[32,10,30]} mod="+2 Dex, +22 natural, -2 size" hp={[202,"25d10+65"]} fort="+8" ref="+10" will="+8; +8 vs. spells, spell-like abilities, and supernatural abilities" def={[["spell absorption","spell absorption"]]} dr="15/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={40} melee="2 slams +36 (4d8+19/19-20 plus spell sunder)" space="15" reach="15" specAtt={[["construct bane","construct bane"]]} />
<Stats atts={[36,15,0,0,11,1]} bab={25} cmb={40} cmd={52} feats={[["Toughness",<sup>B</sup>]]} />
<p className="spells indented"><sup><strong>B</strong></sup> Bonus feat.</p>
<Ecology env="any (Numeria, Thassilon)" org="solitary or pair" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Construct Bane (Ex)</strong> A noqual golem deals an additional 2d6 points of damage against constructs (except other noqual golems) and undead created by feats or spells.</p>
<p><strong>Immunity to Magic (Su)</strong> A noqual golem is immune to and absorbs any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A magical attack that deals electricity damage slows a noqual golem (as the <Link to="/spell/slow">slow</Link> spell) for 3 rounds, with no saving throw. If the golem is under a <Link to="/spell/haste">haste</Link> effect, the attack breaks the haste effect instead.</li>
<li>A <Link to="/spell/mages_disjunction">mage's disjunction</Link> spell staggers a noqual golem and negates its impeded magic ability for 1d4 rounds.</li>
</ul>
<p><strong>Impeded Magic (Su):</strong> To successfully cast a spell within 60 feet of a noqual golem, a caster must make a <Link to="/rule/concentration">concentration</Link> check (DC 25 + the level of the spell being cast). If the check fails, the noqual golem absorbs the spell.</p>
<p><strong>Powerful Blows (Ex)</strong> A noqual golem inflicts 1-1/2 times its Strength bonus and threatens a critical hit on a 19-20 with its slam attacks.</p>
<p><strong>Spell Absorption (Su)</strong> A noqual golem absorbs any spells blocked or dispelled by its impeded magic, immunity to magic, and spell sunder abilities. It heals 5 points of damage for every spell level absorbed. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. Absorbing a spell gives the golem the benefits of haste (as the spell) for 1 round per spell level.</p>
<p><strong>Spell Sunder (Su)</strong> A creature struck by a noqual golem's slam attack is targeted by dispel magic (CL 18th). It absorbs any spells so dispelled.</p>
<Header sub>Description</Header>
<p>The construction of a noqual golem requires both a considerable supply of the skymetal <Link to="/eq-material/noqual">noqual</Link> and the skill to overcome noqual's antipathy to dweomers. The resulting golem resembles an iron golem, but is larger and more nimble. Noqual golems impede magic by their mere presence, and their touch disrupts spells and magical constructs.</p>
<p>Nearly all noqual on Golarion lies under Numerian control. The artificers of Numeria prefer tinkering with technological constructs rather than magical ones, but nonetheless Furkas Xoud was believed to have created a noqual golem. Another is thought to serve the sorcerers of Starfall as a fail-safe should their technology prove inadequate. A cabal of cyphermages has taken advantage of the recent discovery of noqual near Riddleport to commence work on their own magic-stealing golem.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A noqual golem's body is sculpted from 30,000 pounds of iron alloyed with 1,000 pounds of noqual at the staggering cost of 53,000 gp.</p>
<p><strong>CL</strong> 18th; <strong>Price</strong> 253,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/greater_dispel_magic">greater dispel magic</Link>, <Link to="/spell/polymorph_any_object">polymorph any object</Link>, <Link to="/spell/wish">wish</Link>, creator must be caster level 18th; <strong>Skill</strong> Craft (armor) or Craft (weapons) DC 26; <strong>Cost</strong> 153,000 gp</p>
</>};
const _golem_obsidian_golem = {title: "Obsidian Golem", jsx: <><p><em>This statue resembles a lean human cut from blackened glass stone. Numerous razor-sharp protuberances jut from its body.</em></p>
<Header full><span>Obsidian Golem</span><span>CR 12</span></Header>
<div className="reduce">
<Info source={[["Bestiary 6",141]]} xp="19,200" n large construct init={0} dv={60} llv pcp={0} />
<Defense ac={[27,9,27]} mod="+18 natural, -1 size" hp={[123,"17d10+30"]} fort="+5" ref="+5" will="+5" def={[["jagged body","jagged body"]]} dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="2 claws +25 (2d12+9 plus bleed)" space="10" reach="10" specAtt={[["obsidian spray","obsidian spray"]]} bleed="2d6" />
<Stats atts={[28,10,0,0,11,1]} bab={17} cmb={27} cmd={37} sq="death throes" />
<Ecology env="any" org="solitary or eruption (2-5)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Death Throes (Ex)</strong> When an obsidian golem is reduced to 0 or fewer hit points, it explodes. All creatures within a 20-foot burst take 12d6 points of piercing and slashing damage and 2d6 points of bleed damage. A successful DC 18 Reflex save results in half damage and negates the bleed effect. The save DC is Constitution-based.</p>
<p><strong>Immunity to Magic (Ex)</strong> An obsidian golem is immune to any spell or spell-like ability that allows spell resistance. Certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A magical attack that deals fire damage sharpens the obsidian golem's claws, increasing their critical threat range to 18-20 and increasing bleed damage to 3d6 for 1d4+1 rounds.</li>
<li>A magical attack that deals cold damage cakes ice over the obsidian golem's form, suppressing the bleed damage from its claw attacks and negating its jagged body ability for 1 round.</li>
<li>A <Link to="/spell/stone_to_flesh">stone to flesh</Link> spell negates the golem's damage reduction, jagged body, and immunity to magic for 1 full round.</li>
</ul>
<p><strong>Jagged Body (Ex)</strong> A creature that grapples an obsidian golem or that hits it with a natural attack or unarmed strike takes 2d6 points of bleed damage.</p>
<p><strong>Obsidian Spray (Ex)</strong> As a swift action every 1d4+1 rounds, an obsidian golem can unleash a torrent of obsidian shards, filling a 30-foot cone. Creatures caught in this attack take 8d6 points of piercing and slashing damage and 2d6 points of bleed damage. A DC 18 Reflex save reduces this damage by half and negates the bleed effect. The save DC is Constitution-based.</p>
<Header sub>Description</Header>
<p>Obsidian golems often are used as deterrence against tomb robbers. Most obsidian golems stand just under 9 feet tall and weigh approximately 2,200 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>An obsidian golem's body must be crafted from 2,500 pounds of obsidian that costs 8,500 gp.</p>
<p><strong>CL</strong> 15th; <strong>Price</strong> 130,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, and <Link to="/spell/volcanic_storm">volcanic storm</Link>, creator must be at least caster level 15th; <strong>Skill</strong> Craft (glass or sculpture) DC 24; <strong>Cost</strong> 69,250 gp</p>
</>};
const _golem_panthereon = {title: "Panthereon", jsx: <><p><em>This finely sculpted statue is formed of hardened clay. Its muscular body is topped with the head of a feline predator.</em></p>
<Header full><span>Panthereon</span><span>CR 11</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #82: Secrets of the Sphinx",88]]} xp="12,800" n large construct init={3} senSpell={["true seeing"]} dv={60} llv pcp={2} />
<Defense ac={[24,8,24]} mod="-1 Dex, +16 natural, -1 size" hp={[118,"16d10+30"]} fort="+5" ref="+4" will="+7" dr="10/adamantine and bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="bite +22 (4d6+7 plus cursed wound), 2 slams +22 (1d10+7)" space="10" reach="10" reachP="5 ft. with bite" specAtt={[["cursed wound","cursed wound"],["eye beam","eye beam"],["haste","haste"]]} />
<SpellBlock id="1" sla={{"cl":11,"con":"+6","content":[{"constant":true,"content":<Link to="/spell/true_seeing">true seeing</Link>}]}} />
<Stats atts={[24,9,0,0,15,1]} bab={16} cmb={24} cmd={33} feats={["Improved Initiative"]} />
<Ecology env="any" org="solitary or pride (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Cursed Wound (Ex)</strong> The damage a panthereon deals doesn't heal naturally and resists magical healing. A character attempting to use magical healing on a creature damaged by a panthereon must succeed at a DC 26 caster level check, or the healing has no effect on the injured creature.</p>
<p><strong>Eye Beam (Su)</strong> Once per round as a standard action, a panthereon can unleash a beam of blinding light at a target within 60 feet as a ranged touch attack. The beam deals 2d8 points of fire damage. Any creature struck by this beam must succeed at a DC 18 Fortitude save or be blinded for 1 hour.</p>
<p><strong>Haste (Su)</strong> After it has engaged in at least 1 round of combat, a panthereon can gain the benefits of <Link to="/spell/haste">haste</Link> once per day as a free action. The effect lasts 6 rounds and is otherwise the same as the spell.</p>
<p><strong>Immunity to Magic (Ex)</strong> A panthereon is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/disintegrate">disintegrate</Link> spell slows the golem (as the <Link to="/spell/slow">slow</Link> spell) for 1d6 rounds and deals 1d12 points of damage (no save).</li>
<li>A <Link to="/spell/soften_earth_and_stone">soften earth and stone</Link> spell cast directly at a panthereon reduces its damage reduction to DR 2/adamantine and bludgeoning for 1d4 rounds.</li>
<li>Any magical attack against a panthereon that deals electricity damage heals 1 point of damage for every 3 points of damage it would normally deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A panthereon gets no saving throw against magical attacks that deal electricity damage.</li>
</ul>
<Header sub>Description</Header>
<p>Carefully constructed to serve as tomb guardians and protectors of their creators and their treasure, panthereons are a variant of clay golems. The majority of these golems were created during the First Age in Osirion, though evidence of their existence has turned up beyond the nation's borders. A panthereon stands over 8 feet tall and weighs 600 pounds. While its sculpted form may vary, it is typically muscular and wears no clothing save for a simple Osirian skirt.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Ecology</Header>
<p>Osirion's golem makers dispute the notion that the panthereon's design was simply the work of some arcane crafter. Instead, many of them believe the inspiration for its creation was bestowed by the ancient gods themselves. The design for golems has changed little from their initial creation in the First Age, and most variations only came along during the end of the Second Age.</p>
<Header sub>Habitat</Header>
<p>As mindless constructs, panthereons have no society or culture of their own. Scholars closely associate panthereons with the societal norms of Osirion during the period when the creatures were widely used as tomb guardians. Many panthereons have abilities tied to their creators, but most of these creators have long since perished, leaving the golems to act on their last given orders.</p>
<Header sub>Construction</Header>
<p>A panthereon's body is carved from 1,000 pounds of clay mixed with the powdered bones of a purebred Osiriani cat that was either awakened or served as a bonded familiar. During the sculpting process the creator may only moisten the clay with water sourced from an Osirian desert oasis and must add 1,500 gp worth of rare oils and powders.</p>
<p><strong>CL</strong> 11th; <strong>Price</strong> 48,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/bless">bless</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/prayer">prayer</Link>, <Link to="/spell/resurrection">resurrection</Link>, <Link to="/spell/searing_light">searing light</Link>, <em>true seeing,</em> creator must be caster level 11th; <strong>Skill</strong> Craft (pottery) or Craft (sculpture) DC 16; <strong>Cost</strong> 28,500 gp</p>
<Header sub>Variant Panthereons</Header>
<p>While most panthereons possess the statistics presented above, a few of Osirion's finest golem makers have developed specialized panthereons, each with slightly different enhancements to their abilities. Each one of these variants lists the new abilities, as well as any additional construction requirements and the additional cost in special materials required to create the variant.</p>
<h3 id="monster-golem_panthereon-esteemed-cr-0">Esteemed (CR +0)</h3>
<p>The ultimate palace guard, an esteemed panthereon can take the form of a black house cat at will as a standard action. This allows the panthereon to guard a location without being seen as an obvious sentry. Esteemed panthereons can be commanded to change between house cat and guardian forms by their creator, or they can be made to do so under set conditions. Though not widely held, the superstitious belief that any house cat could be a disguised esteemed panthereon has led some to keep cats as a deterrent to thieves and vandals.</p>
<p><strong>Additional Construction Requirements:</strong> beast shape II; Additional Cost: 21,000 gp.</p>
<h3 id="monster-golem_panthereon-slaver-cr-0">Slaver (CR +0)</h3>
<p>The slaver panthereon was initially designed to supervise recalcitrant slaves, but it has since proved equally useful when hunting anyone the golem's creator wants to have captured alive. Because slaves and prisoners are often a very valuable commodity, the slaver panthereon has the ability to, as a swift action, convert all of its attacks to nonlethal damage. When it does so, its slam attacks also gain the grab special ability. As another swift action, it can change its attacks back to dealing normal lethal damage (losing the grab ability in the process). Since they are nonintelligent, slaver panthereons default to dealing nonlethal damage unless their master orders otherwise.</p>
<p><strong>Additional Construction Requirements:</strong> Merciful Spell; Additional Cost: 21,500 gp.</p>
<h3 id="monster-golem_panthereon-spell-bearer-cr-1">Spell Bearer (CR +1)</h3>
<p>This panthereon serves its master by augmenting and reinforcing the master's spellcasting. Some sages believe the spell bearer panthereon was a precursor to the presentday shield guardian golem. A spell bearer panthereon can store a single spell of 1st through 6th level, but the golem can't be commanded to cast the spell as a shield guardian golem would. Instead, should that spell be cast on the golem or its creator (as long as the creator is within 60 feet), the spell is immediately countered, as by counterspell, requiring no action of the panthereon or its creator. Once used, the spell in the panthereon is gone, and a new spell (or the same spell) may be placed into it.</p>
<p>In addition, if a spell bearer panthereon's creator casts a spell within 60 feet of the panthereon, the golem may mirror its creator, and also cast the same spell the following round. A spell bearer panthereon can use this ability once per day for any spell 3rd-level or lower.</p>
<p><strong>Additional Construction Requirements:</strong> <Link to="/feat/improved_counterspell">Improved Counterspell</Link>, mnemonic enhancer; Additional Cost: 30,000 gp.</p>
<h3 id="monster-golem_panthereon-true-hunter-cr-1">True Hunter (CR +1)</h3>
<p>During creation, this panthereon is given the name of an individual it is tasked with slaying. The target's identity must be clear and unambiguous. Once the ritual is complete and the panthereon is activated, the golem receives a +4 bonus on attacks against its named target and deals it an extra 2d6 points of damage. This additional damage is not multiplied on a critical hit. A true hunter can always detect the presence and location of its target so long as the target is within 1 mile.</p>
<p>If the true hunter's target is killed, it becomes a regular panthereon. If the target is resurrected or reincarnated, the true hunter instinctively becomes aware of this, and regains all of its old abilities. It can't pinpoint their direction or presence unless the target is within 1 mile.</p>
<p><strong>Additional Construction Requirements:</strong> instant enemy; Additional Cost: 26,500 gp.</p>
</>};
const _golem_quantium_golem = {title: "Quantium Golem", jsx: <><p><em>This towering metal construct crackles with eldritch energy and wields an immense sword in its hands.</em></p>
<Header full><span>Quantium Golem</span><span>CR 20</span></Header>
<div className="reduce">
<Info source={[["Inner Sea Bestiary",19]]} xp="307,200" n gargantuan construct init={-2} sen={["link"]} dv={60} llv pcp={0} />
<Defense ac={[37,4,37]} mod="-2 Dex, +33 natural, -4 size" hp={[375,"30d10+210"]} fort="+10" ref="+8" will="+10" dr="20/adamantine and bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="+5 bastard sword +46/+41/+36/+31 (4d8+20/19-20)" space="20" reach="20" specAtt={[["eldritch surge","eldritch surge"]]} />
<Stats atts={[40,7,0,0,11,1]} bab={30} cmb={49} cmd={57} feats={["Whirlwind Attack"]} sq="urban defender" />
<Ecology env="any (Quantium)" org="solitary or pair" treasure={{"S":[["+5","Wbs"]],"final":"other treasure"}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Eldritch Surge (Su)</strong> A Quantium golem can hurl a lance of eldritch energy that deals 30d6 points of damage to all creatures in a 240-foot line (Reflex DC 25 for half). The crimson Quantium golem deals half electricity and half fire damage, and slows a creature (as the <Link to="/spell/slow">slow</Link> spell) that fails its save for 2d4 rounds. The green Quantium golem deals half acid and half fire damage, and nauseates any creature that fails its save for 1d4 rounds. The save DC is Constitution-based.</p>
<p><strong>Immunity to Magic (Ex)</strong> A Quantium golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted.</p>
<ul>
<li>A magical attack that deals cold damage against the crimson golem or electricity damage against the green golem slows it (as the <em>slow</em> spell) for 1 round, with no saving throw.</li>
<li>A Quantium golem and its equipment are immune to rust attacks.</li>
</ul>
<p><strong>Link (Su):</strong> Each Quantium golem always knows the exact location of the other.</p>
<p><strong>Urban Defender (Su)</strong> A Quantium golem gains 150 bonus hit points as long as it's within 1 mile of the city. If it moves beyond this range, it loses these bonus hit points.</p>
<Header sub>Description</Header>
<p>Around the perimeter of Quantium, two immense golems march a patrol uninterrupted since the days of the archmage Nex himself. They stand as mirror images of each other, one crimson in hue and bearing a sword in the right hand, the other green and with sword in the left. Legend holds that Nex crafted the golems to defend his capital during a time of desperate struggle in which he foresaw his own absence.</p>
<p>The golems only pause in their unending patrol if attacked or obstructed, and then only until they eliminate or circumvent the obstacle, whichever is most direct. The golems always patrol at opposite ends of the city, marching counter-clockwise and pausing if their partner is interrupted. They last broke from patrolling in 576 AR, when they fought the Gebbite horde in the very battle in which Nex vanished from Golarion.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>The secret of the Quantium golems' construction vanished with their creator, the archmage Nex.</p>
</>};
const _golem_quintessence_golem = {title: "Quintessence Golem", jsx: <><p><em>This partially humanoid creature appears to be carved of smoky glass. Ghostly, screaming faces swirl within its immense body.</em></p>
<Header full><span>Quintessence Golem</span><span>CR 20</span></Header>
<div className="reduce">
<Info source={[["Bestiary 6",142]]} xp="307,200" n huge construct subs={["extraplanar"]} init={10} dv={60} llv lifesense pcp={0} aura="soul siphon (100 ft.)" />
<Defense ac={[36,18,26]} mod="+10 Dex, +18 natural, -2 size" hp={[376,"32d10+200"]} fh="20" fort="+10" ref="+20" will="+10" dr="15/epic" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} fl={60} flP="perfect" melee="2 slams +45 (5d10+22 plus energy drain)" space="15" reach="15" eDrain="2 levels, DC 26" />
<Stats atts={[40,31,0,0,11,21]} bab={32} cmb={49} cmd={69} skills={{"fly":{"b":14}}} sq="powerful blows (slam), soul infused" />
<Ecology env="any" org="solitary" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Ex)</strong> A quintessence golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/plane_shift">plane shift</Link> spell allows the golem's DR to be bypassed by an aligned weapon (evil, chaos, good, or law; determined randomly) for 2d4 rounds, with no save.</li>
<li>A <Link to="/spell/resurrection">resurrection</Link> or <Link to="/spell/true_resurrection">true resurrection</Link> spell negates a quintessence golem's energy drain and soul siphon abilities for 2d4 rounds. When cast in this way, resurrection and true resurrection do not require expensive material components.</li>
</ul>
<p><strong>Powerful Blows (Ex)</strong> A quintessence golem adds 1-1/2 times its Strength bonus to damage rolls for its slam attacks.</p>
<p><strong>Soul Infused (Ex)</strong> A quintessence golem's animating spark is provided by the flow of souls through it into the Outer Planes and by the potential for life inherent in all quintessence, rather than an imprisoned elemental spirit. As a result, a quintessence golem, while not technically alive, does modify its hit points with its Charisma modifier. These hit points are already calculated into its statistics.</p>
<p><strong>Soul Siphon (Su)</strong> If any creature within 100 feet of a quintessence golem is reduced to negative hit points, it is immediately slain as its spirit is sent on to the afterlife due to the golem's proximity. Whenever a creature is slain in this way, the quintessence golem regains 100 hit points and gains the effects of haste for 1 round.</p>
<Header sub>Description</Header>
<p>Quintessence is the raw material that makes up all matter and life found on the Outer Planes. With its infinite potential for shape and state, it should come as no surprise that raw quintessence makes an outstanding material (in terms of both quality and price) for the construction of golems. A quintessence golem is among the greatest creations a mortal spellcaster can craft-while not technically alive, the quintessence golem is made of material that aches to live, trapped in a metaphysical state between mortal and immortal life. The quintessence that makes up these golems actually acts as a siphon of sorts that encourages souls to shed their mortal frame and slip into the soulstream to seek their judgment in the afterlife. This fact makes these golems particularly dangerous and quite well suited for the guardianship of powerful temples or graveyards.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A quintessence golem is built from raw, fresh quintessence harvested at great expense from remote corners of the Outer Planes. This material costs no less than 150,000 gp in total.</p>
<p><strong>CL</strong> 20th; <strong>Price</strong> 750,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/energy_drain">energy drain</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/trap_the_soul">trap the soul</Link>, and <Link to="/spell/wish">wish</Link>, creator must be at least caster level 20th; <strong>Skill</strong> Craft (glass) DC 40 and Knowledge (planes) DC 30; <strong>Cost</strong> 450,000 gp</p>
</>};
const _golem_robot_golem = {title: "Robot Golem", jsx: <><p><em>Though corroded and damaged, this bipedal metallic construct moves silently, as though powered by some force other than its own rattling gears.</em></p>
<Header full><span>Robot Golem</span><span>CR 11</span></Header>
<div className="reduce">
<Info source={[["Numeria, Land of Fallen Stars",49]]} xp="12,800" n large construct init={0} dv={60} llv pcp={0} />
<Defense ac={[27,9,27]} mod="+18 natural, -1 size" hp={[112,"15d10+30"]} fort="+5" ref="+5" will="+5" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="2 slams +22 (2d10+8)" space="10" reach="10" specAtt={[["rend construct 2 slams 2d1012","rend construct (2 slams, 2d10+12)"],["shockwave 30-ft-radius spread 8d6 electricity Reflex DC 19 for half usable every 1d4 rounds","shockwave (30-ft.-radius spread, 8d6 electricity, Reflex DC 19 for half, usable every 1d4 rounds)"]]} />
<Stats atts={[26,11,0,0,11,1]} bab={15} cmb={24} cmd={34} />
<Ecology env="any (Numeria)" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Ex)</strong> A robot golem is immune to spells or spell-like abilities that allow spell resistance. In addition, certain spells and effects function differently against it, as noted below.</p>
<ul>
<li>A magical attack that deals electricity damage deals half damage to the golem. Additionally, for 1d4+1 rounds the golem gains the benefits of <Link to="/spell/haste">haste</Link> and goes berserk. The uncontrolled golem goes on a rampage, attacking the nearest living creature or smashing an object smaller than itself if no creature is within reach; it then moves on to spread more destruction. The golem comes back under the control of its creator when the duration ends.</li>
<li>A <Link to="/spell/transmute_metal_to_wood">transmute metal to wood</Link> spell reduces the robot golem's damage reduction by 5 and its natural armor bonus by 9 for 1d4 rounds.</li>
<li>A robot golem is affected normally by rust attacks, such as those of a <Link to="/monster/rust_monster">rust monster</Link> or a <Link to="/spell/rusting_grasp">rusting grasp</Link> spell.</li>
</ul>
<p><strong>Rend Construct (Ex):</strong> This functions as the rend special ability, except the robot golem can rend only other constructs.</p>
<p><strong>Shockwave (Ex)</strong> A robot golem can release a pulse of electrical energy held within its non-functioning batteries as a standard action once every 1d4 rounds. This pulse is a 30-foot-radius spread that deals 8d6 points of electricity damage to all creatures in its area of effect (Reflex DC 19 half). The save DC is Constitution-based and includes a +2 racial bonus.</p>
<Header sub>Description</Header>
<p>When robots are damaged beyond the abilities of Numerian technologists to repair, salvages sometimes animate their frames via magic rather than science. What results is more of a walking mechanical corpse that lacks the intelligence and vulnerabilities of a true robot. The arcanists of the Technic League often employ these magically animated constructs to combat rogue robots or those under the control of their enemies.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A robot golem's body used to be a Large robot, but is now non-functional. Any major damage on the intended body must be repaired prior to animation.</p>
<p><strong>CL</strong> 14th; <strong>Price</strong> 72,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/make_whole">make whole</Link>, <Link to="/spell/shatter">shatter</Link>, creator must be caster level 13th; <strong>Skill</strong> Craft (mechanical) DC 20; <strong>Cost</strong> 36,000 gp</p>
</>};
const _golem_sand_golem = {title: "Sand Golem", jsx: <><p><em>This towering creature appears to be made entirely of sand, with pockets of soft earth and rock reinforcing its tall, humanoid form.</em></p>
<Header full><span>Sand Golem</span><span>CR 9</span></Header>
<div className="reduce">
<Info source={[["Construct Handbook",46]]} xp="6,400" n large construct init={2} dv={60} llv pcp={0} />
<Defense ac={[23,11,21]} mod="+2 Dex, +12 natural, -1 size" hp={[96,"12d10+30"]} fort="+4" ref="+6" will="+4" amorph dr="10/bludgeoning" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to electricity</>]} />
<Offense sp={30} melee={<>2 slams +18 (2d6+7 plus <Link to="/umr/grab">grab</Link>)</>} space="10" reach="10" specAtt={[["clutching sands","clutching sands"],["sand blast","sand blast"]]} constrict="2d6+10" />
<Stats atts={[24,15,0,0,10,1]} bab={12} cmb={20} cmbP="+24 grapple" cmd={32} sq={<Link to="/umr/compression">compression</Link>} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Clutching Sands (Ex)</strong> When a creature hits a sand golem with a manufactured melee weapon, the sand golem can make a disarm attempt as an immediate action. This disarm attempt doesn't provoke an attack of opportunity. If the combat maneuver check is a success, the weapon is caught in the golem's churning sands. A sand golem's body can contain any number of weapons. A sand golem can make an attack with one captured weapon of its choice as a standard action or as part of its full attack, although attack rolls made with captured weapons take a -4 penalty. After attacking twice with a weapon, the weapon falls to the ground, landing 1d4 squares away from the sand golem.</p>
<p><strong>Immunity to Magic (Ex)</strong> A sand golem is immune to spells and spell-like abilities that allow spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>An <Link to="/spell/aqueous_orb">aqueous orb</Link> spell deals lethal damage instead of nonlethal damage to a sand golem</li>
<li>A <Link to="/spell/hydraulic_torrent">hydraulic torrent</Link> spell gains a +5 bonus on its combat maneuver check as the torrent surges through a sand golem.</li>
<li><Link to="/spell/soften_earth_and_stone">Soften earth and stone</Link> causes a sand golem to lose its damage reduction for 3 rounds.</li>
<li>A <Link to="/spell/transmute_mud_to_rock">transmute mud to rock</Link> spell slows a sand golem (as per <Link to="/spell/slow">slow</Link>) for 2d6 rounds, with no saving throw.</li>
<li>A <Link to="/spell/transmute_rock_to_mud">transmute rock to mud</Link> spell restores 1d6 hit points per level of the caster to a sand golem (maximum 10d6).</li>
</ul>
<p><strong>Sand Blast (Su)</strong> As a standard action once every 1d4 rounds, a sand golem can expel a 15-foot cone of fiery sand from its chest. Creatures struck by the blast take 4d6 points of fire damage and 4d6 points of bludgeoning damage and become blinded for 1 round. A creature that succeeds at a DC 16 Reflex save takes half damage and negates the blindness. The save DC is Constitution-based.</p>
<Header sub>Description</Header>
<p>A sand golem is an animate mass of living sand, soft earth, and rocks first employed during the early period of the Jistka Imperium as the original defenders of the city's many golemwork factories. Given the readily available crafting resources and plentiful artificers, the golems made effective and inexpensive additions to the Jistkans' menagerie of creations. As time went on, Jistkan golem crafters also found that these golems proved equally useful on the front lines of battle. However, as Jistkan enemies began utilizing creatures from beyond the Material Plane, sand golems were eventually phased out in favor of bigger, more dangerous beings with far greater abilities. As conflicts with their neighbors eventually broke and scattered the Jistka Imperium, the knowledge of how to create these golems was lost to the sands of time.</p>
<p>Hundreds of years later, Osiriani golem crafters delving into uncovered Jistkan catacombs eventually stumbled upon the knowledge of creating sand golems. Though the process was archaic, these crafters were able to once more produce new sand golems. When the time came to put their newly found treasure to the test, the artificers knew the perfect trial for their unearthed creations: defensive sentries in the scorching desert surrounding many of Osirion's cities. When enemies approached, the sand golems coalesced from the nearby sand and made quick work of trespassers and potential invaders, proving a brilliant success.</p>
<p>Enterprising sorcerers and wizards have come into great fortune by utilizing sand golems to collect ancient relics from hidden tombs and newly discovered ruins deep in the parched desert dunes. With their ability to withstand the blazing temperatures of the desert sun, these golems are perfect scouts and retrievers. Additionally, sand golems make for stalwart sentinels of precious locations such as a master's lair or curious locales that require in-person research from their masters.</p>
<p>Sand golems, like other constructs, obey their creators' commands to the best of their ability. Should the creator die, or should the golem's commands be unattainable, the sand golem goes rogue. The creature is still completely functional, but it follows no commands or orders from anyone. Over the course of time, many sand golems have gone rogue, and plenty still roam the harsh deserts of northern Garund.</p>
<p>Though sand golems are usually encountered alone, particularly demanding tasks might cause their masters to send a gang of sand golems to complete the mission. A sand golem is 10 feet tall and weighs 3,000 pounds.</p>
<Header sub>Variant Sand Golems</Header>
<p>The following are a couple of variations of sand golems spotted on Golarion.</p>
<p><strong>Gravel Golem (+2 CR):</strong> Golem crafters in places lacking fine sand used similar techniques to create a golem formed from larger particles. These golems are often bulkier and more devastating than sand golems. A gravel golem gains the advanced simple template, but its Intelligence score isn't increased. In addition, its slams deal 2d10 points of damage and its sand blast special attack deals 6d6 points of bludgeoning damage in addition to the fire damage. A gravel golem costs an additional 5,000 gp to create.</p>
<p><strong>Quicksand Golem (+0 CR):</strong> Designed for non-desert climates and specifically for dealing with large areas of people, a quicksand golem loses its blistering sand blast attack. Instead, every 1d6 rounds the golem can create a 10-foot-square area of <Link to="/rule/marsh_terrain">quicksand</Link> within 50 feet of itself. The quicksand golem can create quicksand only in natural, unworked terrain, and created patches of quicksand remain active for 10 minutes before vanishing. Creatures still stuck in the quicksand after this duration are immediately shunted to the normal surface of the terrain in which the quicksand was created. The quicksand golem can maintain only three active patches of quicksand at a time. A quicksand golem costs an additional 2,500 gp to create.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>The construction of a sand golem requires soft earth and sand that weighs at least 1,500 pounds, as well as rare magical minerals worth 3,500 gp.</p>
<p><strong>CL</strong> 12th; <strong>Price</strong> 53,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/move_earth">move earth</Link>, creator must be caster level 12th; <strong>Skill</strong> Craft (stonemasonry) DC 20; <strong>Cost</strong> 28,500 gp</p>
</>};
const _golem_sentient_wax_golem = {title: "Sentient Wax Golem", jsx: <><Header full><span>Sentient Wax Golem</span><span>CR 4</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #47: Ashes at Dawn",90]]} xp="1,200" text="Commoner 1" n medium construct init={3} dv={60} llv pcp={6} />
<Defense ac={[15,9,15]} mod="-1 Dex, +6 natural" hp={[47,"4d10+1d6+21",5]} fort="+3" ref="+2" will="+1" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to fire</>]} />
<Offense sp={30} melee="slam +6 (1d6+3)" />
<Stats atts={[14,9,0,10,11,1]} bab={4} cmb={6} cmd={15} feats={["Great Fortitude","Improved Initiative","Lightning Reflexes"]} skills={{"app":{"b":6},"craft":{"of":"carpentry","b":7},"dis":{"b":7,"x":"+17 to appear as the individual it was crafted to resemble"}}} racial="+12 Disguise" lang={["C"]} sq="conditional sentience" />
<Ecology env="any" org="solitary" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Conditional Sentience (Su)</strong> A wax golem constructed to look like a humanoid (whether a particular individual or not) has a small chance of gaining sentience, genuinely believing it is actually a living creature. Each week, such a wax golem has a cumulative 1% chance of becoming sentient (so the second week the chance is 2%, the third week 3%, and so on, to a maximum of 5%). If this occurs, the golem gains an Intelligence score of 10, retroactive skill points, feats dependent on its Hit Dice, and 1 class level with the potential to gain more. It also gains a +10 racial bonus on Disguise checks made to impersonate the specific individual it was crafted to appear as. A sentient wax golem ventures into the world and tries to live a life similar to that of the person (or type of person) it resembles. However, if the sentient wax golem ever encounters the person it is modeled after, it attempts to stealthily kill that person and take his place. The only way for a sentient wax golem to lose its sentience is either to take an amount of fire damage equal to half its hit points (which melts its features away) or to be destroyed.</p>
<p><strong>Immunity to Magic (Ex)</strong> A wax golem is immune to any spell or spell-like ability that allows spell resistance, with the exception of spells and spell-like abilities that have the fire descriptor. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A magical attack that deals fire damage slows a wax golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds (no save). In addition, for 3 rounds after being afflicted with fire damage, every time a wax golem uses its slam attack, it deals an additional 1d4 points of fire damage due to the molten wax.</li>
<li>A magical attack that deals cold damage breaks any slow effect on the golem and heals 1 point of damage for each 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A wax golem gets no saving throw against cold effects.</li>
</ul>
<Header sub>Description</Header>
<p>A wax golem is an exact replica of a particular person, composed completely of wax. While skilled artists pride themselves on their ability to make wax sculptures look lifelike, builders of wax golems go one step further and actually bring their art to life. Though eerily silent and unblinking, well-built wax golems bear such striking similarity to the subjects they are modeled after that some golems begin to think they are in fact that person.</p>
<p>A wax golem can be constructed to resemble any person or creature, though they typically look like human subjects, standing at the same height and weighing about three times as much.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Ecology</Header>
<p>Wax golems are often constructed by artistic spellcasters who fancy making their work a little more authentic-looking. Though these golems can look like anything from faceless, colorless drones to finely detailed reconstructions, they all share the commonality of being formed purely from hard wax. Most wax golem crafters choose to create these lifelike statues not for aesthetic purposes, however, but to undertake devious chores such as infiltration, espionage, or assassination.</p>
<Header sub>Habitat</Header>
<p>Wax golems possess the mysterious ability of possibly gaining self-awareness, an attribute almost exclusively reserved for humanoid creatures born of natural means. By resembling a subject so greatly, wax golems have a small chance of gaining conscious thought and higher-level thinking, effectively manifesting their own sentience.</p>
<p>This extraordinary ability has no logical explanation, though some constructors of these beings who have witnessed this transformation theorize that wax golems obtain self-awareness by watching humanoids over an extended period of time. Wax golems that spend a significant amount of time around people who mistake them for the subjects they resemble (such as golems sent to perform espionage) have an even greater chance of gaining sentience.</p>
<p>Oddly, wax golems that gain sentience also develop the genuine belief that they are who they are modeled after. This notion is so strong that if such a wax golem were to encounter the individual it is modeled after, it would go to great lengths to exterminate the person and take his or her place in society, even adopting a code of morals and principles similar to those of the murdered subject. In this way, wax golems stealthily inject themselves into roles as diplomats, leaders, and authority figures, often to the detriment of people close to the usurped individual.</p>
<p>So meticulously designed are wax golems, however, that few can identify a wax golem as a fraud, even when in close proximity. Along with sentience, wax golems achieve moderate intelligence, as well as the ability to communicate and speak. In order to mask the glossy sheen associated with their wax bodies, deceptive golems take special care to garb themselves in clothes that hide their peculiar complexions. They still do not eat, sleep, or breathe, but crafty golems easily avoid the complications associated with these trivialities. The only definitive clue a well-built wax golem cannot easily hide is the distinct texture of its skin, which, even to the most unobservant individual, does not feel anything like flesh. Because of this, wax golems tend to be aloof and secretive, never allowing any one person to get too close, a trait that does not go unnoticed by those well-acquainted with the original individual, who tend to pick up on the rather sudden shift in demeanor.</p>
<p>Environmental hazards such as heat from the sun or cold precipitation have little effect on wax golems, though constant exposure to temperatures over 100 degrees for more than an hour does produce a rather odd sheen, and spending longer than a day in such weather begins to take its toll on the golem, dealing 1d4 points of fire damage every hour spent in the elements after the first.</p>
<Header sub>Construction</Header>
<p>The construction of a wax golem requires a block of solid wax the size of whatever individual it is to be molded after, typically weighing over 1,000 pounds. The wax is treated with dyes and magical unguents worth at least 500 gp. The simplest wax golems require the creator to make a Craft (sculptures) check, with wax golems resembling specific races or individuals requiring higher DCs. While wax golems that look like living creatures possess greater versatility, they also have the potential of gaining a strange sort of sentience.</p>
<p><strong>CL</strong> 9th; <strong>Price</strong> 14,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/silent_image">silent image</Link>, creator must be caster level 9th; <strong>Skill</strong> Craft (sculptures) DC 18 (DC 25 if the creator wants the golem to look like a member of a particular race; DC 30 if the creator wants the golem to look like a specific individual); <strong>Cost</strong> 7,000 gp</p>
</>};
const _golem_shadow_golem = {title: "Shadow Golem", jsx: <><p><em>This towering humanoid figure seems to be made of solidified shadows. Two pale orbs glare from its otherwise blank visage.</em></p>
<Header full><span>Shadow Golem</span><span>CR 14</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #102: Breaking the Bones of Hell",88]]} xp="38,400" n large construct init={4} dv={60} llv sid pcp={0} aura="shadow (60 ft.)" />
<Defense ac={[29,19,25]} mod="+6 deflection, +4 Dex, +10 Natural, -1 Size" hp={[151,"22d10+30"]} fort="+7" ref="+11" will="+7" def={[["immunity to magic","immunity to magic"]]} dr="15/adamantine and slashing" immune={<>cold, <Link to="/umr/construct_traits">construct traits</Link></>} />
<Offense sp={50} melee="2 claws +33 (3d10+12)" space="10" reach="10" specAtt={[["breath weapon","breath weapon"]]} />
<SpellBlock id="1" sla={{"cl":20,"con":"+15","content":[{"constant":true,"content":<Link to="/spell/air_walk">air walk</Link>}]}} />
<Stats atts={[34,19,0,0,11,1]} bab={22} cmb={35} cmd={55} skills={{"stl":{"b":0,"x":"+16 in dim light"}}} racial="+16 Stealth in dim light" />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Breath Weapon (Su)</strong> As a free action once every 1d4+1 rounds, a shadow golem can exhale a 30-foot cone of shadows. All creatures caught in this area take 2d4 points of Strength damage and become staggered for 1 round. A successful DC 21 Fortitude save reduces the Strength damage to 2 points and negates the staggering effect. The save DC is Constitution-based.</p>
<p><strong>Immunity to Magic (Ex)</strong> A shadow golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>Any spell with the light or darkness descriptor cast directly on a shadow golem suppresses its shadow aura for 1 round per spell level (no save).</li>
<li>A <Link to="/spell/shadow_conjuration">shadow conjuration</Link> or <Link to="/spell/shadow_evocation">shadow evocation</Link> spell reactivates a shadow golem's shadow aura if it had been suppressed and grants the shadow golem <Link to="/umr/fast_healing">fast healing</Link> 5 for 10 rounds. The greater versions of these spells grant fast healing 10 for 20 rounds.</li>
<li>Both <Link to="/spell/sunbeam">sunbeam</Link> and <Link to="/spell/sunburst">sunburst</Link> affect a shadow golem normally. Shadow golems are considered to be particularly susceptible to sunlight for the purpose of resolving damage inflicted by either of these spells. If a shadow golem fails its saving throw against one of these spells, its shadow aura is suppressed for 1d8 rounds.</li>
<li>A <Link to="/spell/searing_light">searing light</Link> spell that strikes a shadow golem deals no damage, but does slow it (as per the <Link to="/spell/slow">slow</Link> spell) for 1 round (no save).</li>
</ul>
<p><strong>Shadow Aura (Su):</strong> A shadow golem constantly exudes an aura of eerie shadowy illumination, causing the area surrounding it to a distance of 60 feet to function as if illuminated by dim light, regardless of the ambient lighting (or lack thereof). As long as a shadow golem is in dim light (such as that granted by its own aura), it gains a +6 deflection bonus to its AC and gains the benefit of a constant air walk effect. A character who attempts to cast a spell with the darkness or light descriptor while within a shadow golem's shadow aura must make a successful DC 25 caster level check, or the spell is countered as it is cast. At the start of any round in which the shadow golem's aura interacts with an in-place darkness or light spell effect, that effect is automatically dispelled if the effect is from a spell whose level is 4th level or lower. If the effect is from a 5th-level or higher-level spell, the golem's shadow aura attempts to dispel the effect as if via greater dispel magic (CL 20th). The golem's shadow aura can attempt to dispel any amount of spells in this way, and if it fails to do so during one round, it can attempt to do so again at the start of each following round.</p>
<Header sub>Description</Header>
<p>Among the most exotic of golems are the enigmatic shadow golems, animated constructs composed not of any mundane material but of pure shadowstuff harvested from the Shadow Plane. Tempered by magic, this strange substance holds a solid shape yet retains its eerie otherworldly features, allowing the shadow golem to walk on the air or to resist physical attacks that don't cut deeply - and even then, only the sharpest of adamantine edges can do significant harm to one of these creatures.</p>
<p>Shadow golems are typically built in the form of hulking humanoids with skin and clothing as black as spilled ink. Despite their muscular forms, they can move with surprising speed, and weigh much less than one might expect a muscle-bound statue to weigh. While the creator of a shadow golem can fashion the construct into any shape, a strange element of the way the animating magic mixes with the raw shadowstuff results in an unusual side effect - the facial features of all shadow golems are indistinct, with the exception of two glowing eyes that are difficult to spot in the cloak of shadows that surrounds every shadow golem.</p>
<p>The typical shadow golem stands 11 feet tall and weighs 400 pounds.</p>
<p>Shadow golems are rare creations that border on the mythical or nonsensical in the minds of many self-styled sages of magic. To these people, the notion of crafting a creature of such resounding power as a golem from a substance as fleeting as a shadow appears the epitome of madness. However, more visionary scholars and researchers understand that anything is possible when a passionate creator is involved - particularly when such a person draws on preternatural resources such as those available in the Shadow Plane.</p>
<p>Shadow golems are most common in the nation of Nidal, and the golem crafters who serve the Umbral Court guard the secrets of creating these constructs with jealousy and fervor. Nevertheless, those formulae have leaked across the Nidalese borders time and again, and while these golems remain rare, they can be encountered outside of that land's borders with increasing frequency. In particular, Nidal has awarded House Thrune of Cheliax this privileged information in return for unknown favors from the powerful empire.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Habitat</Header>
<p>Because of the difficulty of their creation and the aura of mysticism and mystery that their creators prefer to preserve around them, shadow golems are generally used to guard secret treasuries, the inner sanctums of temples devoted to Zon-Kuthon, hidden libraries, and portals between this world and the Shadow Plane. Of course, as the knowledge of their construction spreads through Cheliax, these eerie creations are slowly becoming more common in areas of importance to House Thrune and their closest allies.</p>
<Header sub>Creating</Header>
<p><strong>Shadow Golem</strong><br/><strong>CL</strong> 14th; <strong>Price</strong> 180,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/greater_shadow_conjuration">greater shadow conjuration</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/polymorph_any_object">polymorph any object</Link>, creator must be caster level 18th; <strong>Skill</strong> Craft (sculpture) or Craft (stonemasonry) DC 24; <strong>Cost</strong> 100,000 gp</p>
</>};
const _golem_stone_golem = {title: "Stone Golem", jsx: <><p><em>This towering stone automaton bears the likeness of an archaic, armored warrior. It moves with ponderous but inexorable steps.</em></p>
<Header full><span>Stone Golem</span><span>CR 11</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",163]]} xp="12,800" n large construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[26,8,26]} mod="-1 Dex, +18 natural, -1 size" hp={[107,"14d10+30"]} fort="+4" ref="+3" will="+4" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={20} melee="2 slams +22 (2d10+9)" space="10" reach="10" specAtt={[["slow","slow"]]} />
<Stats atts={[28,9,0,0,11,1]} bab={14} cmb={24} cmd={33} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Ex)</strong> A stone golem is immune to any spell or spell-like ability that allows spell resistance. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A <Link to="/spell/transmute_rock_to_mud">transmute rock to mud</Link> spell slows a stone golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds, with no saving throw, while transmute mud to rock heals all of its lost hit points.</li>
<li>A <Link to="/spell/stone_to_flesh">stone to flesh</Link> spell does not actually change the golem's structure but negates its damage reduction and immunity to magic for 1 full round.</li>
</ul>
<p><strong>Slow (Su):</strong> A stone golem can use a slow effect, as the spell, as a free action once every 2 rounds. The effect has a range of 10 feet in a burst centered on the golem and a duration of 7 rounds, requiring a DC 17 Will save to negate. The save DC is Constitution-based.</p>
<Header sub>Description</Header>
<p>A stone golem has a humanoid body made from stone, frequently stylized to suit its creator. For example, it might look like it is wearing armor, with a particular symbol carved on the breastplate, or have designs worked into the stone of its limbs. Its head is often carved to resemble a helmet or the head of some beast. While it may be sculpted to carry a stone shield or stone weapon such as a sword, these aesthetic choices do not affect its combat abilities.</p>
<p>Like most golems, a stone golem cannot speak and makes no sound other than the grinding of stone against stone when it moves. A stone golem is 9 feet tall and weighs around 2,000 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A stone golem's body is chiseled from a single block of hard stone, such as granite, weighing at least 3,000 pounds. The stone must be of exceptional quality, and costs 5,000 gp.</p>
<p><strong>CL</strong> 14th; <strong>Price</strong> 105,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/antimagic_field">antimagic field</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/symbol_of_stunning">symbol of stunning</Link>, creator must be caster level 14th; <strong>Skill</strong> Craft (sculpture) or Craft (stonemasonry) DC 19; <strong>Cost</strong> 55,000 gp</p>
</>};
const _golem_viridium_golem = {title: "Viridium Golem", jsx: <><p><em>This green glass statue has four arms, one of which forms a jagged sword and another that ends in a formidable shield.</em></p>
<Header full><span>Viridium Golem</span><span>CR 18</span></Header>
<div className="reduce">
<Info source={[["Bestiary 6",143]]} xp="153,600" n huge construct init={5} dv={60} llv pcp={0} />
<Defense ac={[33,13,28]} mod="+5 Dex, +20 natural, -2 size" hp={[222,"28d10+68"]} fort="+9" ref="+14" will="+9" dr="20/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} />
<Offense sp={30} melee="sword +38 (4d6+12/19-20 plus bleed and disease), shield +38 (4d6+12/&times;3 plus disease and stun), 2 slams +38 (2d6+12 plus disease)" space="15" reach="15" bleed="4d6" />
<Stats atts={[35,20,0,0,11,1]} bab={28} cmb={42} cmd={57} feats={["Toughness"]} />
<Ecology env="any" org="solitary or plague (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<AffInfo type="Disease; injury" save="Fort 24" freq="1/day" eff={<>1d6 <Link to="/rule/con_damage">Con damage</Link> and 1d6 Cha damage</>} cure3c extra="The save DC is Con-based." icon="d">Viridium Leprosy</AffInfo>
<p><strong>Immunity to Magic (Ex)</strong> A viridium golem is immune to any spell or spell-like ability that allows spell resistance. Certain spells and effects function as noted below.</p>
<ul>
<li>A <Link to="/spell/heal">heal</Link> spell deals 5 points of damage per caster level to a viridium golem, to a maximum of 75 points of damage. This damage bypasses the golem's damage reduction.</li>
<li>A <Link to="/spell/remove_disease">remove disease</Link> spell staggers a viridium golem for 1 round (no save).</li>
</ul>
<p><strong>Shield (Ex)</strong> A viridium golem's shield is part of its body and does not provide a bonus to its AC; it functions as a primary natural attack that deals bludgeoning damage. A creature struck by the golem's shield is exposed to the golem's disease and must also attempt a DC 24 Fortitude save to avoid being stunned for 1 round. The save DC is Constitution-based.</p>
<p><strong>Sword (Ex)</strong> A viridium golem's sword functions as a primary natural attack that deals slashing damage and can cause both disease and deep, bleeding wounds.</p>
<Header sub>Description</Header>
<p>Viridium golems exemplify toxicity, as the substance that makes up their bodies is known for its lethality. A viridium golem stands 25 feet tall and weighs 20,000 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>A viridium golem is built from 22,000 pounds of <Link to="/eq-material/viridium">viridium</Link>-infused glass costing 45,000 gp.</p>
<p><strong>CL</strong> 18th; <strong>Price</strong> 240,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/contagion">contagion</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/horrid_wilting">horrid wilting</Link>, <Link to="/spell/poison">poison</Link>, and <Link to="/spell/wish">wish</Link>, creator must be at least caster level 18th; <strong>Skill</strong> Craft (glass or sculpture) DC 26; <strong>Cost</strong> 142,500 gp</p>
</>};
const _golem_wax_golem = {title: "Wax Golem", jsx: <><p><em>This eerily expressionless woman has a glistening quality about her, as though she's covered in an oily sheen.</em></p>
<Header full><span>Wax Golem</span><span>CR 3</span></Header>
<div className="reduce">
<Info source={[["Bestiary 4",133],["Pathfinder #47: Ashes at Dawn",90]]} xp="800" n medium construct init={-1} dv={60} llv pcp={0} />
<Defense ac={[15,9,15]} mod="-1 Dex, +6 natural" hp={[42,"4d10+20"]} fort="+1" ref="+0" will="+1" immune={<>cold, <Link to="/umr/construct_traits">construct traits</Link>, magic</>} weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to fire</>]} />
<Offense sp={30} melee="slam +6 (1d6+3)" />
<Stats atts={[14,9,0,0,11,1]} bab={4} cmb={6} cmd={15} sq="conditional sentience" />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Conditional Sentience (Su)</strong> A wax golem constructed to look like a humanoid (whether a particular individual or not) has a small chance of gaining sentience and genuinely believing it is a living creature. Each week, such a wax golem has a cumulative 1% chance of becoming sentient (on the second week the chance is 2%, the third week 3%, and so on), to a maximum of 5%. If it does attain sentience, the golem gains an Intelligence score of 10, retroactive skill points, feats dependent on its Hit Dice, and 1 class level with the potential to gain more. If it was crafted to resemble a specific individual, it also gains a +10 racial bonus on Disguise checks made to impersonate that individual. A sentient wax golem ventures into the world and tries to live a life similar to that of the person (or type of person) it resembles. However, if the sentient wax golem ever encounters the person it is modeled after, it attempts to stealthily kill that person and take her place. The only way for a sentient wax golem to lose its sentience is either to take an amount of fire damage equal to half its hit points (which melts its features away) or to be destroyed.</p>
<p><strong>Immunity to Magic (Ex)</strong> A wax golem is immune to any spell or spell-like ability that allows spell resistance, with the exception of spells and spell-like abilities that have the fire descriptor. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li>A magical attack that deals fire damage slows a wax golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds (no save). In addition, for 3 rounds after taking fire damage, every time a wax golem uses its slam attack, it deals an additional 1d4 points of fire damage due to its molten wax.</li>
<li>A magical attack that deals cold damage breaks any slow effect on the golem and heals 1 point of damage for each 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A wax golem gains no saving throw against cold effects.</li>
</ul>
<Header sub>Description</Header>
<p>A wax golem is an exact replica of a particular person, composed completely of wax. While skilled artists pride themselves on their ability to make wax sculptures look lifelike, builders of wax golems go one step further and actually bring their art to life. Though eerily silent and unblinking, well-built wax golems bear such striking similarity to the subjects they are modeled after that some golems begin to think they are in fact that person.</p>
<p>A wax golem can be constructed to resemble any person or creature.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>The construction of a wax golem requires a block of solid wax that weights at least 1,000 pounds.</p>
<p><strong>CL</strong> 9th; <strong>Price</strong> 14,000 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/silent_image">silent image</Link>, creator must be caster level 9th; <strong>Skill</strong> Craft (sculptures) DC 18 (DC 25 if the creator wants the golem to look like a member of a particular race; DC 30 if the creator wants the golem to look like a specific individual); <strong>Cost</strong> 7,000 gp</p>
</>};
const _golem_wood_golem = {title: "Wood Golem", jsx: <><p><em>This human-sized automaton resembles a crude humanoid figure made of cast-off pieces of wood.</em></p>
<Header full><span>Wood Golem</span><span>CR 6</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",164]]} xp="2,400" n medium construct init={3} dv={60} llv pcp={0} />
<Defense ac={[19,13,16]} mod="+3 Dex, +6 natural" hp={[64,"8d10+20"]} fort="+2" ref="+5" will="+5" dr="5/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, magic</>} weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to fire</>]} />
<Offense sp={30} melee="2 slams +12 (2d6+4)" specAtt={[["splintering","splintering"]]} />
<Stats atts={[18,17,0,0,17,1]} bab={8} cmb={12} cmd={25} />
<Ecology env="any" org="solitary or gang (2-4)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Immunity to Magic (Ex)</strong> A wood golem is immune to any spell or spell-like ability that allows spell resistance, with the exception of spells and spell-like abilities that have the Fire descriptor, which affect it normally. In addition, certain spells and effects function differently against the creature, as noted below.</p>
<ul>
<li><Link to="/spell/warp_wood">Warp wood</Link> or <Link to="/spell/wood_shape">wood shape</Link> slows a wood golem (as the <Link to="/spell/slow">slow</Link> spell) for 2d6 rounds (no save).</li>
<li><Link to="/spell/repel_wood">Repel wood</Link> drives the golem back 60 feet and deals 2d12 points of damage to it (no save).</li>
<li>A magical attack that deals cold damage breaks any slow effect on the golem and heals 1 point of damage for every 3 points of damage the attack would otherwise deal. If the amount of healing would cause the golem to exceed its full normal hit points, it gains any excess as temporary hit points. A wood golem gets no saving throw against attacks that deal cold damage.</li>
</ul>
<p><strong>Splintering (Su):</strong> As a free action once every 1d4+1 rounds, a wood golem can launch a barrage of razor-sharp wooden splinters from its body in a 20-foot-radius burst. All creatures caught within this area take 6d6 points of slashing damage (Reflex DC 14 halves). The save DC is Constitution-based.</p>
<Header sub>Description</Header>
<p>A wood golem is carved from rare woods, assembled into a roughly humanoid body with articulated limbs. Their creators usually leave their bodies almost unfinished, with individual pieces of lumber and unworked wood apparent and obvious as part of their construction. A wood golem stands 6-1/2 feet tall and weighs 400 pounds.</p>
<p><strong>Family:</strong> <Link to="/family/golem">Golem</Link></p>
<Header sub>Construction</Header>
<p>The pieces of a wood golem are assembled from blocks of fine wood and sprinkled with rare powders and crushed herbs worth at least 300 gp.</p>
<p><strong>CL</strong> 7th; <strong>Price</strong> 19,300 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/alarm">alarm</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/cats_grace">cat's grace</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, creator must be caster level 12th; <strong>Skill</strong> Craft (carpentry) DC 17; <strong>Cost</strong> 8,800 gp</p>
</>};
const _hag_eye_ooze = {title: "Hag Eye Ooze", jsx: <><p><em>A single eye stares unblinking from an amorphous blob. A transparent pseudopod extends from the mass, ready to strike.</em></p>
<Header full><span>Hag Eye Ooze</span><span>CR 3</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #72: The Witch Queen's Revenge",86],["Bestiary 5",140]]} xp="800" n small ooze init={-5} blindsight={60} pcp={-5} />
<Defense ac={[6,6,6]} mod="-5 Dex, +1 size" hp={[34,"4d8+16"]} fort="+5" ref="-4" will="-4" immune={<>acid, cold, <Link to="/umr/ooze_traits">ooze traits</Link></>} resist="fire 5" />
<Offense sp={20} cl={20} melee="slam +6 (1d4+3 plus paralysis)" specAtt={[["spell channel","spell channel"]]} paralysis="1d4 rounds, DC 16" />
<Stats atts={[12,1,18,0,1,1]} bab={3} cmb={4} cmd={9} cmdP="can't be tripped" skills={{"climb":{"b":10}}} sq="suction, transparent" />
<Ecology env="temperate marshes or underground" org="solitary" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Spell Channel (Su)</strong> A hag creator of a hag eye ooze can see through the embedded hag eye as if she were looking from the ooze directly. This ability requires that the hag creator and the hag eye ooze be on the same plane in order to function. If the hag that created the hag eye ooze is part of a coven, the following spells have a 5% chance per caster level of operating through a hag eye ooze: detect chaos, detect evil, detect good, detect law, detect magic, message, read magic, and tongues. A non-hag that controls a hag eye ooze can't cast spells through the ooze, nor can it see through the creature, but it can target the hag eye ooze with a clairaudience/clairvoyance spell and view through it in that manner.</p>
<p><strong>Suction (Ex)</strong> A hag eye ooze can create a powerful suction against any surface it climbs, allowing it to cling to inverted surfaces with ease. It can establish or release suction as a swift action, and as long as it is using suction, it moves at half speed. Because of the suction, a hag eye ooze gains a +10 bonus to its CMD to resist bull rush attacks, awesome blow attacks, and other attacks and effects that attempt to physically move it from its location.</p>
<p><strong>Transparent (Ex)</strong> A hag eye ooze is difficult to discern from its surroundings in most environments. A successful DC 15 Perception check is required to notice a hag eye ooze. Any creature that fails to notice it and walks into it automatically suffers damage as if struck by the hag eye ooze's slam attack.</p>
<Header sub>Description</Header>
<p>Some hags create hag eye oozes to serve as scouts and spies, favoring them over humanoid servants due to the ease of control. With their ability to blend in with their surroundings and climb nearly any surface, these creatures patrol the hag's lair and surrounding territory. Hag eye oozes seem to be imbued with a sliver of the cautious side of their creator's personality, watching intruders from a distance and avoiding combat unless directed to attack. Once given a command, these creatures pursue their goal mindlessly until a countermand is given.</p>
<p>Hag eye oozes have gelatinous, transparent bodies that can sometimes grow larger than 5 cubic feet, though most are smaller, taking up roughly half that space. To date, no specimens have been found weighing more than 500 pounds.</p>
<Header sub>Creating</Header>
<p>The process of creating a hag eye ooze is a strange blend of cooking in a cauldron and the magic rituals involved in sparking simulated life into a construct.</p>
<p>Creating a hag eye ooze requires 2 weeks. This time is reduced if the brewer is working cooperatively. For each additional member of a coven involved in the process, the creation time is lessened by 2 days, to a minimum creation period of 3 days. During this period, various nutrients and ingredients must be added to the cauldron in which the ooze is brewed. As the ingredients are added the hag must consult strange texts and foul recipes to assure proper creation. If she misses a step or poorly measures a reagent, the necessary arcane energies to create the hag eye ooze do not properly bind to the creature's nascent form. If successful, she then begins a 24-hour ritual, during which the cauldron holding the brewing ooze is bombarded with spells. This ritual and spellcasting culminates in the addition of a hag eye - preferably from the hag creator. If the ritual is successful, the hag eye ooze animates fully formed and able to serve as a minion. The hag eye ooze is under the control of the creator, but in cases where a coven takes part in creating the ooze, control goes to the hag that supplied the hag eye.</p>
</>};
const _hag_eye_ooze_coven_ooze = {title: "Coven Ooze (Hag Eye Ooze)", jsx: <><p><em>This eerily disturbing gelatinous blob lumbers forward. Three disembodied eyes float within its mass, seemingly scanning back and forth with each surge of movement.</em></p>
<Header full><span>Coven Ooze</span><span>CR 9</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #72: The Witch Queen's Revenge",86]]} xp="6,400" n large ooze init={-5} blindsight={60} pcp={7} />
<Defense ac={[4,4,4]} mod="-5 Dex, -1 size" hp={[115,"11d8+66"]} fort="+9" ref="-2" will="-1" def={[["split","split"]]} immune={<>acid, cold, <Link to="/umr/ooze_traits">ooze traits</Link></>} resist="fire 10" />
<Offense sp={30} cl={20} melee="slam +11 (1d8+4/19-20)" space="10" reach="10" specAtt={[["absorb flesh","absorb flesh"],["hag eye ray","hag eye ray"]]} engulf="DC 18, 1d4 Con drain" />
<Stats atts={[16,1,22,2,3,1]} bab={8} cmb={12} cmd={17} cmdP="can't be tripped" feats={["Cleave","Great Cleave",["Improved Critical"," (slam)"],"Power Attack",["Skill Focus"," (Perception)"],["Weapon Focus"," (slam)"]]} skills={{"climb":{"b":12}}} sq="suction" />
<Ecology env="temperate marshes or underground" org="solitary" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Absorb Flesh (Ex)</strong> A coven ooze doesn't eat plants or inorganic matter, but devours living flesh with voracious speed, dealing 1d4 points of Constitution drain to creatures it engulfs. Whenever the ooze deals Constitution drain in this manner, it heals 10 hit points for each point of Constitution drained. Excess hit points above its normal maximum are gained as temporary hit points. A coven ooze can gain no more than 30 temporary hit points in this manner. If a coven ooze has temporary hit points when it splits, those temporary hit points are divided into its copies.</p>
<p><strong>Hag Eye Ray (Sp)</strong> Every 1d4 rounds, each of the hag eyes within a coven ooze can fire a magic ray at a target within 60 feet. Each hag eye emits a different spell effect: bestow curse (DC 17, -6 to Dexterity), confusion (DC 17, 9 rounds), hold person (DC 16, 9 rounds). All of these spell-like abilities function at CL 9th. The save DCs are Charisma-based, and include a +8 racial bonus.</p>
<p><strong>Split (Ex)</strong> Slashing and piercing weapons deal no damage to a coven ooze. Instead, the creature splits into three identical oozes, each with one third of the original ooze's current hit points (round down). Upon splitting, each copy retains a single hag eye within its mass and can continue to use its hag eye ray ability, albeit with only one spell effect. A coven ooze with 10 hit points or fewer, or that doesn't have enough hag eyes to result in each new ooze getting its own eye, cannot be split and instead takes damage normally.</p>
<Header sub>Description</Header>
<p>Coven oozes result from a hag eye ooze's conglomeration of multiple hag eyes, often caused by the destruction of a hag coven with a hag eye ooze nearby. With its controller gone, and no one to provide food, the ooze feeds upon its mistress and her coven sisters. Through this consumption, the creation gains some semblance of its creators' cunning, independent thought, and malignancy. If the coven sisters had hag eyes of their own, the ooze absorbs them into its form. Otherwise, consumption of the coven, with the residual magic of the original hag eye, transforms one eye from each of the hags in the coven into a functional hag eye.</p>
<p>A coven ooze wanders its creator's territory, devouring any living organism it comes upon. With their animal intelligence, they use the terrain to their best advantage, often lying in waterways near frequented river crossings.</p>
<p>Coven oozes are generally 10 feet to a side and weigh roughly 1,500 pounds, although larger specimens have been encountered. When a coven ooze comes across another creature with the ooze subtype, it attempts to engulf and consume it. For every 10 HD of ooze creatures that a coven ooze consumes, its size increases by one step, to a maximum size of Gargantuan. If a coven ooze ever consumes a hag eye ooze, the creator of the hag eye ooze - if a hag - must succeed at a DC 25 Will save or have her connection to the hag eye ooze severed.</p>
</>};
const _hag_annis_hag = {title: "Annis Hag", jsx: <><p><em>This repulsive, hunchbacked crone has skin the color of a fresh bruise. Despite her hunch, she looms taller than a human.</em></p>
<Header full><span>Annis Hag</span><span>CR 6</span></Header>
<div className="reduce">
<Info source={[["Bestiary 3",16],["Bonus Bestiary",11]]} xp="2,400" ce large monstrousHumanoid init={1} dv={60} pcp={13} />
<Defense ac={[20,10,19]} mod="+1 Dex, +10 natural, -1 size" hp={[66,"7d10+28"]} fort="+8" ref="+6" will="+6" dr="5/bludgeoning" sr="17" />
<Offense sp={40} melee={<>bite +13 (1d6+7), 2 claws +13 (1d6+7 plus <Link to="/umr/grab">grab</Link>)</>} space="10" reach="10" rend="2 claws, 2d6+10" />
<SpellBlock id="1" sla={{"cl":7,"con":"+7","content":[{"day":3,"content":<><Link to="/spell/alter_self">alter self</Link>, <Link to="/spell/fog_cloud">fog cloud</Link></>}]}} />
<Stats atts={[25,12,18,13,13,10]} bab={7} cmb={15} cmbP="+19 grapple" cmd={26} feats={["Alertness","Blind-Fight","Great Fortitude","Intimidating Prowess"]} skills={{"bluff":{"b":7},"diplo":{"b":7},"sm":{"b":3},"stl":{"b":7}}} lang={["C","G"]} />
<Ecology env="cold marshes" org="solitary or coven (3 hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Description</Header>
<p>Also known as black hags or iron hags, annis hags are the largest and most physically intimidating of their foul brood. Known for their iron-hard, wart-covered skin that varies from shades of deep blue to black and their claws like rusty blades, annis hags forgo much of the cunning and deceptiveness of their kind to revel in the more visceral evils of torture and slaughter. The typical annis hag stands just over 8 feet tall and weighs upward of 300 pounds.</p>
<p>Dwelling in dark caves, tangled hollows, and cursed ruins deep within frozen swamps or icy moors, annis hags stalk forth by night to sow fear and hunt the unwary. Although possessed of cunning minds, annis prove more decadent than most other hags, frequently indulging in their taste for living flesh and the music of pleading screams. Unlike green hags, they use their ability to assume humanoid form via alter self not to infiltrate societies but to lure victims into a false sense of security before attacking - often posing as travelers in need of aid or pilgrims seeking to share a camp.</p>
<p>Annis hags find the flesh of children, young animals, and the pure of heart particularly pleasing, both for the tenderness of such meals and for the sorrow such murders spread. After gorging themselves, these hags delight in stripping the skin from their victims, often garbing themselves in the grisly trophies. They are also known to retain and even preserve identifiable portions of their victims (such as heads) for later use in spreading misery. An annis who eats the children of a local farmer might keep the heads (or at least the faces) handy to return to the victims' parents, for example - often in the guise of an anonymous gift. The most insidious of annis hags present these gifts in ways that implicate friends or family in the victim's death.</p>
<p>Like most hags, annis sometimes join covens of their repulsive sisters, though many prove resistant to such cooperation. They are particularly unlikely to join covens that already include other annis, though groups of related annis - typically horrible triplets - are not unknown. A typical annis coven consists of one annis leader along with two green hags or sometimes even a witch or two. Annis covens often seek to recruit additional creatures as guardians and are particularly fond of trolls and ogres for such roles.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Annis Hag adds the following spells to the coven: <Link to="/spell/charm_monster">charm monster</Link>, <Link to="/spell/cloudkill">cloudkill</Link>, <Link to="/spell/giant_form_i">giant form I</Link>, mass bull's strength</p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_ash_hag = {title: "Ash Hag", jsx: <><p><em>This spindly, hunched crone's skin is a sickly gray color, as is her stringy hair, which is peppered with globs of what appear to be ashes.</em></p>
<Header full><span>Ash Hag</span><span>CR 5</span></Header>
<div className="reduce">
<Info source={[["Cheliax, the Infernal Empire",57]]} xp="1,600" le medium monstrousHumanoid init={1} dv={60} pcp={14} />
<Defense ac={[17,11,16]} mod="+1 Dex, +6 natural" hp={[52,"7d10+14"]} fort="+4" ref="+6" will="+9" immune="fire" sr="16" />
<Offense sp={30} melee="bite +9 (1d6+2), 2 claws +9 (1d4+2)" specAtt={[["choke on cinders","choke on cinders"]]} />
<SpellBlock id="1" sla={{"cl":8,"con":"+11; save DCs are Int-based","content":[{"constant":true,"content":<><Link to="/spell/pass_without_trace">pass without trace</Link>, <Link to="/spell/tongues">tongues</Link></>},{"will":true,"content":<><Link to="/spell/alter_self">alter self</Link>, <Link to="/spell/beguiling_gift">beguiling gift</Link> (DC 14), <Link to="/spell/burning_hands">burning hands</Link> (DC 14), <Link to="/spell/detect_magic">detect magic</Link>, <Link to="/spell/infernal_healing">infernal healing</Link></>},{"day":3,"content":<><Link to="/spell/burning_gaze">burning gaze</Link> (DC 15), <Link to="/spell/feast_of_ashes">feast of ashes</Link> (DC 15), <Link to="/spell/inflict_moderate_wounds">inflict moderate wounds</Link> (DC 15), <Link to="/spell/invisibility">invisibility</Link> (self only)</>},{"day":1,"content":<><Link to="/spell/ash_storm">ash storm</Link>, <Link to="/spell/cup_of_dust">cup of dust</Link> (DC 16), <Link to="/spell/inflict_serious_wounds">inflict serious wounds</Link> (DC 17), <Link to="/spell/phantasmal_killer">phantasmal killer</Link> (DC 17)</>}]}} />
<Stats atts={[14,12,14,17,15,13]} bab={7} cmb={9} cmd={20} feats={["Alertness","Combat Casting","Deceitful","Iron Will"]} skills={{"bluff":{"b":6},"diplo":{"b":5},"dis":{"b":10},"sm":{"b":11},"spc":{"b":10},"stl":{"b":8,"x":"+12 in burned or ash-covered environments"}}} lang={["Ak","C","G",";",[<em>tongues</em>]]} sq="ash affinity" />
<Ecology env="any urban or ruins" org="solitary or coven (3 hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Ash Affinity (Ex)</strong> When an ash hag is in a burned environment, such as a building that has been torched, it gains fast healing 2. An ash hag in a burned environment also receives a +4 racial bonus on Stealth checks.</p>
<p><strong>Choke on Cinders (Su)</strong> Three times per day as a standard action, an ash hag can fill the lungs of a single target within 30 feet with thick, ashy cinders. If the target fails a DC 16 Fortitude saving throw, it is staggered for 1d4 rounds while it attempts to cough up the cinders. Once it stops coughing, it must successfully save again at the start of its turn or fall unconscious due to a shortage of air. Creatures that do not breathe are immune to this ability. The save DC is Intelligence-based.</p>
<Header sub>Description</Header>
<p>Despicable, flesh-hungry creatures, ash hags favor areas that fire has cleansed, such as husks of burned buildings or smoldering fields. They particularly prefer charred urban spaces, for such areas allow them to live among the ashes they love while they lure local residents to their doom. Ash hags often disguise themselves as beautiful, vulnerable maidens who just survived a devastating fire, or as charitable old women who show up at such disaster sites offering assistance. Once they have lured victims back to their lairs, ash hags sometimes toy with their captives for weeks, feeding them ashes until they eventually perish. An ash hag typically stands between 5 and 6 feet tall and weighs 140 pounds.</p>
<p>The changelings who result from ash hags' wicked work often have one distinctly gray eye; alternatively, they may have perpetually dry, almost desiccated skin and chronic psoriasis. The daughter of an ash hag can take the following as her hag racial trait.</p>
<p>Pyrophile: The changeling gains a +1 racial bonus on damage rolls when using spells with the fire descriptor. This bonus increases by 1 for every 4 levels the changeling has beyond 1st.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Ash Hag adds the following spells to the coven: ash storm, <Link to="/spell/fire_storm">fire storm</Link>, <Link to="/spell/solid_fog">solid fog</Link>, <Link to="/spell/volcanic_storm">volcanic storm</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_blood_hag = {title: "Blood Hag", jsx: <><p><em>This woman would be pretty if it were not for her sharp teeth and nails, and her ghastly pale skin.</em></p>
<Header full><span>Blood Hag</span><span>CR 8</span></Header>
<div className="reduce">
<Info source={[["Bestiary 4",19]]} xp="4,800" ne medium monstrousHumanoid subs={["shapechanger"]} init={10} senSpell={["detect good","detect magic"]} dv={60} pcp={18} />
<Defense ac={[23,17,16]} mod="+6 Dex, +1 dodge, +6 natural" hp={[90,"12d10+24"]} fort="+6" ref="+14" will="+11" dr="5/cold iron and magic" immune="charm, disease, fear, fire, sleep" sr="19" />
<Offense sp={30} fl={60} flP="perfect; in fiery form only" melee={<>bite +18 (2d4+4), 2 claws +18 (1d6+4 plus <Link to="/umr/grab">grab</Link>)</>} specAtt={[["detonate","detonate"]]} bDrain="1d2 Con" />
<SpellBlock id="1" sla={{"cl":12,"con":"+16","content":[{"constant":true,"content":<><Link to="/spell/detect_good">detect good</Link>, <Link to="/spell/detect_magic">detect magic</Link></>},{"will":true,"content":<><Link to="/spell/inflict_moderate_wounds">inflict moderate wounds</Link> (DC 16), <Link to="/spell/scorching_ray">scorching ray</Link>, <Link to="/spell/spider_climb">spider climb</Link> (self only)</>},{"day":3,"content":<><Link to="/spell/deep_slumber">deep slumber</Link> (DC 17)</>}]}} />
<Stats atts={[18,22,15,14,17,19]} bab={12} cmb={18} cmbP="+22 grapple" cmd={33} feats={["Agile Maneuvers","Combat Reflexes","Dodge","Improved Initiative","Mobility","Weapon Finesse"]} skills={{"acro":{"b":18},"bluff":{"b":16},"dis":{"b":16},"stl":{"b":21}}} lang={["A","C","G","I"]} sq="fiery form (DC 20), mask evil" />
<Ecology env="any land" org="solitary or coven (3 hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Detonate (Su)</strong> A blood hag in fiery form can explode in a 30-foot-radius burst that deals 8d6 points of fire damage (Reflex DC 18 for half). Using this ability returns a blood hag to her normal form. The save DC is Constitution-based.</p>
<p><strong>Fiery Form (Su)</strong> As a standard action, a blood hag who has removed her skin by using mask evil can assume the form of a flying ball of fire for up to 12 rounds. After leaving fiery form, a blood hag must wait 1d4 rounds before assuming it again. A blood hag in this form who enters the same space as another creature stops moving for that round and deals 3d6 points of fire damage (Reflex DC 20 negates) to that creature. A blood hag can suppress her heat and dim her light to that of an ember if she chooses, and can pass through openings and cracks as though in gaseous form. A blood hag in fiery form retains her AC and also has immunity to nonmagical attacks and effects. A successful targeted dispel magic spell or 20 points of cold damage returns her from her fiery form to her normal form. A blood hag can assume fiery form a number of times per day equal to her Charisma modifier (typically 4). The save DC is Charisma-based.</p>
<p><strong>Mask Evil (Su)</strong> During the day, a blood hag "wears her skin," giving her the appearance of a young woman. When so disguised, the blood hag can't use her bite, claws, or fiery form ability. At night, she bursts out of her skin and returns to her monstrous form. The hag regrows her skin each dawn. While a blood hag is wearing her skin, her alignment is masked as though by a constant undetectable alignment spell.</p>
<Header sub>Description</Header>
<p>Blood hags, known to some as soucouyants, prefer to live near isolated human communities or on the edge of civilized lands. A blood hag takes the appearance of a young woman by day. At night, she assumes her true form, as her skin peels back and sloughs off to reveal the monstrosity beneath.</p>
<p>A hunting blood hag preys on unsuspecting neighbors during the night, sneaking into their homes and feeding off their blood or burning them alive. When a blood hag finds a particularly choice victim, she forgoes simply feeding on her, and instead abducts her, spiriting her away to the hag's hidden lair, where she'll be tortured and drained dry of blood over the course of days or weeks. Once the hag has properly prepared the victim's skin, she wears it. Bold and particularly clever blood hags attempt to masquerade as their victims for a time.</p>
<p>Blood hags of exceptional talent typically gain levels in the witch class.</p>
<Header sub>Blood Hag Covens</Header>
<p>A hag coven containing a blood hag loses access to the control weather and speak with dead spell-like abilities. Instead, the coven gains access to death ward, fire storm, and nightmare. When all three hags of the coven are within 10 feet of one another, the other hags gain the fire immunity and spell resistance of the blood hag. Blood hags absolutely loathe submitting to the authority of others, and rarely form covens with other blood hags or with any hags of power comparable to or greater than their own.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Blood Hag adds the following spells to the coven: <Link to="/spell/blood_mist">blood mist</Link>, mass inflict serious wounds, mass pain strike, <Link to="/spell/skinsend">skinsend</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_dreamthief_hag = {title: "Dreamthief Hag", jsx: <><p><em>This hideously gaunt woman has tangled white hair, goat-like horns, and menacing eyes that blaze with green light.</em></p>
<Header full><span>Dreamthief Hag</span><span>CR 11</span></Header>
<div className="reduce">
<Info source={[["Occult Bestiary",22]]} xp="12,800" ne medium outsider subs={["evil","extraplanar"]} init={6} senSpell={["see alignment"]} dv={60} pcp={20} />
<Defense ac={[27,16,21]} mod="+6 Dex, +11 natural" hp={[149,"13d10+78"]} fort="+14" ref="+10" will="+12" dr="10/cold iron and magic" immune="cold, fire, mind-affecting effects" sr="26" />
<Offense sp={30} fl={20} flP="clumsy" melee="bite +20 (2d10+6/19-20 plus mind block), 2 claws +14 (2d6+6)" specAtt={[["dream theft","dream theft"],["mind block","mind block"]]} />
<SpellBlock id="1" sla={{"cl":10,"con":"+15","content":[{"constant":true,"content":<><Link to="/spell/detect_magic">detect magic</Link>, <Link to="/spell/see_alignment">see alignment</Link></>},{"will":true,"content":<><Link to="/spell/deep_slumber">deep slumber</Link> (DC 18), <Link to="/spell/etherealness">etherealness</Link>, <Link to="/spell/invisibility">invisibility</Link>, <Link to="/spell/magic_missile">magic missile</Link></>}]}} />
<SpellBlock id="2" psy={{"pe":15,"cl":10,"content":<><Link to="/spell/dream_council">dream council</Link> (5 PE, DC 20), <Link to="/spell/dream_scan">dream scan</Link> (5 PE, DC 20), <Link to="/spell/dream_travel">dream travel</Link> (6 PE)</>,"con":"+15"}} />
<Stats atts={[23,23,22,20,18,21]} bab={13} cmb={19} cmd={35} feats={["Combat Casting","Deceitful","Flyby Attack",["Improved Critical"," (bite)"],"Mounted Combat","Trample",["Weapon Focus"," (bite)"]]} skills={{"bluff":{"b":25},"diplo":{"b":21},"fly":{"b":-2},"sm":{"b":20},"spc":{"b":18},"stl":{"b":22}}} lang={["A","Ak","Ce","C","I"]} sq={<><Link to="/umr/change_shape">change shape</Link> (any humanoid or cat; <Link to="/spell/alter_self">alter self</Link> or <Link to="/spell/beast_shape_ii">beast shape II</Link>), dreamstone</>} />
<Ecology env={<>any (<Link to="/rule/dimension_of_dreams">Dimension of Dreams</Link>)</>} org={<>solitary, mounted (1 plus 1 <Link to="/template/advanced">advanced</Link> <Link to="/monster/nightmare">nightmare</Link>), or coven (1 plus 2 hags of any type)</>} treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Dream Theft (Su)</strong> While in the same space as a dreaming creature, or when touching the boundary of a dreamscape, the hag can force the dreaming creature into a lucid body and enter its dreamscape-this is a full-round action that provokes attacks of opportunity. If the hag deals enough damage to kill the lucid body (despite the dreamer's ability to perform impossible deeds), instead of the dreamer waking up harmlessly, the hag can trap the creature's dreaming mind in her dreamstone (see below), causing its body to remain in a mindless coma indefinitely (even magic like miracle and wish can at best transport the caster to the location of the trapped mind).</p>
<p><strong>Dreamstone (Su)</strong> Every dreamthief hag carries a dreamstone - a gemstone crafted from the petrified tears of a dream dragon and worth at least 2,200 gp. The stone is psychically attuned by the hag's spirit and proximity. If the hag dies or is no longer in possession of her stone, it remains attuned for only 24 hours. The dreamstone can hold up to 20 dreaming minds stolen by the hag. A dreamthief hag can release a stored mind, sifting out its essence, to regain 2 PE. The mind then returns to its body, but the hag's tampering usually inflicts deep mental scars, resulting in new phobias, nervous ticks, or sleep disorders. A dreamthief hag can use her dream theft ability and etherealness only if she has her dreamstone.</p>
<p><strong>Mind Block (Su)</strong> A creature bitten by a dreamthief hag cannot cast spells or attempt Intelligence checks or Intelligence-based skill checks for 1 round. Creatures with at least 1 mythic rank are immune to this ability. This is a poison effect.</p>
<Header sub>Description</Header>
<p>These more powerful cousins of night hags often wander the Dimension of Dreams, stealing dreaming minds, trapping them within dreamstones, and selling them to the highest bidder. While few denizens of any plane trust dreamthief hags, some welcome them as merchants. Many powerful evil beings find captured minds to be useful components in dark rituals or profane research.</p>
<p>Even those who hold dreamthief hags in contempt are careful not to offend them, for their bite contains a venom capable of temporarily paralyzing a victim's mind, and the hags have few scruples about capturing even longtime commercial partners' minds if the hags feel they have been disrespectful. While it's difficult to determine exactly what harm befalls the minds in dreamthief hags' care, those who have been released by them are never quite the same, and rarely have a nightmare-free night of sleep again.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Dreamthief Hag adds the following spells to the coven: <Link to="/spell/cloak_of_dreams">cloak of dreams</Link>, <Link to="/spell/dream_voyage">dream voyage</Link>, <Link to="/spell/modify_memory">modify memory</Link>, <Link to="/spell/nightmare">nightmare</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_green_hag = {title: "Green Hag", jsx: <><p><em>Knots of dark, moldering hair spill over the features of this sickly, thin, green-skinned crone.</em></p>
<Header full><span>Green Hag</span><span>CR 5</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",167]]} xp="1,600" ce medium monstrousHumanoid init={1} dv={90} pcp={15} />
<Defense ac={[19,11,18]} mod="+1 Dex, +8 natural" hp={[58,"9d10+9"]} fort="+6" ref="+7" will="+7" sr="16" />
<Offense sp={30} sw={30} melee="2 claws +13 (1d4+4 plus weakness)" />
<SpellBlock id="1" sla={{"cl":9,"content":[{"constant":true,"content":<><Link to="/spell/pass_without_trace">pass without trace</Link>, <Link to="/spell/tongues">tongues</Link>, <Link to="/spell/water_breathing">water breathing</Link></>},{"will":true,"content":<><Link to="/spell/alter_self">alter self</Link>, <Link to="/spell/dancing_lights">dancing lights</Link>, <Link to="/spell/ghost_sound">ghost sound</Link> (DC 12), <Link to="/spell/invisibility">invisibility</Link>, <Link to="/spell/pyrotechnics">pyrotechnics</Link> (DC 14), <Link to="/spell/tree_shape">tree shape</Link>, <Link to="/spell/whispering_wind">whispering wind</Link></>}]}} />
<Stats atts={[19,12,12,15,13,14]} bab={9} cmb={13} cmd={24} feats={["Alertness","Blind-Fight","Combat Casting","Deceitful","Great Fortitude"]} skills={{"bluff":{"b":13},"dis":{"b":13},"sm":{"b":9},"stl":{"b":13},"swim":{"b":18}}} lang={["Ak","C","G"]} sq="mimicry" />
<Ecology env="temperate marshes" org="solitary or coven (3 hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Weakness (Su)</strong> A green hag's claws sap strength from those she strikes. Each time a green hag hits a foe with her claw attack, the victim takes 2 points of Strength damage unless he resists the weakness with a DC 16 Fortitude save. Alternatively, a green hag can attempt to inflict even greater weakness on a foe by making a touch attack-this variant requires a standard action, and cannot be attempted in the same round the hag makes claw attacks. The opponent touched must succeed on a DC 16 Fortitude save or take 2d4 points of Strength damage. The save DC is Charisma-based.</p>
<p><strong>Mimicry (Ex)</strong> A green hag can imitate the sounds of almost any animal found near its lair.</p>
<Header sub>Description</Header>
<p>Terrifying crones known to haunt foul swamps and tangled forests, green hags harbor an intense hatred for all beauty and purity. Making use of their varied deceptive abilities, these crones delight in murdering innocents, unhinging noble minds, and debasing the pure of heart. They are particularly fond of using disguise self to assume the forms of alluring young maidens and then seducing young men away from their lovers or families. In this form, they can infect such noble and upstanding citizens with all manner of debauchery and scandal. Some green hags prefer to reveal their true natures to their lovers at a moment precisely engineered to drive the man mad with horror and shame. Others drag out their dalliances and do what they can to utterly ruin the lives of the men they seduce before showing the broken shell that remains the truth. In the end, the luckiest of these unfortunate lovers end up being eaten by their green hag companions-for the unlucky, their final doom can be much worse, for the cruel imagination of the green hag is vast.</p>
<p>A typical green hag stands between 5 and 6 feet tall and weighs just under 160 pounds.</p>
<Header sub>Hag Covens</Header>
<p>When three hags of any type gather, they can form a coven to gain increased magical ability. Any combination of hags can form a coven, but green hags are the most common members of such foul gatherings.</p>
<p>Whenever all three hags of a particular coven are within 10 feet of one another, all three of them can work together to use any of the following spell-like abilities: animate dead, baleful polymorph (DC 18), blight (DC 17), bestow curse (DC 17), clairaudience/clairvoyance, charm monster (DC 17), commune, control weather, dream, forcecage, mind blank, mirage arcana (DC 18), reincarnate, speak with dead, veil (DC 19), vision.</p>
<p>All three hags must take a full-round action to take part in this form of cooperative magic. All coven spell-like abilities function at CL 9th (or at the highest CL available to the most powerful hag in the coven). The save DCs are Charisma-based, and function as if with a Charisma score of 16 unless one of the hags has a higher Charisma score, in which case the spell-like ability DCs are adjusted by that hag's Charisma modifier.</p>
<p>At the GM's discretion, certain more powerful hag covens might have additional spell-like abilities.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Green Hag adds the following spells to the coven: <Link to="/spell/blight">blight</Link>, <Link to="/spell/charm_monster">charm monster</Link>, <Link to="/spell/control_weather">control weather</Link>, <Link to="/spell/mirage_arcana">mirage arcana</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_moon_hag = {title: "Moon Hag", jsx: <><p><em>The flesh of this withered woman's face stretches tightly over her skull, with one red eye bulging fat in its socket.</em></p>
<Header full><span>Moon Hag</span><span>CR 7</span></Header>
<div className="reduce">
<Info source={[["Planar Adventures",242]]} xp="3,200" ce medium monstrousHumanoid subs={["extraplanar"]} init={5} dv={60} pcp={17} />
<Defense ac={[20,15,19]} mod="+1 Dex, +4 insight, +5 natural" hp={[85,"9d10+36"]} fort="+9" ref="+7" will="+9" def={[["lunatic insight","lunatic insight"]]} ferocity immune="confusion, fear, insanity" sr="18" />
<Offense sp={30} melee="bite +14 (1d6+5), 2 claws +14 (1d6+5)" specAtt={[["dreadful ravings","dreadful ravings"]]} rend="2 claws, 1d6+3+7" />
<SpellBlock id="1" sla={{"cl":7,"con":"+11","content":[{"will":true,"content":<><Link to="/spell/augury">augury</Link>, <Link to="/spell/deathwatch">deathwatch</Link>, <Link to="/spell/doom">doom</Link> (DC 15)</>},{"day":3,"content":<><Link to="/spell/death_knell">death knell</Link> (DC 16), <Link to="/spell/rage">rage</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link> (DC 17)</>},{"day":1,"content":<><Link to="/spell/bestow_curse">bestow curse</Link> (DC 18), <Link to="/spell/confusion">confusion</Link> (DC 18), <Link to="/spell/divination">divination</Link>, <Link to="/spell/fear">fear</Link> (DC 18), <Link to="/spell/tongues">tongues</Link></>}]}} />
<Stats atts={[20,12,19,14,17,19]} bab={9} cmb={14} cmd={29} feats={["Alertness","Combat Casting","Great Fortitude","Power Attack",["Skill Focus"," (Intimidate)"]]} skills={{"intm":{"b":19},"k":{"p":11},"per":{"b":17},"sm":{"b":14},"spc":{"b":11}}} lang={["Ak","C"]} />
<Ecology env={<>any (<Link to="/rule/boneyard">Boneyard</Link>)</>} org="solitary or coven (three hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Dreadful Ravings (Su)</strong> Three times per day as a standard action, the moon hag can howl a litany of dreadful prognostications at a creature within 30 feet. The predictions afflict the victim, gnawing away at its sanity. This is a language-dependent curse effect; if a moon (including Groetus) is visible to the victim, it takes a -2 penalty on the save against the effect.</p>
<AffInfo type="Curse" save="Will 18" freq="1/round for 6 rounds" eff={<>1d3 <Link to="/rule/wis_damage">Wis damage</Link></>} cure2c extra="The save DC is Cha-based." icon="c">Dreadful Ravings</AffInfo>
<p><strong>Lunatic Insight (Su)</strong> A moon hag adds her Charisma modifier as an insight bonus to AC and on initiative checks. These bonuses increase by 2 when a moon (including Groetus) is visible above (this increase is not included in the statistics above).</p>
<Header sub>Description</Header>
<p>Moon hags are foul prophets that haunt the Boneyard's endless tombs, serving Groetus, the skull-faced moon hanging eternally above. These lurid hags almost universally worship Groetus, and many claim to be mouthpieces for this god of oblivion.</p>
<p>Moon hags are extremely knowledgeable about the secret paths and portals of the Boneyard, and they often use this knowledge to journey to the Material Plane for sinister purposes. Most moon hags use this opportunity to birth and abandon changelings, seeing even their wayward daughters as agents of Groetus's will.</p>
<p>Moon hag changelings are especially pale-skinned, and many are plagued by chronic anxiety, leading them to become reclusive. The daughter of a moon hag gains the moon daughter racial trait: she gains a +1 insight bonus to her AC but takes a -2 penalty on Will saving throws. If a moon is visible, the bonus and penalty each increase by 1.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <em>bestow curse,</em> <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <em>speak with dead,</em> <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_mute_hag = {title: "Mute Hag", jsx: <><p><em>Empty eye sockets and jagged teeth punctuate the palpable hate that roils off this twisted, gray-skinned crone.</em></p>
<Header full><span>Mute Hag</span><span>CR 11</span></Header>
<div className="reduce">
<Info source={[["The Harrowing",31]]} xp="12,800" ce medium monstrousHumanoid subs={["cold"]} init={5} scent blindsight={60} pcp={21} />
<Defense ac={[24,15,19]} mod="+5 Dex, +9 natural" hp={[175,"14d10+84"]} fort="+12" ref="+14" will="+13" dr="10/cold iron and magic" immune="cold, acid, charm, fear, gaze attacks, sleep" sr="22" weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to fire</>]} />
<Offense sp={30} melee="2 claws +20 (1d6+6 plus 1d4 bleed), bite +20 (1d6+6)" specAtt={[["shaping touch","shaping touch"]]} />
<SpellBlock id="1" sla={{"cl":14,"con":"+18","content":[{"constant":true,"content":<><Link to="/spell/detect_good">detect good</Link>, <Link to="/spell/detect_magic">detect magic</Link>, <Link to="/spell/detect_thoughts">detect thoughts</Link> (DC 16)</>},{"will":true,"content":<><Link to="/spell/contagion">contagion</Link> (DC 17), <Link to="/spell/cure_light_wounds">cure light wounds</Link>, <Link to="/spell/diminish_plants">diminish plants</Link>, <Link to="/spell/inflict_light_wounds">inflict light wounds</Link> (DC 15), <Link to="/spell/invisibility">invisibility</Link> (self only), <Link to="/spell/minor_creation">minor creation</Link>, <Link to="/spell/poison">poison</Link> (DC 17)</>},{"day":3,"content":<><Link to="/spell/bestow_curse">bestow curse</Link> (DC 17), <Link to="/spell/blindness_deafness">blindness/deafness</Link> (DC 16), <Link to="/feat/empowered">empowered</Link> <em>cone of cold</em> (DC 19), <Link to="/spell/crushing_despair">crushing despair</Link> (DC 17), <Link to="/spell/silence">silence</Link> (DC 16)</>},{"day":1,"content":<Link to="/spell/control_weather">control weather</Link>}]}} />
<Stats atts={[23,21,22,20,19,18]} bab={14} cmb={20} cmd={35} feats={["Alertness","Blind-Fight","Combat Casting",["Empower Spell-Like Ability"," (cone of cold)"],"Great Fortitude","Persuasive","Toughness"]} skills={{"bluff":{"b":14},"craft":{"of":"leather","b":16},"diplo":{"b":18},"sm":{"b":18},"soh":{"b":12},"spc":{"b":16},"stl":{"b":18}}} lang={["Ak","C","D","G","Gb","SX"]} sq={<>blind and mute, <Link to="/umr/change_shape">change shape</Link> (any humanoid; <Link to="/spell/alter_self">alter self</Link>)</>} />
<Ecology env="cold plains, forests, and marshes" org="solitary or coven (3 hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Blind and Mute (Ex)</strong> Mute hags tear out their eyes and tongues, leaving them blind to life's joys and incapable of sharing their sorrow. A mute hag is immune to gaze attacks, and cannot use spell completion or command word trigger magic items.</p>
<p><strong>Shaping Touch (Su)</strong> The touch of a mute hag twists flesh like clay. As a full-round action that draws an attack of opportunity, a mute hag may change the appearance of a grappled or helpless victim. The effect acts as a permanent <Link to="/spell/alter_self">alter self</Link> spell. Unwilling victims may resist the transformation with a DC 21 Fortitude save. A mute hag allowed to work for 10 minutes may also increase a victim's age category by one step; doing so does not grant mental ability score boosts but does inflict physical ability score penalties as normal. Creatures that are affected by this power or successfully save against it cannot be affected by the same hag's shaping touch for one month. The DC is Charisma-based.</p>
<Header sub>Description</Header>
<p>When bitterness consumes a woman already steeped in arcane power, that energy may sour, driving her to rip out her own eyes and tongue and burning the light from her soul. This ritual births a strange and horrible creature: a mute hag. These hateful abominations dedicate their wretched lives to spreading misery and strangling joy wherever they go.</p>
<p>Mute hags exist to unmake happy things. Tales claim the natural order despises the crones so much that plants wither at their touch, storms churn at their passing, and wounds they inflict never heal. Though physically capable of ripping a man in two, the crones prefer to corrupt instead. They move silently through peaceful settlements, granting the inhabitants' darkest desires and sowing the seeds of discord. Nothing pleases a mute hag more than watching friends, neighbors, and lovers murder one another in paranoia and rage. Many strike unholy bargains with mortal outcasts, granting vigor, beauty, or revenge in exchange for vile and unforgivable crimes. Mute hags resemble mortal women, but with blotchy, bruised-looking skin. Some conceal their empty eye sockets and ragged teeth with veils or their own hair, but most relish their hideous countenances. Mute hags stand 6 to 7 feet tall and weigh 150 to 250 pounds.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <em>bestow curse,</em> <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <em>speak with dead,</em> <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Mute Hag adds the following spells to the coven: <Link to="/spell/epidemic">epidemic</Link>, greater age resistance, <Link to="/spell/insanity">insanity</Link>, <Link to="/spell/malicious_spite">malicious spite</Link>, <Link to="/spell/vengeful_outrage">vengeful outrage</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_night_hag = {title: "Night Hag", jsx: <><p><em>Grisly fetishes and the rags of once fine clothes hang off the corpse-thin frame of this horrifying, sharp-fanged crone.</em></p>
<Header full><span>Night Hag</span><span>CR 9</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",215]]} xp="6,400" ne medium outsider subs={["evil","extraplanar"]} init={4} dv={60} pcp={16} />
<Defense ac={[25,14,21]} mod="+4 Dex, +11 natural" hp={[92,"8d10+48"]} fort="+14" ref="+8" will="+11" dr="10/cold iron and magic" immune="charm, cold, fear, fire, sleep" sr="24" />
<Offense sp={30} melee="2 claws +13 (1d4+5), bite +13 (2d6+5 plus disease)" specAtt={[["dream haunting","dream haunting"]]} />
<SpellBlock id="1" sla={{"cl":8,"content":[{"constant":true,"content":<><Link to="/spell/detect_chaos">detect chaos</Link>, <Link to="/spell/detect_evil">detect evil</Link>, <Link to="/spell/detect_good">detect good</Link>, <Link to="/spell/detect_law">detect law</Link>, <Link to="/spell/detect_magic">detect magic</Link></>},{"will":true,"content":<><Link to="/spell/deep_slumber">deep slumber</Link> (DC 16), <Link to="/spell/invisibility">invisibility</Link>, <Link to="/spell/magic_missile">magic missile</Link>, <Link to="/spell/ray_of_enfeeblement">ray of enfeeblement</Link> (DC 14), <Link to="/spell/etherealness">etherealness</Link> (with heartstone), <Link to="/spell/soul_bind">soul bind</Link> (with heartstone)</>}]}} />
<Stats atts={[21,19,22,18,16,17]} bab={8} cmb={13} cmd={27} feats={["Alertness","Combat Casting","Deceitful","Mounted Combat"]} skills={{"bluff":{"b":16},"diplo":{"b":11},"dis":{"b":16},"ride":{"b":15},"sm":{"b":16},"spc":{"b":15}}} lang={["A","Ce","C","I"]} sq={<><Link to="/umr/change_shape">change shape</Link> (any humanoid; <Link to="/spell/alter_self">alter self</Link>), heartstone</>} />
<Ecology env="any evil-aligned plane" org={<>solitary, mounted (1 and 1 <Link to="/monster/nightmare">nightmare</Link>), or coven (3 hags of any type)</>} treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Disease (Su)</strong> <Link to="/disease/demon_fever">Demon Fever</Link>, but the onset is immediate, and the Fort DC is 20. The save DC is Con-based.</p>
<p><strong>Dream Haunting (Su)</strong> A night hag can visit the dreams of chaotic or evil targets by using a special periapt known as a heartstone to become ethereal, then hovering over the creature. Once it does so, it rides on the victim's back until dawn. The sleeper suffers tormenting dreams and takes 1 point of Constitution drain upon awakening. Only another ethereal being can stop these nocturnal intrusions by confronting and defeating the night hag.</p>
<p><strong>Heartstone (Su)</strong> All night hags carry a heartstone - a special gemstone worth at least 1,800 gp that is worn as a periapt. A heartstone's magic is fueled by the hag's spirit and proximity-once separated from its owner (or upon the hag's death), a heartstone retains its magic for only 24 hours before becoming a nonmagical gem again. The heartstone instantly cures any disease contracted by the holder. In addition, a heartstone provides a +2 resistance bonus on all saving throws (this bonus is included in the statistics block above). A night hag that loses this charm can no longer use etherealness or soul bind until it finds a replacement gemstone.</p>
<Header sub>Description</Header>
<p>Terrifying murderesses and greedy soul brokers, night hags prey upon mortals while they're most vulnerable. Preferring to kill their prey slowly, haunting their dreams night after night, these hags trap the tormented souls of their victims within dark gems so they might be sold in the infernal markets of the outer planes. Night hags vary widely in appearance, standing between 5-1/2 and 7 feet tall, and weighing from 150 to 300 pounds.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Night Hag adds the following spells to the coven: <Link to="/spell/contagion">contagion</Link>, <Link to="/spell/finger_of_death">finger of death</Link>, major curse, <Link to="/spell/maze">maze</Link>, <Link to="/spell/nightmare">nightmare</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_sea_hag = {title: "Sea Hag", jsx: <><p><em>Hair like rotting seaweed drapes this ancient witch. Loose, algae-colored skin sags off her starved frame.</em></p>
<Header full><span>Sea Hag</span><span>CR 4</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",243]]} xp="1,200" ce medium monstrousHumanoid subs={["aquatic"]} init={3} dv={60} pcp={11} aura="horrific appearance (60 ft.)" />
<Defense ac={[16,13,13]} mod="+3 Dex, +3 natural" hp={[38,"4d10+16"]} fort="+5" ref="+7" will="+5" sr="15" />
<Offense sp={30} sw={40} melee="2 claws +8 (1d6+4)" specAtt={[["evil eye","evil eye"]]} />
<Stats atts={[19,16,18,12,13,15]} bab={4} cmb={8} cmd={21} feats={[["Skill Focus"," (Bluff, Perception)"]]} skills={{"bluff":{"b":9},"k":{"of":"any one","b":5},"per":{"b":11},"stl":{"b":10},"swim":{"b":19}}} lang={["C","G"]} sq={<Link to="/umr/amphibious">amphibious</Link>} />
<Ecology env="any aquatic" org="solitary or coven (3 hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Evil Eye (Su)</strong> Three times per day, a sea hag can cast her dire gaze upon any single creature within 30 feet. The target must succeed on a DC 14 Will save or be staggered as strange nebulous distress and a gnawing sense of impending doom plagues the victim. If a sea hag uses her evil eye on someone already afflicted by this curse, the victim must make a DC 14 Fortitude save or be overwhelmed with fright and collapse into a comatose state for 3 days. Each day that passes, the comatose victim must make a DC 14 Fortitude save or perish. The evil eye is a mind-affecting fear effect. The save DCs are Charisma-based.</p>
<AffInfo type="Gaze-failed save" save="Will 14" freq="1/day" eff={<><Link to="/misc/staggered">staggered</Link> (or fall comatose if already under the effects of the evil eye)</>} icon="c">Evil Eye Curse</AffInfo>
<p><strong>Horrific Appearance (Su)</strong> The sight of a sea hag is so revolting that anyone within 60 feet (other than another hag) who sets eyes upon one must succeed on a DC 14 Fortitude save or instantly be weakened, taking 1d6 points of Strength damage. Creatures that are affected by this power or that successfully save against it cannot be affected again by the same hag's horrific appearance for 24 hours. This is a mind-affecting effect. The save DC is Charisma-based.</p>
<Header sub>Description</Header>
<p>Monstrous sea witches, these wicked hags possess terrifying features that few dare look upon. Reveling in discord, the foul creatures drag sailors to watery graves and torment the peoples of the oceans with wicked promises. Sea hags are always terrible to look upon, and despite their gluttonous ways, they are usually emaciated creatures who look half-starved. Most stand about 6 feet tall and weigh 150 pounds.</p>
<p>Sea hags prefer to dwell relatively close to shore where fishermen and trading vessels are more commonly encountered. Most choose to live far from urban areas so that their acts don't draw as much attention from would-be enemies, but it's not uncommon for a particularly brave or eager sea hag to settle in a city harbor or in the mouth of a deep river.</p>
<p>Sea hags form covens similar to other hags, but their aquatic nature generally keeps them from forming mixed covens. In the case of a shoreline-dwelling green hag (often a green hag who dwells in a saltmarsh or other coastal swampland), a coven often consists of two sea hags who look to the green hag as their mother and leader. More commonly, a sea hag coven consists of a group of particularly friendly and sisterly sea hags.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Sea Hag adds the following spells to the coven: <Link to="/spell/control_weather">control weather</Link>, <Link to="/spell/eyebite">eyebite</Link>, <Link to="/spell/power_word_blind">power word blind</Link>, <Link to="/spell/water_breathing">water breathing</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_storm_hag = {title: "Storm Hag", jsx: <><p><em>This hag's hair, claws, and teeth crackle with sparks of electricity. Her windswept hair billows up from her brow like a thunderhead.</em></p>
<Header full><span>Storm Hag</span><span>CR 7</span></Header>
<div className="reduce">
<Info source={[["Bestiary 5",235],["Pathfinder #72: The Witch Queen's Revenge",90]]} xp="3,200" ce medium monstrousHumanoid init={2} sen={["child-scent"]} dv={60} pcp={14} />
<Defense ac={[21,13,18]} mod="+2 Dex, +1 dodge, +8 natural" hp={[85,"10d10+30"]} fort="+6" ref="+9" will="+8" immune="electricity" sr="18" />
<Offense sp={30} fl={60} flP="good" melee="bite +13 (1d6+3 plus 1d6 electricity), 2 claws +13 (1d4+3 plus 1d6 electricity)" specAtt={[["storm strike","storm strike"],["whipping winds","whipping winds"]]} />
<SpellBlock id="1" sla={{"cl":10,"con":"+13","content":[{"will":true,"content":<><Link to="/spell/bleed">bleed</Link>, <Link to="/spell/gust_of_wind">gust of wind</Link> (DC 15), <Link to="/spell/whispering_wind">whispering wind</Link></>},{"day":3,"content":<><Link to="/spell/invisibility">invisibility</Link>, <Link to="/spell/lightning_bolt">lightning bolt</Link> (DC 16), <Link to="/spell/river_of_wind">river of wind</Link> (DC 17), <Link to="/spell/sleet_storm">sleet storm</Link></>},{"day":1,"content":<><Link to="/spell/control_winds">control winds</Link> (DC 18)</>}]}} />
<Stats atts={[17,14,16,13,13,16]} bab={10} cmb={13} cmd={26} feats={["Combat Casting","Dodge","Flyby Attack","Mobility","Vital Strike"]} skills={{"bluff":{"b":10},"fly":{"b":17},"intm":{"b":15},"per":{"b":14},"spc":{"b":7},"stl":{"b":15}}} lang={["C","G"]} sq="storm rider" />
<Ecology env="any temperate" org="solitary or coven (3 hags of any kind)" treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Child-Scent (Ex)</strong> A storm hag has the scent ability, but only with respect to humanoid children and immature animals. Thus, she could sniff out a child's hiding place or a den of wolf pups, but not the child's parents or the den mother.</p>
<p><strong>Storm Rider (Su)</strong> A storm hag is considered two size categories larger for the purpose of wind effects.</p>
<p><strong>Storm Strike (Su)</strong> Each time a storm hag makes a successful attack with her bite, claws, or a weapon that is predominantly made of metal, the attack deals an additional 1d6 points of electricity damage.</p>
<p><strong>Whipping Winds (Su)</strong> As a standard action, a storm hag can use gust of wind to trip her foes. This ability can only affect one target within 30 feet, and the storm hag uses her normal CMB. The gust of wind doesn't create its normal effects. The trip attempt does not provoke an attack of opportunity, but casting the spell-like ability does as normal.</p>
<Header sub>Description</Header>
<p>When the clouds turn gray and the winds pick up into a howl, wise travelers pray that the cause is only a natural tempest and not a storm hag. A storm hag resembles an old woman with a thundercloud of hair. Her mouth hangs open, revealing thin pointed teeth with small arcs of electricity jumping across them. Black talons sprout from her fingertips, likewise crackling with electricity. A storm hag weighs 70 pounds and stands around 4 feet tall, though if she stood up straight she could easily reach 5 feet.</p>
<Header sub>Storm Hag Covens</Header>
<p>A storm hag is haughty and views her way of doing things as the only proper approach, forcing coven members to ride a fine line between flattery and submission. Coven members gain the child-scent ability as long as they are within 100 feet of the storm hag. In addition, a coven with a storm hag as a member has access to the following additional spell-like abilities: call lightning storm (DC 18), plague storm (DC 19), quench (DC 16), whirlwind (DC 21), and wind wall.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Storm Hag adds the following spells to the coven: <Link to="/spell/call_lightning_storm">call lightning storm</Link>, <Link to="/spell/control_weather">control weather</Link>, <Link to="/spell/solid_fog">solid fog</Link>, <Link to="/spell/scouring_winds">scouring winds</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _hag_winter_hag = {title: "Winter Hag", jsx: <><p><em>This woman has black, frostbitten skin, white hair, and a black ice staff decorated with bones and gems.</em></p>
<Header full><span>Winter Hag</span><span>CR 7</span></Header>
<div className="reduce">
<Info source={[["Bestiary 4",279]]} xp="3,200" ce medium monstrousHumanoid subs={["cold"]} init={1} sen={["snow vision"]} senSpell={["see invisibility"]} dv={60} pcp={18} />
<Defense ac={[20,11,19]} mod="+1 Dex, +9 natural" hp={[85,"10d10+30"]} fort="+8" ref="+8" will="+8" dr="10/magic" immune="cold" sr="18" weak={[<><Link to="/umr/vulnerable">vulnerable</Link> to fire</>]} />
<Offense sp={30} melee={<>+2 <Link to="/magic-enh/frost">frost</Link> quarterstaff +15/+10 (1d6+6 plus 1d6 cold) or 2 claws +13 (1d4+3)</>} brWeap="30-ft. cone, 4d6 cold and blinded for 1d6 rounds, Reflex DC 18 partial, usable every 1d4 round" />
<SpellBlock id="1" sla={{"cl":10,"con":"+14","content":[{"constant":true,"content":<><Link to="/spell/pass_without_trace">pass without trace</Link>, <Link to="/spell/see_invisibility">see invisibility</Link></>},{"will":true,"content":<><Link to="/spell/chill_metal">chill metal</Link> (DC 16), <Link to="/spell/detect_magic">detect magic</Link>, <Link to="/spell/fog_cloud">fog cloud</Link>, <Link to="/spell/frostbite">frostbite</Link>, <Link to="/spell/whispering_wind">whispering wind</Link></>},{"day":3,"content":<><Link to="/spell/alter_self">alter self</Link>, <Link to="/spell/charm_monster">charm monster</Link> (DC 18), <Link to="/spell/invisibility">invisibility</Link> (self only), <Link to="/spell/major_image">major image</Link> (DC 17)</>},{"day":1,"content":<><Link to="/spell/cone_of_cold">cone of cold</Link> (DC 19; see ice staff), <Link to="/spell/control_weather">control weather</Link> (windy or cold weather only), <Link to="/spell/wall_of_ice">wall of ice</Link> (DC 18), <Link to="/spell/waves_of_fatigue">waves of fatigue</Link></>}]}} />
<Stats atts={[17,13,16,16,13,18]} bab={10} cmb={13} cmd={24} feats={["Alertness","Blind-Fight","Combat Casting","Deceitful","Great Fortitude"]} skills={{"bluff":{"b":18},"craft":{"of":"alchemy","b":11},"diplo":{"b":9},"dis":{"b":11},"ride":{"b":9},"sm":{"b":8},"spc":{"b":8},"stl":{"b":9,"x":"+13 in snow"}}} racial="+4 Stealth in snow" lang={["Ak","C","G"]} sq="ice staff, icewalking" />
<Ecology env="cold forests or plains" org={<>solitary, patrol (1 plus 1 <Link to="/monster/winter_wolf">winter wolf</Link>), or coven (3 hags of any type)</>} treasure={{"S":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Breath Weapon (Su)</strong> A creature that successfully saves against the hag's breath weapon takes half damage and is not blinded.</p>
<p><strong>Ice Staff (Su)</strong> Once per week, a winter hag can perform an hour-long ritual to create a staff made of black ice that is as hard as steel and functions as a +2 frost quarterstaff. A winter hag holding her ice staff can use cone of cold once per day as a spell-like ability. The staff melts after 1 week.</p>
<p><strong>Icewalking (Ex)</strong> This ability works like the <Link to="/spell/spider_climb">spider climb</Link> spell, but the surfaces the hag climbs must be icy. The hag can move across icy surfaces without penalty and doesn't need to make Acrobatics checks to run or charge on ice.</p>
<p><strong>Snow Vision (Ex)</strong> A winter hag can see perfectly well in snowy conditions and doesn't take any penalties on Perception checks while in snow.</p>
<Header sub>Description</Header>
<p>Winter hags are sadistic crones who haunt winter-blasted plains and rime-covered forests. They're exceptionally arrogant, and often use their magic to subjugate entire tribes of evil humanoids so they can rule over them as queens. These arrangements rarely last more than a few seasons, because no creature is truly safe from a winter hag's irrepressible appetite for warm, raw flesh. An ambitious winter hag might extort a village by causing constant snowfall until they give her children to eat or adults to become her slaves.</p>
<p>A typical winter hag stands between 5 and 6 feet tall and weighs 100 pounds.</p>
<p>When a winter hag joins a coven, the coven adds sculpt simulacrum and simulacrum to its spell-like abilities, and any member within 1 mile of the winter hag gains icewalking and snow vision.</p>
<Header sub>Customizing Hag Covens</Header>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven</Link></p>
<p>Any group of three hags can form a coven, but realistically, many types of hags will never cross paths or deign to work with one another. Blood hags are loath to form covens that are not under their control. Annis hags are likewise domineering, rarely working with more powerful hags. Storm hags usually prefer allying with other storm hags, but they will occasionally form covens with green hags or sea hags. Sea hags sometimes seek out a green hag to lead them. Mute hags-among the most powerful of mortal hags-relish the destruction of relationships, and their involvement in a coven is typically transient, lasting only as long as whatever barrier prompted them to seek sisters in the first place. Night hags and dreamthief hags are outsiders that wander the planes in search of victims. These cautious schemers do not hesitate to involve mortal hags in their machinations, readily joining covens when it proves expedient. Their immortality grants them great patience and enough time to plan contingencies so that betraying them becomes a risky proposition.</p>
<p>A typical hag coven can cast the spells listed in the green hag's monster entry. Blood hags, storm hags, and winter hags always grant the spells and abilities listed in their bestiary entries. To reflect the diversity of powers hags can invoke, Game Masters can customize the spell lists of covens based on their membership; each type of hag makes specific spells available to cast as coven magic.</p>
<p>All covens can cast the following spells, regardless of the hags that comprise them: <Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/baleful_polymorph">baleful polymorph</Link>, <Link to="/spell/bestow_curse">bestow curse</Link>, <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link>, <Link to="/spell/commune">commune</Link>, <Link to="/spell/dream">dream</Link>, <Link to="/spell/forcecage">forcecage</Link>, <Link to="/spell/mind_blank">mind blank</Link>, <Link to="/spell/reincarnate">reincarnate</Link>, <Link to="/spell/speak_with_dead">speak with dead</Link>, <Link to="/spell/veil">veil</Link>, <Link to="/spell/vision">vision</Link></p>
<p>The Winter Hag adds the following spells to the coven: <Link to="/spell/circle_of_death">circle of death</Link>, <Link to="/spell/dominate_person">dominate person</Link>, <Link to="/spell/icy_prison">icy prison</Link>, <Link to="/spell/simulacrum">simulacrum</Link></p>
<p><strong>Family:</strong> <Link to="/family/hag">Hag</Link></p>
</>};
const _iron_cobra = {title: "Iron Cobra", jsx: <><p><em>This creature resembles a small, metallic cobra. Its body is made of overlapping iron plates, and its eyes are pinpoints of red light.</em></p>
<Header full><span>Iron Cobra</span><span>CR 2</span></Header>
<div className="reduce">
<Info source={[["Pathfinder RPG Bestiary",182]]} xp="600" n small construct init={2} dv={60} llv pcp={0} />
<Defense ac={[20,13,18]} mod="+2 Dex, +7 natural, +1 size" hp={[15,"1d10+10"]} fort="+0" ref="+2" will="+0" dr="5/-" immune={<Link to="/umr/construct_traits">construct traits</Link>} sr="13" />
<Offense sp={40} melee="bite +3 (1d6+1 plus poison)" />
<Stats atts={[12,15,0,0,11,1]} bab={1} cmb={1} cmd={13} cmdP="can't be tripped" skills={{"stl":{"b":12}}} racial="+6 Stealth" sq="find target" />
<Ecology env="any" org="solitary, pair, or nest (3-10)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Find Target (Su)</strong> Once per day, an iron cobra's creator can order it to find and kill a specific creature within 1 mile, which it does as if guided by discern location. The creator must have seen or be holding an item from the specified creature for this order to function.</p>
<p><strong>Poison (Ex)</strong> An iron cobra's bite injects poison from a hidden reservoir within its body. Because it is a construct, the cobra does not naturally produce this poison, and its creator must refill this reservoir manually. The reservoir holds enough poison for 3 successful bite attacks, after which the creature merely deals bite damage. Refilling the reservoir takes 5 rounds and provokes attacks of opportunity. The creator can fill the reservoir with any injury poison (typically <Link to="/eq-poison/black_adder_venom">black adder venom</Link>), though acid, alchemical substances, and even stranger liquids have been used.</p>
<Header sub>Description</Header>
<p>The iron cobra is a simple construct that resembles a hooded cobra made out of metal. The iron cobra is typically used as a bodyguard or guardian of treasure, though its magical ability to unerringly locate creatures means it is also used as an assassin. Since an iron cobra's poison reservoir can contain multiple types of venom, the construct's specific use can be further tailored by varying the poison used. Some spellcasters even fill these reservoirs with potions, so that when the cobra bites, it injects the potion into its target. This is a somewhat dangerous method for gaining the effects of a potion, but it does free up the cobra's master to do other things in a combat round apart from quaffing potions.</p>
<p>Iron is the most common material for these creations, but some crafters prefer more exotic materials when creating the serpentine constructs.</p>
<blockquote>
<p><strong><Link to="/eq-material/adamantine">Adamantine</Link> Cobra (+1 CR):</strong> This cobra is more solidly built than others. Its natural armor bonus increases to +12, it gains +5 hp per HD, and it gains DR 10/-.</p>
<p><strong><Link to="/eq-material/cold_iron">Cold Iron</Link> Cobra (+0 CR):</strong> This cobra's natural attacks count as cold iron for the purpose of bypassing damage reduction.</p>
<p><strong><Link to="/eq-material/darkwood">Darkwood</Link> Cobra (+0 CR):</strong> This cobra is more mobile; it gains a swim speed of 30 ft. and a climb speed of 20 ft.</p>
<p><strong><Link to="/eq-material/mithral">Mithral</Link> Cobra (+1 CR):</strong> This cobra is much swifter. Its Dexterity increases by +4 and its speed to 70 ft., and it can make 2 bite attacks per round as a full attack action.</p>
</blockquote>
<Header sub>Construction</Header>
<p>An iron cobra's body is built from 100 pounds of magically treated materials (typically iron).</p>
<p><strong>CL</strong> 7th; <strong>Price</strong> 4,000 gp (iron); 20,000 gp (adamantine), 8,00 gp (cold iron), 5,000 (darkwood), or 10,000 gp (mithral)<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/discern_location">discern location</Link>, <Link to="/spell/geas_quest">geas/quest</Link>; <strong>Skill</strong> Craft (armor), Craft (blacksmithing), Craft (carpentry [for darkwood cobras only]), or Craft (weapons) DC 15; <strong>Cost</strong> 2,000 gp (iron); 10,000 gp (adamantine); 4,000 gp (cold iron), 2,500 gp (darkwood); 5,000 gp (mithral)</p>
</>};
const _iron_rhinoceros = {title: "Iron Rhinoceros", jsx: <><p><em>Dangling chains cover the riveted iron body of this massive rhinoceros like thick, woolly fur. Its hollow eyes glow - windows into a mighty furnace - and smoke that smells suspiciously like burning flesh billows from its smokestack horns.</em></p>
<Header full><span>Iron Rhinoceros</span><span>CR 11</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #95: Anvil of Fire",86]]} xp="12,800" n huge construct init={1} dv={60} llv pcp={14} />
<Defense ac={[25,9,24]} mod="+1 Dex, +16 natural, -2 size" hp={[131,"14d10+54"]} fort="+6" ref="+7" will="+4" dr="10/adamantine" immune={<><Link to="/umr/construct_traits">construct traits</Link>, fire</>} />
<Offense sp={40} melee={<>gore +21 (3d8+9/19-20), 2 chains +19 (2d6+4 plus <Link to="/umr/grab">grab</Link>)</>} space="15" reach="10" reachP="20 ft. with chains" specAtt={[["grasping chains","grasping chains"],["powerful drag","powerful drag"]]} powCh="gore, 6d8+16 or scooping charge" swallow="2d6 fire damage, AC 18, 13 hp" trample="2d6+8 plus grasping chains, DC 26" />
<Stats atts={[28,12,0,1,11,5]} bab={14} cmb={25} cmbP="+29 grapple" cmd={36} cmdP="40 vs. trip" feats={["Great Fortitude",["Improved Critical"," (gore)"],"Intimidating Prowess","Lightning Reflexes","Multiattack","Power Attack","Toughness"]} skills={{"intm":{"b":4},"per":{"b":14}}} />
<Ecology env="warm mountains or underground" org="solitary" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Grasping Chains (Ex)</strong> An iron rhinoceros is covered in animated chains that grasp at its enemies. It doesn't gain the grappled condition when using its chains to grapple enemies, and can maintain a grapple using its chains as a free action, though doing so prevents it from attacking with that chain. An iron rhinoceros may have up to two creatures grappled in its chains at a time. Additionally, the chains seek to ensnare creatures the rhino tramples. The chains entangle any creature that fails its saving throw against the rhinoceros's trample attack, or that chooses to forgo its save in order to make an attack of opportunity against the rhinoceros. An entangled creature can escape from the chains as a standard action by succeeding on a DC 26 Strength check or a DC 20 Escape Artist check. Each chain has AC 12, hardness 10, and 15 hit points. Creatures entangled in the chains can't move farther than 20 feet away from the rhinoceros. If the rhinoceros moves farther than 20 feet from an entangled target, the tethering chain breaks, but the target remains entangled.</p>
<p><strong>Powerful Drag (Ex)</strong> An iron rhinoceros can use the drag combat maneuver to savagely scrape its foes across the ground. As a full-round action, an iron rhinoceros can attempt a single drag combat maneuver against every creature currently tethered to its grasping chains. This deals 1d6 points of damage for every 5 feet dragged, and the chains tethered to any creature more than 20 feet away break. The dragging damage may increase depending on the terrain, at the GM's discretion. Creatures dragged any distance are knocked prone.</p>
<p><strong>Scooping Charge (Ex)</strong> An iron rhinoceros can unhinge its snout in order to scoop enemies into the furnace-like cavity within its belly. When making a powerful charge, the iron rhinoceros can forgo dealing damage in order to gain the grab and fast swallow abilities with its gore attack. The rhinoceros must make this choice at the beginning of its charge.</p>
<p><strong>Swallow Whole (Ex)</strong> An iron rhinoceros's belly functions as a furnace, dealing 2d6 points of fire damage to swallowed creatures. Hatches on the rhinoceros's sides allow it to swallow creatures grappled in its chains. In order to take swallowed creatures prisoner without dealing fire damage, the rhinoceros can suppress (or activate) the flames within its furnace as a swift action. When the rhinoceros is suppressing the flames, the furnace instead fills with smoke, forcing swallowed creatures to succeed at a DC 17 Fortitude save each round or be sickened for as long as they remain in the rhinoceros's belly. This save DC is Constitution-based. Creatures attempting to cut their way out of the iron rhinoceros's belly must overcome the durability of the thick furnace walls (hardness 10).</p>
<Header sub>Description</Header>
<p>The brutality of fire giants is matched only by their ingenuity at crafting devices of war. Of all their creations, however, few match the ruthless efficiency or raw power of the iron rhinoceros. Built to sate the fire giants' endless desire for slaves, iron rhinoceroses serve as both tireless mounts for giant warlords campaigning against lesser races and as temporary prisons for troublesome captives.</p>
<p>An iron rhinoceros measures 18 feet long from snout to tail and stands 12 feet tall at the shoulder.</p>
<p>It is a quirk of fate that fire giants, the most rigid and militaristic of the giant races, created a construct as willful and obstinate as the iron rhinoceros. Early prototypes for the creature borrowed techniques from golem manufacturing and relied on bound elementals to provide the construct's animating force. The results were initially promising, as these unintelligent creatures obeyed without hesitation and executed their orders with mechanical precision. However, they also inherited their golem forebears' tendency to go berserk in battle. Few generals were willing to ride a mount that might turn on its rider, and so these first creations were deemed unreliable and most were broken down for scrap.</p>
<p>For the second generation of iron rhinoceroses, fire giant blacksmiths bound the spirits of animals rather than elementals into the construct's frame. The results were surprisingly lifelike. When not in use as mounts or engines of war, these new iron rhinoceroses rest and graze as normal rhinoceroses do, even without the need for food or sleep. They "eat" combustible materials, such as wood and coal, to fuel their internal furnaces, and seek warm places to lie down. They also share their living cousins' aggressive tendencies, and attack unfamiliar creatures on sight.</p>
<p>An iron rhinoceros is only truly loyal to its maker, or to an individual whom its maker designates at the time of its creation. At best, it tolerates the presence of other creatures, and more often displays barely constrained hostility toward its master's servants. An iron rhinoceros prefers not to allow riders other than its master, and such riders take a -4 penalty on Ride checks to control it in battle.</p>
<Header sub>Habitat</Header>
<p>Iron rhinoceroses are rarely found outside of fire giant camps. Although any sufficiently experienced and equipped spellcaster can create one, something in the mechanical beasts' construction predisposes them to favor giants over other creatures. While they might remain loyal to their creator, iron rhinoceroses display aggression toward any other non-giant creature they meet. These tendencies, combined with the creatures' immense size and strength, make them dangerous to keep in even lightly civilized areas.</p>
<p>Among some fire giant communities, iron rhinoceroses are a mark of status and power. Many fire giants assume that a general who possesses and commands one has been successful enough at war to afford the exorbitant cost of the beast's creation. Because iron rhinoceroses cannot (or will not) bond with a new master after their creation, elders rarely pass them down along family lines or to successors. Up-and-coming fire giant generals are expected to produce their own iron rhinoceroses to prove their worth as military commanders. In truth, few iron rhinoceroses survive their masters, as both tend to fall in battle against more powerful enemies. On the rare occasion when an iron rhinoceros does outlast its owner, the construct is placed within its master's tomb to serve as a guardian for his body and grave goods. Desperate or foolish young commanders sometimes attempt to steal iron rhinoceroses from the tombs of their ancestors, hoping to gain the prestige that comes with ownership without first proving themselves in war. These young generals more often than not end up impaled, making their attempted theft readily apparent to whatever unfortunate giants must clean up the mess.</p>
<Header sub>Construction</Header>
<p>An iron rhinoceros is made of 6,000 pounds of forgehardened iron and steel that costs 5,000 gp.</p>
<p><strong>CL</strong> 15th; <strong>Price</strong> 117,500 gp<br/><strong>Requirements</strong> <Link to="/feat/craft_construct">Craft Construct</Link>, <Link to="/spell/geas_quest">geas/quest</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/resist_energy">resist energy</Link>, <Link to="/spell/summon_natures_ally_v">summon nature's ally V</Link>, creator must be caster level 15th; <strong>Skill</strong> Craft (armor) or Craft (weapons) DC 25; <strong>Cost</strong> 61,250 gp</p>
</>};
const _irradiated_dead = {title: "Irradiated Dead", jsx: <><p><em>This humanoid creature's pale orange, withered skin peels from its flesh in patches. Its yellow eyes stare, unblinking but seething with rage.</em></p>
<Header full><span>Irradiated Dead</span><span>CR 7</span></Header>
<div className="reduce">
<Info source={[["Pathfinder #87: The Choking Tower",84]]} xp="3,200" ne medium undead init={7} dv={60} pcp={15} />
<Defense ac={[19,14,15]} mod="+3 Dex, +1 dodge, +5 natural" hp={[85,"10d8+40"]} fort="+6" ref="+6" will="+9" chanRes="+2" immune={<Link to="/umr/undead_traits">undead traits</Link>} />
<Offense sp={30} melee="2 slams +12 (1d6+5 plus radiation)" specAtt={[["create spawn","create spawn"],["radioactive","radioactive"],["radioactive spew","radioactive spew"]]} />
<Stats atts={[20,16,0,7,15,17]} bab={7} cmb={11} cmd={26} feats={["Combat Reflexes","Dodge","Improved Initiative","Power Attack","Toughness"]} skills={{"climb":{"b":9}}} lang={["C"]} />
<Ecology env="any (Numeria)" org="solitary, pair, or gang (3-6)" treasure={{"X":false}} />
</div>
<Header sub>Special Abilities</Header>
<p><strong>Create Spawn (Su)</strong> Any humanoid creature that is slain by an irradiated dead's radiation becomes an irradiated dead itself in 1d4 rounds. Spawn so created are less powerful than typical irradiated dead, taking a -2 penalty on all d20 rolls and having 2 fewer hit points per Hit Die. Spawn are under the command of the irradiated dead that created them and remain enslaved until its destruction, at which point they lose their spawn penalties to d20 rolls and become full-fledged and free-willed irradiated dead. They don't possess any of the abilities they had in life.</p>
<p><strong>Radioactive (Ex)</strong> Any creature that comes in contact with an irradiated dead risks infection from the <Link to="/rule/radiation">radiation</Link> that consumes the creatures. Any creature hit by an irradiated dead's slam attack or radioactive spew risks infection, as does any creature who touches an irradiated dead. On a failed saving throw, the target is affected by medium radiation and radiates low radiation in a 10-foot radius for as long as it remains afflicted. This is a poison effect, and the save DC is Charisma-based.</p>
<AffInfo type="Poison; slam-contact" save="Fort 18" freq="1/round for 6 rounds" eff={<>1d4 <Link to="/rule/con_drain">Con drain</Link></>} cure2c icon="p">Radiation</AffInfo>
<p><strong>Radioactive Spew (Ex)</strong> Three times per day as a standard action, an irradiated dead can spew a 15-foot cone of irradiated viscera from its mouth. Creatures in the area take 2d6 points of acid damage and are subjected to the creature's radiation. A successful DC 18 Reflex save halves the damage. Creatures that takes damage from this effect are subject to the irradiated dead's radioactive special ability. The save DC is Charisma-based.</p>
<Header sub>Description</Header>
<p>Little more than orange-tinted, blistered flesh drawn across skeletons, the irradiated dead were once humanoids-mainly Kellid warriors-who have been tainted by the radiation that's strewn across Numeria. Created as a result of experiments by members of the Technic League, a handful of irradiated dead escaped their restraints and set off across Numeria, creating more of their kind with each kill. With the strange chemicals and radiation coursing through their bodies and augmenting survival and hunting instincts, they scour the Numerian wastes in search of prey. Irradiated dead generally appear the same size as the humanoids they once were, but they weigh less due to their bodies have been ravaged by radiation.</p>
<Header sub>Ecology</Header>
<p>The secretive cabal known as the Technic League has always looked for ways to bolster its military power beyond the use of the gearsmen. Over the past couple centuries, the League's members have made numerous foul discoveries by studying the strange relics, technologies, and chemicals collected from the ruins of Divinity.</p>
<p>Originally conceived by a Technic League lieutenant as more reliable and easily replaceable minions than the gearsmen, the irradiated dead were the result of a series of experiments conducted in the shadow of the Silver Mount. The lieutenant was skilled in the use of necromancy magic, a study not normally mastered by Technic League members. She gathered a group of the strongest young warriors in Starfall - all of whom sought to make names for themselves in the service of the Black Sovereign - and subjected them to round after round of brutal endurance tests, injections of chemicals and drugs, savage bloodletting, and forced starvation until their bodies couldn't take any more.</p>
<p>The lieutenant administered to the warriors a number of chemical compounds recovered from a medical bay within Silver Mount that were originally intended to aid the crew of the Divinity in surviving in strange and hostile environments. Lacking full understanding of what they were working with, the lieutenant and her apprentices mixed and distilled these strange chemicals into a viscous, orange fluid that augmented physical strength and coordination while also thickening the outer layers of skin to a rock-like hardness. She believed that replacing the subjects' blood with the orange liquid, along with controlled exposure to a smashed piece of wreckage leaking radiation, would yield the obedient soldiers she desired. When the first two test subjects completed the regimen, they awoke with a savage hunger for the flesh of their kind and rose up to fight her. The lieutenant escaped that first trial with only the loss of her right eye and her right hand just above the wrist. Her two apprentices were not so lucky. Subsequent refinements and tests yielded no better results. Though these latest test subjects retained their free will, their hunger for raw flesh was just as potent as the earlier attempts. And as they're generally more powerful than their Technic League creators, the irradiated dead saw no reason to serve their creators in any way.</p>
<p>Not long after these experiments, several irradiated dead were turned loose or escaped. Rumors persist within the Technic League of study specimens that were kept in secret, and some foolish young sub-commanders are looking to restart the project.</p>
<p>Burning inside with necrotic radiation, the irradiated dead display enhanced strength and coordination. Their skin and pupils are tinted pale orange like the fluids that replaced their blood. Their fingers transform into savage claws as sharp as ragged metal. Unexpectedly, the creatures show a remarkable resistance to the effects of positive energy that are deadly to most other forms of undead. They are also carriers of the radiation treatment that fueled their transition to undeath, able to pass the affliction to other living creatures.</p>
<p>Irradiated dead are carnivorous, greatly preferring fresh meat, but they aren't above eating carrion. Cunning, patient and careful hunters, irradiated dead can prey on a nomad tribe over months, ambushing small bands of warriors and feeding upon them one by one.</p>
<Header sub>Habitat</Header>
<p>Most irradiated dead are natives of the broken Numerian wastes, and they continue haunting these regions in their new forms just as they inhabited the wastes in life. They generally search for new hunting grounds in solitude, but those that manage to create their own spawn travel in packs with those they have transformed. Whether roaming across the plains, hills, and valleys, or even wading through muck and waterways, they spend much of their time lurking in shadowy places on the outskirts of villages or tribal encampments. They do not generally keep personal possessions or treasure from their meals, but may use such things to lure and entrap subsequent search parties.</p>
<p>Though they're intelligent, the irradiated dead rarely show any inclination toward forming social groups or hierarchies, preferring to kill and eat creatures that enter their territories, though they will deal with other intelligent creatures if they must. If they encounter more powerful beings in their hunting grounds, irradiated dead will work to trick or trap them. The irradiated dead simply move on to new territories if they are unable to eliminate the threat. An unconfirmed report by a Technic League spy in Sunder Horn, however, claimed that at least three fast-moving, orange-skinned creatures had been hunting on the outskirts of town for nearly a year. The creatures have seemingly disappeared without any further sightings in the last 18 months.</p>
<p>Even the Technic League is aware of the dangers these creatures could pose to the populace. The methods used to create the irradiated dead are well-guarded secrets of the Technic League. These techniques are also impossible to implement outside of Numeria, because the necrotic radiation and alien chemicals instrumental to their creation can be found nowhere else on Golarion.</p>
</>};
export default {golem_adamantine_golem:_golem_adamantine_golem,golem_alchemical_golem:_golem_alchemical_golem,golem_behemoth_golem:_golem_behemoth_golem,golem_blood_golem:_golem_blood_golem,golem_bone_golem:_golem_bone_golem,golem_brass_golem:_golem_brass_golem,golem_cannon_golem:_golem_cannon_golem,golem_carrion_golem:_golem_carrion_golem,golem_clay_golem:_golem_clay_golem,golem_clockwork_golem:_golem_clockwork_golem,golem_coral_golem:_golem_coral_golem,golem_crystal_golem:_golem_crystal_golem,golem_dragonhide_golem:_golem_dragonhide_golem,golem_equine_bone_golem:_golem_equine_bone_golem,golem_flesh_golem:_golem_flesh_golem,golem_fossil_golem:_golem_fossil_golem,golem_glass_golem:_golem_glass_golem,golem_gold_golem:_golem_gold_golem,golem_ice_golem:_golem_ice_golem,golem_inubrix_golem:_golem_inubrix_golem,golem_ioun_golem:_golem_ioun_golem,golem_iron_golem:_golem_iron_golem,golem_junk_golem:_golem_junk_golem,golem_lead_golem:_golem_lead_golem,golem_magnetitie_golem:_golem_magnetitie_golem,golem_marrowstone_golem:_golem_marrowstone_golem,golem_mask_golem:_golem_mask_golem,golem_mithral_golem:_golem_mithral_golem,golem_noqual_golem:_golem_noqual_golem,golem_obsidian_golem:_golem_obsidian_golem,golem_panthereon:_golem_panthereon,golem_quantium_golem:_golem_quantium_golem,golem_quintessence_golem:_golem_quintessence_golem,golem_robot_golem:_golem_robot_golem,golem_sand_golem:_golem_sand_golem,golem_sentient_wax_golem:_golem_sentient_wax_golem,golem_shadow_golem:_golem_shadow_golem,golem_stone_golem:_golem_stone_golem,golem_viridium_golem:_golem_viridium_golem,golem_wax_golem:_golem_wax_golem,golem_wood_golem:_golem_wood_golem,hag_eye_ooze:_hag_eye_ooze,hag_eye_ooze_coven_ooze:_hag_eye_ooze_coven_ooze,hag_annis_hag:_hag_annis_hag,hag_ash_hag:_hag_ash_hag,hag_blood_hag:_hag_blood_hag,hag_dreamthief_hag:_hag_dreamthief_hag,hag_green_hag:_hag_green_hag,hag_moon_hag:_hag_moon_hag,hag_mute_hag:_hag_mute_hag,hag_night_hag:_hag_night_hag,hag_sea_hag:_hag_sea_hag,hag_storm_hag:_hag_storm_hag,hag_winter_hag:_hag_winter_hag,iron_cobra:_iron_cobra,iron_rhinoceros:_iron_rhinoceros,irradiated_dead:_irradiated_dead}