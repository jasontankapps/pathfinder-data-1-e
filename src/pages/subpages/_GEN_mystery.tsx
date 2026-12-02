import Link from '../../components/Link';
import Pair from '../../components/AbPair';
import Ability from '../../components/Ability';
import {Block,Row,Cell} from '../../components/Block';
import InnerLink from '../../components/InnerLink';
import ByLevelPop from '../../components/ByLevelPop';
import Bonus from '../../components/Bonus';
const _not_found = {title: "Unknown", jsx: <><h2 id="mystery-not_found-error">Error</h2>
<p>Unable to find the requested mystery.</p>
</>};
const _ancestor = {hasJL:true,title: "Ancestor", jsx: <><div className="jumpList" id="mystery-ancestor-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-ancestor-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-ancestor-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-ancestor-ancestor">Ancestor</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 53</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/erastil">Erastil</Link>, <Link to="/faith/irori">Irori</Link>, <Link to="/faith/pharasma">Pharasma</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/linguistics">Linguistics</Link> (INT), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/knowledge_dungeoneering">Knowledge (dungeoneering)</Link> (INT), <Link to="/skill/knowledge_engineering">Knowledge (engineering)</Link> (INT), <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> (INT), <Link to="/skill/knowledge_history">Knowledge (history)</Link> (INT), <Link to="/skill/knowledge_local">Knowledge (local)</Link> (INT), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> (INT), <Link to="/skill/knowledge_planes">Knowledge (planes)</Link> (INT), <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> (INT)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/unseen_servant">Unseen servant</Link></Pair>
<Pair plain title="4th"><Link to="/spell/spiritual_weapon">Spiritual weapon</Link></Pair>
<Pair plain title="6th"><Link to="/spell/heroism">Heroism</Link></Pair>
<Pair plain title="8th"><Link to="/spell/spiritual_ally">Spiritual ally</Link></Pair>
<Pair plain title="10th"><Link to="/spell/telekinesis">Telekinesis</Link></Pair>
<Pair plain title="12th"><Link to="/spell/greater_heroism">Greater heroism</Link></Pair>
<Pair plain title="14th"><Link to="/spell/ethereal_jaunt">Ethereal jaunt</Link></Pair>
<Pair plain title="16th"><Link to="/spell/vision">Vision</Link></Pair>
<Pair plain title="18th"><Link to="/spell/astral_projection">Astral projection</Link></Pair>
</Ability>
<h3 id="mystery-ancestor-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Ancestor mystery can choose from any of the following revelations.</p>
<Ability id="ancestral-weapon-su" icon={["power"]}>
<Pair single id="ancestral-weapon-su">Ancestral Weapon (Su)</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability">You can summon a simple or martial weapon from your family's history that is appropriate for your current size. You are considered proficient with this weapon.</Pair>
<Pair title="At 3rd Level">The weapon is considered <Link to="/rule/masterwork_w">masterwork</Link>.</Pair>
<Pair title="At 7th Level">The weapon gains a +1 enhancement bonus.</Pair>
<Pair title="At 11th Level">The weapon gains the <Link to="/magic-enh/ghost_touch">ghost touch</Link> weapon property.</Pair>
<Pair title="At 15th Level">The enhancement bonus becomes +2.</Pair>
<Pair title="At 19th Level">The enhancement bonus increases to +3.</Pair>
<Pair title="Special">The weapon disappears after 1 round if it leaves your grasp.</Pair>
</Ability>
<Ability id="blood-of-heroes-su" icon={["boost","def"]}>
<Pair single id="blood-of-heroes-su" flavor="You can call upon your ancestors to grant you extra bravery in battle.">Blood of Heroes (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Move-Equivalent Action">You gain a +1 morale bonus on attack rolls, damage rolls, and Will saves against fear for a number of rounds equal to your Charisma bonus.</Pair>
<Pair title="At 7th Level">This bonus becomes +2.</Pair>
<Pair title="At 14th Level">This bonus increases to +3.</Pair>
</Ability>
<Ability id="phantom-touch-su" icon={["touch"]}>
<Pair single id="phantom-touch-su">Phantom Touch (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that causes a living creature to become <Link to="/misc/shaken">shaken</Link>. This ability lasts for a number of rounds equal to <Link to="/misc/half">half</Link> of your oracle level (minimum 1 round).</Pair>
</Ability>
<Ability id="sacred-council-su" icon={["boost"]}>
<Pair single id="sacred-council-su">Sacred Council (Su)</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Move-Equivalent Action">You can call upon your ancestors to provide council. This advice grants you a +2 bonus on any one d20 roll. This effect lasts for 1 round.</Pair>
</Ability>
<Ability id="spirit-of-the-warrior-su" icon={["boost","def"]}>
<Pair single id="spirit-of-the-warrior-su" flavor="You can summon the spirit of a great warrior ancestor and allow it to possess you, becoming a mighty warrior yourself.">Spirit of the Warrior (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Usage">1 round/day per two oracle levels; these rounds need not be consecutive, but they must be spent in 1-round increments</Pair>
<Pair title="Ability">You gain a +4 enhancement bonus to Strength, Dexterity, and Constitution, and a +4 natural armor bonus to AC. Your base attack bonus while possessed equals your oracle level (which may give you additional attacks), and you gain the <Link to="/feat/improved_critical">Improved Critical</Link> feat with a weapon of your choice.</Pair>
</Ability>
<Ability id="spirit-shield-su" icon={["def"]}>
<Pair single id="spirit-shield-su">Spirit Shield (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can call upon the spirits of your ancestors to form a shield around you that blocks incoming attacks and grants you a +4 armor bonus.</Pair>
<Pair title="At 7th Level">This bonus becomes +6.</Pair>
<Pair title="At 11th Level">This bonus increases to +8.</Pair>
<Pair title="At 13th Level">This shield causes arrows, rays, and other ranged attacks requiring an attack roll against you to have a 50% miss chance.</Pair>
<Pair title="At 15th Level">This bonus becomes +10.</Pair>
<Pair title="At 19th Level">This bonus increases to +12.</Pair>
</Ability>
<Ability id="spirit-walk-su" icon={["power","def"]}>
<Pair single id="spirit-walk-su">Spirit Walk (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you can become incorporeal and invisible. While in this form, you can move in any direction and pass through solid objects. You can take no action other than to move while in this form. You remain in this form for a number of rounds equal to your oracle level, but you can end this effect prematurely as a <strong className="hl">standard action</strong>.</Pair>
<Pair title="At 15th Level">You can use this ability twice a day.</Pair>
</Ability>
<Ability id="storm-of-souls-su" icon={["boom"]}>
<Pair single id="storm-of-souls-su">Storm of Souls (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">You can summon the spirits of your ancestors to attack in a ghostly barrage - their fury creates physical wounds on creatures in the area. The <em>storm</em> has a range of 100 feet and is a 20-foot-radius <Link to="/misc/burst">burst</Link>. Objects and creatures in the area take 3d8 hit points of damage. Undead creatures in the area take 1d8 points of damage for every oracle level you possess. A successful Fortitude save reduces the damage to half.</Pair>
<Pair title="At 8th Level">Objects and non-undead creatures now take 4d6 damage.</Pair>
<Pair title="At 10th Level">Objects and non-undead creatures now take 5d6 damage.</Pair>
<Pair title="At 12th Level">Objects and non-undead creatures now take 6d6 damage.</Pair>
<Pair title="At 14th Level">Objects and non-undead creatures now take 7d6 damage.</Pair>
<Pair title="At 16th Level">Objects and non-undead creatures now take 8d6 damage.</Pair>
<Pair title="At 18th Level">Objects and non-undead creatures now take 9d6 damage.</Pair>
<Pair title="At 20th Level">Objects and non-undead creatures now take 10d6 damage.</Pair>
</Ability>
<Ability id="voice-of-the-grave-su" icon={["magic"]}>
<Pair single id="voice-of-the-grave-su">Voice of the Grave (Su)</Pair>
<Pair title="Usage">1 round/day per oracle level; these rounds need not be consecutive</Pair>
<Pair title="Ability">You can <Link to="/spell/speak_with_dead">speak with dead</Link>, as per the spell.</Pair>
<Pair title="At 5th Level">The dead creature you question takes -2 penalty on its Will save to resist this effect.</Pair>
<Pair title="At 10th Level">The penalty becomes -4.</Pair>
<Pair title="At 15th Level">The penalty increases to -6.</Pair>
<Pair title="At 20th Level">The penalty becomes -8.</Pair>
</Ability>
<Ability id="wisdom-of-the-ancestors-su" icon={["magic"]}>
<Pair single id="wisdom-of-the-ancestors-su">Wisdom of the Ancestors (Su)</Pair>
<Pair title="Ability">Once per day, you can enter a trance in which you commune with the spirits of your ancestors. This trance lasts for 10 minutes, which must be uninterrupted and during which you can take no other actions. When you come out of this trance, you have gained mystical insight into the future.</Pair>
<Pair title="At 1st Level">This insight acts as an <Link to="/spell/augury">augury</Link> spell with 80% effectiveness.</Pair>
<Pair title="At 5th Level">The insight takes the form of a <Link to="/spell/divination">divination</Link> with 90% effectiveness.</Pair>
<Pair title="At 8th Level">The knowledge you gain is equivalent to a <Link to="/spell/commune">commune</Link> spell.</Pair>
<Pair title="Special">None of these spell effects require material components.</Pair>
</Ability>
<h3 id="mystery-ancestor-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","power","boost","magic"]}>
<Pair single id="final-revelation" flavor="You become one with the spirits of your ancestors.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You gain a bonus on Will saving throws equal to your Charisma modifier, <Link to="/umr/blindsense">blindsense</Link> out to a range of 60 feet, and a +4 bonus on your caster level for all divination spells.</Pair>
<Pair title="Ability">You can cast <em>astral projection</em> as a spell-like ability once per day without requiring material components.</Pair>
</Ability>
</>};
const _apocalypse = {hasJL:true,title: "Apocalypse", jsx: <><div className="jumpList" id="mystery-apocalypse-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-apocalypse-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-apocalypse-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-apocalypse-apocalypse">Apocalypse</h2>
<p><strong>Sources</strong> <Link to="/source/monster_codex">Monster Codex pg. 56</Link></p>
<p>Among <Link to="/monster/fire_giant_doombringer">fire giants</Link>, the rare but blessed oracles of the apocalypse are favored emissaries of the divine.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gorum">Gorum</Link>, <Link to="/faith/rovagug">Rovagug</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/disguise">Disguise</Link> (CHA), <Link to="/skill/survival">Survival</Link> (WIS), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/deathwatch">Deathwatch</Link></Pair>
<Pair plain title="4th"><Link to="/spell/summon_swarm">Summon swarm</Link></Pair>
<Pair plain title="6th"><Link to="/spell/explosive_runes">Explosive runes</Link></Pair>
<Pair plain title="8th"><Link to="/spell/ice_storm">Ice storm</Link></Pair>
<Pair plain title="10th"><Link to="/spell/insect_plague">Insect plague</Link></Pair>
<Pair plain title="12th"><Link to="/spell/circle_of_death">Circle of death</Link></Pair>
<Pair plain title="14th"><Link to="/spell/vision">Vision</Link></Pair>
<Pair plain title="16th"><Link to="/spell/incendiary_cloud">Incendiary cloud</Link></Pair>
<Pair plain title="18th"><Link to="/spell/meteor_swarm">Meteor swarm</Link></Pair>
</Ability>
<h3 id="mystery-apocalypse-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Apocalypse mystery can choose from any of the following revelations.</p>
<Ability id="defy-elements-ex" icon={["def"]}>
<Pair single id="defy-elements-ex">Defy Elements (Ex)</Pair>
<Pair title="Ability">Choose one energy type (acid, cold, fire, electricity, or sonic). You gain <Link to="/umr/resistance">resistance</Link> 5 to the selected energy type.</Pair>
<Pair title="At 5th Level">You can choose an additional energy type for which to gain resistance 5, or you can choose a previously chosen energy type and increase that resistance by 5.</Pair>
<Pair title="At 10th Level">You can choose an additional energy type for which to gain resistance 5, or you can choose a previously chosen energy type and increase that resistance by 5.</Pair>
<Pair title="At 15th Level">You can choose an additional energy type for which to gain resistance 5, or you can choose a previously chosen energy type and increase that resistance by 5.</Pair>
<Pair title="At 20th Level">You can choose an additional energy type for which to gain resistance 5, or you can choose a previously chosen energy type and increase that resistance by 5.</Pair>
<Pair title="Special">You can only have a maximum resistance of 20 for any one energy type.</Pair>
</Ability>
<Ability id="destructive-roots-su" icon={["aura","lower"]}>
<Pair single id="destructive-roots-su" flavor="You can root yourself to your current spot and cause the world around you to fall apart.">Destructive Roots (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Standard Action">You can cause the ground in a 5-foot radius <Link to="/misc/burst">burst</Link> centered on you to crumble and rupture, becoming <Link to="/rule/difficult_terrain">difficult terrain</Link>. As a <strong className="hl">move action</strong> on subsequent rounds, you can continue to concentrate on this area as though concentrating on a spell; doing so increases the radius of difficult terrain by 5 feet (maximum 30-foot-radius).</Pair>
<Pair title="Special">You immediately cease concentrating if you move from the square you started in when you activated this ability. Difficult terrain created by this ability remains for 24 hours before returning to its original state.</Pair>
</Ability>
<Ability id="doomsayer-su" icon={["lower"]}>
<Pair single id="doomsayer-su">Doomsayer (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Standard Action">You can utter a dire prophecy that strikes fear in your enemies and causes them to become <Link to="/misc/shaken">shaken</Link>. To be affected, an enemy must be within 30 feet and able to hear you. This effect persists as long as the enemy is within 30 feet and you use a <strong className="hl">move action</strong> each round to continue your <em>doomsaying.</em></Pair>
<Pair title="At 15th Level">Continuing your <em>doomsaying</em> each round is a <strong className="hl">swift action</strong> instead.</Pair>
<Pair title="Special">This ability cannot cause a creature to become frightened or panicked, even if the target was already shaken from another effect. This is a mind-affecting fear effect that relies on audible components.</Pair>
</Ability>
<Ability id="dust-to-dust-su" icon={["magic"]}>
<Pair single id="dust-to-dust-su">Dust to Dust (Su)</Pair>
<Pair title="Standard Action">Once per day, you can cause the weapons around you to shatter in their wielders' hands. When you use this ability, attempt a single <Link to="/rule/sunder">sunder</Link> combat maneuver, using your caster level in place of your base attack bonus and your Charisma modifier in place of Strength. Every creature except you in a 10-foot radius that is wielding a manufactured weapon is targeted by the same attempt. You deal an amount of damage to each weapon affected equal to 1d4 &times; your Charisma modifier (minimum 1d4).</Pair>
<Pair title="At 10th Level">You can use this ability twice per day.</Pair>
<Pair title="At 11th Level">This damage increases to 1d6 &times; your Charisma modifier (minimum 1d6).</Pair>
</Ability>
<Ability id="erosion-touch-su" icon={["touch"]}>
<Pair single id="erosion-touch-su">Erosion Touch (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per three oracle levels<ByLevelPop levels={[[1,1],[3,2],[6,3],[9,4],[12,5],[15,6],[18,7]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">As a melee touch attack, you can deal 1d6 points of damage per level to objects or constructs. If used against an object in another creature's possession, treat this attack as a sunder combat maneuver.</Pair>
</Ability>
<Ability id="near-death-su" icon={["def"]}>
<Pair single id="near-death-su">Near Death (Su)</Pair>
<Pair title="Passive Ability">You gain a +2 insight bonus on saves against diseases, mind-affecting effects, and poisons.</Pair>
<Pair title="At 7th Level">This bonus also applies on saves against death effects, sleep effects, and stunning.</Pair>
<Pair title="At 11th Level">The bonus increases to +4.</Pair>
</Ability>
<Ability id="pass-the-torch-su" icon={["down","magic"]}>
<Pair single id="pass-the-torch-su">Pass the Torch (Su)</Pair>
<Pair title="Usage">1 round/day per two oracle levels<ByLevelPop levels={[[2,1],[4,2],[6,3],[8,4],[10,5],[12,6],[14,7],[16,8],[18,9],[20,10]]} unit="round" postText="/day" /></Pair>
<Pair title="Swift Action">Once per day, you can channel the energy of the apocalypse into your body, causing you to ignite. You take 1d4 points of fire damage when you activate this ability and again at the beginning of your turn until you end the effect. Any creature that begins its turn adjacent to you takes 1d6 points of fire damage as the fire spreads, plus 1 additional point of fire damage for each previous round you have had this ability active. For example, adjacent creatures take 1d6+5 points of damage if you have had this ability active for 5 rounds. You can end this ability as a <strong className="hl">free action</strong>.</Pair>
<Pair title="At 5th Level">You can use this ability 2 times a day.</Pair>
<Pair title="At 10th Level">You can use this ability 3 times a day.</Pair>
<Pair title="At 15th Level">You can use this ability 4 times a day.</Pair>
<Pair title="At 20th Level">You can use this ability 5 times a day.</Pair>
</Ability>
<Ability id="power-of-the-fallen-sp" icon={["magic"]}>
<Pair single id="power-of-the-fallen-sp">Power of the Fallen (Sp)</Pair>
<Pair title="Prerequisites">5th-level oracle</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Ability">You can touch a dying creature and channel its life energy into another living creature. This ability acts as <Link to="/spell/death_knell">death knell</Link>, except you can choose any ally (including yourself) within 30 feet to gain the benefit of this effect, and you can apply the +2 enhancement bonus to either Strength, Dexterity, or Constitution.</Pair>
</Ability>
<Ability id="spell-blast-su" icon={["power"]}>
<Pair single id="spell-blast-su">Spell Blast (Su)</Pair>
<Pair title="Swift Action">Whenever you confirm a critical hit against an opponent with a spell that requires an attack roll, you can immediately attempt to <Link to="/rule/bull_rush">bull rush</Link> your opponent in any direction. You don't provoke an attack of opportunity for this bull rush attempt.</Pair>
</Ability>
<Ability id="unstoppable-overrun-ex" icon={["boost","power"]}>
<Pair single id="unstoppable-overrun-ex">Unstoppable Overrun (Ex)</Pair>
<Pair title="Ability">You can attempt <Link to="/rule/overrun">overrun</Link> combat maneuvers against opponents that are up to two size categories larger than you.</Pair>
<Pair title="At 5th Level">You gain <Link to="/feat/improved_overrun">Improved Overrun</Link> as a bonus feat.</Pair>
<Pair title="At 10th Level">You gain <Link to="/feat/greater_overrun">Greater Overrun</Link> as a bonus feat.</Pair>
<Pair title="Special">You don't need to meet the prerequisites to gain these feats.</Pair>
</Ability>
<h3 id="mystery-apocalypse-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["boost","lower"]}>
<Pair single id="final-revelation" flavor="You become a herald of the apocalypse and wield the awesome power to fulfill such prophecy.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">Anytime you successfully cast a spell or use an ability that bestows 1 or more <Link to="/rule/negative_levels">negative levels</Link>, the effect bestows 1d4 additional negative levels.</Pair>
<Pair title="Swift Action">Whenever you confirm a critical hit against a creature (including with a melee, ranged, or spell attack), you can curse the target of your attack, as the <Link to="/spell/bestow_curse">bestow curse</Link> spell, except the target doesn't receive a Will saving throw to negate the effects and spell resistance does not apply against this ability.</Pair>
</Ability>
</>};
const _ascetic = {hasJL:true,title: "Ascetic", jsx: <><div className="jumpList" id="mystery-ascetic-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-ascetic-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-ascetic-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-ascetic-ascetic">Ascetic</h2>
<p><strong>Sources</strong> <Link to="/source/villain_codex">Villain Codex pg. 104</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/irori">Irori</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/acrobatics">Acrobatics</Link> (DEX), <Link to="/skill/climb">Climb</Link> (STR), <Link to="/skill/escape_artist">Escape Artist</Link> (DEX), <Link to="/skill/swim">Swim</Link> (STR)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/stone_fist">Stone fist</Link></Pair>
<Pair plain title="4th"><Link to="/spell/glide">Glide</Link></Pair>
<Pair plain title="6th"><Link to="/spell/force_punch">Force punch</Link></Pair>
<Pair plain title="8th"><Link to="/spell/ethereal_fists">Ethereal fists</Link></Pair>
<Pair plain title="10th"><Link to="/spell/contact_other_plane">Contact other plane</Link></Pair>
<Pair plain title="12th"><Link to="/spell/legend_lore">Legend lore</Link></Pair>
<Pair plain title="14th"><Link to="/spell/vision">Vision</Link></Pair>
<Pair plain title="16th"><Link to="/spell/frightful_aspect">Frightful aspect</Link></Pair>
<Pair plain title="18th"><Link to="/spell/iron_body">Iron body</Link></Pair>
</Ability>
<h3 id="mystery-ascetic-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Ascetic mystery can choose from any of the following revelations.</p>
<Ability id="absence-of-body-su" icon={["def"]}>
<Pair single id="absence-of-body-su">Absence of Body (Su)</Pair>
<Pair title="Ability">You require half as much food and water to survive as a normal member of your race. Additionally, each time you <Link to="/misc/hold_your_breath">hold your breath</Link>, you can do so for an additional number of rounds equal to your oracle level.</Pair>
<Pair title="At 15th Level">You no longer need to eat or drink and can hold your breath for 10 times as long (2 minutes per point of Constitution, plus 1 additional minute per oracle level).</Pair>
</Ability>
<Ability id="absence-of-form-sp" icon={["magic","def"]}>
<Pair single id="absence-of-form-sp">Absence of Form (Sp)</Pair>
<Pair title="Usage">1 round/day per oracle level; these rounds need not be consecutive</Pair>
<Pair title="Ability">You gain <Link to="/spell/feather_fall">feather fall</Link> as a spell-like ability.</Pair>
<Pair title="At 10th Level">You can also apply your daily rounds of this ability to use <Link to="/spell/air_walk">air walk</Link>.</Pair>
<Pair title="Special">If you are in mid fall when this ability's duration expires, you take falling damage as if you fell from the altitude you were at when the spell ended.</Pair>
</Ability>
<Ability id="ascetic-armor-su" icon={["def"]}>
<Pair single id="ascetic-armor-su">Ascetic Armor (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Passive Ability">You can use meditative techniques that temporarily cause attacks to bounce off your skin, as long as you aren't wearing armor or carrying a medium or heavy load. These techniques grant you a +4 armor bonus to AC.</Pair>
<Pair title="At 7th Level">This bonus becomes +6.</Pair>
<Pair title="At 11th Level">This bonus increases to +8.</Pair>
<Pair title="At 13th Level">The techniques also grant DR 5/unarmed strikes or natural attacks.</Pair>
<Pair title="At 15th Level">This bonus becomes +10.</Pair>
<Pair title="At 19th Level">This bonus increases to +12.</Pair>
</Ability>
<Ability id="fleet-ex" icon={["boost"]}>
<Pair single id="fleet-ex">Fleet (Ex)</Pair>
<Pair title="Prerequisites">Cannot have the <Link to="/oraclecurse/lame">lame</Link> oracle curse</Pair>
<Pair title="Ability">You gain a +10-foot enhancement bonus to your base land speed. You lose this extra speed if you wear any armor or carry a medium or heavy load.</Pair>
<Pair title="At 7th Level">This bonus becomes +20 feet.</Pair>
<Pair title="At 13th Level">This bonus increases to +30 feet.</Pair>
<Pair title="At 19th Level">This bonus becomes +40 feet.</Pair>
</Ability>
<Ability id="martial-disciple-su" icon={["melee"]}>
<Pair single id="martial-disciple-su" flavor="Through meditation and study of monastic forms of combat, you have learned a lethal form of unarmed combat.">Martial Disciple (Su)</Pair>
<Pair title="Ability">You gain <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link> as a bonus feat, even if you do not meet the prerequisites. You gain the unarmed strike damage of a <Link to="/class/monk">monk</Link> of your oracle level. If you also have monk levels, those levels stack for the purpose of determining your unarmed strike damage.</Pair>
</Ability>
<Ability id="oracular-spellstrike-su" extraClasses="hasSubs" icon={["melee"]}>
<Pair single id="oracular-spellstrike-su">Oracular Spellstrike (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">By harnessing a synergy of unarmed combat and spellcasting, you have uncovered a means of channeling spell energy quickly through your unarmed strikes. This resembles the <Link to="/class/magus">magus</Link> <em>spellstrike</em> ability, except it works with unarmed strikes only, no matter what other abilities you have. Additionally, it uses spells from the cleric spell list, not the magus spell list.</Pair>
</Ability>
<Ability id="spellstrike-su" extraClasses="subAbility" icon={["melee"]}>
<Pair single id="spellstrike-su" flavor="Text from the magus class ability.">Spellstrike (Su)</Pair>
<Pair title="Ability">Whenever you cast a spell with a range of "touch" from the magus spell list, you can deliver the spell through any weapon you are wielding as part of a melee attack. Instead of the free melee touch attack normally allowed to deliver the spell, you can make one free melee attack with your weapon (at your highest base attack bonus) as part of casting this spell. If successful, this melee attack deals its normal damage as well as the effects of the spell. If you make this attack in concert with <em>spell combat,</em> this melee attack takes all the penalties accrued by spell combat melee attacks.</Pair>
<Pair title="Special">This attack uses the weapon's critical range (20, 19-20, or 18-20 and modified by the <em>keen</em> weapon property or similar effects), but the spell effect only deals &times;2 damage on a successful critical hit, while the weapon damage uses its own critical modifier.</Pair>
</Ability>
<Ability id="rapid-convalescence-su" icon={["def"]}>
<Pair single id="rapid-convalescence-su">Rapid Convalescence (Su)</Pair>
<Pair title="Ability">You reduce the number of consecutive successful saves needed to recover from a disease or poison by 1 (to a minimum of 1). Additionally, you can sacrifice one of your unused spell slots for the day to gain an enhancement bonus equal to that spell slot's level on your next save to resist the effects of poison or disease, provided the save is attempted within 1 minute per level of spell expended.</Pair>
</Ability>
<Ability id="spell-deflection-su" icon={["def","protect"]}>
<Pair single id="spell-deflection-su">Spell Deflection (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">You can use a readied action to <Link to="/rule/counterspells">counterspell</Link> any spell being cast on you or an adjacent ally that requires a ranged touch attack (such as a ray). In order to successfully counter the spell, you must make an unarmed attack roll. If the result of this attack roll is higher than 20 + the spell's caster level, the spell is negated with no effect.</Pair>
<Pair title="At 17th Level">Any spell you successfully negate is reflected back at the caster with the same ranged touch attack result.</Pair>
</Ability>
<h3 id="mystery-ascetic-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","def"]}>
<Pair single id="final-revelation" flavor="You become a magical creature.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You are forevermore treated as an outsider rather than as a humanoid (or whatever your creature type was) for the purpose of spells and magical effects. Additionally, you gain damage reduction 10/chaotic, which allows you to ignore the first 10 points of damage from any attack made by a nonchaotic weapon or by any natural attack made by a creature that doesn't have similar damage reduction. Unlike other outsiders, you can still be brought back from the dead as if you were a member of your previous creature type.</Pair>
</Ability>
</>};
const _battle = {hasJL:true,title: "Battle", jsx: <><div className="jumpList" id="mystery-battle-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-battle-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-battle-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-battle-battle">Battle</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 45</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/cayden_cailean">Cayden Cailean</Link>, <Link to="/faith/gorum">Gorum</Link>, <Link to="/faith/iomedae">Iomedae</Link>, <Link to="/faith/rovagug">Rovagug</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/knowledge_engineering">Knowledge (engineering)</Link> (INT), <Link to="/skill/perception">Perception</Link> (WIS), <Link to="/skill/ride">Ride</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/enlarge_person">Enlarge person</Link></Pair>
<Pair plain title="4th"><Link to="/spell/fog_cloud">Fog cloud</Link></Pair>
<Pair plain title="6th"><Link to="/spell/magic_vestment">Magic vestment</Link></Pair>
<Pair plain title="8th"><Link to="/spell/wall_of_fire">Wall of fire</Link></Pair>
<Pair plain title="10th"><Link to="/spell/righteous_might">Righteous might</Link></Pair>
<Pair plain title="12th"><Link to="/spell/mass_bulls_strength">Mass bull's strength</Link></Pair>
<Pair plain title="14th"><Link to="/spell/control_weather">Control weather</Link></Pair>
<Pair plain title="16th"><Link to="/spell/earthquake">Earthquake</Link></Pair>
<Pair plain title="18th"><Link to="/spell/storm_of_vengeance">Storm of vengeance</Link></Pair>
</Ability>
<h3 id="mystery-battle-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Battle mystery can choose from any of the following revelations.</p>
<Ability id="battlecry-ex" icon={["boost","def"]}>
<Pair single id="battlecry-ex">Battlecry (Ex)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can unleash an inspiring battlecry. All allies within 100 feet who hear your cry gain a +1 morale bonus on attack rolls, skill checks, and saving throws for a number of rounds equal to your Charisma modifier.</Pair>
<Pair title="At 10th Level">This bonus increases to +2.</Pair>
</Ability>
<Ability id="battlefield-clarity-ex" icon={["def"]}>
<Pair single id="battlefield-clarity-ex">Battlefield Clarity (Ex)</Pair>
<Pair title="Immediate Action">Once per day, whenever you fail a saving throw that causes you to become blind, deaf, frightened, panicked, paralyzed, shaken, or stunned, you may attempt that saving throw again, with a +4 insight bonus on the roll. You must take the second result, even if it is worse.</Pair>
<Pair title="At 7th Level">You can use this ability twice a day.</Pair>
<Pair title="At 15th Level">You can use this three times a day.</Pair>
</Ability>
<Ability id="combat-healer-su" icon={["boost"]}>
<Pair single id="combat-healer-su">Combat Healer (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">Whenever you cast <Link to="/main/cure_spells">a cure spell</Link> (a spell with "cure" in its name), you can cast it as a <strong className="hl">swift action</strong>, as if using the <Link to="/feat/quicken_spell">Quicken Spell</Link> feat, by expending two spell slots. This does not increase the level of the spell.</Pair>
</Ability>
<Ability id="iron-skin-su" icon={["def"]}>
<Pair single id="iron-skin-su">Iron Skin (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, your skin hardens and takes on the appearance of iron, granting you DR 10/adamantine. This functions as <Link to="/spell/stoneskin">stoneskin</Link>, using your oracle level as the caster level.</Pair>
<Pair title="At 15th Level">You can use this ability twice per day.</Pair>
</Ability>
<Ability id="maneuver-mastery-ex" icon={["boost"]}>
<Pair single id="maneuver-mastery-ex">Maneuver Mastery (Ex)</Pair>
<Pair title="Ability">Select one type of combat maneuver. When performing the selected maneuver, you treat your oracle level as your base attack bonus (plus the BAB from other classes) when determining your CMB.</Pair>
<Pair title="At 7th Level">You gain the Improved feat (such as <Link to="/feat/improved_trip">Improved Trip</Link>) that grants you a bonus when performing that maneuver.</Pair>
<Pair title="At 11th Level">You gain the Greater feat (such as <Link to="/feat/greater_trip">Greater Trip</Link>) that grants you a bonus when performing that maneuver.</Pair>
<Pair title="Special">You do not need to meet the prerequisites to receive these feats.</Pair>
</Ability>
<Ability id="resiliency-ex" icon={["def"]}>
<Pair single id="resiliency-ex">Resiliency (Ex)</Pair>
<Pair title="Passive Ability">You are not <Link to="/misc/disabled">disabled</Link> and you do not gain the <Link to="/misc/staggered">staggered</Link> condition if you are reduced to exactly 0 hit points.</Pair>
<Pair title="At 7th Level">You gain <Link to="/feat/diehard">Diehard</Link> as a bonus feat. You do not need to meet its prerequisites.</Pair>
<Pair title="At 11th Level">You do not lose a hit point when you take a standard action while disabled.</Pair>
</Ability>
<Ability id="skill-at-arms-ex" icon={["power"]}>
<Pair single id="skill-at-arms-ex">Skill at Arms (Ex)</Pair>
<Pair title="Ability">You gain proficiency in all martial weapons and heavy armor.</Pair>
</Ability>
<Ability id="surprising-charge-ex" icon={["power"]}>
<Pair single id="surprising-charge-ex">Surprising Charge (Ex)</Pair>
<Pair title="Immediate Action">Once per day, you can move up to your speed.</Pair>
<Pair title="At 7th Level">You can do this twice a day.</Pair>
<Pair title="At 15th Level">You can use this ability three times a day.</Pair>
</Ability>
<Ability id="war-sight-su" icon={["roll","power"]}>
<Pair single id="war-sight-su">War Sight (Su)</Pair>
<Pair title="Ability">Whenever you roll for initiative, you can roll twice and take either result.</Pair>
<Pair title="At 7th Level">You can always act in the surprise round, but if you fail to notice the ambush, you act last, regardless of your initiative result (you act in the normal order in following rounds).</Pair>
<Pair title="At 11th Level">You can roll for initiative three times and take any one of the results.</Pair>
</Ability>
<Ability id="weapon-mastery-ex" icon={["power"]}>
<Pair single id="weapon-mastery-ex">Weapon Mastery (Ex)</Pair>
<Pair title="Ability">Select one weapon with which you are proficient. You gain <Link to="/feat/weapon_focus">Weapon Focus</Link> with that weapon.</Pair>
<Pair title="At 8th Level">You gain <Link to="/feat/improved_critical">Improved Critical</Link> with that weapon.</Pair>
<Pair title="At 12th Level">You gain <Link to="/feat/greater_weapon_focus">Greater Weapon Focus</Link> with that weapon.</Pair>
<Pair title="Special">You do not need to meet the prerequisites to receive these feats.</Pair>
</Ability>
<h3 id="mystery-battle-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","boost","def"]}>
<Pair single id="final-revelation" flavor="You become an avatar of battle.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Full-Round Action">You can take a full-attack action and move up to your speed (you can move before or after the attacks).</Pair>
<Pair title="Passive Ability"><p>Whenever you score a critical hit, you can ignore any DR the target might possess. You gain a +4 insight bonus to your AC for the purpose of confirming critical hits against you.</p>
<p>When you are below 0 hit points, you do not die until your negative total is in excess of twice your Constitution score.</p>
</Pair>
</Ability>
</>};
const _bones = {hasJL:true,title: "Bones", jsx: <><div className="jumpList" id="mystery-bones-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-bones-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-bones-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-bones-bones">Bones</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 46</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/norgorber">Norgorber</Link>, <Link to="/faith/pharasma">Pharasma</Link>, <Link to="/faith/urgathoa">Urgathoa</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/disguise">Disguise</Link> (CHA), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/cause_fear">Cause fear</Link></Pair>
<Pair plain title="4th"><Link to="/spell/false_life">False life</Link></Pair>
<Pair plain title="6th"><Link to="/spell/animate_dead">Animate dead</Link></Pair>
<Pair plain title="8th"><Link to="/spell/fear">Fear</Link></Pair>
<Pair plain title="10th"><Link to="/spell/slay_living">Slay living</Link></Pair>
<Pair plain title="12th"><Link to="/spell/circle_of_death">Circle of death</Link></Pair>
<Pair plain title="14th"><Link to="/spell/control_undead">Control undead</Link></Pair>
<Pair plain title="16th"><Link to="/spell/horrid_wilting">Horrid wilting</Link></Pair>
<Pair plain title="18th"><Link to="/spell/wail_of_the_banshee">Wail of the banshee</Link></Pair>
</Ability>
<h3 id="mystery-bones-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Bones mystery can choose from any of the following revelations.</p>
<Ability id="armor-of-bones-su" icon={["def"]}>
<Pair single id="armor-of-bones-su">Armor of Bones (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can conjure armor made of bones that grants you a +4 armor bonus.</Pair>
<Pair title="At 7th Level">The armor's bonus becomes +6.</Pair>
<Pair title="At 11th Level">The armor's bonus increases to +8.</Pair>
<Pair title="At 13th Level">This armor grants you DR 5/bludgeoning.</Pair>
<Pair title="At 15th Level">The armor's bonus becomes +10.</Pair>
<Pair title="At 19th Level">The armor's bonus increases to +12.</Pair>
</Ability>
<Ability id="bleeding-wounds-su" icon={["lower"]}>
<Pair single id="bleeding-wounds-su">Bleeding Wounds (Su)</Pair>
<Pair title="Ability">Whenever a creature takes damage from one of your spells or effects that causes negative energy damage (such as <Link to="/spell/inflict_light_wounds">inflict light wounds</Link> or the <em>death's touch</em> revelation), it begins to <Link to="/rule/bleed">bleed</Link>, taking an amount of damage each round equal to 1 + <Link to="/misc/one_fifth">one-fifth</Link> of your oracle level.</Pair>
<Pair title="Special">The bleeding can be stopped by a DC 15 Heal check or any effect that heals damage.</Pair>
</Ability>
<Ability id="deaths-touch-su" icon={["touch","aid","protect"]}>
<Pair single id="deaths-touch-su">Death's Touch (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability"><p>You can cause terrible wounds to appear on a creature with a melee touch attack. This attack deals 1d6 points of negative energy damage plus a number of points equal to <Link to="/misc/half">half</Link> of your oracle level.</p>
<p>If used against an undead creature, it heals damage and grants a +2 channel resistance for 1 minute.</p>
</Pair>
</Ability>
<Ability id="near-death-su" icon={["def"]}>
<Pair single id="near-death-su">Near Death (Su)</Pair>
<Pair title="Passive Ability">You gain a +2 insight bonus on saves against diseases, mind-affecting effects, and poisons.</Pair>
<Pair title="At 7th Level">This bonus also applies on saves against death effects, sleep effects, and stunning.</Pair>
<Pair title="At 11th Level">The bonus increases to +4.</Pair>
</Ability>
<Ability id="raise-the-dead-su" icon={["magic"]}>
<Pair single id="raise-the-dead-su">Raise the Dead (Su)</Pair>
<Pair title="Standard Action">Once per day, you can summon a single <Link to="/template/skeleton">skeleton</Link> or <Link to="/template/zombie">zombie</Link> to serve you. The undead creature has a number of Hit Dice equal to your oracle level. It remains for a number of rounds equal to your Charisma modifier.</Pair>
<Pair title="At 7th Level">You can summon a <em>bloody skeleton</em> or <em>fast zombie.</em></Pair>
<Pair title="At 10th Level">You can use this ability twice a day.</Pair>
<Pair title="At 15th Level">You can summon an <Link to="/template/advanced">advanced</Link> skeleton or zombie.</Pair>
</Ability>
<Ability id="resist-life-su" icon={["power","down","def"]}>
<Pair single id="resist-life-su">Resist Life (Su)</Pair>
<Pair title="Passive Ability">You are treated as an undead creature when you are targeted by positive or negative energy. You are not subject to <Link to="/feat/turn_undead">Turn Undead</Link> or <Link to="/feat/command_undead">Command Undead</Link> (or any other effect that specifically targets undead), unless you are actually an undead creature.</Pair>
<Pair title="At 7th Level">You receive channel resistance +2.</Pair>
<Pair title="At 11th Level">This bonus becomes +4.</Pair>
<Pair title="At 15th Level">This bonus increases to +6.</Pair>
</Ability>
<Ability id="soul-siphon-su" icon={["zap","aid"]}>
<Pair single id="soul-siphon-su">Soul Siphon (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability"><p>As a ranged touch attack, you can unleash a ray that causes a target to gain one <Link to="/rule/negative_level">negative level</Link>. The ray has a range of 30 feet. This negative level lasts for a number of minutes equal to your Charisma modifier.</p>
<p>Whenever this ability gives a target a negative level, you heal a number of hit points equal to your oracle level.</p>
</Pair>
</Ability>
<Ability id="spirit-walk-su" icon={["power","def"]}>
<Pair single id="spirit-walk-su">Spirit Walk (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Standard Action">Once per day, you can become incorporeal and invisible. While in this form, you can move in any direction and through any object (except for those made of force). You can take no action other than to move while in this form. You remain in this form for a number of rounds equal to your oracle level, but you can end this effect prematurely with a <strong className="hl">standard action</strong>.</Pair>
<Pair title="At 15th Level">You can do this twice a day.</Pair>
</Ability>
<Ability id="undead-servitude-su" icon={["power"]}>
<Pair single id="undead-servitude-su">Undead Servitude (Su)</Pair>
<Pair title="Ability">You gain Command Undead as a bonus feat. You can <Link to="/ability/channel_negative_energy">channel negative energy</Link> (as an evil cleric) a number of times per day equal to 3 + your Charisma modifier, but only to use Command Undead.</Pair>
<Pair title="Special">You can take other feats to add to this ability, such as <Link to="/feat/improved_channel">Improved Channel</Link>, but not feats that alter this ability, such as <Link to="/feat/alignment_channel">Alignment Channel</Link>.</Pair>
</Ability>
<Ability id="voice-of-the-grave-su" icon={["magic"]}>
<Pair single id="voice-of-the-grave-su">Voice of the Grave (Su)</Pair>
<Pair title="Usage">1 round/day per oracle level; these rounds need not be consecutive</Pair>
<Pair title="Ability">You can <Link to="/spell/speak_with_dead">speak with dead</Link>, as per the spell.</Pair>
<Pair title="At 5th Level">The dead creature you question takes -2 penalty on its Will save to resist this effect.</Pair>
<Pair title="At 10th Level">The penalty becomes -4.</Pair>
<Pair title="At 15th Level">The penalty increases to -6.</Pair>
<Pair title="At 20th Level">The penalty becomes -8.</Pair>
</Ability>
<h3 id="mystery-bones-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["magic","def"]}>
<Pair single id="final-revelation" flavor="You become a master of death.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Free Action">Once per round, you can cast <Link to="/spell/bleed">bleed</Link> or <Link to="/spell/stabilize">stabilize</Link>.</Pair>
<Pair title="Passive Ability">If you are brought to below 0 hit points, you automatically stabilize.</Pair>
<Pair title="Ability">You can cast <em>animate dead</em> at will without paying a material component cost (although you are still subject to the usual Hit Die control limit).</Pair>
<Pair title="Ability">Once per day, you can cast <Link to="/spell/power_word_kill">power word kill</Link>, but the spell can target a creature with 150 hit points or less.</Pair>
</Ability>
</>};
const _dark_tapestry = {hasJL:true,title: "Dark Tapestry", jsx: <><div className="jumpList" id="mystery-dark_tapestry-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-dark_tapestry-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-dark_tapestry-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-dark_tapestry-dark-tapestry">Dark Tapestry</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 54</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/lamashtu">Lamashtu</Link>, <Link to="/faith/norgorber">Norgorber</Link>, <Link to="/faith/zon_kuthon">Zon-Kuthon</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/disguise">Disguise</Link> (CHA), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/entropic_shield">Entropic shield</Link></Pair>
<Pair plain title="4th"><Link to="/spell/dust_of_twilight">Dust of twilight</Link></Pair>
<Pair plain title="6th"><Link to="/spell/tongues">Tongues</Link></Pair>
<Pair plain title="8th"><Link to="/spell/black_tentacles">Black tentacles</Link></Pair>
<Pair plain title="10th"><Link to="/spell/feeblemind">Feeblemind</Link></Pair>
<Pair plain title="12th"><Link to="/spell/planar_binding">Planar binding</Link></Pair>
<Pair plain title="14th"><Link to="/spell/insanity">Insanity</Link></Pair>
<Pair plain title="16th"><Link to="/spell/reverse_gravity">Reverse gravity</Link></Pair>
<Pair plain title="18th"><Link to="/spell/interplanetary_teleport">Interplanetary teleport</Link></Pair>
</Ability>
<h3 id="mystery-dark_tapestry-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Dark Tapestry mystery can choose from any of the following revelations.</p>
<Ability id="brain-drain-su" icon={["magic"]}>
<Pair single id="brain-drain-su">Brain Drain (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action"><p>You can violently probe the mind of a single intelligent enemy within 100 feet. The target receives a Will save to negate the effect and immediately knows the source of this harmful mental prying. Those who fail this save are wracked with pain, taking 1d4 points of damage for every oracle level you possess.</p>
<p>After successfully attacking with this ability, you may use a <strong className="hl">full-round action</strong> to sort through the jumble of stolen thoughts and memories to make a single <Link to="/skill/knowledge">Knowledge</Link> check using the victim's skill bonus.</p>
</Pair>
<Pair title="Special">The randomly stolen thoughts remain in your mind for a number of rounds equal to your Charisma modifier. Treat the knowledge gained as if you had used <Link to="/spell/detect_thoughts">detect thoughts</Link>. This is a mind-affecting effect.</Pair>
</Ability>
<Ability id="cloak-of-darkness-su" icon={["def"]}>
<Pair single id="cloak-of-darkness-su">Cloak of Darkness (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You conjure a cloak of shadowy darkness that grants you a +4 armor bonus and a +2 circumstance bonus on <Link to="/skill/stealth">Stealth</Link> checks.</Pair>
<Pair title="At 7th Level">These bonuses become +6 and +4, respectively.</Pair>
<Pair title="At 11th Level">These bonuses become +8 and +6, respectively.</Pair>
<Pair title="At 15th Level">These bonuses become +10 and +8, respectively.</Pair>
<Pair title="At 19th Level">These bonuses become +12 and +10, respectively.</Pair>
</Ability>
<Ability id="dweller-in-darkness-sp" icon={["magic"]}>
<Pair single id="dweller-in-darkness-sp">Dweller in Darkness (Sp)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you cast your psyche into the void of space to attract the attention of a terrible otherworldly being. The <em>dweller in darkness</em> behaves in all ways as if you had cast <Link to="/spell/phantasmal_killer">phantasmal killer</Link>.</Pair>
<Pair title="At 17th Level">The <em>dweller in darkness</em> can be perceived by more than one creature, as if you had cast <Link to="/spell/weird">weird</Link>.</Pair>
</Ability>
<Ability id="gift-of-madness-su" icon={["lower"]}>
<Pair single id="gift-of-madness-su">Gift of Madness (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">You tap into the unthinkable void between the stars and cause a single living creature within 30 feet to become <Link to="/misc/confused">confused</Link> for 1 round. A successful Will save negates the effect.</Pair>
<Pair title="At 7th Level">The confusion lasts for a number of rounds equal to your oracle level.</Pair>
<Pair title="Special">This is a mind-affecting compulsion effect.</Pair>
</Ability>
<Ability id="interstellar-void-su" icon={["magic","lower"]}>
<Pair single id="interstellar-void-su" flavor="You call upon the frigid depths of outer space to bring a terrible chill to your enemies.">Interstellar Void (Su)</Pair>
<Pair title="Usage">Once per day.</Pair>
<Pair title="Standard Action">One target within 30 feet is cloaked in the void and takes 1d6 points of cold damage for every oracle level you possess. A successful Fortitude save halves this damage.</Pair>
<Pair title="At 10th Level">You can use this ability twice a day, and the interstellar void is so extreme that a creature that fails its save is <Link to="/misc/fatigued">fatigued</Link>.</Pair>
<Pair title="At 15th Level">A creature that fail its save is <Link to="/misc/exhausted">exhausted</Link> and <Link to="/misc/stunned">stunned</Link> for 1 round.</Pair>
</Ability>
<Ability id="many-forms-su" icon={["magic"]}>
<Pair single id="many-forms-su">Many Forms (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Standard Action">You can assume the form of a Small or Medium humanoid, as the <Link to="/spell/alter_self">alter self</Link> spell.</Pair>
<Pair title="At 7th Level">You can assume the form of a Small or Medium animal, as <Link to="/spell/beast_shape_i">beast shape I</Link>.</Pair>
<Pair title="At 11th Level">You can assume the form of a Small or Medium magical beast, as <Link to="/spell/beast_shape_iii">beast shape III</Link>.</Pair>
<Pair title="At 15th Level">You can assume a variety of forms, as <Link to="/spell/greater_polymorph">greater polymorph</Link>.</Pair>
</Ability>
<Ability id="pierce-the-veil-su" icon={["power"]}>
<Pair single id="pierce-the-veil-su" flavor="Your bond with the alien denizens of the Dark Tapestry allows you to see in even the deepest darkness.">Pierce the Veil (Su)</Pair>
<Pair title="Ability">You gain darkvision 60 feet.</Pair>
<Pair title="At 11th Level">You can see perfectly in darkness of any kind, even in absolute darkness or the darkness created by a <Link to="/spell/deeper_darkness">deeper darkness</Link> spell.</Pair>
</Ability>
<Ability id="read-the-tapestry-sp" icon={["magic"]}>
<Pair single id="read-the-tapestry-sp">Read the Tapestry (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">Once per day, you can spend 10 minutes meditating on the mysteries of the Dark Tapestry to send your mind to another plane and communicate with the strange or alien beings there. This functions as the <Link to="/spell/contact_other_plane">contact other plane</Link> spell.</Pair>
</Ability>
<Ability id="touch-of-the-void-su" icon={["touch"]}>
<Pair single id="touch-of-the-void-su">Touch of the Void (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that deals an amount of cold damage equal to 1d6 + <Link to="/misc/half">half</Link> of your oracle level.</Pair>
<Pair title="At 7th Level">The touched creature must also make a Fortitude saving throw or be <Link to="/misc/fatigued">fatigued</Link> for a number of rounds equal to <Link to="/misc/half">half</Link> your oracle level. This has no effect on a creature that is already fatigued.</Pair>
</Ability>
<Ability id="wings-of-darkness-su" icon={["power"]}>
<Pair single id="wings-of-darkness-su">Wings of Darkness (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Swift Action">You can manifest a set of translucent, inky wings that grant you a fly speed of 60 feet with good maneuverability.</Pair>
<Pair title="At 11th Level">You can use these wings to fly as if with <Link to="/spell/overland_flight">overland flight</Link> once per day. Used in this way, the ability lasts for up to 1 hour per level, and counts as your total use of this ability for the day.</Pair>
</Ability>
<h3 id="mystery-dark_tapestry-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","magic"]}>
<Pair single id="final-revelation" flavor="You become a truly alien and unnatural creature.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You gain damage reduction 5/- and immunity to acid, critical hits, and sneak attacks.</Pair>
<Pair title="Ability">Once per day, you can cast <Link to="/spell/shapechange">shapechange</Link> as a spell-like ability without requiring a material component.</Pair>
</Ability>
</>};
const _dragon = {hasJL:true,title: "Dragon", jsx: <><div className="jumpList" id="mystery-dragon-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-dragon-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-dragon-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-dragon-dragon">Dragon</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_dragons">Legacy of Dragons pg. 8</Link></p>
<p>Oracles who draw their power from the mysterious and primal might of dragons are usually solitary folk. They are deep thinkers and often quick of wit, but prideful and equally quick-tempered.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/dahak">Dahak</Link>, <Link to="/faith/general_susumu">General Susumu</Link>, <Link to="/faith/nalinivati">Nalinivati</Link>, <Link to="/faith/ragadahn">Ragadahn</Link>, <Link to="/faith/shizuru">Shizuru</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/fly">Fly</Link> (DEX), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/perception">Perception</Link> (WIS), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT)</Pair>
<Pair title="Special">The oracle can take ranks in Fly even if she does not have a method of flying under her own power.</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/cause_fear">Cause fear</Link></Pair>
<Pair plain title="4th"><Link to="/spell/resist_energy">Resist energy</Link></Pair>
<Pair plain title="6th"><Link to="/spell/fly">Fly</Link></Pair>
<Pair plain title="8th"><Link to="/spell/fear">Fear</Link></Pair>
<Pair plain title="10th"><Link to="/spell/spell_resistance">Spell resistance</Link></Pair>
<Pair plain title="12th"><Link to="/spell/antimagic_field">Antimagic field</Link></Pair>
<Pair plain title="14th"><Link to="/spell/true_seeing">True seeing</Link></Pair>
<Pair plain title="16th"><Link to="/spell/form_of_the_dragon_iii">Form of the dragon III</Link></Pair>
<Pair plain title="18th"><Link to="/spell/overwhelming_presence">Overwhelming presence</Link></Pair>
</Ability>
<Ability id="energy-type" icon={["warning"]}>
<Pair single id="energy-type">Energy Type</Pair>
<Pair title="Choice">Upon selecting this mystery, the oracle must select an energy type (acid, cold, electricity, or fire) to be her associated element, which impacts several revelations.</Pair>
</Ability>
<h3 id="mystery-dragon-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Dragon mystery can choose from any of the following revelations.</p>
<Ability id="breath-weapon-su" icon={["cone","line"]}>
<Pair single id="breath-weapon-su" flavor="The primal power of dragonkind seethes within you.">Breath Weapon (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">You gain a <Link to="/umr/breath_weapon">breath weapon</Link>. This breath weapon deals 1d6 points of damage of your energy type per 2 oracle levels you have (minimum 1d6; Reflex half). The shape of the breath weapon is either a 30-foot cone or a 60-foot line, selected when choosing this revelation.</Pair>
</Ability>
<Ability id="draconic-resistance-ex" icon={["def"]}>
<Pair single id="draconic-resistance-ex" flavor="Like the great dragons, you are not easily harmed by common means of attack.">Draconic Resistance (Ex)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resistance">resistance</Link> 5 against your chosen energy type and a +1 natural armor bonus.</Pair>
<Pair title="At 9th Level">Your energy resistance increases to 10 and your natural armor bonus increases to +2.</Pair>
<Pair title="At 15th Level">Your energy resistance increases to 20 and your natural armor bonus increases to +4</Pair>
</Ability>
<Ability id="dragon-magic-sp" icon={["learn"]}>
<Pair single id="dragon-magic-sp" flavor="Your draconic power grants you a limited form of access to arcane magic.">Dragon Magic (Sp)</Pair>
<Pair title="Ability">Select one spell from the <Link to="/main/spells_sorcerer">sorcerer</Link>/<Link to="/main/spells_wizard">wizard</Link> spell list that is 2 levels lower than the highest-level spell you can cast, or two spells that are both at least 3 levels lower. You can cast each of the selected spells once per day as a spell-like ability.</Pair>
<Pair title="At 11th Level">You can cast each selected spell twice per day.</Pair>
</Ability>
<Ability id="dragon-senses-ex" icon={["power"]}>
<Pair single id="dragon-senses-ex" flavor="Your senses take on a keen draconic edge.">Dragon Senses (Ex)</Pair>
<Pair title="Ability">You gain either darkvision with a range of 60 feet or low-light vision.</Pair>
<Pair title="At 5th Level">You can select darkvision with a range of 60 feet or low-light vision if you do not yet have both, or you can add 60 feet to the range of your darkvision.</Pair>
<Pair title="At 11th Level">You gain <Link to="/umr/blindsense">blindsense</Link> with a range of 30 feet. If you already have blindsense, you instead increase its range by 30 feet.</Pair>
<Pair title="At 15th Level">You gain either the <Link to="/umr/scent">scent</Link> ability or a +4 bonus on <Link to="/skill/perception">Perception</Link> checks.</Pair>
</Ability>
<Ability id="form-of-the-dragon-su" icon={["magic"]}>
<Pair single id="form-of-the-dragon-su" flavor="Your kinship with dragonkind allows you to take on the form of a dragon.">Form of the Dragon (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Standard Action">You can assume the form of a Medium dragon, as per <Link to="/spell/form_of_the_dragon_i">form of the dragon I</Link>. You can use this ability once per day, but the duration is 10 minutes per oracle level.</Pair>
<Pair title="At 15th Level">You can assume the form of a Large dragon, as per <Link to="/spell/form_of_the_dragon_ii">form of the dragon II</Link>. If you choose to have this ability function as per <em>form of the dragon I,</em> the duration is instead 1 hour per oracle level.</Pair>
<Pair title="At 19th Level">You can assume the form of a Huge dragon, as per <em>form of the dragon III.</em></Pair>
<Pair title="Special">Rather than <em>form of the dragon</em> spells, you can choose for this revelation to act as <Link to="/spell/form_of_the_alien_dragon_1">form of the alien dragon</Link> or <Link to="/spell/form_of_the_exotic_dragon_1">form of the exotic dragon</Link>. This choice must be made when you first gain this revelation, and cannot be changed.</Pair>
</Ability>
<Ability id="presence-of-dragons-su" icon={["aura"]}>
<Pair single id="presence-of-dragons-su" flavor="Those who would oppose you must overcome their fear of dragons or be struck with terror at your draconic majesty.">Presence of Dragons (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">You can manifest an aura of draconic might around yourself. Enemies within 30 feet who can see you when you activate this ability must attempt a Will save. Success means that the creature is immune to this ability for the following 24 hours. On a failed save, the opponent is <Link to="/misc/shaken">shaken</Link> for 2d6 rounds.</Pair>
<Pair title="Special">This is a mind-affecting fear effect.</Pair>
</Ability>
<Ability id="scaled-toughness-su" icon={["def"]}>
<Pair single id="scaled-toughness-su" flavor="You can manifest the scaly toughness of dragonkind.">Scaled Toughness (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Swift Action">Once per day, you can harden your skin, giving it a scaly appearance and granting you DR 10/magic. During this time, you are also immune to paralysis and sleep effects. This effect lasts for a number of rounds equal to your oracle level.</Pair>
<Pair title="At 13th Level">You can use this ability twice per day.</Pair>
</Ability>
<Ability id="tail-swipe-ex" icon={["power","melee"]}>
<Pair single id="tail-swipe-ex" flavor="You express your wrath through sweeps of a wicked tail.">Tail Swipe (Ex)</Pair>
<Pair title="Ability">You can grow a scaly tail. This tail can be used only to make attacks of opportunity, but it allows you to make one additional attack of opportunity each round. This tail attack deals an amount of bludgeoning damage equal to 1d8 (1d6 if you are Small) + your Strength modifier.</Pair>
<Pair title="At 10th Level">You can attempt a free <Link to="/rule/trip">trip</Link> combat maneuver check against any creature damaged by your tail attack. This does not provoke an attack of opportunity.</Pair>
</Ability>
<Ability id="talons-of-the-dragon-su" icon={["melee"]}>
<Pair single id="talons-of-the-dragon-su" flavor="You fight with the fearsome talons of dragonkind.">Talons of the Dragon (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier rounds/day; these rounds need not be consecutive</Pair>
<Pair title="Free Action">You can grow claws. These claws are treated as <Link to="/rule/natural_weapons">natural weapons</Link>, allowing you to perform two claw attacks as a full attack action using your full base attack bonus. Each of these attacks deals an amount of slashing damage equal to 1d4 (1d3 if you are Small) + your Strength modifier.</Pair>
<Pair title="At 5th Level">These claws are considered magic weapons for the purpose of overcoming DR.</Pair>
<Pair title="At 7th Level">The damage die increases <Link to="/misc/by_one_step">by one step</Link>, to deal an amount of slashing damage equal to 1d6 (1d4 if you are Small) + your Strength modifier.</Pair>
<Pair title="At 11th Level">These claws deal an additional 1d6 points of damage of your chosen energy type on a successful hit.</Pair>
</Ability>
<Ability id="wings-of-the-dragon-su" icon={["power"]}>
<Pair single id="wings-of-the-dragon-su" flavor="Like the great dragons, you can take to the skies and terrorize opponents from above.">Wings of the Dragon (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Swift Action">You can manifest leathery dragon wings that grant you a fly speed of 60 feet (clumsy maneuverability). You can use these wings for 1 minute per day for each oracle level you have. This duration does not need to be consecutive, but it must be spent in 1-minute increments.</Pair>
<Pair title="At 10th Level">Your maneuverability increases to poor.</Pair>
<Pair title="At 11th Level">You can use these wings for 10 minutes per day for each oracle level you have.</Pair>
<Pair title="At 15th Level">You can use the wings indefinitely.</Pair>
</Ability>
<h3 id="mystery-dragon-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","power","boost"]}>
<Pair single id="final-revelation" flavor="Your draconic destiny unfolds.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You gain immunity to paralysis, sleep, and damage of your energy type. You count as a dragon for the purposes of spells and magical effects.</Pair>
<Pair title="Special">If you have the <em>breath weapon</em> revelation, you can use your breath weapon an unlimited number of times per day, though no more often than once every 1d4+1 rounds.</Pair>
</Ability>
</>};
const _elemental = {hasJL:true,title: "Elemental", jsx: <><div className="jumpList" id="mystery-elemental-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-elemental-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-elemental-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-elemental-elemental">Elemental</h2>
<p><strong>Sources</strong> <Link to="/source/elemental_masters_handbook">Elemental Master's Handbook pg. 28</Link></p>
<p>Elemental oracles gain their powers from forces that balance or blend elements together.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/main/faiths_pantheons">Elemental Lords</Link>, <Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/nethys">Nethys</Link>, <Link to="/faith/yamatsumi">Yamatsumi</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/acrobatics">Acrobatics</Link> (DEX), <Link to="/skill/climb">Climb</Link> (STR), <Link to="/skill/stealth">Stealth</Link> (DEX), <Link to="/skill/swim">Swim</Link> (STR)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/endure_elements">Endure elements</Link></Pair>
<Pair plain title="4th"><Link to="/spell/resist_energy">Resist energy</Link></Pair>
<Pair plain title="6th"><Link to="/spell/elemental_aura">Elemental aura</Link></Pair>
<Pair plain title="8th"><Link to="/spell/elemental_body_i">Elemental body I</Link></Pair>
<Pair plain title="10th"><Link to="/spell/elemental_body_ii">Elemental body II</Link></Pair>
<Pair plain title="12th"><Link to="/spell/elemental_body_iii">Elemental body III</Link></Pair>
<Pair plain title="14th"><Link to="/spell/elemental_body_iv">Elemental body IV</Link></Pair>
<Pair plain title="16th"><Link to="/spell/create_demiplane">Create demiplane</Link></Pair>
<Pair plain title="18th"><Link to="/spell/elemental_swarm">Elemental swarm</Link></Pair>
</Ability>
<h3 id="mystery-elemental-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Elemental mystery can choose from any of the following revelations.</p>
<Ability id="dance-of-whirling-water-ex" icon={["boost","power"]}>
<Pair single id="dance-of-whirling-water-ex" flavor="You dance through the battlefield with all the grace and power of the waves, sweeping up enemies and tossing them away with the powers of air and water entwined.">Dance of Whirling Water (Ex)</Pair>
<Pair title="Ability">Whenever you succeed at an <Link to="/skill/acrobatics">Acrobatics</Link> check to move through an enemy's square, you gain a competence bonus equal to half your oracle level (minimum +1) on <Link to="/rule/trip">trip</Link> combat maneuvers against that creature until the start of your next turn.</Pair>
<Pair title="At 11th Level">You gain <Link to="/feat/whirlwind_attack">Whirlwind Attack</Link> as a bonus feat, and you can make <Link to="/rule/bull_rush">bull rush</Link> combat maneuvers in place of any of the attacks granted by Whirlwind Attack; you cannot move with enemies bull rushed this way.</Pair>
</Ability>
<Ability id="desert-mirage-su" icon={["def","boost"]}>
<Pair single id="desert-mirage-su" flavor="Air and fire shroud you from your enemies' vision and superheat your strikes in combat.">Desert Mirage (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Swift Action">You can surround yourself with heated air, gaining <Link to="/rule/concealment">concealment</Link> (as per the <Link to="/spell/blur">blur</Link> spell).</Pair>
<Pair title="At 7th Level">While you are using this ability, your melee attacks each deal an additional 2 points of fire damage.</Pair>
</Ability>
<Ability id="elemental-aegis-su" icon={["def"]}>
<Pair single id="elemental-aegis-su">Elemental Aegis (Su)</Pair>
<Pair title="Choice">When you take this revelation, choose one element: air, earth, fire, or water.</Pair>
<Pair title="Ability">You can conjure an enveloping, protective force made of this element that grants you a +4 armor bonus to AC (this manifests as a solid rush of air over your body, rocky plates covering your skin, and the like).</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="At 7th Level">The AC bonus becomes +6.</Pair>
<Pair title="At 11th Level">The AC bonus increases to +8.</Pair>
<Pair title="At 13th Level">At 13th level, you receive an additional boon depending on the element you chose. If you chose air, you gain a +2 bonus on Reflex saving throws. If you chose earth, you gain a +2 bonus to CMD. If you chose fire, you gain fire <Link to="/umr/resistance">resistance</Link> 2 (this stacks with any other fire resistance you have). If you chose water, you gain a +4 bonus on <Link to="/skill/swim">Swim</Link> checks.</Pair>
<Pair title="At 15th Level">The AC bonus becomes +10.</Pair>
<Pair title="At 19th Level">The AC bonus increases to +12.</Pair>
</Ability>
<Ability id="elemental-allies-su" icon={["boost"]}>
<Pair single id="elemental-allies-su" flavor="The beings tied to the fundamental elements can hear your calls plainly when you seek aid from them.">Elemental Allies (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day per oracle level</Pair>
<Pair title="Ability">When casting <Link to="/spell/summon_monster">summon monster</Link> spells to summon elementals with the air, earth, fire, or water subtype, you can cast the spell as a <strong className="hl">standard action</strong> instead of a casting time of 1 round.</Pair>
</Ability>
<Ability id="elemental-channeling-su" icon={["power"]}>
<Pair single id="elemental-channeling-su" flavor="You can heal and harm elemental beings.">Elemental Channeling (Su)</Pair>
<Pair title="Ability">You gain <Link to="/feat/elemental_channel">Elemental Channel</Link> (your choice of air, earth, fire, or water) as a bonus feat. You gain the cleric's <Link to="/ability/channel_energy">channel energy</Link> ability, as a cleric of your oracle level, but only to use Elemental Channel. The DC for this effect is 10 + half your oracle level + your Charisma modifier.</Pair>
<Pair title="At 5th Level">You gain Elemental Channel with one of the remaining elemental subtypes as a bonus feat.</Pair>
<Pair title="At 10th Level">You gain Elemental Channel with one of the remaining elemental subtypes as a bonus feat.</Pair>
<Pair title="At 15th Level">You gain Elemental Channel with the last remaining elemental subtype as a bonus feat.</Pair>
<Pair title="Special">You can take other feats to add to this ability, such as <Link to="/feat/improved_channel">Improved Channel</Link>, but not feats that alter this ability, such as <Link to="/feat/alignment_channel">Alignment Channel</Link>. This revelation's effects do not stack with levels in other classes that grant the <em>channel energy</em> ability.</Pair>
</Ability>
<Ability id="elemental-resistance-ex" icon={["def"]}>
<Pair single id="elemental-resistance-ex" flavor="The forces of the Elemental Planes envelop and inure your flesh against hostile energy.">Elemental Resistance (Ex)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resistance">resistance</Link> 2 to acid, cold, electricity, and fire (this stacks with any other resistance you have of that type).</Pair>
<Pair title="At 7th Level">This resistance increases to 5.</Pair>
<Pair title="At 11th Level">The resistance becomes 10.</Pair>
<Pair title="At 17th Level">The resistance increases to 20.</Pair>
</Ability>
<Ability id="flowing-step-ex-or-su" icon={["boost"]}>
<Pair single id="flowing-step-ex-or-su" flavor="Fire's hunger and water's flow grant you swiftness and elegance, and you move with breathtaking purpose and grace.">Flowing Step (Ex or Su)</Pair>
<Pair title="Prerequisites">Cannot have the <Link to="/oraclecurse/lame">lame</Link> oracle curse.</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can increase your base speed by 10 feet.</Pair>
<Pair title="At 7th Level">While using this ability, you can use <Link to="/skill/acrobatics">Acrobatics</Link> to move at full speed through threatened squares or other creatures' squares without increasing the DC by 10.</Pair>
<Pair title="At 11th Level">While using this ability, you can walk on liquid as if using <Link to="/spell/water_walk">water walk</Link>, and you are immune to damage caused by proximity to (but not immersion in) lava, magma, and similarly heated stone.</Pair>
</Ability>
<Ability id="reforged-arms-su" icon={["boost"]}>
<Pair single id="reforged-arms-su" flavor="The forge's fire turns earthen ore into useful metal, and you can hone weapons in the same way.">Reforged Arms (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can touch a metal or stone weapon and transform it into a <Link to="/rule/masterwork_w">masterwork</Link> equivalent if it is not already a masterwork or magical weapon.</Pair>
<Pair title="At 3rd Level">You can also have the weapon act as if it were made of alchemical silver or cold iron (your choice when you activate this ability) for the purpose of bypassing damage reduction.</Pair>
<Pair title="At 7th Level">The weapon gains a +1 enhancement bonus, though this bonus does not stack with any enhancement bonus the weapon already has.</Pair>
<Pair title="At 11th Level">You can have the weapon act as if it were made of <Link to="/eq-material/adamantine">adamantine</Link> rather than of alchemical silver or cold iron.</Pair>
<Pair title="At 15th Level">The enhancement bonus becomes +2.</Pair>
<Pair title="At 19th Level">The enhancement bonus increases to +3.</Pair>
<Pair title="Special">This effect lasts for 1 minute per oracle level.</Pair>
</Ability>
<Ability id="roiling-soil-su" icon={["aura","lower"]}>
<Pair single id="roiling-soil-su" flavor="Combining your mastery of earth and water, you shape the battlefield in your favor, bending the terrain to benefit you and your allies and hinder any who might oppose you.">Roiling Soil (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability"><p>The ground within 5 feet per 2 oracle levels you have shifts and rolls unpredictably; if you use this ability underwater, the surrounding waters churn. This area moves with you, and you and your allies are unaffected by the roiling terrain.</p>
<p>Other creatures can move within the area at half speed with a successful DC 10 <Link to="/skill/acrobatics">Acrobatics</Link> check. Failure means they stop moving for the round, while failure by 5 or more causes them to fall <Link to="/rule/prone">prone</Link>; if underwater, creatures gain the effects of being <Link to="/rule/off_balance">off-balance</Link> instead of falling prone.</p>
<p>This effect lasts a number of rounds equal to your oracle level.</p>
</Pair>
</Ability>
<Ability id="sweeping-impact-ex" icon={["melee","boost"]}>
<Pair single id="sweeping-impact-ex" flavor="You can shake the earth and buffet foes with the roaring force of wind you draw from the Elemental Plane of Air.">Sweeping Impact (Ex)</Pair>
<Pair title="Ability">When performing a <Link to="/rule/bull_rush">bull rush</Link> as part of a <Link to="/rule/charge">charge</Link>, if you push the target at least 5 feet, you can attempt a <Link to="/rule/trip">trip</Link> combat maneuver against that creature as a <strong className="hl">free action</strong>. You are not tripped if you fail this check by 10 or more.</Pair>
<Pair title="At 7th Level">You can bull rush or trip creatures two size categories larger than you.</Pair>
<Pair title="At 11th Level">You can bull rush or trip creatures three size categories larger than you.</Pair>
<Pair title="At 15th Level">You can bull rush or trip creatures four size categories larger than you.</Pair>
<Pair title="At 19th Level">You can bull rush or trip creatures five size categories larger than you.</Pair>
</Ability>
<h3 id="mystery-elemental-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","def"]}>
<Pair single id="final-revelation" flavor="Your body undergoes an internal elemental shift, and you become a living conduit of the Elemental Planes.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">Your external appearance remains the same, although you may take on certain cosmetic elemental traits (such as smoldering hair or pebble-like skin). You become immune to critical hits and <Link to="/misc/precision_damage">precision damage</Link> such as from sneak attacks. You no longer need to breathe, eat, or sleep.</Pair>
</Ability>
</>};
const _flame = {hasJL:true,title: "Flame", jsx: <><div className="jumpList" id="mystery-flame-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-flame-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-flame-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-flame-flame">Flame</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 47</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/asmodeus">Asmodeus</Link>, <Link to="/faith/sarenrae">Sarenrae</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/acrobatics">Acrobatics</Link> (DEX), <Link to="/skill/climb">Climb</Link> (STR), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/perform">Perform</Link> (CHA)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/burning_hands">Burning hands</Link></Pair>
<Pair plain title="4th"><Link to="/spell/resist_energy">Resist energy</Link></Pair>
<Pair plain title="6th"><Link to="/spell/fireball">Fireball</Link></Pair>
<Pair plain title="8th"><Link to="/spell/wall_of_fire">Wall of fire</Link></Pair>
<Pair plain title="10th"><Link to="/spell/summon_monster_v">Summon monster V</Link> (fire elementals only)</Pair>
<Pair plain title="12th"><Link to="/spell/fire_seeds">Fire seeds</Link></Pair>
<Pair plain title="14th"><Link to="/spell/fire_storm">Fire storm</Link></Pair>
<Pair plain title="16th"><Link to="/spell/incendiary_cloud">Incendiary cloud</Link></Pair>
<Pair plain title="18th"><Link to="/spell/fiery_body">Fiery body</Link></Pair>
</Ability>
<h3 id="mystery-flame-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Flame mystery can choose from any of the following revelations.</p>
<Ability id="burning-magic-su" icon={["boost"]}>
<Pair single id="burning-magic-su">Burning Magic (Su)</Pair>
<Pair title="Ability"><p>Whenever a creature fails a saving throw and takes fire damage from one of your spells, it <Link to="/rule/catches_on_fire">catches on fire</Link>. This fire deals 1 point of fire damage per spell level at the beginning of the burning creature's turn.</p>
<p>The fire lasts for 1d4 rounds, but it can be extinguished as a <strong className="hl">move action</strong> if the creature succeeds at a Reflex save (using the spell's DC). Dousing the creature with water as a <strong className="hl">standard action</strong> grants a +2 bonus on this save, while immersing the creature in water automatically extinguishes the fire.</p>
</Pair>
<Pair title="Special">Spells that do not grant a save do not cause a creature to catch on fire.</Pair>
</Ability>
<Ability id="cinder-dance-ex" icon={["boost","power"]}>
<Pair single id="cinder-dance-ex">Cinder Dance (Ex)</Pair>
<Pair title="Prerequisites">Cannot have the <Link to="/oraclecurse/lame">lame</Link> oracle curse.</Pair>
<Pair title="Passive Ability">Your base speed increases by 10 feet.</Pair>
<Pair title="At 5th Level">You receive <Link to="/feat/nimble_moves">Nimble Moves</Link> as a bonus feat.</Pair>
<Pair title="At 10th Level">You receive <Link to="/feat/acrobatic_steps">Acrobatic Steps</Link> as a bonus feat.</Pair>
<Pair title="Special">You do not need to meet the prerequisites to receive these feats.</Pair>
</Ability>
<Ability id="fire-breath-su" icon={["cone"]}>
<Pair single id="fire-breath-su">Fire Breath (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can unleash a 15-foot cone of flame from your mouth. This flame deals 1d4 points of fire damage per level. A Reflex save halves this damage.</Pair>
<Pair title="Special">The save DC is Charisma-based.</Pair>
</Ability>
<Ability id="firestorm-su" icon={["magic"]}>
<Pair single id="firestorm-su" flavor="You can cause fire to erupt around you.">Firestorm (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Usage">Once per day.</Pair>
<Pair title="Standard Action">You can create one 10-foot cube of fire per oracle level. These cubes can be arranged in any pattern you desire, but each cube must be adjacent to another and one must be adjacent to you. Any creature caught in these flames takes 1d6 points of fire damage per oracle level, with a Reflex save resulting in half damage. This fire lasts for a number of rounds equal to your Charisma modifier.</Pair>
</Ability>
<Ability id="form-of-flame-su" icon={["magic"]}>
<Pair single id="form-of-flame-su">Form of Flame (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">Once per day.</Pair>
<Pair title="Standard Action">You can assume the form of a Small fire elemental, as <Link to="/spell/elemental_body_i">elemental body I</Link>.</Pair>
<Pair title="At 9th Level">You can assume the form of a Medium fire elemental, as <Link to="/spell/elemental_body_ii">elemental body II</Link>.</Pair>
<Pair title="At 11th Level">You can assume the form of a Large fire elemental, as <Link to="/spell/elemental_body_iii">elemental body III</Link>.</Pair>
<Pair title="At 13th Level">You can assume the form of a Huge fire elemental, as <Link to="/spell/elemental_body_iv">elemental body IV</Link>.</Pair>
<Pair title="Special">This lasts an hour per oracle level.</Pair>
</Ability>
<Ability id="gaze-of-flames-su" icon={["power","magic"]}>
<Pair single id="gaze-of-flames-su">Gaze of Flames (Su)</Pair>
<Pair title="Ability">You can see through fire, fog, and smoke without penalty as long as the light is sufficient to allow you to see normally.</Pair>
<Pair title="At 7th Level">You can gaze through any source of flame within 10 feet per oracle level, as if using <Link to="/spell/clairvoyance">clairvoyance</Link>. You can use this ability for a number of rounds per day equal to your oracle level, but these rounds do not need to be consecutive.</Pair>
</Ability>
<Ability id="heat-aura-su" icon={["aura","def"]}>
<Pair single id="heat-aura-su">Heat Aura (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">You can cause waves of heat to radiate from your body. This heat deals 1d4 points of fire damage per two oracle levels (minimum 1d4) to all creatures within 10 feet. A Reflex save halves the damage. In addition, your form wavers and blurs, granting you 20% <Link to="/rule/concealment">concealment</Link> until your next turn.</Pair>
</Ability>
<Ability id="molten-skin-ex" icon={["def"]}>
<Pair single id="molten-skin-ex">Molten Skin (Ex)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resist">resist</Link> fire 5.</Pair>
<Pair title="At 5th Level">This resistance increases to 10.</Pair>
<Pair title="At 11th Level">The resistance becomes 20.</Pair>
<Pair title="At 17th Level">You gain immunity to fire.</Pair>
</Ability>
<Ability id="touch-of-flame-su" icon={["touch","boost"]}>
<Pair single id="touch-of-flame-su">Touch of Flame (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that deals 1d6 points of fire damage plus an additional amount of points equal to <Link to="/misc/half">half</Link> of your oracle level.</Pair>
<Pair title="At 11th Level">Any weapon that you wield is treated as a <Link to="/magic-enh/flaming">flaming</Link> weapon.</Pair>
</Ability>
<Ability id="wings-of-fire-su" icon={["power"]}>
<Pair single id="wings-of-fire-su">Wings of Fire (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Swift Action">You can manifest a pair of fiery wings that grant you a fly speed of 60 feet with average maneuverability.</Pair>
</Ability>
<h3 id="mystery-flame-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["boost"]}>
<Pair single id="final-revelation" flavor="You become a master of fire.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You can apply any one of the following feats to any fire spell you cast without increasing the level or casting time: <Link to="/feat/enlarge_spell">Enlarge Spell</Link>, <Link to="/feat/extend_spell">Extend Spell</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, or <Link to="/feat/still_spell">Still Spell</Link>. You do not need to possess these feats to use this ability.</Pair>
</Ability>
</>};
const _godclaw = {hasJL:true,title: "Godclaw", jsx: <><div className="jumpList" id="mystery-godclaw-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-godclaw-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-godclaw-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-godclaw-godclaw">Godclaw</h2>
<p><strong>Sources</strong> <Link to="/source/path_of_the_hellknight">Path of the Hellknight pg. 26</Link></p>
<p>Many Godclaw signifers are oracles who embrace the unique Godclaw mystery. Oracles with the Godclaw mystery often take the <Link to="/oraclecurse/clouded_vision">clouded vision</Link> or <Link to="/oraclecurse/legalistic">legalistic</Link> curses.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/abadar">Abadar</Link>, <Link to="/faith/asmodeus">Asmodeus</Link>, <Link to="/faith/iomedae">Iomedae</Link>, <Link to="/faith/irori">Irori</Link>, <Link to="/faith/torag">Torag</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/knowledge_local">Knowledge (local)</Link> (INT), <Link to="/skill/perception">Perception</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/cause_fear">Cause fear</Link></Pair>
<Pair plain title="4th"><Link to="/spell/daze_monster">Daze monster</Link></Pair>
<Pair plain title="6th"><Link to="/spell/hold_person">Hold person</Link></Pair>
<Pair plain title="8th"><Link to="/spell/orders_wrath">Order's wrath</Link></Pair>
<Pair plain title="10th"><Link to="/spell/break_enchantment">Break enchantment</Link></Pair>
<Pair plain title="12th"><Link to="/spell/forceful_hand">Forceful hand</Link></Pair>
<Pair plain title="14th"><Link to="/spell/dictum">Dictum</Link></Pair>
<Pair plain title="16th"><Link to="/spell/shield_of_law">Shield of law</Link></Pair>
<Pair plain title="18th"><Link to="/spell/imprisonment">Imprisonment</Link></Pair>
</Ability>
<h3 id="mystery-godclaw-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Godclaw mystery can choose from any of the following revelations.</p>
<Ability id="abadars-boon-sp" icon={["magic"]}>
<Pair single id="abadars-boon-sp">Abadar's Boon (Sp)</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability">You can spend 1 minute meditating on and communing with a masterwork object of any type. At the end of this time, you can speak with that item. This functions as per <Link to="/spell/stone_tell">stone tell</Link>, except that it works with masterwork goods, and the item cannot tell you what it covers or conceals if that question is not applicable to it.</Pair>
</Ability>
<Ability id="asmodeuss-boon-sp" icon={["lower"]}>
<Pair single id="asmodeuss-boon-sp">Asmodeus's Boon (Sp)</Pair>
<Pair title="Ability">Whenever a creature fails a saving throw and takes damage from one of your spells, it is <Link to="/misc/shaken">shaken</Link> for a number of rounds equal to the spell's level. Spells that do not allow saves do not cause creatures to become shaken. This does not stack with other fear effects.</Pair>
</Ability>
<Ability id="armored-mind-su" icon={["def","roll"]}>
<Pair single id="armored-mind-su">Armored Mind (Su)</Pair>
<Pair title="Passive Ability">While you are wearing <Link to="/eq-armor/hellknight_plate">Hellknight plate</Link> or a <Link to="/eq-misc/signifer_mask">signifer mask</Link>, you gain a +2 bonus on Will saving throws to resist mind-affecting effects.</Pair>
<Pair title="At 7th Level">Once per day, you can reroll a Will saving throw against a mind-affecting effect and choose the more favorable result.</Pair>
<Pair title="At 11th Level">The bonus on Will saving throws increases to +4.</Pair>
</Ability>
<Ability id="might-of-the-godclaw-su" icon={["power"]}>
<Pair single id="might-of-the-godclaw-su">Might of the Godclaw (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Ability"><p>You gain <Link to="/feat/deific_obedience">Deific Obedience</Link> as a bonus feat, even if you don't meet its prerequisites. When you gain the feat, choose one Godclaw deity (one of the five deities listed above); you can perform that deity's daily obedience to gain its benefits.</p>
<p>Whenever you would gain one of your deity's boons, you can instead gain the benefits of another Godclaw deity's obedience. You can choose to gain the benefits of a maximum of four Godclaw deities' obediences if you choose to forgo all three of your god's boons. You never need to spend more than 1 hour per day to perform your obedience.</p>
</Pair>
</Ability>
<Ability id="instant-armor-su" icon={["power"]}>
<Pair single id="instant-armor-su">Instant Armor (Su)</Pair>
<Pair title="Ability">Choose one type of heavy armor. You gain proficiency in that armor.</Pair>
<Pair title="At 3rd Level">Twice per day as an <strong className="hl">immediate action</strong>, you can instantly don or remove a suit of your chosen armor that you touch, causing it to teleport onto or off of your body.</Pair>
<Pair title="At 11th Level">You can spend 1 minute placing a suit of your chosen armor into an extradimensional space. You can use this ability to immediately don or remove that armor, calling it from or removing it to that extradimensional space. While in the extradimensional space, the armor regains 1 hit point per hour when damaged.</Pair>
</Ability>
<Ability id="iomedaes-boon-su" icon={["boost","def"]}>
<Pair single id="iomedaes-boon-su" flavor="You can call upon your deities to grant you courage.">Iomedae's Boon (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Move-Equivalent Action">You gain a +1 morale bonus on attack rolls, damage rolls, and Will saving throws against fear effects for a number of rounds equal to your Charisma bonus.</Pair>
<Pair title="At 7th Level">This bonus increases to +2.</Pair>
<Pair title="At 14th Level">This bonus increases to +3.</Pair>
</Ability>
<Ability id="iron-order-sp" icon={["magic"]}>
<Pair single id="iron-order-sp">Iron Order (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">Once per day, you can issue an order as per <Link to="/spell/suggestion">suggestion</Link>. Any creature of chaotic alignment has difficulty defying your command, taking a -4 penalty on its saving throw to resist it.</Pair>
<Pair title="At 15th Level">Your command function as per <Link to="/spell/mass_suggestion">mass suggestion</Link>. If you are wearing Hellknight plate or a signifer mask, your command's target takes an additional -2 penalty on its saving throw to resist the order (regardless of the target's alignment; this stacks with the penalty chaotic creatures take).</Pair>
</Ability>
<Ability id="iroris-boon-su" icon={["def"]}>
<Pair single id="iroris-boon-su">Irori's Boon (Su)</Pair>
<Pair title="Immediate Action">Once per day, whenever you fail a saving throw that causes you to become blinded, deafened, frightened, panicked, paralyzed, shaken, or stunned, you can attempt that saving throw again with a +4 insight bonus on the roll. You must take the second result, even if it is worse.</Pair>
<Pair title="At 7th Level">You can use this ability twice a day.</Pair>
<Pair title="At 15th Level">You can do this three times a day.</Pair>
</Ability>
<Ability id="resiliency-ex" icon={["def","power"]}>
<Pair single id="resiliency-ex">Resiliency (Ex)</Pair>
<Pair title="Ability">Once per day, when you are brought below 0 hit points but not killed, you can act as if you are <Link to="/misc/disabled">disabled</Link> for 1 round. At the end of your next turn, unless you are brought to above 0 hit points, you immediately fall unconscious and begin <Link to="/misc/dying">dying</Link>.</Pair>
<Pair title="At 7th Level">You gain <Link to="/feat/diehard">Diehard</Link> as a bonus feat, even if you do not meet the prerequisites.</Pair>
<Pair title="At 15th Level">Three times per day, if you are disabled and take a standard action (or any otherwise strenuous action), you avoid taking 1 point of damage if you succeed at a DC 15 Fortitude saving throw.</Pair>
</Ability>
<Ability id="torags-boon-su" icon={["def"]}>
<Pair single id="torags-boon-su">Torag's Boon (Su)</Pair>
<Pair title="Usage">1 minute/day per two oracle levels (minimum 1); these minutes need not be consecutive, but they must be spent in 1-minute increments<ByLevelPop levels={[[1,1],[4,2],[6,3],[8,4],[10,5],[12,6],[14,7],[16,8],[18,9],[20,10]]} unit="minute" postText="/day" /></Pair>
<Pair title="Standard Action">You can call upon Torag's protection to form a shield around you that blocks incoming attacks. The shield grants a +4 deflection bonus to your Armor Class.</Pair>
<Pair title="At 7th Level">This bonus becomes +5.</Pair>
<Pair title="At 11th Level">This bonus increases to +6.</Pair>
<Pair title="At 15th Level">This bonus becomes +7.</Pair>
<Pair title="At 19th Level">The shield also grants you DR 2/chaos.</Pair>
</Ability>
<h3 id="mystery-godclaw-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["magic","boost"]}>
<Pair single id="final-revelation">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You can cast <Link to="/spell/detect_chaos">detect chaos</Link>, <Link to="/spell/detect_law">detect law</Link>, and <Link to="/spell/discern_lies">discern lies</Link> at will as spell-like abilities, using your oracle level as your caster level.</Pair>
<Pair title="Passive Ability">You no longer take armor check penalties for wearing armor, and your armor's maximum Dexterity bonus increases by 5.</Pair>
<Pair title="Ability">Once per day, you can cast <Link to="/spell/crushing_hand">crushing hand</Link> as a spell-like ability without requiring a focus component, treating your oracle level as your caster level. This hand manifests as a massive, spiked gauntlet.</Pair>
</Ability>
</>};
const _heavens = {hasJL:true,title: "Heavens", jsx: <><div className="jumpList" id="mystery-heavens-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-heavens-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-heavens-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-heavens-heavens">Heavens</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 47</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/desna">Desna</Link>, <Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/pharasma">Pharasma</Link>, <Link to="/faith/sarenrae">Sarenrae</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/fly">Fly</Link> (DEX), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/perception">Perception</Link> (WIS), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/color_spray">Color spray</Link></Pair>
<Pair plain title="4th"><Link to="/spell/hypnotic_pattern">Hypnotic pattern</Link></Pair>
<Pair plain title="6th"><Link to="/spell/daylight">Daylight</Link></Pair>
<Pair plain title="8th"><Link to="/spell/rainbow_pattern">Rainbow pattern</Link></Pair>
<Pair plain title="10th"><Link to="/spell/overland_flight">Overland flight</Link></Pair>
<Pair plain title="12th"><Link to="/spell/chain_lightning">Chain lightning</Link></Pair>
<Pair plain title="14th"><Link to="/spell/prismatic_spray">Prismatic spray</Link></Pair>
<Pair plain title="16th"><Link to="/spell/sunburst">Sunburst</Link></Pair>
<Pair plain title="18th"><Link to="/spell/meteor_swarm">Meteor swarm</Link></Pair>
</Ability>
<h3 id="mystery-heavens-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Heavens mystery can choose from any of the following revelations.</p>
<Ability id="awesome-display-su" icon={["lower"]}>
<Pair single id="awesome-display-su" flavor="Your phantasmagoric displays accurately model the mysteries of the night sky, dumbfounding all who behold them.">Awesome Display (Su)</Pair>
<Pair title="Passive Ability">Each creature affected by your illusion (pattern) spells is treated as if its total number of Hit Dice were equal to its number of Hit Dice minus your Charisma modifier (if positive).</Pair>
</Ability>
<Ability id="coat-of-many-stars-su" icon={["def"]}>
<Pair single id="coat-of-many-stars-su">Coat of Many Stars (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You conjure a coat of starry radiance that grants you a +4 armor bonus.</Pair>
<Pair title="At 7th Level">This bonus becomes +6.</Pair>
<Pair title="At 11th Level">This bonus increases to +8.</Pair>
<Pair title="At 13th Level">This armor grants you DR 5/slashing.</Pair>
<Pair title="At 15th Level">This bonus becomes +10.</Pair>
<Pair title="At 19th Level">This bonus increases to +12.</Pair>
</Ability>
<Ability id="dweller-in-darkness-sp" icon={["magic"]}>
<Pair single id="dweller-in-darkness-sp">Dweller in Darkness (Sp)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you cast your psyche into the void of space to attract the attention of a terrible otherworldly being. The <em>dweller in darkness</em> behaves in all ways as if you had cast <Link to="/spell/phantasmal_killer">phantasmal killer</Link>.</Pair>
<Pair title="At 17th Level">The <em>dweller in darkness</em> can be perceived by more than one creature, as if you had cast <Link to="/spell/weird">weird</Link>.</Pair>
</Ability>
<Ability id="guiding-star-su" icon={["power","boost"]}>
<Pair single id="guiding-star-su">Guiding Star (Su)</Pair>
<Pair title="Ability">Whenever you can see the open sky at night, you can determine your precise location.</Pair>
<Pair title="Passive Ability">When the night sky is visible to you, you may also add your Charisma modifier to your Wisdom modifier on all Wisdom-based checks.</Pair>
<Pair title="Ability">Once per night while outdoors, you can cast one spell as if it were modified by the <Link to="/feat/empower_spell">Empower Spell</Link>, <Link to="/feat/extend_spell">Extend Spell</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, or <Link to="/feat/still_spell">Still Spell</Link> feat without increasing the spell's casting time or level.</Pair>
</Ability>
<Ability id="interstellar-void-su" icon={["magic","lower"]}>
<Pair single id="interstellar-void-su" flavor="You call upon the frigid depths of outer space to bring a terrible chill to your enemies.">Interstellar Void (Su)</Pair>
<Pair title="Usage">Once per day.</Pair>
<Pair title="Standard Action">One target within 30 feet is cloaked in the void and takes 1d6 points of cold damage for every oracle level you possess. A successful Fortitude save halves this damage.</Pair>
<Pair title="At 10th Level">You can use this ability twice a day, and the interstellar void is so extreme that a creature that fails its save is <Link to="/misc/fatigued">fatigued</Link>.</Pair>
<Pair title="At 15th Level">A creature that fail its save is <Link to="/misc/exhausted">exhausted</Link> and <Link to="/misc/stunned">stunned</Link> for 1 round.</Pair>
</Ability>
<Ability id="lure-of-the-heavens-su" icon={["def","power"]}>
<Pair single id="lure-of-the-heavens-su" flavor="Your connection to the skies above is so strong that your feet barely touch the ground.">Lure of the Heavens (Su)</Pair>
<Pair title="At 1st Level">You no longer leave tracks.</Pair>
<Pair title="At 5th Level">You can hover up to 6 inches above the ground or even above liquid surfaces, as if <Link to="/spell/levitate">levitating</Link>.</Pair>
<Pair title="At 10th Level">You gain the ability to <Link to="/spell/fly">fly</Link>, as per the spell, for a number of minutes per day equal to your oracle level. This duration does not need to be consecutive, but it must be spent in 1-minute increments.</Pair>
</Ability>
<Ability id="mantle-of-moonlight-su" icon={["def","touch"]}>
<Pair single id="mantle-of-moonlight-su">Mantle of Moonlight (Su)</Pair>
<Pair title="Passive Ability">Your innate understanding of the moon renders you immune to <Link to="/rule/lycanthropy">lycanthropy</Link>.</Pair>
<Pair title="Ability">As a melee touch attack, you may disrupt a <Link to="/template/lycanthrope">lycanthrope's</Link> connection to the moon. This action automatically forces the lycanthrope into its humanoid form, which it must remain in for a number of rounds equal to your oracle level.</Pair>
<Pair title="At 5th Level">You can use this ability to force others into a <Link to="/spell/rage">rage</Link>, as per the spell, but only a number of times per day equal to <Link to="/misc/one_fifth">one-fifth</Link> of your oracle level. It's still a melee touch attack.</Pair>
</Ability>
<Ability id="moonlight-bridge-su" icon={["magic"]}>
<Pair single id="moonlight-bridge-su">Moonlight Bridge (Su)</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Ability">You summon a bridge of shimmering moonlight. The 10-foot-wide span touches the ground at a point adjacent to your position. From this point it can extend in any direction for 10 feet per oracle level. The path persists until you have crossed over the bridge or for 24 hours, whichever is shorter.</Pair>
<Pair title="Special">Should the bridge be attacked, treat it as a <Link to="/spell/wall_of_force">wall of force</Link>.</Pair>
</Ability>
<Ability id="spray-of-shooting-stars-su" icon={["ranged"]}>
<Pair single id="spray-of-shooting-stars-su">Spray of Shooting Stars (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels</Pair>
<Pair title="Standard Action">You can unleash a ball of energy that explodes in a 5-foot-radius <Link to="/misc/burst">burst</Link> dealing 1d4 points of fire damage per level. A successful Reflex save halves this damage. This attack has a range of 60 feet.</Pair>
<Pair title="Special">You can fire more than one ball at a time, but creatures caught inside more than one simultaneous explosions only take damage once.</Pair>
</Ability>
<Ability id="star-chart-ex" icon={["magic"]}>
<Pair single id="star-chart-ex" flavor="Your copious notes contain a working model of the night sky expressed in artistic scribbles and arcane mathematical formulae.">Star Chart (Ex)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">Once per day, you may spend 10 minutes contemplating your star chart to gain the benefit of the spell <Link to="/spell/commune">commune</Link>.</Pair>
</Ability>
<h3 id="mystery-heavens-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","boost"]}>
<Pair single id="final-revelation" flavor="Your rapport with the heavens grants you perfect harmony with the universe.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You receive a bonus on all saving throws equal to your Charisma modifier. You automatically stabilize if you are below 0 hit points, are immune to fear effects, and automatically confirm all critical hits.</Pair>
<Pair title="Special">Should you die, you are reborn 3 days later in the form of a star child, who matures over the course of 7 days (treat as the <Link to="/spell/reincarnate">reincarnate</Link> spell).</Pair>
</Ability>
<aside><p>There is no such creature or template called "Star Child"; the line was intended as <a href="https://paizo.com/threads/rzs2l366?Oracle-of-Heavens-and-Star-Child#3" data-outgoing>a flavorful way of saying "a reincarnated oracle"</a>.</p>
</aside></>};
const _intrigue = {hasJL:true,title: "Intrigue", jsx: <><div className="jumpList" id="mystery-intrigue-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-intrigue-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-intrigue-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-intrigue-intrigue">Intrigue</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 69</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/calistria">Calistria</Link>, <Link to="/faith/norgorber">Norgorber</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/disguise">Disguise</Link> (CHA), <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> (DEX), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/charm_person">Charm person</Link></Pair>
<Pair plain title="4th"><Link to="/spell/false_belief">False belief</Link></Pair>
<Pair plain title="6th"><Link to="/spell/suggestion">Suggestion</Link></Pair>
<Pair plain title="8th"><Link to="/spell/sending">Sending</Link></Pair>
<Pair plain title="10th"><Link to="/spell/true_seeing">True seeing</Link></Pair>
<Pair plain title="12th"><Link to="/spell/symbol_of_persuasion">Symbol of persuasion</Link></Pair>
<Pair plain title="14th"><Link to="/spell/greater_scrying">Greater scrying</Link></Pair>
<Pair plain title="16th"><Link to="/spell/mind_blank">Mind blank</Link></Pair>
<Pair plain title="18th"><Link to="/spell/overwhelming_presence">Overwhelming presence</Link></Pair>
</Ability>
<h3 id="mystery-intrigue-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Intrigue mystery can choose from any of the following revelations.</p>
<Ability id="assumed-form-sp" icon={["magic","boost"]}>
<Pair single id="assumed-form-sp">Assumed Form (Sp)</Pair>
<Pair title="Ability">You can change your appearance at will, as <Link to="/spell/disguise_self">disguise self</Link> with a caster level equal to your oracle level.</Pair>
<Pair title="At 7th Level">You can choose to actually transform, which works the same way but counts as a polymorph effect instead of an illusion and doesn't allow a Will save to disbelieve.</Pair>
<Pair title="At 11th Level">The ability lasts until you dismiss it or use it again, allowing you to even keep it active while you sleep.</Pair>
<Pair title="At 15th Level">When you use this ability as a polymorph effect, you can gain the size bonus to your ability scores and additional racial abilities as if using <Link to="/spell/alter_self">alter self</Link>.</Pair>
</Ability>
<Ability id="desire-sight-sp" icon={["magic"]}>
<Pair single id="desire-sight-sp">Desire Sight (Sp)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can learn the desires of any creature you can see within 100 feet, as if you had concentrated until the third round of <Link to="/spell/detect_desires">detect desires</Link>. As usual for <em>detect desires,</em> the target can attempt a Will save to negate the effect.</Pair>
</Ability>
<Ability id="forgotten-presence-sp" icon={["magic"]}>
<Pair single id="forgotten-presence-sp">Forgotten Presence (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Immediate Action">Once per day, you can cause a creature to forget that you were present for the last minute per oracle level, including forgetting all actions you took during that time, unless it succeeds at a Will save (DC 10 + 1/2 your oracle level + your Charisma modifier).</Pair>
<Pair title="At 15th Level">You can use this ability twice per day.</Pair>
<Pair title="Special">Effects such as <Link to="/spell/modify_memory">modify memory</Link> can restore the lost memories.</Pair>
</Ability>
<Ability id="gossip-guru-sp" icon={["magic"]}>
<Pair single id="gossip-guru-sp" flavor="You sit in a web of intrigue like a spider, subtly tracing the course of rumors and gossip in order to understand the ties that bind those around you.">Gossip Guru (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">You can use the <Link to="/spell/rumormonger">rumormonger</Link> spell once per day as a spell-like ability, using your oracle level as your caster level. Each time you do so, it ends the duration of any previous activation.</Pair>
<Pair title="At 11th Level">You can use this ability three times per day.</Pair>
<Pair title="At 15th Level">You can use it at will.</Pair>
<Pair title="Special">Each use still ends the duration of any previous activation.</Pair>
</Ability>
<Ability id="hidden-magic-su" icon={["power"]}>
<Pair single id="hidden-magic-su">Hidden Magic (Su)</Pair>
<Pair title="Ability">You gain the <Link to="/feat/conceal_spell">Conceal Spell</Link> feat as a bonus feat without needing to meet the prerequisites.</Pair>
<Pair title="At 7th Level">You can also hide your use of <Link to="/misc/spell_trigger">spell trigger</Link> items using the Conceal Spell feat, though onlookers receive a +2 bonus on their skill checks to pierce your subterfuge.</Pair>
<Pair title="At 11th Level">You can even hide the use of <Link to="/misc/spell_completion">spell completion</Link> items using the Conceal Spell feat, though in this case, onlookers receive a +5 bonus on their skill checks to pierce your subterfuge.</Pair>
</Ability>
<Ability id="mirrored-retreat-su" icon={["def","magic"]}>
<Pair single id="mirrored-retreat-su">Mirrored Retreat (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Full-Round Action"><p>Once per day, your form ripples and releases seven illusory duplicates, as <Link to="/spell/mirror_image">mirror image</Link>, and then you can move up to your speed in any direction, while the duplicates move in seven other directions. The duplicates continue to retreat in their chosen direction, avoiding walls and other barriers but unable to open doors or interact with objects.</p>
<p>The duplicates last for 1 minute per oracle level or until they take damage (they have the same AC as your touch AC and the same Reflex save as you, and they are immune to effects that allow a Fortitude or Will save).</p>
</Pair>
<Pair title="Special">This is a figment effect.</Pair>
</Ability>
<Ability id="poetic-vengeance-su" icon={["def"]}>
<Pair single id="poetic-vengeance-su" flavor="You constantly plot and scheme to take your revenge against those who wrong you.">Poetic Vengeance (Su)</Pair>
<Pair title="Immediate Action"><p>Once per day, after an enemy successfully affects you with an attack (whether with a spell, a physical attack, or any other sort of attack), you can force the enemy to take half the effects of its own attack unless it succeeds on a Will save (DC 10 + 1/2 your oracle level + your Charisma modifier).</p>
<p>Any damage from the attack is halved, and non-damaging effects have a 50% chance to apply. If the non-damaging effect has a DC, the enemy receives a saving throw against it, at either the DC of the original effect or the DC of this ability, whichever is lower.</p>
</Pair>
<Pair title="At 10th Level">You can use this ability twice per day.</Pair>
<Pair title="At 20th Level">You can use it three times per day.</Pair>
</Ability>
<Ability id="tracer-touch-sp" icon={["magic"]}>
<Pair single id="tracer-touch-sp">Tracer Touch (Sp)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you can touch a creature or object and plant a scrying sensor on it, as if you had cast <Link to="/spell/vicarious_view">vicarious view</Link>.</Pair>
<Pair title="At 15th Level">You can use this ability twice per day.</Pair>
</Ability>
<Ability id="veiled-venom-sp" icon={["protect"]}>
<Pair single id="veiled-venom-sp" flavor="The powers of intrigue veil your poisons and magic items from magical scrutiny.">Veiled Venom (Sp)</Pair>
<Pair title="Standard Action">You can touch an object, granting it the benefits of the spells <Link to="/spell/magic_aura">magic aura</Link> and <Link to="/spell/obscure_poison">obscure poison</Link>.</Pair>
<Pair title="Special">You can use this ability at will, but each time you do, the effects of any previous use end.</Pair>
</Ability>
<Ability id="whispered-glimpses-su" icon={["boost"]}>
<Pair single id="whispered-glimpses-su" flavor="The whispers of intrigue sing to you with glimpses of insight into others' presence and motives, granting you greater awareness than your own senses could manage.">Whispered Glimpses (Su)</Pair>
<Pair title="Passive Ability">You can add your Charisma modifier instead of your Wisdom bonus on <Link to="/skill/perception">Perception</Link> and <Link to="/skill/sense_motive">Sense Motive</Link> checks.</Pair>
</Ability>
<h3 id="mystery-intrigue-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["boost"]}>
<Pair single id="final-revelation" flavor="You become a master of intrigue.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You can apply <Link to="/feat/silent_spell">Silent Spell</Link> or <Link to="/feat/still_spell">Still Spell</Link> to any spell you cast without increasing the level or casting time. You do not need to possess these feats to use this ability.</Pair>
</Ability>
</>};
const _juju = {hasJL:true,title: "Juju", jsx: <><div className="jumpList" id="mystery-juju-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-juju-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-juju-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-juju-juju">Juju</h2>
<p><strong>Sources</strong> <Link to="/source/faiths_and_philosophies">Faiths and Philosophies pg. 14</Link>, <Link to="/source/pathfinder_39_the_city_of_seven_spears">Pathfinder #39: The City of Seven Spears pg. 68</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/wendo">Wendo</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/perform">Perform</Link> (oratory) (CHA), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/speak_with_animals">Speak with animals</Link></Pair>
<Pair plain title="4th"><Link to="/spell/hideous_laughter">Hideous laughter</Link></Pair>
<Pair plain title="6th"><Link to="/spell/fear">Fear</Link></Pair>
<Pair plain title="8th"><Link to="/spell/charm_monster">Charm monster</Link></Pair>
<Pair plain title="10th"><Link to="/spell/mass_suggestion">Mass suggestion</Link></Pair>
<Pair plain title="12th"><Link to="/spell/contact_other_plane">Contact other plane</Link> (as a 6th-level spell)</Pair>
<Pair plain title="14th"><Link to="/spell/summon_natures_ally_vii">Summon nature's ally VII</Link></Pair>
<Pair plain title="16th"><Link to="/spell/mass_charm_monster">Mass charm monster</Link></Pair>
<Pair plain title="18th"><Link to="/spell/shapechange">Shapechange</Link></Pair>
</Ability>
<h3 id="mystery-juju-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Juju mystery can choose from any of the following revelations.</p>
<Ability id="beast-tongue-ex" icon={["power"]}>
<Pair single id="beast-tongue-ex">Beast Tongue (Ex)</Pair>
<Pair title="Ability">You can communicate with a single type of animal (birds, cats, snakes, fish, and so on) as if you were constantly using <em>speak with animals.</em> Although this ability grants you the ability to converse with such creatures, it grants you no special influence over them.</Pair>
</Ability>
<Ability id="connaissance-su" icon={["magic"]}>
<Pair single id="connaissance-su">Connaissance (Su)</Pair>
<Pair title="Usage">Charisma modifier times/day (minimum 1)</Pair>
<Pair title="Full-Round Action">You can attune yourself to the spirit world, gaining the benefit of a <Link to="/spell/moment_of_prescience">moment of prescience</Link> spell with the insight bonus equal to one <Link to="/misc/half">half</Link> your oracle level (minimum 1).</Pair>
<Pair title="Special">You may only have one <em>connaissance</em> effect active at a time.</Pair>
</Ability>
<Ability id="ensnare-the-soul-su" icon={["learn","lower"]}>
<Pair single id="ensnare-the-soul-su" flavor="Your magic turns others into zombie-like servants.">Ensnare the Soul (Su)</Pair>
<Pair title="Ability">Add <Link to="/spell/charm_person">charm person</Link> and <Link to="/spell/dominate_person">dominate person</Link> to your spell list. Creatures affected by either spell become listless and pale, appearing dead to observers (DC 20 <Link to="/skill/heal">Heal</Link> or <Link to="/skill/perception">Perception</Link> check to determine the creature is not undead). Affected creatures are slow to take any action unless you specifically direct them to do so. They are not mindless or helpless, however, and defend themselves if attacked.</Pair>
</Ability>
<Ability id="juju-senses-ex" icon={["boost"]}>
<Pair single id="juju-senses-ex">Juju Senses (Ex)</Pair>
<Pair title="Passive Ability">When casting <Link to="/spell/detect_magic">detect magic</Link> and <Link to="/spell/identify">identify</Link>, you gain a +2 bonus on <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> and <Link to="/skill/spellcraft">Spellcraft</Link> checks to recognize auras and identify their properties. You also gain a +2 bonus on <Link to="/skill/perception">Perception</Link> and <Link to="/skill/sense_motive">Sense Motive</Link> checks made against spirit creatures, such as outsiders, fey, and incorporeal undead.</Pair>
<Pair title="At 10th Level">This bonus increases to +4.</Pair>
</Ability>
<Ability id="night-terror-su" icon={["magic"]}>
<Pair single id="night-terror-su" flavor="You send your spirit to torment another being's dreams.">Night Terror (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you may target a creature with the effects of a <Link to="/spell/nightmare">nightmare</Link> spell. Instead of the spell's normal damage, you make a full attack, using your Charisma modifier in place of your Strength modifier, against the victim's touch AC. You deal 1d10 damage for each successful hit.</Pair>
</Ability>
<Ability id="path-of-the-snake-su" icon={["def"]}>
<Pair single id="path-of-the-snake-su">Path of the Snake (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Standard Action">Once per day, you can become incorporeal. While in this form, you gain a +10 bonus on <Link to="/skill/stealth">Stealth</Link> checks and can move in any direction and through any object (except for those made of force). You can take no action other than to move while in this form.</Pair>
<Pair title="At 15th Level">You can use this ability twice per day.</Pair>
<Pair title="Special">You remain in this form for a number of rounds equal to your oracle level, but you can end this effect prematurely with a <strong className="hl">standard action</strong>.</Pair>
</Ability>
<Ability id="spiritual-defense-sp" icon={["def","magic"]}>
<Pair single id="spiritual-defense-sp" flavor="Your chanting grants protection against your enemies.">Spiritual Defense (Sp)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Move-Equivalent Action"><p>You can begin chanting to gain the benefit of a protection spell (such as <Link to="/spell/protection_from_evil">protection from evil</Link>) using your oracle level as your caster level. This protection lasts until you stop chanting or for the spell's normal duration, whichever comes first.</p>
<p>Chanting after the initial round of the effect is a <strong className="hl">free action</strong>, and you can incorporate verbal components and communication into the chant; magical silence ends a chant and its protection effect.</p>
</Pair>
<Pair title="At 6th Level">You can chant aloud to create a magic circle effect (such as <Link to="/spell/magic_circle_against_evil">magic circle against evil</Link>).</Pair>
</Ability>
<Ability id="summon-natures-spirits-sp" icon={["magic","boost"]}>
<Pair single id="summon-natures-spirits-sp">Summon Nature's Spirits (Sp)</Pair>
<Pair title="Prerequisites">5th-level oracle</Pair>
<Pair title="Standard Action">Once per day, you may cast a <Link to="/spell/summon_monster">summon monster</Link> spell of a level up to the highest level you can cast. You may only summon elementals in this manner, but are treated as having the <Link to="/feat/augment_summoning">Augment Summoning</Link> feat when you do so.</Pair>
</Ability>
<Ability id="unwilling-host-su" icon={["lower"]}>
<Pair single id="unwilling-host-su" flavor="You command spirits to invade the bodies of your enemies.">Unwilling Host (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Standard Action">Once per day you may target a number of creatures equal to your Charisma modifier within 100 feet, no two of which can be more than 30 feet apart. Targeted creatures must make a Will save or suffer the effects of a <Link to="/spell/confusion">confusion</Link> spell as the spirits possess them and cause them to behave erratically for a number of rounds equal to your oracle level.</Pair>
</Ability>
<h3 id="mystery-juju-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","boost","magic"]}>
<Pair single id="final-revelation" flavor="You become a master of the connections between the mortal world and the spirit world. Your knowledge enables you to gain incredible insight and control over others by manipulating spiritual energy.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You gain an insight bonus equal to your Charisma modifier to your AC and on all saving throws and <Link to="/skill/knowledge">Knowledge</Link> checks.</Pair>
<Pair title="Ability">Once per day, you may cast <Link to="/feat/extended">extended</Link> <Link to="/spell/dominate_monster">dominate monster</Link> as a spell-like ability. With this ability, you may dominate a number of creatures equal to double your Charisma modifier.</Pair>
</Ability>
</>};
const _life = {hasJL:true,title: "Life", jsx: <><div className="jumpList" id="mystery-life-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-life-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-life-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-life-life">Life</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 48</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/pharasma">Pharasma</Link>, <Link to="/faith/sarenrae">Sarenrae</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/handle_animal">Handle Animal</Link> (CHA), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/detect_undead">Detect undead</Link></Pair>
<Pair plain title="4th"><Link to="/spell/lesser_restoration">Lesser restoration</Link></Pair>
<Pair plain title="6th"><Link to="/spell/neutralize_poison">Neutralize poison</Link></Pair>
<Pair plain title="8th"><Link to="/spell/restoration">Restoration</Link></Pair>
<Pair plain title="10th"><Link to="/spell/breath_of_life">Breath of life</Link></Pair>
<Pair plain title="12th"><Link to="/spell/heal">Heal</Link></Pair>
<Pair plain title="14th"><Link to="/spell/greater_restoration">Greater restoration</Link></Pair>
<Pair plain title="16th"><Link to="/spell/mass_heal">Mass heal</Link></Pair>
<Pair plain title="18th"><Link to="/spell/true_resurrection">True resurrection</Link></Pair>
</Ability>
<h3 id="mystery-life-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Life mystery can choose from any of the following revelations.</p>
<Ability id="channel-su" icon={["aura"]}>
<Pair single id="channel-su">Channel (Su)</Pair>
<Pair title="Usage">1 + Charisma modifier times/day</Pair>
<Pair title="Ability">You can <Link to="/ability/channel_positive_energy">channel positive energy</Link> like a cleric, using your oracle level as your effective cleric level when determining the amount of damage healed (or caused to undead) and the DC.</Pair>
</Ability>
<Ability id="combat-healer-su" icon={["boost"]}>
<Pair single id="combat-healer-su" flavor={<>This is the same as the <Link to="/mystery/battle">battle</Link> mystery revelation.</>}>Combat Healer (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">Whenever you cast <Link to="/main/cure_spells">a cure spell</Link> (a spell with "cure" in its name), you can cast it as a <strong className="hl">swift action</strong>, as if using the <Link to="/feat/quicken_spell">Quicken Spell</Link> feat, by expending two spell slots. This does not increase the level of the spell.</Pair>
</Ability>
<Ability id="delay-affliction-su" icon={["def"]}>
<Pair single id="delay-affliction-su">Delay Affliction (Su)</Pair>
<Pair title="Immediate Action">Once per day, whenever you fail a saving throw against a disease or poison, you may ignore its effects for 1 hour per level.</Pair>
<Pair title="At 7th Level">You can do this twice a day.</Pair>
<Pair title="At 15th Level">You can use this ability three times per day.</Pair>
</Ability>
<Ability id="energy-body-su" icon={["power","aid"]}>
<Pair single id="energy-body-su">Energy Body (Su)</Pair>
<Pair title="Standard Action"><p>You can transform your body into pure life energy, resembling a golden-white <Link to="/monster/fire_elemental">fire elemental</Link>. In this form, you gain the elemental subtype and give off a warm, welcoming light that increases the <Link to="/rule/light_level">light level</Link> within 10 feet by one step, up to normal light.</p>
<p>Any undead creature striking you with its body or a handheld weapon deals normal damage, but at the same time the attacker takes 1d6 points of positive energy damage + 1 point per oracle level. Creatures wielding melee weapons with reach are not subject to this damage if they attack you.</p>
<p>If you grapple or attack an undead creature using unarmed strikes or natural weapons, you may deal this damage in place of the normal damage for the attack.</p>
<p>Once per round, if you pass through a living allied creature's square or the ally passes through your square, it heals 1d6 hit points + 1 per oracle level. You may use this ability to heal yourself as a <strong className="hl">move action</strong>. You choose whether or not to heal a creature when it passes through your space.</p>
<p>You may return to your normal form as a <strong className="hl">free action</strong>.</p>
</Pair>
<Pair title="Special">You may remain in energy body form for a number of rounds per day equal to your oracle level.</Pair>
</Ability>
<Ability id="enhanced-cures-su" icon={["boost"]}>
<Pair single id="enhanced-cures-su">Enhanced Cures (Su)</Pair>
<Pair title="Ability">Whenever you cast a cure spell, the maximum number of hit points healed is based on your oracle level, not the limit based on the spell. For example, an 11th-level oracle of life with this revelation may cast <Link to="/spell/cure_light_wounds">cure light wounds</Link> to heal 1d8+11 hit points instead of the normal 1d8+5 maximum.</Pair>
</Ability>
<Ability id="healing-hands-ex" icon={["aid","boost"]}>
<Pair single id="healing-hands-ex">Healing Hands (Ex)</Pair>
<Pair title="Passive Ability">You gain a +4 bonus on <Link to="/skill/heal">Heal</Link> checks.</Pair>
<Pair title="Ability">You may provide first aid to two people or treat two people for poison as a <strong className="hl">standard action</strong> (make a separate Heal check for each creature). When using the Heal skill to treat wounds from <Link to="/eq-misc/caltrops">caltrops</Link> (and so on), treat deadly wounds, treat poison, treat disease, or treat long-term care, you may treat double the normal number of people you may treat at the same time. You may provide long-term care for yourself.</Pair>
</Ability>
<Ability id="life-link-su" icon={["protect"]}>
<Pair single id="life-link-su">Life Link (Su)</Pair>
<Pair title="Standard Action"><p>You may create a bond between yourself and another creature. Each round at the start of your turn, if the bonded creature is wounded for 5 or more hit points below its maximum hit points, it heals 5 hit points and you take 5 hit points of damage.</p>
<p>You may have one bond active per oracle level. This bond continues until the bonded creature dies, you die, the distance between you and the other creature exceeds <Link to="/rule/range">medium range</Link>, or you end it as an <strong className="hl">immediate action</strong> (if you have multiple bonds active, you may end as many as you want as part of the same immediate action).</p>
</Pair>
</Ability>
<Ability id="lifesense-su" icon={["power"]}>
<Pair single id="lifesense-su">Lifesense (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">You notice and locate living creatures within 30 feet, just as if you possessed the <Link to="/umr/blindsight">blindsight</Link> ability.</Pair>
</Ability>
<Ability id="safe-curing-su" icon={["def"]}>
<Pair single id="safe-curing-su">Safe Curing (Su)</Pair>
<Pair title="Ability">Whenever you cast a spell that cures the target of hit point damage, you do not provoke attacks of opportunity for spellcasting.</Pair>
</Ability>
<Ability id="spirit-boost-su" icon={["aid"]}>
<Pair single id="spirit-boost-su">Spirit Boost (Su)</Pair>
<Pair title="Ability">Whenever your healing spells heal a target up to its maximum hit points, any excess points persist for 1 round per level as <Link to="/rule/temporary_hit_points">temporary hit points</Link> (up to a maximum number of temporary hit points equal to your oracle level).</Pair>
</Ability>
<h3 id="mystery-life-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def"]}>
<Pair single id="final-revelation" flavor="You become a perfect channel for life energy.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You become immune to bleed, death attacks, exhaustion, fatigue, nausea effects, negative levels, and sickened effects. Ability damage and drain cannot reduce you below 1 in any ability score. You automatically make saving throws against massive damage. When you are below 0 hit points, you do not die until your negative total is in excess of twice your Constitution score.</Pair>
</Ability>
</>};
const _lore = {hasJL:true,title: "Lore", jsx: <><div className="jumpList" id="mystery-lore-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-lore-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-lore-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-lore-lore">Lore</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 49</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/abadar">Abadar</Link>, <Link to="/faith/irori">Irori</Link>, <Link to="/faith/nethys">Nethys</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/appraise">Appraise</Link> (INT), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/knowledge_dungeoneering">Knowledge (dungeoneering)</Link> (INT), <Link to="/skill/knowledge_engineering">Knowledge (engineering)</Link> (INT), <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> (INT), <Link to="/skill/knowledge_history">Knowledge (history)</Link> (INT), <Link to="/skill/knowledge_local">Knowledge (local)</Link> (INT), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> (INT), <Link to="/skill/knowledge_planes">Knowledge (planes)</Link> (INT), <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> (INT)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/identify">Identify</Link></Pair>
<Pair plain title="4th"><Link to="/spell/tongues">Tongues</Link></Pair>
<Pair plain title="6th"><Link to="/spell/locate_object">Locate object</Link></Pair>
<Pair plain title="8th"><Link to="/spell/legend_lore">Legend lore</Link></Pair>
<Pair plain title="10th"><Link to="/spell/contact_other_plane">Contact other plane</Link></Pair>
<Pair plain title="12th"><Link to="/spell/mass_owls_wisdom">Mass owl's wisdom</Link></Pair>
<Pair plain title="14th"><Link to="/spell/vision">Vision</Link></Pair>
<Pair plain title="16th"><Link to="/spell/moment_of_prescience">Moment of prescience</Link></Pair>
<Pair plain title="18th"><Link to="/spell/time_stop">Time stop</Link></Pair>
</Ability>
<h3 id="mystery-lore-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Lore mystery can choose from any of the following revelations.</p>
<Ability id="arcane-archivist-su" icon={["magic"]}>
<Pair single id="arcane-archivist-su" flavor="Your experience with lore-filled tomes has granted you the ability to cast arcane spells as if they were on your spell list.">Arcane Archivist (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you can cast a spell from the <Link to="/main/spells_wizard">wizard</Link>/<Link to="/main/spells_sorcerer">sorcerer</Link> spell list as if it were on your list of spells known. The spell consumes a spell slot one level higher than the level of the spell.</Pair>
<Pair title="Special">You must have a spellbook containing the spell to cast it in this way, and the spell is erased when you complete the casting.</Pair>
</Ability>
<Ability id="automatic-writing-su" icon={["magic"]}>
<Pair single id="automatic-writing-su">Automatic Writing (Su)</Pair>
<Pair title="Ability">Once per day, you can spend a full hour in uninterrupted meditation. During this period, your hands produce mysterious writing that pertains to the future.</Pair>
<Pair title="At 1st Level">The prophetic writing manifests as an <Link to="/spell/augury">augury</Link> spell with 90% effectiveness.</Pair>
<Pair title="At 5th Level">The writing takes the form of a <Link to="/spell/divination">divination</Link> spell with 90% effectiveness.</Pair>
<Pair title="At 8th Level">The writing manifests as a casting of <Link to="/spell/commune">commune</Link> with no material component required.</Pair>
</Ability>
<Ability id="brain-drain-su" icon={["magic"]}>
<Pair single id="brain-drain-su">Brain Drain (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action"><p>You can violently probe the mind of a single intelligent enemy within 100 feet. The target receives a Will save to negate the effect and immediately knows the source of this harmful mental prying. Those who fail this save are wracked with pain, taking 1d4 points of damage for every oracle level you possess.</p>
<p>After successfully attacking with this ability, you may use a <strong className="hl">full-round action</strong> to sort through the jumble of stolen thoughts and memories to make a single <Link to="/skill/knowledge">Knowledge</Link> check using the victim's skill bonus.</p>
</Pair>
<Pair title="Special">The randomly stolen thoughts remain in your mind for a number of rounds equal to your Charisma modifier. Treat the knowledge gained as if you had used <Link to="/spell/detect_thoughts">detect thoughts</Link>. This is a mind-affecting effect.</Pair>
</Ability>
<Ability id="focused-trance-ex" icon={["def","boost"]}>
<Pair single id="focused-trance-ex">Focused Trance (Ex)</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Ability">You can enter a deep meditation, blocking out visual and auditory stimuli and allowing you to concentrate on a single problem, philosophical issue, or memory. This trance lasts 1d6 rounds, during which time you can only take move actions. During this period, you gain a bonus equal to your level on all saves against sonic effects and gaze attacks. When you come out of your trance, you may make a single Intelligence-based skill check with a +20 circumstance bonus.</Pair>
</Ability>
<Ability id="lore-keeper-ex" icon={["boost"]}>
<Pair single id="lore-keeper-ex" flavor="Instead of encyclopedic knowledge, you learn most of your information through tales, songs, and poems.">Lore Keeper (Ex)</Pair>
<Pair title="Passive Ability">You may use your Charisma modifier instead of your Intelligence modifier on all <Link to="/skill/knowledge">Knowledge</Link> checks.</Pair>
</Ability>
<Ability id="mental-acuity-ex" icon={["boost"]}>
<Pair single id="mental-acuity-ex" flavor="Your explorations into the secret mysteries of the world have granted you a preternatural understanding of all things - and you just keep getting smarter.">Mental Acuity (Ex)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Passive Ability">You gain a +1 inherent bonus to Intelligence upon taking this revelation and another at every third oracle level gained thereafter.</Pair>
</Ability>
<Ability id="sidestep-secret-su" icon={["def"]}>
<Pair single id="sidestep-secret-su" flavor="Your innate understanding of the universe has granted you preternatural reflexes and the uncanny ability to step out of danger at the very last second.">Sidestep Secret (Su)</Pair>
<Pair title="Passive Ability">Add your Charisma modifier (instead of your Dexterity modifier) to your Armor Class and all Reflex saving throws. Your armor's maximum Dexterity bonus applies to your Charisma instead of your Dexterity.</Pair>
</Ability>
<Ability id="spontaneous-symbology" icon={["magic"]}>
<Pair single id="spontaneous-symbology" flavor="Your knowledge of the secret history of the world has unveiled the mysterious symbols that govern reality.">Spontaneous Symbology</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">You can cast any "symbol" spell using a spell slot of the appropriate level, even if the spell is not on your list of spells known. A <Link to="/main/symbol_spells">symbol spell</Link> is any spell with the word "symbol" in its name.</Pair>
</Ability>
<Ability id="think-on-it-ex" icon={["boost"]}>
<Pair single id="think-on-it-ex">Think On It (Ex)</Pair>
<Pair title="Ability">Once per day, the oracle of lore can re-attempt any previously failed Knowledge check. On this attempt, add a +10 competence bonus on the check.</Pair>
</Ability>
<Ability id="whirlwind-lesson-ex" icon={["boost"]}>
<Pair single id="whirlwind-lesson-ex">Whirlwind Lesson (Ex)</Pair>
<Pair title="Ability">You can quickly browse through a magical tome or manual, gaining its benefits with only a single 8-hour study session (rather than the usual 48 hours over a period of 6 days).</Pair>
<Pair title="At 7th Level">You may allow another character to join in your study; both of you gain the full benefit of having read the book.</Pair>
<Pair title="At 15th Level">You may share your <em>whirlwind lesson</em> with a number of characters equal to your oracle level. The benefits to you are permanent, whereas your students gain the tome or manual's benefits for a number of days equal to your Charisma modifier but then forget what they have learned.</Pair>
</Ability>
<h3 id="mystery-lore-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["roll","magic"]}>
<Pair single id="final-revelation">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You gain the ability to take 20 on all Knowledge skill checks.</Pair>
<Pair title="Ability">Your understanding of the fundamental underpinnings of reality has also become so advanced that once per day, you can cast <Link to="/spell/wish">wish</Link>. This ability does not require a material component, but the wish cannot be used to grant ability score bonuses, nor can it be used to replicate spells with expensive material components.</Pair>
</Ability>
</>};
const _lunar = {hasJL:true,title: "Lunar", jsx: <><div className="jumpList" id="mystery-lunar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-lunar-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-lunar-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-lunar-lunar">Lunar</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_moon">Blood of the Moon pg. 28</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/ashava">Ashava</Link>, <Link to="/faith/desna">Desna</Link>, <Link to="/faith/groetus">Groetus</Link>, <Link to="/faith/jezelda">Jezelda</Link>, <Link to="/faith/tsukiyo">Tsukiyo</Link>, <Link to="/faith/zon_kuthon">Zon-Kuthon</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/acrobatics">Acrobatics</Link> (DEX), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/perception">Perception</Link> (WIS), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/fumbletongue">Fumbletongue</Link></Pair>
<Pair plain title="4th"><Link to="/spell/dust_of_twilight">Dust of twilight</Link></Pair>
<Pair plain title="6th"><Link to="/spell/rage">Rage</Link></Pair>
<Pair plain title="8th"><Link to="/spell/moonstruck">Moonstruck</Link></Pair>
<Pair plain title="10th"><Link to="/spell/aspect_of_the_wolf">Aspect of the wolf</Link></Pair>
<Pair plain title="12th"><Link to="/spell/litany_of_madness">Litany of madness</Link></Pair>
<Pair plain title="14th"><Link to="/spell/lunar_veil">Lunar veil</Link></Pair>
<Pair plain title="16th"><Link to="/spell/blood_mist">Blood mist</Link></Pair>
<Pair plain title="18th"><Link to="/spell/polar_midnight">Polar midnight</Link></Pair>
</Ability>
<h3 id="mystery-lunar-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Lunar mystery can choose from any of the following revelations.</p>
<Ability id="form-of-the-beast-su" icon={["magic"]}>
<Pair single id="form-of-the-beast-su">Form of the Beast (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">Once per day, for 1 hour per oracle level.</Pair>
<Pair title="Standard Action">You can assume the form of a Small or Medium animal, as <Link to="/spell/beast_shape_i">beast shape I</Link>.</Pair>
<Pair title="At 9th Level">You can assume the form of a Tiny or Large animal, as <Link to="/spell/beast_shape_ii">beast shape II</Link>.</Pair>
<Pair title="At 11th Level">You can assume the form of a Diminutive or Huge animal or a Small or Medium magical beast, as <Link to="/spell/beast_shape_iii">beast shape III</Link>.</Pair>
<Pair title="At 13th Level">You can assume the form of a Tiny or Large magical beast, as <Link to="/spell/beast_shape_iv">beast shape IV</Link>.</Pair>
</Ability>
<Ability id="eye-of-the-moon-su" icon={["power"]}>
<Pair single id="eye-of-the-moon-su" flavor="Your connection to the moon makes you supernaturally perceptive.">Eye of the Moon (Su)</Pair>
<Pair title="Ability">You gain darkvision to a range of 60 feet.</Pair>
<Pair title="At 11th Level">As a <strong className="hl">standard action</strong>, you can focus on a specific object or area (the size of which can be no greater than a 10-foot-by-10-foot square) and see it as though with <Link to="/spell/true_seeing">true seeing</Link> as long as the moon is shining on it. Moonless nights, cloudy skies, and shadows interfere with this ability.</Pair>
</Ability>
<Ability id="gift-of-claw-and-horn-su" icon={["melee"]}>
<Pair single id="gift-of-claw-and-horn-su">Gift of Claw and Horn (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Swift Action">You gain a <Link to="/umr/natural_weapons">natural weapon</Link>. The natural weapon lasts for a number of rounds equal to half your oracle level (minimum 1). You must choose a bite, claw, or gore attack. These attacks deal the normal damage for a creature of your size.</Pair>
<Pair title="At 5th Level">Your natural weapon gains an enhancement bonus. <Bonus y c="oracle" n={5} />.</Pair>
<Pair title="At 11th Level">You gain two natural weapons at a time.</Pair>
</Ability>
<Ability id="mantle-of-moonlight-su" icon={["def","touch"]}>
<Pair single id="mantle-of-moonlight-su">Mantle of Moonlight (Su)</Pair>
<Pair title="Passive Ability">Your innate understanding of the moon renders you immune to <Link to="/rule/lycanthropy">lycanthropy</Link>.</Pair>
<Pair title="Ability">As a melee touch attack, you may disrupt a <Link to="/template/lycanthrope">lycanthrope's</Link> connection to the moon. This action automatically forces the lycanthrope into its humanoid form, which it must remain in for a number of rounds equal to your oracle level.</Pair>
<Pair title="At 5th Level">You can use this ability to force others into a <Link to="/spell/rage">rage</Link>, as per the spell, but only a number of times per day equal to <Link to="/misc/one_fifth">one-fifth</Link> of your oracle level. It's still a melee touch attack.</Pair>
</Ability>
<Ability id="moonbeam-su" icon={["zap"]}>
<Pair single id="moonbeam-su">Moonbeam (Su)</Pair>
<Pair title="Usage">Charisma modifier times/day (minimum 1)</Pair>
<Pair title="Ability">You can fire a ray of moonlight as a ranged touch attack at any creature within 30 feet. This ray deals 1d6 points of damage + <Link to="/misc/half">half</Link> of your oracle level. In addition, the target must succeed at a Fortitude save or become <Link to="/misc/blinded">blinded</Link> for 1 round.</Pair>
</Ability>
<Ability id="moonlight-bridge-su" icon={["magic"]}>
<Pair single id="moonlight-bridge-su">Moonlight Bridge (Su)</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Ability">You summon a bridge of shimmering moonlight. The 10-foot-wide span touches the ground at a point adjacent to your position. From this point it can extend in any direction for 10 feet per oracle level. The path persists until you have crossed over the bridge or for 24 hours, whichever is shorter.</Pair>
<Pair title="Special">Should the bridge be attacked, treat it as a <Link to="/spell/wall_of_force">wall of force</Link>.</Pair>
</Ability>
<Ability id="moonlit-script-su" icon={["magic"]}>
<Pair single id="moonlit-script-su">Moonlit Script (Su)</Pair>
<Pair title="Ability">Once per night while you sleep, your hands produce mysterious writing that pertains to the future.</Pair>
<Pair title="At 1st Level">The prophetic writing manifests as an <Link to="/spell/augury">augury</Link> spell with 90% effectiveness.</Pair>
<Pair title="At 5th Level">The writing takes the form of a <Link to="/spell/divination">divination</Link> with 90% effectiveness.</Pair>
<Pair title="At 8th Level">The writing manifests as a casting of <Link to="/spell/commune">commune</Link> with no material component required.</Pair>
</Ability>
<Ability id="primal-companion-ex" icon={["power"]}>
<Pair single id="primal-companion-ex">Primal Companion (Ex)</Pair>
<Pair title="Ability">You gain the service of a faithful animal of the night. You can select from a <Link to="/companion/bear">bear</Link>, <Link to="/companion/boar">boar</Link>, <Link to="/companion/crocodile">crocodile</Link>, <Link to="/companion/shark">shark</Link>, <Link to="/companion/tiger">tiger</Link>, or <Link to="/companion/wolf">wolf</Link>. This animal functions as a druid's <Link to="/sidekick/animal_companion">animal companion</Link>, using your oracle level as your effective druid level.</Pair>
</Ability>
<Ability id="prophetic-armor-ex" icon={["def"]}>
<Pair single id="prophetic-armor-ex" flavor="You are so in tune with your primal nature that your instincts often act to save you from danger that your civilized mind isn't even aware of.">Prophetic Armor (Ex)</Pair>
<Pair title="Passive Ability">You may use your Charisma modifier (instead of your Dexterity modifier) as part of your Armor Class and all Reflex saving throws. Your armor's maximum Dexterity bonus applies to your Charisma, instead.</Pair>
</Ability>
<Ability id="touch-of-the-moon-su" extraClasses="hasSubs" icon={["lower","aid"]}>
<Pair single id="touch-of-the-moon-su">Touch of the Moon (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">The exact effects of this revelation depend on whether you cast <Link to="/main/cure_spells">inflict or cure spells</Link>.</Pair>
</Ability>
<Ability id="you-cast-inflict-spells" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="you-cast-inflict-spells" flavor="Your spells carry with them the taint of madness.">You Cast Inflict Spells</Pair>
<Pair title="Ability">Subjects who take damage from your <em>inflict</em> spells are also subject to <Link to="/spell/confusion">confusion</Link>, as the spell, except the duration of this effect is a number of rounds equal to the level of the inflict spell. The save DC against this effect is 10 + 1/2 your oracle level + your Charisma modifier.</Pair>
</Ability>
<Ability id="you-cast-cure-spells" icon={["aid"]}>
<Pair single id="you-cast-cure-spells" flavor="Your spells are potentially more effective but entirely in the target's mind.">You Cast Cure Spells</Pair>
<Pair title="Ability">Whenever you cast a cure spell, you can cast it as though it were enhanced with the <Link to="/feat/empower_spell">Empower Spell</Link> metamagic feat by expending two spell slots, except these hit points are <Link to="/rule/temporary_hit_points">temporary</Link>. This does not increase the level of the spell. Hit points healed this way expire after a number of minutes equal to half your oracle level.</Pair>
</Ability>
<h3 id="mystery-lunar-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","def"]}>
<Pair single id="final-revelation" flavor="You become an avatar of the primal world - part humanoid, part beast.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">Once per day, you can transform into a lycanthrope of your choice for a number of hours equal to your Charisma modifier, gaining all the powers of a natural lycanthrope of that type, including the ability to change shape between human, animal, and hybrid form. In addition, you become immune to mind-affecting and language-dependent effects, as well as effects that specifically target only humanoids.</Pair>
</Ability>
</>};
const _metal = {hasJL:true,title: "Metal", jsx: <><div className="jumpList" id="mystery-metal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-metal-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-metal-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-metal-metal">Metal</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 55</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/abadar">Abadar</Link>, <Link to="/faith/gorum">Gorum</Link>, <Link to="/faith/torag">Torag</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/appraise">Appraise</Link> (INT), <Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/disable_device">Disable Device</Link> (DEX), <Link to="/skill/intimidate">Intimidate</Link> (CHA)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/lead_blades">Lead blades</Link></Pair>
<Pair plain title="4th"><Link to="/spell/heat_metal">Heat metal</Link></Pair>
<Pair plain title="6th"><Link to="/spell/keen_edge">Keen edge</Link></Pair>
<Pair plain title="8th"><Link to="/spell/versatile_weapon">Versatile weapon</Link></Pair>
<Pair plain title="10th"><Link to="/spell/major_creation">Major creation</Link> (metal items only)</Pair>
<Pair plain title="12th"><Link to="/spell/wall_of_iron">Wall of iron</Link></Pair>
<Pair plain title="14th"><Link to="/spell/statue">Statue</Link> (metal statue instead of iron)</Pair>
<Pair plain title="16th"><Link to="/spell/repel_metal_or_stone">Repel metal or stone</Link></Pair>
<Pair plain title="18th"><Link to="/spell/iron_body">Iron body</Link></Pair>
</Ability>
<h3 id="mystery-metal-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Metal mystery can choose from any of the following revelations.</p>
<Ability id="armor-mastery-ex" icon={["boost"]}>
<Pair single id="armor-mastery-ex" flavor="You become more maneuverable while wearing armor.">Armor Mastery (Ex)</Pair>
<Pair title="Ability">You can move at your normal speed in medium armor that is made of metal. This does not grant proficiency in armor.</Pair>
<Pair title="At 5th Level">Whenever you are wearing metal armor, you reduce the armor check penalty by 1 (to a minimum of 0) and increase the maximum Dexterity bonus allowed by your armor by 1.</Pair>
<Pair title="At 10th Level">These bonuses becomes 2.</Pair>
<Pair title="At 15th Level">These bonuses increases to 3.</Pair>
</Ability>
<Ability id="dance-of-the-blades-ex" icon={["boost"]}>
<Pair single id="dance-of-the-blades-ex">Dance of the Blades (Ex)</Pair>
<Pair title="Passive Ability">Your base speed increases by 10 feet.</Pair>
<Pair title="At 7th Level">You gain a +1 bonus on attack rolls with a metal weapon in any round in which you move at least 10 feet.</Pair>
<Pair title="At 11th Level">The bonus on attack rolls becomes +2. As a <strong className="hl">move action</strong>, you can maneuver your weapon to create a shield of whirling steel around yourself until the start of your next turn; non-incorporeal melee and ranged attacks against you have a 20% miss chance while the shield is active. You must be wielding a metal weapon to use this ability.</Pair>
<Pair title="At 15th Level">The bonus on attack rolls increases to +3.</Pair>
<Pair title="At 19th Level">The bonus on attack rolls becomes +4.</Pair>
</Ability>
<Ability id="iron-constitution-su" icon={["def"]}>
<Pair single id="iron-constitution-su">Iron Constitution (Su)</Pair>
<Pair title="Passive Ability">You gain a bonus on Fortitude saves equal to 1 + <Link to="/misc/one_seventh">one-seventh</Link> of your oracle level.</Pair>
</Ability>
<Ability id="iron-skin-sp" icon={["def"]}>
<Pair single id="iron-skin-sp">Iron Skin (Sp)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, your skin hardens and takes on the appearance of iron, granting you DR 10/adamantine. This ability functions as <Link to="/spell/stoneskin">stoneskin</Link>, using your oracle level as the caster level, except it only affects you.</Pair>
<Pair title="At 15th Level">You can use this ability twice per day.</Pair>
</Ability>
<Ability id="iron-weapon-su" icon={["power"]}>
<Pair single id="iron-weapon-su">Iron Weapon (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">You can create a melee simple or martial weapon that lasts for 1 minute for every oracle level you possess. This weapon is appropriate for your size and entirely made of metal (even if it would normally include non-metal parts, such as a spear's shaft) but functions as if it were a normal weapon of its type. You are considered proficient with this weapon. The weapon disappears after 1 round if it leaves your grasp.</Pair>
<Pair title="At 3rd Level">The blade is made of cold iron.</Pair>
<Pair title="At 7th Level">The blade gains a +1 enhancement bonus.</Pair>
<Pair title="At 11th Level">The enhancement bonus becomes +2. The blade is made of adamantine.</Pair>
<Pair title="At 15th Level">The enhancement bonus increases to +3.</Pair>
<Pair title="At 19th Level">The enhancement bonus becomes +4.</Pair>
</Ability>
<Ability id="riddle-of-steel-su" icon={["boost"]}>
<Pair single id="riddle-of-steel-su" flavor="Your sacred bond with metal gives you insight into its form and function.">Riddle of Steel (Su)</Pair>
<Pair title="Ability">Once per day, you may spend 10 minutes meditating on the structure of a piece of unworked metal or ore to gain a +5 insight bonus on your next <Link to="/skill/craft">Craft</Link> check to make something using that metal.</Pair>
</Ability>
<Ability id="rusting-grasp-sp" icon={["touch","magic"]}>
<Pair single id="rusting-grasp-sp">Rusting Grasp (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can perform a melee touch attack that rusts iron, as the <Link to="/spell/rusting_grasp">rusting grasp</Link> spell.</Pair>
</Ability>
<Ability id="skill-at-arms-ex" icon={["power"]}>
<Pair single id="skill-at-arms-ex">Skill at Arms (Ex)</Pair>
<Pair title="Ability">You gain proficiency in all martial weapons and heavy armor.</Pair>
</Ability>
<Ability id="steel-scarf-su" icon={["melee"]}>
<Pair single id="steel-scarf-su">Steel Scarf (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Swift Action"><p>You can harden a scarf, sleeve, cloak, or other piece of your clothing into something as hard as steel that stretches out to be up to 30 feet long. You can then strike outward with it as if it were a weapon making a melee attack. For the purpose of this ability, you are proficient with this weapon. You can use the weapon to perform combat maneuvers.</p>
<p>Make a melee attack roll against a creature within 30 feet; you may use <Link to="/feat/weapon_finesse">Weapon Finesse</Link> with this attack. If you hit, the weapon deals slashing damage equal to 1d8 + <Link to="/misc/half">half</Link> of your oracle level. After this attack, the clothing returns to its normal length and hardness.</p>
<p>You do not threaten an area with this weapon and cannot use it to make attacks of opportunity.</p>
</Pair>
</Ability>
<Ability id="vision-in-iron-sp" icon={["magic"]}>
<Pair single id="vision-in-iron-sp">Vision in Iron (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 round/day per oracle level; these rounds need not be consecutive</Pair>
<Pair title="Ability">You can use any piece of polished metal at least the size of a dagger as a scrying device, as if using the spell <Link to="/spell/scrying">scrying</Link>.</Pair>
<Pair title="At 15th Level">This functions like <Link to="/spell/greater_scrying">greater scrying</Link>.</Pair>
</Ability>
<h3 id="mystery-metal-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power"]}>
<Pair single id="final-revelation" flavor="You become a master of iron and steel.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You gain the benefits of <Link to="/feat/weapon_focus">Weapon Focus</Link>, <Link to="/feat/greater_weapon_focus">Greater Weapon Focus</Link>, and <Link to="/feat/improved_critical">Improved Critical</Link> with any one metal weapon that you are proficient with.</Pair>
<Pair title="Passive Ability">Your armor is like a second skin to you - while wearing metal armor you are proficient with, the armor's maximum Dexterity bonus increases by +5 and you take no armor check penalty.</Pair>
<Pair title="Special">In addition, any metal you create with your magic (such as <em>wall of iron</em>) has its hardness increased by +10.</Pair>
</Ability>
</>};
const _nature = {hasJL:true,title: "Nature", jsx: <><div className="jumpList" id="mystery-nature-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-nature-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-nature-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-nature-nature">Nature</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 50</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/erastil">Erastil</Link>, <Link to="/faith/gozreh">Gozreh</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/climb">Climb</Link> (STR), <Link to="/skill/fly">Fly</Link> (DEX), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/ride">Ride</Link> (DEX), <Link to="/skill/survival">Survival</Link> (WIS), <Link to="/skill/swim">Swim</Link> (STR)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/charm_animal">Charm animal</Link></Pair>
<Pair plain title="4th"><Link to="/spell/barkskin">Barkskin</Link></Pair>
<Pair plain title="6th"><Link to="/spell/speak_with_plants">Speak with plants</Link></Pair>
<Pair plain title="8th"><Link to="/spell/grove_of_respite">Grove of respite</Link></Pair>
<Pair plain title="10th"><Link to="/spell/awaken">Awaken</Link></Pair>
<Pair plain title="12th"><Link to="/spell/stone_tell">Stone tell</Link></Pair>
<Pair plain title="14th"><Link to="/spell/creeping_doom">Creeping doom</Link></Pair>
<Pair plain title="16th"><Link to="/spell/animal_shapes">Animal shapes</Link></Pair>
<Pair plain title="18th"><Link to="/spell/world_wave">World wave</Link></Pair>
</Ability>
<h3 id="mystery-nature-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Nature mystery can choose from any of the following revelations.</p>
<Ability id="bonded-mount-su" icon={["power"]}>
<Pair single id="bonded-mount-su">Bonded Mount (Su)</Pair>
<Pair title="Ability">You gain the service of an unusually intelligent, strong, and loyal mount. The creature must be one that you are capable of riding and is suitable as a mount. A Medium oracle can select a <Link to="/companion/camel">camel</Link> or a <Link to="/companion/horse">horse</Link>. A Small oracle can select a <Link to="/companion/pony">pony</Link> or <Link to="/companion/wolf">wolf</Link>, but can also select a <Link to="/companion/boar">boar</Link> or a <Link to="/companion/dog">dog</Link> if she is at least 4th level. This mount functions as a druid's <Link to="/sidekick/animal_companion">animal companion</Link>, using your oracle level as your effective druid level. Bonded mounts have an Intelligence score of at least 6.</Pair>
</Ability>
<Ability id="erosion-touch-su" icon={["touch"]}>
<Pair single id="erosion-touch-su">Erosion Touch (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per three oracle levels<ByLevelPop levels={[[1,1],[3,2],[6,3],[9,4],[12,5],[15,6],[18,7]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">As a melee touch attack, you can deal 1d6 points of damage per level to objects or constructs. If used against an object in another creature's possession, treat this attack as a sunder combat maneuver.</Pair>
</Ability>
<Ability id="friend-to-the-animals-ex" icon={["learn","protect"]}>
<Pair single id="friend-to-the-animals-ex">Friend to the Animals (Ex)</Pair>
<Pair title="Ability">Add all <Link to="/spell/summon_natures_ally">summon nature's ally</Link> spells to your spell list. You must still select these spells using your allotment of spells known.</Pair>
<Pair title="Passive Ability">Animals within 30 feet of you receive a bonus on all saving throws equal to your Charisma modifier.</Pair>
</Ability>
<Ability id="life-leach-su" icon={["lower","aid"]}>
<Pair single id="life-leach-su" flavor="You can draw life force from the bodies of enemies and channel it into yourself.">Life Leach (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can drain the life essence from one living target within 30 feet. The target takes 1d6 points of damage per two levels you possess (maximum 10d6). You gain <Link to="/rule/temporary_hit_points">temporary hit points</Link> equal to the damage you deal. You can't gain more than the target's current hit points + the target's Constitution score (which is enough to kill the subject). The temporary hit points last a number of hours equal to your Charisma modifier. The target receives a Fortitude save to halve the damage (and the temporary hit points you gain).</Pair>
</Ability>
<Ability id="natural-divination-ex" icon={["def","boost"]}>
<Pair single id="natural-divination-ex">Natural Divination (Ex)</Pair>
<Pair title="Ability">You can read the entrails of a freshly killed animal or humanoid to gain an insight bonus equal to your Charisma modifier on one saving throw.</Pair>
<Pair title="Ability">Alternatively, by observing and interpreting the flights of birds, you may apply a +10 competence bonus on any one skill check.</Pair>
<Pair title="Ability">Finally, by charting marks in dirt or stone, or observing the behavior of sand when thrown into the wind, you gain a +4 insight bonus on one initiative check.</Pair>
<Pair title="Usage">Making a <em>natural divination</em> takes 10 minutes. You may use <em>natural divination</em> (in any combination) once per day plus a number of times equal to <Link to="/misc/one_fourth">one-fourth</Link> of your oracle level.</Pair>
<Pair title="Special">These bonuses must be used during the next 24 hours and you must declare you are using the bonus before the check or save is made.</Pair>
</Ability>
<Ability id="natures-whispers-ex" icon={["def"]}>
<Pair single id="natures-whispers-ex" flavor="You have become so attuned to the whispers of the natural world, from the croaking of frogs to the groaning of great boulders, that your surroundings constantly keep you preternaturally aware of danger.">Nature's Whispers (Ex)</Pair>
<Pair title="Passive Ability">You may add your Charisma modifier, instead of your Dexterity modifier, to your Armor Class and CMD. Any condition that would cause you to lose your Dexterity modifier to your Armor Class instead causes you to lose your Charisma modifier to your Armor Class.</Pair>
</Ability>
<Ability id="speak-with-animals-ex" icon={["magic"]}>
<Pair single id="speak-with-animals-ex">Speak with Animals (Ex)</Pair>
<Pair title="Choice">Choose a number of specific kinds of animal (eagle, fox, dog, and so on) equal to 1 + <Link to="/misc/one_third">one-third</Link> of your oracle level.</Pair>
<Pair title="Ability">You gain the ability to converse with those types of animal as if you were under the effects of <Link to="/spell/speak_with_animals">speak with animals</Link>.</Pair>
<Pair title="Special">As you gain levels, you choose new kinds of animals. (You are not locked into the number you gained when you first selected this revelation.)</Pair>
</Ability>
<Ability id="spirit-of-nature-su" icon={["def"]}>
<Pair single id="spirit-of-nature-su">Spirit of Nature (Su)</Pair>
<Pair title="Passive Ability">When in a natural setting, whenever you are reduced to negative hit points, you automatically stabilize.</Pair>
<Pair title="At 5th Level">You gain <Link to="/umr/fast_healing">fast healing</Link> 1 for 1d4 rounds whenever you are reduced to negative hit points.</Pair>
<Pair title="At 10th Level">This ability now works everywhere, even in civilized or wholly artificial realms.</Pair>
<Pair title="At 15th Level">You gain fast healing 3 for 1d4 rounds when reduced to negative hit points.</Pair>
</Ability>
<Ability id="transcendental-bond-su" icon={["magic"]}>
<Pair single id="transcendental-bond-su" flavor="You become so attuned to the common spirit shared by all living things that you can use it to communicate with allies.">Transcendental Bond (Su)</Pair>
<Pair title="Ability">You may communicate with your allies for a number of rounds per day equal to your oracle level as if using <Link to="/spell/telepathic_bond">telepathic bond</Link>. You may designate a number of creatures as your ally equal to your Charisma modifier. Designating a creature is a <strong className="hl">standard action</strong> that requires a touch.</Pair>
<Pair title="At 10th Level">You may use this bond to cast a touch spell on a designated ally once per day.</Pair>
</Ability>
<Ability id="undo-artifice-sp" icon={["magic"]}>
<Pair single id="undo-artifice-sp" flavor="You gain the ability to reduce a nonliving item to its component parts, essentially erasing the hand of artifice and rendering the item into a pile of raw natural materials.">Undo Artifice (Sp)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Ability">This effect acts as the spell <Link to="/spell/polymorph_any_object">polymorph any object</Link>, working on both magical and nonmagical nonliving objects. The duration is always permanent. Unlike <em>polymorph any object,</em> it cannot be used to mimic the effects of other spells.</Pair>
<Pair title="Special">Items subject to this effect receive a Fortitude saving throw to negate the effect. Magic items receive a circumstance bonus on this save equal to +1 for every 5,000 gp in the item's value.</Pair>
</Ability>
<h3 id="mystery-nature-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","magic","aid"]}>
<Pair single id="final-revelation" flavor="You have discovered the intrinsic secrets of life itself, granting you incredible control over your own body.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Full-Round Action">Once per day, you can surround yourself with an organic cocoon. While enclosed in the cocoon, you are considered <Link to="/misc/helpless">helpless</Link>. Eight hours later, you emerge having changed your type to plant, animal, or humanoid, gaining superficial physical characteristics as appropriate. This change does not alter your Hit Dice, hit points, saving throws, skill points, class skills, or proficiencies. Each time the transformation is made, you are cleansed of all poisons or diseases, are restored to full hit points, and heal all ability damage. You must select a new type every time the transformation is made.</Pair>
</Ability>
</>};
const _occult = {hasJL:true,title: "Occult", jsx: <><div className="jumpList" id="mystery-occult-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-occult-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-occult-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-occult-occult">Occult</h2>
<p><strong>Sources</strong> <Link to="/source/occult_mysteries">Occult Mysteries pg. 53</Link>, <Link to="/source/pathfinder_71_rasputin_must_die">Pathfinder #71: Rasputin Must Die! pg. 68</Link></p>
<p>You have an innate connection to the spirits of the dead.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/magdh">Magdh</Link>, <Link to="/faith/nethys">Nethys</Link>, <Link to="/faith/pharasma">Pharasma</Link>, <Link to="/faith/tsukiyo">Tsukiyo</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/disguise">Disguise</Link> (CHA), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/use_magic_device">Use Magic Device</Link> (CHA)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/unseen_servant">Unseen servant</Link></Pair>
<Pair plain title="4th"><Link to="/spell/spectral_hand">Spectral hand</Link></Pair>
<Pair plain title="6th"><Link to="/spell/clairaudience_clairvoyance">Clairaudience/clairvoyance</Link></Pair>
<Pair plain title="8th"><Link to="/spell/scrying">Scrying</Link></Pair>
<Pair plain title="10th"><Link to="/spell/contact_other_plane">Contact other plane</Link></Pair>
<Pair plain title="12th"><Link to="/spell/project_image">Project image</Link></Pair>
<Pair plain title="14th"><Link to="/spell/vision">Vision</Link></Pair>
<Pair plain title="16th"><Link to="/spell/moment_of_prescience">Moment of prescience</Link></Pair>
<Pair plain title="18th"><Link to="/spell/astral_projection">Astral projection</Link></Pair>
</Ability>
<h3 id="mystery-occult-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Occult mystery can choose from any of the following revelations.</p>
<Ability id="automatic-writing-su" icon={["magic"]}>
<Pair single id="automatic-writing-su">Automatic Writing (Su)</Pair>
<Pair title="Ability">Once per day, you can spend a full hour in uninterrupted meditation. During this period, your hands produce mysterious writing that pertains to the future.</Pair>
<Pair title="At 1st Level">The prophetic writing manifests as an <Link to="/spell/augury">augury</Link> spell with 90% effectiveness.</Pair>
<Pair title="At 5th Level">The writing takes the form of a <Link to="/spell/divination">divination</Link> spell with 90% effectiveness.</Pair>
<Pair title="At 8th Level">The writing manifests as a casting of <Link to="/spell/commune">commune</Link> with no material component required.</Pair>
</Ability>
<Ability id="brain-drain-su" icon={["magic"]}>
<Pair single id="brain-drain-su">Brain Drain (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action"><p>You can violently probe the mind of a single intelligent enemy within 100 feet. The target receives a Will save to negate the effect and immediately knows the source of this harmful mental prying. Those who fail this save are wracked with pain, taking 1d4 points of damage for every oracle level you possess.</p>
<p>After successfully attacking with this ability, you may use a <strong className="hl">full-round action</strong> to sort through the jumble of stolen thoughts and memories to make a single <Link to="/skill/knowledge">Knowledge</Link> check using the victim's skill bonus.</p>
</Pair>
<Pair title="Special">The randomly stolen thoughts remain in your mind for a number of rounds equal to your Charisma modifier. Treat the knowledge gained as if you had used <Link to="/spell/detect_thoughts">detect thoughts</Link>. This is a mind-affecting effect.</Pair>
</Ability>
<Ability id="ectoplasmic-armor-su" icon={["def"]}>
<Pair single id="ectoplasmic-armor-su">Ectoplasmic Armor (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can conjure armor made of ectoplasm that grants you a +4 armor bonus to AC. In addition, this armor functions as if it had the <Link to="/magic-enh/ghost_touch_a">ghost touch</Link> special ability.</Pair>
<Pair title="At 7th Level">The armor bonus becomes +6.</Pair>
<Pair title="At 11th Level">The armor bonus increases to +8.</Pair>
<Pair title="At 15th Level">The armor bonus becomes +10.</Pair>
<Pair title="At 19th Level">The armor bonus increases to +12.</Pair>
</Ability>
<Ability id="phantom-touch-su" icon={["touch"]}>
<Pair single id="phantom-touch-su">Phantom Touch (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that causes a living creature to become <Link to="/misc/shaken">shaken</Link>. This ability lasts for a number of rounds equal to <Link to="/misc/half">half</Link> your oracle level (minimum 1 round).</Pair>
<Pair title="At 5th Level">The target instead becomes <Link to="/misc/frightened">frightened</Link>.</Pair>
<Pair title="At 7th Level">The target becomes <Link to="/misc/panicked">panicked</Link>.</Pair>
</Ability>
<Ability id="project-psyche-su" icon={["magic"]}>
<Pair single id="project-psyche-su" flavor="You can project your psyche into another vessel.">Project Psyche (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you can possess another creature as if using the <Link to="/spell/magic_jar">magic jar</Link> spell, though this does not require a receptacle. You must be adjacent to the target creature, which receives a Will save against the effect.</Pair>
</Ability>
<Ability id="shroud-of-retribution-su" icon={["def"]}>
<Pair single id="shroud-of-retribution-su">Shroud of Retribution (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Immediate Action"><p>You can summon a shroud of spirits that reflects your attackers' damage back onto them. Any creature that strikes you deals normal damage to you, but at the same time the attacker takes force damage equal to 1d8 + half of your oracle level.</p>
<p>This effect lasts until the end of your next turn.</p>
</Pair>
</Ability>
<Ability id="spectral-spells-su" icon={["power"]}>
<Pair single id="spectral-spells-su">Spectral Spells (Su)</Pair>
<Pair title="Ability">You gain <Link to="/feat/ectoplasmic_spell">Ectoplasmic Spell</Link> as a bonus feat.</Pair>
<Pair title="Standard Action">You can cast a spell with the Ectoplasmic Spell metamagic feat without increasing the level of the spell.</Pair>
<Pair title="Usage">1 time/day + 1 per three oracle levels beyond 4th<ByLevelPop levels={[[1,1],[7,2],[11,3],[15,4],[19,5]]} unit="time" postText="/day" /></Pair>
</Ability>
<Ability id="spirit-walk-su" icon={["power","def"]}>
<Pair single id="spirit-walk-su">Spirit Walk (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">Once per day, you can become incorporeal and invisible. While in this form, you can move in any direction and pass through solid objects. You can take no actions other than to move while in this form. You remain in this form for a number of rounds equal to your oracle level, but you can end this effect prematurely as a <strong className="hl">standard action</strong>.</Pair>
<Pair title="At 15th Level">You can use this ability twice a day.</Pair>
</Ability>
<Ability id="sure-soul-su" icon={["def"]}>
<Pair single id="sure-soul-su">Sure Soul (Su)</Pair>
<Pair title="Passive Ability">Because of your experience with possessing spirits, you gain a +2 insight bonus on saving throws against possession effects such as <em>magic jar,</em> a <Link to="/template/ghost">ghost's</Link> <em>malevolence</em> ability, or domination effects.</Pair>
<Pair title="At 7th Level">This bonus also applies against death effects and mind-affecting effects.</Pair>
<Pair title="At 11th Level">The bonus increases to +4.</Pair>
</Ability>
<Ability id="voice-of-the-grave-su" icon={["magic"]}>
<Pair single id="voice-of-the-grave-su">Voice of the Grave (Su)</Pair>
<Pair title="Usage">1 round/day per oracle level; these rounds need not be consecutive</Pair>
<Pair title="Ability">You can <Link to="/spell/speak_with_dead">speak with dead</Link>, as per the spell.</Pair>
<Pair title="At 5th Level">The dead creature you question takes -2 penalty on its Will save to resist this effect.</Pair>
<Pair title="At 10th Level">The penalty becomes -4.</Pair>
<Pair title="At 15th Level">The penalty increases to -6.</Pair>
<Pair title="At 20th Level">The penalty becomes -8.</Pair>
</Ability>
<h3 id="mystery-occult-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","magic"]}>
<Pair single id="final-revelation" flavor="You become one with the spirits.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You become immune to death effects, exhaustion, fatigue, nausea, negative levels, and the sickened condition. Should you die, you rise again 2d4 days later as a <Link to="/template/ghost">ghost</Link>.</Pair>
<Pair title="Ability">You can cast <em>astral projection</em> and <Link to="/spell/true_seeing">true seeing</Link> once per day as spell-like abilities without requiring material components.</Pair>
</Ability>
</>};
const _outer_rifts = {hasJL:true,title: "Outer Rifts", jsx: <><div className="jumpList" id="mystery-outer_rifts-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-outer_rifts-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-outer_rifts-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-outer_rifts-outer-rifts">Outer Rifts</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_magic">Inner Sea Magic pg. 31</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/iomedae">Iomedae</Link>, <Link to="/faith/groetus">Groetus</Link>, <Link to="/faith/lamashtu">Lamashtu</Link>, <Link to="/main/faiths_pantheons">demon lords</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/fly">Fly</Link> (DEX), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/endure_elements">Endure elements</Link></Pair>
<Pair plain title="4th"><Link to="/spell/resist_energy">Resist energy</Link></Pair>
<Pair plain title="6th"><Link to="/spell/vermin_shape_i">Vermin shape I</Link></Pair>
<Pair plain title="8th"><Link to="/spell/confusion">Confusion</Link></Pair>
<Pair plain title="10th"><Link to="/spell/lesser_planar_binding">Lesser planar binding</Link></Pair>
<Pair plain title="12th"><Link to="/spell/planar_binding">Planar binding</Link></Pair>
<Pair plain title="14th"><Link to="/spell/insanity">Insanity</Link></Pair>
<Pair plain title="16th"><Link to="/spell/greater_planar_binding">Greater planar binding</Link></Pair>
<Pair plain title="18th"><Link to="/spell/imprisonment">Imprisonment</Link></Pair>
</Ability>
<h3 id="mystery-outer_rifts-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Outer Rifts mystery can choose from any of the following revelations.</p>
<Ability id="balefire-su" icon={["magic","lower"]}>
<Pair single id="balefire-su" flavor="You call upon the cleansing or searing fires of the Outer Rifts to burn your foes.">Balefire (Su)</Pair>
<Pair title="Standard Action">One target within 30 feet is wreathed in screaming flames and takes 1d6 points of fire damage per level. A successful Reflex save halves this damage.</Pair>
<Pair title="At 1st Level">You can use this ability once per day.</Pair>
<Pair title="At 10th Level">The fire's howls cause any creatures damaged by it to be <Link to="/misc/staggered">staggered</Link> for 1 round. In addition, you can use this ability twice a day.</Pair>
<Pair title="At 15th Level">Creatures who fail their saves against the <em>balefire</em> are staggered for 1d4 rounds and <Link to="/misc/stunned">stunned</Link> for 1 round.</Pair>
</Ability>
<Ability id="demonhide-su" icon={["def"]}>
<Pair single id="demonhide-su">Demonhide (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You alter your flesh to be as tough as a demon's hide, granting you a +4 armor bonus.</Pair>
<Pair title="At 7th Level">The armor bonus becomes +6.</Pair>
<Pair title="At 11th Level">The armor bonus increases to +8.</Pair>
<Pair title="At 13th Level">This armor also grants you DR 5/cold iron.</Pair>
<Pair title="At 15th Level">The armor bonus becomes +10.</Pair>
<Pair title="At 19th Level">The armor bonus increases to +12.</Pair>
</Ability>
<Ability id="dread-resilience-ex" icon={["boost"]}>
<Pair single id="dread-resilience-ex" flavor="You have been hardened by exposure to the otherworldly energies of the Outer Rifts, and you just keep getting tougher.">Dread Resilience (Ex)</Pair>
<Pair title="Prerequisites">9th-level oracle</Pair>
<Pair title="Passive Ability">You gain a +1 inherent bonus to Constitution upon taking this revelation and another for every four oracle levels gained thereafter.</Pair>
</Ability>
<Ability id="planar-haze-su" icon={["magic"]}>
<Pair single id="planar-haze-su" flavor="You can fill an area with the smoky miasma of the Outer Rifts.">Planar Haze (Su)</Pair>
<Pair title="Swift Action">Once per day when you cast a spell that has an area, you may also fill that area with a thick haze that acts as <Link to="/spell/obscuring_mist">obscuring mist</Link>, except it originates at the center of your spell effect and cannot expand beyond the spell's area.</Pair>
<Pair title="At 7th Level">You can do this twice a day.</Pair>
<Pair title="At 10th Level">The haze functions as <Link to="/spell/fog_cloud">fog cloud</Link>.</Pair>
<Pair title="At 14th Level">You can use this ability three times a day.</Pair>
</Ability>
<Ability id="planar-infusion-su" icon={["magic","boom"]}>
<Pair single id="planar-infusion-su">Planar Infusion (Su)</Pair>
<Pair title="Prerequisites">You must be chaotic and/or evil.</Pair>
<Pair title="Standard Action"><p>Once per day, you can cause a 20-foot-<Link to="/misc/spread">spread</Link> to gain either the mildly chaotic-aligned or mildly evil-aligned <Link to="/rule/planar_traits">planar trait</Link> for a number of rounds equal to your oracle level.</p>
<p>Lawful creatures in a chaotic-aligned area take a -2 circumstance penalty on all Charisma-based checks, as do good creatures in an evil-aligned area.</p>
</Pair>
<Pair title="At 11th Level">The infusion makes the area strongly aligned, which causes the -2 circumstance penalty to apply on all Intelligence-, Wisdom-, and Charisma-based checks made by any creature that lacks the matching alignment component (these penalties stack with those from the lower-level effect).</Pair>
<Pair title="Special">You can only infuse an area with an alignment that matches a component of your own alignment.</Pair>
</Ability>
<Ability id="rift-magic-su" icon={["boost"]}>
<Pair single id="rift-magic-su">Rift Magic (Su)</Pair>
<Pair title="Passive Ability">Your spells gain a +4 bonus on caster level checks made to overcome the spell resistance of chaotic outsiders and evil outsiders.</Pair>
</Ability>
<Ability id="rift-weapon-su" icon={["boost"]}>
<Pair single id="rift-weapon-su" flavor="Your understanding of the powers that move through the Outer Rifts allows you to imbue weapons with the ability to penetrate the defenses of creatures native to other planes.">Rift Weapon (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">Once per day, you can touch one weapon (or a group of up to 20 similar pieces of ammunition) and give it the ability to penetrate DR/cold iron for 1 minute per caster level.</Pair>
<Pair title="At 9th Level">You can also grant the additional ability to bypass either DR/good and DR/law.</Pair>
</Ability>
<Ability id="telepathy-su" icon={["power"]}>
<Pair single id="telepathy-su">Telepathy (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Ability">You can mentally communicate with any other creature within 100 feet that has a language, as per the telepathy power of <Link to="/family/demon">demons</Link> and <Link to="/family/angel">angels</Link>.</Pair>
</Ability>
<Ability id="unearthly-terrain-su" icon={["magic"]}>
<Pair single id="unearthly-terrain-su" flavor="You can twist the material world into the harsh, jagged edges and uneven angles of the outer planes.">Unearthly Terrain (Su)</Pair>
<Pair title="Usage">3 + Charisma bonus times/day</Pair>
<Pair title="Standard Action">You can turn one 20-foot square into <Link to="/rule/difficult_terrain">difficult terrain</Link> for 1 round per level.</Pair>
</Ability>
<Ability id="wings-of-terror-su" icon={["power","boost"]}>
<Pair single id="wings-of-terror-su">Wings of Terror (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability">You can manifest a pair of enormous, bat-like demon wings that grant you a fly speed of 60 feet with average maneuverability and a +4 bonus on <Link to="/skill/intimidate">Intimidate</Link> checks.</Pair>
<Pair title="At 10th Level">Your speed increases to 90 feet, your maneuverability increases to good, and the bonus increases to +8 on Intimidate checks.</Pair>
</Ability>
<h3 id="mystery-outer_rifts-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["magic"]}>
<Pair single id="final-revelation">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You gain the ability to open rifts between planes. This allows you to use <Link to="/spell/gate">gate</Link> as a spell-like ability once per day.</Pair>
<Pair title="Special">If you use this ability to call creatures, you still need to provide 10,000 gp in offerings to secure the creature's aid.</Pair>
</Ability>
</>};
const _reaper = {hasJL:true,title: "Reaper", jsx: <><div className="jumpList" id="mystery-reaper-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-reaper-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-reaper-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-reaper-reaper">Reaper</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_139_the_dead_road">Pathfinder #139: The Dead Road pg. 66</Link></p>
<p>Oracles with the reaper mystery strive to quiet restless souls, end lives, and send souls to their final reward.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/achaekek">Achaekek</Link>, <Link to="/faith/groetus">Groetus</Link>, <Link to="/faith/pharasma">Pharasma</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/perception">Perception</Link> (WIS), <Link to="/skill/stealth">Stealth</Link> (DEX), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/chill_touch">Chill touch</Link></Pair>
<Pair plain title="4th"><Link to="/spell/calm_spirit">Calm spirit</Link></Pair>
<Pair plain title="6th"><Link to="/spell/sands_of_time">Sands of time</Link></Pair>
<Pair plain title="8th"><Link to="/spell/purge_spirit">Purge spirit</Link></Pair>
<Pair plain title="10th"><Link to="/spell/slay_living">Slay living</Link></Pair>
<Pair plain title="12th"><Link to="/spell/undeath_to_death">Undeath to death</Link></Pair>
<Pair plain title="14th"><Link to="/spell/destruction">Destruction</Link></Pair>
<Pair plain title="16th"><Link to="/spell/horrid_wilting">Horrid wilting</Link></Pair>
<Pair plain title="18th"><Link to="/spell/wail_of_the_banshee">Wail of the banshee</Link></Pair>
</Ability>
<h3 id="mystery-reaper-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Reaper mystery can choose from any of the following revelations.</p>
<Ability id="deaths-embrace-su" icon={["power","melee"]}>
<Pair single id="deaths-embrace-su">Death's Embrace (Su)</Pair>
<Pair title="Ability">You gain <Link to="/feat/improved_grapple">Improved Grapple</Link> as a bonus feat, even if you do not meet its prerequisites.</Pair>
<Pair title="Ability">Once per round when you succeed at a <Link to="/rule/grapple">grapple</Link> combat maneuver check, you can deal 1d6 points of negative energy damage to the target of your grapple.</Pair>
<Pair title="At 5th Level">This damage becomes 2d6.</Pair>
<Pair title="At 10th Level">This damage increases to 3d6.</Pair>
<Pair title="At 15th Level">This damage becomes 4d6.</Pair>
<Pair title="At 20th Level">This damage increases to 5d6.</Pair>
</Ability>
<Ability id="haunt-channeler-su" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="haunt-channeler-su">Haunt Channeler (Su)</Pair>
<Pair title="Prerequisites">5th-level oracle</Pair>
<Pair title="Ability">You gain the <Link to="/class/medium">medium's</Link> <em>haunt channeler</em> class feature with an effective medium level equal to your oracle level - 2.</Pair>
</Ability>
<Ability id="haunt-channeler-su" extraClasses="subAbility" icon={["boost","melee"]}>
<Pair single id="haunt-channeler-su" flavor="Text from the medium class ability.">Haunt Channeler (Su)</Pair>
<Pair title="Passive Ability">You can always act on the surprise round against a haunt.</Pair>
<Pair title="Ability">Your touch funnels a portion of the haunt into yourself, dealing 1d6 points of damage to the haunt per 2 medium levels you possess as if via positive energy and allowing you to ask the haunt a single question. The haunt can answer the question however it chooses.</Pair>
<Pair title="Ability">Additionally, you can forgo your saving throw against a haunt's effects to funnel the haunt entirely into yourself. If you do so, you suffer the haunt's full effect, but the haunt doesn't affect anyone else (even if it normally would). The haunt then gains control of your body for 24 hours. Once per minute, you can attempt to end this possession early by succeeding at a Will save (DC = 20 + 1/2 your medium level).</Pair>
</Ability>
<Ability id="moral-crisis-su" icon={["lower"]}>
<Pair single id="moral-crisis-su">Moral Crisis (Su)</Pair>
<Pair title="Standard Action">You can target a living creature within 30 feet of you, reminding it of its moral failings. The target must succeed at a Will save or be <Link to="/misc/staggered">staggered</Link> for a number of rounds equal to your oracle level.</Pair>
<Pair title="Special">The target can attempt a new saving throw at the end of each of its turns to end this effect. This is a mind-affecting emotion effect.</Pair>
</Ability>
<Ability id="obliterate-memory-sp" icon={["magic"]}>
<Pair single id="obliterate-memory-sp">Obliterate Memory (Sp)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Standard Action"><p>Once per day, you can target a creature within 30 feet and eliminate all memory of an event the target experienced, as <Link to="/spell/modify_memory">modify memory</Link>. A target can attempt a Will save to negate this effect.</p>
<p>In addition, you can cause an account of the memory erased by this ability to appear on a blank page of any book you are carrying.</p>
</Pair>
<Pair title="At 15th Level">You may use this ability twice per day.</Pair>
</Ability>
<Ability id="pale-horse-sp" icon={["magic"]}>
<Pair single id="pale-horse-sp">Pale Horse (Sp)</Pair>
<Pair title="Prerequisites">5th-level oracle</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can summon a <Link to="/spell/phantom_steed">phantom steed</Link>, as the spell.</Pair>
</Ability>
<Ability id="return-to-dust-su" icon={["magic"]}>
<Pair single id="return-to-dust-su">Return to Dust (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">You call upon the inexorable ravages of time and entropy to damage an object or undead creature within 30 feet, dealing 1d6 points of damage per 2 oracle levels you have, ignoring hardness and damage reduction.</Pair>
<Pair title="Special">If used against an undead creature or an object in another creature's possession, the undead creature or the creature possessing the object can attempt a Reflex saving throw to halve the damage</Pair>
</Ability>
<Ability id="spectral-spells-su" icon={["power"]}>
<Pair single id="spectral-spells-su">Spectral Spells (Su)</Pair>
<Pair title="Ability">You gain <Link to="/feat/ectoplasmic_spell">Ectoplasmic Spell</Link> as a bonus feat.</Pair>
<Pair title="Standard Action">You can cast a spell with the Ectoplasmic Spell metamagic feat without increasing the level of the spell.</Pair>
<Pair title="Usage">1 time/day + 1 per three oracle levels beyond 4th<ByLevelPop levels={[[1,1],[7,2],[11,3],[15,4],[19,5]]} unit="time" postText="/day" /></Pair>
</Ability>
<Ability id="spirit-touch-su" icon={["boost"]}>
<Pair single id="spirit-touch-su">Spirit Touch (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can touch one weapon to grant it the <Link to="/magic-enh/ghost_touch">ghost touch</Link> special ability for a number of rounds equal to your Charisma modifier.</Pair>
<Pair title="At 11th Level">You can spend two uses of this ability to grant it the ghost touch and <Link to="/magic-enh/bane">undead bane</Link> special abilities.</Pair>
</Ability>
<Ability id="terminal-aura-su" icon={["aura","lower"]}>
<Pair single id="terminal-aura-su">Terminal Aura (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Passive Ability"><p>You gain an aura with a 10-foot radius; any creature within that has fewer than 0 hit points but is stable must succeed at a Will save or be affected by the spell <Link to="/spell/bleed">bleed</Link>. A dying creature within range of this aura does not receive a Constitution check to stabilize unless it succeeds at a Will save, but it can still be healed as normal.</p>
<p>A creature with <Link to="/umr/fast_healing">fast healing</Link> or <Link to="/umr/regeneration">regeneration</Link> must also succeed at a Will save every round or that ability does not function for 1 round.</p>
</Pair>
<Pair title="Special">You can suppress and resume this aura as a <strong className="hl">free action</strong>.</Pair>
</Ability>
<Ability id="true-death-su" icon={["lower"]}>
<Pair single id="true-death-su">True Death (Su)</Pair>
<Pair title="Ability">Those slain by your spells or by one of your attacks that deals negative energy becomes more difficult to bring back from the dead. Spellcasters attempting to bring such a creature back from the dead using <Link to="/spell/raise_dead">raise dead</Link> or similar magic must succeed at a caster level check with a DC equal to 15 + your oracle level or the spell fails and the material component is wasted.</Pair>
<Pair title="Special">A successful casting of <Link to="/spell/remove_curse">remove curse</Link> (DC = 10 + your oracle level) before attempting to bring the creature back from the dead suppresses this effect for 1 minute.</Pair>
</Ability>
<h3 id="mystery-reaper-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["boost","lower","power"]}>
<Pair single id="final-revelation" flavor="You are a true reaper of death and no soul can escape your sight.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You automatically confirm critical hits and creatures automatically fail Fortitude saves against your <Link to="/misc/coup_de_grace">coup de grace</Link> attempts.</Pair>
<Pair title="Ability">In addition, you can notice, locate, and distinguish between living and undead creatures within 60 feet, just as if you had the <Link to="/umr/blindsense">blindsense</Link> ability. This sense does not allow you to detect objects, but it does allow you to notice living things that are not creatures.</Pair>
</Ability>
</>};
const _shadow = {hasJL:true,title: "Shadow", jsx: <><div className="jumpList" id="mystery-shadow-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-shadow-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-shadow-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-shadow-shadow">Shadow</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_shadows">Blood of Shadows pg. 12</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/groetus">Groetus</Link>, <Link to="/faith/lao_shu_po">Lao Shu Po</Link>, <Link to="/faith/tsukiyo">Tsukiyo</Link>, <Link to="/faith/zon_kuthon">Zon-Kuthon</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/disguise">Disguise</Link> (CHA), <Link to="/skill/knowledge_dungeoneering">Knowledge (dungeoneering)</Link> (INT), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/blurred_movement">Blurred movement</Link></Pair>
<Pair plain title="4th"><Link to="/spell/invisibility">Invisibility</Link></Pair>
<Pair plain title="6th"><Link to="/spell/deeper_darkness">Deeper darkness</Link></Pair>
<Pair plain title="8th"><Link to="/spell/shadow_step">Shadow step</Link></Pair>
<Pair plain title="10th"><Link to="/spell/vampiric_shadow_shield">Vampiric shadow shield</Link></Pair>
<Pair plain title="12th"><Link to="/spell/shadow_walk">Shadow walk</Link></Pair>
<Pair plain title="14th"><Link to="/spell/mass_invisibility">Mass invisibility</Link></Pair>
<Pair plain title="16th"><Link to="/spell/greater_shadow_evocation">Greater shadow evocation</Link></Pair>
<Pair plain title="18th"><Link to="/spell/shades">Shades</Link></Pair>
</Ability>
<h3 id="mystery-shadow-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Shadow mystery can choose from any of the following revelations.</p>
<Ability id="army-of-darkness-su" icon={["boost"]}>
<Pair single id="army-of-darkness-su">Army of Darkness (Su)</Pair>
<Pair title="Ability">Whenever you cast a <Link to="/spell/summon_monster">summon monster</Link> spell and summon a creature that normally has the <Link to="/template/celestial">celestial</Link> or <Link to="/template/fiendish">fiendish</Link> template, you can instead summon it with the <Link to="/template/shadow_creature">shadow creature</Link> template.</Pair>
<Pair title="Special">This revelation counts as having the <Link to="/feat/spell_focus">Spell Focus</Link> (conjuration) feat for the purpose of meeting the prerequisites of the <Link to="/feat/augment_summoning">Augment Summoning</Link> feat, as well as any feat that lists Augment Summoning as a prerequisite.</Pair>
</Ability>
<Ability id="cloak-of-darkness-su" icon={["def"]}>
<Pair single id="cloak-of-darkness-su" flavor={<>This ability functions as the <Link to="/mystery/dark_tapestry">dark tapestry</Link> mystery revelation of the same name.</>}>Cloak of Darkness (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You conjure a cloak of shadowy darkness that grants you a +4 armor bonus and a +2 circumstance bonus on <Link to="/skill/stealth">Stealth</Link> checks.</Pair>
<Pair title="At 7th Level">These bonuses become +6 and +4, respectively.</Pair>
<Pair title="At 11th Level">These bonuses become +8 and +6, respectively.</Pair>
<Pair title="At 15th Level">These bonuses become +10 and +8, respectively.</Pair>
<Pair title="At 19th Level">These bonuses become +12 and +10, respectively.</Pair>
</Ability>
<Ability id="dark-secrets-su" icon={["learn"]}>
<Pair single id="dark-secrets-su" flavor="You learn the hidden secrets surrounding the casting of shadow spells.">Dark Secrets (Su)</Pair>
<Pair title="Ability">You can add a number of spells from the <Link to="/main/spells_sorcerer">sorcerer</Link>/<Link to="/main/spells_wizard">wizard</Link> spell list equal to your Charisma modifier (minimum 1, maximum equal to half your oracle level) to your spell list and your list of spells known as divine spells. These have a spell level equal to their sorcerer/wizard spell level.</Pair>
<Pair title="Special"><p>You can add only illusion spells from the shadow subschool or spells with the darkness descriptor to your list of spells known in this manner.</p>
<p>Each time you gain an oracle level after taking this revelation, you can choose to replace one of these spells for a new appropriate spell on the sorcerer/wizard spell list.</p>
</Pair>
</Ability>
<Ability id="living-shadow-sp" icon={["magic","def"]}>
<Pair single id="living-shadow-sp" flavor="Your body dissolves, and you become a living shadow.">Living Shadow (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability">This ability functions as <Link to="/spell/gaseous_form">gaseous form</Link>.</Pair>
<Pair title="At 14th Level">This ability functions as <Link to="/spell/shadow_body">shadow body</Link> instead, except you also gain DR 10/magic and become immune to poison, sneak attacks, and critical hits as if also using <em>gaseous form.</em></Pair>
</Ability>
<Ability id="pierce-the-shadows-su" icon={["power"]}>
<Pair single id="pierce-the-shadows-su" flavor="The shadows step aside from your baleful gaze, affording you sight in even the deepest darkness.">Pierce the Shadows (Su)</Pair>
<Pair title="Ability">You gain darkvision 60 feet. If you already have darkvision, increase your existing darkvision by 60 feet instead.</Pair>
<Pair title="At 11th Level">You can see perfectly in darkness of any kind, even in absolute darkness or the darkness created by a <em>deeper darkness</em> spell.</Pair>
</Ability>
<Ability id="shadow-armament-su" icon={["magic"]}>
<Pair single id="shadow-armament-su">Shadow Armament (Su)</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability"><p>You can create a quasi-real simple or martial masterwork weapon appropriate for your current size. You are considered proficient with this weapon.</p>
<p>The first time you hit a creature with this weapon, that creature can attempt a Will save to disbelieve; failure means the weapon deals damage normally, while success means the creature takes only 1 point of damage from the weapon's attacks. The weapon deals only 1 point of damage to objects. At 3rd level, and again at 11th level and 19th level, the weapon gains a cumulative +1 enhancement bonus.</p>
</Pair>
<Pair title="At 3rd Level">The weapon gains a +1 enhancement bonus.</Pair>
<Pair title="At 7th Level">The weapon gains either the <Link to="/magic-enh/frost">frost</Link> or <Link to="/magic-enh/keen">keen</Link> weapon special ability, chosen when the weapon is created. These abilities don't function against a target that succeeds at its Will save.</Pair>
<Pair title="At 11th Level">The enhancement bonus becomes +2.</Pair>
<Pair title="At 15th Level">The weapon deals minimum damage (as if it had rolled a 1 on each of its damage dice) against targets that succeed at their saves instead of 1 point of damage.</Pair>
<Pair title="At 19th Level">The enhancement bonus increases to +3.</Pair>
<Pair title="Special">The weapon disappears after 1 round if it leaves your grasp.</Pair>
</Ability>
<Ability id="shadow-mastery-su" icon={["boost"]}>
<Pair single id="shadow-mastery-su">Shadow Mastery (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">Whenever you cast an illusion spell from the shadow subschool, increase the strength of such spells by 1% per oracle level you have.</Pair>
</Ability>
<Ability id="shadow-projection-su" icon={["magic"]}>
<Pair single id="shadow-projection-su">Shadow Projection (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 hour/day per two oracle levels; these hours need not be consecutive, but they must be spent in 1-hour increments<ByLevelPop levels={[[7,3],[8,4],[10,5],[12,6],[14,7],[16,8],[18,9],[20,10]]} unit="hour" postText="/day" /></Pair>
<Pair title="Ability"><p>You infuse your life force and psyche into your shadow, causing it to separate from your body and act as an independent creature. This ability functions as <Link to="/spell/shadow_projection">shadow projection</Link> except as follows.</p>
<p>Your shadow has the <Link to="/type/outsider">outsider</Link> type and the <Link to="/subtype/phantom">phantom</Link> subtype instead of the undead type. As a result, this ability does not have the evil descriptor and your shadow cannot be <Link to="/feat/turn_undead">turned</Link> or affected as undead (though it can be affected as an outsider). Your shadow's hit points are not replenished between uses, although your shadow can be healed in the same manner as any other outsider. When this ability isn't in use, any healing done to you also heals your shadow for an equal amount.</p>
</Pair>
</Ability>
<Ability id="stealth-mastery-ex" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="stealth-mastery-ex">Stealth Mastery (Ex)</Pair>
<Pair title="Ability">You gain <Link to="/feat/skill_focus">Skill Focus</Link> with the <Link to="/skill/stealth">Stealth</Link> skill.</Pair>
<Pair title="At 8th Level">You gain <Link to="/feat/signature_skill">Signature Skill</Link> with the Stealth skill, even if you don't meet the feat's prerequisites.</Pair>
<Pair title="At 16th Level">You gain the <em>hide in plain sight</em> <Link to="/pclass/shadowdancer">shadowdancer</Link> class feature.</Pair>
</Ability>
<Ability id="hide-in-plain-sight-su" extraClasses="subAbility" icon={["def"]}>
<Pair single id="hide-in-plain-sight-su" flavor="Text from the shadowdancer class ability.">Hide in Plain Sight (Su)</Pair>
<Pair title="Ability">A shadowdancer can use the Stealth skill even while being observed. As long as she is within 10 feet of an area of <Link to="/rule/dim_light">dim light</Link>, a shadowdancer can hide herself from view in the open without anything to actually hide behind. She cannot, however, hide in her own shadow.</Pair>
</Ability>
<Ability id="wings-of-darkness-su" icon={["power"]}>
<Pair single id="wings-of-darkness-su" flavor={<>This ability functions as the <Link to="/mystery/dark_tapestry">dark tapestry</Link> mystery revelation of the same name.</>}>Wings of Darkness (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Swift Action">You can manifest a set of translucent, inky wings that grant you a fly speed of 60 feet with good maneuverability.</Pair>
<Pair title="At 11th Level">You can use these wings to fly as if with <Link to="/spell/overland_flight">overland flight</Link> once per day. Used in this way, the ability lasts for up to 1 hour per level, and counts as your total use of this ability for the day.</Pair>
</Ability>
<h3 id="mystery-shadow-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def"]}>
<Pair single id="final-revelation" flavor="Your body becomes permanently suffused with the essence of the Shadow Plane.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/regeneration">regeneration</Link> 5 while in dim light or darkness and immunity to cold, critical hits, and sneak attacks. Your regeneration is suppressed while in any level of illumination brighter than dim light.</Pair>
<Pair title="Ability">Any spells you cast of the shadow subschool or with the darkness descriptor are automatically <Link to="/feat/enlarged">enlarged</Link> without affecting their spell level.</Pair>
</Ability>
</>};
const _solar = {hasJL:true,title: "Solar", jsx: <><div className="jumpList" id="mystery-solar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-solar-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-solar-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-solar-solar">Solar</h2>
<p><strong>Sources</strong> <Link to="/source/the_harrow_handbook">The Harrow Handbook pg. 26</Link></p>
<p>Aimless wanderers and restless nomads, oracles of the solar mystery uncover meaning in the ever-changing positions of the sun and the stars in the sky.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/desna">Desna</Link>, <Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/iomedae">Iomedae</Link>, <Link to="/faith/keltheald">Keltheald</Link>, <Link to="/faith/lalaci">Lalaci</Link>, <Link to="/faith/nurgal">Nurgal</Link>, <Link to="/faith/sarenrae">Sarenrae</Link>, <Link to="/faith/ymeri">Ymeri</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/fly">Fly</Link> (DEX), <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> (INT), <Link to="/skill/linguistics">Linguistics</Link> (INT), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/faerie_fire">Faerie fire</Link></Pair>
<Pair plain title="4th"><Link to="/spell/flaming_sphere">Flaming sphere</Link></Pair>
<Pair plain title="6th"><Link to="/spell/daylight">Daylight</Link></Pair>
<Pair plain title="8th"><Link to="/spell/dimension_door">Dimension door</Link></Pair>
<Pair plain title="10th"><Link to="/spell/planar_adaptation">Planar adaptation</Link></Pair>
<Pair plain title="12th"><Link to="/spell/sirocco">Sirocco</Link></Pair>
<Pair plain title="14th"><Link to="/spell/sunbeam">Sunbeam</Link></Pair>
<Pair plain title="16th"><Link to="/spell/sunburst">Sunburst</Link></Pair>
<Pair plain title="18th"><Link to="/spell/prismatic_sphere">Prismatic sphere</Link></Pair>
</Ability>
<h3 id="mystery-solar-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Solar mystery can choose from any of the following revelations.</p>
<Ability id="astral-caravan-su" icon={["magic"]}>
<Pair single id="astral-caravan-su">Astral Caravan (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Full-Round Action">You can step into the planar border where the Astral Plane abuts the Material Plane, pulling up to one additional person per class level with you. You can't travel fully into the Astral Plane or any of the other planes it borders, but while using this ability you can cover incredible distances, traversing 50 miles per hour, as per the <Link to="/spell/shadow_walk">shadow walk</Link> spell.</Pair>
</Ability>
<Ability id="blistered-caress-su" icon={["touch"]}>
<Pair single id="blistered-caress-su" flavor="You can channel the hostile, unforgiving heat of the sun into your touch.">Blistered Caress (Su)</Pair>
<Pair title="Ability">You make a melee touch attack that deals 1d8 points of fire damage per 2 oracle levels (Fortitude half). Against a plant creature, this touch heals or damages the creature (your choice) for 1d6 points of fire damage per oracle level.</Pair>
<Pair title="At 1st Level">You can use this attack once a day.</Pair>
<Pair title="At 7th Level">A creature that fails its save against this revelation becomes <Link to="/misc/sickened">sickened</Link> for 1d4 hours in addition to taking fire damage.</Pair>
<Pair title="At 10th Level">You can use this twice a day.</Pair>
<Pair title="At 15th Level">Your touch is so intense that a creature that fails its save is also <Link to="/misc/staggered">staggered</Link> for 1d6 rounds.</Pair>
</Ability>
<Ability id="luminous-form-su" icon={["def","lower"]}>
<Pair single id="luminous-form-su">Luminous Form (Su)</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability">You can transform your body into churning light, granting you the effects of <Link to="/spell/blur">blur</Link> and causing your body to shed light as a <Link to="/eq-misc/sunrod">sunrod</Link>.</Pair>
<Pair title="At 7th Level">Creatures that end their turn adjacent to your <em>luminous form</em> become <Link to="/misc/blinded">blinded</Link> for 1 round (Fortitude negates).</Pair>
<Pair title="At 13th Level">Creatures that end their turn adjacent to your <em>luminous form</em> are blinded for 1d4 rounds (Fortitude reduces to 1 round).</Pair>
<Pair title="At 18th Level">Your luminescence is as bright as natural sunlight, and creatures affected by natural sunlight are so affected if they end their turn adjacent to your <em>luminous form.</em></Pair>
<Pair title="Special">You can forgo the <em>blur</em> and blinding aspects of this ability to instead simply shed light as a <Link to="/eq-misc/torch">torch</Link>, though this still counts against the ability's duration for the day.</Pair>
</Ability>
<Ability id="many-roads-su" icon={["boost","power"]}>
<Pair single id="many-roads-su">Many Roads (Su)</Pair>
<Pair title="Passive Ability">You gain an insight bonus on <Link to="/skill/fly">Fly</Link> and <Link to="/skill/survival">Survival</Link> checks equal to 1/2 your oracle level.</Pair>
<Pair title="Ability">Further, you learn to speak and read three <Link to="/misc/languages">languages</Link> in addition to those you already know.</Pair>
</Ability>
<Ability id="serpent-in-the-sun-su" icon={["aid","def"]}>
<Pair single id="serpent-in-the-sun-su">Serpent in the Sun (Su)</Pair>
<Pair title="Passive Ability">So long as you are exposed to at least 4 hours of sunlight per day, you no longer need to eat to survive and you gain +2 bonus on saves against diseases.</Pair>
<Pair title="At 5th Level">You become immune to nonmagical diseases and no longer need to drink water to survive.</Pair>
<Pair title="At 10th Level">You become immune to magical diseases, gain a +2 bonus on saving throws against poisons, and only need to sleep half as long to rest or recover from fatigue or exhaustion.</Pair>
<Pair title="At 15th Level">You become immune to poison and fatigue.</Pair>
<Pair title="Special">You lose these benefits if you fail to spend at least 4 hours in sunlight in a 24-hour period.</Pair>
</Ability>
<Ability id="solar-wind-su" icon={["zap"]}>
<Pair single id="solar-wind-su">Solar Wind (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">You can unleash a blast of searing wind at a single target within 30 feet as a ranged touch attack with no range increment. Your <em>solar wind</em> deals fire damage equal to 1d6 + <Link to="/misc/half">half</Link> of your oracle level.</Pair>
<Pair title="At 7th Level">You can also knock an opponent back, treating the blast as a <Link to="/rule/bull_rush">bull rush</Link> combat maneuver that uses your caster level + your Charisma modifier in place of your CMB.</Pair>
</Ability>
<Ability id="starlight-agility" icon={["power"]}>
<Pair single id="starlight-agility">Starlight Agility</Pair>
<Pair title="Ability">You gain <Link to="/feat/dodge">Dodge</Link> as a bonus feat.</Pair>
<Pair title="At 8th Level">You gain <Link to="/feat/wind_stance">Wind Stance</Link> as a bonus feat.</Pair>
<Pair title="At 15th Level">You gain <Link to="/feat/lightning_stance">Lightning Stance</Link> as a bonus feat.</Pair>
<Pair title="Special">You do not need to meet the prerequisites to receive these feats.</Pair>
</Ability>
<Ability id="sun-stride" icon={["magic"]}>
<Pair single id="sun-stride">Sun Stride</Pair>
<Pair title="Prerequisites">5th-level oracle</Pair>
<Pair title="Ability"><p>You can travel between areas of natural sunlight as if by means of a <em>dimension door</em> spell. This ability does not function in areas of less than bright light, though it does work within the area of a <em>daylight</em> spell.</p>
<p>You can <em>sun stride</em> up to 40 feet per day; this can be a single <em>stride</em> of 40 feet or four strides of 10 feet each.</p>
</Pair>
<Pair title="At 9th Level">You can <em>sun stride</em> 80 feet per day.</Pair>
<Pair title="At 13th Level">You can <em>sun stride</em> 160 feet per day.</Pair>
<Pair title="At 17th Level">You can <em>sun stride</em> 320 feet per day.</Pair>
<Pair title="Special">The total distance can be split among many strides, but each one, no matter how small, counts as a 10-foot increment.</Pair>
</Ability>
<Ability id="sungazer-sp" icon={["magic"]}>
<Pair single id="sungazer-sp" flavor="You can study the sun and gaze upon any place its light touches.">Sungazer (Sp)</Pair>
<Pair title="Prerequisites">5th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability">You can use <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link> as a spell-like ability, but only for visual observation and you can only place your sensor in places currently being touched by sunlight.</Pair>
<Pair title="At 10th Level">You can instead use <Link to="/spell/scrying">scrying</Link> to observe any area touched by sunlight.</Pair>
<Pair title="At 15th Level">You can use <Link to="/spell/greater_scrying">greater scrying</Link> instead.</Pair>
</Ability>
<Ability id="torch-touch-su" icon={["boost","lower"]}>
<Pair single id="torch-touch-su">Torch Touch (Su)</Pair>
<Pair title="Move-Equivalent Action">You can alter the amount of light shed by any nonmagical light source within 60 feet so that its light radius is either halved or doubled.</Pair>
<Pair title="At 1st Level">You can affect light sources up to the size of a torch.</Pair>
<Pair title="At 7th Level">You can affect any Medium or smaller nonmagical light source (such as a campfire).</Pair>
<Pair title="At 14th Level">You can affect Large or smaller nonmagical light sources (such as bonfires) and magical light sources up to the size of an <Link to="/eq-misc/everburning_torch">everburning torch</Link>.</Pair>
<Pair title="Special">If a creature is holding the light source you are trying to affect, the creature can attempt a Reflex save to avoid the effect.</Pair>
</Ability>
<h3 id="mystery-solar-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","boost"]}>
<Pair single id="final-revelation" flavor="Yours becomes a journey without end.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You cease aging, no longer suffer <Link to="/rule/age">age-related penalties</Link> to ability scores, and cannot be magically aged. Any spells you cast of the conjuration (teleport) subschool or with the fire or light descriptor are automatically <Link to="/feat/enlarged">enlarged</Link> without affecting their spell level.</Pair>
</Ability>
</>};
const _spellscar = {hasJL:true,title: "Spellscar", jsx: <><div className="jumpList" id="mystery-spellscar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-spellscar-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-spellscar-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-spellscar-spellscar">Spellscar</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_magic">Inner Sea Magic pg. 30</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/lamashtu">Lamashtu</Link>, <Link to="/faith/nethys">Nethys</Link>, <Link to="/faith/zyphus">Zyphus</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/survival">Survival</Link> (WIS), <Link to="/skill/use_magic_device">Use Magic Device</Link> (CHA)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/ray_of_enfeeblement">Ray of enfeeblement</Link></Pair>
<Pair plain title="4th"><Link to="/spell/obscure_object">Obscure object</Link></Pair>
<Pair plain title="6th"><Link to="/spell/dispel_magic">Dispel magic</Link></Pair>
<Pair plain title="8th"><Link to="/spell/lesser_globe_of_invulnerability">Lesser globe of invulnerability</Link></Pair>
<Pair plain title="10th"><Link to="/spell/break_enchantment">Break enchantment</Link></Pair>
<Pair plain title="12th"><Link to="/spell/antimagic_field">Antimagic field</Link></Pair>
<Pair plain title="14th"><Link to="/spell/spell_turning">Spell turning</Link></Pair>
<Pair plain title="16th"><Link to="/spell/spellscar">Spellscar</Link></Pair>
<Pair plain title="18th"><Link to="/spell/mages_disjunction">Mage's disjunction</Link></Pair>
</Ability>
<h3 id="mystery-spellscar-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Spellscar mystery can choose from any of the following revelations.</p>
<Ability id="animate-primal-forces-su" icon={["magic"]}>
<Pair single id="animate-primal-forces-su">Animate Primal Forces (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Standard Action">Once per day, you can summon a single Small air, earth, fire, or water <Link to="/family/elemental">elemental</Link> to serve you. It remains for a number of rounds equal to your Charisma modifier.</Pair>
<Pair title="At 7th Level">You can summon a Medium elemental.</Pair>
<Pair title="At 9th Level">You can summon a Large elemental.</Pair>
<Pair title="At 10th Level">You can summon an elemental twice per day.</Pair>
</Ability>
<Ability id="eldritch-bolt-su" icon={["zap"]}>
<Pair single id="eldritch-bolt-su" flavor="You can damage foes with a bolt of raw magical energy.">Eldritch Bolt (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">You make a ranged touch attack against any foe within 30 feet. On a hit, you deal force damage equal to 1d8 + <Link to="/misc/half">half</Link> of your oracle level.</Pair>
<Pair title="At 10th Level">The bolt's range increases to 60 feet.</Pair>
</Ability>
<Ability id="eldritch-resistance-su" icon={["def"]}>
<Pair single id="eldritch-resistance-su">Eldritch Resistance (Su)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resistance">resistance</Link> 2 to acid, cold, electricity, fire, and sonic.</Pair>
<Pair title="At 5th Level">This resistance increases to 5.</Pair>
<Pair title="At 11th Level">The resistance becomes 10.</Pair>
<Pair title="At 17th Level">The resistance increases to 20.</Pair>
</Ability>
<Ability id="eldritch-scar-su" icon={["lower"]}>
<Pair single id="eldritch-scar-su">Eldritch Scar (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Swift Action"><p>Once per day when you damage a creature with a spell you cast, you may cause your magic to leave an <em>eldritch scar</em> upon that creature. An <em>eldritch scar</em> appears as a normal scar, save that it flickers with faint radiance of a color of your choice.</p>
<p>The next time that creature casts a spell, uses a spell-like ability, or activates a magic item, it triggers a <Link to="/rule/primal_magic">primal magic event</Link> of a CR equal to your caster level. This causes the <em>eldritch scar</em> to vanish.</p>
</Pair>
<Pair title="Special">A creature can be marked by only one <em>eldritch scar</em> at a time (a more powerful one replaces a weaker one). An <em>eldritch scar</em> fades automatically after 24 hours. It can be removed before that point via any effect capable of removing a <Link to="/rule/curses">curse</Link> (the curse's level equals your caster level), but if an attempt to remove an <em>eldritch scar</em> fails, that attempt triggers a primal magic event - an event triggered this way does not cause the <em>eldritch scar</em> to fade.</Pair>
</Ability>
<Ability id="magic-penetration-ex" icon={["boost"]}>
<Pair single id="magic-penetration-ex">Magic Penetration (Ex)</Pair>
<Pair title="Passive Ability">You gain a +2 bonus on any caster level check made to dispel or remove a magic effect (such as when using the <em>dispel magic</em> or <Link to="/spell/remove_curse">remove curse</Link> spell).</Pair>
<Pair title="At 9th Level">The bonus increases to +4.</Pair>
</Ability>
<Ability id="mystic-null-ex" icon={["def"]}>
<Pair single id="mystic-null-ex">Mystic Null (Ex)</Pair>
<Pair title="Passive Ability">You gain a +2 insight bonus on saves against spells and spell-like abilities.</Pair>
<Pair title="At 7th Level">This bonus also applies on saves against supernatural abilities.</Pair>
<Pair title="At 11th Level">The bonus increases to +4.</Pair>
</Ability>
<Ability id="primal-manipulation-su" icon={["magic"]}>
<Pair single id="primal-manipulation-su">Primal Manipulation (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">Whenever you cast a spell that deals acid, cold, electricity, or fire damage, you may change it to deal one of the other listed damage types.</Pair>
<Pair title="At 15th Level">You can change a spell to deal sonic damage, though the damage is halved.</Pair>
<Pair title="At 20th Level">You can change a spell to deal force damage, though the damage is halved.</Pair>
</Ability>
<Ability id="primal-mastery-su" icon={["roll","def"]}>
<Pair single id="primal-mastery-su">Primal Mastery (Su)</Pair>
<Pair title="Ability">Whenever a spell you cast triggers a primal magic event, or whenever you use a <Link to="/magic-rod/rod_of_wonder">rod of wonder</Link>, roll d% twice when generating the result. You may pick which of the two results actually occurs.</Pair>
<Pair title="Passive Ability">You gain a +2 bonus on all saving throws made to resist primal magic events or magical effects caused by a rod of wonder.</Pair>
</Ability>
<Ability id="trigger-primal-magic-event-su" icon={["magic"]}>
<Pair single id="trigger-primal-magic-event-su">Trigger Primal Magic Event (Su)</Pair>
<Pair title="Prerequisites">9th-level oracle</Pair>
<Pair title="Immediate Action">Once per day, you can cause a spellcaster (including yourself) within 30 feet to trigger a primal magic event as the spell is being cast.</Pair>
<Pair title="At 13th Level">You can cause any creature in the act of activating a magic item to trigger a primal magic event.</Pair>
<Pair title="At 17th Level">You can use this ability twice per day.</Pair>
<Pair title="Special">A spellcaster can make a <Link to="/rule/concentration">concentration</Link> check (DC = 15 + twice the spell's level) to focus the magic and avoid triggering a primal magic effect, but non-spellcasters activating magic items have no such option.</Pair>
</Ability>
<Ability id="spell-resistance-ex" icon={["def"]}>
<Pair single id="spell-resistance-ex">Spell Resistance (Ex)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Passive Ability">You gain SR equal to your oracle level + 5.</Pair>
</Ability>
<h3 id="mystery-spellscar-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["magic"]}>
<Pair single id="final-revelation" flavor="You become a master of primal magic.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">Whenever you cast a spell, you can choose to trigger a primal magic event in addition to casting the spell itself - you can use this ability once per minute.</Pair>
<Pair title="Ability">If your spellcasting causes a primal magic event to occur, your spell effect is not replaced by the primal magic event - it takes place normally, along with the event itself.</Pair>
</Ability>
</>};
const _stone = {hasJL:true,title: "Stone", jsx: <><div className="jumpList" id="mystery-stone-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-stone-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-stone-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-stone-stone">Stone</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 51</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/abadar">Abadar</Link>, <Link to="/faith/gorum">Gorum</Link>, <Link to="/faith/torag">Torag</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/appraise">Appraise</Link> (INT), <Link to="/skill/climb">Climb</Link> (STR), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/magic_stone">Magic stone</Link></Pair>
<Pair plain title="4th"><Link to="/spell/stone_call">Stone call</Link></Pair>
<Pair plain title="6th"><Link to="/spell/meld_into_stone">Meld into stone</Link></Pair>
<Pair plain title="8th"><Link to="/spell/wall_of_stone">Wall of stone</Link></Pair>
<Pair plain title="10th"><Link to="/spell/stoneskin">Stoneskin</Link></Pair>
<Pair plain title="12th"><Link to="/spell/stone_tell">Stone tell</Link></Pair>
<Pair plain title="14th"><Link to="/spell/statue">Statue</Link></Pair>
<Pair plain title="16th"><Link to="/spell/repel_metal_or_stone">Repel metal or stone</Link></Pair>
<Pair plain title="18th"><Link to="/spell/clashing_rocks">Clashing rocks</Link></Pair>
</Ability>
<h3 id="mystery-stone-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Stone mystery can choose from any of the following revelations.</p>
<Ability id="acid-skin-ex" icon={["def"]}>
<Pair single id="acid-skin-ex">Acid Skin (Ex)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resist">resist</Link> acid 5.</Pair>
<Pair title="At 5th Level">This resistance increases to 10.</Pair>
<Pair title="At 11th Level">The resistance becomes 20.</Pair>
<Pair title="At 17th Level">You gain immunity to acid.</Pair>
</Ability>
<Ability id="clobbering-strike-ex" icon={["power"]}>
<Pair single id="clobbering-strike-ex">Clobbering Strike (Ex)</Pair>
<Pair title="Swift Action">Whenever you score a critical hit against an opponent with a spell that requires an attack roll, you may immediately attempt to <Link to="/rule/trip">trip</Link> your opponent. You do not provoke an attack of opportunity as normal for this trip attempt. You cannot be tripped in return when using this ability.</Pair>
</Ability>
<Ability id="crystal-sight-ex" icon={["power"]}>
<Pair single id="crystal-sight-ex" flavor="You can see through stone, earth, or sand as easily as if it were transparent crystal.">Crystal Sight (Ex)</Pair>
<Pair title="Usage">1 round/day per oracle level; these rounds need not be consecutive</Pair>
<Pair title="Ability">Your gaze can penetrate a number of feet of stone/earth/sand equal to your oracle level, or 1/12th this thickness of metal.</Pair>
</Ability>
<Ability id="earth-glide-su" icon={["power"]}>
<Pair single id="earth-glide-su">Earth Glide (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability"><p>You can pass through stone, dirt, or almost any other sort of earth except worked stone and metal as easily as a fish swims through water. If protected against fire damage, you can even glide through lava.</p>
<p>Activating this ability is a <strong className="hl">free action</strong>. You <em>glide</em> at your base land speed. While <em>gliding,</em> you breathe stone as if it were air (you do not need to hold your breath). Your burrowing leaves behind no tunnel or hole, nor does it create any ripple or sign of your presence.</p>
</Pair>
<Pair title="Special"><p>A <Link to="/spell/move_earth">move earth</Link> spell cast on an area where you are flings you back 30 feet, <Link to="/misc/stun">stunning</Link> you for 1 round unless you succeed on a DC 15 Fortitude save.</p>
<p>You can bring other creatures with you when you <em>glide,</em> but each passenger costs an additional minute per minute of travel.</p>
</Pair>
</Ability>
<Ability id="mighty-pebble-su" icon={["ranged"]}>
<Pair single id="mighty-pebble-su">Mighty Pebble (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action"><p>You can charge and throw a pebble (or other stone of similar size) that detonates when it strikes a target as a ranged attack. The pebble has a range increment of 20 feet and has an enhancement bonus equal to <Link to="/misc/one_fourth">one-fourth</Link> of your oracle level.</p>
<p>Any creature struck by the pebble takes 1d6 points of bludgeoning damage per two oracle levels you possess (minimum 1d6). Creatures in squares adjacent to the target take half damage, or no damage if they make a Reflex saving throw.</p>
</Pair>
<Pair title="Special">If the attack roll misses, treat the pebble as a <Link to="/rule/throw_splash_weapon">thrown splash weapon</Link> to determine where it lands.</Pair>
</Ability>
<Ability id="rock-throwing-ex" icon={["ranged"]}>
<Pair single id="rock-throwing-ex">Rock Throwing (Ex)</Pair>
<Pair title="Ability">You are an accomplished rock thrower and have a +1 racial bonus on attack rolls with thrown rocks. You can hurl rocks up to two categories smaller than your own size. The range increment for a rock is 20 feet, and you can hurl it up to 5 range increments. Damage for a hurled rock is 2d4 for a Medium creature or 2d3 for a Small creature, plus 1-1/2 your Strength bonus.</Pair>
</Ability>
<Ability id="shard-explosion-su" icon={["aura"]}>
<Pair single id="shard-explosion-su">Shard Explosion (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">You can cause jagged pieces of stone to explode outward from your body. These shards deal 1d6 points of piercing damage per two oracle levels (minimum 1d6) to all creatures within a 10-foot <Link to="/misc/burst">burst</Link>. A Reflex save halves this damage.</Pair>
<Pair title="Special">In addition, the broken shards make the area <Link to="/rule/difficult_terrain">difficult terrain</Link> until your next turn.</Pair>
</Ability>
<Ability id="steelbreaker-skin-su" icon={["def"]}>
<Pair single id="steelbreaker-skin-su">Steelbreaker Skin (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Standard Action"><p>You can harden your flesh so that weapons that strike you are damaged or destroyed. Anytime a melee or ranged weapon strikes you, the weapon takes an amount of damage equal to your oracle level. This ability does not prevent the weapon from harming you unless the damage destroys the weapon attacking you.</p>
<p>You can use this ability once per day, but the duration is 1 minute per oracle level.</p>
</Pair>
<Pair title="At 15th Level">The damage from this ability ignores up to 10 points of hardness.</Pair>
</Ability>
<Ability id="stone-stability-ex" icon={["def","power"]}>
<Pair single id="stone-stability-ex">Stone Stability (Ex)</Pair>
<Pair title="Passive Ability">You receive a +4 bonus to your Combat Maneuver Defense when resisting a <Link to="/rule/bull_rush">bull rush</Link> or trip attempt while standing on the ground.</Pair>
<Pair title="At 5th Level">You gain <Link to="/feat/improved_trip">Improved Trip</Link> as a bonus feat.</Pair>
<Pair title="At 10th Level">You gain <Link to="/feat/greater_trip">Greater Trip</Link> as a bonus feat.</Pair>
<Pair title="Special">You do not need to meet the prerequisites to gain these feats.</Pair>
</Ability>
<Ability id="touch-of-acid-su" icon={["touch"]}>
<Pair single id="touch-of-acid-su">Touch of Acid (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that deals an amount of acid damage equal to 1d6 + <Link to="/misc/half">half</Link> of your oracle level.</Pair>
<Pair title="At 11th Level">Any weapon that you wield deals +1d6 points of acid damage, similar to how a <Link to="/magic-enh/flaming">flaming</Link> weapon operates.</Pair>
</Ability>
<h3 id="mystery-stone-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power"]}>
<Pair single id="final-revelation" flavor="You become a master of acid and earth.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You can apply any one of the following feats to any acid or earth spell without increasing the level or casting time: <Link to="/feat/enlarge_spell">Enlarge Spell</Link>, <Link to="/feat/extend_spell">Extend Spell</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, or <Link to="/feat/still_spell">Still Spell</Link>.</Pair>
</Ability>
</>};
const _streets = {hasJL:true,title: "Streets", jsx: <><div className="jumpList" id="mystery-streets-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-streets-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-streets-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-streets-streets">Streets</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_streets">Heroes of the Streets pg. 20</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/cayden_cailean">Cayden Cailean</Link>, <Link to="/faith/milani">Milani</Link>, <Link to="/faith/norgorber">Norgorber</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/knowledge_local">Knowledge (local)</Link> (INT), <Link to="/skill/perception">Perception</Link> (WIS), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/disguise_self">Disguise self</Link></Pair>
<Pair plain title="4th"><Link to="/spell/detect_thoughts">Detect thoughts</Link></Pair>
<Pair plain title="6th"><Link to="/spell/glyph_of_warding">Glyph of warding</Link></Pair>
<Pair plain title="8th"><Link to="/spell/illusory_wall">Illusory wall</Link></Pair>
<Pair plain title="10th"><Link to="/spell/false_vision">False vision</Link></Pair>
<Pair plain title="12th"><Link to="/spell/getaway">Getaway</Link></Pair>
<Pair plain title="14th"><Link to="/spell/screen">Screen</Link></Pair>
<Pair plain title="16th"><Link to="/spell/mages_magnificent_mansion">Mage's magnificent mansion</Link></Pair>
<Pair plain title="18th"><Link to="/spell/clone">Clone</Link></Pair>
</Ability>
<h3 id="mystery-streets-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Streets mystery can choose from any of the following revelations.</p>
<Ability id="the-city-provides-ex" icon={["power"]}>
<Pair single id="the-city-provides-ex">The City Provides (Ex)</Pair>
<Pair title="Full-Round Action">Once per day, when in an urban environment, you can scrounge up any nonmagical item of your choosing with a value of up to 10 gp per oracle level. You cannot obtain coins or trade goods, and the item is too tattered to resell (though fully functional).</Pair>
<Pair title="Special">If you scrounge a new item, any item previously obtained in this way becomes useless.</Pair>
</Ability>
<Ability id="eyes-of-the-streets-su" icon={["magic"]}>
<Pair single id="eyes-of-the-streets-su">Eyes of the Streets (Su)</Pair>
<Pair title="Full-Round Action">Once per day, you can summon a spirit rat, pigeon, or similar tiny creature to serve as your eyes on, above, and beneath the streets - this spirit serves as an <Link to="/spell/arcane_eye">arcane eye</Link>.</Pair>
<Pair title="At 10th Level">You can summon multiple such spirits; this ability functions as <Link to="/spell/prying_eyes">prying eyes</Link>.</Pair>
<Pair title="At 15th Level">This ability functions as <Link to="/spell/greater_prying_eyes">greater prying eyes</Link>.</Pair>
</Ability>
<Ability id="face-in-the-crowd-ex" icon={["def","power"]}>
<Pair single id="face-in-the-crowd-ex">Face in the Crowd (Ex)</Pair>
<Pair title="Passive Ability">You gain a +4 bonus on <Link to="/skill/stealth">Stealth</Link> checks, and can attempt a Stealth check in a crowd even while being observed.</Pair>
</Ability>
<Ability id="keep-to-the-corners-su" icon={["def"]}>
<Pair single id="keep-to-the-corners-su">Keep to the Corners (Su)</Pair>
<Pair title="Ability">Once per day when you fail a Reflex saving throw, you can reroll the saving throw with a +4 insight bonus. You must take the second result, even if it is worse.</Pair>
<Pair title="At 7th Level">You can use this ability twice per day.</Pair>
<Pair title="At 15th Level">You can do this three times per day.</Pair>
</Ability>
<Ability id="knife-in-the-dark-ex" icon={["power"]}>
<Pair single id="knife-in-the-dark-ex">Knife in the Dark (Ex)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can make a <Link to="/ability/sneak_attack">sneak attack</Link> as if you were a rogue of your oracle level.</Pair>
</Ability>
<Ability id="nooks-and-crannies-ex" icon={["boost"]}>
<Pair single id="nooks-and-crannies-ex">Nooks and Crannies (Ex)</Pair>
<Pair title="Ability">You can move through any sort of <Link to="/rule/difficult_terrain">obstacle or difficult terrain</Link> in an urban environment (including <Link to="/rule/crowds">crowds</Link>) at your normal speed and without taking damage or suffering any other impairment.</Pair>
<Pair title="Special">Areas that are enchanted or magically manipulated to impede motion still affect you.</Pair>
</Ability>
<Ability id="secrets-of-city-su" icon={["boost"]}>
<Pair single id="secrets-of-city-su">Secrets of City (Su)</Pair>
<Pair title="Ability">Once per day when you cast a divination spell affecting creatures or areas in urban environments, you can double the spell's range.</Pair>
<Pair title="At 7th Level">You can use this ability twice per day.</Pair>
<Pair title="At 15th Level">You can do this three times per day.</Pair>
</Ability>
<Ability id="shroud-of-the-city-sp" icon={["magic","def"]}>
<Pair single id="shroud-of-the-city-sp" flavor="You can melt into the streets and alleys.">Shroud of the City (Sp)</Pair>
<Pair title="Ability">You can cast <Link to="/spell/veil">veil</Link> once per day, but can affect only yourself and one willing ally per oracle level within 30 feet. You can make the targets appear only as typical members of a settlement with which you are familiar, and can't match the appearance of specific creatures.</Pair>
<Pair title="At 7th Level">You can use this ability twice per day.</Pair>
<Pair title="At 15th Level">You can do this three times per day.</Pair>
</Ability>
<Ability id="the-streets-are-your-friend-ex" icon={["boost"]}>
<Pair single id="the-streets-are-your-friend-ex">The Streets Are Your Friend (Ex)</Pair>
<Pair title="Ability">As long as you are in an urban environment, you can call upon the city to help an ally within 30 feet succeed at a task. The ally gets a +2 competence bonus on skill checks with a particular skill as long as you concentrate.</Pair>
<Pair title="At 9th Level">This bonus becomes +3.</Pair>
<Pair title="At 15th Level">This bonus increases to +4.</Pair>
</Ability>
<h3 id="mystery-streets-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","magic"]}>
<Pair single id="final-revelation" flavor="You become an avatar of the city.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">When you speak the name of a creature and a city out loud, you know whether that creature is in that city.</Pair>
<Pair title="Ability">You can also learn about any settlement you are in at will; this functions as <Link to="/spell/commune_with_nature">commune with nature</Link>, operating only in towns and settlements rather than natural terrain.</Pair>
</Ability>
</>};
const _succor = {hasJL:true,title: "Succor", jsx: <><div className="jumpList" id="mystery-succor-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-succor-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-succor-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-succor-succor">Succor</h2>
<p><strong>Sources</strong> <Link to="/source/healers_handbook">Healer's Handbook pg. 20</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/milani">Milani</Link>, <Link to="/faith/pharasma">Pharasma</Link>, <Link to="/faith/qi_zhong">Qi Zhong</Link>, <Link to="/faith/sarenrae">Sarenrae</Link></Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/handle_animal">Handle Animal</Link> (CHA), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/ray_of_enfeeblement">Ray of enfeeblement</Link></Pair>
<Pair plain title="4th"><Link to="/spell/shield_of_fortification">Shield of fortification</Link></Pair>
<Pair plain title="6th"><Link to="/spell/coordinated_effort">Coordinated effort</Link></Pair>
<Pair plain title="8th"><Link to="/spell/greater_shield_of_fortification">Greater shield of fortification</Link></Pair>
<Pair plain title="10th"><Link to="/spell/stoneskin">Stoneskin</Link></Pair>
<Pair plain title="12th"><Link to="/spell/greater_heroism">Greater heroism</Link></Pair>
<Pair plain title="14th"><Link to="/spell/expend">Expend</Link></Pair>
<Pair plain title="16th"><Link to="/spell/greater_spellcrash">Greater spellcrash</Link></Pair>
<Pair plain title="18th"><Link to="/spell/wall_of_suppression">Wall of suppression</Link></Pair>
</Ability>
<h3 id="mystery-succor-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Succor mystery can choose from any of the following revelations.</p>
<Ability id="combat-healer-su" icon={["boost"]}>
<Pair single id="combat-healer-su" flavor={<>This is the same as the <Link to="/mystery/battle">battle</Link> mystery revelation.</>}>Combat Healer (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">Whenever you cast <Link to="/main/cure_spells">a cure spell</Link> (a spell with "cure" in its name), you can cast it as a <strong className="hl">swift action</strong>, as if using the <Link to="/feat/quicken_spell">Quicken Spell</Link> feat, by expending two spell slots. This does not increase the level of the spell.</Pair>
</Ability>
<Ability id="curse-of-dampening-su" icon={["lower","roll"]}>
<Pair single id="curse-of-dampening-su">Curse of Dampening (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Standard Action">Once per day, you diminish one target within 30 feet, making its attacks weaker. Whenever the target would roll to deal damage with an attack or spell, it deals the minimum amount of damage. This curse lasts a number of rounds equal to <Link to="/misc/half">half</Link> of your oracle level (minimum 1).</Pair>
<Pair title="At 11th Level">You can use this ability twice per day.</Pair>
<Pair title="At 15th Level">You can do this three times per day.</Pair>
<Pair title="Special">A successful Will saving throw negates this effect. This is a mind-affecting curse effect.</Pair>
</Ability>
<Ability id="enhanced-cures-su" icon={["boost"]}>
<Pair single id="enhanced-cures-su" flavor={<>This is the same as the <Link to="/mystery/life">life</Link> oracle mystery revelation of the same name.</>}>Enhanced Cures (Su)</Pair>
<Pair title="Ability">Whenever you cast a <Link to="/main/spell_groupings"><em>cure</em> spell</Link>, the maximum number of hit points healed is based on your oracle level, not the limit based on the spell. For example, an 11th-level oracle with this revelation may cast <Link to="/spell/cure_light_wounds">cure light wounds</Link> to heal 1d8+11 hit points instead of the normal 1d8+5 maximum.</Pair>
</Ability>
<Ability id="enhanced-inflictions-su" icon={["boost"]}>
<Pair single id="enhanced-inflictions-su" flavor="You recognize that harming your enemies is sometimes the only way to help your allies, and so your wrath is particularly fierce.">Enhanced Inflictions (Su)</Pair>
<Pair title="Ability">Whenever you cast an <Link to="/main/spell_groupings"><em>inflict</em> spell</Link> (a spell with the word "inflict" in the name), the maximum amount of damage dealt by the spell is based on your oracle level, not the limit based on the spell. For example, an 11th-level oracle of succor with this revelation can cast <Link to="/spell/inflict_light_wounds">inflict light wounds</Link> to deal 1d8+11 points of damage instead of the normal 1d8+5 maximum.</Pair>
</Ability>
<Ability id="perfect-aid-ex" icon={["power","boost","protect"]}>
<Pair single id="perfect-aid-ex" flavor="You can effortlessly give aid to your allies, whether that means providing them with help attacking or defending them in the heat of combat.">Perfect Aid (Ex)</Pair>
<Pair title="Ability">You gain <Link to="/feat/bodyguard">Bodyguard</Link> as a bonus feat, and whenever you use the <Link to="/rule/aid_another_2">aid another</Link> action to provide a bonus on attack rolls or to AC to one of your allies, the bonus you provide increases by 1. This bonus doesn't stack with other feats or class features that improve the bonus you provide when using the aid another action.</Pair>
<Pair title="At 4th Level">The bonus you provide now increases by 2.</Pair>
<Pair title="At 9th Level">The bonus you provide now increases by 3.</Pair>
<Pair title="At 14th Level">The bonus you provide now increases by 4.</Pair>
<Pair title="At 19th Level">The bonus you provide now increases by 5.</Pair>
<Pair title="Special">This revelation also counts as the <Link to="/feat/combat_expertise">Combat Expertise</Link> feat, but only for the purpose of meeting the prerequisites of the <Link to="/feat/swift_aid">Swift Aid</Link> feat and any feat that lists Swift Aid as a prerequisite.</Pair>
</Ability>
<Ability id="pitiful-foe-su" icon={["lower","def","protect"]}>
<Pair single id="pitiful-foe-su">Pitiful Foe (Su)</Pair>
<Pair title="Standard Action"><p>Once per day, you can temporarily curse one target within 30 feet, making it pitiful and ineffective in battle.</p>
<p>While this ability is in effect, the target is never considered to be threatening you or your allies, even if it is armed and you or your allies are standing in a square into which it can make a melee attack.</p>
<p>If the target rolls a natural 20 on an attack roll or saving throw, the attack or saving throw is not an automatic success (as would be normal) and whether it is successful is instead determined normally.</p>
<p>Additionally, the target automatically fails all rolls to confirm critical hits.</p>
<p>This curse lasts for a number of rounds equal to <Link to="/misc/half">half</Link> of your oracle level (minimum 1).</p>
</Pair>
<Pair title="At 7th Level">You can use this ability twice per day.</Pair>
<Pair title="At 15th Level">You can do this three times per day.</Pair>
<Pair title="Special">A successful Will saving throw negates this effect. This is a mind-affecting curse effect.</Pair>
</Ability>
<Ability id="shell-of-succor-su" icon={["aid"]}>
<Pair single id="shell-of-succor-su" flavor="You can surround an ally with bolstering energies that supplement its health and grant it extra vigor.">Shell of Succor (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Standard Action"><p>With a touch from you, one creature gains a ward of restorative energy, granting it a number of <Link to="/rule/temporary_hit_points">temporary hit points</Link> equal to your Charisma bonus + 1d6 per 2 oracle levels you have (maximum 10d6). These temporary hit points last 1 minute per oracle level you have.</p>
<p>The target always loses these temporary hit points first, even before other temporary hit points (including those from, for example, the <Link to="/spell/purify_body">purify body</Link> spell or a kineticist's <Link to="/kinetic/force_ward">force ward</Link> defense wild talent).</p>
<p>If an attack deals fewer points of damage than the target has as temporary hit points from shell of succor, it still reduces those temporary hit points but otherwise counts as a miss for the purpose of abilities that trigger on a hit or a miss.</p>
<p>You can use this revelation once per day</p>
</Pair>
<Pair title="At 11th Level">You can use this revelation twice per day.</Pair>
<Pair title="At 19th Level">You can do this three times per day.</Pair>
</Ability>
<Ability id="soul-siphon-su" icon={["zap","aid"]}>
<Pair single id="soul-siphon-su" flavor={<>This is the same as the <Link to="/mystery/bones">bones</Link> oracle mystery revelation of the same name.</>}>Soul Siphon (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability"><p>As a ranged touch attack, you can unleash a ray that causes a target to gain one <Link to="/rule/negative_level">negative level</Link>. The ray has a range of 30 feet. This negative level lasts for a number of minutes equal to your Charisma modifier.</p>
<p>Whenever this ability gives a target a negative level, you heal a number of hit points equal to your oracle level.</p>
</Pair>
</Ability>
<Ability id="spirit-boost-su" icon={["aid"]}>
<Pair single id="spirit-boost-su" flavor={<>This is the same as the <em>life</em> oracle mystery of the same name.</>}>Spirit Boost (Su)</Pair>
<Pair title="Ability">Whenever your healing spells heal a target up to its maximum hit points, any excess points persist for 1 round per level as <Link to="/rule/temporary_hit_points">temporary hit points</Link> (up to a maximum number of temporary hit points equal to your oracle level).</Pair>
</Ability>
<Ability id="teamwork-mastery-ex-sp" icon={["power"]}>
<Pair single id="teamwork-mastery-ex-sp" flavor="You are an immaculate team player and can distribute your team-based insights to your allies with a touch.">Teamwork Mastery (Ex, Sp)</Pair>
<Pair title="Ability">This revelation grants you a bonus <Link to="/main/teamwork_feat">teamwork feat</Link>. You must meet the teamwork feat's prerequisites, if any.</Pair>
<Pair title="Standard Action">You can touch an ally to confer upon it the benefits of any one teamwork feat that you have. This effect persists for a number of rounds equal to <Link to="/misc/half">half</Link> your oracle level (minimum 1).</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
</Ability>
<h3 id="mystery-succor-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["boost"]}>
<Pair single id="final-revelation" flavor="You become a beacon of aid and assistance to your allies and those you deem worthy of receiving your succoring magical benefits.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You can apply any one of the following metamagic feats to any spell you cast that targets one or more of your allies without increasing the level or casting time: <Link to="/feat/enlarge_spell">Enlarge Spell</Link>, <Link to="/feat/extend_spell">Extend Spell</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, or <Link to="/feat/still_spell">Still Spell</Link>. You do not need to have these feats to use this ability, and you can use this ability any number of times per day on any spell that can be affected by the listed metamagic feats.</Pair>
</Ability>
</>};
const _time = {hasJL:true,title: "Time", jsx: <><div className="jumpList" id="mystery-time-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-time-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-time-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-time-time">Time</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 56</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/nethys">Nethys</Link>, <Link to="/faith/pharasma">Pharasma</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/fly">Fly</Link> (DEX), <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> (INT), <Link to="/skill/perception">Perception</Link> (WIS), <Link to="/skill/use_magic_device">Use Magic Device</Link> (CHA)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/memory_lapse">Memory lapse</Link></Pair>
<Pair plain title="4th"><Link to="/spell/gentle_repose">Gentle repose</Link></Pair>
<Pair plain title="6th"><Link to="/spell/sands_of_time">Sands of time</Link></Pair>
<Pair plain title="8th"><Link to="/spell/threefold_aspect">Threefold aspect</Link></Pair>
<Pair plain title="10th"><Link to="/spell/permanency">Permanency</Link></Pair>
<Pair plain title="12th"><Link to="/spell/contingency">Contingency</Link></Pair>
<Pair plain title="14th"><Link to="/spell/disintegrate">Disintegrate</Link></Pair>
<Pair plain title="16th"><Link to="/spell/temporal_stasis">Temporal stasis</Link></Pair>
<Pair plain title="18th"><Link to="/spell/time_stop">Time stop</Link></Pair>
</Ability>
<h3 id="mystery-time-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Time mystery can choose from any of the following revelations.</p>
<Ability id="aging-touch-su" icon={["touch"]}>
<Pair single id="aging-touch-su" flavor="Your touch ages living creatures and objects.">Aging Touch (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">As a melee touch attack, you can deal an amount of <Link to="/rule/strength_damage">Strength damage</Link> equal to <Link to="/misc/half">half</Link> your oracle level. Against objects or constructs, you can deal 1d6 points of damage per oracle level. If used against an object in another creature's possession, treat this attack as a <Link to="/rule/sunder">sunder</Link> combat maneuver.</Pair>
</Ability>
<Ability id="erase-from-time-su" icon={["touch"]}>
<Pair single id="erase-from-time-su">Erase from Time (Su)</Pair>
<Pair title="Ability"><p>Once per day as a melee touch attack, you can temporarily remove a creature from time altogether. The target creature must make a Fortitude save or vanish completely for a number of rounds equal to <Link to="/misc/half">half</Link> of your oracle level (minimum 1 round).</p>
<p>No magic or divinations can detect the creature during this time, as it exists outside of time and space - in effect, the creature ceases to exist for the duration of this ability.</p>
<p>At the end of the duration, the creature reappears unharmed in the space it last occupied (or the nearest possible space, if the original space is now occupied).</p>
</Pair>
<Pair title="At 11th Level">You can use this ability twice a day.</Pair>
</Ability>
<Ability id="knowledge-of-the-ages-su" icon={["boost"]}>
<Pair single id="knowledge-of-the-ages-su" flavor="You can search through time to recall some bit of forgotten lore or information.">Knowledge of the Ages (Su)</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Ability">You can retry any Knowledge skill check you have made within the past minute, gaining an insight bonus on the check equal to your Charisma modifier.</Pair>
</Ability>
<Ability id="momentary-glimpse-su" icon={["boost","def"]}>
<Pair single id="momentary-glimpse-su">Momentary Glimpse (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 5th<ByLevelPop levels={[[1,1],[9,2],[13,3],[17,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">You can gain a glimpse into your immediate future. On the round after you use this ability, you gain a +2 insight bonus on a single attack roll, saving throw, or skill check or to your Armor Class until the start of your next turn.</Pair>
</Ability>
<Ability id="rewind-time-su" icon={["roll"]}>
<Pair single id="rewind-time-su">Rewind Time (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Immediate Action">Once per day, you can reroll any one d20 roll that you have just made before the results of the roll are revealed. You must take the result of the reroll, even if it's worse than the original roll.</Pair>
</Ability>
<Ability id="speed-or-slow-time-sp" icon={["magic"]}>
<Pair single id="speed-or-slow-time-sp">Speed or Slow Time (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels beyond 7th<ByLevelPop levels={[[7,1],[12,2],[17,3]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can speed up or slow down time, as either the <Link to="/spell/haste">haste</Link> or <Link to="/spell/slow">slow</Link> spell.</Pair>
</Ability>
<Ability id="temporal-celerity-su" icon={["roll","power"]}>
<Pair single id="temporal-celerity-su">Temporal Celerity (Su)</Pair>
<Pair title="Ability">Whenever you roll for initiative, you can roll twice and take either result.</Pair>
<Pair title="At 7th Level">You can always act in the surprise round, but if you fail to notice the ambush, you act last, regardless of your initiative result (you act in the normal order in following rounds).</Pair>
<Pair title="At 11th Level">You can roll for initiative three times and take any one of the results.</Pair>
</Ability>
<Ability id="time-flicker-su" icon={["def","magic"]}>
<Pair single id="time-flicker-su">Time Flicker (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Standard Action">You can flicker in and out of time, gaining <Link to="/rule/concealment">concealment</Link> (as the <Link to="/spell/blur">blur</Link> spell).</Pair>
<Pair title="At 7th Level">Each time you activate this ability, you can treat it as the <Link to="/spell/blink">blink</Link> spell, though each round spent this way counts as 1 minute of your normal <em>time flicker</em> duration.</Pair>
</Ability>
<Ability id="time-hop-su" icon={["magic"]}>
<Pair single id="time-hop-su">Time Hop (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Move-Equivalent Action"><p>You can teleport up to 10 feet per oracle level that you possess per day. This teleportation must be used in 5-foot increments. This movement does not provoke attacks of opportunity.</p>
<p>You must have line of sight to your destination to use this ability. You can bring other willing creatures with you, but you must expend an equal amount of distance for each creature brought.</p>
</Pair>
</Ability>
<Ability id="time-sight-su" icon={["power","magic"]}>
<Pair single id="time-sight-su">Time Sight (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive</Pair>
<Pair title="Ability">You can peer through the mists of time to see things as they truly are, as if using the <Link to="/spell/true_seeing">true seeing</Link> spell.</Pair>
<Pair title="At 15th Level">This functions like <Link to="/spell/moment_of_prescience">moment of prescience</Link>.</Pair>
<Pair title="At 18th Level">This functions like <Link to="/spell/foresight">foresight</Link>.</Pair>
</Ability>
<h3 id="mystery-time-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["def","magic"]}>
<Pair single id="final-revelation">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You become a true master of time and stop aging. You cannot be magically aged and no longer take penalties to your ability scores for aging. <Link to="/rule/age">Age bonuses</Link> still accrue, and any aging penalties that you have already accrued remain in place. You cannot die of old age, but you can be killed or die through accident, disease, poison, or other external effects.</Pair>
<Pair title="Ability">In addition, you can cast <em>time stop</em> once per day as a spell-like ability.</Pair>
</Ability>
</>};
const _volcano = {hasJL:true,title: "Volcano", jsx: <><div className="jumpList" id="mystery-volcano-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-volcano-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-volcano-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-volcano-volcano">Volcano</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_95_anvil_of_fire">Pathfinder #95: Anvil of Fire pg. 72</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/flauros">Flauros</Link>, <Link to="/faith/mhar">Mhar</Link>, <Link to="/faith/rovagug">Rovagug</Link>, <Link to="/faith/valani">Valani</Link>, <Link to="/faith/yamatsumi">Yamatsumi</Link>, <Link to="/faith/ymeri">Ymeri</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/climb">Climb</Link> (STR), <Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> (INT), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/burning_hands">Burning hands</Link></Pair>
<Pair plain title="4th"><Link to="/spell/heat_metal">Heat metal</Link></Pair>
<Pair plain title="6th"><Link to="/spell/protection_from_energy">Protection from energy</Link></Pair>
<Pair plain title="8th"><Link to="/spell/volcanic_storm">Volcanic storm</Link></Pair>
<Pair plain title="10th"><Link to="/spell/geyser">Geyser</Link></Pair>
<Pair plain title="12th"><Link to="/spell/contagious_flame">Contagious flame</Link></Pair>
<Pair plain title="14th"><Link to="/spell/fire_storm">Fire storm</Link></Pair>
<Pair plain title="16th"><Link to="/spell/wall_of_lava">Wall of lava</Link></Pair>
<Pair plain title="18th"><Link to="/spell/meteor_swarm">Meteor swarm</Link></Pair>
</Ability>
<h3 id="mystery-volcano-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Volcano mystery can choose from any of the following revelations.</p>
<Ability id="ash-cloud-su" icon={["magic","aura"]}>
<Pair single id="ash-cloud-su">Ash Cloud (Su)</Pair>
<Pair title="Standard Action">You can surround yourself with a 10-foot-radius cloud of ash, which functions as an <Link to="/spell/obscuring_mist">obscuring mist</Link> spell, except you can see through it clearly. The cloud is stationary, and remains for 1 round per oracle level. Using this ability again causes your previous cloud to fall to the ground.</Pair>
<Pair title="At 7th Level">Your <em>ash cloud</em> fills with embers. All creatures in the cloud except you take 1d6 points of fire damage per round and must succeed at Fortitude saves to avoid choking, as though they were breathing in <Link to="/rule/smoke_effects">heavy smoke</Link>.</Pair>
</Ability>
<Ability id="breath-of-creation-ex" icon={["boost"]}>
<Pair single id="breath-of-creation-ex" flavor="Volcanic vapors elevate your mind even as they ravage your body.">Breath of Creation (Ex)</Pair>
<Pair title="Ability">When you take <Link to="/rule/constitution_damage">Constitution damage</Link> from <Link to="/rule/volcanoes">volcanic gases</Link>, you gain a bonus to your Charisma equal to the damage taken. This bonus lasts for 1 hour or until the ability damage is healed. The maximum bonus to your Charisma is +2.</Pair>
<Pair title="At 10th Level">The max bonus becomes +4.</Pair>
<Pair title="At 15th Level">The max bonus increases to +6.</Pair>
</Ability>
<Ability id="burning-magic-su" icon={["boost"]}>
<Pair single id="burning-magic-su">Burning Magic (Su)</Pair>
<Pair title="Ability">Whenever a creature fails a saving throw against one of your spells that deals fire damage, that creature catches on fire, taking 1 point of fire damage per spell level at the beginning of its turn. The fire lasts for 1d4 rounds, but it can be extinguished as a <strong className="hl">move action</strong> if the creature succeeds at a Reflex save (using the original spell's DC). Dousing the creature with water as a <strong className="hl">standard action</strong> grants a +2 bonus on this save, while immersing the creature in water extinguishes the fire.</Pair>
<Pair title="Special">Spells that don't grant a saving throw don't cause a creature to catch on fire.</Pair>
</Ability>
<Ability id="cleansing-flames-su" icon={["def"]}>
<Pair single id="cleansing-flames-su">Cleansing Flames (Su)</Pair>
<Pair title="Swift Action">Once per day, you can take 1d4 points of damage per oracle level to gain a new saving throw against a single ongoing effect. The effect must be one for which you already failed a saving throw. If you succeed, the effect is removed.</Pair>
<Pair title="At 7th Level">You can use this ability twice per day.</Pair>
<Pair title="At 15th Level">You can do this three times per day.</Pair>
</Ability>
<Ability id="erupt-su" icon={["aura"]}>
<Pair single id="erupt-su">Erupt (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">You cause flaming shards of rock to erupt from your body. These shards deal 1d6 points of damage per 2 oracle levels (minimum 1d6) to all creatures in a 10-foot-radius <Link to="/misc/burst">burst</Link> (Reflex half). Half of this damage is fire damage and the other half is piercing damage. The shards create <Link to="/rule/difficult_terrain">difficult terrain</Link> for 1 round.</Pair>
</Ability>
<Ability id="fiery-conduit-su" icon={["zap"]}>
<Pair single id="fiery-conduit-su">Fiery Conduit (Su)</Pair>
<Pair title="Ability">You can deliver touch spells to burning creatures within 30 feet without actually touching them. For the purposes of this ability, burning creatures include creatures that have caught on fire, creatures taking ongoing fire damage, and creatures with the fire subtype or that are polymorphed into such creatures. You must succeed at a ranged touch attack to affect an unwilling target.</Pair>
</Ability>
<Ability id="lava-walk-su" icon={["power","def"]}>
<Pair single id="lava-walk-su">Lava Walk (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability"><p>You can walk across lava, magma, and similarly heated stone at your normal movement speed. You are immune to any fire damage caused by the surface while you walk above it, even if it radiates damage at a distance.</p>
<p>While using <em>lava walk,</em> you never slip or fall from poor or slippery footing.</p>
</Pair>
</Ability>
<Ability id="magma-form-su" icon={["magic"]}>
<Pair single id="magma-form-su">Magma Form (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Standard Action">Once per day, you can assume the form of a <Link to="/monster/small_magma_elemental">Small magma elemental</Link>, as <Link to="/spell/elemental_body_i">elemental body I</Link>. You gain the same abilities as if you had chosen an earth elemental's form, except your <em>earth glide</em> functions as the <em>earth glide</em> ability of a magma elemental.</Pair>
<Pair title="At 9th Level">You can assume the form of a Medium magma elemental, as <Link to="/spell/elemental_body_ii">elemental body II</Link>.</Pair>
<Pair title="At 11th Level">You can assume the form a Large magma elemental, as <Link to="/spell/elemental_body_iii">elemental body III</Link>.</Pair>
<Pair title="At 13th Level">You can assume the form of a Huge magma elemental, as <Link to="/spell/elemental_body_iv">elemental body IV</Link>.</Pair>
<Pair title="Special">The duration of this form is one hour per oracle level.</Pair>
</Ability>
<Ability id="pyroclastic-shove-su" icon={["ranged"]}>
<Pair single id="pyroclastic-shove-su">Pyroclastic Shove (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels beyond 7th<ByLevelPop levels={[[7,1],[12,2],[17,3]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You conjure a cascade of volcanic ash to <Link to="/rule/bull_rush">bull rush</Link> a creature within 30 feet of you. The CMB of this cascade is equal to your base attack bonus + your Charisma modifier + 4 from the cascade's Gargantuan size. If the bull rush succeeds, the creature takes 1d6 points of fire damage per oracle level.</Pair>
</Ability>
<Ability id="touch-of-flame-su" icon={["touch","boost"]}>
<Pair single id="touch-of-flame-su">Touch of Flame (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that deals 1d6 points of fire damage plus an additional amount of points equal to <Link to="/misc/half">half</Link> of your oracle level.</Pair>
<Pair title="At 11th Level">Any weapon that you wield is treated as a <Link to="/magic-enh/flaming">flaming</Link> weapon.</Pair>
</Ability>
<h3 id="mystery-volcano-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","down","boost","def"]}>
<Pair single id="final-revelation">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability"><p>The oracle's body takes on the consistency of rock, and her touch carries the heat of a volcano. She gains the fire and earth subtypes and becomes <Link to="/umr/vulnerable">vulnerable</Link> to cold.</p>
<p>Any fire damage she deals ignores the first 10 points of fire resistance, but not fire immunity.</p>
<p>The oracle gains a +4 bonus to natural armor. Any creature that strikes the oracle with a natural weapon or unarmed strike, or that succeeds at a grapple combat maneuver check against her, takes 1d6 points of fire damage. This damage stacks with other sources of fire damage.</p>
<p>Her attacks with natural weapons, unarmed strikes, and metal-hafted weapons deal an additional 1d6 points of fire damage.</p>
</Pair>
<Pair title="Special">You can suppress or reestablish this heat as a <strong className="hl">standard action</strong>.</Pair>
</Ability>
</>};
const _waves = {hasJL:true,title: "Waves", jsx: <><div className="jumpList" id="mystery-waves-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-waves-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-waves-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-waves-waves">Waves</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 52</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/pharasma">Pharasma</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/acrobatics">Acrobatics</Link> (DEX), <Link to="/skill/escape_artist">Escape Artist</Link> (DEX), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/swim">Swim</Link> (STR)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/touch_of_the_sea">Touch of the sea</Link></Pair>
<Pair plain title="4th"><Link to="/spell/slipstream">Slipstream</Link></Pair>
<Pair plain title="6th"><Link to="/spell/water_breathing">Water breathing</Link></Pair>
<Pair plain title="8th"><Link to="/spell/wall_of_ice">Wall of ice</Link></Pair>
<Pair plain title="10th"><Link to="/spell/geyser">Geyser</Link></Pair>
<Pair plain title="12th"><Link to="/spell/fluid_form">Fluid form</Link></Pair>
<Pair plain title="14th"><Link to="/spell/vortex">Vortex</Link></Pair>
<Pair plain title="16th"><Link to="/spell/seamantle">Seamantle</Link></Pair>
<Pair plain title="18th"><Link to="/spell/tsunami">Tsunami</Link></Pair>
</Ability>
<h3 id="mystery-waves-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Waves mystery can choose from any of the following revelations.</p>
<Ability id="blizzard-su" icon={["magic"]}>
<Pair single id="blizzard-su">Blizzard (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Standard Action"><p>Once a day, you can create a blizzard of snow and ice. You can create one 10-foot-cube of this storm per oracle level. These cubes can be arranged in any pattern you desire, but each cube must be adjacent to another, and at least one must be adjacent to you.</p>
<p>Any creature caught in the blizzard takes 1d4 points of cold damage per oracle level, with a successful Reflex save resulting in half damage.</p>
<p>The storm lasts for a number of rounds equal to your Charisma modifier; the ground remains icy (+5 to <Link to="/skill/acrobatics">Acrobatics</Link> DCs) as long as local conditions permit</p>
</Pair>
<Pair title="Special">The blizzard obscures sight beyond 5 feet, providing total concealment. A creature within 5 feet has <Link to="/rule/concealment">concealment</Link>.</Pair>
</Ability>
<Ability id="fluid-nature-ex" icon={["def","power"]}>
<Pair single id="fluid-nature-ex">Fluid Nature (Ex)</Pair>
<Pair title="Passive Ability"><p>You receive a +4 bonus to your Combat Maneuver Defense against <Link to="/rule/bull_rush">bull rush</Link>, <Link to="/rule/drag">drag</Link>, <Link to="/rule/grapple">grapple</Link>, <Link to="/rule/reposition">reposition</Link>, and <Link to="/rule/trip">trip</Link> attempts.</p>
<p>A creature trying to confirm a critical hit against you has a -4 penalty on its confirmation roll.</p>
</Pair>
<Pair title="At 5th Level">You gain <Link to="/feat/dodge">Dodge</Link> as a bonus feat. You do not need to meet the prerequisite to gain this feat.</Pair>
</Ability>
<Ability id="fluid-travel-su" icon={["power"]}>
<Pair single id="fluid-travel-su">Fluid Travel (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can walk on liquid as if it were a solid surface. Walking on the liquid does not harm you; you can walk on acid or even lava (as if walking on a solid temporary crust), though you would still take fire damage from being near the lava. You can move across this surface at your normal land speed.</Pair>
<Pair title="At 7th Level">While this ability is in effect, you can instead go underwater, gaining a swim speed of 60 feet and the ability to breathe water.</Pair>
</Ability>
<Ability id="freezing-spells-su" icon={["lower"]}>
<Pair single id="freezing-spells-su">Freezing Spells (Su)</Pair>
<Pair title="Ability">Whenever a creature fails a saving throw and takes cold damage from one of your spells, it is slowed (as the <Link to="/spell/slow">slow</Link> spell) for 1 round.</Pair>
<Pair title="At 11th Level">The duration increases to 1d4 rounds.</Pair>
<Pair title="Special">Spells that do not allow a save do not slow creatures.</Pair>
</Ability>
<Ability id="ice-armor-su" icon={["def"]}>
<Pair single id="ice-armor-su">Ice Armor (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can conjure armor of ice that grants you a +4 armor bonus.</Pair>
<Pair title="At 7th Level">The armor bonus becomes +6.</Pair>
<Pair title="At 11th Level">The armor bonus increases to +8.</Pair>
<Pair title="At 13th Level">This armor grants you DR 5/piercing.</Pair>
<Pair title="At 15th Level">The armor bonus becomes +10.</Pair>
<Pair title="At 19th Level">The armor bonus increases to +12.</Pair>
<Pair title="Special">In cold conditions, the armor bonus (and DR bonus) increases by 2; in very hot conditions it decreases by 2.</Pair>
</Ability>
<Ability id="icy-skin-ex" icon={["def"]}>
<Pair single id="icy-skin-ex">Icy Skin (Ex)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resist">resist</Link> cold 5.</Pair>
<Pair title="At 5th Level">This resistance becomes 10.</Pair>
<Pair title="At 11th Level">This resistance increases to 20.</Pair>
<Pair title="At 17th Level">You gain immunity to cold.</Pair>
</Ability>
<Ability id="punitive-transformation-su" icon={["magic"]}>
<Pair single id="punitive-transformation-su">Punitive Transformation (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">Charisma modifier times/day</Pair>
<Pair title="Ability">You can transform an opponent into a harmless animal as if using <Link to="/spell/baleful_polymorph">baleful polymorph</Link>. This transformation lasts 1 round per oracle level.</Pair>
<Pair title="Special">Transforming another creature causes the first to immediately revert to normal.</Pair>
</Ability>
<Ability id="water-form-su" icon={["magic"]}>
<Pair single id="water-form-su">Water Form (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">Once per day, for 1 hour per oracle level.</Pair>
<Pair title="Standard Action">You can assume the form of a <Link to="/monster/small_water_elemental">Small water elemental</Link>, as <Link to="/spell/elemental_body_i">elemental body I</Link>.</Pair>
<Pair title="At 9th Level">You can assume the form of a Medium water elemental, as <Link to="/spell/elemental_body_ii">elemental body II</Link>.</Pair>
<Pair title="At 11th Level">You can assume the form of a Large water elemental, as <Link to="/spell/elemental_body_iii">elemental body III</Link>.</Pair>
<Pair title="At 13th Level">You can assume the form of a Huge water elemental, as <Link to="/spell/elemental_body_iv">elemental body IV</Link>.</Pair>
</Ability>
<Ability id="water-sight-su" icon={["power","magic"]}>
<Pair single id="water-sight-su">Water Sight (Su)</Pair>
<Pair title="Ability">You can see through fog and mist without penalty as long as there is enough light to allow you to see normal.</Pair>
<Pair title="At 7th Level">You can use any calm pool of water at least 1 foot in diameter as a scrying device, as if using the <Link to="/spell/scrying">scrying</Link> spell.</Pair>
<Pair title="At 15th Level">The scrying now functions like <Link to="/spell/greater_scrying">greater scrying</Link>.</Pair>
<Pair title="Special">You can use the scrying abilities for a number of rounds per day equal to your oracle level, but these rounds do not need to be consecutive.</Pair>
</Ability>
<Ability id="wintry-touch-su" icon={["touch","boost"]}>
<Pair single id="wintry-touch-su">Wintry Touch (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that deals cold damage equal to 1d6 + <Link to="/misc/half">half</Link> your oracle level.</Pair>
<Pair title="At 11th Level">Any weapon that you wield is treated as a <Link to="/magic-enh/frost">frost</Link> weapon.</Pair>
</Ability>
<h3 id="mystery-waves-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["boost"]}>
<Pair single id="final-revelation" flavor="You become a master of cold and water.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You can apply any one of the following feats to any cold or water spell without increasing the level or casting time: <Link to="/feat/enlarge_spell">Enlarge Spell</Link>, <Link to="/feat/extend_spell">Extend Spell</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, or <Link to="/feat/still_spell">Still Spell</Link>.</Pair>
</Ability>
</>};
const _whimsy = {hasJL:true,title: "Whimsy", jsx: <><div className="jumpList" id="mystery-whimsy-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-whimsy-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-whimsy-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-whimsy-whimsy">Whimsy</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_the_first_world">Legacy of the First World pg. 10</Link></p>
<p>Whimsy oracles gain powers from capricious fey tricksters.</p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/the_green_mother">The Green Mother</Link>, <Link to="/faith/the_lantern_king">The Lantern King</Link>, <Link to="/faith/ng">Ng</Link>, <Link to="/faith/shyka">Shyka</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/bluff">Bluff</Link> (CHA), <Link to="/skill/disguise">Disguise</Link> (CHA), <Link to="/skill/perform">Perform</Link> (CHA), <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> (DEX), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/faerie_fire">Faerie fire</Link></Pair>
<Pair plain title="4th"><Link to="/spell/hideous_laughter">Hideous laughter</Link></Pair>
<Pair plain title="6th"><Link to="/spell/shamefully_overdressed">Shamefully overdressed</Link></Pair>
<Pair plain title="8th"><Link to="/spell/major_image">Major image</Link></Pair>
<Pair plain title="10th"><Link to="/spell/lesser_entice_fey">Lesser entice fey</Link></Pair>
<Pair plain title="12th"><Link to="/spell/mislead">Mislead</Link></Pair>
<Pair plain title="14th"><Link to="/spell/entice_fey">Entice fey</Link></Pair>
<Pair plain title="16th"><Link to="/spell/irresistible_dance">Irresistible dance</Link></Pair>
<Pair plain title="18th"><Link to="/spell/greater_entice_fey">Greater entice fey</Link></Pair>
</Ability>
<h3 id="mystery-whimsy-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Whimsy mystery can choose from any of the following revelations.</p>
<Ability id="assumed-form-sp" icon={["magic"]}>
<Pair single id="assumed-form-sp">Assumed Form (Sp)</Pair>
<Pair title="Ability">You can change your appearance at will, as <Link to="/spell/disguise_self">disguise self</Link> with a caster level equal to your oracle level.</Pair>
<Pair title="At 7th Level">You can instead physically transform, as <Link to="/spell/alter_self">alter self</Link>.</Pair>
<Pair title="At 11th Level">This ability lasts until you dismiss it or use it again, allowing you to keep it active while you sleep.</Pair>
</Ability>
<Ability id="capricious-misdirection-sp" icon={["def"]}>
<Pair single id="capricious-misdirection-sp" flavor="Your ever-changing nature allows you to misdirect aura-reading divinations with ease.">Capricious Misdirection (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Ability">You are constantly under the effects of a <Link to="/spell/misdirection">misdirection</Link> spell, except that you can take a <strong className="hl">standard action</strong> to select a creature or object within 60 feet to serve as the target of detection spells used against you until you select a different creature or object.</Pair>
</Ability>
<Ability id="feywise-ex" icon={["def","boost"]}>
<Pair single id="feywise-ex" flavor="Your whimsy grants you protection from fey mischief.">Feywise (Ex)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Passive Ability">You gain the <Link to="/ability/resist_natures_lure">resist nature's lure</Link> druid class feature. In addition, you gain a +2 bonus on <Link to="/skill/perception">Perception</Link>, <Link to="/skill/sense_motive">Sense Motive</Link>, and <Link to="/skill/survival">Survival</Link> checks against fey.</Pair>
</Ability>
<Ability id="flicker-sp" icon={["magic","def"]}>
<Pair single id="flicker-sp" flavor="You can flicker from sight for a short time, allowing you to escape or set up a prank.">Flicker (Sp)</Pair>
<Pair title="Usage">1 time/day per two oracle levels (minimum 1)</Pair>
<Pair title="Swift Action">You can disappear for 1 round per oracle level. This ability functions as <Link to="/spell/invisibility">invisibility</Link>.</Pair>
</Ability>
<Ability id="misdirection-mastery-su" icon={["power"]}>
<Pair single id="misdirection-mastery-su" flavor="You gleefully evade attacks and confound foes with your capricious misdirection.">Misdirection Mastery (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Ability">You receive <Link to="/feat/misdirection_tactics">Misdirection Tactics</Link> as a bonus feat.</Pair>
<Pair title="At 10th Level">You receive <Link to="/feat/misdirection_redirection">Misdirection Redirection</Link> as a bonus feat.</Pair>
<Pair title="At 15th Level">You receive <Link to="/feat/misdirection_attack">Misdirection Attack</Link> as a bonus feat.</Pair>
<Pair title="Special">You do not need to meet the prerequisites to receive these feats.</Pair>
</Ability>
<Ability id="pure-whimsy-su" icon={["magic"]}>
<Pair single id="pure-whimsy-su">Pure Whimsy (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">Once per day, you can release a stream of errant chaos from the First World. When you do so, identify a target within 90 feet and generate a random effect as from a <Link to="/magic-rod/rod_of_wonder">rod of wonder</Link> (or, at the GM's discretion, another random or unusual effect of similar power).</Pair>
<Pair title="Special">The DC of any required saving throw is 10 + half your oracle level + your Charisma modifier, and no effect from this ability persists for more than 1 day.</Pair>
</Ability>
<Ability id="versatile-comedy-ex" icon={["boost"]}>
<Pair single id="versatile-comedy-ex" flavor="The powers of whimsy infuse your comedy with the ability to awe and befuddle.">Versatile Comedy (Ex)</Pair>
<Pair title="Ability">You can use your total <Link to="/skill/perform">Perform</Link> (comedy) bonus in place of your <Link to="/skill/bluff">Bluff</Link> and <Link to="/skill/intimidate">Intimidate</Link> bonuses.</Pair>
</Ability>
<Ability id="whimsical-prank-su" icon={["ranged"]}>
<Pair single id="whimsical-prank-su">Whimsical Prank (Su)</Pair>
<Pair title="Standard Action">You can call upon fey to play a prank on a creature within 30 feet as a <Link to="/rule/dirty_trick">dirty trick</Link> combat maneuver. Resolve this attempt as normal, except that it doesn't provoke attacks of opportunity, you use your oracle level in place of your Combat Maneuver Bonus, and you add your Charisma modifier in place of your Strength or Dexterity modifier.</Pair>
<Pair title="Special">No save is allowed against this attempt, but a creature affected by this revelation cannot be the target of this revelation again for 1 day.</Pair>
</Ability>
<Ability id="whimsical-step-su" icon={["magic"]}>
<Pair single id="whimsical-step-su">Whimsical Step (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Move-Equivalent Action">You can teleport up to 10 feet per oracle level.</Pair>
</Ability>
<Ability id="woodland-caprice-su" icon={["power","def","protect"]}>
<Pair single id="woodland-caprice-su" flavor="Your fey powers allow you to move easily through woodland environments.">Woodland Caprice (Su)</Pair>
<Pair title="Ability">You gain <Link to="/ability/woodland_stride">woodland stride</Link>, as per the druid ability.</Pair>
<Pair title="At 7th Level">You also gain the <Link to="/ability/trackless_step">trackless step</Link> druid class feature and can similarly conceal the tracks of any allies within 30 feet that you choose.</Pair>
</Ability>
<h3 id="mystery-whimsy-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","def"]}>
<Pair single id="final-revelation" flavor="You become a fey trickster in the flesh.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">Your type changes to <Link to="/type/fey">fey</Link> and you gain low-light vision, immunity to poison, and DR 10/cold iron.</Pair>
</Ability>
</>};
const _wind = {hasJL:true,title: "Wind", jsx: <><div className="jumpList" id="mystery-wind-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-wind-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-wind-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-wind-wind">Wind</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 53</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/shelyn">Shelyn</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/acrobatics">Acrobatics</Link> (DEX), <Link to="/skill/escape_artist">Escape Artist</Link> (DEX), <Link to="/skill/fly">Fly</Link> (DEX), <Link to="/skill/stealth">Stealth</Link> (DEX)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/alter_winds">Alter winds</Link></Pair>
<Pair plain title="4th"><Link to="/spell/gust_of_wind">Gust of wind</Link></Pair>
<Pair plain title="6th"><Link to="/spell/cloak_of_winds">Cloak of winds</Link></Pair>
<Pair plain title="8th"><Link to="/spell/river_of_wind">River of wind</Link></Pair>
<Pair plain title="10th"><Link to="/spell/control_winds">Control winds</Link></Pair>
<Pair plain title="12th"><Link to="/spell/sirocco">Sirocco</Link></Pair>
<Pair plain title="14th"><Link to="/spell/control_weather">Control weather</Link></Pair>
<Pair plain title="16th"><Link to="/spell/whirlwind">Whirlwind</Link></Pair>
<Pair plain title="18th"><Link to="/spell/winds_of_vengeance">Winds of vengeance</Link></Pair>
</Ability>
<h3 id="mystery-wind-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Wind mystery can choose from any of the following revelations.</p>
<Ability id="air-barrier-ex" icon={["def"]}>
<Pair single id="air-barrier-ex">Air Barrier (Ex)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can create an invisible shell of air that grants you a +4 armor bonus. At 7th level, and every four levels thereafter, this bonus increases by +2.</Pair>
<Pair title="At 7th Level">The armor bonus becomes +6.</Pair>
<Pair title="At 11th Level">The armor bonus increases to +8.</Pair>
<Pair title="At 13th Level">This barrier causes incoming arrows, rays, and other ranged attacks requiring an attack roll against you to have a 50% miss chance.</Pair>
<Pair title="At 15th Level">The armor bonus becomes +10.</Pair>
<Pair title="At 19th Level">The armor bonus increases to +12.</Pair>
</Ability>
<Ability id="gaseous-form-su" icon={["magic"]}>
<Pair single id="gaseous-form-su">Gaseous Form (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Standard Action">You can assume <Link to="/spell/gaseous_form">gaseous form</Link> (as the spell). You can bring other creatures with you in gaseous form, but each passenger costs an additional minute per minute of travel.</Pair>
</Ability>
<Ability id="invisibility-su" icon={["def"]}>
<Pair single id="invisibility-su">Invisibility (Su)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Standard Action">You can become invisible (as per the <Link to="/spell/invisibility">invisibility</Link> spell).</Pair>
<Pair title="At 9th Level">Each time you activate this ability you can treat it as <Link to="/spell/greater_invisibility">greater invisibility</Link>, though each round spent this way counts as 1 minute of your normal <em>invisibility</em> duration.</Pair>
</Ability>
<Ability id="lightning-breath-su" icon={["line"]}>
<Pair single id="lightning-breath-su">Lightning Breath (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can breathe a 30-foot line of electricity. This line deals 1d4 points of electricity damage per oracle level. A Reflex save halves this damage.</Pair>
</Ability>
<Ability id="spark-skin-ex" icon={["def"]}>
<Pair single id="spark-skin-ex">Spark Skin (Ex)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resist">resist</Link> electricity 5.</Pair>
<Pair title="At 5th Level">This resistance increases to 10.</Pair>
<Pair title="At 11th Level">The resistance becomes 20.</Pair>
<Pair title="At 17th Level">You gain immunity to electricity.</Pair>
</Ability>
<Ability id="thunderburst-ex" icon={["magic"]}>
<Pair single id="thunderburst-ex">Thunderburst (Ex)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 time/day + 1 per four oracle levels beyond 7th<ByLevelPop levels={[[7,1],[11,2],[15,3],[19,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Standard Action">You can create a blast of air accompanied by a loud peal of thunder. The blast has a range of 100 feet and has a 20-foot radius. Creatures in the area take 1d6 points of bludgeoning damage per oracle level and are <Link to="/misc/deafened">deafened</Link> for 1 hour, with a Fortitude save resulting in half damage and no deafness.</Pair>
<Pair title="At 11th Level">The radius becomes 25 feet.</Pair>
<Pair title="At 15th Level">The radius increases to 30 feet.</Pair>
<Pair title="At 19th Level">The radius becomes 35 feet.</Pair>
</Ability>
<Ability id="touch-of-electricity-su" icon={["touch"]}>
<Pair single id="touch-of-electricity-su">Touch of Electricity (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that deals electricity damage equal to <Link to="/misc/half">half</Link> your oracle level.</Pair>
<Pair title="At 11th Level">Any weapon that you wield is treated as a <Link to="/magic-enh/shock">shock</Link> weapon.</Pair>
</Ability>
<Ability id="vortex-spells-ex" icon={["lower"]}>
<Pair single id="vortex-spells-ex">Vortex Spells (Ex)</Pair>
<Pair title="Ability">Whenever you score a critical hit against an opponent with an attack spell, the target is <Link to="/misc/staggered">staggered</Link> for 1 round.</Pair>
<Pair title="At 11th Level">The duration increases to 1d4 rounds.</Pair>
</Ability>
<Ability id="wind-sight-ex" icon={["boost","magic"]}>
<Pair single id="wind-sight-ex">Wind Sight (Ex)</Pair>
<Pair title="Passive Ability">You ignore penalties on <Link to="/skill/perception">Perception</Link> checks based on wind and the first 100 feet of distance.</Pair>
<Pair title="At 7th Level"><p>As a <strong className="hl">standard action</strong>, you can see and hear into any area (as if using <Link to="/spell/clairaudience_clairvoyance">clairaudience and clairvoyance</Link>) within range as long as there is an unobstructed path for air to travel between you and the target area (this does not require line of effect, meaning the path can turn corners and go through spaces no smaller than 1 inch in diameter).</p>
<p>You can use this ability a number of rounds per day equal to your oracle level, but these rounds do not need to be consecutive.</p>
</Pair>
</Ability>
<Ability id="wings-of-air-su" icon={["power"]}>
<Pair single id="wings-of-air-su">Wings of Air (Su)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Swift Action">You can manifest a pair of translucent, cloud-like wings that grant you a fly speed of 60 feet with good maneuverability.</Pair>
<Pair title="At 10th Level">Your speed increases to 90 feet and your maneuverability increases to perfect.</Pair>
</Ability>
<h3 id="mystery-wind-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["boost"]}>
<Pair single id="final-revelation" flavor="You become a master of air and electricity.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">You can apply any one of the following feats to any air or electricity spell without increasing the level or casting time: <Link to="/feat/enlarge_spell">Enlarge Spell</Link>, <Link to="/feat/extend_spell">Extend Spell</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, or <Link to="/feat/still_spell">Still Spell</Link>.</Pair>
</Ability>
</>};
const _winter = {hasJL:true,title: "Winter", jsx: <><div className="jumpList" id="mystery-winter-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-winter-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-winter-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-winter-winter">Winter</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_north">People of the North pg. 26</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/gorum">Gorum</Link>, <Link to="/faith/gozreh">Gozreh</Link>, <Link to="/faith/kostchtchie">Kostchtchie</Link>, <Link to="/faith/ng">Ng</Link>, <Link to="/faith/rovagug">Rovagug</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/intimidate">Intimidate</Link> (CHA), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/stealth">Stealth</Link> (DEX), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/endure_elements">Endure elements</Link></Pair>
<Pair plain title="4th"><Link to="/spell/frost_fall">Frost fall</Link></Pair>
<Pair plain title="6th"><Link to="/spell/sleet_storm">Sleet storm</Link></Pair>
<Pair plain title="8th"><Link to="/spell/ice_storm">Ice storm</Link></Pair>
<Pair plain title="10th"><Link to="/spell/icy_prison">Icy prison</Link></Pair>
<Pair plain title="12th"><Link to="/spell/cone_of_cold">Cone of cold</Link></Pair>
<Pair plain title="14th"><Link to="/spell/ice_body">Ice body</Link></Pair>
<Pair plain title="16th"><Link to="/spell/polar_ray">Polar ray</Link></Pair>
<Pair plain title="18th"><Link to="/spell/mass_icy_prison">Mass icy prison</Link></Pair>
</Ability>
<h3 id="mystery-winter-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Winter mystery can choose from any of the following revelations.</p>
<Ability id="blizzard-su" icon={["magic"]}>
<Pair single id="blizzard-su">Blizzard (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Standard Action"><p>Once a day, you can create a blizzard of snow and ice. You can create one 10-foot-cube of this storm per oracle level. These cubes can be arranged in any pattern you desire, but each cube must be adjacent to another, and at least one must be adjacent to you.</p>
<p>Any creature caught in the blizzard takes 1d4 points of cold damage per oracle level, with a successful Reflex save resulting in half damage.</p>
<p>The storm lasts for a number of rounds equal to your Charisma modifier; the ground remains icy (+5 to <Link to="/skill/acrobatics">Acrobatics</Link> DCs) as long as local conditions permit</p>
</Pair>
<Pair title="Special">The blizzard obscures sight beyond 5 feet, providing total concealment. A creature within 5 feet has <Link to="/rule/concealment">concealment</Link>.</Pair>
</Ability>
<Ability id="child-of-winter-ex" icon={["def","boost"]}>
<Pair single id="child-of-winter-ex">Child of Winter (Ex)</Pair>
<Pair title="Passive Ability"><p>You gain the constant benefit of <em>endure elements,</em> but only against cold temperatures.</p>
<p>You can move across regular snow without penalty, and heavy snow costs you only 2 squares of movement instead of 4. You can move across icy surfaces without penalty, and never need to make <Link to="/skill/acrobatics">Acrobatics</Link> checks to <Link to="/rule/run">run</Link> or <Link to="/rule/charge">charge</Link> on ice.</p>
<p>You leave no trail in ice or snow, and cannot be tracked (you may choose to leave a trail if you so desire).</p>
</Pair>
<Pair title="Special">During winter months, you gain a +2 insight bonus on Initiative checks and Reflex saving throws.</Pair>
</Ability>
<Ability id="cold-aura-su" icon={["aura","def"]}>
<Pair single id="cold-aura-su">Cold Aura (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">You can cause waves of cold to radiate from your body. This cold deals 1d6 points of cold damage per 2 oracle levels to all creatures within 10 feet. A successful Fortitude save halves the damage.</Pair>
<Pair title="Special">In addition, a flurry of snow momentarily surrounds you, granting you concealment until your next turn.</Pair>
</Ability>
<Ability id="freezing-spells-su" icon={["lower"]}>
<Pair single id="freezing-spells-su">Freezing Spells (Su)</Pair>
<Pair title="Ability">Whenever a creature fails a saving throw and takes cold damage from one of your spells, it is slowed (as the <Link to="/spell/slow">slow</Link> spell) for 1 round.</Pair>
<Pair title="At 11th Level">The duration increases to 1d4 rounds.</Pair>
<Pair title="Special">Spells that do not allow a save do not slow creatures.</Pair>
</Ability>
<Ability id="ice-armor-su" icon={["def"]}>
<Pair single id="ice-armor-su">Ice Armor (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can conjure armor of ice that grants you a +4 armor bonus.</Pair>
<Pair title="At 7th Level">The armor bonus becomes +6.</Pair>
<Pair title="At 11th Level">The armor bonus increases to +8.</Pair>
<Pair title="At 13th Level">This armor grants you DR 5/piercing.</Pair>
<Pair title="At 15th Level">The armor bonus becomes +10.</Pair>
<Pair title="At 19th Level">The armor bonus increases to +12.</Pair>
<Pair title="Special">In cold conditions, the armor bonus (and DR bonus) increases by 2; in very hot conditions it decreases by 2.</Pair>
</Ability>
<Ability id="ice-shape-su" icon={["magic"]}>
<Pair single id="ice-shape-su">Ice Shape (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">You are able to sculpt ice and snow into almost any shape. This ability functions like stone shape, but targeting only ice and snow, not stone.</Pair>
</Ability>
<Ability id="icy-skin-ex" icon={["def"]}>
<Pair single id="icy-skin-ex">Icy Skin (Ex)</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resist">resist</Link> cold 5.</Pair>
<Pair title="At 5th Level">This resistance becomes 10.</Pair>
<Pair title="At 11th Level">This resistance increases to 20.</Pair>
<Pair title="At 17th Level">You gain immunity to cold.</Pair>
</Ability>
<Ability id="servant-of-winter-sp" icon={["magic"]}>
<Pair single id="servant-of-winter-sp">Servant of Winter (Sp)</Pair>
<Pair title="Prerequisites">7th-level oracle</Pair>
<Pair title="Full-Round Action">Once per day, you can summon a single <Link to="/monster/ice_elemental">ice elemental</Link> to serve you.</Pair>
<Pair title="At 7th Level">You can summon a Medium ice elemental, as <Link to="/spell/summon_monster_iv">summon monster IV</Link>.</Pair>
<Pair title="At 11th Level">You can summon a Huge ice elemental, as <Link to="/spell/summon_monster_vi">summon monster VI</Link>.</Pair>
<Pair title="At 15th Level">You can summon an elder ice elemental, as <Link to="/spell/summon_monster_viii">summon monster VIII</Link>. You can now use this ability twice per day.</Pair>
</Ability>
<Ability id="snow-sight-su" icon={["power","magic"]}>
<Pair single id="snow-sight-su">Snow Sight (Su)</Pair>
<Pair title="Ability">You can see through falling snow and sleet without taking any penalties on <Link to="/skill/perception">Perception</Link> checks as long as there is enough light to allow you to see normally.</Pair>
<Pair title="At 11th Level">Once per day, in cold conditions or in icy or snowy terrain, you can learn about your surroundings as if using the <Link to="/spell/commune_with_nature">commune with nature</Link> spell.</Pair>
<Pair title="At 15th Level">You can use the <em>commune with nature</em> ability twice per day.</Pair>
</Ability>
<Ability id="wintry-touch-su" icon={["touch","boost"]}>
<Pair single id="wintry-touch-su">Wintry Touch (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Standard Action">You can perform a melee touch attack that deals cold damage equal to 1d6 + <Link to="/misc/half">half</Link> your oracle level.</Pair>
<Pair title="At 11th Level">Any weapon that you wield is treated as a <Link to="/magic-enh/frost">frost</Link> weapon.</Pair>
</Ability>
<h3 id="mystery-winter-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["magic","boost"]}>
<Pair single id="final-revelation" flavor="You become an avatar of winter and the North.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Ability">Your body permanently transforms into living ice, as the <em>ice body</em> spell. In addition, your mastery of winter magic is such that any of your attacks that deal cold damage bypass cold immunity or cold resistance.</Pair>
</Ability>
</>};
const _wood = {hasJL:true,title: "Wood", jsx: <><div className="jumpList" id="mystery-wood-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="mystery-wood-revelations">Revelations</InnerLink></li><li><InnerLink toTop to="mystery-wood-final-revelation">Final Revelation</InnerLink></li></ul></div><h2 id="mystery-wood-wood">Wood</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 57</Link></p>
<Block size="minimal">
<Row><Cell>Deities</Cell><Cell><Link to="/faith/erastil">Erastil</Link>, <Link to="/faith/gozreh">Gozreh</Link>.</Cell></Row></Block>
<Ability icon={["skill"]} id="class-skills">
<Pair id="class-skills" single>Class Skills</Pair>
<Pair title="Alters" hl>Class skills</Pair><Pair title="New Class Skills"><Link to="/skill/climb">Climb</Link> (STR), <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> (INT), <Link to="/skill/stealth">Stealth</Link> (DEX), <Link to="/skill/survival">Survival</Link> (WIS)</Pair></Ability>
<Ability id="bonus-spells" icon={["learn"]}>
<Pair single id="bonus-spells">Bonus Spells</Pair>
<Pair plain title="2nd"><Link to="/spell/shillelagh">Shillelagh</Link></Pair>
<Pair plain title="4th"><Link to="/spell/barkskin">Barkskin</Link></Pair>
<Pair plain title="6th"><Link to="/spell/minor_creation">Minor creation</Link> (wood items only)</Pair>
<Pair plain title="8th"><Link to="/spell/thorn_body">Thorn body</Link></Pair>
<Pair plain title="10th"><Link to="/spell/tree_stride">Tree stride</Link></Pair>
<Pair plain title="12th"><Link to="/spell/ironwood">Ironwood</Link></Pair>
<Pair plain title="14th"><Link to="/spell/transmute_metal_to_wood">Transmute metal to wood</Link></Pair>
<Pair plain title="16th"><Link to="/spell/changestaff">Changestaff</Link></Pair>
<Pair plain title="18th"><Link to="/spell/wooden_phalanx">Wooden phalanx</Link></Pair>
</Ability>
<h3 id="mystery-wood-revelations" data-hash-target>Revelations</h3>
<p>An oracle with the Wood mystery can choose from any of the following revelations.</p>
<Ability id="bend-the-grain-sp" icon={["magic"]}>
<Pair single id="bend-the-grain-sp">Bend the Grain (Sp)</Pair>
<Pair title="Standard Action">Once per day, you can shape or warp wooden objects. This functions as either <Link to="/spell/wood_shape">wood shape</Link> or <Link to="/spell/warp_wood">warp wood</Link>.</Pair>
<Pair title="At 7th Level">You can use this ability twice a day.</Pair>
<Pair title="At 11th Level">You can use this ability to push wood away from you, as <Link to="/spell/repel_wood">repel wood</Link>.</Pair>
<Pair title="At 14th Level">You can use this ability three times a day.</Pair>
</Ability>
<Ability id="lignification-su" icon={["select","magic"]}>
<Pair single id="lignification-su">Lignification (Su)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Standard Action"><p>Once per day, you can turn a creature into wood. You direct your gaze against a single creature within 30 feet. The targeted creature (along with all its carried gear) must make a Fortitude save or turn into a mindless, inert statue made out of wood for a number of rounds equal to <Link to="/misc/half">half</Link> your oracle level.</p>
<p>This ability otherwise functions as a <Link to="/spell/flesh_to_stone">flesh to stone</Link> spell, except the target turns to wood instead of stone. This can be reversed by any effect that can reverse <em>flesh to stone.</em></p>
</Pair>
<Pair title="At 15th Level">You can use this ability twice per day.</Pair>
</Ability>
<Ability id="speak-with-wood-sp" icon={["magic"]}>
<Pair single id="speak-with-wood-sp" flavor="You can talk to wood and learn what it knows.">Speak with Wood (Sp)</Pair>
<Pair title="Prerequisites">11th-level oracle</Pair>
<Pair title="Usage">1 minute/day per oracle level; these minutes need not be consecutive, but they must be spent in 1-minute increments</Pair>
<Pair title="Ability">You spend 1 minute meditating on and communing with the wood. At the end of this time, you can speak with the wood. This functions as the <Link to="/spell/stone_tell">stone tell</Link> spell, except with wood instead of stones. You can speak with natural or worked wood.</Pair>
</Ability>
<Ability id="thorn-burst-su" icon={["aura"]}>
<Pair single id="thorn-burst-su">Thorn Burst (Su)</Pair>
<Pair title="Usage">1 time/day + 1 per five oracle levels<ByLevelPop levels={[[1,1],[5,2],[10,3],[15,4],[20,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">You can cause sharp splinters of wood to explode outward from your body. These splinters deal 1d6 points of piercing damage per two oracle levels (minimum 1d6) to all creatures within a 10-foot <Link to="/misc/burst">burst</Link>. A Reflex save halves this damage.</Pair>
<Pair title="Special">In addition, the sharp splinters count as <Link to="/eq-misc/caltrops">caltrops</Link> in the area until your next turn.</Pair>
</Ability>
<Ability id="tree-form-sp" icon={["magic"]}>
<Pair single id="tree-form-sp">Tree Form (Sp)</Pair>
<Pair title="Prerequisites">3rd-level oracle</Pair>
<Pair title="Usage">Once per day, for 1 hour per oracle level.</Pair>
<Pair title="Standard Action">You can assume the form of a Large living or dead tree or shrub, as <Link to="/spell/tree_shape">tree shape</Link>.</Pair>
<Pair title="At 9th Level">You can assume the form of a Small or Medium plant creature, as <Link to="/spell/plant_shape_i">plant shape I</Link>.</Pair>
<Pair title="At 11th Level">You can assume the form of a Large plant creature, as <Link to="/spell/plant_shape_ii">plant shape II</Link>.</Pair>
<Pair title="At 13th Level">You can assume the form of a Huge plant creature, as <Link to="/spell/plant_shape_iii">plant shape III</Link>.</Pair>
</Ability>
<Ability id="wood-armor-su" icon={["def"]}>
<Pair single id="wood-armor-su">Wood Armor (Su)</Pair>
<Pair title="Usage">1 hour/day per oracle level; these hours need not be consecutive, but they must be spent in 1-hour increments</Pair>
<Pair title="Ability">You can conjure wooden armor around yourself, which grants you a +4 armor bonus.</Pair>
<Pair title="At 7th Level">The armor bonus becomes +6.</Pair>
<Pair title="At 11th Level">The armor bonus increases to +8.</Pair>
<Pair title="At 13th Level">This armor grants you DR 5/slashing.</Pair>
<Pair title="At 15th Level">The armor bonus becomes +10.</Pair>
<Pair title="At 19th Level">The armor bonus increases to +12.</Pair>
<Pair title="Special">The armor vanishes if you remove it.</Pair>
</Ability>
<Ability id="wood-bond-ex" icon={["boost"]}>
<Pair single id="wood-bond-ex" flavor="Your mystical bond with wood is such that your weapons become an extension of your body.">Wood Bond (Ex)</Pair>
<Pair title="Passive Ability">You gain a competence bonus on attack rolls when wielding a weapon made of or mostly consisting of wood (such as a bow, club, quarterstaff, or spear). <Bonus y c="oracle" n={5} p={1} />.</Pair>
</Ability>
<Ability id="wood-sight-su" icon={["power"]}>
<Pair single id="wood-sight-su">Wood Sight (Su)</Pair>
<Pair title="Usage">1 round/day per oracle level; these rounds need not be consecutive</Pair>
<Pair title="Move-Equivalent Action">You can alter your vision to see through underbrush and plant growth that would normally grant <Link to="/rule/concealment">concealment</Link>, up to a range of 60 feet (though darkness and other obstacles still may block your sight).</Pair>
<Pair title="At 7th Level">You can use this ability to see through wood or other plant material as easily as if it were transparent glass, penetrating a number of feet of wood equal to your oracle level.</Pair>
</Ability>
<Ability id="wooden-weapon-su" icon={["power"]}>
<Pair single id="wooden-weapon-su">Wooden Weapon (Su)</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">You can create a wooden <Link to="/eq-weapon/club">club</Link>, <Link to="/eq-weapon/quarterstaff">quarterstaff</Link>, <Link to="/eq-weapon/longspear">longspear</Link>, <Link to="/eq-weapon/shortspear">shortspear</Link>, or <Link to="/eq-weapon/spear">spear</Link> that lasts for 1 minute for every oracle level you possess. This weapon is appropriate for your size. You are considered proficient with the weapon. The weapon disappears after 1 round if it leaves your grasp.</Pair>
<Pair title="At 3rd Level">The weapon is considered <Link to="/rule/masterwork_w">masterwork</Link>.</Pair>
<Pair title="At 7th Level">The weapon you create has a +1 enhancement bonus.</Pair>
<Pair title="At 11th Level">The weapon gains the <Link to="/magic-enh/keen">keen</Link> weapon property (or the equivalent increase to its critical threat range, if it is a bludgeoning weapon).</Pair>
<Pair title="At 15th Level">The weapon you create has a +2 enhancement bonus.</Pair>
<Pair title="At 19th Level">The weapon you create has a +3 enhancement bonus.</Pair>
</Ability>
<Ability id="woodland-stride-ex" icon={["power"]}>
<Pair single id="woodland-stride-ex">Woodland Stride (Ex)</Pair>
<Pair title="Ability">You can move through any sort of undergrowth (such as natural thorns, briars, overgrown areas, and similar terrain) at your normal speed and without taking damage or suffering any other impairment.</Pair>
<Pair title="Special">Thorns, briars, and overgrown areas that have been magically manipulated to impede motion, however, still affect you.</Pair>
</Ability>
<h3 id="mystery-wood-final-revelation" data-hash-target>Final Revelation</h3>
<Ability id="final-revelation" icon={["power","def","magic"]}>
<Pair single id="final-revelation" flavor="You become a living creature of wood.">Final Revelation</Pair>
<Pair title="Gained">At 20th Level</Pair>
<Pair title="Passive Ability">You are forevermore treated as the <Link to="/type/plant">plant</Link> type rather than your original type for the purpose of spells and magical effects. Your skin takes on the appearance of polished wood grain, and you gain a +4 natural armor bonus to your Armor Class and damage reduction 10/- against wooden weapons or any natural attacks made by a wooden or wood-like creature.</Pair>
<Pair title="Ability">You gain immunity to paralysis, poison, polymorph, sleep, and stunning. At will, you can meld with any tree or single block of wood (as <Link to="/spell/meld_into_stone">meld into stone</Link>, except wood only, and with no limit to how long you can remain in the wood).</Pair>
</Ability>
</>};
export default {not_found:_not_found,ancestor:_ancestor,apocalypse:_apocalypse,ascetic:_ascetic,battle:_battle,bones:_bones,dark_tapestry:_dark_tapestry,dragon:_dragon,elemental:_elemental,flame:_flame,godclaw:_godclaw,heavens:_heavens,intrigue:_intrigue,juju:_juju,life:_life,lore:_lore,lunar:_lunar,metal:_metal,nature:_nature,occult:_occult,outer_rifts:_outer_rifts,reaper:_reaper,shadow:_shadow,solar:_solar,spellscar:_spellscar,stone:_stone,streets:_streets,succor:_succor,time:_time,volcano:_volcano,waves:_waves,whimsy:_whimsy,wind:_wind,winter:_winter,wood:_wood}