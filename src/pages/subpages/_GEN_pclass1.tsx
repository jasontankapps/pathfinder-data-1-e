import Link from '../../components/Link';
import Pair from '../../components/AbPair';
import Ability from '../../components/Ability';
import {Block,Row,Cell} from '../../components/Block';
import ScrollContainer from '../../components/ScrollContainer';
import InnerLink from '../../components/InnerLink';
import Message from '../../components/Message';
import ClassBlock from '../../components/ClassBlock';
const _not_found = {title: "Unknown", jsx: <><h2 id="pclass-not_found-error">Error</h2>
<p>Unable to find the requested prestige class.</p>
</>};
const _agent_of_the_grave = {title: "Agent of the Grave", jsx: <><h2 id="pclass-agent_of_the_grave-agent-of-the-grave">Agent of the Grave</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_45_broken_moon">Pathfinder #45: Broken Moon pg. 67</Link></p>
<p>On their twisted route to immortality, adherents of the <Link to="/rule/whispering_way">Whispering Way</Link> learn secret rites that aid them on their path. Every step brings a member that much closer to the final secret. Particularly promising members earn invitations to join an elite group within the organization. In their role as agents of the grave, these members serve the desires of the current leadership, yet more often than not, agents of the grave act solely for one cell or faction.</p>
<p>Agents of the grave learn the deepest arcane secrets of the Whispering Way in their quest for undeath, gaining undead-like traits before their final elevation to a state beyond death. These vile powers, paired with the ability to veil their intentions and increased breadth of knowledge, make agents of the grave perfect members for the task of turning powerful wizards and clerics to the path of the Whispering Way, as well as collectors of the foul relics, components, corpses, and morbid secrets that lie scattered across Golarion.</p>
<p><strong>Role:</strong> Agents of the grave master the necromantic arts, yet instead of controlling hordes of undead minions, they instead seek ultimate enlightenment, and possess subtle and murderous skills to help them attain it. Agents of the grave infiltrate other organizations to glean their magical secrets and have an interest in turning talented members to their own blasphemous discipline.</p>
<p><strong>Alignment:</strong> Agents of the grave are devoted to gaining personal power through the transition into undeath and advancement within the Whispering Way's macabre hierarchy. Callous to the needs and agendas of others, these elite servants of death are unwaveringly evil in their pursuit of an ascended death.</p>
<ClassBlock prereqs skills="Knowledge (arcana) 5 ranks, Knowledge (religion) 5 ranks" spells={<>Must be able to cast <Link to="/spell/animate_dead">animate dead</Link></>} special="Must be a member of the Whispering Way for 1 year" le ne ce al="Any evil" />
<ClassBlock noAlign bluff heal intm ka kh kr ling spc umd hd={8} skp={4} />
<h3 id="pclass-agent_of_the_grave-class-features">Class Features</h3>
<ScrollContainer id="pclass-agent_of_the_grave--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>+1</td>
<td>Inspired necromancy, lich's touch, unholy fortitude</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Undead manipulator</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>Negative energy conduit</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>Death's shroud, negative energy affinity</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>Secrets of death, undead initiate</td>
<td>+1 level of existing class</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">Agents of the grave gain no proficiency with any weapons or armor.</td></tr></tbody></table>
<Message spellcastboost att={{"when":true,"c":"agent of the grave","he":true}} />
<Ability id="inspired-necromancy-ex" icon={["boost"]}>
<Pair single id="inspired-necromancy-ex">Inspired Necromancy (Ex)</Pair>
<Pair title="Ability">When determining the maximum number of Hit Dice of undead he can control with spells like <em>animate dead,</em> a character counts his agent of the grave levels twice. This ability does not factor into how many undead he can create with a single casting of a spell. Thus, a cleric 7/agent of the grave 3 would be able to control 52 Hit Dice worth of undead with <em>animate dead.</em></Pair>
</Ability>
<Ability id="lichs-touch-su" icon={["touch"]}>
<Pair single id="lichs-touch-su">Lich's Touch (Su)</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Usage">3 + Charisma modifier times/day</Pair>
<Pair title="Ability">The agent of the grave becomes a conduit for negative energy and the chill powers of death, allowing him to make a melee touch attack dealing 1d6 points of damage from negative energy per level of the agent of the grave class he attains.</Pair>
<Pair title="Special">This ability allows him to heal undead minions, and himself upon attaining the <Link to="/umr/negative_energy_affinity">negative energy affinity</Link> ability at 4th level.</Pair>
</Ability>
<Ability id="unholy-fortitude-su" icon={["boost"]}>
<Pair single id="unholy-fortitude-su" flavor="The agent of the grave can tap into his conviction and bolster his health.">Unholy Fortitude (Su)</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Ability">Starting with the hit points he rolls for gaining his first agent of the grave level and every time he gains a level in any class thereafter, the character may choose to add either his Constitution bonus or his Charisma bonus to the number of new hit points he gains for that level.</Pair>
</Ability>
<Ability id="undead-manipulator-ex" icon={["boost"]}>
<Pair single id="undead-manipulator-ex" flavor="The agent of the grave gains great insight into the minds and necromantic forces controlling undead creatures.">Undead Manipulator (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">An agent of the grave's spells and spell-like abilities with mind-affecting effects treat undead creatures as their original type. Thus, an agent of the grave can use <Link to="/spell/charm_person">charm person</Link> against a humanoid zombie or <Link to="/spell/confusion">confusion</Link> against a horde of skeletal champions.</Pair>
</Ability>
<Ability id="negative-energy-conduit-ex" icon={["magic","aura","boost"]}>
<Pair single id="negative-energy-conduit-ex" flavor="An agent of the grave bolsters undead around him.">Negative Energy Conduit (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Usage">Once per day</Pair>
<Pair title="Standard Action">An agent of the grave manifests an aura identical to the <Link to="/spell/desecrate">desecrate</Link> spell, except this foul aura has a duration of 10 minutes per level.</Pair>
<Pair title="Special">In addition, any undead the agent of the grave creates is treated as having been created within the area of a <em>desecrate</em> spell.</Pair>
</Ability>
<Ability id="deaths-shroud-su" icon={["magic"]}>
<Pair single id="deaths-shroud-su" flavor="As an agent of the grave gains power within the organization, he often must infiltrate other groups to gain further knowledge.">Death's Shroud (Su)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Ability">He learns how to cloak his true intentions, gaining the ability to use <Link to="/spell/nondetection">nondetection</Link> or <Link to="/spell/undetectable_alignment">undetectable alignment</Link> once per day. The caster level for this ability is equal to the agent of the grave's highest caster level.</Pair>
</Ability>
<Ability id="negative-energy-affinity-ex" icon={["power"]}>
<Pair single id="negative-energy-affinity-ex">Negative Energy Affinity (Ex)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Passive Ability">The agent of the grave, while still technically alive, reacts to positive and negative energy as if he were undead: positive energy harms him, while negative energy heals him.</Pair>
<Pair title="Special">If the agent of the grave is already undead, this ability grants no additional benefit.</Pair>
</Ability>
<Ability id="secrets-of-death-ex" icon={["learn"]}>
<Pair single id="secrets-of-death-ex" flavor="An agent of the grave draws upon secrets held by the Whispering Way to gain insights into necromancy.">Secrets of Death (Ex)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability"><p>At the time he gains this ability, the character may add a number of necromancy spells that are not normally a part of his class's spell list to his spell list. The number of spells that the character may add is equal to his Intelligence modifier.</p>
<p>For example, an agent of the grave with levels of wizard might choose to add spells like <Link to="/spell/deathwatch">deathwatch</Link>, <Link to="/spell/inflict_critical_wounds">inflict critical wounds</Link>, and <Link to="/spell/slay_living">slay living</Link> to his spell list, while an agent of the grave with levels of cleric might choose to add spells such as <Link to="/spell/enervation">enervation</Link>, <Link to="/spell/magic_jar">magic jar</Link>, and <Link to="/spell/vampiric_touch">vampiric touch</Link>.</p>
</Pair>
<Pair title="Special">An agent of the grave may choose to add spells he cannot yet cast; this does not allow the agent of the grave to cast spells of a higher level than he normally could, but rather merely grants him access to those spells when he reaches the level required to cast them.</Pair>
</Ability>
<Ability id="undeath-initiate-ex" icon={["boost","def"]}>
<Pair single id="undeath-initiate-ex" flavor="An agent of the grave has prepared his body and mind for the transition into undeath.">Undeath Initiate (Ex)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Passive Ability">He gains a +5 bonus on any ability check, skill check, or saving throw related to the process of transforming into an undead creature. This bonus can be used on any check related to becoming a creature like a <Link to="/template/lich">lich</Link> (the process of which is largely left up to the GM's discretion).</Pair>
<Pair title="Special">Additionally, if slain by an undead creature with the <em>create spawn</em> ability, the agent of death retains his Intelligence (regardless of the type of undead he is transformed into) and free will (he is never under the control of the creature that killed him). Unless otherwise noted by the undead creature's <em>create spawn</em> ability, the newly created undead agent of the grave loses all of his class levels. This makes transformation into a <Link to="/template/lich">lich</Link> and <Link to="/template/vampire">vampire</Link> among the most appealing options for an agent of the grave seeking undeath.</Pair>
</Ability>
</>};
const _aldori_swordlord = {title: "Aldori Swordlord", jsx: <><h2 id="pclass-aldori_swordlord-aldori-swordlord">Aldori Swordlord</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 20</Link>, <Link to="/source/paths_of_prestige">Paths of Prestige pg. 4</Link></p>
<p>The <Link to="/rule/aldori_swordlords">Aldori swordlords</Link> follow no singular path to dueling mastery - some of those who take up the blade only dabble in its use, while others explore swordplay with the dueling weapon in unconventional ways. But those who seek to most closely emulate the traditions created by Sirian Aldori usually do so by taking levels in the Aldori swordlord prestige class. When one hears of an Aldori swordlord traveling the back roads, confronting bandits and defeating braggarts by challenging them to single combat, that swordlord has very likely pursued this path.</p>
<p>Due to this prestige class's emphasis on mastering numerous feats, Aldori swordlords often have levels in the fighter class; many of these are humans with above-average intelligence, which helps them swiftly fulfill the skill requirements, but this is far from the only route available. Rangers, rogues, slayers, and swashbucklers also seek to master this signature swordfighting art by gaining levels as an Aldori swordlord, even though, in most cases, they must wait longer to qualify for the class than fighters. This prestige class also works well in conjunction with the Aldori defender archetype, though neither the archetype nor the prestige class require the other.</p>
<ClassBlock prereqs feats="Dazzling Display,Weapon Finesse,Weapon Focus|(Aldori dueling sword)" skills="Acrobatics 3 ranks, Intimidate 5 ranks, Knowledge (nobility) 3 ranks, Sense Motive 3 ranks" weaponprof="Aldori dueling sword" noAlign />
<ClassBlock noAlign acro bluff diplo intm kno perf sm hd={10} skp={2} />
<h3 id="pclass-aldori_swordlord-class-features">Class Features</h3>
<ScrollContainer id="pclass-aldori_swordlord--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>Deft strike, quick draw</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Display weapon prowess</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Defensive parry +1</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Adaptive tactics 1</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Shatter confidence</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Saving slash</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+2</td>
<td>+4</td>
<td>+2</td>
<td>Defensive parry +2, dexterous duelist</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+3</td>
<td>+4</td>
<td>+3</td>
<td>Adaptive tactics 2</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Greater saving slash</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Confounding duelist</td>
</tr>
</tbody></table></ScrollContainer>
<p><strong className="hl">Note:</strong> Unless stated otherwise, the following benefits apply only when a swordlord is wielding an Aldori dueling sword and carrying nothing in his other hand.</p>
<Ability id="deft-strike-ex" icon={["boost"]}>
<Pair single id="deft-strike-ex">Deft Strike (Ex)</Pair>
<Pair title="Ability">An Aldori swordlord can add his Dexterity bonus (if any) to damage rolls made with an Aldori dueling sword instead of his Strength bonus. This bonus on damage rolls applies whether the swordlord is wielding an Aldori dueling sword one-handed or two-handed.</Pair>
<Pair title="Special">An Aldori swordlord cannot use this ability if he is wielding a shield or using an off-hand weapon (including armor spikes, unarmed strikes, or natural weapons).</Pair>
</Ability>
<Ability id="quick-draw" icon={["power"]}>
<Pair single id="quick-draw">Quick Draw</Pair>
<Pair title="Ability">An Aldori swordlord gains <Link to="/feat/quick_draw">Quick Draw</Link> as a bonus feat. If the character already has this feat, he instead gains <Link to="/feat/aldori_dueling_mastery">Aldori Dueling Mastery</Link>. If he already has both feats, he instead gains a <Link to="/main/combat_feat">combat feat</Link> of his choice as a bonus feat. The Aldori swordlord must meet all prerequisites of the selected combat feat.</Pair>
</Ability>
<Ability id="display-weapon-prowess-ex" icon={["boost"]}>
<Pair single id="display-weapon-prowess-ex">Display Weapon Prowess (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">An Aldori swordlord adds a bonus equal to <Link to="/misc/half">half</Link> his class level on <Link to="/skill/intimidate">Intimidate</Link> checks while using Dazzling Display with an Aldori dueling sword. He also gains an additional +1 bonus on these Intimidate checks for each of the following feats he has with the Aldori dueling sword: <Link to="/feat/greater_weapon_focus">Greater Weapon Focus</Link>, <Link to="/feat/greater_weapon_specialization">Greater Weapon Specialization</Link>, <Link to="/feat/improved_critical">Improved Critical</Link>, <Link to="/feat/weapon_focus">Weapon Focus</Link>, or <Link to="/feat/weapon_specialization">Weapon Specialization</Link>. The bonuses stack with each other (the total bonus is considered a competence bonus).</Pair>
<Pair title="Passive Ability">When involved in a duel, an Aldori swordlord's mastery of elaborate strikes and stances grants him a bonus equal to half his class level on <Link to="/rule/performance_combat">performance combat checks</Link>. These tricks can also be of great help in countering an enemy during a duel, granting him a bonus equal to half his class level on rolls to attempt a <Link to="/rule/dueling_parry">dueling parry</Link> or to use <Link to="/rule/dueling_resolve">dueling resolve</Link>.</Pair>
</Ability>
<Ability id="defensive-parry-ex" icon={["def"]}>
<Pair single id="defensive-parry-ex">Defensive Parry (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Passive Ability">An Aldori swordlord gains a +1 dodge bonus to his AC when making a full attack with an Aldori dueling sword.</Pair>
<Pair title="Special">This AC bonus increases to +2 at 7th level. If an Aldori duelist is also a fighter with the <Link to="/arc-fighter/aldori_defender">Aldori defender</Link> fighter archetype, levels in this class stack with his fighter levels when determining the AC bonus from this ability.</Pair>
</Ability>
<Ability id="adaptive-tactics-ex" icon={["boost","def"]}>
<Pair single id="adaptive-tactics-ex" flavor="An Aldori swordlord learns to adapt his fighting style to counter his enemy's strengths.">Adaptive Tactics (Ex)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Passive Ability">An Aldori swordlord reduces the attack roll penalty for <Link to="/misc/fighting_defensively">fighting defensively</Link> or using <Link to="/feat/combat_expertise">Combat Expertise</Link> by an amount equal to <Link to="/misc/one_fourth">one-fourth</Link> of his Aldori swordlord level.</Pair>
<Pair title="Swift Action">In addition, after he uses his Aldori dueling sword to attack a creature he attacked during the previous round, he can attempt a <Link to="/skill/sense_motive">Sense Motive</Link> check (DC = 10 + the opponent's base attack bonus). If successful, the swordlord gains a +2 circumstance bonus either on attack rolls or to his AC against that creature until the beginning of his next turn.</Pair>
</Ability>
<Ability id="shatter-confidence-ex" icon={["melee","lower"]}>
<Pair single id="shatter-confidence-ex">Shatter Confidence (Ex)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability"><p>An Aldori swordlord can attempt an Intimidate check as a <strong className="hl">swift action</strong> to demoralize his target after he confirms a critical hit or succeeds at a <Link to="/rule/disarm">disarm</Link>, <Link to="/rule/reposition">reposition</Link>, or <Link to="/rule/sunder">sunder</Link> combat maneuver with an Aldori dueling sword.</p>
<p>If his target is already shaken, the swordlord can attempt an Intimidate check to demoralize the target as a <strong className="hl">swift action</strong> after any successful melee attack or combat maneuver. If he succeeds at this check, any morale bonuses the target has are suppressed for a number of rounds equal to the Aldori swordlord's class level.</p>
<p>Suppressed effects are not dispelled, and they resume after this time elapses if their duration has not expired. Suppressed morale bonuses include those gained from a barbarian's <em>rage</em> ability; however, this ability doesn't end <em>rage,</em> nor does it suppress other effects of <em>rage</em> or rage powers that do not provide morale bonuses (thus, it doesn't cause a barbarian to become fatigued unless the barbarian chooses to end the rage during the suppressed duration, in which case fatigue from rage affects the barbarian normally).</p>
</Pair>
</Ability>
<Ability id="saving-slash-ex" icon={["def"]}>
<Pair single id="saving-slash-ex">Saving Slash (Ex)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Immediate Action">When wielding an Aldori dueling sword, an Aldori swordlord can try deflecting a melee critical hit targeting him, reducing its damage to that of a normal hit, with a 25% chance of success. This does not stack with the <Link to="/magic-enh/fortification">fortification</Link> special ability of magical armor or similar effects.</Pair>
</Ability>
<Ability id="dexterous-duelist-ex" icon={["boost"]}>
<Pair single id="dexterous-duelist-ex">Dexterous Duelist (Ex)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Passive Ability">An Aldori swordlord with at least one free hand is not denied his Dexterity bonus when attempting <Link to="/skill/acrobatics">Acrobatics</Link> or <Link to="/skill/climb">Climb</Link> checks, nor does he provoke attacks of opportunity when standing up from <Link to="/rule/prone">prone</Link>.</Pair>
</Ability>
<Ability id="greater-saving-slash" icon={["boost","def"]}>
<Pair single id="greater-saving-slash">Greater Saving Slash</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Passive Ability">An Aldori swordlord's <em>saving slash</em> has a 50% chance of reducing a melee critical hit to a normal hit.</Pair>
<Pair title="Immediate Action">In addition, he can attempt a <em>saving slash</em> against ranged critical hits, including those from rays and other ranged touch effects, with a 25% chance of success.</Pair>
</Ability>
<Ability id="confounding-duelist-ex" icon={["boost","lower"]}>
<Pair single id="confounding-duelist-ex">Confounding Duelist (Ex)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">An Aldori swordlord who successfully uses <em>shatter confidence</em> also suppresses the target's competence and insight bonuses.</Pair>
</Ability>
</>};
const _arcane_archer = {title: "Arcane Archer", jsx: <><h2 id="pclass-arcane_archer-arcane-archer">Arcane Archer</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 374</Link></p>
<p>Many who seek to perfect the use of the bow sometimes pursue the path of the arcane archer. Arcane archers are masters of ranged combat, as they possess the ability to strike at targets with unerring accuracy and can imbue their arrows with powerful spells. Arrows fired by arcane archers fly at weird and uncanny angles to strike at foes around corners, and can pass through solid objects to hit enemies that cower behind such cover. At the height of their power, arcane archers can fell even the most powerful foes with a single, deadly shot.</p>
<p>Those who have trained as both rangers and wizards excel as arcane archers, although other multiclass combinations are not unheard of. Arcane archers may be found wherever elves travel, but not all are allies of the elves. Many, particularly half-elven arcane archers, use elven traditions solely for their own gain, or worse, against the elves whose very traditions they adhere to.</p>
<p><strong>Role:</strong> Arcane archers deal death from afar, winnowing down opponents while their allies rush into hand-to-hand combat. With their capacity to unleash hails of arrows on the enemy, they represent the pinnacle of ranged combat.</p>
<p><strong>Alignment:</strong> Arcane archers can be of any alignment. Elf or half-elf arcane arches tend to be free-spirited and are rarely lawful. Similarly, it is uncommon for elven arcane archers to be evil, and overall the path of the arcane archer is more often pursued by good or neutral characters.</p>
<ClassBlock prereqs bab={6} feats="Point-Blank Shot,Precise Shot,Weapon Focus|(longbow or shortbow)" spells="Ability to cast 1st-level arcane spells" noAlign />
<ClassBlock noAlign per ride stl sur hd={10} skp={4} />
<h3 id="pclass-arcane_archer-class-features">Class Features</h3>
<ScrollContainer id="pclass-arcane_archer--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+0</td>
<td>Enhance arrows (magic)</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Imbue arrow</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Enhance arrows (elemental)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Seeker arrow</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Enhance arrows (distance)</td>
<td>&mdash;</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Phase arrow</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+4</td>
<td>+4</td>
<td>+2</td>
<td>Enhance arrows (elemental burst)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+4</td>
<td>+4</td>
<td>+3</td>
<td>Hail of arrows</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Enhance arrows (aligned)</td>
<td>&mdash;</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Arrow of death</td>
<td>+1 level of existing class</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><th scope="row" rowSpan={2}>Weapons</th><td colSpan={2}>All <Link to="/main/equipment_weapons_simple">simple weapons</Link></td></tr><tr><td colSpan={2}>All <Link to="/main/equipment_weapons_martial">martial weapons</Link></td></tr><tr><th>Armor?</th><td colSpan={2}>Light and Medium armors</td></tr><tr><th className="sw">Shields?</th><td colSpan={2} className="se">All</td></tr></tbody></table>
<Message spellcastboost att={{"arcane":true,"c":"arcane archer","he":true}} />
<Ability id="enhance-arrows-su" icon={["ranged","boost"]}>
<Pair single id="enhance-arrows-su">Enhance Arrows (Su)</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Passive Ability">Every nonmagical arrow an arcane archer nocks and lets fly becomes magical, gaining a +1 enhancement bonus. Unlike magic weapons created by normal means, the archer need not spend gold pieces to accomplish this task. However, an archer's magic arrows only function for him.</Pair>
<Pair title="At 3rd Level">Every nonmagical arrow fired by an arcane archer gains one of the following elemental themed weapon qualities: <Link to="/magic-enh/flaming">flaming</Link>, <Link to="/magic-enh/frost">frost</Link>, or <Link to="/magic-enh/shock">shock</Link>.</Pair>
<Pair title="At 5th Level">Every nonmagical arrow fired by an arcane archer gains the <Link to="/magic-enh/distance">distance</Link> weapon quality.</Pair>
<Pair title="At 7th Level">Every nonmagical arrow fired by an arcane archer gains one of the following elemental burst weapon qualities: <Link to="/magic-enh/flaming_burst">flaming burst</Link>, <Link to="/magic-enh/icy_burst">icy burst</Link>, or <Link to="/magic-enh/shocking_burst">shocking burst</Link>. This ability replaces the ability gained at 3rd level.</Pair>
<Pair title="At 9th Level">Every nonmagical arrow fired by an arcane archer gains one of the following aligned weapon qualities: <Link to="/magic-enh/anarchic">anarchic</Link>, <Link to="/magic-enh/axiomatic">axiomatic</Link>, <Link to="/magic-enh/holy">holy</Link>, or <Link to="/magic-enh/unholy">unholy</Link>. The arcane archer cannot choose an ability that is the opposite of his alignment (for example, a lawful good arcane archer could not choose <em>anarchic</em> or <em>unholy</em> as his weapon quality).</Pair>
<Pair title="Special"><p>The elemental, elemental burst, and aligned qualities can be changed once per day, when the arcane archer prepares spells or, in the case of spontaneous spellcasters, after 8 hours of rest.</p>
<p>The bonuses granted by a magic bow apply as normal to arrows that have been enhanced with this ability. Only the larger enhancement bonus applies. Duplicate abilities do not stack.</p>
</Pair>
</Ability>
<Ability id="imbue-arrow-sp" icon={["magic","ranged"]}>
<Pair single id="imbue-arrow-sp">Imbue Arrow (Sp)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">An arcane archer gains the ability to place an area spell upon an arrow. When the arrow is fired, the spell's area is centered where the arrow lands, even if the spell could normally be centered only on the caster. This ability allows the archer to use the bow's range rather than the spell's range.</Pair>
<Pair title="Special">A spell cast in this way uses its standard casting time and the arcane archer can fire the arrow as part of the casting. The arrow must be fired during the round that the casting is completed or the spell is wasted. If the arrow misses, the spell is wasted.</Pair>
</Ability>
<Ability id="seeker-arrow-sp" icon={["ranged"]}>
<Pair single id="seeker-arrow-sp">Seeker Arrow (Sp)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Standard Action">Once per day, an arcane archer can launch an arrow at a target known to him within range, and the arrow travels to the target, even around corners. Only an unavoidable obstacle or the limit of the arrow's range prevents the arrow's flight. This ability negates <Link to="/rule/cover">cover and concealment</Link> modifiers, but otherwise the attack is rolled normally.</Pair>
<Pair title="At 6th Level">He can use this ability twice a day.</Pair>
<Pair title="At 8th Level">He can do this three times a day.</Pair>
<Pair title="At 10th Level">He can use this ability four times per day.</Pair>
</Ability>
<Ability id="phase-arrow-sp" icon={["ranged"]}>
<Pair single id="phase-arrow-sp">Phase Arrow (Sp)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Standard Action">An arcane archer can launch an arrow once per day at a target known to him within range, and the arrow travels to the target in a straight path, passing through any nonmagical barrier or wall in its way. (Any magical barrier stops the arrow.) This ability negates cover, concealment, armor, and shield modifiers, but otherwise the attack is rolled normally.</Pair>
<Pair title="At 8th Level">He can use <em>phase arrow</em> twice a day.</Pair>
<Pair title="At 10th Level">He can do this three times a day.</Pair>
</Ability>
<Ability id="hail-of-arrows-sp" icon={["ranged"]}>
<Pair single id="hail-of-arrows-sp">Hail of Arrows (Sp)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">In lieu of his regular attacks, once per day an arcane archer can fire an arrow at each and every target within range, to a maximum of one target for every arcane archer level he has earned. Each attack uses the archer's primary attack bonus, and each enemy may only be targeted by a single arrow.</Pair>
</Ability>
<Ability id="arrow-of-death-sp" icon={["magic","ranged","lower"]}>
<Pair single id="arrow-of-death-sp">Arrow of Death (Sp)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">An arcane archer can create a special type of <em>slaying arrow</em> that forces the target, if damaged by the arrow's attack, to make a Fortitude save or be slain immediately. The DC of this save is equal to 20 + the arcane archer's Charisma modifier.</Pair>
<Pair title="Special">It takes 1 day to make a <em>slaying arrow,</em> and the arrow only functions for the arcane archer who created it. The <em>slaying arrow</em> lasts no longer than 1 year, and the archer can only have one such arrow in existence at a time.</Pair>
</Ability>
</>};
const _deadeye_devotee_arcane_archer = {title: "Deadeye Devotee (Arcane Archer)", jsx: <><h2 id="pclass-deadeye_devotee_arcane_archer-deadeye-devotee-arcane-archer">Deadeye Devotee (Arcane Archer)</h2>
<p><strong>Sources</strong> <Link to="/source/paizo_blog___hodgepodge_from_the_grand_lodge">Paizo Blog - Hodgepodge from the Grand Lodge</Link></p>
<p>Dedicated followers of Erastil become closer to their god by mastering archery and caring for each other. They can tap into the power of the Elk Father, who guides and empowers their arrows.</p>
<p><strong>This is an archetype of the <Link to="/pclass/arcane_archer">Arcane Archer</Link>.</strong> It shares the same abilities and progression of that class, with the following changes:</p>
<ClassBlock prereqs bab={6} feats="Point-Blank Shot,Precise Shot,Weapon Focus|(longbow)" deity="Erastil" spells="Ability to cast 1st-level divine spells" lg ln ng al="Lawful good, lawful neutral, or neutral good" />
<Message spellcastboost att={{"divine":true,"c":"arcane archer","he":true}} />
<Ability id="energy-arrow-su" icon={["magic","zap"]}>
<Pair single id="energy-arrow-su">Energy Arrow (Su)</Pair>
<Pair hl title="Replaces">Seeker Arrow</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Ability">When casting either a <Link to="/spell/cure_light_wounds">cure</Link> or <Link to="/spell/inflict_light_wounds">inflict</Link> spell, a deadeye devotee can create an arrow composed of positive or negative energy. This ability allows the devotee to use the bow's range rather than the spell's range to make a ranged touch attack. The physical damage that would be dealt from a mundane arrow is converted into additional damage to the <em>inflict</em> spell or into additional healing for a <em>cure</em> spell. A spell cast in this way is a <strong className="hl">standard action</strong> and the deadeye devotee can fire the arrow as part of the casting. If the arrow misses, the spell is wasted.</Pair>
</Ability>
</>};
const _arcane_trickster = {title: "Arcane Trickster", jsx: <><h2 id="pclass-arcane_trickster-arcane-trickster">Arcane Trickster</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 376</Link></p>
<p>Few can match the guile and craftiness of arcane tricksters. These prodigious thieves blend the subtlest aspects of the arcane with the natural cunning of the bandit and the scoundrel, using spells to enhance their natural thieving abilities. Arcane tricksters can pick locks, disarm traps, and lift purses from a safe distance using their magical legerdemain, and as often as not seek humiliation as a goal to triumph over their foes than more violent solutions.</p>
<p>The path to becoming an arcane trickster is a natural progression for rogues who have supplemented their talents for theft with the study of the arcane. Multiclass rogue/sorcerers and rogue/bards are the most common arcane tricksters, although other combinations are possible. Arcane tricksters are most often found in large, cosmopolitan cities where their talents for magical larceny can be most effectively put to use, prowling the streets and stealing from the unwary.</p>
<p><strong>Role:</strong> With their mastery of magic, arcane tricksters can make for even more subtle or confounding opponents than standard rogues. <em>Ranged legerdemain</em> enhances their skill as thieves, and their ability to make sneak attacks without flanking or as part of a spell can make arcane tricksters formidable damage-dealers.</p>
<p><strong>Alignment:</strong> All arcane tricksters have a penchant for mischief and thievery, and are therefore never lawful. Although they sometimes acquire their magical abilities through the studious path of wizardry, their magical aptitude more often stems from a sorcerous bloodline. As such, many arcane tricksters are of a chaotic alignment.</p>
<ClassBlock prereqs skills="Disable Device 4 ranks, Escape Artist 4 ranks, Knowledge (arcana) 4 ranks" spells={<>Ability to cast <Link to="/spell/mage_hand">mage hand</Link> and at least one arcane spell of 2nd level or higher</>} special="Sneak attack +2d6" ng n ne cg cn ce al="Any nonlawful" />
<ClassBlock noAlign acro app bluff climb diplo dis dd ea ka kd ke kg kh kl kna kno kp kr per sm soh spc stl swim hd={6} skp={4} />
<h3 id="pclass-arcane_trickster-class-features">Class Features</h3>
<ScrollContainer id="pclass-arcane_trickster--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>Ranged legerdemain</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Sneak attack +1d6</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Impromptu sneak attack 1/day</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Sneak attack +2d6</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Tricky spells 3/day</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Sneak attack +3d6</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>7th</td>
<td>+3</td>
<td>+2</td>
<td>+4</td>
<td>+4</td>
<td>Impromptu sneak attack 2/day, tricky spells 4/day</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>8th</td>
<td>+4</td>
<td>+3</td>
<td>+4</td>
<td>+4</td>
<td>Sneak attack +4d6</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>9th</td>
<td>+4</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Invisible thief, tricky spells 5/day</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>10th</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Sneak attack +5d6, surprise spells</td>
<td>+1 level of existing class</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">Arcane tricksters gain no proficiency with any weapon or armor.</td></tr></tbody></table>
<Message spellcastboost att={{"when":true,"c":"arcane trickster"}} />
<Ability id="ranged-legerdemain-su" icon={["power"]}>
<Pair single id="ranged-legerdemain-su">Ranged Legerdemain (Su)</Pair>
<Pair title="Ability">An arcane trickster can use <Link to="/skill/disable_device">Disable Device</Link> and <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> at a range of 30 feet. Working at a distance increases the normal skill check DC by 5, and an arcane trickster cannot take 10 on this check. Any object to be manipulated must weigh 5 pounds or less.</Pair>
<Pair title="Special">She can only use this ability if she has at least 1 rank in the skill being used.</Pair>
</Ability>
<Ability id="sneak-attack" icon={["power"]}>
<Pair single id="sneak-attack">Sneak Attack</Pair>
<Pair title="Ability">This is exactly like the <Link to="/ability/sneak_attack">rogue ability</Link> of the same name.</Pair>
<Pair title="At 2nd Level">The extra damage dealt is equal to +1d6.</Pair>
<Pair title="At 4th Level">The extra damage becomes +2d6.</Pair>
<Pair title="At 6th Level">The extra damage increases to +3d6.</Pair>
<Pair title="At 8th Level">The extra damage becomes +4d6.</Pair>
<Pair title="At 10th Level">The extra damage increases to +5d6.</Pair>
<Pair title="Special">If an arcane trickster gets a sneak attack bonus from another source, the bonuses on damage stack.</Pair>
</Ability>
<Ability id="impromptu-sneak-attack-ex" icon={["melee","ranged","boost"]}>
<Pair single id="impromptu-sneak-attack-ex">Impromptu Sneak Attack (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">Once per day an arcane trickster can declare one melee or ranged attack she makes to be a sneak attack (the target can be no more than 30 feet distant if the <em>impromptu sneak attack</em> is a ranged attack). The target of an <em>impromptu sneak attack</em> loses any Dexterity bonus to AC, but only against that attack.</Pair>
<Pair title="At 7th Level">She can use this ability twice a day.</Pair>
<Pair title="Special">The power can be used against any target, but creatures that are not subject to critical hits take no extra damage (though they still lose any Dexterity bonus to AC against the attack).</Pair>
</Ability>
<Ability id="tricky-spells-su" icon={["boost"]}>
<Pair single id="tricky-spells-su">Tricky Spells (Su)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability">Three times per day, an arcane trickster can cast her spells without their somatic or verbal components, as if using the <Link to="/feat/still_spell">Still Spell</Link> and <Link to="/feat/silent_spell">Silent Spell</Link> feats. Spells cast using this ability do not increase in spell level or casting time.</Pair>
<Pair title="At 7th Level">She can do this four times a day.</Pair>
<Pair title="At 9th Level">She can do this five times per day.</Pair>
<Pair title="Special">The arcane trickster decides to use this ability at the time of casting.</Pair>
</Ability>
<Ability id="invisible-thief-su" icon={["def"]}>
<Pair single id="invisible-thief-su">Invisible Thief (Su)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Usage">1 round/day per trickster level; these rounds need not be consecutive</Pair>
<Pair title="Free Action">An arcane trickster can become invisible, as if under the effects of <Link to="/spell/greater_invisibility">greater invisibility</Link>. Her caster level for this effect is equal to her total caster level.</Pair>
</Ability>
<Ability id="surprise-spells" icon={["boost"]}>
<Pair single id="surprise-spells">Surprise Spells</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">An arcane trickster can add her sneak attack damage to any spell that deals damage, if the targets are <Link to="/rule/flat_footed">flat-footed</Link>. This additional damage only applies to spells that deal hit point damage, and the additional damage is of the same type as the spell. If the spell allows a saving throw to negate or halve the damage, it also negates or halves the sneak attack damage.</Pair>
</Ability>
</>};
const _thought_thief_arcane_trickster = {title: "Thought Thief (Arcane Trickster)", jsx: <><h2 id="pclass-thought_thief_arcane_trickster-thought-thief-arcane-trickster">Thought Thief (Arcane Trickster)</h2>
<p><strong>Sources</strong> <Link to="/source/paizo_blog___hodgepodge_from_the_grand_lodge">Paizo Blog - Hodgepodge from the Grand Lodge</Link></p>
<p>A thought thief will happily rip ideas from their victim's head and their gold from their purse.</p>
<p><strong>This is an archetype of the <Link to="/pclass/arcane_trickster">Arcane Trickster</Link>.</strong> It shares the same abilities and progression of that class, with the following changes:</p>
<ClassBlock prereqs skills="Disable Device 4 ranks, Escape Artist 4 ranks, Knowledge (arcana) 4 ranks" spells={<>Ability to cast <Link to="/spell/mage_hand">mage hand</Link> and at least one psychic spell of 2nd level or higher</>} special="Sneak attack +2d6" ng n ne cg cn ce al="Any nonlawful" />
<Ability id="mental-assault-su" icon={["touch"]}>
<Pair single id="mental-assault-su">Mental Assault (Su)</Pair>
<Pair hl title="Replaces">Impromptu Sneak Attack</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Standard Action">Once per day, a thought thief can pinpoint a target's trauma and exploit weakness with a deluge of psychic power. This is a melee touch attack that deals damage equal to her sneak attack damage and grants the thought thief control of the target as <Link to="/spell/dominate_person">dominate person</Link> for a number of rounds equal to her thought thief level. A successful Will save (DC = 10 + the thought thief's level + her Charisma modifier) negates the dominate effect.</Pair>
<Pair title="At 7th Level">A thought thief can use this ability twice per day.</Pair>
<Pair title="Special">A thought thief can only use this ability against a target that is susceptible to her sneak attack, such as a target she is <Link to="/rule/flanking">flanking</Link>. This attack has no effect on creatures without an intelligence score.</Pair>
</Ability>
<Ability id="unseen-compulsion" icon={["def"]}>
<Pair single id="unseen-compulsion">Unseen Compulsion</Pair>
<Pair hl title="Replaces">Tricky Spells</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability">A thought thief can hide the effects of any spell she casts with the mind-affecting and compulsion spell descriptors. Creatures that observe her casting such a spell can attempt a <Link to="/skill/sense_motive">Sense Motive</Link> check to notice the spell (DC = 15 + the thought thief's ranks in Bluff + the thought thief's Charisma modifier). Creatures that fail their check are unaware of any effects of the thought thief's spell.</Pair>
</Ability>
</>};
const _arclord_of_nex = {title: "Arclord of Nex", jsx: <><h2 id="pclass-arclord_of_nex-arclord-of-nex">Arclord of Nex</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_prestige">Paths of Prestige pg. 6</Link></p>
<p>The Arclords of Nex trace their lineage to the personal retinue of the archmage Nex, and though the demiurge has been missing for over four millennia, the Arclords still seek to enact his will. Whenever possible, they follow in the literal footsteps of Nex by looking to the wizard-king's diary entries, workbooks, and scrolls (with such resources often being of questionable legitimacy). Seizing political power in the years immediately after his disappearance, the Arclords reinitiated hostilities with rival Geb while instituting laws and social policies derived from hoarded scraps of Nex's personal correspondence and journals. This behavior led to their ouster and exile from Nex.</p>
<p>In the centuries since, most Arclords have pursued less radical methods of carrying out Nex's will. Arclords pioneered and refined the practical application of magical constructs, conjurations, and education, founding the legendary Arcanamirium in Absalom. In Quantium, the Arclords' ancient exile is long since forgotten. The Arclords' goal is as subtle as it is simple - to make themselves and their magic (and, in a broader sense, all magic) an indispensable and irreplaceable foundation of communities and societies across the face of Golarion. In this way, they have achieved positions of influence and leadership that eluded them when they tried to seize power directly, and their voice is loud and persuasive in courts throughout the Inner Sea.</p>
<ClassBlock prereqs feats="Craft Construct,Craft Wondrous Item,Eye of the Arclord" skills="Diplomacy 5 ranks, Knowledge (arcana) 5 ranks, Knowledge (engineering) 5 ranks, Spellcraft 5 ranks" spells={<>You must be able to cast <Link to="/spell/arcane_sight">arcane sight</Link>, and have at least two spells from every school of magic scribed in your spellbook</>} special={<><em>Arcane school</em> class feature; the ability to use <em>hand of the apprentice</em> or a different arcane school power that you can use a number of times per day equal to 3 + your Intelligence modifier</>} noAlign />
<ClassBlock noAlign diplo ling sm umd hd={6} skp={2} />
<h3 id="pclass-arclord_of_nex-class-features">Class Features</h3>
<ScrollContainer id="pclass-arclord_of_nex--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>Mystic pedagogue, third eye</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Artificer's touch</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Scholiast 1</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Arcane architect</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>Improved third eye</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>Scholiast 2</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+4</td>
<td>Extradimensional extension</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+4</td>
<td>Call for aid</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Scholiast 3</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>10th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Greater third eye</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">An Arclord of Nex gains no additional weapon or armor proficiencies.</td></tr></tbody></table>
<Ability id="mystic-pedagogue-ex" icon={["boost"]}>
<Pair single id="mystic-pedagogue-ex">Mystic Pedagogue (Ex)</Pair>
<Pair title="Passive Ability">An Arclord of Nex adds a bonus equal to <Link to="/misc/half">half</Link> his class level on <Link to="/skill/spellcraft">Spellcraft</Link> checks to learn a wizard spell or craft a magical item.</Pair>
</Ability>
<Ability id="third-eye-su" icon={["boost"]}>
<Pair single id="third-eye-su">Third Eye (Su)</Pair>
<Pair title="Ability">An Arclord of Nex can use his <Link to="/feat/eye_of_the_arclord">Eye of the Arclord</Link> feat one additional time per day.</Pair>
<Pair title="Ability">While the eye is open, the Arclord can use the <Link to="/rule/aid_another_2">aid another</Link> action to grant an adjacent wizard a +1 bonus to her caster level and a +2 circumstance bonus on <Link to="/rule/concentration">concentration</Link> checks for the next wizard spell she casts before the beginning of the Arclord's next turn.</Pair>
<Pair title="At 3rd Level">He can now use the Eye 2 additional times/day.</Pair>
<Pair title="At 5th Level">He can now use the Eye 3 additional times/day.</Pair>
<Pair title="At 7th Level">He can now use the Eye 4 additional times/day.</Pair>
<Pair title="At 9th Level">He can now use the Eye 5 additional times/day.</Pair>
</Ability>
<Ability id="artificers-touch-sp" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="artificers-touch-sp">Artificer's Touch (Sp)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">An Arclord of Nex can expend one use of his <em>hand of the apprentice</em> ability<sup><InnerLink showBacklink="backlink-pclass-arclord_of_nex-fake-fn-1" id="pclass-arclord_of_nex-fake-fn-1" data-hash-target to="pclass-arclord_of_nex-fake-fn-1-target">1</InnerLink></sup> to use the <Link to="/domain/artifice">Artifice</Link> domain's <em>artificer's touch</em> power, using his caster level as his cleric level.</Pair>
</Ability>
<Ability id="artificers-touch-sp" extraClasses="subAbility" icon={["touch"]}>
<Pair single id="artificers-touch-sp" flavor="Text from the Artifice domain ability.">Artificer's Touch (Sp)</Pair>
<Pair title="Usage">3 + Wis modifier times/day</Pair>
<Pair title="Standard Action">You can cast <Link to="/spell/mending">mending</Link> at will, using your cleric level as the caster level to repair damaged objects. In addition, you can cause damage to objects and construct creatures by striking them with a melee touch attack. Objects and constructs take an amount of damage equal to 1d6 + <Link to="/misc/half">half</Link> of your cleric level. This attack bypasses an amount of damage reduction and hardness equal to your cleric level.</Pair>
</Ability>
<Ability id="scholiast-sp" icon={["power"]}>
<Pair single id="scholiast-sp" flavor="An Arclord of Nex can access the wizard school powers of another school of magic.">Scholiast (Sp)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">The Arclord of Next chooses a single arcane school spell-like ability that has a number of uses per day equal to 3 + his Intelligence modifier. Henceforth, he may use that ability (with a wizard level equal to his caster level) by expending two uses of his <em>hand of the apprentice</em> ability.<sup><InnerLink showBacklink="backlink-pclass-arclord_of_nex-fake-fn-1.2" id="pclass-arclord_of_nex-fake-fn-1.2" data-hash-target to="pclass-arclord_of_nex-fake-fn-1-target">1</InnerLink></sup></Pair>
<Pair title="At 6th Level">He can choose an additional arcane school spell-like ability to use with this ability.</Pair>
<Pair title="At 9th Level">He can choose an additional arcane school spell-like ability to use with this ability.</Pair>
<Pair title="Special">A specialist wizard needs to expend two uses of his equivalent ability if using <em>scholiast</em> for <em>hand of the apprentice,</em> but still has to expend one additional daily use (for a total of three) to use it for a power of a different school.</Pair>
</Ability>
<Ability id="arcane-architect-ex" icon={["boost"]}>
<Pair single id="arcane-architect-ex">Arcane Architect (Ex)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Ability">An Arclord of Nex can create constructs with the <Link to="/feat/craft_construct">Craft Construct</Link> feat in only half the time it would normally take.</Pair>
<Pair title="Ability">He can apply the <Link to="/feat/extend_spell">Extend Spell</Link> and/or <Link to="/feat/widen_spell">Widen Spell</Link> metamagic feats to conjuration (creation) spells he prepares, even if he doesn't possess those feats. If he does possess them, the level increase for applying Extend Spell to a conjuration (creation) spell is eliminated, and the level increase for applying Widen Spell to a conjuration (creation) spell is reduced to 2.</Pair>
</Ability>
<Ability id="improved-third-eye-sp" icon={["boost","magic"]}>
<Pair single id="improved-third-eye-sp">Improved Third Eye (Sp)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability">An Arclord can activate his Eye of the Arclord feat as a <strong className="hl">move action</strong>.</Pair>
<Pair title="Ability">An Arclord of Nex can expend two uses of his <em>hand of the apprentice</em> ability<sup><InnerLink showBacklink="backlink-pclass-arclord_of_nex-fake-fn-1.3" id="pclass-arclord_of_nex-fake-fn-1.3" data-hash-target to="pclass-arclord_of_nex-fake-fn-1-target">1</InnerLink></sup> to add the effect of <Link to="/spell/arcane_sight">arcane sight</Link> or <Link to="/spell/see_invisibility">see invisibility</Link> to the benefits of his Eye of the Arclord for 1 minute (or until the duration of the Eye ends, whichever is sooner). He can add both effects by expending four uses of this ability.</Pair>
</Ability>
<Ability id="extradimensional-extension-su" icon={["boost"]}>
<Pair single id="extradimensional-extension-su">Extradimensional Extension (Su)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Passive Ability">The duration of any spell cast by an Arclord of Nex that creates an extradimensional space (or demiplane) or moves creatures or objects through the Ethereal Plane is doubled as though affected by the Extend Spell feat, without altering the level of the spell. Applications of Extend Spell do not stack with this ability.</Pair>
</Ability>
<Ability id="call-for-aid-su" icon={["magic"]}>
<Pair single id="call-for-aid-su">Call for Aid (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Standard Action">An Arclord of Nex can sacrifice a prepared spell of 2nd level or higher to call a creature bound to him, including an animal companion, eidolon, familiar, personally controlled construct or undead creature, creature telepathically linked to him (including by <Link to="/spell/telepathic_bond">telepathic bond</Link>, <Link to="/spell/dominate_person">dominate person</Link>, or <Link to="/spell/dominate_monster">dominate monster</Link>), or an outsider bound with a <Link to="/spell/planar_binding">planar binding</Link> spell. The named creature appears adjacent to the Arclord, or in the nearest open space if all adjacent squares are occupied.</Pair>
<Pair title="Special">This ability functions like <Link to="/spell/greater_teleport">greater teleport</Link>, except the range limit is determined by the level of the sacrificed spell: short (2nd-3rd), medium (4th-5th), long (6th-7th), unlimited (same plane) (8th), or unlimited (any plane) (9th).</Pair>
</Ability>
<Ability id="greater-third-eye-sp" icon={["boost","magic"]}>
<Pair single id="greater-third-eye-sp">Greater Third Eye (Sp)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">An Arclord can activate his Eye of the Arclord as a <strong className="hl">swift action</strong>.</Pair>
<Pair title="Ability">He can expend four uses of his <em>hand of the apprentice</em> ability<sup><InnerLink showBacklink="backlink-pclass-arclord_of_nex-fake-fn-1.4" id="pclass-arclord_of_nex-fake-fn-1.4" data-hash-target to="pclass-arclord_of_nex-fake-fn-1-target">1</InnerLink></sup> while opening his third eye to gain <Link to="/spell/greater_arcane_sight">greater arcane sight</Link> or <Link to="/spell/true_seeing">true seeing</Link> until the beginning of his next turn. He gains both effects if he expends eight uses of this ability.</Pair>
</Ability>
<section data-footnotes><h3 id="pclass-arclord_of_nex-label">Footnotes</h3><ol>
<li id="pclass-arclord_of_nex-fake-fn-1-target"><p>For Arclord of Nex abilities that require you to expend a number of uses of <em>hand of the apprentice,</em> if you can't use <em>hand of the apprentice</em> you can substitute an equivalent arcane school power you can use a number of times per day equal to 3 + your Intelligence modifier. If you do, you must expend one additional use. <InnerLink aria-label="Back to reference 1" id="backlink-pclass-arclord_of_nex-fake-fn-1" data-hash-target to="pclass-arclord_of_nex-fake-fn-1">↩</InnerLink> <InnerLink aria-label="Back to reference 1" id="backlink-pclass-arclord_of_nex-fake-fn-1.2" data-hash-target to="pclass-arclord_of_nex-fake-fn-1.2">↩<sup>2</sup></InnerLink> <InnerLink aria-label="Back to reference 1" id="backlink-pclass-arclord_of_nex-fake-fn-1.3" data-hash-target to="pclass-arclord_of_nex-fake-fn-1.3">↩<sup>3</sup></InnerLink> <InnerLink aria-label="Back to reference 1" id="backlink-pclass-arclord_of_nex-fake-fn-1.4" data-hash-target to="pclass-arclord_of_nex-fake-fn-1.4">↩<sup>4</sup></InnerLink></p></li></ol></section></>};
const _argent_dramaturge = {title: "Argent Dramaturge", jsx: <><h2 id="pclass-argent_dramaturge-argent-dramaturge">Argent Dramaturge</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 172</Link></p>
<p>The city of Kintargo has a long and proud association with the arts, particularly the theater and the opera. The fascination with operatic performances is well established throughout the nation of Cheliax, yet in Kintargo the lack of direct meddling from the government or the church of Asmodeus (a luxury afforded by the city's relative distance from the Chelish heartland) allowed for performers in Kintargo to lace their works with anti-Thrune metaphors and themes of freedom and individuality that would have swiftly resulted in arrests or even executions had artists dared to perform them elsewhere in the nation.</p>
<p>It was from such traditions that Kintargan performers began to build powerful, magical performances, the most famous of which today is the "Song of Silver." The potent magic of this song has inspired some <Link to="/rule/silver_ravens">Silver Ravens</Link> to delve into the secrets and lore of magical performances. These talented performers study not only the history of the songs and plays popular among bards, but also the underlying structures and themes from which these performances derive their magical potential. Using this knowledge, these argent dramaturges subtly alter their bardic performances to make them more effective against the forces of House Thrune and Cheliax.</p>
<ClassBlock prereqs feats="Skill Focus|(Perform)" skills="Knowledge (arcana) 2 ranks, Knowledge (history) 2 ranks, Perform (sing) 6 ranks, Spellcraft 6 ranks" spells="Able to cast spells, including at least one 2nd-level spell with the language-dependent descriptor or the sonic descriptor" noAlign />
<ClassBlock noAlign bluff diplo ea fly heal intm ka kd ke kg kh kl kna kno kp kr ling per sm spc umd perfAll hd={6} skp={4} />
<h3 id="pclass-argent_dramaturge-class-features">Class Features</h3>
<ScrollContainer id="pclass-argent_dramaturge--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>Argent performance ("Song of Silver")</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Dramaturgical flourish</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Argent performance (anchoring aria)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Dramaturgical flourish</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Argent performance (60-ft. radius, breath of life)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Dramaturgical flourish</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>7th</td>
<td>+3</td>
<td>+2</td>
<td>+4</td>
<td>+4</td>
<td>Argent performance (swift)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>8th</td>
<td>+4</td>
<td>+3</td>
<td>+4</td>
<td>+4</td>
<td>Dramaturgical flourish</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>9th</td>
<td>+4</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Argent performance (righteous chord)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>10th</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Dramaturgical flourish</td>
<td>+1 level of existing class</td>
</tr>
</tbody></table></ScrollContainer>
<Ability id="argent-performance" extraClasses="hasSubs" icon={["magic","lower"]}>
<Pair single id="argent-performance">Argent Performance</Pair>
<Pair title="Ability"><p>An argent dramaturge can use <Link to="/skill/perform">Perform</Link> (sing) to create special magical effects that hinder outsiders (particularly those affected by silver, such as <Link to="/family/devil">devils</Link>) as per the <Link to="/ability/bardic_performance">bardic performance</Link> bard class feature. Starting an <em>argent performance</em> is a <strong className="hl">move action</strong>, but it can be maintained each round as a <strong className="hl">free action</strong>.</p>
<p>An <em>argent performance</em> cannot be disrupted, but ends immediately if the argent dramaturge is killed, paralyzed, stunned, knocked unconscious, or otherwise prevented from taking a free action to maintain it each round. An <em>argent performance</em> counts as a bardic performance when determining how many performances the argent dramaturge can have in effect at one time. An <em>argent performance</em> has audible components but not visual components. The save DC against an argent dramaturge's performance is equal to 10 + the argent dramaturge's level + her Charisma modifier.</p>
</Pair>
<Pair title="At 13th Level">An argent dramaturge can start an <em>argent performance</em> as a <strong className="hl">swift action</strong> if she chooses.</Pair>
<Pair title="Special"><p>She can use this ability for 2 rounds per day for each argent dramaturge level she has, and can use rounds of bardic performance gained from bard levels to perform <em>argent performances</em> and vice-versa.</p>
<p>The performance abilities that an argent dramaturge gains are noted below.</p>
</Pair>
</Ability>
<Ability id="song-of-silver-su" extraClasses="subAbility" icon={["aura","boost","protect","magic"]}>
<Pair single id="song-of-silver-su">Song of Silver (Su)</Pair>
<Pair title="Info">The recovery of the lost lyrics and melody of the famed "Song of Silver" aided the Silver Ravens immeasurably in their fight against the Chelish tyrant Barzillai Thrune. While the true "Song of Silver" must be performed in the Kintargo Opera House by a skilled performer, argent dramaturges have learned to create a lesser version of the "Song of Silver" that can take effect when performed in any location.</Pair>
<Pair title="Ability">When the argent dramaturge uses her <em>argent performance</em> to create the "Song of Silver," all weapons (both natural and manufactured) within a 30-foot radius of the argent dramaturge are treated as if they were silver for the purpose of overcoming damage reduction, and a number of targets equal to the argent dramaturge's Charisma modifier (minimum 1 target) become immune to fear effects and gain a +4 sacred bonus on saving throws against charm and compulsion effects.</Pair>
<Pair title="At 5th Level"><p>Once per day as an <strong className="hl">immediate action</strong>, an argent dramaturge can grant a single ally who is currently benefiting from the saving throw bonus from the "Song of Silver" the effects of a <Link to="/spell/breath_of_life">breath of life</Link> spell (CL = the argent dramaturge's character level). Granting this effect immediately ends the "Song of Silver" performance, and the argent dramaturge must wait 3 rounds before activating a new "Song of Silver" (but she can activate other argent or bardic performances in the meantime).</p>
<p>In addition, the "Song of Silver" now affects a 60-foot-radius area around the argent dramaturge.</p>
</Pair>
</Ability>
<Ability id="anchoring-aria-su" extraClasses="subAbility" icon={["aura","lower"]}>
<Pair single id="anchoring-aria-su">Anchoring Aria (Su)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability"><p>The argent dramaturge can use her knowledge of the magical melodies woven into the Song of Silver to block the dimensional travel of fiends. As long as she maintains the aria, any evil outsider that attempts to use spells or spell-like abilities of the teleportation subschool within a 30-foot radius of the argent dramaturge must succeed at a caster level check (DC = 11 + her character level) or else the spell or spell-like ability fails.</p>
<p>An evil outsider that uses a teleportation effect to appear within this 30-foot-radius area or that is summoned into this area must succeed at a Will saving throw or it is <Link to="/misc/staggered">staggered</Link> for 1 round.</p>
</Pair>
<Pair title="At 5th Level">This <em>argent performance</em> affects a 60-foot-radius area around the argent dramaturge.</Pair>
</Ability>
<Ability id="righteous-chord-sp" extraClasses="subAbility" icon={["magic","lower"]}>
<Pair single id="righteous-chord-sp">Righteous Chord (Sp)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Standard Action"><p>By spending 2 rounds of argent or bardic performance, the argent dramaturge can affect a single evil outsider within 60 feet as per the spell <Link to="/spell/banishment">banishment</Link>, treating her character level as her caster level.</p>
<p>As a <strong className="hl">free action</strong>, the argent dramaturge can attempt a Perform check with a DC equal to 10 + the HD of the targeted outsider. If successful, she is treated as having presented the targeted outsider with one object or substance the target fears or hates for the purpose of determining the effects of the <em>banishment</em> spell.</p>
</Pair>
<Pair title="Special">Activating this <em>argent performance</em> does not end a currently active argent or bardic performance.</Pair>
</Ability>
<Ability id="dramaturgical-flourish-su" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="dramaturgical-flourish-su">Dramaturgical Flourish (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">An argent dramaturge's studies into the history and structure of stories grant her access to secret performances, allowing her to select an option from the list of <em>dramaturgical flourishes</em> below.</Pair>
<Pair title="At 4th Level">She can select a 2nd <em>dramaturgical flourish.</em></Pair>
<Pair title="At 6th Level">She can select her 3rd <em>dramaturgical flourish.</em></Pair>
<Pair title="At 8th Level">She can select a 4th <em>dramaturgical flourish.</em></Pair>
<Pair title="At 10th Level">She can select her 5th <em>dramaturgical flourish.</em></Pair>
<Pair title="Special">Unless otherwise noted, an argent dramaturge cannot select a <em>dramaturgical flourish</em> more than once.</Pair>
</Ability>
<Ability id="heartening-song" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="heartening-song">Heartening Song</Pair>
<Pair title="Prerequisites">The <Link to="/performance/countersong">countersong</Link> bardic performance</Pair>
<Pair title="Ability">An argent dramaturge's <em>countersong</em> functions against mind-affecting effects that rely on negative emotions (such as <Link to="/spell/crushing_despair">crushing despair</Link>, <Link to="/spell/rage">rage</Link>, or fear effects) as well as sonic and language-dependent effects.</Pair>
</Ability>
<Ability id="masterpiece" extraClasses="subAbility" icon={["power"]}>
<Pair single id="masterpiece">Masterpiece</Pair>
<Pair title="Ability">The argent dramaturge gains a <Link to="/ability/bardic_masterpieces">bardic masterpiece</Link> without needing to sacrifice a feat or spell known. She must still meet the prerequisites of the <em>masterpiece.</em></Pair>
<Pair title="Special">An argent dramaturge can take this flourish more than once, but must select a new <em>bardic masterpiece</em> each time she does so.</Pair>
</Ability>
<Ability id="reactive-performance" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="reactive-performance">Reactive Performance</Pair>
<Pair title="Prerequisites"><Link to="/performance/countersong">Countersong</Link> and <Link to="/performance/distraction">distraction</Link> bardic performances</Pair>
<Pair title="Ability">The argent dramaturge can activate her <em>countersong</em> or <em>distraction</em> bardic performance as an <strong className="hl">immediate action</strong>. When she does so, she must expend 2 rounds of bardic performance rather than 1.</Pair>
</Ability>
<Ability id="sudden-competence" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="sudden-competence">Sudden Competence</Pair>
<Pair title="Prerequisites"><Link to="/performance/inspire_competence">Inspire competence</Link> bardic performance</Pair>
<Pair title="Immediate Action">An argent dramaturge can activate her <em>inspire competence</em> bardic performance by spending 2 rounds of bardic performance. She can even use this ability after an ally has failed a skill check. If the check would have been successful with the <em>inspire competence</em> bonus, the character attempting the check instead succeeds at that check.</Pair>
</Ability>
<Ability id="ultimate-courage" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="ultimate-courage">Ultimate Courage</Pair>
<Pair title="Prerequisites"><Link to="/performance/inspire_courage">Inspire courage</Link> bardic performance</Pair>
<Pair title="Ability">Allies who are affected by the argent dramaturge's <em>inspire courage</em> bardic performance gain double the normal morale bonuses on saving throws against fear and charm effects.</Pair>
</Ability>
</>};
const _asavir = {title: "Asavir", jsx: <><h2 id="pclass-asavir-asavir">Asavir</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 10</Link></p>
<p>The fighting style of asavirs originated among the Althameri tribespeople. Most tribal holds have only a single asavir, who leads infantry in defending the hold and distracting invaders while the tribe's light cavalry sweep around behind invading forces. An asavir's bond with her genie-blessed mount is even closer than the partnership most Al-Zabriti share with their horses, and her human compatriots fight with extra ferocity, knowing that they have a tireless protector. Asavirs sometimes leave their tribe to become mercenaries or adventurers, and it is from such asavirs that the techniques of this prestige class are usually spread to those outside of Al-Zabrit (much to traditionalists' chagrin). As members of the devoutly Sarenite tribes of Al-Zabrit, asavirs tend toward nonevil alignments. Asavirs outside the region exhibit a wide range of alignments, though those with chaotic alignments generally find that the discipline of the Imperial Forces discourages them from making a career of military service. Given the importance of family and tribal affiliations to Al-Zabriti identity, asavirs who are exiled from their tribes might slide into evil alignments out of despondence or resentment.</p>
<ClassBlock prereqs bab={4} feats="Mounted Combat" skills="Handle Animal 5 ranks, Ride 5 ranks" noAlign />
<ClassBlock noAlign bluff craft ha intm kna kr per ride sm sur hd={10} skp={4} />
<h3 id="pclass-asavir-class-features">Class Features</h3>
<ScrollContainer id="pclass-asavir--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+1</td>
<td>+0</td>
<td>+1</td>
<td>Camaraderie +1, equine bond</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Shaitan's blessing +2, thunderous charge (5 ft.)</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>Aura of courage, flank breaker</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>Djinni's blessing (10 ft.), controlled charge</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>Camaraderie +2</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>Marid's blessing, thunderous charge (10 ft.), trampling gallop</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+4</td>
<td>+2</td>
<td>+4</td>
<td>All eyes on me</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+4</td>
<td>+3</td>
<td>+4</td>
<td>Djinni's blessing (20 ft.), efreeti's blessing</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>Camaraderie +3, inspiring leader, Shaitan's blessing +4</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>Janni's blessing, thunderous charge (20 ft.)</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><th scope="row" rowSpan={2}>Weapons</th><td colSpan={2}>All <Link to="/main/equipment_weapons_simple">simple weapons</Link></td></tr><tr><td colSpan={2}>All <Link to="/main/equipment_weapons_martial">martial weapons</Link></td></tr><tr><th>Armor?</th><td colSpan={2}>Light, Medium, and Heavy armors</td></tr><tr><th className="sw">Shields?</th><td colSpan={2} className="se">Yes, except tower shields</td></tr></tbody></table>
<Ability id="camaraderie-ex" icon={["boost"]}>
<Pair single id="camaraderie-ex" flavor="An asavir is skilled at forging those who battle by her side into a loyal and well-coordinated team and exhorting them to fight bravely.">Camaraderie (Ex)</Pair>
<Pair title="Ability">As long as the asavir can speak aloud, the bonus she grants to any allies within 30 feet when she takes the <Link to="/rule/aid_another_2">aid another</Link> action in combat increases by 1.</Pair>
<Pair title="At 5th Level">The bonus instead increases by 2.</Pair>
<Pair title="At 9th Level">It instead increases by 3.</Pair>
<Pair title="Special">These bonuses do not stack with other abilities that enhance the aid another action.</Pair>
</Ability>
<Ability id="equine-bond-ex" icon={["power"]}>
<Pair single id="equine-bond-ex">Equine Bond (Ex)</Pair>
<Pair title="Ability"><p>An asavir gains a horse as a loyal steed. This mount functions as a druid's <Link to="/sidekick/animal_companion">animal companion</Link>, using the asavir's level + 2 as her effective druid level (for example, at 3rd level, the asavir's mount functions as a 5th-level druid's animal companion).</p>
<p>The companion must be a <Link to="/companion/horse">horse</Link> or <Link to="/companion/pony">pony</Link>, though the GM might approve other equine animals as suitable mounts (especially in the case of unusually large or small asavirs).</p>
</Pair>
<Pair title="Special"><p>If the asavir has a horse companion from another class that grants a similar ability (such as cavalier, druid, or ranger), her asavir levels stack with levels from one of these other classes (her choice) for the purposes of determining her mount's statistics and abilities - she does not gain a second companion for having this ability from a different class. Her total effective druid level for determining her mount's statistics can never exceed her total character level.</p>
<p>An asavir doesn't take an armor check penalty on <Link to="/skill/ride">Ride</Link> checks while riding her mount, and her mount is always considered <Link to="/rule/combat_trained">combat trained</Link> and begins play with <Link to="/feat/light_armor_proficiency">Light Armor Proficiency</Link> as a bonus feat.</p>
</Pair>
</Ability>
<Ability id="shaitans-blessing-su" icon={["def"]}>
<Pair single id="shaitans-blessing-su" flavor={<>Her mount receives the <em>blessing of the shaitans.</em></>}>Shaitan's Blessing (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">Her mount receives a +2 racial bonus on saving throws against all mind-affecting and fear effects.</Pair>
<Pair title="At 9th Level">This bonus increases to +4.</Pair>
</Ability>
<Ability id="thunderous-charge-su" icon={["melee","aura"]}>
<Pair single id="thunderous-charge-su">Thunderous Charge (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Usage">1 time/day per asavir level</Pair>
<Pair title="Full-Round Action">An asavir and her mount can make a charge that causes the ground to shake. This works as a normal <Link to="/rule/charge">charge</Link>, except the asavir's mount can move only up to its move speed (not double its move speed, as in a normal charge). Creatures within a 5-foot radius of the charge's ending point must succeed at a Reflex save (DC = 10 + the asavir's class level + the mount's Strength modifier) or fall <Link to="/rule/prone">prone</Link>.</Pair>
<Pair title="At 6th Level">The radius of <em>thunderous charge</em> increases to 10 feet.</Pair>
<Pair title="At 10th Level">It increases to 20 feet.</Pair>
<Pair title="Special"><p>For every asavir level above 2nd the character has, she can exclude one creature from the effects of her <em>thunderous charge</em> (one creature at 3rd level, up to a maximum of eight creatures at 10th level).</p>
<p>The asavir can resolve her attack at the end of her charge either before or after determining which creatures fall prone.</p>
</Pair>
</Ability>
<Ability id="aura-of-courage-su" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="aura-of-courage-su">Aura of Courage (Su)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">An asavir gains an <em>aura of courage</em> like that of a 3rd-level <Link to="/class/paladin">paladin</Link>.</Pair>
</Ability>
<Ability id="aura-of-courage-su" extraClasses="subAbility" icon={["def","aura","protect"]}>
<Pair single id="aura-of-courage-su" flavor="Text from the paladin clas ability.">Aura of Courage (Su)</Pair>
<Pair title="Passive Ability">You are immune to fear (magical or otherwise). Each ally <Link to="/misc/emanation">within 10 feet of you</Link> gains a +4 morale bonus on saving throws against fear effects. This ability functions only while you are conscious, not if you're unconscious or dead.</Pair>
</Ability>
<Ability id="flank-breaker-ex" icon={["lower"]}>
<Pair single id="flank-breaker-ex">Flank Breaker (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Swift Action">If an asavir successfully damages a foe that is <Link to="/rule/flanking">flanking</Link> an ally, she can attempt a special combat maneuver check against the target's CMD . If she succeeds, that foe is unable to flank with any creature for 1 round.</Pair>
</Ability>
<Ability id="controlled-charge-ex" icon={["boost","def"]}>
<Pair single id="controlled-charge-ex" flavor="An asavir learns to attack with greater accuracy from the back of a charging mount.">Controlled Charge (Ex)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Passive Ability">The aasavir gains a +4 bonus on melee attacks on a charge while mounted (instead of the normal +2) and does not take a penalty to her AC after making a charge attack while mounted.</Pair>
</Ability>
<Ability id="djinnis-blessing-su" icon={["boost"]}>
<Pair single id="djinnis-blessing-su" flavor={<>Her mount receives the <em>blessing of the djinn,</em> making it swift and tireless.</>}>Djinni's Blessing (Su)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Passive Ability">The mount's speed increases by 10 feet, it doesn't take movement penalties from wearing <Link to="/eq-armor/barding">barding</Link>, and it can carry a second rider without penalties.</Pair>
<Pair title="At 8th Level">Her mount's speed increases by an additional 10 feet.</Pair>
</Ability>
<Ability id="marids-blessing-su" icon={["boost","def"]}>
<Pair single id="marids-blessing-su" flavor={<>An asavir's mount receives the <em>blessing of the marids,</em> making it an agile partner with a flowing pace.</>}>Marid's Blessing (Su)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Passive Ability">Anyone riding the mount does not need to attempt <Link to="/rule/concentration">concentration</Link> checks normally required because of the mount's movement. The mount gains a +2 racial bonus on Reflex saves.</Pair>
</Ability>
<Ability id="trampling-gallop-ex" icon={["power"]}>
<Pair single id="trampling-gallop-ex">Trampling Gallop (Ex)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Ability">An asavir's mount gains the <Link to="/umr/trample">trample</Link> universal monster ability, but only when commanded by the asavir as a <strong className="hl">full-round action</strong>. Damage dealt by the trample is equal to that of the horse's hoof attack plus 1&frac12; times its Strength modifier.</Pair>
</Ability>
<Ability id="all-eyes-on-me-su" icon={["aura","lower"]}>
<Pair single id="all-eyes-on-me-su">All Eyes on Me (Su)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Swift Action">Three times per day, an asavir can call out a challenge. Each opponent within 30 feet must succeed at a Will save (DC = 10 + the asavir's character level + the asavir's Charisma bonus) or be distracted by the display until the beginning of the asavir's next turn. Any creature that fails is considered to be <Link to="/rule/flat_footed">flat-footed</Link> and takes a -2 penalty to AC against attacks from the asavir's allies.</Pair>
<Pair title="Special">This is a mind-affecting, visual effect.</Pair>
</Ability>
<Ability id="efreetis-blessing-su" icon={["def","boost"]}>
<Pair single id="efreetis-blessing-su" flavor={<>Her mount receives the <em>blessing of the efreet.</em></>}>Efreeti's Blessing (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability">The mount gains fire <Link to="/umr/resistance">resistance</Link> 5. It also deals an additional 1d6 points of fire damage with its hoof attacks.</Pair>
</Ability>
<Ability id="inspiring-leader-su" icon={["aura","boost"]}>
<Pair single id="inspiring-leader-su">Inspiring Leader (Su)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Usage">Three times a day</Pair>
<Pair title="Move-Equivalent Action">An asavir can call out encouragement to her allies, bolstering their courage. Allies within 60 feet of the asavir who can hear her receive a morale bonus equal to the asavir's Charisma bonus on attack and damage rolls with weapons for 1 round.</Pair>
<Pair title="Special">This is a mind-affecting, language-dependent effect.</Pair>
</Ability>
<Ability id="jannis-blessing-su" icon={["roll","def"]}>
<Pair single id="jannis-blessing-su">Janni's Blessing (Su)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">When an asavir rolls a d20 to resolve an attack, saving throw, or skill check, she can roll twice and choose the better result. The asavir can use this ability once per day for herself and once per day for her mount.</Pair>
<Pair title="Passive Ability">Both the asavir and her mount gain a +1 luck bonus on all saving throws.</Pair>
</Ability>
</>};
const _ashavic_dancer = {title: "Ashavic Dancer", jsx: <><h2 id="pclass-ashavic_dancer-ashavic-dancer">Ashavic Dancer</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_the_righteous">Paths of the Righteous pg. 4</Link></p>
<p>Worshiped throughout the Inner Sea region, but particularly along Varisia's Lost Coast, the empyreal lord Ashava inspires her followers to leave the safety of cities and caravans to venture into the dark places of the world, where lonely souls are often set adrift from their natural course on the River of Souls. Using the light of the moon and mesmerizing performances, Ashavic dancers hope to rescue these lost souls from their eternal torment.</p>
<ClassBlock prereqs feats="Ghost Whisperer" skills="Knowledge (religion) 3 ranks, Perform (dance) 6 ranks" deity="Ashava" spells="Able to cast 2nd-level spells" ng cg al="Neutral good or chaotic good" />
<ClassBlock noAlign acro diplo fly kp kr per sm spc sur perfDance hd={8} skp={4} />
<h3 id="pclass-ashavic_dancer-class-features">Class Features</h3>
<ScrollContainer id="pclass-ashavic_dancer--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>Ashavic performance (move action), deathwaking dance</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Ashavic rites, peerless dancer</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Untethering steps</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Ghostly grace (self)</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Peerless dancer (first skill)</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Soothing performance</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+2</td>
<td>+4</td>
<td>+4</td>
<td>Ashavic performance (swift action), exorcist's waltz</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+3</td>
<td>+4</td>
<td>+4</td>
<td>Peerless dancer (second skill)</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Ghostly grace (allies)</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Peerless dancer (third skill), true spark's guidance</td>
<td>+1 level of existing spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<Ability id="ashavic-performance-su" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="ashavic-performance-su">Ashavic Performance (Su)</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Ability"><p>An Ashavic dancer can use <Link to="/skill/perform">Perform</Link> (dance) to create magical effects, as per the <Link to="/ability/bardic_performance">bardic performance</Link> bard class feature, for a number of rounds per day equal to twice his Ashavic dancer level. He can also use rounds of bardic performance gained from bard levels to perform <em>Ashavic performances,</em> and vice versa.</p>
<p>Starting an <em>Ashavic performance</em> is a <strong className="hl">move action</strong>, but it can be maintained each round as a <strong className="hl">free action</strong>. If the Ashavic dancer has <em>bardic performance,</em> he can also start bardic performances as a move action instead of a standard action even if he does not have sufficient bard levels to do so.</p>
<p>The performance cannot be disrupted, but ends immediately if the dancer is killed, paralyzed, stunned, knocked unconscious, or otherwise prevented from taking a free action to maintain it each round. The performance counts as a bardic performance for the purpose of determining how many performances the dancer can have in effect at one time. The performance has visual components but not audible components.</p>
</Pair>
<Pair title="At 7th Level">An Ashavic dancer can start an <em>Ashavic performance</em> or a bardic performance as a <strong className="hl">swift action</strong>.</Pair>
<Pair title="Special"><p>The save DC against an Ashavic dancer's performance is equal to 10 + the Ashavic dancer's class level + his Charisma modifier.</p>
<p>The performance abilities that an Ashavic dancer gains are noted below.</p>
</Pair>
</Ability>
<Ability id="deathwaking-dance-su" extraClasses="subAbility" icon={["aura","lower"]}>
<Pair single id="deathwaking-dance-su" flavor="An Ashavic dancer can unravel undead and haunts.">Deathwaking Dance (Su)</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Ability">When he starts the performance and each round he maintains it, all haunts and undead creatures within 30 feet take positive energy damage equal to 1d6 + the Ashavic dancer's Charisma modifier. A successful Will save negates this damage.</Pair>
</Ability>
<Ability id="untethering-steps-su" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="untethering-steps-su">Untethering Steps (Su)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">An Ashavic dancer can use his performance to hinder a number of undead creatures within 30 feet to which the dancer has line of sight. Each round he maintains the performance, the Ashavic dancer attempts a Perform (dance) skill check and compares the result to all of the targets' CMD scores. Any target whose CMD is equaled or exceeded by the result of the Perform (dance) check becomes <Link to="/misc/sickened">sickened</Link> by the dancer's movements for 1 round. Any target with a CMD that is exceeded by 10 or more also becomes <Link to="/misc/staggered">staggered</Link> for 1 round.</Pair>
<Pair title="At 3rd Level">He can only target one undead creature.</Pair>
<Pair title="At 5th Level">He can now target 2 undead creatures at once.</Pair>
<Pair title="At 7th Level">He can now target 3 undead creatures at once.</Pair>
<Pair title="At 9th Level">He can now target 4 undead creatures at once.</Pair>
</Ability>
<Ability id="soothing-performance-su" extraClasses="subAbility" icon={["power"]}>
<Pair single id="soothing-performance-su">Soothing Performance (Su)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Ability">An Ashavic dancer gains the <Link to="/performance/soothing_performance">soothing performance</Link> bardic performance.</Pair>
</Ability>
<Ability id="exorcists-waltz-su" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="exorcists-waltz-su" flavor={<>An Ashavic dancer can use his <em>Ashavic performance</em> to attempt to end an ongoing compulsion or possession effect.</>}>Exorcist's Waltz (Su)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Ability">Using this ability requires 4 rounds of consecutive performance, and the target must be able to see the dancer perform and be within 30 feet. If the target is possessed, the target gains a new saving throw to end the possession effect; otherwise, this functions as <Link to="/spell/break_enchantment">break enchantment</Link>, using the Ashavic dancer's caster level for the effect. Any possessing entity cast out in this manner cannot attempt to possess that target again for 24 hours.</Pair>
</Ability>
<Ability id="true-sparks-guidance-su" extraClasses="subAbility" icon={["aura","lower"]}>
<Pair single id="true-sparks-guidance-su" flavor="An Ashavic dancer can lure the dead back into their graves.">True Spark's Guidance (Su)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability"><p>He can target one undead creature within 60 feet each round he maintains this performance - the targeted undead can resist the effects with a successful Will save. If the creature first became undead within the affected area, or if an open grave under the effects of <Link to="/spell/hallow">hallow</Link> or <Link to="/spell/consecrate">consecrate</Link> is in the area, the undead takes a -4 penalty on this saving throw.</p>
<p>On a successful saving throw, the target's speed is halved for 1 round (this includes all forms of movement such as fly or swim). If the undead fails its save, it immediately takes 10 points of damage per class level of the Ashavic dancer and is <Link to="/misc/staggered">staggered</Link> for 1 round, and it takes a -4 penalty on future saving throws against this performance for 24 hours.</p>
</Pair>
</Ability>
<Ability id="ashavic-rites-su" icon={["boost","lower"]}>
<Pair single id="ashavic-rites-su">Ashavic Rites (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">An Ashavic dancer's mind-affecting <em>Ashavic performances</em> overcome an undead creature's immunity to mind-affecting effects, even if the undead is mindless.</Pair>
<Pair title="Ability">While maintaining any Ashavic or bardic performance, he can spend 1 additional round of the performance when he casts a mind-affecting spell to allow that spell to overcome an undead creature's immunity to mind-affecting effects as well.</Pair>
</Ability>
<Ability id="peerless-dancer-ex" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="peerless-dancer-ex">Peerless Dancer (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">An Ashavic dancer gains <em>versatile performance,</em> as per the <Link to="/class/bard">bard</Link> class feature. He must choose Perform (dance) as his Perform skill with this ability.</Pair>
<Pair title="At 6th Level">An Ashavic dancer chooses one of the following skills and adds it to the list of skills that are associated with Perform (dance) for the purpose of versatile performance: <Link to="/skill/bluff">Bluff</Link>, <Link to="/skill/diplomacy">Diplomacy</Link>, <Link to="/skill/intimidate">Intimidate</Link>, or <Link to="/skill/sense_motive">Sense Motive</Link></Pair>
<Pair title="At 8th Level">He chooses a second skill from that list.</Pair>
<Pair title="At 10th Level">He chooses a third skill from that list.</Pair>
<Pair title="Special">If he had versatile performance in Perform (dance) before adding his first level in this prestige class, he gains <Link to="/feat/skill_focus">Skill Focus</Link> (Perform [dance]) as a bonus feat instead.</Pair>
</Ability>
<Ability id="versatile-performance-ex" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="versatile-performance-ex" flavor="Relevant text from the bard class ability.">Versatile Performance (Ex)</Pair>
<Pair title="Choice"><p>You can choose one type of Perform skill, using your bonus in that skill in place of your bonus in associated skills. When substituting in this way, you use your total Perform skill bonus, including class skill bonus, in place of its associated skill's bonus, whether or not you have ranks in that skill or if it is a class skill.</p>
<p>Perform (dance) can replace <Link to="/skill/acrobatics">Acrobatics</Link> and <Link to="/skill/fly">Fly</Link> checks.</p>
</Pair>
</Ability>
<Ability id="ghostly-grace-su" icon={["boost","aura"]}>
<Pair single id="ghostly-grace-su">Ghostly Grace (Su)</Pair>
<Pair title="At 4th Level">During an Ashavic dancer's <em>Ashavic performance,</em> all weapon attacks he makes are treated as if they had the <Link to="/magic-enh/ghost_touch">ghost touch</Link> weapon special ability, and his spells have their full effect against incorporeal creatures, as per the <Link to="/feat/ectoplasmic_spell">Ectoplasmic Spell</Link> feat.</Pair>
<Pair title="At 9th Level">Allies within 30 feet also receive these benefits during his <em>Ashavic performance.</em></Pair>
</Ability>
</>};
const _aspis_agent = {title: "Aspis Agent", jsx: <><h2 id="pclass-aspis_agent-aspis-agent">Aspis Agent</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 30</Link>, <Link to="/source/paths_of_prestige">Paths of Prestige pg. 8</Link></p>
<p>The <Link to="/rule/aspis_consortium">Aspis Consortium</Link> employs many unscrupulous individuals in its ongoing plots to achieve wealth and dominion throughout the Inner Sea region. Aspis agents are the Consortium's chief instruments in this endeavor: public ambassadors who put a pleasant and disarming face forward while diverting attention from the company's true interests and activities.</p>
<p>Aspis agents research ancient lore to discover long-lost treasures; then they organize expeditions to recover them for their leaders (usually higher-ranking Aspis agents). Their careful study of the traps and hazards of ancient ruins helps agents evade danger while leaving such threats intact for competing treasure hunters to face.</p>
<ClassBlock prereqs skills="Appraise 5 ranks, Bluff 5 ranks, Craft (traps) 5 ranks, Disable Device 5 ranks, Intimidate 5 ranks, Knowledge (history) 5 ranks, Perception 5 ranks" special={<>Proficiency with the <Link to="/eq-weapon/whip">whip</Link>, as well as either the <Link to="/ability/trap_sense">trap sense</Link> class feature or the ability to cast <Link to="/spell/detect_secret_doors">detect secret doors</Link></>} noAlign />
<ClassBlock noAlign bluff dis ka kh sm soh umd hd={8} skp={4} />
<h3 id="pclass-aspis_agent-class-features">Class Features</h3>
<ScrollContainer id="pclass-aspis_agent--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>Trap sense +1, trapfinding</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Agency secrets, mask alignment</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Ambush trap, sneak attack +1d6</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Agency secrets, trap sense +2</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Crucial taunt</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Agency secrets, sneak attack +2d6</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+2</td>
<td>+4</td>
<td>+2</td>
<td>improved trap sense, trap sense +3</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+3</td>
<td>+4</td>
<td>+3</td>
<td>Agency secrets, remote activation</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Sneak attack +3d6</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Agency secrets, trap sense +4</td>
</tr>
</tbody></table></ScrollContainer>
<Ability id="trap-sense-ex" icon={["def"]}>
<Pair single id="trap-sense-ex">Trap Sense (Ex)</Pair>
<Pair title="Passive Ability">An Aspis agent gains a +1 bonus to her AC and on Reflex saves to avoid traps.</Pair>
<Pair title="At 4th Level">This bonus becomes +2.</Pair>
<Pair title="At 7th Level">This bonus increases to +3.</Pair>
<Pair title="At 10th Level">This bonus becomes +4.</Pair>
<Pair title="Special">This ability stacks with any trap sense bonuses that are gained from other classes.</Pair>
</Ability>
<Ability id="trapfinding-ex" icon={["boost"]}>
<Pair single id="trapfinding-ex">Trapfinding (Ex)</Pair>
<Pair title="Ability">This ability functions as per the <Link to="/ability/trapfinding">rogue class feature</Link>. Levels in Aspis agent stack with levels from any other class that grants this ability for the purposes of determining an Aspis agent's total trapfinding bonus.</Pair>
</Ability>
<Ability id="agency-secrets" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="agency-secrets">Agency Secrets</Pair>
<Pair title="At 2nd Level">An Aspis agent gains one of the following <em>agency secrets.</em></Pair>
<Pair title="At 4th Level">The Aspis agent selects a 2nd <em>agency secret.</em></Pair>
<Pair title="At 6th Level">The Aspis agent picks a 3rd <em>agency secret.</em></Pair>
<Pair title="At 8th Level">The Aspis agent chooses a 4th <em>agency secret.</em></Pair>
<Pair title="At 10th Level">The Aspis agent selects a 5th <em>agency secret.</em></Pair>
<Pair title="Special">An Aspis agent can't select an individual <em>agency secret</em> more than once (unless otherwise stated in the secret's text).</Pair>
</Ability>
<Ability id="bluster-ex" extraClasses="subAbility" icon={["boost","def"]}>
<Pair single id="bluster-ex">Bluster (Ex)</Pair>
<Pair title="Passive Ability">The Aspis agent takes no penalty on <Link to="/skill/intimidate">Intimidate</Link> checks against larger creatures, and larger creatures gain no bonus on Intimidate checks against her.</Pair>
</Ability>
<Ability id="bonus-feat" extraClasses="subAbility" icon={["power"]}>
<Pair single id="bonus-feat">Bonus Feat</Pair>
<Pair title="Ability">The Aspis agent can choose one of the following as a bonus feat: <Link to="/feat/advanced_ranger_trap">Advanced Ranger Trap</Link>, <Link to="/feat/antagonize">Antagonize</Link>, <Link to="/feat/combat_expertise">Combat Expertise</Link>, <Link to="/feat/enforcer">Enforcer</Link>, <Link to="/feat/greater_dirty_trick">Greater Dirty Trick</Link>, <Link to="/feat/improved_dirty_trick">Improved Dirty Trick</Link>, <Link to="/feat/improved_whip_mastery">Improved Whip Mastery</Link>, <Link to="/feat/intimidating_prowess">Intimidating Prowess</Link>, <Link to="/feat/learn_ranger_trap">Learn Ranger Trap</Link>, <Link to="/feat/skill_focus">Skill Focus</Link> (Intimidate), or <Link to="/feat/whip_mastery">Whip Mastery</Link>. She must meet the prerequisites of the selected bonus feat.</Pair>
<Pair title="Special">An Aspis agent can select this <em>agency secret</em> twice.</Pair>
</Ability>
<Ability id="conceal-thoughts-su" extraClasses="subAbility" icon={["def"]}>
<Pair single id="conceal-thoughts-su">Conceal Thoughts (Su)</Pair>
<Pair title="Ability">The Aspis agent who is targeted with <Link to="/spell/detect_thoughts">detect thoughts</Link> or a similar effect can choose what thoughts are actually detected, while her true thoughts remain private. This does not affect mind-affecting effects other than thought-reading.</Pair>
</Ability>
<Ability id="exotic-performance" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="exotic-performance">Exotic Performance</Pair>
<Pair title="Ability">The Aspis agent with the <em>bardic performance</em> or the <em>versatile performance</em> class feature increases her effective bard level by 1 for all effects related to performances, including learning new types of performances and increasing the effects of her performances.</Pair>
</Ability>
<Ability id="hidden-stash-exsp" extraClasses="subAbility" icon={["def","magic"]}>
<Pair single id="hidden-stash-exsp">Hidden Stash (Ex/Sp)</Pair>
<Pair title="Passive Ability">The Aspis agent gains a bonus equal to her class level on <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> checks to hide small objects on her person.</Pair>
<Pair title="Ability">Once per day she can hide the magical properties of one item as per <Link to="/spell/magic_aura">magic aura</Link>.</Pair>
</Ability>
<Ability id="master-caster" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="master-caster">Master Caster</Pair>
<Pair title="Ability">The Aspis agent who can cast spells as a bard, inquisitor, or mesmerist increases her caster level for that class by 1. She does not gain other benefits of that class other than spells per day, spells known, and an increased caster level. If the agent has levels in more than one of these classes, she must choose which class to apply this increase to when she takes this <em>agency secret.</em></Pair>
<Pair title="Special">An Aspis agent can select this <em>agency secret</em> twice.</Pair>
</Ability>
<Ability id="rogue-talent" extraClasses="subAbility" icon={["power"]}>
<Pair single id="rogue-talent">Rogue Talent</Pair>
<Pair title="Ability">The Aspis agent can select one <Link to="/ability/rogue_talent">rogue talent</Link> for which she qualifies. Her Aspis agent levels stack with class levels for any rogue talents she has with level-dependent effects, whether they were gained from this prestige class or another class.</Pair>
<Pair title="Special">An Aspis agent with at least 1 level in a class that grants access to rogue talents can select this <em>agency secret</em> twice.</Pair>
</Ability>
<Ability id="shrunken-smuggle-sp" extraClasses="subAbility" icon={["magic"]}>
<Pair single id="shrunken-smuggle-sp">Shrunken Smuggle (Sp)</Pair>
<Pair title="Ability">The Aspis agent can cast <Link to="/spell/shrink_item">shrink item</Link> once per day as a spell-like ability, using her class level as her caster level. In addition, while the item is shrunken, it is also affected as per <Link to="/spell/nondetection">nondetection</Link>. This effect ends when the item returns to its proper size.</Pair>
</Ability>
<Ability id="vigilante-agent-ex" extraClasses="subAbility" icon={["power"]}>
<Pair single id="vigilante-agent-ex">Vigilante Agent (Ex)</Pair>
<Pair title="Prerequisites">At least 1 <Link to="/class/vigilante">vigilante</Link> level</Pair>
<Pair title="Ability">The Aspis agent can select one <Link to="/ability/social_talents">social talent</Link> for which she qualifies. If she can gain <Link to="/ability/vigilante_talents">vigilante talents</Link> from her vigilante class levels, she can instead select one vigilante talent for which she qualifies. Her Aspis agent levels stack with her vigilante class levels for any such talents she has with level-dependent effects, whether they were gained with this prestige class or another class.</Pair>
<Pair title="Special">An Aspis agent can select this <em>agency secret</em> twice.</Pair>
</Ability>
<Ability id="mask-alignment-su" icon={["aura","def"]}>
<Pair single id="mask-alignment-su">Mask Alignment (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Standard Action">An Aspis agent can alter her alignment aura to deceive effects that detect alignment. She can emulate a different aura of her choice or to radiate no alignment aura. This affects only alignment detection, not effects that cause harm or are otherwise based on alignment. This effect lasts until she dismisses it or changes her alignment aura again.</Pair>
<Pair title="At 6th Level">An Aspis agent targeted with an effect that detects alignment or with any alignment-based effect can automatically identify the effect by attempting a <Link to="/skill/spellcraft">Spellcraft</Link> check. If successful, she can mask her alignment as an <strong className="hl">immediate action</strong>.</Pair>
<Pair title="At 10th Level">When an Aspis agent assumes a false alignment aura, she is treated as having that alignment for all effects of magic items, spells, and spell-like or supernatural effects (such as <Link to="/spell/forbiddance">forbiddance</Link>, <Link to="/spell/sympathy">sympathy</Link>, or an <Link to="/magic-enh/unholy">unholy</Link> weapon), including magical traps based on alignment. While masking her alignment, she ignores these types of effects that relate to her true alignment.</Pair>
</Ability>
<Ability id="ambush-trap-ex" icon={["power"]}>
<Pair single id="ambush-trap-ex">Ambush Trap (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">An Aspis agent can specially rig a mechanical trap she has either crafted or bypassed by exceeding its <Link to="/skill/disable_device">Disable Device</Link> DC by 10. A trap so rigged can be triggered by the Aspis agent as a <strong className="hl">move action</strong> as long as she is adjacent to the trap. She adds her <em>trap sense</em> bonus to the trap's Perception DC and to the trap's attack rolls, and adds her sneak attack damage to the damage the trap deals to affected creatures that are <Link to="/rule/flat_footed">flat-footed</Link> or otherwise denied their Dexterity bonus to AC.</Pair>
</Ability>
<Ability id="sneak-attack-ex" icon={["power"]}>
<Pair single id="sneak-attack-ex">Sneak Attack (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">An Aspis agent gains <Link to="/ability/sneak_attack">sneak attack</Link> as per the rogue ability. Initially, the extra damage dealt is +1d6.</Pair>
<Pair title="At 6th Level">The damage becomes +2d6.</Pair>
<Pair title="At 9th Level">The extra damage increases to +3d6.</Pair>
<Pair title="Special">If an Aspis agent gains a sneak attack bonus from another source, the bonuses on damage stack.</Pair>
</Ability>
<Ability id="crucial-taunt-ex" icon={["boost","lower"]}>
<Pair single id="crucial-taunt-ex">Crucial Taunt (Ex)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability">An Aspis agent can combine smugness and mockery with <Link to="/skill/bluff">Bluff</Link> checks to feint, <Link to="/skill/intimidate">Intimidate</Link> checks to demoralize, and <Link to="/rule/dirty_trick">dirty trick</Link> combat maneuver checks, gaining a bonus equal to <Link to="/misc/half">half</Link> her class level on these checks. She can then delay the effect of the successful check for up to 1 day per class level, spending an <strong className="hl">immediate action</strong> to trigger it later.</Pair>
<Pair title="Special">The Aspis agent must be within 60 feet of her target to use or trigger a <em>crucial taunt.</em> This is a language-dependent effect.</Pair>
</Ability>
<Ability id="improved-trap-sense-ex" icon={["def"]}>
<Pair single id="improved-trap-sense-ex">Improved Trap Sense (Ex)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Passive Ability">An Aspis agent's <em>trap sense</em> bonus applies to saving throws to avoid trap effects.</Pair>
</Ability>
<Ability id="remote-activation-ex" icon={["boost"]}>
<Pair single id="remote-activation-ex">Remote Activation (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">An Aspis agent can use her <em>ambush trap</em> ability on a trap up to 30 feet away.</Pair>
</Ability>
</>};
const _assassin = {title: "Assassin", jsx: <><h2 id="pclass-assassin-assassin">Assassin</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 378</Link></p>
<p>A mercenary undertaking his task with cold, professional detachment, the assassin is equally adept at espionage, bounty hunting, and terrorism. At his core, an assassin is an artisan, and his medium is death. Trained in a variety of killing techniques, assassins are among the most feared classes.</p>
<p>While nearly any class is capable of becoming an assassin, rogues suit the part more than any other, from both an ability viewpoint and an ideological one. Though they make excellent allies during combat, assassins excel in more clandestine situations, and the best assassins are the ones the victims never knew existed.</p>
<p><strong>Role:</strong> Assassins tend to be loners by nature, seeing companions as liabilities at best. Sometimes an assassin's missions put him in the company of adventurers for long stretches at a time, but few people are comfortable trusting a professional assassin to watch their backs in a fight, and are more likely to let the emotionless killer scout ahead or help prepare ambushes.</p>
<p><strong>Alignment:</strong> Due to its necessary selfishness and callous indifference toward taking lives, the assassin class attracts those with evil alignments more than any others. Because the profession requires a degree of self-discipline, chaotic characters are ill suited to becoming these shadowy killers. Neutral characters sometimes become assassins, frequently thinking of themselves as simple professionals performing a job, yet the nature of their duties inevitably pushes them toward an evil alignment.</p>
<ClassBlock prereqs skills="Disguise 2 ranks, Stealth 5 ranks" special="The character must kill someone for no other reason than to become an assassin" le ne ce al="Any evil" />
<ClassBlock noAlign acro bluff climb diplo dis dd ea intm ling per sm soh stl swim umd hd={8} skp={4} />
<h3 id="pclass-assassin-class-features">Class Features</h3>
<ScrollContainer id="pclass-assassin--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>Sneak attack +1d6, death attack, poison use</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1 save bonus against poison, uncanny dodge</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Sneak attack +2d6</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>+2 save bonus against poison, hidden weapons, true death</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Improved uncanny dodge, sneak attack +3d6</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>+3 save bonus against poison, quiet death</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+2</td>
<td>+4</td>
<td>+2</td>
<td>Sneak attack +4d6</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+3</td>
<td>+4</td>
<td>+3</td>
<td>+4 save bonus against poison, hide in plain sight</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Sneak attack +5d6, swift death</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>+5 save bonus against poison, angel of death</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><th scope="row" rowSpan={4}>Weapons</th><td><Link to="/eq-weapon/crossbow">crossbow« (hand, light, or heavy)</Link></td><td><Link to="/eq-weapon/dagger">dagger« (any type)</Link></td></tr><tr><td><Link to="/eq-weapon/dart">dart</Link></td><td><Link to="/eq-weapon/rapier">rapier</Link></td></tr><tr><td><Link to="/eq-weapon/sap">sap</Link></td><td><Link to="/eq-weapon/shortbow">shortbow« (normal and composite)</Link></td></tr><tr><td colSpan={2}><Link to="/eq-weapon/short_sword">short sword</Link></td></tr><tr><th>Armor?</th><td colSpan={2}>Light armor</td></tr><tr><th className="sw">Shields?</th><td colSpan={2} className="se">No</td></tr></tbody></table>
<Ability id="sneak-attack" icon={["power"]}>
<Pair single id="sneak-attack">Sneak Attack</Pair>
<Pair title="Ability">This is exactly like the <Link to="/ability/sneak_attack">rogue ability</Link> of the same name. If an assassin gets a sneak attack bonus from another source, the bonuses on damage stack.</Pair>
<Pair title="At 1st Level">The extra damage is +1d6.</Pair>
<Pair title="At 3rd Level">The extra damage becomes +2d6.</Pair>
<Pair title="At 5th Level">The extra damage increases to +3d6.</Pair>
<Pair title="At 7th Level">The extra damage becomes +4d6.</Pair>
<Pair title="At 9th Level">The extra damage increases to +5d6.</Pair>
</Ability>
<Ability id="death-attack-ex" icon={["melee","lower"]}>
<Pair single id="death-attack-ex">Death Attack (Ex)</Pair>
<Pair title="Ability"><p>If an assassin studies his victim for 3 rounds and then makes a sneak attack with a melee weapon that successfully deals damage, the sneak attack has the additional effect of possibly either paralyzing or killing the target (assassin's choice).</p>
<p>Studying the victim is a <strong className="hl">standard action</strong>. The death attack fails if the target detects the assassin or recognizes the assassin as an enemy (although the attack might still be a sneak attack if the target is denied his Dexterity bonus to his Armor Class or is flanked).</p>
<p>If the victim of such a death attack fails a Fortitude save (DC 10 + the assassin's class level + the assassin's Int modifier) against the kill effect, she dies. If the saving throw fails against the paralysis effect, the victim is rendered <Link to="/misc/helpless">helpless</Link> and unable to act for 1d6 rounds plus 1 round per level of the assassin. If the victim's saving throw succeeds, the attack is just a normal sneak attack.</p>
<p>Once the assassin has completed the 3 rounds of study, he must make the death attack within the next 3 rounds. If a death attack is attempted and fails (the victim makes her save) or if the assassin does not launch the attack within 3 rounds of completing the study, 3 new rounds of study are required before he can attempt another death attack.</p>
</Pair>
</Ability>
<Ability id="poison-use" icon={["def"]}>
<Pair single id="poison-use">Poison Use</Pair>
<Pair title="Ability">Assassins are trained in the use of poison and cannot accidentally poison themselves when applying poison to a blade.</Pair>
</Ability>
<Ability id="save-bonus-against-poison" icon={["def"]}>
<Pair single id="save-bonus-against-poison">Save Bonus against Poison</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">The assassin gains a saving throw bonus against poison equal to <Link to="/misc/half">half</Link> of his assassin level.</Pair>
</Ability>
<Ability id="uncanny-dodge-ex" icon={["def"]}>
<Pair single id="uncanny-dodge-ex">Uncanny Dodge (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">An assassin cannot be caught <Link to="/rule/flat_footed">flat-footed</Link>, even if the attacker is invisible. He still loses his Dexterity bonus to AC if immobilized.</Pair>
<Pair title="Special"><p>An assassin with this ability can still lose his Dexterity bonus to AC if an opponent successfully uses the <Link to="/rule/feint">feint</Link> action against him.</p>
<p>If an assassin already has <em>uncanny dodge</em> from a different class, he automatically gains <em>improved uncanny dodge</em> instead.</p>
</Pair>
</Ability>
<Ability id="hidden-weapons-ex" icon={["def"]}>
<Pair single id="hidden-weapons-ex" flavor="An assassin becomes a master at hiding weapons on his body.">Hidden Weapons (Ex)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Passive Ability">He adds his assassin level to all <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> skill checks made to prevent others from noticing them.</Pair>
</Ability>
<Ability id="true-death-su" icon={["lower"]}>
<Pair single id="true-death-su" flavor={<>Anyone slain by an assassin's <em>death attack</em> becomes more difficult to bring back from the dead.</>}>True Death (Su)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Passive Ability">Spellcasters attempting to bring a creature back from the dead using <Link to="/spell/raise_dead">raise dead</Link> or similar magic must make a caster level check with a DC equal to 15 + the assassin's level or the spell fails and the material component is wasted. The DC of the remove curse is 10 + the assassin's level.</Pair>
<Pair title="Special">Casting <Link to="/spell/remove_curse">remove curse</Link> the round before attempting to bring the creature back from the dead negates this chance.</Pair>
</Ability>
<Ability id="improved-uncanny-dodge-ex" icon={["def"]}>
<Pair single id="improved-uncanny-dodge-ex">Improved Uncanny Dodge (Ex)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Passive Ability">An assassin can no longer be <Link to="/rule/flanked">flanked</Link>. This defense denies a rogue the ability to sneak attack the assassin by flanking him, unless the attacker has at least four more rogue levels than the target has assassin levels.</Pair>
<Pair title="Special">If a character already has <em>uncanny dodge</em> from another class, the levels from the classes that grant <em>uncanny dodge</em> stack to determine the minimum rogue level required to flank the character.</Pair>
</Ability>
<Ability id="quiet-death-ex" icon={["def"]}>
<Pair single id="quiet-death-ex">Quiet Death (Ex)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Ability">Whenever an assassin kills a creature using his <em>death attack</em> during a surprise round, he can also make a <Link to="/skill/stealth">Stealth</Link> check, opposed by <Link to="/skill/perception">Perception</Link> checks of those in the vicinity to prevent them from identifying him as the assailant. If successful, those nearby might not even notice that the target is dead for a few moments, allowing the assassin to avoid detection.</Pair>
</Ability>
<Ability id="hide-in-plain-sight-su" icon={["def"]}>
<Pair single id="hide-in-plain-sight-su">Hide in Plain Sight (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">An assassin can use the Stealth skill even while being observed. As long as he is within 10 feet of an area of <Link to="/rule/dim_light">dim light</Link>, an assassin can hide himself from view in the open without having anything to actually hide behind. He cannot, however, hide in his own shadow.</Pair>
</Ability>
<Ability id="swift-death-ex" icon={["boost"]}>
<Pair single id="swift-death-ex">Swift Death (Ex)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Ability">Once per day, an assassin can make a <em>death attack</em> against a foe without studying the foe beforehand. He must still sneak attack his foe using a melee weapon that deals damage.</Pair>
</Ability>
<Ability id="angel-of-death-su" icon={["lower"]}>
<Pair single id="angel-of-death-su" flavor="The assassin becomes a master of death.">Angel of Death (Su)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">Once per day, when the assassin makes a successful <em>death attack,</em> he can cause the target's body to crumble to dust. This prevents <Link to="/spell/raise_dead">raise dead</Link> and <Link to="/spell/resurrection">resurrection</Link> (although <Link to="/spell/true_resurrection">true resurrection</Link> works as normal). The assassin must declare the use of this ability before the attack is made. If the attack misses or the target successfully saves against the <em>death attack,</em> this ability is wasted with no effect.</Pair>
</Ability>
</>};
const _battle_herald = {title: "Battle Herald", jsx: <><h2 id="pclass-battle_herald-battle-herald">Battle Herald</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 260</Link></p>
<p>In every army there are leaders who surpass the average cold-hearted mercenary, battle-scarred veteran, or wizened drill instructor, not so much in their skill at arms but in their ability to inspire and lead others. Battle heralds are just such captains-skilled warriors to be sure, but ones who have honed the art of leadership to a keen edge and keep it as ready as their sword as a means to victory. Battle heralds tap into reservoirs of courage, skill, bravery, and perseverance that those who serve with them never knew they had, and their allies often find themselves ascending the mount of triumph following the battle herald's glorious (if often tattered) banner.</p>
<ClassBlock prereqs bab={4} skills="Diplomacy 5 ranks, Intimidate 5 ranks, Perform (oratory) 5 ranks, Profession (soldier) 2 ranks" special={<><em>Challenge</em> and <em>inspire courage</em> class features</>} noAlign />
<ClassBlock noAlign bluff craft diplo ha heal intm ke kh kl kno per prof ride sm hd={10} skp={4} />
<h3 id="pclass-battle_herald-class-features">Class Features</h3>
<ScrollContainer id="pclass-battle_herald--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+1</td>
<td>+0</td>
<td>+1</td>
<td>1st inspiring command (+1), improved leadership, voice of authority</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Easy march</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>2nd inspiring command</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>Inspiring command (+2), inspire greatness</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>3rd inspiring command, banner</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>Teamwork feat</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+4</td>
<td>+2</td>
<td>+4</td>
<td>4th inspiring command (+3), demanding challenge</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+4</td>
<td>+3</td>
<td>+4</td>
<td>Persistent commands</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>5th inspiring command, inspire last stand</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>Complex commands, inspiring command (+4)</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">A battle herald gains no proficiency with any weapon or armor.</td></tr></tbody></table>
<Ability id="inspiring-command-ex" extraClasses="hasSubs" icon={["power","aura"]}>
<Pair single id="inspiring-command-ex" flavor="A battle herald uses her keen tactical acumen and decisive judgment to lead others to victory, as well as her mastery of command to assist herself and her allies in battle.">Inspiring Command (Ex)</Pair>
<Pair title="Ability"><p>All battle heralds may use <em>inspiring command</em> to <Link to="/performance/inspire_courage">inspire courage</Link> (as the bardic performance ability); bard and battle herald levels stack to determine the bonuses provided by <em>inspire courage.</em></p>
<p>At 1st level the battle herald chooses one <em>command</em> to learn, and later learns more <em>commands.</em> Unless otherwise noted, these abilities provide a competence bonus equal to the battle herald's <em>inspiring command</em> bonus to her and to all allies within 60 feet able to see or hear her. Commands marked with an asterisk (&#42;) have the same range as above but only affect a certain number of allies (which can include the battle herald).</p>
<p>Issuing an <em>inspiring command</em> is a <strong className="hl">move action</strong>. Maintaining an <em>inspiring command</em> is a <strong className="hl">free action</strong> that cannot be disrupted, but its effects end immediately if the battle herald is killed or otherwise prevented from taking actions (such as being <Link to="/misc/dazed">dazed</Link>, <Link to="/misc/helpless">helpless</Link>, or <Link to="/misc/stunned">stunned</Link>). The battle herald cannot have more than one <em>command</em> in effect at a time.</p>
</Pair>
<Pair title="Usage">She may use this ability for a number of rounds per day equal to 2 + her Charisma modifier, plus double her battle hearald level. She may use rounds of bardic performance to issue <em>inspiring commands,</em> but not vice versa.</Pair>
<Pair title="At 3rd Level">She chooses a 2nd command to learn.</Pair>
<Pair title="At 5th Level">She chooses her 3rd command to learn. Issuing an <em>inspiring command</em> is now a <strong className="hl">swift action</strong>.</Pair>
<Pair title="At 7th Level">She chooses a 4th command to learn.</Pair>
<Pair title="At 9th Level">She chooses her 5th command to learn.</Pair>
<Pair title="At 10th Level">Issuing an <em>inspiring command</em> is now an <strong className="hl">immediate action</strong>.</Pair>
<Pair title="Special"><em>Inspiring commands</em> are language-dependent, mind-affecting effects. The battle herald cannot maintain an <em>inspiring command</em> and a bardic performance at the same time (this does not preclude abilities such as <em>persistent command</em> or the <Link to="/feat/lingering_performance">Lingering Performance</Link> feat, which continue an <em>inspiring command</em> or bardic performance after the battle herald stops maintaining it).</Pair>
</Ability>
<Ability id="battle-magic42" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="battle-magic42">Battle Magic&#42;</Pair>
<Pair title="Passive Ability">One ally gains a bonus on caster level checks and <Link to="/rule/concentration">concentration</Link> checks equal to the battle herald's <em>inspiring command</em> bonus.</Pair>
</Ability>
<Ability id="inspire-hardiness" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="inspire-hardiness">Inspire Hardiness</Pair>
<Pair title="Passive Ability">Allies gain DR/- equal to the battle herald's <em>inspiring command</em> bonus.</Pair>
</Ability>
<Ability id="inspired-tactics" extraClasses="subAbility" icon={["boost","protect"]}>
<Pair single id="inspired-tactics">Inspired Tactics</Pair>
<Pair title="Passive Ability">Allies apply the battle herald's <em>inspiring command</em> bonus on critical hit confirmation rolls, on combat maneuver checks, and as a dodge bonus to AC against any attacks of opportunity provoked by combat maneuvers.</Pair>
</Ability>
<Ability id="keep-your-heads" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="keep-your-heads">Keep Your Heads</Pair>
<Pair title="Passive Ability">Allies apply the battle herald's <em>inspiring command</em> bonus on Will saves and concentration checks.</Pair>
</Ability>
<Ability id="none-shall-fall42" extraClasses="subAbility" icon={["aid"]}>
<Pair single id="none-shall-fall42">None Shall Fall&#42;</Pair>
<Pair title="Ability">A number of allies equal to the battle herald's <em>inspiring command</em> bonus heal 1d6 points of damage. Targeted allies who are poisoned may attempt a new poison saving throw with a bonus equal to the battle herald's <em>inspiring command</em> bonus; a failed save has no additional effect, but a successful save counts toward curing the poison.</Pair>
<Pair title="Special">This healing is not positive energy and can heal undead creatures.</Pair>
</Ability>
<Ability id="pincer-maneuver" extraClasses="subAbility" icon={["boost","protect"]}>
<Pair single id="pincer-maneuver">Pincer Maneuver</Pair>
<Pair title="Passive Ability">Allies apply the battle herald's <em>inspiring command</em> bonus to attack and damage rolls when <Link to="/rule/flanking">flanking</Link> and as a dodge bonus to AC against attacks of opportunity provoked by movement (including standing from <Link to="/rule/prone">prone</Link>).</Pair>
</Ability>
<Ability id="rally" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="rally">Rally</Pair>
<Pair title="Passive Ability">Allies affected by a fear effect may attempt a new saving throw against each fear effect on them; this new save has a bonus equal to the battle herald's <em>inspiring command</em> bonus.</Pair>
</Ability>
<Ability id="reveille" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="reveille">Reveille</Pair>
<Pair title="Passive Ability">Allies affected by exhaustion, fatigue, or sleep effects may attempt a new saving throw against each such effect; this new save has a bonus equal to the battle herald's <em>inspiring command</em> bonus. Allies who are sleeping normally automatically awaken when this ability is used.</Pair>
</Ability>
<Ability id="scatter42" extraClasses="subAbility" icon={["power"]}>
<Pair single id="scatter42">Scatter&#42;</Pair>
<Pair title="Ability">A number of allies equal to the battle herald's <em>inspiring command</em> bonus gain the benefits of the <Link to="/feat/wind_stance">Wind Stance</Link> feat.</Pair>
</Ability>
<Ability id="shake-it-off42" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="shake-it-off42">Shake It Off&#42;</Pair>
<Pair title="Ability">One ally subject to an ongoing condition may attempt a new saving throw to negate the effects with a bonus equal to the battle herald's <em>inspiring command</em> bonus. This ability does not help against instantaneous effects, effects that require recurring saving throws to avoid additional penalties (such as diseases and poisons), or effects that do not allow a saving throw.</Pair>
</Ability>
<Ability id="sound-the-charge" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="sound-the-charge">Sound the Charge</Pair>
<Pair title="Passive Ability">Allies apply the battle herald's <em>inspiring command</em> bonus to attack and damage rolls. <Link to="/rule/charging">Charging</Link> allies increase their speed by 5 feet &times; the battle herald's <em>inspiring command</em> bonus.</Pair>
</Ability>
<Ability id="sound-the-retreat" extraClasses="subAbility" icon={["power"]}>
<Pair single id="sound-the-retreat">Sound the Retreat</Pair>
<Pair title="Prerequisites"><em>Scatter</em></Pair>
<Pair title="Ability">Allies gain the benefit of the <Link to="/feat/lightning_stance">Lightning Stance</Link> feat.</Pair>
</Ability>
<Ability id="stand-firm" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="stand-firm">Stand Firm</Pair>
<Pair title="Passive Ability">Allies apply the battle herald's <em>inspiring command</em> bonus to CMD and on Fortitude saves.</Pair>
</Ability>
<Ability id="teamwork" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="teamwork">Teamwork</Pair>
<Pair title="Ability">Allies add the battle herald's <em>inspiring command</em> bonus on skill checks or attack rolls made when using the <Link to="/rule/aid_another">aid another</Link> action, and if successful, the assisted ally increases the <Link to="/rule/aid_another_2">aid another</Link> bonus by an amount equal to the battle herald's <em>inspiring command</em> bonus.</Pair>
</Ability>
<Ability id="tuck-and-roll" extraClasses="subAbility" icon={["protect"]}>
<Pair single id="tuck-and-roll">Tuck and Roll</Pair>
<Pair title="Passive Ability">Allies apply the battle herald's <em>inspiring command</em> bonus on Reflex saves and Acrobatics checks.</Pair>
</Ability>
<Ability id="improved-leadership-ex" icon={["boost"]}>
<Pair single id="improved-leadership-ex">Improved Leadership (Ex)</Pair>
<Pair title="Passive Ability">A battle herald with the <Link to="/feat/leadership">Leadership</Link> feat adds her <em>inspiring command</em> bonus to her leadership score.</Pair>
</Ability>
<Ability id="voice-of-authority-ex" icon={["boost"]}>
<Pair single id="voice-of-authority-ex">Voice of Authority (Ex)</Pair>
<Pair title="Ability">A battle herald is skilled at shouting commands over the din of the battlefield and signaling allies when speech is impossible. She gains a +2 bonus on <Link to="/skill/diplomacy">Diplomacy</Link> and <Link to="/skill/intimidate">Intimidate</Link> checks with creatures with which she shares a language. In addition, her allies gain a bonus equal to the battle herald's class level on <Link to="/skill/perception">Perception</Link> or <Link to="/skill/sense_motive">Sense Motive</Link> checks to hear her commands or interpret her secret messages conveyed with <Link to="/skill/bluff">Bluff</Link>.</Pair>
<Pair title="Special">The battle herald's levels stack with cavalier levels for the purpose of the cavalier's <em>tactician</em> ability.</Pair>
</Ability>
<Ability id="easy-march-ex" icon={["boost"]}>
<Pair single id="easy-march-ex">Easy March (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">Allies within 60 feet of the battle herald can <Link to="/rule/hustle">hustle or force march</Link> during overland travel without ill effects for a number of hours per day equal to 1 hour &times; her <em>inspiring command</em> bonus.</Pair>
</Ability>
<Ability id="inspire-greatness-ex" icon={["boost"]}>
<Pair single id="inspire-greatness-ex">Inspire Greatness (Ex)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Ability">A battle herald may use her <em>inspiring command</em> ability to <Link to="/performance/inspire_greatness">inspire greatness</Link> (as the 9th-level bardic performance ability) in one creature.</Pair>
<Pair title="At 7th Level">She can affect two creatures.</Pair>
<Pair title="At 10th Level">She can affect three at the same time.</Pair>
</Ability>
<Ability id="banner-ex" icon={["power"]}>
<Pair single id="banner-ex">Banner (Ex)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability">A battle herald may fly a battle standard that inspires her allies. This ability is identical to the <Link to="/class/cavalier">cavalier's</Link> <em>banner</em> ability, and cavalier levels stack with battle herald levels to determine the bonuses provided by the <em>banner.</em></Pair>
</Ability>
<Ability id="teamwork-feat" icon={["power"]}>
<Pair single id="teamwork-feat">Teamwork Feat</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Ability">A battle herald receives a <Link to="/main/teamwork_feat">teamwork feat</Link> as a bonus feat. She must meet the prerequisites for this feat. She can use her cavalier <em>tactician</em> ability as a <strong className="hl">move action</strong> to grant this feat to allies (if she has the cavalier <em>greater tactician</em> ability, this is a <strong className="hl">swift action</strong>).</Pair>
</Ability>
<Ability id="demanding-challenge-ex" icon={["power"]}>
<Pair single id="demanding-challenge-ex">Demanding Challenge (Ex)</Pair>
<Pair title="Ability">This ability is identical to the 12th-level cavalier <em>demanding challenge</em> ability.</Pair>
</Ability>
<Ability id="persistent-commands-ex" icon={["boost"]}>
<Pair single id="persistent-commands-ex">Persistent Commands (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">A battle herald may allow her <em>inspiring commands</em> to persist even if she is incapacitated and unable to maintain them. If the player chooses, the effects of the battle herald's <em>inspiring commands</em> persist for a number of rounds equal to her Charisma bonus (these count toward her number of rounds per day limit). This ability does not apply if the battle herald intentionally stops maintaining an <em>inspiring command</em> - only if she is dazed, held, stunned, killed, and so on, and is unable to maintain them. If the battle herald recovers from incapacity while an <em>inspiring command</em> is ongoing, she may resume maintaining it as a free action.</Pair>
</Ability>
<Ability id="inspire-last-stand-ex" icon={["aura","power","boost"]}>
<Pair single id="inspire-last-stand-ex">Inspire Last Stand (Ex)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Ability">A battle herald may use <em>inspiring command</em> to grant herself and all allies within 30 feet the benefits of the <Link to="/feat/diehard">Diehard</Link> feat. Conscious affected creatures also gain the benefits of <em>inspire courage</em> while at negative hit points.</Pair>
</Ability>
<Ability id="complex-commands-ex" icon={["boost"]}>
<Pair single id="complex-commands-ex">Complex Commands (Ex)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability"><p>A battle herald can have more than one <em>command</em> ability in effect at one time. Each must be begun separately and requires a separate maintenance cost. This allows the battle herald to have more than one single-target <em>command</em> (such as <em>battle magic</em>) in effect at the same time. The effects of multiple instances of the same <em>command</em> ability do not stack, even if the bonuses provided by that ability would normally stack (for example, if the battle herald maintains two <em>pincer maneuver</em> commands, her allies do not get double the bonus, even though dodge bonuses normally stack).</p>
<p>The battle herald can also maintain one bardic performance in addition to her <em>inspiring commands,</em> though each must be begun separately and each requires its own maintenance cost.</p>
</Pair>
</Ability>
</>};
const _bellflower_tiller = {title: "Bellflower Tiller", jsx: <><h2 id="pclass-bellflower_tiller-bellflower-tiller">Bellflower Tiller</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 40</Link>, <Link to="/source/paths_of_prestige">Paths of Prestige pg. 10</Link></p>
<p>Perhaps no group has done more to sow the seeds of freedom in devil-haunted Cheliax than the <Link to="/rule/bellflower_network">Bellflower Network</Link>, and no agents of that network do or risk more than its dedicated Bellflower tillers. Charged with freeing slaves from the infernal nation's many plantations and escorting them to the safety of Andoran and Rahadoum, Bellflower tillers are a constant thorn in the side of House Thrune and its diabolical minions. These elite liberators practice their craft all across Cheliax, from the darkened streets of Egorian and Westcrown to the wilds of the Whisperwood. Bellflower tillers employ farming euphemisms to mask their activities from unfriendly ears-referring to their secret hideouts as "barns," the slaves they escort as their "crops," and the secret paths they take as "rows." Excessive contact between Bellflower tillers is discouraged by the Bellflower Network's leadership, lest they risk exposing the organization to the authorities. Despite this, they often meet in secret to discuss which routes are safest to take, how much to bribe certain officials, and what tactics for organizing groups of slaves work best, and so improve chances of evading capture.</p>
<p>Nearly all Bellflower tillers are halfling rogues, though some particularly zealous members have levels in both rogue and inquisitors and savvy members might have levels in both rogue and ranger. Vigilantes are also a natural fit as Bellflower tillers. Non-halflings are usually admitted only after proving their allegiance to the anti-slavery movement and their goodwill toward halflings, but once they join the cause, they are incredibly valuable to the organization for the simple fact that their race does not immediately raise suspicion in areas where the Bellflower Network is active.</p>
<p>A Bellflower tiller's duty relies in part on her ability to establish a believable and viable cover identity. Many pose as traveling merchants or tinkerers - occupations that give them the freedom to get where they need to, when they need to - and have alibis for their presence on the road if confronted by Chelish patrols. Other Bellflower tillers join mercenary bands or adventuring groups, using their organizational and survival skills to help their companions in exchange for some extra muscle should a particular slave breakout proceed poorly.</p>
<ClassBlock prereqs featText={<>Any two <Link to="/main/teamwork_feat">teamwork feats</Link></>} skills="Disguise 5 ranks, Knowledge (local) 3 ranks, Stealth 5 ranks, Survival 5 ranks" special="Sneak attack +2d6 or any 2 vigilante talents" cg al="Chaotic good" />
<ClassBlock noAlign acro bluff diplo dis ea heal intm kg kl per sm soh stl sur hd={8} skp={6} />
<h3 id="pclass-bellflower_tiller-class-features">Class Features</h3>
<ScrollContainer id="pclass-bellflower_tiller--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>Bellflower crop, swift sower +10 ft.</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Crop guardian, scarcrow +1, teamwork feat</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Sneak attack +1d6</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Scarecrow +2</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>1st favored barn</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Scarecrow +3, sneak attack +2d6, swift sower +20 ft., teamwork feat</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+2</td>
<td>+4</td>
<td>+2</td>
<td>2nd favored barn</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+3</td>
<td>+4</td>
<td>+3</td>
<td>Scarecrow +4</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>3rd favored barn, sneak attack +3d6</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Scarecrow +5, teamwork feat</td>
</tr>
</tbody></table></ScrollContainer>
<Ability id="bellflower-crop-ex" icon={["info","select","aura"]}>
<Pair single id="bellflower-crop-ex">Bellflower Crop (Ex)</Pair>
<Pair title="Standard Action">A Bellflower tiller can designate a number of allies up to 3 + her Charisma modifier as part of her <em>Bellflower crop.</em> Members of a crop must remain within 30 feet of the Bellflower tiller to gain any benefits from abilities that affect a <em>Bellflower crop,</em> regardless of the ability's source (whether it's a <Link to="/arc-vigilante/bellflower_harvester">Bellflower harvester</Link>, <Link to="/arc-rogue/bellflower_irrigator">irrigator</Link>, or tiller). If any leave this range, the Bellflower tiller must designate these allies again for them to be included in her crop.</Pair>
<Pair title="At 7th Level">This range increases to 60 feet.</Pair>
</Ability>
<Ability id="swift-sower-ex" icon={["boost"]}>
<Pair single id="swift-sower-ex">Swift Sower (Ex)</Pair>
<Pair title="Passive Ability">A Bellflower tiller's base land speed is treated as being +10 feet faster when determining her <Link to="/rule/overland_travel">overland travel</Link> speed while traveling long distances and while outside of combat. Members of her <em>Bellflower crop</em> can use either the Bellflower tiller's overland travel speed or their own, whichever is better.</Pair>
<Pair title="At 6th Level">The bonus to speed increases to +20 feet.</Pair>
</Ability>
<Ability id="crop-guardian-ex" icon={["boost"]}>
<Pair single id="crop-guardian-ex">Crop Guardian (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">Whenever a Bellflower tiller uses the <Link to="/rule/aid_another">aid another</Link> action for a member of her <em>Bellflower crop,</em> she grants a +3 bonus instead of the normal +2.</Pair>
<Pair title="Special">Levels in the Bellflower tiller prestige class stack with any <Link to="/class/vigilante">vigilante</Link> levels she has when calculating the effects of the Bellflower harvester's <em>crop vigilance</em> ability.</Pair>
</Ability>
<Ability id="scarecrow-ex" icon={["boost"]}>
<Pair single id="scarecrow-ex">Scarecrow (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">A Bellflower tiller receives a morale bonus on attack and damage rolls against creatures that threaten attacks of opportunity against members of her <em>Bellflower crop.</em> This morale bonus is equal to <Link to="/misc/half">half</Link> of her Bellflower tiller level.</Pair>
</Ability>
<Ability id="teamwork-feat" icon={["power"]}>
<Pair single id="teamwork-feat">Teamwork Feat</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">A Bellflower tiller gains a bonus feat in addition to those gained from normal advancement. This bonus feat must be a <Link to="/main/teamwork_feat">teamwork feat</Link>, and the Bellflower tiller must meet the prerequisites of the selected bonus feat.</Pair>
<Pair title="At 6th Level">She gains an additional bonus teamwork feat.</Pair>
<Pair title="At 10th Level">She gains an additional bonus teamwork feat.</Pair>
</Ability>
<Ability id="sneak-attack" icon={["power"]}>
<Pair single id="sneak-attack">Sneak Attack</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">A Bellflower tiller gains a <Link to="/ability/sneak_attack">sneak attack</Link> that functions like the rogue class feature of the same name. If a Bellflower tiller gets a sneak attack bonus from another source, the bonuses on damage stack.</Pair>
<Pair title="At 3rd Level">The extra damage is +1d6</Pair>
<Pair title="At 6th Level">The extra damage becomes +2d6.</Pair>
<Pair title="At 9th Level">The extra damage increases to +3d6.</Pair>
</Ability>
<Ability id="favored-barn-ex" icon={["boost","def","aid"]}>
<Pair single id="favored-barn-ex">Favored Barn (Ex)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability">A Bellflower tiller grows familiar with and develops trusted contacts in a particular community. While inside the limits of this community, she gains a +2 bonus on initiative checks and <Link to="/skill/knowledge_local">Knowledge (local)</Link>, <Link to="/skill/perception">Perception</Link>, <Link to="/skill/stealth">Stealth</Link>, and <Link to="/skill/survival">Survival</Link> checks. Any ally designated as part of the Bellflower tiller's <em>crop</em> receives a bonus on these skills equal to half the tiller's bonus.</Pair>
<Pair title="Passive Ability">A Bellflower tiller traveling through her favored community leaves no trail and cannot be tracked (although she can leave a trail if she so desires).</Pair>
<Pair title="Ability">Provided that she isn't in immediate danger (such as fleeing from pursuers right on her heels), a Bellflower tiller can always find a safe place for her and members of her <em>crop</em> to rest in her chosen community. At such a location, she and her allies are fed, clothed, and provided with basic medical attention (as if attended by a person with a <Link to="/skill/heal">Heal</Link> bonus of +10).</Pair>
<Pair title="At 7th Level">She can select an additional community in which to receive these bonuses. The skill bonus and initiative bonus in any one chosen community (including the one just selected, if so desired) increases by 2.</Pair>
<Pair title="At 9th Level">She can select an additional community in which to receive these bonuses. The skill bonus and initiative bonus in any one chosen community (including the one just selected, if so desired) increases by 2.</Pair>
<Pair title="Special">For the purposes of this ability, a community can be any settlement of 100 or more individuals. Outlying farms, fields, and houses are considered part of a community.</Pair>
</Ability>
</>};
const _blackfire_adept = {title: "Blackfire Adept", jsx: <><h2 id="pclass-blackfire_adept-blackfire-adept">Blackfire Adept</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_prestige">Paths of Prestige pg. 12</Link></p>
<p>A loosely organized order of nihilistic alienists and demonologists, the Blackfire Adepts study the power of unmaking as it manifests throughout the multiverse. They focus their obsessive research on <em>blackfire.</em> This eldritch phenomenon burns away the fibers of reality wherever it touches, thinning the walls between planes - especially between the Material Plane and the dark and unholy pits of the evil Outer Planes. Some pursue <em>blackfire</em> for purely academic purposes, but most seek to harness and wield its energy to loose the destructive power of the multiverse upon all creation.</p>
<p>The <Link to="/pclass/riftwarden">Riftwardens</Link> diametrically oppose the Blackfire Adepts. While Adepts seek to harness the might of the evil Outer Planes for their own, constantly opening planar gateways in hopes of catching glimpses of the elusive <em>blackfire,</em> Riftwardens instead attempt to close these portals. Because Riftwardens hinder the efforts of Blackfire Adepts, the summoners take whatever opportunities come their way to sabotage or corrupt these hated rivals.</p>
<ClassBlock prereqs feats="Augment Summoning,Spell Focus|(conjuration)" skills="Knowledge (planes) 5 ranks, Spellcraft 5 ranks" spells={<>Able to cast <Link to="/spell/summon_monster_iii">summon monster III</Link> as a spell or spell-like ability</>} special="Able to speak Abyssal and Infernal" ln le n ne cn ce al="Any nongood" />
<ClassBlock noAlign bluff intm ka kp sm spc hd={6} skp={4} />
<h3 id="pclass-blackfire_adept-class-features">Class Features</h3>
<ScrollContainer id="pclass-blackfire_adept--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>Sacred summons</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Blackfire taint</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>1st blackfire pact</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Blackfire eruption</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>Breaching</td>
<td>&mdash;</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>2nd blackfire pact</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+4</td>
<td>Breaching legion</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+4</td>
<td>Accursed sympathy</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>3rd blackfire pact</td>
<td>&mdash;</td>
</tr>
<tr>
<td>10th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Riftward breaching</td>
<td>+1 level of spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">A Blackfire Adept gains no additional weapon or armor proficiencies.</td></tr></tbody></table>
<Ability id="sacred-summons" icon={["power"]}>
<Pair single id="sacred-summons">Sacred Summons</Pair>
<Pair title="At 1st Level">A Blackfire Adept gains <Link to="/feat/sacred_summons">Sacred Summons</Link> as a bonus feat, as if she had an evil aura (regardless of her actual alignment).</Pair>
</Ability>
<Ability id="blackfire-taint-su" icon={["select","boost","lower"]}>
<Pair single id="blackfire-taint-su">Blackfire Taint (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Standard Action">A Blackfire Adept can corrupt the planar substrate into strands of <em>blackfire</em> that create a destructive resonance between herself and a target within 30 feet. She gains a +1 profane bonus on attack rolls and caster level checks against the target, and the target takes a -1 penalty on saving throws against the adept's attacks (or -2 if the attack is a conjuration effect).</Pair>
<Pair title="At 6th Level">The profane bonus and penalty become +2 and -2 (-3 against conjuration effects).</Pair>
<Pair title="At 10th Level">The profane bonus and penalty become +3 and -3 (-4 against conjuration effects).</Pair>
<Pair title="Special">The <em>taint</em> lasts a number of rounds equal to her class level, though a successful Will save (DC 10 + the Blackfire Adept's class level + the Blackfire Adept's Charisma modifier) reduces this to 1 round. The effect immediately ends if the target moves more than 30 feet away from the Blackfire Adept.</Pair>
</Ability>
<Ability id="blackfire-pact-su" icon={["def","boost"]}>
<Pair single id="blackfire-pact-su">Blackfire Pact (Su)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Choice">A Blackfire Adept may choose one evil outsider subtype from among the following: asura, daemon, demodand, demon, devil, div, kyton, oni, qlippoth, or rakshasa.</Pair>
<Pair title="Passive Ability">Against outsiders with the chosen subtype, she gains a +1 profane bonus on saving throws, caster level checks, Charisma checks, and Charisma-based skill checks.</Pair>
<Pair title="Ability">When using the <Link to="/spell/planar_ally">planar ally</Link> or <Link to="/spell/planar_binding">planar binding</Link> spells, she can call 2 additional Hit Dice of outsiders with the chosen subtype, and those creatures gain <Link to="/rule/temporary_hit_points">temporary hit points</Link> equal to her class level, a +1 profane bonus on saving throws, and a +1 profane bonus to the caster level DC for effects that would banish, dismiss, or dispel them.</Pair>
<Pair title="At 6th Level">The Blackfire Adept may select an additional evil outsider subtype for her <em>blackfire pact.</em> In addition, the bonus against any one of her selected subtypes (including the one just selected, if so desired) increases by +1.</Pair>
<Pair title="At 9th Level">The Blackfire Adept may select an additional evil outsider subtype for her <em>blackfire pact.</em> In addition, the bonus against any one of her selected subtypes (including the one just selected, if so desired) increases by +1.</Pair>
</Ability>
<Ability id="blackfire-eruption-sp" icon={["power"]}>
<Pair single id="blackfire-eruption-sp">Blackfire Eruption (Sp)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Ability">A Blackfire Adept can sacrifice a prepared spell or spell slot of 4th level or higher, calling forth a searing ebon vortex in the spell's stead. A <em>blackfire eruption</em> acts as <Link to="/spell/unholy_blight">unholy blight</Link>, but its maximum damage is increased by 1d8 points (2d6 against good outsiders) per level of the sacrificed spell above 4th.</Pair>
<Pair title="Special">A <em>blackfire eruption</em> ignores the hardness of objects, as it unravels their fundamental reality. A creature slain or an object destroyed by a <em>blackfire eruption</em> is reduced to ash, as by the <Link to="/spell/disintegrate">disintegrate</Link> spell. This is a conjuration effect.</Pair>
</Ability>
<Ability id="breaching-su" icon={["power","lower"]}>
<Pair single id="breaching-su">Breaching (Su)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Swift Action">When a Blackfire Adept attempts to call or summon a creature from one of her <em>blackfire pact</em> subtypes into an area where summoning is blocked by a magical effect (such as <Link to="/spell/magic_circle_against_evil">magic circle against evil</Link>, <Link to="/spell/forbiddance">forbiddance</Link>, or <Link to="/spell/dimensional_lock">dimensional lock</Link>), or when a creature within 30 feet she has called or summoned from her <em>blackfire pact</em> would have its attacks against a creature blocked by such an effect, she can sacrifice a prepared spell or spell slot of the same level as the warding effect. If her caster level is higher than the caster level of the warding effect, it is immediately negated. If it is the same or lower, a caster level check (DC 11 + the caster level of the warding) is required to negate the warding effect.</Pair>
<Pair title="At 10th Level">A Blackfire Adept's <em>breaching</em> can penetrate and destroy an <Link to="/spell/antimagic_field">antimagic field</Link>, a <Link to="/spell/prismatic_sphere">prismatic sphere</Link>, or an extradimensional shelter like a <Link to="/spell/mages_magnificent_mansion">mage's magnificent mansion</Link>, though a caster level check is always required regardless of the Blackfire Adept's caster level. She can summon creatures into a naturally magic-dead area (such as the Mana Wastes) with a successful DC 31 caster level check, but the magic-dead area is not negated.</Pair>
</Ability>
<Ability id="breaching-legion-su" icon={["boost"]}>
<Pair single id="breaching-legion-su">Breaching Legion (Su)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Ability">When a Blackfire Adept summons a creature from one of her <em>blackfire pact</em> subtypes, she can choose to allow that creature to use any innate summoning abilities it possesses. The creatures it summons are not under the Blackfire Adept's control.</Pair>
<Pair title="Special">Once this decision is made, it cannot be reversed until the summoned creature is sent back to whence it came.</Pair>
</Ability>
<Ability id="accursed-sympathy-su" icon={["boost","aid"]}>
<Pair single id="accursed-sympathy-su">Accursed Sympathy (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Swift Action">Whenever a Blackfire Adept or her called or summoned creature deals hit point damage to a target affected by her <em>blackfire taint</em> she can increase the damage dealt by the attack by 1 hit point per class level. If the target dies, the Blackfire Adept gains temporary hit points equal to &frac12; the target's total number of Hit Dice. These temporary hit points last 1 hour and do not stack.</Pair>
</Ability>
<Ability id="riftward-breaching-su" icon={["magic"]}>
<Pair single id="riftward-breaching-su">Riftward Breaching (Su)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Immediate Action">Whenever one or more creatures appear via a conjuration effect (including calling, summoning, or teleportation effects) within 30 feet of a Blackfire Adept, she can unleash a <em>blackfire eruption</em> that targets all such creatures within 30 feet (but does not affect other creatures). Creatures that fail their saving throws are immediately transported to a random plane in the evil Outer Planes as though affected by a <Link to="/spell/plane_shift">plane shift</Link> spell.</Pair>
</Ability>
</>};
const _bloatmage = {title: "Bloatmage", jsx: <><h2 id="pclass-bloatmage-bloatmage">Bloatmage</h2>
<p><strong>Sources</strong> <Link to="/source/city_of_strangers">City of Strangers pg. 60</Link></p>
<p>Hemotheurges - more commonly and derogatorily referred to as bloatmages - are arcanists who believe there's literal truth to the old aphorism that "magic runs in the blood." By magically overriding their bodies' fail-safes and producing more blood than they need, bloatmages are able to greatly increase their magical abilities, but at the cost of becoming grotesque, bloated masses of engorged flesh. Even more significant than any cosmetic changes, the stresses on a bloatmage's body can prove dangerous to both them and those around them, for if the cephalic pressure on a bloatmage's brain becomes too great, she flies into a murderous rage before falling unconscious and quickly bleeding out. Such obvious drawbacks keep most from walking the path of the bloated ascetics, but the bloatmages dismiss those detractors who lack the courage to follow in their footsteps, noting that in the pursuit of power and self-perfection, all other concerns are secondary.</p>
<p><strong>Role:</strong> Bloatmages are consummate spellcasters, often operating as heavy artillery in battle, but their potential to run amok when strained can make them nearly as dangerous to their friends as to their enemies.</p>
<p><strong>Alignment:</strong> Bloatmages have no particular alignment, but their single-minded focus on the goal of attaining greater magical ability (and the general public's prurient abhorrence of their ritualistic self-mutilation) tends to make them at least partially neutral.</p>
<ClassBlock prereqs feats="Bloatmage Initiate,Spell Focus|(any school)" spells="Able to cast 3rd-level arcane spells" noAlign />
<ClassBlock noAlign fly heal ka kd ke kg kh kl kna kno kp kr spc umd hd={6} skp={2} />
<h3 id="pclass-bloatmage-class-features">Class Features</h3>
<ScrollContainer id="pclass-bloatmage--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>Blood pool, bloat (1/day, 1d4), hemophilia</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>&mdash;</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Corpulence</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Bloat (2/day, 2d4)</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>&mdash;</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>&mdash;</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>7th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+4</td>
<td>Corpulence</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>8th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+4</td>
<td>Bloat (3/day, 3d4)</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>9th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>&mdash;</td>
<td>+1 level of existing arcane class</td>
</tr>
<tr>
<td>10th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Absorb bloodline</td>
<td>+1 level of existing arcane class</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">Bloatmages gain no proficiency with any weapon or armor.</td></tr></tbody></table>
<Message spellcastboost att={{"when":true,"arcane":true,"c":"bloatmage"}} />
<Ability id="blood-pool" icon={["power"]}>
<Pair single id="blood-pool">Blood Pool</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Ability"><p>A bloatmage gains a pool of blood points, representing an overload of her system with excess blood to extend her arcane abilities beyond their normal level. A bloatmage's normal pool of blood points is equal to her bloatmage level.</p>
<p>Blood points can be spent at the time of casting to cast a spell without using that spell's spell slot. The spell slot remains unused (for spontaneous casters), or the spell is recalled as if it had not been cast (for spellcasters who prepare spells). Retaining a spell or spell slot in this manner costs a number of blood points equal to the spell's level, and these points must be spent at the time of casting. Blood points do not give spellcasters access to spells they don't already know or have prepared.</p>
<p>Each day, when the bloatmage rests to regain spells, she regains blood points up to her class level but not beyond (so if her bloatmage level is 5 but she currently has 8 points, she remains at 8 until she spends the extra points).</p>
</Pair>
<Pair title="Special">Some bloatmages conduct constant rituals involving leeches or exsanguination in an attempt to regulate their systems. These rituals, which must be undertaken daily during spell preparation, give the bloatmage the option of subtracting 1 point from any bloating rolls (see below) after the results are known, but at the price of a non-cumulative -2 penalty to Constitution. This penalty cannot be removed, save by the bloatmage abandoning the rituals for a day (also during spell preparation), which removes it immediately.</Pair>
</Ability>
<Ability id="bloat" icon={["boost","warning"]}>
<Pair single id="bloat">Bloat</Pair>
<Pair title="Free Action">A bloatmage can exert herself to instantly gain extra blood points, but doing so puts her at risk of a dangerous collapse.</Pair>
<Pair title="At 1st Level">The bloatmage can <em>bloat</em> once per day to gain 1d4 points.</Pair>
<Pair title="At 4th Level">She can <em>bloat</em> twice per day, and the die roll becomes 1d8.</Pair>
<Pair title="At 8th Level">She can <em>bloat</em> three times per day, and the roll becomes 1d12.</Pair>
<Pair title="Special"><p>If the bloatmage's current number of blood points is greater than her class level but less than or equal to twice her class level, she gains the <Link to="/misc/sickened">sickened</Link> condition.</p>
<p>If her exertions push her beyond twice her normal blood point level, she immediately flies into a homicidal rage, striking out randomly with her most damaging attacks and abilities at friends and foes alike for 1d6 rounds or until her blood pool is reduced to 0 (whichever comes first). At the end of the rage, her blood points drop to 0, her hit points drop to -1, and she begins <Link to="/misc/dying">dying</Link>.</p>
</Pair>
</Ability>
<Ability id="hemophilia" icon={["down"]}>
<Pair single id="hemophilia">Hemophilia</Pair>
<Pair title="Passive Ability">Bloatmages are particularly susceptible to <Link to="/rule/bleed">bleed</Link> effects, and the DC of any <Link to="/skill/heal">Heal</Link> check made to stop a bleed effect is 5 higher than normal. In addition, anytime a bleeding wound is inflicted on a bloatmage, she loses 1 blood point. This loss of blood points is cumulative for multiple bleed attacks, but not each time she takes damage from the same attack.</Pair>
</Ability>
<Ability id="corpulence" icon={["def","down"]}>
<Pair single id="corpulence">Corpulence</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Passive Ability">A bloatmage becomes so massive that her rolls of fatty, blood-laden flesh grant her a +1 natural armor bonus.</Pair>
<Pair title="At 7th Level">This bonus increases to +2 but reduces her speed by 10 feet. This penalty stacks with the penalty from the Bloatmage Initiate feat. This reduction in speed can never reduce the bloatmage's speed below 5 feet, nor does it affect magical flying effects.</Pair>
</Ability>
<Ability id="absorb-bloodline" icon={["power"]}>
<Pair single id="absorb-bloodline">Absorb Bloodline</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability"><p>A bloatmage can temporarily access all of the bloodline powers of a given <Link to="/ability/sorcerer_bloodlines">sorcerer bloodline</Link> as if she were a sorcerer of a level equaling her total arcane spellcaster level (including bloatmage levels) by consuming blood tied to that bloodline. By drinking 1 pint of fresh blood (which inflicts 1 point of <Link to="/rule/constitution_damage">Constitution damage</Link>) from a sorcerer with the given bloodline or from a creature affiliated with that bloodline, the bloatmage gains the ability to use the bloodline powers (but not bonus spells, proficiencies, and so on) as appropriate to her level for 1 hour. This ability is usable once per day and drinking the blood normally requires a full minute, but bloatmages with the <Link to="/feat/brew_potion">Brew Potion</Link> feat can distill the blood into a potion-sized draught that can be stored and consumed as a <strong className="hl">standard action</strong>.</p>
<p>Any bloodlines absorbed are in addition to the original bloodline of a bloatmage with sorcerer levels. Though the bloatmage gains no physical nourishment from drinking blood, this practice is likely responsible for many of the stories linking bloatmages and <Link to="/template/vampire">vampires</Link>.</p>
<p>In addition to sorcerers of the given bloodline, the following list presents a few examples of creatures whose blood is considered affiliated to a bloodline. There may be others who work equally well, at the GM's discretion.</p>
<ul>
<li><Link to="/sorcbloodline/aberrant">Aberrant</Link>: Any aberration.</li>
<li><Link to="/sorcbloodline/abyssal">Abyssal</Link>: Any chaotic evil outsider.</li>
<li><Link to="/sorcbloodline/arcane">Arcane</Link>: Any arcane caster, or any creature with an arcane spell or spell-like ability of at least 3rd-level.</li>
<li><Link to="/sorcbloodline/celestial">Celestial</Link>: Any good outsider.</li>
<li><Link to="/sorcbloodline/destined">Destined</Link>: Any creature able to cast divination spells.</li>
<li><Link to="/sorcbloodline/draconic">Draconic</Link>: Any dragon or creature with the dragon type.</li>
<li><Link to="/sorcbloodline/elemental">Elemental</Link>: Any creature with an elemental or energy subtype (air, cold, earth, fire, water), provided it has flesh and blood (such as a <Link to="/monster/salamander">salamander</Link>, but not a <Link to="/monster/fire_elemental">fire elemental</Link>).</li>
<li><Link to="/sorcbloodline/fey">Fey</Link>: Any fey or gnome.</li>
<li><Link to="/sorcbloodline/infernal">Infernal</Link>: Any lawful evil outsider.</li>
<li><Link to="/sorcbloodline/undead">Undead</Link>: Any undead creature with flesh and blood (such as vampires or <Link to="/monster/ghoul">ghouls</Link>, but not <Link to="/template/skeleton">skeletons</Link>).</li>
</ul>
</Pair>
</Ability>
</>};
const _brewkeeper = {title: "Brewkeeper", jsx: <><h2 id="pclass-brewkeeper-brewkeeper">Brewkeeper</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_the_righteous">Paths of the Righteous pg. 6</Link></p>
<p>Among the most ardent and celebrated members of Cayden Cailean's devoted are his brewkeepers, members of the Drunken God's faith who specialize in the creation of fine alcohol and magical concoctions.</p>
<ClassBlock prereqs feats="Brew Potion" skills="Craft (alchemy) 5 ranks or Profession (brewer) 5 ranks" deity="Cayden Cailean" spells="Able to cast 2nd-level spells or prepare 2nd-level extracts" ng cg al="Neutral good or chaotic good" />
<ClassBlock noAlign acro bluff climb craft diplo kl kr prof swim umd hd={8} skp={4} />
<h3 id="pclass-brewkeeper-class-features">Class Features</h3>
<ScrollContainer id="pclass-brewkeeper--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>+0</td>
<td>Distilled spells, faithful drinker</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Brew reservoir, helpful homebrew</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Harmful homebrew, potion master</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Helpful homebrew</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Brew specialization</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Helpful homebrew, harmful homebrew</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+4</td>
<td>+4</td>
<td>+2</td>
<td>Quick brewing</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+4</td>
<td>+4</td>
<td>+3</td>
<td>Helpful homebrew</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Harmful homebrew</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Helpful homebrew, true brewkeeper</td>
<td>+1 level of existing spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<Ability id="spells-per-day" icon={["info"]}>
<Pair single id="spells-per-day">Spells per Day</Pair>
<Pair title="Choice">A brewkeeper who has <Link to="/class/alchemist">alchemist</Link> levels can choose alchemist as the class to enhance with this ability, increasing her alchemist extracts per day.</Pair>
</Ability>
<Ability id="distilled-spells-su" icon={["magic"]}>
<Pair single id="distilled-spells-su">Distilled Spells (Su)</Pair>
<Pair title="Ability"><p>A brewkeeper can spend 1 minute distilling an extract or spell she has prepared or an unused spell slot into a draught. When she does so with an alchemist extract, the draught functions as if enhanced by the <Link to="/discovery/infusion">infusion</Link> discovery. Spells can be distilled only if they qualify to be created as a potion or oil from the spell but without the limitation of being a 3rd- or lower-level spell.</p>
<p>Once a draught is created, it persists for up to 24 hours, even if it is no longer in the brewkeeper's possession. After this point, the draught becomes inert and the brewkeeper regains the use of that extract or spell slot (although she must still prepare that slot normally, as if she had cast the spell or used the extract from that slot during the day). As long as the draught remains potent, it continues to occupy one of the brewkeeper's daily extract or spell slots.</p>
</Pair>
<Pair title="Special">A draught functions as a potion or oil, and can be used by any creature.</Pair>
</Ability>
<Ability id="faithful-drinker-ex" icon={["def"]}>
<Pair single id="faithful-drinker-ex">Faithful Drinker (Ex)</Pair>
<Pair title="Passive Ability">When a brewkeeper drinks a potion, elixir, mutagen, draught, or other magical beverage, the brewkeeper gains a +2 sacred bonus on Will saves for 1 round.</Pair>
</Ability>
<Ability id="brew-reservoir-su" icon={["power"]}>
<Pair single id="brew-reservoir-su">Brew Reservoir (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">A brewkeeper gains a reservoir of brew points that she can use to apply helpful or harmful homebrews to her draughts, extracts, and spells. A brewkeeper can add only one such effect to a single draught, extract, or spell at a time. The number of points in a <em>brew reservoir</em> is equal to 3 + her brewkeeper level. The <em>brew reservoir</em> is replenished whenever the brewkeeper prepares her spells or extracts.</Pair>
</Ability>
<Ability id="helpful-homebrew-su" icon={["boost"]}>
<Pair single id="helpful-homebrew-su">Helpful Homebrew (Su)</Pair>
<Pair title="At 2nd level">A brewkeeper can select either <Link to="/feat/extend_spell">Extend Spell</Link> or <Link to="/feat/tenacious_spell">Tenacious Spell</Link>.</Pair>
<Pair title="Swift Action">She can spend points from her <em>brew reservoir</em> to add the chosen metamagic effect to a spell as she casts it, an extract as she drinks it, or a draught as she creates it. She does not need to meet the feat's prerequisites in order to select the effect. Using this ability costs a number of brew points equal to the metamagic feat's level increase (minimum 1).</Pair>
<Pair title="At 4th Level">She can select another metamagic feat, and her list of choices becomes <Link to="/feat/empower_spell">Empower Spell</Link>, <Link to="/feat/fleeting_spell">Fleeting Spell</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, and the feat she didn't select at 2nd level.</Pair>
<Pair title="At 6th Level">She can select a 3rd feat, and <Link to="/feat/maximize_spell">Maximize Spell</Link> is added to the list of feats.</Pair>
<Pair title="At 8th Level">She can pick a 4th metamagic feat from the list.</Pair>
<Pair title="At 10th Level">She can pick her 5th metamagic feat from the list.</Pair>
</Ability>
<Ability id="harmful-homebrew-su" extraClasses="hasSubs" icon={["boost"]}>
<Pair single id="harmful-homebrew-su" flavor={<>A brewkeeper can enhance her attacks with a <em>harmful homebrew.</em></>}>Harmful Homebrew (Su)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Swift Action"><p>Whenever she hits a creature with a splash weapon or a touch spell, she can spend 1 brew point to add an effect to the spell or splash weapon. These additional effects caused by a <em>harmful homebrew</em> apply regardless of whether or not the target succeeds at any saving throws associated with the touch spell or splash weapon's normal affects.</p>
<p>The target can attempt a Fortitude save to avoid the effect of the <em>harmful homebrew</em> (DC = 10 + &frac12; the brewkeeper's caster level + the brewkeeper's highest mental ability score modifier). On a successful save, the target becomes <Link to="/misc/sickened">sickened</Link> for 1 round (as if suffering, temporarily, the effects of intoxication), but on a failed save, the target is afflicted with the <em>harmful homebrew's</em> effect, as chosen by the brewkeeper from the options below. Conditions inflicted by hindering homebrews don't stack.</p>
</Pair>
<Pair title="Special">In one swift action, she can apply a number of <em>harmful homebrews</em> equal to <Link to="/misc/one_third">one-third</Link> of her brewkeeper level.</Pair>
</Ability>
<Ability id="entangled" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="entangled">Entangled</Pair>
<Pair title="Ability">The target becomes <Link to="/rule/entangled">entangled</Link> in its gear until it spends a full-round action adjusting itself.</Pair>
</Ability>
<Ability id="fatigued" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="fatigued">Fatigued</Pair>
<Pair title="Ability">The target is <Link to="/misc/fatigued">fatigued</Link> for 1 round.</Pair>
</Ability>
<Ability id="prone" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="prone">Prone</Pair>
<Pair title="Ability">The target falls <Link to="/rule/prone">prone</Link>.</Pair>
</Ability>
<Ability id="confused" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="confused">Confused</Pair>
<Pair title="Prerequisites">6th-level brewkeeper</Pair>
<Pair title="Ability">The target is <Link to="/misc/confused">confused</Link> for 1 round.</Pair>
</Ability>
<Ability id="dazed" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="dazed">Dazed</Pair>
<Pair title="Prerequisites">6th-level brewkeeper</Pair>
<Pair title="Ability">The target is <Link to="/misc/dazed">dazed</Link> for 1 round.</Pair>
</Ability>
<Ability id="staggered" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="staggered">Staggered</Pair>
<Pair title="Prerequisites">6th-level brewkeeper</Pair>
<Pair title="Ability">The target is <Link to="/misc/staggered">staggered</Link> for 1 round.</Pair>
</Ability>
<Ability id="exhausted" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="exhausted">Exhausted</Pair>
<Pair title="Prerequisites">9th-level brewkeeper</Pair>
<Pair title="Ability">The target is <Link to="/misc/exhausted">exhausted</Link> for 1 round, and then fatigued for 1 round after that.</Pair>
<Pair title="Special">The brewkeeper must have applied the <em>fatigued</em> condition to the <em>harmful homebrew</em> before selecting this effect.</Pair>
</Ability>
<Ability id="nauseated" extraClasses="subAbility" icon={["lower"]}>
<Pair single id="nauseated">Nauseated</Pair>
<Pair title="Prerequisites">9th-level brewkeeper</Pair>
<Pair title="Ability">The target is <Link to="/misc/nauseated">nauseated</Link> for 1 round.</Pair>
</Ability>
<Ability id="potion-master-ex" icon={["boost"]}>
<Pair single id="potion-master-ex">Potion Master (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Move-Equivalent Action">A brewkeeper can add a chaser of alcohol when she drinks a potion or administers a potion to a willing creature. If she does so, she uses her own caster level instead of the potion's caster level when determining the effects of the potion. She can also apply the effects of a <em>helpful homebrew</em> to a potion at this time as if it were a draught she had created.</Pair>
</Ability>
<Ability id="brew-specialization-su" icon={["boost"]}>
<Pair single id="brew-specialization-su">Brew Specialization (Su)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability">A brewkeeper can apply the effects of two <em>helpful homebrews</em> or <em>harmful homebrews</em> instead of one when she takes a <strong className="hl">swift action</strong> to apply a <em>homebrew's</em> effect. She must still pay the full brew point cost for the <em>homebrews</em> she applies.</Pair>
</Ability>
<Ability id="quick-brewing-su" icon={["boost"]}>
<Pair single id="quick-brewing-su">Quick Brewing (Su)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Ability">A brewkeeper can create a draught as a <strong className="hl">full-round action</strong>.</Pair>
</Ability>
<Ability id="true-brewkeeper-su" icon={["boost"]}>
<Pair single id="true-brewkeeper-su">True Brewkeeper (Su)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">A brewkeeper can create a draught as part of a spell's normal casting time or as part of the action to draw an extract, effectively allowing her to spontaneously create draughts. In addition, she can apply up to three <em>homebrew</em> effects at once.</Pair>
<Pair title="Passive Ability">When the brewkeeper uses her <em>faithful drinker</em> ability, the sacred bonus granted applies to all saving throws for 1 round.</Pair>
</Ability>
</>};
const _brother_of_the_seal = {title: "Brother of the Seal", jsx: <><h2 id="pclass-brother_of_the_seal-brother-of-the-seal">Brother of the Seal</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_prestige">Paths of Prestige pg. 14</Link></p>
<p>In Kaer Maga, a city known for its secrets, one of the greatest mysteries is the massive eldritch seal hidden deep below Oriat. For centuries, this portal has been safeguarded by an order of monks known as the Brothers of the Seal, ensuring that none disturbed the mighty vault and unleashed what powers lay locked within. With the passage of time, however, the truth of what the seal hid was lost even to its guardians. As secret-keepers disappeared and records were lost, the Brothers of the Seal maintained their vigil but began to wonder what they guarded, and for whom, and realized that no one truly knew the answers anymore.</p>
<p>This realization and subsequent schism split the group into two factions. The Faithful believe they must keep the sacred trust of guardianship no matter who decreed it. The Scions, on the other hand, claim that promises to masters long gone need not be kept. Meanwhile, a marginalized third faction of the brotherhood has formed, composed of those who seek to unite their brethren once more.</p>
<ClassBlock prereqs feats="Improved Unarmed Strike,Stunning Fist" skills="Knowledge (arcana) 5 ranks" special={<><em>Flurry of blows</em> class feature</>} lg ln le al="Any lawful" />
<ClassBlock noAlign dd ke kh per sm spc stl hd={8} skp={4} />
<h3 id="pclass-brother_of_the_seal-class-features">Class Features</h3>
<ScrollContainer id="pclass-brother_of_the_seal--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Unarmed combat, water splitting stone</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Gatekeeper, trapfinding</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>Runefinding</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>Awesome Blow</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>Unsealing</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>Domino strike</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+4</td>
<td>+4</td>
<td>+4</td>
<td>Hands of stone</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+4</td>
<td>+4</td>
<td>+4</td>
<td>Rapid slam</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+5</td>
<td>+5</td>
<td>+5</td>
<td>Cascading strike</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+5</td>
<td>+5</td>
<td>+5</td>
<td>Unraveling</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">A Brother of the Seal gains no additional weapon or armor proficiencies.</td></tr></tbody></table>
<Ability id="unarmed-combat-ex" icon={["boost"]}>
<Pair single id="unarmed-combat-ex">Unarmed Combat (Ex)</Pair>
<Pair title="Ability">A Brother of the Seal's class levels stack with any <Link to="/class/monk">monk</Link> levels for the purposes of determining his <em>flurry of blows, stunning fist,</em> and <em>unarmed strike</em> class features (including determining damage dealt by his <em>unarmed strike</em> attacks).</Pair>
</Ability>
<Ability id="water-splitting-stone-ex" icon={["boost"]}>
<Pair single id="water-splitting-stone-ex">Water Splitting Stone (Ex)</Pair>
<Pair title="Passive Ability">When attacking an object, a Brother of the Seal ignores 1 point of <Link to="/rule/hardness">hardness</Link> per class level.</Pair>
</Ability>
<Ability id="gatekeeper-sp" icon={["magic"]}>
<Pair single id="gatekeeper-sp">Gatekeeper (Sp)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">A Brother of the Seal may select either <Link to="/spell/hold_portal">hold portal</Link> or <Link to="/spell/arcane_lock">arcane lock</Link>, and he gains the ability to cast the selected spell once per day. Once made, this choice cannot be reversed.</Pair>
<Pair title="At 6th Level">He may cast the spell twice a day.</Pair>
<Pair title="At 10th Level">He may cast the selected spell three times per day.</Pair>
</Ability>
<Ability id="trapfinding-ex" icon={["boost","power"]}>
<Pair single id="trapfinding-ex">Trapfinding (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">A Brother of the Seal adds <Link to="/misc/half">half</Link> his class level on <Link to="/skill/perception">Perception</Link> and <Link to="/skill/disable_device">Disable Device</Link> checks made to find or disarm traps, and he can use Disable Device to disarm magical traps.</Pair>
</Ability>
<Ability id="runefinding-ex" icon={["boost","power"]}>
<Pair single id="runefinding-ex">Runefinding (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Ability">A Brother of the Seal's <em>trapfinding</em> bonus becomes equal to his level while dealing with magical <Link to="/main/symbol_spells">glyphs, symbols, runes,</Link> and writings. In addition, he gains the <Link to="/talent/trap_spotter">trap spotter</Link> rogue talent, but it applies only to trapped magical writings.</Pair>
</Ability>
<Ability id="awesome-blow-ex" icon={["power","boost"]}>
<Pair single id="awesome-blow-ex">Awesome Blow (Ex)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Ability"><p>A Brother of the Seal gains <Link to="/feat/awesome_blow">Awesome Blow</Link> as a bonus feat, even if he does not meet the prerequisites, adding his Wisdom modifier on <em>awesome blow</em> combat maneuver checks and dealing damage to his target equal to that dealt by his unarmed strike. Hardness ignored by the Brother of the Seal's <em>water splitting stone</em> ability applies when determining damage dealt to an obstacle while using an <em>awesome blow</em> combat maneuver.</p>
<p>A Brother of the Seal can expend 1 ki point or one use of Stunning Fist in conjunction with this ability to affect a creature of his own size with an <em>awesome blow,</em> or 2 ki points or two uses of Stunning Fist to affect a creature one size larger. Using Stunning Fist or ki points in this fashion has no effect other than increasing the size of creature he can affect with his <em>awesome blow.</em></p>
</Pair>
<Pair title="At 8th Level">A Brother of the Seal can affect creatures up to his size with his Awesome Blow feat without expending a use of Stunning Fist or a ki point. In addition, he may affect a creature of any size larger than itself by spending 1 ki point or one use of Stunning Fist per size category of difference.</Pair>
</Ability>
<Ability id="unsealing-su" icon={["melee","touch","lower"]}>
<Pair single id="unsealing-su">Unsealing (Su)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Ability"><p>A Brother of the Seal can attempt to breach magical wards or protections, including abjurations, glyphs, runes, symbols, and other magical writings. He must touch the warded object, creature, or area - which can be done as part of an unarmed strike for normal damage or as a melee touch attack that deals no damage - and expend one use of Stunning Fist to dispel the effect (as <Link to="/spell/dispel_magic">dispel magic</Link>, caster level equal to his character level).</p>
<p>If the <em>unsealing</em> is successful, the effect is destroyed and the Brother of the Seal suffers no harm from it, even if it normally harms those who touch it. If the <em>unsealing</em> fails, the Brother of the Seal suffers any normal effects for touching the warded area, object, or creature, and it remains intact unless it would normally be destroyed upon being interacted with.</p>
</Pair>
</Ability>
<Ability id="domino-strike-ex" icon={["boost"]}>
<Pair single id="domino-strike-ex">Domino Strike (Ex)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Ability">When a Brother of the Seal's <em>awesome blow</em> combat maneuver succeeds and knocks his target into an obstacle (including another creature), he adds his class level to the normal 1d6 points of damage taken by the target and the obstacle.</Pair>
</Ability>
<Ability id="hands-of-stone-su" icon={["boost"]}>
<Pair single id="hands-of-stone-su">Hands of Stone (Su)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Ability">A Brother of the Seal increases his unarmed strike damage as though he were a creature <Link to="/misc/one_size_larger">one size larger</Link>.</Pair>
</Ability>
<Ability id="rapid-slam-ex" icon={["boost"]}>
<Pair single id="rapid-slam-ex">Rapid Slam (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">A Brother of the Seal can use his Awesome Blow feat once per round as part of a <em>flurry of blows.</em> Alternatively, he can make an <em>awesome blow</em> combat maneuver as part of a <Link to="/rule/charge">charge</Link> or as part of the same standard action he uses to perform another combat feat that involves an attack (such as <Link to="/feat/cleave">Cleave</Link> or <Link to="/feat/vital_strike">Vital Strike</Link>). He can still only make an <em>awesome blow</em> maneuver once per round regardless of how many attacks he makes.</Pair>
</Ability>
<Ability id="cascading-strike-ex" icon={["melee"]}>
<Pair single id="cascading-strike-ex">Cascading Strike (Ex)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Ability"><p>When a Brother of the Seal's <em>awesome blow</em> maneuver succeeds and knocks the target into another creature of its size or smaller, the Brother of the Seal may attempt an <em>awesome blow</em> combat maneuver at a -2 penalty against this second creature. If successful, the Brother deals his unarmed strike damage to this second target (rather than the normal damage for striking an obstacle) and knocks that target back 10 feet.</p>
<p>The Brother of the Seal can make additional <em>awesome blow</em> combat maneuvers each time a target strikes a creature behind it, with a cumulative -2 penalty for each additional target. All targets must be in a straight line. If a target is knocked simultaneously into several smaller creatures, the Brother can choose only one of them to affect with <em>cascading strike.</em></p>
</Pair>
</Ability>
<Ability id="unraveling-su" icon={["boost"]}>
<Pair single id="unraveling-su">Unraveling (Su)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">A Brother of the Seal's <em>unsealing</em> ability can destroy force effects and abjuration, conjuration, and evocation effects that create stationary barriers (such as <Link to="/spell/prismatic_sphere">prismatic sphere</Link>, <Link to="/spell/tiny_hut">tiny hut</Link>, or <Link to="/spell/wall_of_ice">wall of ice</Link>), even if the effect cannot normally be subjected to <Link to="/spell/dispel_magic">dispel magic</Link>.</Pair>
</Ability>
</>};
const _champion_of_irori = {title: "Champion of Irori", jsx: <><h2 id="pclass-champion_of_irori-champion-of-irori">Champion of Irori</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_prestige">Paths of Prestige pg. 16</Link></p>
<p>The little-known champions of Irori give their lives in service to the perfection and uplift of society, their ultimate goal to create a safe and orderly world within which each person can find and perfect her true purpose in service to the whole. In their ethos, only through the accumulated perfection of each individual can societal transformation truly occur. Though Irori's core teachings apply equally to good, evil, and neutral individuals, champions of Irori focus on embodying and promulgating the virtues of hard work, discipline, and devotion to the causes of justice, truth, and the pursuit of perfection. It is only through this pursuit that individuals can realize true joy and liberate themselves from the cycles of reincarnation to serve the Master of Masters in the life beyond life.</p>
<ClassBlock prereqs skills="Knowledge (religion) 5 ranks, 5 ranks total in Linguistics or other Knowledge skills" deity="Irori" special={<><em>Smite evil</em> class feature, <em>still mind</em> class feature</>} lg al="Lawful good" />
<ClassBlock noAlign acro diplo ea heal ka kd ke kg kh kl kna kno kp kr per sm spc hd={8} skp={4} />
<h3 id="pclass-champion_of_irori-class-features">Class Features</h3>
<ScrollContainer id="pclass-champion_of_irori--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Detect chaos, martial artist, smite chaos</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Ki pool, pursuit of knowledge</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>Sweeping smite (one target)</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>Valiant stand</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>Shield the weak</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>Skill mastery, sweeping smite (multiple targets)</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+4</td>
<td>+4</td>
<td>+4</td>
<td>Perfect opening</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+4</td>
<td>+4</td>
<td>+4</td>
<td>One finger</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+5</td>
<td>+5</td>
<td>+5</td>
<td>Perfect strike</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+5</td>
<td>+5</td>
<td>+5</td>
<td>Whirlwind smite</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><td colSpan={3} className="sw se">A champion of Irori gains no additional weapon or armor proficiencies.</td></tr></tbody></table>
<Ability id="detect-chaos-sp" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="detect-chaos-sp">Detect Chaos (Sp)</Pair>
<Pair title="Ability">This ability functions like a <Link to="/class/paladin">paladin's</Link> <em>detect evil</em> ability, but detects chaos instead of evil.</Pair>
</Ability>
<Ability id="detect-evil-sp" extraClasses="subAbility" icon={["power"]}>
<Pair single id="detect-evil-sp" flavor="Text from the paladin ability.">Detect Evil (Sp)</Pair>
<Pair title="Ability">At will, you can use <Link to="/spell/detect_evil">detect evil</Link>, as the spell.</Pair>
<Pair title="Move-Equivalent Action">You can concentrate on a single item or individual within 60 feet and determine if it is evil, learning the strength of its aura as if having studied it for 3 rounds. While focusing on one individual or object, you do not <em>detect evil</em> in any other object or individual within range.</Pair>
</Ability>
<Ability id="martial-artist-ex" icon={["boost"]}>
<Pair single id="martial-artist-ex">Martial Artist (Ex)</Pair>
<Pair title="Ability">The class levels of a champion of Irori stack with monk levels for determining the effect of his <em>AC bonus, flurry of blows, stunning fist,</em> and <em>unarmed strike</em> class features.</Pair>
</Ability>
<Ability id="smite-chaos-su" icon={["boost","power"]}>
<Pair single id="smite-chaos-su">Smite Chaos (Su)</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Ability"><p>A champion of Irori gains an additional use of his paladin's <em>smite evil</em> ability. In addition, he can choose to use his <em>smite evil</em> ability to <em>smite chaos</em> instead, affecting chaotic-aligned creatures and dealing 2 points of damage per class level on the first successful attack against outsiders with the chaotic subtype, chaotic-aligned aberrations, and fey.</p>
<p>Levels in this class stack with paladin levels for the purpose of determining how much damage a paladin of Irori deals to targets of his smite. A champion of Irori cannot have both a <em>smite evil</em> and <em>smite chaos</em> effect active at the same time; using one while the other is active immediately ends the older effect.</p>
</Pair>
<Pair title="At 8th Level">A champion of Irori gains an additional use of his <em>smite evil</em> ability.</Pair>
</Ability>
<Ability id="ki-pool-su" icon={["power"]}>
<Pair single id="ki-pool-su">Ki Pool (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability"><p>A champion of Irori gains a ki pool equal to <Link to="/misc/half">half</Link> his class level + his Wisdom modifier; this functions like the <Link to="/class/monk">monk</Link> ability of the same name, and levels in this class stack with levels in other classes that grant a ki pool.</p>
<p>In addition to the normal uses of this ki pool, a champion of Irori may expend 2 ki points to trigger either his <Link to="/ability/lay_on_hands">lay on hands</Link> ability (if he has it) or his <em>smite evil</em> ability. His class levels stack with paladin levels when determining the effect of such abilities.</p>
</Pair>
</Ability>
<Ability id="pursuit-of-knowledge-ex" icon={["boost","power"]}>
<Pair single id="pursuit-of-knowledge-ex">Pursuit of Knowledge (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">A champion of Irori adds &frac12; his class level on all <Link to="/skill/knowledge">Knowledge</Link> checks and can make Knowledge skill checks untrained.</Pair>
</Ability>
<Ability id="sweeping-smite-ex" icon={["boost"]}>
<Pair single id="sweeping-smite-ex">Sweeping Smite (Ex)</Pair>
<Pair title="Gained">At 3rd Level</Pair>
<Pair title="Standard Action">A champion of Irori can make a single unarmed strike while using his <em>smite evil</em> or <em>smite chaos</em> ability. If the attack hits, he can make another attack at the same bonus against an evil or chaotic creature adjacent to the first and also within reach. He gains the benefits of <em>smite chaos</em> or <em>smite evil</em> (whichever he was already using), except for additional damage for the first attack, against that creature until the beginning of his next turn. This does not require an additional daily use of <em>smite evil</em> or <em>smite chaos.</em></Pair>
<Pair title="At 6th Level">A champion of Irori can use this ability to attack any number of opponents, as long as each is within his threatened area and adjacent to the previous target.</Pair>
<Pair title="Special">This ability functions similarly to the <Link to="/feat/cleave">Cleave</Link> and <Link to="/feat/great_cleave">Great Cleave</Link> feats, but does not stack with them and does not result in an AC penalty.</Pair>
</Ability>
<Ability id="valiant-stand-su" icon={["boost"]}>
<Pair single id="valiant-stand-su">Valiant Stand (Su)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Passive Ability">A champion of Irori gains a sacred bonus on attack rolls and to AC equal to &frac12; his class level when adjacent to more than one opponent. He does not gain this bonus if he is also adjacent to an ally.</Pair>
</Ability>
<Ability id="shield-the-weak-su" icon={["protect"]}>
<Pair single id="shield-the-weak-su">Shield the Weak (Su)</Pair>
<Pair title="Gained">At 5th Level</Pair>
<Pair title="Immediate Action">Once per round, a champion of Irori can shield a number of adjacent allies equal to his Wisdom modifier from a burst, cone, line, or spread effect that allows a Reflex saving throw and which he and his allies are all affected by. The champion of Irori must forgo his own saving throw, but adjacent allies gain improved <Link to="/rule/cover">cover</Link> against the effect, providing a +4 bonus on Reflex saves and <Link to="/ability/improved_evasion">improved evasion</Link> against the effect.</Pair>
</Ability>
<Ability id="skill-mastery" icon={["power"]}>
<Pair single id="skill-mastery">Skill Mastery</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Ability">A champion of Irori becomes well practiced in a certain number of his skills. This ability functions exactly like the <Link to="/talent/skill_mastery">skill mastery</Link> advanced rogue talent.</Pair>
</Ability>
<Ability id="perfect-opening-ex" icon={["melee"]}>
<Pair single id="perfect-opening-ex">Perfect Opening (Ex)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Ability">Once per round a champion of Irori can make an attack of opportunity against an enemy he threatens when that enemy confirms a critical hit against the champion or an ally. The champion of Irori can make this attack of opportunity even if he would be killed or incapacitated by the critical hit, resolving the attack after the critical hit deals damage but before he falls unconscious or dies. If the champion of Irori's attack of opportunity hits, it is automatically a critical threat.</Pair>
</Ability>
<Ability id="one-finger-su" icon={["touch"]}>
<Pair single id="one-finger-su">One Finger (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Standard Action">A champion of Irori can resolve a single unarmed attack as a melee touch attack.</Pair>
</Ability>
<Ability id="perfect-strike-su" icon={["roll"]}>
<Pair single id="perfect-strike-su">Perfect Strike (Su)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Swift Action">A champion of Irori can expend 1 point from his ki pool to perfect the next unarmed attack he makes before the end of his turn. Attack and damage rolls are rolled twice and the champion of Irori selects which result to use.</Pair>
</Ability>
<Ability id="whirlwind-smite-ex" icon={["melee"]}>
<Pair single id="whirlwind-smite-ex">Whirlwind Smite (Ex)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Full-Round Action">A champion of Irori can make one unarmed strike against every creature he threatens, as if he possessed the <Link to="/feat/whirlwind_attack">Whirlwind Attack</Link> feat (though he can use it only with unarmed strikes). He can also trigger either his <em>smite evil</em> or <em>smite chaos</em> ability while doing so, gaining its benefits against every creature he attacks for a number of rounds equal to his Wisdom bonus.</Pair>
</Ability>
<Ability id="code-of-conduct" icon={["info","warning"]}>
<Pair single id="code-of-conduct">Code of Conduct</Pair>
<Pair title="Info"><p>A champion of Irori embraces law and goodness as other paladins do, conducting himself with honor and protecting the innocent; he loses all class features if he ever willingly commits an evil act.</p>
<p>A champion of Irori must avoid entanglements that would distract him from the pursuit of perfection, and may not incur debts nor give loans to others - though he is encouraged to give freely to those in need.</p>
<p>He likewise turns away potential followers of any sort, and may not recruit (and must discharge from service, if already acquired) any cohort, follower, animal companion, familiar, special mount, or similar creature.</p>
</Pair>
</Ability>
</>};
const _chernasardo_warden = {title: "Chernasardo Warden", jsx: <><h2 id="pclass-chernasardo_warden-chernasardo-warden">Chernasardo Warden</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_116_fangs_of_war">Pathfinder #116: Fangs of War pg. 68</Link></p>
<p>Chernasardo warden is a title that few can reasonably hope to earn. Among the freedom fighters, wardens have proven themselves again and again, taking on enemies that threaten the fate of Nirmathas. With their unmatched martial prowess and tactical skills, Chernasardo wardens are masters of the forest. They specialize in neutralizing enemies without being seen, but they are not a threat to be taken lightly even in close-quarters combat.</p>
<p>This title is earned only by those who have overcome insurmountable odds and survived unimaginable danger. There are just a handful of wardens alive at any given time, as it is a position that places one in constant peril. Wardens set themselves apart by wearing crests or armor fashioned from trophies won in battle. Traditionally, these were made from the horns or hide of great beasts of the Fangwood, but in recent years, regalia of high-ranking Molthuni officials has become more common. Only the Nirmathi forest marshal commands more respect than a warden among the Chernasardo Rangers.</p>
<ClassBlock prereqs bab={5} skills="Stealth 5 ranks, Survival 5 ranks" special="You must defeat an evil enemy of a CR 5 levels higher than your character level. This victory must be witnessed by a Chernasardo Ranger" ng n cg cn al="Any nonevil and nonlawful" />
<ClassBlock noAlign acro bluff climb dis dd ea ha intm kna per sm spc stl sur hd={8} skp={6} />
<h3 id="pclass-chernasardo_warden-class-features">Class Features</h3>
<ScrollContainer id="pclass-chernasardo_warden--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>Forest magic 1, unchained heart +2</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Aligned class, bonus feat</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Forest magic 2, guerrila tactics</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Aligned class, unchained heart +3</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Bonus feat, forest magic 3</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Advanced tactics, aligned class</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+2</td>
<td>+4</td>
<td>+4</td>
<td>Forest magic 4, unchained heart +4</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+3</td>
<td>+4</td>
<td>+4</td>
<td>Aligned class, bonus feat</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Forest magic 5, second tactic</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Aligned class, phantom strike</td>
</tr>
</tbody></table></ScrollContainer>
<table className="class p"><thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead><tbody><tr><th scope="row" rowSpan={2}>Weapons</th><td colSpan={2}>All <Link to="/main/equipment_weapons_simple">simple weapons</Link></td></tr><tr><td colSpan={2}>All <Link to="/main/equipment_weapons_martial">martial weapons</Link></td></tr><tr><th>Armor?</th><td colSpan={2}>Light armor</td></tr><tr><th className="sw">Shields?</th><td colSpan={2} className="se">Only <Link to="/eq-armor/buckler">bucklers</Link></td></tr></tbody></table>
<Ability id="forest-magic-sp" icon={["magic"]}>
<Pair single id="forest-magic-sp">Forest Magic (Sp)</Pair>
<Pair title="Ability"><p>A Chernasardo warden is one with the forest and gains a number of spell-like abilities due to this arboreal affinity. She uses her Chernasardo warden level as her caster level.</p>
<Block size="minimal">
<Row><Cell>List A</Cell><Cell><Link to="/spell/alarm">Alarm</Link>, <Link to="/spell/detect_snares_and_pits">detect snares and pits</Link>, <Link to="/spell/endure_elements">endure elements</Link>, <Link to="/spell/entangle">entangle</Link>, <Link to="/spell/jump">jump</Link>, <Link to="/spell/longstrider">longstrider</Link>, <Link to="/spell/pass_without_trace">pass without trace</Link></Cell></Row>
<Row><Cell>List B</Cell><Cell><Link to="/spell/fog_cloud">Fog cloud</Link>, <Link to="/spell/snare">snare</Link>, <Link to="/spell/spider_climb">spider climb</Link>, <Link to="/spell/spike_growth">spike growth</Link></Cell></Row>
<Row><Cell>List C</Cell><Cell><Link to="/spell/barkskin">Barkskin</Link>, <Link to="/spell/cure_light_wounds">cure light wounds</Link>, <Link to="/spell/darkvision">darkvision</Link>, <Link to="/spell/gravity_bow">gravity bow</Link>, <Link to="/spell/lead_blades">lead blades</Link>, <Link to="/spell/plant_growth">plant growth</Link>, <Link to="/spell/spectral_scout">spectral scout</Link></Cell></Row>
<Row><Cell>List D</Cell><Cell><Link to="/spell/commune_with_nature">Commune with nature</Link>, <Link to="/spell/cure_moderate_wounds">cure moderate wounds</Link>, <Link to="/spell/nondetection">nondetection</Link>, <Link to="/spell/sylvan_hideaway">sylvan hideaway</Link>, <Link to="/spell/tree_shape">tree shape</Link></Cell></Row>
<Row><Cell>List E</Cell><Cell><Link to="/spell/cure_serious_wounds">Cure serious wounds</Link>, <Link to="/spell/discern_lies">discern lies</Link>, <Link to="/spell/freedom_of_movement">freedom of movement</Link>, <Link to="/spell/tree_stride">tree stride</Link></Cell></Row></Block>
</Pair>
<Pair title="At 1st Level">She can select a spell from List A to gain as a spell-like ability, usable once per day.</Pair>
<Pair title="At 3rd Level">She gains a second spell-like ability from either List A or List B. Spell-like abilities selected from List A can now be used three times per day. Those from List B are usable once a day.</Pair>
<Pair title="At 5th Level">She gains a third spell-like ability from List A, B, or C. Spell-like abilities from List A can now be used five times a day. Those from List B can now be used three times a day. Those from List C are usable once a day.</Pair>
<Pair title="At 7th Level">She gains a fourth spell-like ability from List A, B, C, or D. Spell-like abilities from List B can now be used five times a day. Those from List C can now be used three times a day. Those from List D are usable once a day.</Pair>
<Pair title="At 9th Level">She gains a fifth spell-like ability from any List. Spell-like abilities from List C can now be used five times a day. Those from List D can now be used three times a day. Those from List E are usable once a day.</Pair>
</Ability>
<Ability id="unchained-heart-ex" icon={["def","boost"]}>
<Pair single id="unchained-heart-ex" flavor="A Chernasardo warden's free spirit goes far beyond simple stubbornness.">Unchained Heart (Ex)</Pair>
<Pair title="At 1st Level">She gains a +2 bonus on Will saving throws made against compulsions and mind-affecting effects. If she succeeds at this saving throw, the Chernasardo warden gains a +1 bonus on attack rolls against the source of the spell or effect for 1d4 rounds.</Pair>
<Pair title="At 4th Level">The bonus on saving throws increases to +3.</Pair>
<Pair title="At 7th Level">It becomes +4.</Pair>
</Ability>
<Ability id="aligned-class-ex" icon={["boost"]}>
<Pair single id="aligned-class-ex" flavor="Chernasardo wardens come from all walks of life, each offering a unique perspective and skill set.">Aligned Class (Ex)</Pair>
<Pair title="At 2nd Level">A Chernasardo warden must choose a class she belonged to before adding the prestige class to be her <em>aligned class.</em> She gains all the class features for one additional level of her <em>aligned class</em> as if she had gained a level in it. She still retains the Hit Dice, base attack bonus, saving throw bonuses, and skill ranks of the prestige class.</Pair>
<Pair title="At 4th Level">She gains the class features of an additional level of her <em>aligned class,</em> following the rules above.</Pair>
<Pair title="At 6th Level">She gains the class features of an additional level of her <em>aligned class,</em> following the rules above.</Pair>
<Pair title="At 8th Level">She gains the class features of an additional level of her <em>aligned class,</em> following the rules above.</Pair>
<Pair title="At 10th Level">She gains the class features of an additional level of her <em>aligned class,</em> following the rules above.</Pair>
</Ability>
<Ability id="bonus-feats" icon={["power"]}>
<Pair single id="bonus-feats">Bonus Feats</Pair>
<Pair title="At 2nd Level">A Chernasardo warden gains a bonus feat. She must meet the bonus feat's prerequisites. She can choose one from the following list: <Link to="/feat/broken_wing_gambit">Broken Wing Gambit</Link>, <Link to="/feat/combat_expertise">Combat Expertise</Link>, <Link to="/feat/combat_patrol">Combat Patrol</Link>, <Link to="/feat/delayed_spell">Delayed Spell</Link>, <Link to="/feat/greater_dirty_trick">Greater Dirty Trick</Link>, <Link to="/feat/improved_dirty_trick">Improved Dirty Trick</Link>, <Link to="/feat/learn_ranger_trap">Learn Ranger Trap</Link>, <Link to="/feat/overwatch_style">Overwatch Style</Link>, <Link to="/feat/overwatch_tactician">Overwatch Tactician</Link>, <Link to="/feat/overwatch_vortex">Overwatch Vortex</Link>, <Link to="/feat/paired_opportunists">Paired Opportunists</Link>, <Link to="/feat/quick_trapper">Quick Trapper</Link>, <Link to="/feat/shot_on_the_run">Shot on the Run</Link>, <Link to="/feat/silent_spell">Silent Spell</Link>, <Link to="/feat/spring_attack">Spring Attack</Link>, <Link to="/feat/still_spell">Still Spell</Link>, <Link to="/feat/target_of_opportunity">Target of Opportunity</Link>, <Link to="/feat/weapon_trick">Weapon Trick</Link>, and <Link to="/feat/whirlwind_attack">Whirlwind Attack</Link>.</Pair>
<Pair title="At 5th Level">She gains another feat, following the rules above.</Pair>
<Pair title="At 8th Level">She gains another feat, following the rules above.</Pair>
</Ability>
<Ability id="guerrilla-tactics-ex" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="guerrilla-tactics-ex" flavor="A Chernasardo warden is an expert at hit-and-run attacks, sabotage, and subterfuge.">Guerrilla Tactics (Ex)</Pair>
<Pair title="At 3rd Level">She can use the following <em>tactics</em> in combat. She can gain the bonus of only a single <em>tactic</em> at a time, but can switch between them as a <strong className="hl">swift action</strong>. If the Chernasardo warden becomes confused, frightened, panicked, or shaken, she cannot gain any bonuses from <em>guerrilla tactics</em> for as long as the condition persists.</Pair>
</Ability>
<Ability id="exploit-weakness" extraClasses="subAbility" icon={["down","melee"]}>
<Pair single id="exploit-weakness">Exploit Weakness</Pair>
<Pair title="Ability">When <Link to="/rule/flanking">flanking</Link> an enemy, a Chernasardo warden can forgo the +2 bonus on attack rolls from flanking until the start of her next turn in order to further punish the foe. On a successful hit against a flanked enemy while forgoing the attack bonus, the Chernasardo warden can perform a <Link to="/rule/disarm">disarm</Link>, <Link to="/rule/sunder">sunder</Link>, or <Link to="/rule/trip">trip</Link> combat maneuver against the target as a <strong className="hl">swift action</strong> at her full base attack bonus. This action still provokes attacks of opportunity as normal.</Pair>
</Ability>
<Ability id="sneak-attack" extraClasses="subAbility" icon={["power"]}>
<Pair single id="sneak-attack">Sneak Attack</Pair>
<Pair title="Ability">A Chernasardo warden gains <Link to="/ability/sneak_attack">sneak attack</Link> +1d6.</Pair>
<Pair title="At 6th Level">This increases to +2d6.</Pair>
<Pair title="At 9th Level">This becomes +3d6.</Pair>
</Ability>
<Ability id="sniping-prowess" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="sniping-prowess" flavor="The Chernasardo warden takes advantage of any available cover.">Sniping Prowess</Pair>
<Pair title="Passive Ability">Her penalty on <Link to="/skill/stealth">Stealth</Link> checks to snipe changes to -16.</Pair>
<Pair title="At 6th Level">The penalty changes to -12.</Pair>
<Pair title="At 9th Level">The penalty becomes -8.</Pair>
</Ability>
<Ability id="sprite-step" extraClasses="subAbility" icon={["boost","def"]}>
<Pair single id="sprite-step">Sprite Step</Pair>
<Pair title="Passive Ability">When moving through wooded terrain, the Chernasardo warden gains a +4 competence bonus on <Link to="/skill/acrobatics">Acrobatics</Link> and <Link to="/skill/climb">Climb</Link> checks. While climbing, she does not lose her Dexterity bonus to AC and does not take a penalty for climbing quickly.</Pair>
</Ability>
<Ability id="advanced-tactics-ex" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="advanced-tactics-ex">Advanced Tactics (Ex)</Pair>
<Pair title="Gained">At 6th Level</Pair>
<Pair title="Ability">A Chernasardo warden adds the following <em>tactics</em> to her list of choices.</Pair>
</Ability>
<Ability id="preemptive-strike" extraClasses="subAbility" icon={["power"]}>
<Pair single id="preemptive-strike" flavor="The Chernasardo warden strikes before her targets can react.">Preemptive Strike</Pair>
<Pair title="Ability">When acting during a surprise round, she can take one move action and one standard action. She cannot take a full-round action during a surprise round, as normal.</Pair>
</Ability>
<Ability id="trick-shot" extraClasses="subAbility" icon={["ranged"]}>
<Pair single id="trick-shot">Trick Shot</Pair>
<Pair title="Ability">This <em>tactic</em> allows the Chernasardo warden to attempt <Link to="/rule/dirty_trick">Dirty Trick</Link> combat maneuver checks with a ranged weapon at a -4 penalty.</Pair>
<Pair title="At 9th Level">This penalty changes to -2.</Pair>
</Ability>
<Ability id="second-tactic-ex" icon={["boost"]}>
<Pair single id="second-tactic-ex">Second Tactic (Ex)</Pair>
<Pair title="Gained">At 9th Level</Pair>
<Pair title="Ability">A Chernasardo warden is able to benefit from two <em>tactics</em> at a time. She can change one of these at a time as a <strong className="hl">swift action</strong>.</Pair>
</Ability>
<Ability id="phantom-strike-ex" icon={["boost","def","lower"]}>
<Pair single id="phantom-strike-ex" flavor="A Chernasardo warden becomes a true master of the battlefield.">Phantom Strike (Ex)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Ability">She can always move at her full speed across nonmagical difficult terrain and does not take movement penalties due to poor visibility.</Pair>
<Pair title="Ability">A number of times per day equal to her Intelligence modifier, when the Chernasardo warden deals weapon damage to an opponent who is unaware of her presence, she can deal an additional 2d6 points of precision damage or cause the target to <Link to="/misc/cower">cower</Link> for 2d6 rounds. The target receives a Will saving throw to negate the cowering effect (DC = 10 + half the Chernasardo warden's character level + her Intelligence modifier).</Pair>
</Ability>
</>};
const _crimson_templar = {hasJL:true,title: "Crimson Templar", jsx: <><div className="jumpList" id="pclass-crimson_templar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="pclass-crimson_templar-ex-crimson-templars">Ex-Crimson Templars</InnerLink></li></ul></div><h2 id="pclass-crimson_templar-crimson-templar">Crimson Templar</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_the_righteous">Paths of the Righteous pg. 8</Link></p>
<p>Even the most devout followers of good can recognize the need for ruthlessness when opposing true evil. The crimson templars of Ragathiel are taught that mercy is a virtue reserved for only those capable of accepting redemption. They must learn this lesson well, for they are trained to face the heartless legions of Hell. These women and men are Heaven's assassins, and they tread a bloody path so the oaths of others remain untarnished. Their mission is a thankless one, as righteous allies often view them as just a step away from corruption.</p>
<ClassBlock prereqs bab={6} feats="Power Attack,Vital Strike" deity="Ragathiel" weaponprof="Bastard sword" lg al="Lawful good" />
<ClassBlock noAlign bluff dis fly heal intm kp kr per sm sur hd={10} skp={2} />
<h3 id="pclass-crimson_templar-class-features">Class Features</h3>
<ScrollContainer id="pclass-crimson_templar--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+0</td>
<td>Fiendish studies +2 (move action), obedience, shield of wings (resist 5)</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Fiendish studies (swift action), ruthlessness, sneak attack +1d6</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Bonus feat, shield of wings (resist 10)</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Divine boon 1, heavenly fire</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Fiendish studies +4, sneak attack +2d6</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Bonus feat, shield of wings (resist 30)</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+4</td>
<td>+4</td>
<td>+2</td>
<td>Divine boon 2, immolate</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+4</td>
<td>+4</td>
<td>+3</td>
<td>Sneak attack +3d6</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Bonus feat, shield of wings (immunity)</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Divine boon 3, fiendish studies +6</td>
</tr>
</tbody></table></ScrollContainer>
<Ability id="fiendish-studies-ex" icon={["boost"]}>
<Pair single id="fiendish-studies-ex">Fiendish Studies (Ex)</Pair>
<Pair title="Move-Equivalent Action">A crimson templar can study an outsider with the evil subtype he can see. The crimson templar then gains a +2 bonus on <Link to="/skill/bluff">Bluff</Link>, <Link to="/skill/disguise">Disguise</Link>, <Link to="/skill/intimidate">Intimidate</Link>, <Link to="/skill/knowledge">Knowledge</Link>, <Link to="/skill/perception">Perception</Link>, <Link to="/skill/sense_motive">Sense Motive</Link>, <Link to="/skill/stealth">Stealth</Link>, and <Link to="/skill/survival">Survival</Link> checks against that outsider, and a +2 bonus on weapon attack rolls and weapon damage rolls against it. The DCs of crimson templar class abilities against that opponent increase by 2. A crimson templar can maintain these bonuses against only one evil outsider at a time; these bonuses remain in effect until either the outsider is dead or the crimson templar studies a new evil outsider.</Pair>
<Pair title="Ability">If a crimson templar deals sneak attack damage to an evil outsider, he can study that target as an <strong className="hl">immediate action</strong>, allowing him to apply his fiendish studies bonuses against that target (including to the weapon damage roll).</Pair>
<Pair title="At 2nd Level">A crimson templar can study an evil outsider as a move or <strong className="hl">swift action</strong>.</Pair>
<Pair title="At 5th Level">The bonuses on weapon attack rolls, damage rolls, and skill checks and to the DCs of crimson templar abilities against an evil outsider increase to +4. In addition, the crimson templar is able to maintain these bonuses against two evil outsiders at the same time.</Pair>
<Pair title="At 10th Level">The bonues become +6, and the crimson templar can maintain them against three evil outsiders at the same time.</Pair>
<Pair title="Special">The crimson templar can end these bonuses as a <strong className="hl">free action</strong>, allowing him to study another target. The bonuses from fiendish studies stack with any bonuses gained from the <Link to="/class/slayer">slayer's</Link> <em>studied target</em> ability or a <Link to="/class/ranger">ranger's</Link> <em>favored enemy</em> ability.</Pair>
</Ability>
<Ability id="obedience" icon={["power"]}>
<Pair single id="obedience">Obedience</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Ability">A crimson templar gains <Link to="/feat/deific_obedience">Deific Obedience</Link> as a bonus feat. If the crimson templar already has this feat or <Link to="/feat/celestial_obedience">Celestial Obedience</Link>, he instead gains a bonus combat feat.</Pair>
</Ability>
<Ability id="shield-of-wings-su" icon={["def","power"]}>
<Pair single id="shield-of-wings-su">Shield of Wings (Su)</Pair>
<Pair title="Gained">At 1st Level</Pair>
<Pair title="Passive Ability">A crimson templar gains fire <Link to="/umr/resistance">resistance</Link> 5.</Pair>
<Pair title="Swift Action"><p>A crimson templar can manifest a set of five burning wings from his back to gain a fly speed of 40 feet (average maneuverability) for a number of minutes equal to his crimson templar level. He can dismiss these wings as a <strong className="hl">move action</strong>, but any remaining duration is lost.</p>
<p>While the crimson templar has these wings, and for a number of minutes equal to the number of minutes the crimson templar had wings after the duration ends or the wings are dismissed, the crimson templar does not have the fire resistance or immunity granted by <em>shield of wings.</em></p>
</Pair>
<Pair title="At 3rd Level">The fire resistance becomes 10.</Pair>
<Pair title="At 6th Level">The fire resistance increases to 30.</Pair>
<Pair title="At 9th Level">The fire resistance becomes fire immunity.</Pair>
</Ability>
<Ability id="ruthlessness-ex" icon={["boost"]}>
<Pair single id="ruthlessness-ex">Ruthlessness (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">A crimson templar can use a <Link to="/eq-weapon/bastard_sword">bastard sword</Link> to deliver a <Link to="/misc/coup_de_grace">coup de grace</Link> to a <Link to="/misc/helpless">helpless</Link> opponent as a <strong className="hl">standard action</strong>.</Pair>
</Ability>
<Ability id="sneak-attack-ex" icon={["power"]}>
<Pair single id="sneak-attack-ex">Sneak Attack (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">This ability is like the <Link to="/ability/sneak_attack">rogue ability of the same name</Link>. The extra damage dealt is +1d6.</Pair>
<Pair title="At 5th Level">The extra damage becomes +2d6.</Pair>
<Pair title="At 8th Level">The extra damage increases to +3d6.</Pair>
<Pair title="Special">If a crimson templar gains sneak attack from another source, the bonuses to damage stack.</Pair>
</Ability>
<Ability id="bonus-feat" icon={["power"]}>
<Pair single id="bonus-feat">Bonus Feat</Pair>
<Pair title="At 3rd Level">The crimson templar gains a bonus <Link to="/main/combat_feat">combat feat</Link>.</Pair>
<Pair title="At 6th Level">He selects a second bonus combat feat.</Pair>
<Pair title="At 9th Level">He gains a third bonus combat feat.</Pair>
<Pair title="Special">He must still meet any prerequisites for these bonus feats.</Pair>
</Ability>
<Ability id="divine-boon" icon={["boost"]}>
<Pair single id="divine-boon">Divine Boon</Pair>
<Pair title="At 4th Level">The crimson templar gains Ragathiel's first boon.</Pair>
<Pair title="At 7th Level">He gains the second boon.</Pair>
<Pair title="At 10th Level">He gains the third boon.</Pair>
<Pair title="Special">This ability allows the crimson templar to access these boons earlier than with the <Link to="/feat/deific_obedience">Deific Obedience</Link> or <Link to="/feat/celestial_obedience">Celestial Obedience</Link> feat alone; it does not grant additional uses of the boons once the character reaches the necessary Hit Dice to earn the boons normally.</Pair>
</Ability>
<Ability id="heavenly-fire-su" icon={["boost"]}>
<Pair single id="heavenly-fire-su" flavor="The crimson templar can incinerate unaware evil foes with pure celestial flame.">Heavenly Fire (Su)</Pair>
<Pair title="Gained">At 4th Level</Pair>
<Pair title="Usage">1 time/day per crimson templar level</Pair>
<Pair title="Ability">If the crimson templar deals sneak attack damage to a creature he has successfully used his <em>fiendish studies</em> ability on, the sneak attack wreathes the target in crimson fire. The target must attempt a Fortitude saving throw (DC = 10 + the crimson templar's class level + his Charisma modifier). If the target fails this save, it takes an additional 1d6 points of damage per class level the crimson templar has. Half of this damage is fire damage, but the other half results directly from divine power and is therefore not subject to being reduced by resistance or immunity to fire-based attacks. On a successful save, the target takes the sneak attack damage as normal but does not take any of the <em>heavenly fire</em> damage.</Pair>
</Ability>
<Ability id="immolate-su" icon={["lower"]}>
<Pair single id="immolate-su">Immolate (Su)</Pair>
<Pair title="Gained">At 7th Level</Pair>
<Pair title="Ability">Whenever the crimson templar reduces a creature with an evil alignment to negative hit points with a sneak attack or <em>coup de grace,</em> the target must attempt a Fortitude saving throw (DC = 10 + the crimson templar's class level + his Charisma modifier). If the target fails this save, it is entirely disintegrated, leaving behind only a trace of fine ash (as per <Link to="/spell/disintegrate">disintegrate</Link>). If an evil target is reduced to negative hit points from the <em>heavenly fire</em> ability, it receives no saving throw against this effect. This ability has no effect if the target does not have an evil alignment.</Pair>
</Ability>
<h3 id="pclass-crimson_templar-ex-crimson-templars" data-hash-target>Ex-Crimson Templars</h3>
<p>A crimson templar who ceases to be lawful good or who kills any creature with a good alignment loses all crimson templar class features. He can't progress any further in levels as a crimson templar. He regains his abilities and advancement potential if he atones for his violations (as per <Link to="/spell/atonement">atonement</Link>), as appropriate.</p>
</>};
const _cyphermage = {title: "Cyphermage", jsx: <><h2 id="pclass-cyphermage-cyphermage">Cyphermage</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 57</Link>, <Link to="/source/inner_sea_magic">Inner Sea Magic pg. 44</Link></p>
<p>Based in the pirate city of Riddleport, <Link to="/rule/cyphermages">Cyphermages</Link> are students of ancient history and runic lore, with a particular focus on the monuments and magics of Thassilon. They are respected in some ways for their depth of knowledge about the history of the region, yet some people find them dangerously stubborn in their pursuit of secrets best left lost and in their borderline obsession with any scraps or fragments of rubble with markings that even remotely resemble runes. Like the legendary Cyphergate itself (an enormous rune-carved arch that spans the entrance to Riddleport's harbor), much of the labor of the Cyphermages seems to others to be wasted on pondering and searching for hidden meanings and sublime significance that simply may not exist. Nonetheless, Cyphermages are dogged in their pursuit of knowledge, often secretive not only with outsiders but also with one another, as each strives to uncover a forgotten scrap of lore, unearth a choice bit of Thassilonian architecture, or present a triumphant dissertation to his Cyphermage peers or to academics half a world away.</p>
<ClassBlock prereqs feats="Cypher Magic,Scribe Scroll" skills="Knowledge (arcana) 5 ranks, Knowledge (history) 5 ranks, Linguistics 5 ranks" languages={<>Two <Link to="/misc/languages">languages</Link> associated with Thassilon or Varisia (such as the ancient language of Thassilonian, regional languages like Varisian or Shoanti, or ancient languages like Aklo, Draconic, or Giant)</>} spells="Able to cast arcane spells" noAlign />
<ClassBlock noAlign app climb dd fly ka kd ke kg kh kl kna kno kp kr ling per spc sur umd hd={6} skp={4} />
<h3 id="pclass-cyphermage-class-features">Class Features</h3>
<ScrollContainer id="pclass-cyphermage--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+4</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+4</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Cypher lore</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
<tr>
<td>10th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Cypherlord</td>
<td>+1 level of arcane spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<Ability id="cypher-lore" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="cypher-lore">Cypher Lore</Pair>
<Pair title="Ability">As a Cyphermage gains levels, he begins mastering written magic such as scrolls, glyphs, and symbols. He also begins to discover ancient Thassilonian magics that further bolster his power. These discoveries are known collectively as <em>cypher lore.</em> At each level except for 10th, the Cyphermage learns a new way to enhance his magic, chosen from the list of <em>cypher lore</em> discoveries below.</Pair>
</Ability>
<Ability id="analyze-scroll-su" extraClasses="subAbility" icon={["power","boost"]}>
<Pair single id="analyze-scroll-su">Analyze Scroll (Su)</Pair>
<Pair title="Free Action">The Cyphermage can automatically discern the contents of a magic scroll, as if he were using <Link to="/spell/read_magic">read magic</Link>.</Pair>
<Pair title="Passive Ability">He gains an insight bonus equal to his Cyphermage level on <Link to="/skill/use_magic_device">Use Magic Device</Link> checks to cast spells from scrolls.</Pair>
</Ability>
<Ability id="bypass-symbol-su" extraClasses="subAbility" icon={["def"]}>
<Pair single id="bypass-symbol-su">Bypass Symbol (Su)</Pair>
<Pair title="Prerequisites">8th-level Cyphermage</Pair>
<Pair title="Immediate Action">When the Cyphermage attempts a saving throw against a magical <Link to="/main/symbol_spells">glyph, symbol, sigil,</Link> or similar written trap, he can attempt a <Link to="/skill/spellcraft">Spellcraft</Link> check against the same DC to delay the trap's effects for 1d6 rounds. Once the delay is over, the trap has its normal effect.</Pair>
</Ability>
<Ability id="defensive-scrollcaster-ex" extraClasses="subAbility" icon={["def"]}>
<Pair single id="defensive-scrollcaster-ex">Defensive Scrollcaster (Ex)</Pair>
<Pair title="Passive Ability">The Cyphermage gains a +4 bonus on concentration checks to cast spells defensively when casting spells from scrolls.</Pair>
</Ability>
<Ability id="enhance-scroll-su" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="enhance-scroll-su">Enhance Scroll (Su)</Pair>
<Pair title="Usage">A number of times/day equal to <Link to="/misc/one_third">one-third</Link> of his Cyphermage level (minimum 1).</Pair>
<Pair title="Swift Action">The Cyphermage can cause any scroll spell he reads to function using his caster level rather than the scroll's caster level.</Pair>
</Ability>
<Ability id="extended-scroll-su" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="extended-scroll-su">Extended Scroll (Su)</Pair>
<Pair title="Usage">A number of times/day equal to one-third of his Cyphermage level (minimum 1).</Pair>
<Pair title="Swift Action">The Cyphermage can double the duration of any spell he reads from a scroll as if the spell were modified by <Link to="/feat/extend_spell">Extend Spell</Link>.</Pair>
</Ability>
<Ability id="focused-scroll-su" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="focused-scroll-su">Focused Scroll (Su)</Pair>
<Pair title="Usage">A number of times/day equal to one-third of his Cyphermage level (minimum 1).</Pair>
<Pair title="Swift Action">The Cyphermage can add a bonus equal to twice his Intelligence modifier on any caster level checks attempted when activating a scroll spell, including checks to overcome spell resistance.</Pair>
</Ability>
<Ability id="giants-master-ex" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="giants-master-ex" flavor="The Cyphermage has unraveled several of Thassilon's methods of commanding and controlling giants.">Giant's Master (Ex)</Pair>
<Pair title="Prerequisites">6th-level Cyphermage</Pair>
<Pair title="Swift Action">Whenever he uses a mind-affecting spell or effect on a humanoid with the giant subtype, he increases the DCs of spells he casts by 2.</Pair>
</Ability>
<Ability id="glyph-finder-ex" extraClasses="subAbility" icon={["power"]}>
<Pair single id="glyph-finder-ex">Glyph Finder (Ex)</Pair>
<Pair title="Ability">The Cyphermage can locate <Link to="/spell/glyph_of_warding">glyphs of warding</Link>, <em>symbol</em> spells, and similar magical spell traps that use writing <Link to="/ability/trapfinding">as if he were a rogue</Link>. He can use <Link to="/skill/perception">Perception</Link> or <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> to notice such traps, and can use <Link to="/skill/disable_device">Disable Device</Link> or <Link to="/skill/spellcraft">Spellcraft</Link> to disable these types of traps.</Pair>
</Ability>
<Ability id="insightful-scroll-su" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="insightful-scroll-su">Insightful Scroll (Su)</Pair>
<Pair title="Usage">A number of times/day equal to one-third of his Cyphermage level (minimum 1).</Pair>
<Pair title="Swift Action">The Cyphermage can alter a spell he's casting from a scroll to use his own spellcasting ability score (for example, Intelligence for wizards) and relevant feats to set the save DC for the spell.</Pair>
</Ability>
<Ability id="rune-trap-ex" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="rune-trap-ex">Rune Trap (Ex)</Pair>
<Pair title="Prerequisites">6th-level Cyphermage</Pair>
<Pair title="Swift Action">Whenever the Cyphermage casts a spell that creates a trap that uses magical writing (such as <Link to="/spell/explosive_runes">explosive runes</Link>, <Link to="/spell/illusory_script">illusory script</Link>, <Link to="/spell/sepia_snake_sigil">sepia snake sigil</Link>, or a <em>symbol</em> spell), he can include Thassilonian runes in the writing. This increases the Perception DCs to notice it, Disable Device DCs to disarm it, and caster level DCs to dispel it by 4.</Pair>
</Ability>
<Ability id="swift-scrivener-ex" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="swift-scrivener-ex">Swift Scrivener (Ex)</Pair>
<Pair title="Ability">The Cyphermage can scribe up to two scrolls per day, so long as the total market price of all scrolls scribed that day does not exceed 1,000 gp.</Pair>
<Pair title="Passive Ability">The Cyphermage reduces the casting time of all <em>symbol</em> spells to 1 minute.</Pair>
</Ability>
<Ability id="swift-scroll-ex" extraClasses="subAbility" icon={["def"]}>
<Pair single id="swift-scroll-ex">Swift Scroll (Ex)</Pair>
<Pair title="Passive Ability">The Cyphermage does not provoke attacks of opportunity when retrieving a stored scroll.</Pair>
<Pair title="Ability">If the Cyphermage moves at least 10 feet, he can retrieve a scroll as a <strong className="hl">free action</strong> combined with his movement.</Pair>
</Ability>
<Ability id="thassilonian-focus-ex" extraClasses="subAbility" icon={["def"]}>
<Pair single id="thassilonian-focus-ex">Thassilonian Focus (Ex)</Pair>
<Pair title="Passive Ability">The Cyphermage chooses one of the seven schools of Thassilonian magic (if the Cyphermage is a <Link to="/arcaneschool/thassilonian_magic">Thassilonian Magic</Link> specialist, he must choose the same school of magic for his Thassilonian focus as he chose for his specialization). He gains a +2 insight bonus on all saving throws against spells and spell-like abilities from that school of magic.</Pair>
</Ability>
<Ability id="thassilonian-incantation-su" extraClasses="subAbility" icon={["boost","warning"]}>
<Pair single id="thassilonian-incantation-su">Thassilonian Incantation (Su)</Pair>
<Pair title="Ability">The Cyphermage has discovered a way to empower language-dependent spells when speaking Thassilonian. When he does so, the save DCs of the spells increase by 1, but those targeted by such a spell's effects must still be able to understand Thassilonian to be affected by it.</Pair>
<Pair title="Special">If the Cyphermage also has the <em>rune trap cypher lore,</em> the Cyphermage can include Thassilonian runes in any spell he casts that creates magical writing (such as a symbol or explosive runes). Doing so doubles the spell's casting time, but causes the spell effect to manifest at +1 caster level.</Pair>
</Ability>
<Ability id="thassilonian-summoning-ex" extraClasses="subAbility" icon={["boost"]}>
<Pair single id="thassilonian-summoning-ex" flavor="The Cyphermage has learned how to summon strange creatures to his aid when he casts certain summon monster spells.">Thassilonian Summoning (Ex)</Pair>
<Pair title="Prerequisites">6th-level Cyphermage</Pair>
<Pair title="Ability">He adds <Link to="/monster/sinspawn">sinspawn</Link> to the list of monsters he can conjure with <Link to="/spell/summon_monster_iii">summon monster III</Link>, <Link to="/monster/lamia">lamias</Link> to the list of monsters he can conjure with <Link to="/spell/summon_monster_vi">summon monster VI</Link>, and <Link to="/monster/shining_child">shining children</Link> to the list of monsters he can conjure with <Link to="/spell/summon_monster_ix">summon monster IX</Link>.</Pair>
</Ability>
<Ability id="cypherlord-su" icon={["def"]}>
<Pair single id="cypherlord-su">Cypherlord (Su)</Pair>
<Pair title="Gained">At 10th Level</Pair>
<Pair title="Passive Ability">A Cyphermage gains a +5 insight bonus on saving throws against the effects of magical symbols, glyphs, sigils, and similar writing-based spells and traps.</Pair>
<Pair title="Ability">He selects one of his <em>cypher lore</em> abilities that requires a swift action to activate; thereafter, he can activate that ability as a <strong className="hl">free action</strong>.</Pair>
</Ability>
</>};
const _daggermark_poisoner = {title: "Daggermark Poisoner", jsx: <><h2 id="pclass-daggermark_poisoner-daggermark-poisoner">Daggermark Poisoner</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_prestige">Paths of Prestige pg. 18</Link></p>
<p>Poison is a common weapon of cultures and nations across Golarion, but the craft reaches its acme in the city of Daggermark, the festering heart of the chaotic and war-torn River Kingdoms. Members of the Daggermark Poisoners' Guild and aspiring hopefuls experiment with their craft constantly, creating hundreds of potent toxins either to sell or use for their own nefarious purposes.</p>
<ClassBlock prereqs skills="Craft (alchemy) 5 ranks, Craft (traps) 5 ranks, Heal 5 ranks, Sleight of Hand 5 ranks" special="Poison use class ability. The character must craft at least 1,000 gp worth of poisons and donate them to the Daggermark Poisoners' Guild" noAlign />
<ClassBlock noAlign bluff dis ea heal soh stl hd={8} skp={4} />
<h3 id="pclass-daggermark_poisoner-class-features">Class Features</h3>
<ScrollContainer id="pclass-daggermark_poisoner--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>+0</td>
<td>Master poisoner, poison resistance +2, quick poisoning</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Toxic apothecary, toxic trick</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>Toxic manufactory, trapster +1</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>Poison resistance +4, toxic trick</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>Sneak attack +1d6, treacherous toxin</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>Swift poisoning, toxic trick, trapster +2</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+4</td>
<td>+2</td>
<td>+2</td>
<td>Poison resistance +6</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>Instantaneous toxicology, toxic trick</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>Poison immunity, trapster +3</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>Sneak attack +2d6, toxic trick</td>
</tr>
</tbody></table></ScrollContainer>
<p>The following are class features of the Daggermark poisoner prestige class.</p>
<p><strong>Weapon and Armor Proficiency:</strong> A Daggermark poisoner gains no additional weapon or armor proficiencies.</p>
<p><strong>Master Poisoner (Ex):</strong> A Daggermark poisoner adds 1/2 her level on Craft (alchemy) checks dealing with poison. In addition, she can use Craft (alchemy) to change the type of a poison with 1 hour of work and an alchemist's lab. If the Craft (alchemy) check (DC equals the poison's save DC) is successful, the poison's type changes to contact, ingested, inhaled, or injury; on a failed check, the poison is ruined.</p>
<p><strong>Poison Resistance (Ex):</strong> A Daggermark poisoner gains a +2 bonus on saves against poison, increasing to +4 at 4th level, +6 at 7th level, and total immunity at 9th level. <Link to="/class/alchemist">Alchemist</Link> levels stack with Daggermark poisoner levels when determining the effect of this ability.</p>
<p><strong>Quick Poisoning (Ex):</strong> A Daggermark poisoner can poison a weapon as a move action. She can create poisons with the Craft (alchemy) skill in half the normal amount of time.</p>
<p><strong>Toxic Apothecary (Ex and Sp):</strong> At 2nd level, a Daggermark poisoner can use <Link to="/spell/detect_poison">detect poison</Link> at will (range 5 feet, caster level equal to the Daggermark poisoner's class level) as a swift action. She gains a bonus equal to 1/2 her class level on Heal checks dealing with poison, and on a successful check she adds this bonus to the save bonus she provides her patient against the treated poison.</p>
<p><strong>Toxic Trick:</strong> At 2nd level and every two levels thereafter, a Daggermark poisoner learns a toxic trick. She can use a number of toxic tricks each day equal to her Intelligence modifier + 1/2 her class level. The save DC of any saving throw called for by a toxic trick is equal to 10 + the Daggermark poisoner's class level + her Intelligence modifier. Spell-like abilities have a caster level equal to her class level.</p>
<blockquote>
<p><strong>Choking Bomb (Su):</strong> As the <Link to="/ninjatrick/choking_bomb">ninja trick</Link>, but with a DC as noted above.</p>
<p><strong>Combine Poison (Ex):</strong> A Daggermark poisoner can combine two different poisons without reducing their efficacy, applying them to the same weapon, object, or trap. A creature exposed to the poisons must save against both.</p>
<p><strong>Concentrate Poison (Su):</strong> As the alchemist <Link to="/discovery/concentrate_poison">discovery</Link>.</p>
<p><strong>Launch Trap (Ex):</strong> As the ranger's <Link to="/arc-ranger/trapper">trapper</Link> archetype class feature.</p>
<p><strong>Poison Bomb (Ex or Su):</strong> As the <Link to="/ninjatrick/poison_bomb">ninja trick</Link>. A Daggermark poisoner must possess the <em>smoke bomb</em> toxic trick before selecting this trick.</p>
<p><strong>Poison Conversion (Su):</strong> As the alchemist <Link to="/discovery/poison_conversion">discovery</Link>.</p>
<p><strong>Poison Trap (Ex or Su):</strong> As the <Link to="/rangertrap/poison_trap">ranger trap</Link>.</p>
<p><strong>Slow-Acting Poison (Ex):</strong> When crafting a poison, a Daggermark poisoner may choose to create it with a delayed onset time. This delay must be at least 1 round but cannot be longer than 1 minute per class level.</p>
<p><strong>Smoke Bomb (Ex or Su):</strong> As the <Link to="/ninjatrick/smoke_bomb">ninja trick</Link>, but no ki points are required.</p>
<p><strong>Tailored Toxin (Ex):</strong> Choose one creature type (and subtype, for humanoids or outsiders). Poisons a Daggermark poisoner uses are particularly effective against creatures of this type, increasing the save DC by 2. This trick can be taken more than once; each time it applies to a different creature type (or subtype).</p>
<p><strong>Toxic Magic (Sp):</strong> Choose one of the following spells or alchemical extracts as a spell-like ability: <Link to="/spell/accelerate_poison">accelerate poison</Link>, <Link to="/spell/delay_poison">delay poison</Link>, <Link to="/spell/pernicious_poison">pernicious poison</Link>, <Link to="/spell/transmute_potion_to_poison">transmute potion to poison</Link>, or <Link to="/spell/venomous_bolt">venomous bolt</Link>. This trick can be taken more than once; each time it grants a different spell-like ability.</p>
</blockquote>
<p><strong>Toxic Manufactory (Ex):</strong> At 3rd level, when creating poisons or antitoxins a Daggermark poisoner can create a number of doses equal to her Intelligence modifier at one time (minimum 1). These additional doses do not increase the time required, but do increase the raw material cost accordingly. In addition, she uses the item's gp value as its sp value when determining progress made with her Craft (alchemy) checks. If the Daggermark poisoner has the <Link to="/feat/master_alchemist">Master Alchemist</Link> feat, she may create a number of doses of poison or antitoxin at one time equal to twice her Intelligence modifier and uses the item's pp value as its sp value when determining progress with her Craft (alchemy) checks.</p>
<p><strong>Trapster (Ex):</strong> At 3rd level, a Daggermark poisoner adds her class level on Perception skill checks made to locate traps and on Craft and Disable Device checks made with poisonous traps. A Daggermark poisoner also adds a +1 bonus on attack rolls, save DCs, and Perception and Disable Device DCs for poisoned traps she creates. This bonus increases by 1 at 6th level and again at 9th level.</p>
<p><strong>Sneak Attack (Ex):</strong> This is exactly like the <Link to="/ability/sneak_attack">rogue ability</Link> of the same name. The extra damage dealt increases by +1d6 at 5th level and again at 10th. If a Daggermark poisoner gets a sneak attack bonus from another source, the bonuses on damage stack.</p>
<p><strong>Treacherous Toxin (Ex):</strong> At 5th level, when a Daggermark poisoner makes a sneak attack with a poisoned weapon, she may forgo some of her sneak attack damage to increase the save DC of her poison, increasing the poison's save DC by 1 for every 1d6 points of sneak attack damage she forgoes.</p>
<p><strong>Swift Poisoning (Ex):</strong> At 6th level, a Daggermark poisoner can draw a vial of poison from her bag and apply it to a weapon as a swift action. This action does not provoke attacks of opportunity as long as she has at least one hand free.</p>
<p><strong>Instantaneous Toxicology (Ex):</strong> At 8th level, a Daggermark poisoner can create a poison as a full-round action if she succeeds at the Craft (alchemy) check and has the appropriate resources on hand to pay the creation cost. Poisons crafted in this way last up 10 minutes per class level before losing their potency. In addition, she can instead create an unstable toxin. An unstable toxin costs 1/10 its normal price (rather than 1/3), but is ruined if not used by the end of her next turn.</p>
</>};
const _daivrat = {title: "Daivrat", jsx: <><h2 id="pclass-daivrat-daivrat">Daivrat</h2>
<p><strong>Sources</strong> <Link to="/source/qadira_gateway_to_the_east">Qadira, Gateway to the East pg. 20</Link></p>
<p>The empire of Kelesh is built by genies, who create towering spires and opulent palaces for the padishah emperor in the hopes that a future ruler will set their kinsfolk free. But not all Qadiran mages see genies as creatures to be bested and enslaved. Instead of potential slaves, these daivrat ("brothers of genies") treat genies as powerful allies, wise counselors, and comrades-in-arms. Though few are foolish enough to consider liberating the thralls of the emperor, each daivrat considers herself a soldier, servant, or cousin to the genies.</p>
<p>Many are the names of the genies, and so similar that most cannot discern them. Yet the daivrat knows a djinni from a janni and the difference between a half-janni and a suli-janni. The daivrat is distinctly Qadiran, for no other land in Avistan or Garund has such a tradition of treating with the genie races. Good and neutral-aligned genies welcome a daivrat as a friend, and even hateful efreet know they can rely on their daivrat "friends," sometimes to the daivrat's detriment.</p>
<p><strong>Role:</strong> Daivrat fill the same role as standard spellcasters, plus they are effective as diplomats among the genie races and those allied with genie-kind.</p>
<p><strong>Alignment:</strong> Daivrat are respected by genies for their willingness to treat them as equals rather than potential slaves. They are never evil.</p>
<ClassBlock prereqs feats="Spell Focus|(conjuration)" skills="Knowledge (arcana) 7 ranks, Knowledge (planes) 7 ranks, Spellcraft 5 ranks" languages="Aquan, Auran, Ignan or Terran" spells="Ability to cast 3rd-level spells" special={<>The character must have had peaceful contact with a true genie (<Link to="/monster/djinni">djinni</Link>, <Link to="/monster/efreeti">efreeti</Link>, <Link to="/monster/marid">marid</Link>, or <Link to="/monster/shaitan">shaitan</Link>)</>} noAlign />
<ClassBlock noAlign app bluff craft diplo ka kp ling spc umd hd={6} skp={2} />
<h3 id="pclass-daivrat-class-features">Class Features</h3>
<ScrollContainer id="pclass-daivrat--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>Elemental focus, genie-tongue</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Spell-fetch (3rd)</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Genie's friend (+2)</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+2</td>
<td>Elemental attunement</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+2</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>Spell-fetch (6th)</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+3</td>
<td>Zhyen familiar</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+4</td>
<td>Greater elemental focus</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+4</td>
<td>Spell-fetch (8th)</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Genie's friend (+4)</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
<tr>
<td>10th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+5</td>
<td>Genie-kin</td>
<td>+1 level of existing arcane spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<p>All of the following are Class Features of the daivrat prestige class.</p>
<p><strong>Weapon and Armor Proficiency:</strong> A daivrat gains no proficiency with any weapon or armor.</p>
<p><strong>Spells:</strong> At the indicated levels, a daivrat gains new spells per day as if he had also gained a level in a spellcasting class he belonged to before adding the prestige class. He does not gain other benefits a character of that class would have gained, except for additional spells per day, spells known (if he is a spontaneous spellcaster), and an increased effective level of spellcasting. If a character had more than one spellcasting class before becoming a daivrat, he must decide to which class he adds the new level for purposes of determining spells per day.</p>
<p><strong>Elemental Focus (Su):</strong> At 1st level, the daivrat gains a measure of connection with elemental powers. Choose one of the following descriptors: acid, air, cold, earth, electricity, fire, or water. When casting spells of the chosen descriptor, the daivrat is considered to possess the <Link to="/feat/spell_focus">Spell Focus</Link> feat for that spell. Only one Spell Focus or <Link to="/feat/greater_spell_focus">Greater Spell Focus</Link> applies to the casting of a spell.</p>
<p><strong>Genie-Tongue:</strong> A daivrat is well-versed in communicating with genies and genie-kin. A daivrat gains a +2 bonus on Charisma-based checks to influence the attitudes of <Link to="/family/genie">genies</Link> and allies of genies, and a +4 bonus to Knowledge checks regarding genies.</p>
<p><strong>Spell-Fetch (Su):</strong> Once per day, while preparing spells (or spell slots, for spontaneous casters), a daivrat can conjure a minor genie to find an unusual spell for him. The daivrat chooses one spell he does not know, such as a spell from a prohibited school or from another class's spell list, and sends the genie to fetch magical energy matching that spell. The genie returns after 10 minutes and presents the daivrat with the matching spell energy.</p>
<p>If the daivrat casts spells like a wizard, for the next 24 hours he can prepare the fetched spell as if it were in his spellbook. If he casts spells like a sorcerer, for the next 24 hours he may cast the fetched spell as if he knew it.</p>
<p>At 2nd level, the genie can retrieve any spell of 3rd level or lower. At 5th level, the genie can retrieve any spell of 6th level or lower. At 8th level, the genie can retrieve any spell of 8th level or lower. The genie is incorporeal and has no other powers or abilities (it cannot be used to scout, send messages, and so on) and vanishes once it delivers the spell.</p>
<p>Preparing or casting the fetched spell is more difficult than using spells the daivrat actually knows. If the fetched spell is on the daivrat's spellcasting class's spell list, it is treated as 1 spell level higher than normal; otherwise it is treated as 2 spell levels higher than normal.</p>
<p><strong>Genie's Friend (Su):</strong> At 3rd level, a daivrat gains a +2 bonus to his caster level when conjuring genies. At 9th level, this bonus increases to +4.</p>
<p><strong>Elemental Attunement (Ex):</strong> At 4th level, the daivrat gains energy resistance 5 against acid, cold, electricity, or fire.</p>
<p><strong>Zhyen Familiar:</strong> At 6th level, a daivrat can select a <Link to="/monster/zhyen">zhyen</Link> to serve as his <Link to="/ability/familiar">familiar</Link>, replacing any familiar he already possesses, as if he had the <Link to="/feat/improved_familiar">Improved Familiar</Link> feat.</p>
<p><strong>Greater Elemental Focus (Su):</strong> At 7th level, the daivrat's connection with his chosen element deepens. When casting spells with the descriptor chosen for his elemental focus ability, the daivrat is now considered to possess the <Link to="/feat/greater_spell_focus">Greater Spell Focus</Link> feat. Only one Spell Focus or Greater Spell Focus applies to the casting of a spell.</p>
<p><strong>Genie-kin (Ex):</strong> At 10th level, the daivrat's type changes to outsider (native). He gains acid, cold, electricity, and fire resistance 5, resistance 10 against his chosen energy type from his elemental attunement ability, and damage reduction 5/-.</p>
</>};
const _darechaser = {title: "Darechaser", jsx: <><h2 id="pclass-darechaser-darechaser">Darechaser</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_the_righteous">Paths of the Righteous pg. 10</Link></p>
<p>While Kurgess's faithful thrive in sporting arenas, they understand that nature itself creates the greatest obstacle courses. The athletic fanatics known as darechasers seek out these untamed obstacles as challenges against which to test their strength. In order to continue improving, darechasers must often resort to besting their own records. Sometimes a darechaser will even bet against herself, only to strain to prove herself wrong and amaze bystanders. Darechasers travel widely and delight in both officiating competitions and performing physical feats that inspire a new generation of athleticism. Some even go so far as to use sports as a form of diplomacy, settling disputes with athletic competitions.</p>
<ClassBlock prereqs bab={5} feats="Athletic" skills="Acrobatics 5 ranks, Climb 5 ranks, Swim 5 ranks" deity="Kurgess" noAlign lg ng cg al="Lawful good, neutral good, or chaotic good" />
<ClassBlock noAlign acro climb ea ha per perf ride sm swim hd={10} skp={4} />
<h3 id="pclass-darechaser-class-features">Class Features</h3>
<ScrollContainer id="pclass-darechaser--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+0</td>
<td>Adrenaline rush +1, dare +1d6</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Adrenaline deed</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Adrenaline rush +2</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>Adrenaline deed</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Adrenaline rush +3, dare +1d8</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>Adrenaline deed</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+4</td>
<td>+4</td>
<td>+2</td>
<td>Adrenaline rush +4</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+4</td>
<td>+4</td>
<td>+3</td>
<td>Adrenaline deed</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Adrenaline rush +5</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+5</td>
<td>+5</td>
<td>+3</td>
<td>Adrenaline deed, dare +1d10, record breaker</td>
</tr>
</tbody></table></ScrollContainer>
<p>Below are the class features of the darechaser prestige class.</p>
<p><strong>Adrenaline Rush (Ex):</strong> A darechaser can call upon her inner reserves of strength and speed as a free action to overcome otherwise insurmountable obstacles. A darechaser can harness this energy for a number of rounds per day equal to 4 + her Constitution modifier. At each level after 1st, she can use adrenaline rush for an additional 2 rounds. Temporary increases to Constitution do not allow her to use this ability for additional rounds per day. If she has the rage class feature, she can expend rounds of rage to activate and sustain her adrenaline rush (e.g. for making Constitution checks).</p>
<p>While experiencing an adrenaline rush, a darechaser gains a +1 bonus on Acrobatics, Climb, Constitution, Dexterity, Escape Artist, Ride, Strength, and Swim checks. This bonus increases by 1 at 3rd level and every 2 levels thereafter (maximum +5).</p>
<p>A darechaser can end her adrenaline rush as a free action and is fatigued afterward for a number of rounds equal to double the number of rounds she used this ability. A darechaser can't begin an adrenaline rush while fatigued or exhausted. If she falls unconscious, she can choose to continue her adrenaline rush.</p>
<p><strong>Dare (Ex):</strong> As a swift action while using her adrenaline rush, a darechaser can expend a round of her adrenaline rush to dare herself to accomplish a great deed. Although many announce these dares aloud, the ability functions as long as she can coherently and mentally articulate her dare; she cannot use this ability while confused, dazed, stunned, or panicked. She can use it while using the rage class feature, but only if she loudly announces the dare (treat this as having audible components - it can be defeated by magical silence). Once she declares her dare, the darechaser can add 1d6 to the result of any one attack roll, saving throw, or other check that directly helps her fulfill the dare. If the result of the d6 roll is a natural 6, she can roll another 1d6 and add it to the check. She can continue to do this as long as she rolls natural 6s, up to a number of times equal to her Constitution modifier (minimum 1). At 5th level, she can instead add 1d8 to the result of one check to fulfill a dare, rolling an additional die only if she rolls a natural 8. At 10th level, she can instead add 1d10 to the result of one check, rolling an additional die only if she rolls a natural 10.</p>
<p>A darechaser thrives on challenging herself to accomplish difficult goals, and she receives little satisfaction when fulfilling easy objectives. If her check succeeded only because of the additional die's (or dice's) result, she benefits from one of the following effects (chosen by her) immediately after fulfilling the dare. If she succeeds at the check despite the added die's result, she gains no additional benefit.</p>
<blockquote>
<p><strong>Daring Endurance:</strong> The darechaser immediately gains temporary hit points equal to 1d8 + her class level. These temporary hit points last for the duration of her adrenaline rush and stack with any temporary hit points granted by the unstoppable adrenaline deed.</p>
<p><strong>Daring Finish:</strong> The darechaser doesn't become fatigued if she ends her adrenaline rush before the end of her next turn.</p>
<p><strong>Daring Persistence:</strong> The darechaser immediately regains 1d2 rounds of her adrenaline rush ability.</p>
</blockquote>
<p><strong>Adrenaline Deed (Ex):</strong> As a darechaser gains experience, she learns to leverage her adrenaline in new ways. At 2nd level and every 2 levels thereafter, she gains an adrenaline deed from the following list that grants her additional benefits while she is using her adrenaline rush ability. She can't choose an individual adrenaline deed more than once.</p>
<blockquote>
<p><strong>Dare-Driven:</strong> If the darechaser adds 1d8 to a roll as a part of a dare, she can roll again and add the result if she rolls a natural 7 or 8 (not just an 8). If she rolls 1d10, she instead rolls again on a result of a natural 9 or 10.</p>
<p><strong>Diehard Performer:</strong> The darechaser adds her adrenaline rush bonus on all Perform checks and <Link to="/rule/performance_combat">performance combat checks</Link>.</p>
<p><strong>Impossible Speed:</strong> The darechaser's base speed increases by 10 feet. At 6th level, her speed instead increases by 20 feet, and at 10th level it increases by 30 feet.</p>
<p><strong>Mounted Adrenaline:</strong> The darechaser shares the base effects of her adrenaline surge (but not any adrenaline deeds) with her mount, as long as the darechaser is mounted on it or adjacent to it.</p>
<p><strong>Powerful Climber:</strong> The darechaser gains a natural climb speed equal to her land speed.</p>
<p><strong>Powerful Leaper:</strong> The darechaser always counts as having a running start when jumping, and she triples her adrenaline rush bonus on Acrobatics checks to jump.</p>
<p><strong>Powerful Swimmer:</strong> The darechaser gains a natural swim speed equal to her land speed.</p>
<p><strong>Unstoppable:</strong> When the darechaser begins her adrenaline rush, she gains a number of temporary hit points equal to 2 &times; her class level. These temporary hit points last for the duration of her adrenaline rush. In addition, she doubles her adrenaline rush bonus on Constitution checks to stabilize while dying.</p>
<p><strong>Untouchable:</strong> The darechaser gains a +1 dodge bonus to her Armor Class. At 6th level this increases to +2, and at 10th level it increases to +3.</p>
</blockquote>
<p><strong>Record Breaker (Ex):</strong> At 10th level, a darechaser can push herself to surpass known mortal limits. Once per day, she can use her dare ability to add 2 &times; the normal number of bonus dice to a d20 roll. If she applies this benefit to a check modified by her adrenaline rush, she instead rolls and adds 3 &times; the number of bonus dice.</p>
</>};
const _dawnflower_anchorite = {title: "Dawnflower Anchorite", jsx: <><h2 id="pclass-dawnflower_anchorite-dawnflower-anchorite">Dawnflower Anchorite</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_the_righteous">Paths of the Righteous pg. 12</Link></p>
<p>Although most of Sarenrae's worshipers seek to aid others or seek out those villains who can be redeemed, a rare few instead raise their eyes in awe of the greatest of Sarenrae's gifts to mortals: the sun. These Dawnflower anchorites hope to receive enlightenment in their retreat to the wilds so that they can, some day, return to civilization and use their newfound grace to help heal the church's wounds.</p>
<ClassBlock prereqs skills="Knowledge (nature) 5 ranks or Knowledge (religion) 5 ranks" deity="Sarenrae" spells="Able to cast 2nd-level spells" ng al="Neutral good" />
<ClassBlock noAlign climb fly ha heal kg kna kr per ride spc sur swim hd={8} skp={4} />
<h3 id="pclass-dawnflower_anchorite-class-features">Class Features</h3>
<ScrollContainer id="pclass-dawnflower_anchorite--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>Solar invocation +1</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Credence</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Bask in radiance</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>credence</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Solar invocation +2 (move action)</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Credence</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+2</td>
<td>+4</td>
<td>+4</td>
<td>Sunbeam</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+3</td>
<td>+4</td>
<td>+4</td>
<td>Credence</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Solar Invocation +3</td>
<td>+1 level of existing spellcasting class</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Credence, Dawnflower invocation, solar invocation (swift action)</td>
<td>+1 level of existing spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<p>The following are the class features of the Dawnflower anchorite prestige class.</p>
<p><strong>Solar Invocation (Su):</strong> A Dawnflower anchorite can harness the sun's life-giving warmth to protect the innocent and smite the wicked. At 1st level, he can invoke the sun as a standard action, granting him a +1 competence bonus on attack rolls and damage rolls against evil creatures and adding 1 to the DC of his spells and domain powers (if any) against evil creatures. The bonus on attack rolls and damage rolls increases to +2 at 5th level and +3 at 9th level. If a Dawnflower anchorite has an animal companion, the companion also gains the competence bonus on attack and damage rolls while this ability is active.</p>
<p>A Dawnflower anchorite can invoke the sun for a number of rounds per day equal to twice his Dawnflower anchorite class level + his Charisma modifier. Maintaining this ability on subsequent rounds is a free action. These bonuses apply only when the Dawnflower anchorite is standing in an outdoor area of dim light, normal light, or bright light, and only while he is clearly presenting his holy symbol or any scimitar.</p>
<p>At 5th level, a Dawnflower anchorite can invoke the sun as a move action instead of a standard action. At 10th level, he can invoke the sun as a swift action.</p>
<p><strong>Credence:</strong> Each Dawnflower anchorite develops a personal credence that guides his worship of Sarenrae. He gains a credence at 2nd level and again every 2 class levels thereafter. Each credence can be chosen only once unless noted otherwise.</p>
<p><strong>Dervish Dance:</strong> The Dawnflower anchorite gains <Link to="/feat/dervish_dance">Dervish Dance</Link> as a bonus feat.</p>
<p><strong>Divine Light (Su):</strong> The Dawnflower anchorite can use solar invocation indoors or underground, provided he is in an area of dim light, normal light, or bright light. He can use solar invocation 2 additional rounds per day.</p>
<p><strong>Extra Invocations (Ex):</strong> The Dawnflower anchorite can use solar invocation for twice as many rounds per day as normal.</p>
<p><strong>Focused Class Feature:</strong> Choose one of the following class features: animal companion, bane, bardic performance, blessings, channel energy, domain, favored enemy, favored terrain, sacred weapon, or wild shape. The character adds his Dawnflower anchorite class levels to his effective class level in one class of his choice for the purpose of determining the effects of the chosen class feature. This credence can be selected twice, but the Dawnflower anchorite must select a different class feature each time.</p>
<p><strong>Shining Servants:</strong> The Dawnflower anchorite gains <Link to="/feat/sunlight_summons">Sunlight Summons</Link> as a bonus feat.</p>
<p><strong>Solar Defense (Su):</strong> While using solar invocation, the Dawnflower anchorite adds his competence bonus on attack rolls to his Armor Class as a sacred bonus and to Reflex saving throws as a dodge bonus. The Dawnflower anchorite can select this credence twice - the second time he does so, the bonus to Armor Class and on Reflex saves also applies to any companions who gain bonuses from the Dawnflower anchorite's solar invocation.</p>
<p><strong>Solar Weapons (Su):</strong> While using solar invocation, the Dawnflower anchorite can select one weapon (natural or manufactured) wielded by a creature affected by his solar invocation. That weapon gains the <Link to="/magic-enh/flaming">flaming</Link> weapon special ability for as long as the Dawnflower anchorite's solar invocation persists. A Dawnflower anchorite can select this credence twice - the second time he does so, the credence grants the <Link to="/magic-enh/flaming_burst">flaming burst</Link> special ability instead of flaming to the selected weapon. At 5th level, the Dawnflower anchorite can grant two weapons this ability; at 10th level, he can grant up to three weapons this ability.</p>
<p><strong>Sun Blade (Su):</strong> Any weapon wielded by the Dawnflower anchorite is treated having the undead-<Link to="/magic-enh/bane">bane</Link> special ability against undead who are particularly harmed by sunlight. Ranged weapons impart this ability to any ammunition fired from the weapon. All weapons wielded by the Dawnflower anchorite shed light as per a <Link to="/eq-misc/sunrod">sunrod</Link>, unless the Dawnflower anchorite chooses to suppress this light as a move action (the light activates again automatically the next time the anchorite draws the weapon).</p>
<p><strong>Sun's Mercy (Su):</strong> Any creature that gains a competence bonus on attack rolls from the Dawnflower anchorite's solar invocation can deal nonlethal damage with a lethal weapon without taking the usual -4 penalty on attack rolls.</p>
<p><strong>Bask in Radiance (Su):</strong> At 3rd level, when a Dawnflower anchorite uses his solar invocation ability, he can designate any number of allies within 30 feet to gain the bonuses granted by solar invocation for as long as he maintains the ability.</p>
<p><strong>Sunbeam (Sp):</strong> At 7th level, a Dawnflower anchorite gains the ability to cast <Link to="/spell/sunbeam">sunbeam</Link> once per day as a spell-like ability. His caster level is equal to his Hit Dice, and the save DC is Charisma-based. At 10th level, the Dawnflower anchorite can use this ability twice per day.</p>
<p><strong>Dawnflower Invocation (Su):</strong> At 10th level, a Dawnflower anchorite is able to, once per day, use his solar invocation ability for 1 minute. The Dawnflower anchorite can also use this ability indoors or underground. While using Dawnflower invocation, all bonuses gained from solar invocation increase by 1. Using this ability doesn't cost rounds per day of solar invocation.</p>
</>};
const _dawnflower_dissident = {title: "Dawnflower Dissident", jsx: <><h2 id="pclass-dawnflower_dissident-dawnflower-dissident">Dawnflower Dissident</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_prestige">Paths of Prestige pg. 20</Link></p>
<p>The church of Sarenrae is known across Golarion for its benevolence. In some regions, it is a faith that seeks little more than the succor and relief of suffering wherever it can be found, a warming and cleansing flame that banishes chill, darkness, and despair. Elsewhere, Sarenrae's faith is a flame that not only cleanses but scourges the wicked, seeing injustice and cruelty as a wound that must be cauterized. Perhaps unsurprisingly for a faith built upon such incandescent passion and verve, the servants of Sarenrae don't always agree on the best methods to carry out their goddess's will, and their disagreements become heated, often to the point of violent conflict.</p>
<p>Dawnflower dissidents arise to deal with schism and heresy within their own faith, seeking either to expunge or heal the divisions that plague their religion. In order to avoid identification by hostile eyes, Dawnflower dissidents must constantly work in secret, and eschew holy symbols for more discreet shows of faith, such as tattoos or well-hidden pieces of jewelry.</p>
<ClassBlock prereqs feats="Dervish Dance,Weapon Finesse" skills="Bluff 5 ranks, Disguise 5 ranks, Knowledge (religion) 5 ranks, Sleight of Hand 5 ranks" deity="Sarenrae" spells={<>Able to cast <Link to="/spell/daylight">daylight</Link> as a divine spell</>} noAlign />
<ClassBlock noAlign bluff diplo dis kh kl kr per perf sm soh stl hd={8} skp={2} />
<h3 id="pclass-dawnflower_dissident-class-features">Class Features</h3>
<ScrollContainer id="pclass-dawnflower_dissident--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+0</td>
<td>+1</td>
<td>+1</td>
<td>Divine deception, Eschew Materials</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Secret caster</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Schismatic apostle</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+2</td>
<td>Burning blade (flaming)</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>&mdash;</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+2</td>
<td>+3</td>
<td>+3</td>
<td>Shift blame</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+2</td>
<td>+4</td>
<td>+4</td>
<td>&mdash;</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+3</td>
<td>+4</td>
<td>+4</td>
<td>Burning blade (flaming burst)</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Morning light</td>
<td>+1 level of spellcasting class</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+3</td>
<td>+5</td>
<td>+5</td>
<td>Flight of the phoenix</td>
<td>+1 level of spellcasting class</td>
</tr>
</tbody></table></ScrollContainer>
<p>The following are class features of the Dawnflower dissident prestige class.</p>
<p><strong>Weapon and Armor Proficiency:</strong> A Dawnflower dissident gains no additional weapon or armor proficiencies.</p>
<p><strong>Divine Deception (Ex):</strong> A Dawnflower dissident adds a sacred bonus equal to 1/2 his level on Bluff or Sense Motive checks to send, interpret, or intercept coded messages, and increases the DC of Spellcraft checks made to identify his spells by the same amount. He also adds the following spells to his spell list: <Link to="/spell/illusion_of_calm">illusion of calm</Link> (1st), <Link to="/spell/rope_trick">rope trick</Link> (2nd), <Link to="/spell/nondetection">nondetection</Link> (3rd), <Link to="/spell/detect_scrying">detect scrying</Link> (4th), <Link to="/spell/mages_private_sanctum">mage's private sanctum</Link> (5th), <Link to="/spell/veil">veil</Link> (6th), <Link to="/spell/mages_magnificent_mansion">mage's magnificent mansion</Link> (7th), <Link to="/spell/screen">screen</Link> (8th), and <Link to="/spell/communal_mind_blank">communal mind blank</Link> (9th). In addition, the duration of these spells doubles when they target worshipers of Sarenrae (including the caster). This does not affect the level of the spell or its casting time, and does not stack with feats or effects such as <Link to="/feat/extend_spell">Extend Spell</Link>.</p>
<p><strong>Eschew Materials:</strong> A Dawnflower dissident gains <Link to="/feat/eschew_materials">Eschew Materials</Link> as a bonus feat, and he can ignore any divine focus (holy symbol) components for his spells.</p>
<p><strong>Secret Caster (Ex):</strong> At 2nd level, a Dawnflower dissident can disguise his spellcasting with a Bluff check (for spells with verbal components), opposed by the observer's Sense Motive check, and/or a Sleight of Hand check (for spells with somatic components), opposed by the observer's Perception check. Depending on the situation, the Dawnflower dissident's Bluff and/or Sleight of Hand check is modified according to the following table.</p>
<ScrollContainer id="pclass-dawnflower_dissident--table-1"><table>
<thead>
<tr>
<th>Penalty</th>
<th>Condition</th>
</tr>
</thead>
<tbody><tr>
<td>-0</td>
<td>Spell has a range of personal</td>
</tr>
<tr>
<td>-5</td>
<td>During combat</td>
</tr>
<tr>
<td>-5</td>
<td>Spell has a range of touch</td>
</tr>
<tr>
<td>-10</td>
<td>Spell has a range longer than touch</td>
</tr>
<tr>
<td>-Spell level &times;2</td>
<td>Spell has a visible, audible, or otherwise observable effect</td>
</tr>
<tr>
<td>Automatic failure</td>
<td>Spell has an observable effect that clearly emanates from the caster</td>
</tr>
</tbody></table></ScrollContainer>
<p>Casting a spell in this fashion increases its casting time to a full-round action (if normally a standard action or less), or doubles the casting time of spells with a casting time longer than a full-round action. A spell cast in this way does not provoke attacks of opportunity from observers that fail to recognize it for what it is. For spells with both verbal and somatic components, the spell still provokes attacks of opportunity from observers unless they fail both their Sense Motive and Perception checks.</p>
<p><strong>Schismatic Apostle (Ex):</strong> At 3rd level, a Dawnflower dissident adds a +1 bonus to the DC of mind-affecting effects used against followers of both Sarenrae and <Link to="/faith/rovagug">Rovagug</Link>. If he is an <Link to="/class/inquisitor">inquisitor</Link>, any bonuses he gains from his judgment increase by 1 when used against followers of Sarenrae or Rovagug.</p>
<p><strong>Burning Blade (Su):</strong> At 4th level, a Dawnflower dissident can expend one use of channel energy as a swift action to grant a scimitar he touches the <Link to="/magic-enh/flaming">flaming</Link> weapon special ability for 1 round per 1d6 points of damage the channeled energy would normally heal. If a worshiper of Sarenrae wields the scimitar and strikes another worshiper of Sarenrae, as a free action the wielder may choose to make all damage from the attack nonlethal, as if wielding a weapon with the merciful weapon special ability. An inquisitor may instead choose to expend one use of his judgment ability to imbue the scimitar with the flaming weapon special ability for a number of rounds equal to his caster level, or may use this ability in place of his bane ability.</p>
<p>At 8th level, this power grants the touched scimitar the <Link to="/magic-enh/flaming_burst">flaming burst</Link> weapon special ability instead.</p>
<p><strong>Shift Blame (Su):</strong> At 6th level, when a Dawnflower dissident provokes an attack of opportunity, he can attempt to deceive the creature making the attack of opportunity into believing the provoking action was performed by another creature as long as it is adjacent to the Dawnflower dissident and also threatened by the attacker. Doing so requires a Bluff check opposed by the attacker's Sense Motive check. The attacker gains a bonus equal to its base attack bonus on this Sense Motive check. If the Bluff check is successful, the attack of opportunity instead targets an adjacent creature chosen by the Dawnflower dissident, and the attacker must reroll her attack roll to see whether she hits this new target.</p>
<p><strong>Morning Light (Su):</strong> At 9th level, a Dawnflower dissident can spend a full-round action reciting the litany of Sarenrae's renewing wisdom while expending two uses of channel energy or one use of his judgment ability. This grants each ally within 15 feet of him a new saving throw against any one ongoing condition or effect that allows a save. This does not affect instantaneous or permanent effects or effects that do not allow a saving throw. Allies that worship Sarenrae (including the Dawnflower dissident) can instead attempt a new saving throw against every ongoing condition or effect that allows a save.</p>
<p><strong>Flight of the Phoenix (Su):</strong> At 10th level, when a Dawnflower dissident is killed his body is engulfed in a column of holy fire equivalent to a <Link to="/spell/flame_strike">flame strike</Link> at his caster level. At the beginning of his next turn, his spirit returns in the form of a <Link to="/monster/phoenix">phoenix</Link> that fights as he directs for up to 1 minute and then disappears. This phoenix is not considered called or summoned. The Dawnflower dissident is reborn (as <Link to="/spell/resurrection">resurrection</Link>) 1d4 rounds after it disappears in a random location within 1 mile, with his gear intact but with two permanent negative levels. If the phoenix is killed before it disappears, the Dawnflower dissident cannot be reborn via this ability, though other methods of raising him still work.</p>
</>};
const _death_slayer = {title: "Death Slayer", jsx: <><h2 id="pclass-death_slayer-death-slayer">Death Slayer</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 152</Link></p>
<p>Since their establishment, the <Link to="/rule/red_mantis">Red Mantis</Link> have abided by the divine laws established by Achaekek and the holy rituals of murder, including the law of reality that all things must die, in their time - or when a contract seals their fate. Even the gods themselves must face death, as evidenced by the death of the god Aroden a century ago. Creatures that attempt to avoid death through any means mock the order all living things must submit to, and as such mock the sacred act of assassination. Undead are particularly upsetting to some members of the Red Mantis, and death slayers are trained as specialized agents for missions where the target of an assassination is undead, or when an assassinated target returns from death as one of the undead.</p>
<p>Just as Red Mantis assassins do not wantonly slaughter the living, death slayers don't indiscriminately seek out undead to destroy. They focus instead on eliminating specific targets they've been hired to destroy, and they take special satisfaction in destroying those who were assassinated in life by one of their colleagues. A death slayer may even take a contract from one undead client to destroy another, such as two vampires squabbling over territory that holds increasingly sparse human chattel. Death slayers also have a situational exception regarding the prohibition on targeting monarchs. Should a rightful monarch become an undead creature of any sort - whether intentionally (to extend his reign), via a curse, or by other means - this negates the monarch's previous divine mandate, and the death slayer is not restrained by the Red Mantis's taboo against killing rightful monarchs for this particular target. Of course, a monarch who becomes undead does not earn the enmity of the Red Mantis simply through the act of becoming undead: an outside agent must still hire the Red Mantis to take out the monarch.</p>
<p>While the majority of death slayers worship Achaekek, worshipers of any deity can follow the teachings of the death slayer, provided those who take levels in the prestige class are themselves at least affiliated with the Red Mantis. Good or chaotic death slayers, while incredibly rare, are not impossibilities. Likewise, while most death slayers were once clerics, any divine spellcaster could, in theory, study to become a death slayer.</p>
<ClassBlock prereqs feats="Great Fortitude,Weapon Focus|(sawtooth sabre)" skills="Knowledge (religion) 5 ranks, Perception 5 ranks, Stealth 5 ranks" weaponprof="Sawtooth sabre" spells="Ability to cast 3rd-level divine spells" noAlign />
<ClassBlock noAlign dis ea heal ka kl kno kr per sm spc stl umd hd={8} skp={4} />
<h3 id="pclass-death_slayer-class-features">Class Features</h3>
<ScrollContainer id="pclass-death_slayer--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>+1</td>
<td>Channel energy 1d6, channel smite, gravegaze</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Bonus feat, favored enemy +2</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>Channel energy 2d6, swift smite</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>+2</td>
<td>Infuse sabre 1/day</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>Bonus feat, channel energy 3d6</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+3</td>
<td>+2</td>
<td>+3</td>
<td>Deadly conviction, favored enemy +4</td>
<td>&mdash;</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+4</td>
<td>+2</td>
<td>+4</td>
<td>Channel energy 4d6, infuse sabre 2/day</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+4</td>
<td>+3</td>
<td>+4</td>
<td>Bonus feat, undead bane</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>Channel energy 5d6</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+5</td>
<td>+3</td>
<td>+5</td>
<td>Aura of life, infuse sabre 3/day</td>
<td>+1 level of existing class</td>
</tr>
</tbody></table></ScrollContainer>
<p>The following are class features of the death slayer prestige class.</p>
<p><strong>Channel Energy (Su):</strong> At 1st level, a death slayer gains the power to harm undead with positive energy. This ability functions as a <Link to="/class/cleric">cleric's</Link> ability to channel positive energy to deal damage to undead (but not to heal living creatures), and it counts as channel energy for the purposes of qualifying for feats or determining effects that rely on channel energy. A death slayer uses her class level as her effective cleric level when channeling energy. She can channel energy a number of times per day equal to 3 + her Charisma modifier. She deals 1d6 points of damage at 1st level and an additional 1d6 points of damage every 2 levels thereafter. Death slayer levels stack with levels in any class that grants channel energy (if any) for the purpose of determining the number of damage dice her channel energy ability deals to undead, but this channel energy can never do anything other than harm undead. An undead creature that takes damage from this channeled energy can attempt a Will save to halve the damage; the DC of this save is equal to 10 + the death slayer's class level + her Charisma modifier. The death slayer must be able to present either her holy symbol or a <Link to="/eq-weapon/sawtooth_sabre">sawtooth sabre</Link> to use this ability.</p>
<p><strong>Channel Smite:</strong> A death slayer gains <Link to="/feat/channel_smite">Channel Smite</Link> as a bonus feat. If she already has this feat, she instead gains a different feat selected from those bonus feats normally available to her at 2nd level (see below).</p>
<p><strong>Gravegaze (Su):</strong> A death slayer gains the benefits of <Link to="/spell/deathwatch">deathwatch</Link> at all times.</p>
<p><strong>Bonus Feats:</strong> At 2nd level and every 3 levels thereafter, a death slayer gains a bonus feat in addition to those gained from normal advancement. These bonus feats must be selected from the following: <Link to="/feat/extra_channel">Extra Channel</Link>, <Link to="/feat/greater_channel_smite">Greater Channel Smite</Link>, <Link to="/feat/guided_hand">Guided Hand</Link>, <Link to="/feat/improved_channel">Improved Channel</Link>, <Link to="/feat/life_lure">Life Lure</Link>, <Link to="/feat/quick_channel">Quick Channel</Link>, <Link to="/feat/shatter_control">Shatter Control</Link>, <Link to="/feat/thanatopic_spell">Thanatopic Spell</Link>, <Link to="/feat/threnodic_spell">Threnodic Spell</Link>, or <Link to="/feat/turn_undead">Turn Undead</Link>. The death slayer must meet the prerequisites of the selected bonus feat.</p>
<p><strong>Favored Enemy (Ex):</strong> At 2nd level, a death slayer gains undead as a <Link to="/ability/favored_enemy">favored enemy</Link>. This ability functions as the <Link to="/class/ranger">ranger</Link> class feature of the same name and stacks with similar bonuses from other classes. (This doesn't increase existing favored enemy bonuses against any other creature types.) At 6th level, the death slayer's favored enemy bonus against undead increases to +4.</p>
<p><strong>Swift Smite (Su):</strong> At 3rd level, a death slayer can use her Channel Smite feat an additional number of times per day equal to her death slayer level without expending a use of her total channel energy uses per day. She cannot use these additional uses of Channel Smite to use channel energy in the regular way. Whenever she uses Channel Smite, she can activate the ability as an immediate action after she rolls for a melee attack but before the result is revealed.</p>
<p><strong>Infuse Sabre (Su):</strong> Once per day at 4th level, a death slayer can infuse a wielded sawtooth sabre with positive energy as a swift action. This infusion of energy lasts for 3 rounds. When brandishing an infused sabre, a death slayer's channeled energy damage increases by half (+50%), and undead take a -2 penalty on all saving throws against her channeled energy and against any spell she casts. At 7th level, she can infuse a sabre twice per day, and at 10th level she can do so three times a day, but she can have only one infused sabre at a time.</p>
<p><strong>Deadly Conviction (Su):</strong> At 6th level, a death slayer gains a +4 morale bonus on saving throws against spells and effects created by undead creatures. Once per day, she can ignore 1 negative level that would otherwise affect her.</p>
<p><strong>Undead Bane:</strong> At 8th level, one sawtooth sabre a death slayer wields functions as a <Link to="/magic-enh/bane">bane</Link> weapon against undead creatures as long as the death slayer wields the weapon.</p>
<p><strong>Aura of Life (Su):</strong> At 10th level, a death slayer can emit a 10-foot aura of positive energy that weakens undead creatures as a swift action. This creates a dim crimson glow around the death slayer. Each undead creature within the aura at the start of its turn takes 4d6 points of positive energy damage. While this aura is active, the death slayer has <Link to="/umr/fast_healing">fast healing</Link> 10. A death slayer can activate this aura for up to 10 rounds per day. The duration need not be consecutive, and she can deactivate the aura as a free action.</p>
</>};
const _demoniac = {title: "Demoniac", jsx: <><h2 id="pclass-demoniac-demoniac">Demoniac</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 208</Link>, <Link to="/source/pathfinder_15_the_armageddon_echo">Pathfinder #15: The Armageddon Echo pg. 62</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 46</Link></p>
<p>Many demon worshipers understand that sinful souls become demons once the Abyss digests them, but the demoniac simply cannot wait for death to begin her transformation. Depending on which demon lord a demoniac devotes herself to, her evil obedience, suite of powers, and resistance change. Yet in the end, all demoniacs are damned, their souls transformed by the Abyss into demons upon their deaths.</p>
<ClassBlock prereqs feats="Fiendish Obedience,Iron Will" skills="Intimidate 7 ranks, Knowledge (planes) 7 ranks, Spellcraft 7 ranks" languages="Abyssal" spells="Ability to cast at least two enchantment spells of two different spell levels" special={<>Must worship a <Link to="/main/faiths_pantheons">demon lord or nascent demon lord</Link>; must have been mentally, physically, or spiritually traumatized by a <Link to="/family/demon">demon</Link> - either being reduced to negative hit points by a demon's physical attacks, taking a total of 10 or more points of ability damage or drain from a demon's special attack (this total damage can be from multiple attacks as long as the total is 10 or more in all), or spending at least 1 day under a demon's control (either via charm or compulsion effects or via demonic possession)</>} ce al="Chaotic evil" />
<ClassBlock noAlign bluff intm kp kr sm spc stl hd={8} skp={2} />
<h3 id="pclass-demoniac-class-features">Class Features</h3>
<ScrollContainer id="pclass-demoniac--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
<th>Spells Per Day</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>+0</td>
<td>Damned, demonic mark, obedience</td>
<td>&mdash;</td>
</tr>
<tr>
<td>2nd</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Energumen +2</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>3rd</td>
<td>+2</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>Demonic boon 1</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>4th</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>Summon demon 1</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>5th</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>Energumen +4 (resistance)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>6th</td>
<td>+4</td>
<td>+3</td>
<td>+2</td>
<td>+2</td>
<td>Demonic boon 2</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>7th</td>
<td>+5</td>
<td>+4</td>
<td>+2</td>
<td>+2</td>
<td>Energumen +6 (immunities)</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>8th</td>
<td>+6</td>
<td>+4</td>
<td>+3</td>
<td>+3</td>
<td>Summon demon 2</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>9th</td>
<td>+6</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>Demonic boon 3</td>
<td>+1 level of existing class</td>
</tr>
<tr>
<td>10th</td>
<td>+7</td>
<td>+5</td>
<td>+3</td>
<td>+3</td>
<td>Demonic form</td>
<td>+1 level of existing class</td>
</tr>
</tbody></table></ScrollContainer>
<p>The following are class features of this prestige class.</p>
<p><strong>Weapon and Armor Proficiency:</strong> A demoniac gains proficiency with all simple weapons and with her demonic patron's favored weapon.</p>
<p><strong>Spells per Day/Spells Known:</strong> At the indicated levels, a demoniac gains new spells per day as if she had also gained a level in a spellcasting class she belonged to before adding the prestige class. She does not gain other benefits a character of that class would have gained, except for additional spells per day, spells known (if she is a spontaneous spellcaster), and an increased effective level of spellcasting. If the character had more than one spellcasting class before becoming a demoniac, she must decide to which class she adds the new level for purposes of determining spells per day.</p>
<p><strong>Damned (Ex):</strong> When a demoniac is killed, her soul is instantly claimed by the Abyss, to be transformed over time into a demon appropriate to the greatest sins the demoniac gloried in while she lived. A character attempting to resurrect a slain demoniac must succeed at a caster level check with a DC equal to 10 + the demoniac's character level or the spell fails. That character cannot attempt to resurrect the demoniac again until 24 hours have passed, though other characters can still attempt to do so.</p>
<p><strong>Demonic Mark (Ex):</strong> A demoniac bears the sign of her demon lord as a tattoo-like brand somewhere on her body. Once per day, a demoniac can call upon the profane magic of this mark to power a spell as she casts it. Doing so causes the spell to gain the chaotic and evil descriptors, and it causes the spell not be expended as it is cast, allowing the demoniac to cast the spell again at a later point in the day.</p>
<p><strong>Obedience (Ex):</strong> In order to maintain her demoniac abilities (including all spellcasting abilities that have been augmented by the class), a demoniac must indulge her chosen demon lord with a daily obedience. This ceremony is incorporated into whatever method the demoniac uses to regain spellcasting abilities (such as meditating, praying to a demon lord, or studying a spellbook). When a character takes her first level of demoniac, she must decide whether she is an evangelist, an exalted, or a sentinel of her demonic patron. This choice determines which category of boons she earns as she gains levels, and once made, it cannot later be changed. (See the <Link to="/feat/fiendish_obedience">Fiendish Obedience</Link> feat for more info.)</p>
<p><strong>Energumen (Su):</strong> Once per day at 2nd level, a demoniac can open her soul to a demonic spirit as a free action. This demonic spirit possesses the demoniac for a number of rounds equal to her demoniac level, granting a +2 profane bonus to one ability score of the demoniac's choice.</p>
<p>At 5th level, energumen grants a +4 profane bonus to one ability score, electricity resistance 10, and a +4 bonus on saving throws against poison.</p>
<p>At 7th level, energumen grants a +6 profane bonus to one ability score and immunity to electricity and poison.</p>
<p>When the energumen ends, the demoniac becomes confused for a number of rounds equal to her demoniac level as the demonic spirit has its way with her mind. At the start of each round of confusion, the demoniac can attempt a DC 25 Will save to end the confusion effect immediately.</p>
<p>Energumen is a possession effect, and it is negated by <Link to="/spell/protection_from_evil">protection from evil</Link> or <Link to="/spell/protection_from_chaos">protection from chaos</Link>. A demoniac can prevent or end the confusion side effect by using one of these spells, but being affected by such a spell before the energumen has run its course also causes the benefits granted to end prematurely.</p>
<p><strong>Demonic Boon (Ex, Sp, or Su):</strong> As a demoniac gains levels, she gains boons from her demonic patron as her body and soul become increasingly infused with demonic energies. The nature of the boons granted varies, depending on the demoniac's chosen demon lord and which category of boon she elects to embody. Each demon lord grants three boons, each more powerful than the last. At 3rd level, the demoniac gains the first boon. At 6th level, she gains the second boon, and at 9th level, she gains the third and final boon. When a demonic boon grants a spell-like ability, the demoniac's caster level for the spell-like ability is equal to her total character level. This ability allows a demoniac to access these boons earlier than normal; it does not grant additional uses of the boons once the character reaches the necessary Hit Dice to earn the boons normally.</p>
<p><strong>Summon Demon (Sp):</strong> Once per day at 4th level, a demoniac can cast <Link to="/spell/summon_monster_vi">summon monster VI</Link> to conjure one <Link to="/monster/succubus">succubus</Link>, 1d3 <Link to="/monster/babau">babaus</Link>, or 1d4+1 <Link to="/monster/brimorak">brimoraks</Link> to serve her. At 8th level, the demoniac also gains the ability to cast <Link to="/spell/summon_monster_viii">summon monster VIII</Link> once per day to conjure one <Link to="/monster/hezrou">hezrou</Link>, 1d3 <Link to="/monster/vrock">vrocks</Link>, or 1d4+1 succubi to serve her.</p>
<p><strong>Demonic Form (Su):</strong> At 10th level, a demoniac can undergo a temporary transformation into a unique demon as a standard action. Her type changes to outsider with the chaotic, demon, evil, and native subtypes. She gains damage reduction 10/good and cold iron, resistance to acid 10, cold 10, and fire 10, and <Link to="/umr/telepathy">telepathy</Link> to a range of 100 feet. When she first gains this ability, she chooses to gain one additional physical transformation from the following when she transforms: wings (fly speed of 40 feet with good maneuverability), gills (ability to breathe water and a swim speed of 30 feet), or a single <Link to="/umr/natural_attack">natural attack</Link> (bite, claw, gore, slam, or tail sting; damage dealt as appropriate for the demoniac's size). Once this additional physical transformation is chosen, it can never be changed. The newly created demon's natural weapons and any weapon it wields are treated as chaotic and evil for the purpose of bypassing damage reduction. The demoniac can remain in this form for a number of minutes per day equal to her character level; this duration does not need to be consecutive, but it must be used in 1-minute increments. Returning to her normal form is a free action.</p>
</>};
const _devoted_muse = {title: "Devoted Muse", jsx: <><h2 id="pclass-devoted_muse-devoted-muse">Devoted Muse</h2>
<p><strong>Sources</strong> <Link to="/source/paths_of_the_righteous">Paths of the Righteous pg. 14</Link></p>
<p>With Aroden's death came the Age of Lost Omens, the tumultuous time in which imperial Lung Wa collapsed, and its half-millennium of art and culture was threatened by aggressive warlords and squabbling successor states. In the century since, the passionate Muses of Five Flowers have trained and dispatched Shelyn's faithful to study, recover, and propagate the dying art forms abandoned and despoiled in the intervening decades. To protect themselves and the valuable works they preserve, each muse trains extensively in self-defense. Their unique fighting styles are an eclectic tribute to lost martial schools, fending off foes as much with fascinating form as with actual harm.</p>
<ClassBlock prereqs bab={5} feats="Combat Expertise,Improved Feint,Weapon Finesse" skills="Bluff 3 ranks, Knowledge (history) 3 ranks, Perform (dance) 5 ranks" deity="Shelyn" noAlign lg ng cg al="Lawful good, neutral good, or chaotic good" />
<ClassBlock noAlign acro bluff climb craft ea kh kl kno kr per sm soh swim perfAll hd={10} skp={4} />
<h3 id="pclass-devoted_muse-class-features">Class Features</h3>
<ScrollContainer id="pclass-devoted_muse--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>Base Attack Bonus</th>
<th>Fort Save</th>
<th>Ref Save</th>
<th>Will Save</th>
<th>Special</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>+1</td>
<td>+0</td>
<td>+1</td>
<td>+0</td>
<td>Artful defense, deeds, panache</td>
</tr>
<tr>
<td>2nd</td>
<td>+2</td>
<td>+1</td>
<td>+1</td>
<td>+1</td>
<td>Artistic flourish, circling strike, deadly strike, distracted, harmonious strike</td>
</tr>
<tr>
<td>3rd</td>
<td>+3</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Feinting feat</td>
</tr>
<tr>
<td>4th</td>
<td>+4</td>
<td>+1</td>
<td>+2</td>
<td>+1</td>
<td>Deeds (opportune parry and risposte), limitless art +1</td>
</tr>
<tr>
<td>5th</td>
<td>+5</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Confused, staggered</td>
</tr>
<tr>
<td>6th</td>
<td>+6</td>
<td>+2</td>
<td>+3</td>
<td>+2</td>
<td>Feinting feat, inspirational strike</td>
</tr>
<tr>
<td>7th</td>
<td>+7</td>
<td>+2</td>
<td>+4</td>
<td>+2</td>
<td>Limitless art +2</td>
</tr>
<tr>
<td>8th</td>
<td>+8</td>
<td>+3</td>
<td>+4</td>
<td>+3</td>
<td>Dazed</td>
</tr>
<tr>
<td>9th</td>
<td>+9</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Feinting feat</td>
</tr>
<tr>
<td>10th</td>
<td>+10</td>
<td>+3</td>
<td>+5</td>
<td>+3</td>
<td>Limitless art +3, masterful strike</td>
</tr>
</tbody></table></ScrollContainer>
<p>The following are the class features of the devoted muse prestige class.</p>
<p><strong>Artful Defense (Ex):</strong> When wearing light or no armor and not using a shield, a devoted muse adds 1 point of her Charisma bonus (if any) per class level as a dodge bonus to her Armor Class. If she is caught flat-footed or otherwise denied her Dexterity bonus, she also loses this bonus.</p>
<p><strong>Deeds (Ex):</strong> This ability functions exactly as the <Link to="/class/swashbuckler">swashbuckler</Link> ability of the same name with two exceptions. First, the devoted muse qualifies for and benefits from deeds as if she were a swashbuckler 3 levels lower than her class level (minimum 1). Second, the devoted muse doesn't gain the opportune parry and riposte deed until 4th level. For the purpose of this ability, a devoted muse's class levels otherwise stack with levels in any other class that grants the deeds ability.</p>
<p><strong>Panache (Ex):</strong> This ability functions exactly as the swashbuckler ability of the same name. For the purpose of this ability, a devoted muse's class levels stack with levels in any other class that grants the panache ability.</p>
<p><strong>Artistic Flourish (Su):</strong> At 2nd level, when a devoted muse has at least 1 panache point and successfully feints against an opponent in combat, instead of denying the opponent its Dexterity bonus, she can instead create one of the following effects (all of which are mind-affecting effects). A creature can be affected by only one such effect at a time, and imposing a second effect immediately ends the first. The DC of any saving throws to resist these effects is equal to 10 + the devoted muse's class level + her Charisma modifier.</p>
<blockquote>
<p><strong>Distracted:</strong> The target treats all other creatures as though they had <Link to="/rule/concealment">concealment</Link>, suffering a 20% miss chance on all attack rolls (even if the creature has blindsight). This effect lasts for a number of rounds equal to the devoted muse's Charisma modifier, though a successful Will save reduces the duration to 1 round.</p>
<p><strong>Confused:</strong> At 5th level, the devoted muse can cause the target to be confused for 1 round (Will negates). Whether or not the save is successful, a creature cannot be the target of this artistic flourish again for 1 day.</p>
<p><strong>Staggered:</strong> At 5th level, the devoted muse can cause the target to be staggered for 1 round (Will negates). Whether or not the save is successful, a creature cannot be the target of this artistic flourish again for 1 day.</p>
<p><strong>Dazed:</strong> At 8th level, the devoted muse can spend 1 panache point to cause the target to be dazed for 1 round (Will negates). Whether or not the save is successful, a creature cannot be the target of this artistic flourish again for 1 day.</p>
</blockquote>
<p><strong>Harmonious Strike (Su):</strong> At 2nd level, when a devoted muse hits a creature affected by her artistic flourish ability, she can spend 1 panache point to perform an especially elegant attack. She selects one of the effects below to modify this harmonious strike.</p>
<blockquote>
<p><strong>Circling Strike:</strong> After the attack, the devoted muse can move 5 feet as a free action as long as she ends her movement within the target's reach (or former reach, if the attack incapacitated it). This movement does not provoke attacks of opportunity and does not count as a 5-foot step. If she attacked with a weapon whose critical multiplier is &times;3 or higher, she can instead move 10 feet in this way.</p>
<p><strong>Deadly Strike:</strong> The attack deals an additional 1d4 points of damage. This extra damage increases by 1d4 every 2 devoted muse levels after 2nd level (maximum 5d4). This is precision damage and isn't multiplied on a critical hit. If her weapon's critical multiplier is &times;3, the size of these bonus damage dice increases by one step to 1d6. If her weapon's critical hit multiplier is &times;4, the die size increases to 1d8.</p>
<p><strong>Inspirational Strike:</strong> At 6th level, the devoted muse can inspire her comrades with her attack, granting her allies (including herself) within 30 feet a competence bonus on attack and weapon damage rolls until the end of her next turn. This bonus is equal to her weapon's critical modifier (i.e., +2 for &times;2, +3 for &times;3, etc.). If her attack was a critical hit, these benefits last a number of rounds equal to her Charisma modifier.</p>
<p><strong>Masterful Strike:</strong> At 10th level, the devoted muse can feint against one creature within her reach as a free action after resolving the attack. If she performs an artistic flourish with this feint against a distracted target, the target's miss chance against the devoted muse increases by an amount equal to 5 &times; her weapon's critical multiplier.</p>
</blockquote>
<p><strong>Feinting Feat:</strong> At 3rd level and every 3 class levels thereafter, a devoted muse gains one of the following as a bonus feat: <Link to="/feat/disengaging_feint">Disengaging Feint</Link>, <Link to="/feat/disengaging_flourish">Disengaging Flourish</Link>, <Link to="/feat/feint_partner">Feint Partner</Link>, <Link to="/feat/greater_feint">Greater Feint</Link>, <Link to="/feat/improved_feint_partner">Improved Feint Partner</Link>, <Link to="/feat/passing_trick">Passing Trick</Link>, <Link to="/feat/skill_focus">Skill Focus</Link> (Bluff), <Link to="/feat/twinned_feint">Twinned Feint</Link>, or <Link to="/feat/wave_strike">Wave Strike</Link>. The devoted muse must meet the prerequisites for the feat selected.</p>
<p><strong>Limitless Art (Ex):</strong> At 4th level, a devoted muse starts each day with 1 additional panache point, and her maximum number of panache points increases by 1. At 7th level and again at 10th level, the number of additional panache points increases by 1.</p>
</>};
export default {not_found:_not_found,agent_of_the_grave:_agent_of_the_grave,aldori_swordlord:_aldori_swordlord,arcane_archer:_arcane_archer,deadeye_devotee_arcane_archer:_deadeye_devotee_arcane_archer,arcane_trickster:_arcane_trickster,thought_thief_arcane_trickster:_thought_thief_arcane_trickster,arclord_of_nex:_arclord_of_nex,argent_dramaturge:_argent_dramaturge,asavir:_asavir,ashavic_dancer:_ashavic_dancer,aspis_agent:_aspis_agent,assassin:_assassin,battle_herald:_battle_herald,bellflower_tiller:_bellflower_tiller,blackfire_adept:_blackfire_adept,bloatmage:_bloatmage,brewkeeper:_brewkeeper,brother_of_the_seal:_brother_of_the_seal,champion_of_irori:_champion_of_irori,chernasardo_warden:_chernasardo_warden,crimson_templar:_crimson_templar,cyphermage:_cyphermage,daggermark_poisoner:_daggermark_poisoner,daivrat:_daivrat,darechaser:_darechaser,dawnflower_anchorite:_dawnflower_anchorite,dawnflower_dissident:_dawnflower_dissident,death_slayer:_death_slayer,demoniac:_demoniac,devoted_muse:_devoted_muse}