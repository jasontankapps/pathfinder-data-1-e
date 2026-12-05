import {IonIcon} from '@ionic/react';
import Link, {ThLink} from '../../components/Link';
import Pair from '../../components/AbPair';
import Ability from '../../components/Ability';
import {Block,Row,Cell} from '../../components/Block';
import ScrollContainer from '../../components/ScrollContainer';
import InnerLink from '../../components/InnerLink';
import ByLevelPop from '../../components/ByLevelPop';
import Icons from '../../components/Icons';
import Bonus from '../../components/Bonus';
const _not_found = {title: "Unknown", jsx: <><h2 id="order-not_found-error">Error</h2>
<p>Unable to find the requested order.</p>
</>};
const _order_of_the_asp = {title: "Order of the Asp", jsx: <><h2 id="order-order_of_the_asp-order-of-the-asp">Order of the Asp</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 34</Link></p>
<p>Cavaliers belonging to the order of the asp belong to a cutthroat group where ruthless pragmatism and underhanded dealing are the keys to moving up the chain of command. They tend to be brutal, self-centered leaders who reap confidence from their subordinates' misery.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>An order of the asp cavalier must endeavor to enhance her prestige, wealth, and power, as well as that of her patrons. She must endeavor to maximize her profits and efficiency, directing hirelings and even sacrificing them when doing so would further her goals and make her appear exceptional by comparison.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_asp-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the asp cavalier issues a <em>challenge,</em> she receives a morale bonus on attack and damage rolls made against the target of the <em>challenge</em> so long as it is entangled, exhausted, fatigued, flanked, nauseated, prone, shaken, staggered, or denied its Dexterity bonus to AC. <Bonus f c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_asp-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the asp cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> to her list of class skills.<br/><br/><Icons id="order-order_of_the_asp-boost-def-icons" wrapper="prefixIcon" list={["boost","def"]} /> The cavalier gains a bonus on Knowledge (local) checks equal to half her cavalier level (minimum +1) as long as the check involves her patrons or organization. She also reduces her armor check penalty when using Sleight of Hand by an amount equal to half her cavalier level (to a minimum of 0).</Cell></Row></Block>
<h3 id="order-order_of_the_asp-order-abilities">Order Abilities</h3>
<p>An order of the asp cavalier gains the following abilities.</p>
<Ability id="indiscriminate-ex" icon={["power","down","def"]}>
<Pair single id="indiscriminate-ex">Indiscriminate (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Free Action">Whenever the order of the asp cavalier uses <Link to="/skill/intimidate">Intimidate</Link> to demoralize one or more creatures, she can attempt to demoralize an equal number of allies within 30 feet.</Pair>
<Pair title="Passive Ability">While within 30 feet of an ally with the <Link to="/misc/shaken">shaken</Link> condition, the cavalier gains a morale bonus on saving throws. <Bonus m c="cavalier" n={6} p={1} />.</Pair>
<Pair title="Ability">The cavalier can perform a <Link to="/rule/dirty_trick">dirty trick</Link> combat maneuver against creatures with the shaken condition without provoking an attack of opportunity.</Pair>
</Ability>
<Ability id="command-the-meek-ex" icon={["boost"]}>
<Pair single id="command-the-meek-ex">Command the Meek (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability">The cavalier treats all of her allies with the shaken condition as though they had the same teamwork feats as the cavalier for the purpose of determining whether the cavalier receives a bonus from her teamwork feats. Her allies do not receive any bonuses from these feats unless they actually have the feats themselves. The allies' positioning and actions must still meet the prerequisites listed in the teamwork feat for the cavalier to receive the listed bonus.</Pair>
<Pair title="Special">When the cavalier uses <em>tactician, greater tactician,</em> or <em>mighty tactician,</em> the duration doubles for any creatures that have no more than half the cavalier's Hit Dice or that have the shaken condition when she activates the ability.</Pair>
</Ability>
<Ability id="better-you-than-me-ex" icon={["def"]}>
<Pair single id="better-you-than-me-ex">Better You Than Me (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Immediate Action"><p>The cavalier can interpose an adjacent ally in the way of an incoming attack, gaining <Link to="/rule/cover">cover</Link> against the attack. The attack must target only the cavalier, and she must choose to use this ability before seeing the result of the attack roll. The ally must have the shaken condition or have no more than half the Hit Dice of the cavalier, and the ally gains a Reflex save to negate this ability's effect entirely (DC = 10 + half the cavalier's level + the higher of her Strength modifier or Charisma modifier).</p>
<p>If the attack hits, the damage is split evenly between the cavalier and the ally. If the ally's save was a natural 1, the ally takes all of the damage, including any associated effects (bleed, poison, etc.). An ally can purposefully fail this saving throw, but cannot purposefully roll a natural 1.</p>
</Pair>
</Ability>
</>};
const _order_of_the_beast_acg = {title: "Order of the Beast (ACG)", jsx: <><h2 id="order-order_of_the_beast_acg-order-of-the-beast-acg">Order of the Beast (ACG)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 90</Link></p>
<p>A cavalier who belongs to this order serves nature in all its forms. These cavaliers believe that animals make the most loyal companions, and keep close to woodland creatures.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>An order of the of the beast cavalier must strive to protect nature - including animals and magical beasts' from the encroachment of civilization and from those that seek to harm it. He can slay enraged animals and magical beasts only when attempts to calm or pacify them fail.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_beast_acg-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the of the beast cavalier issues a <em>challenge,</em> his mount gains a circumstance bonus on melee attack rolls against the target of his <em>challenge</em> whenever the cavalier is threatening the target. <Bonus m c="cavalier" n={4} type="circumstance bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_beast_acg-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the beast cavalier adds <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> and <Link to="/skill/survival">Survival</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_beast_acg-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When the cavalier uses Survival to follow tracks, he gains a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_beast_acg-order-abilities">Order Abilities</h3>
<p>An order of the beast cavalier gains the following abilities as he increases in level.</p>
<Ability id="wild-empathy-ex" icon={["power"]}>
<Pair single id="wild-empathy-ex">Wild Empathy (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier can improve the attitude of an animal. This ability functions as the druid ability of the <Link to="/ability/wild_empathy">same name</Link>. The cavalier uses his level as his effective druid level when using this ability.</Pair>
</Ability>
<Ability id="wild-mount-shape-su" icon={["magic"]}>
<Pair single id="wild-mount-shape-su">Wild Mount Shape (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">1 time/day + 1 per four cavalier levels beyond 6th<ByLevelPop levels={[[8,1],[10,2],[14,3],[18,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability"><p>An order of the of the beast cavalier gains the ability to turn his mount into a different Medium or Large animal and back again once per day. His options for new forms include all creatures with the animal type.</p>
<p>This ability functions as <Link to="/spell/beast_shape_ii">beast shape II</Link>, except as noted here. The effect lasts for 1 hour per cavalier level, or until the cavalier chooses to change his mount back. Changing the mount's form (to a different animal or back to normal) requires the cavalier to touch his mount as a <strong className="hl">standard action</strong> that does not provoke an attack of opportunity. The form chosen must be that of an animal the cavalier is familiar with. The mount does not change size, but does receive the bonuses (not the penalty) presented in <em>beast shape II</em> for the Large animal.</p>
</Pair>
<Pair title="At 15th Level">The cavalier can use <em>wild mount shape</em> to change his mount into a Medium or Large dragon. When taking this form, the cavalier's <em>wild mount shape</em> now functions as <Link to="/spell/form_of_the_dragon_i">form of the dragon I</Link>, except as above.</Pair>
</Ability>
<Ability id="ferocious-charge-ex" icon={["melee","lower"]}>
<Pair single id="ferocious-charge-ex" flavor="The cavalier is the embodiment of nature's fury.">Ferocious Charge (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Free Action">When the cavalier <Link to="/rule/charge">charges</Link> a creature, he can attempt an <Link to="/skill/intimidate">Intimidate</Link> check to demoralize his enemy. If he succeeds, the target is <Link to="/misc/frightened">frightened</Link>.</Pair>
</Ability>
</>};
const _order_of_the_beast_isc = {title: "Order of the Beast (ISC)", jsx: <><h2 id="order-order_of_the_beast_isc-order-of-the-beast-isc">Order of the Beast (ISC)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_combat">Inner Sea Combat pg. 30</Link></p>
<p>A cavalier belonging to this order seeks only destruction and chaos. Cavaliers of the order of the beast revel in destruction, and go out of their way to cause as much mayhem and disorder as possible. While some celebrate war and a victory well fought, an order of the beast cavalier fights only to taste the blood of his dying foe. Members of this order are often insane, and may venerate <Link to="/faith/rovagug">Rovagug</Link> or the elder gods and Great Old Ones of the Dark Tapestry. There are no colleges or universities where an aspiring cavalier can learn the ways of the order of the beast; it is a corruption of the other cavalier orders, and its secrets are whispered in the dreams of unbalanced youths by dark beings and passed down in forbidden rituals.</p>
<p>On Golarion, order of the beast cavaliers are most often found leading orc tribes on raids from within the Hold of Belkzen, commanding small bands of brigands or raiders in the Mana Wastes, or sowing chaos anywhere a destructive leader is welcomed or venerated, particularly in lands where the law holds little sway.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier wreaks havoc wherever he goes. An order of the beast cavalier must never show mercy and, when crossed, exacts the maximum possible revenge. The cavalier must seek out conflict at every juncture and cannot avoid a fight if provoked. That which he cannot steal, pillage, or claim, he must completely destroy or desecrate.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_beast_isc-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the beast cavalier issues a <em>challenge,</em> he receives a morale bonus on all damage rolls while using <Link to="/feat/cleave">Cleave</Link> or <Link to="/feat/great_cleave">Great Cleave</Link> so long as the target of his <em>challenge</em> is the first creature attacked. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_beast_isc-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the beast cavalier adds <Link to="/skill/disable_device">Disable Device</Link> and <Link to="/skill/stealth">Stealth</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_beast_isc-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the beast cavalier can make Disable Device checks untrained. If he has ranks in the skill, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1) when using it to sabotage, jam, or destroy a device.</Cell></Row></Block>
<h3 id="order-order_of_the_beast_isc-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the beast gains the following abilities as he increases in level.</p>
<Ability id="vandal-ex" icon={["power","boost"]}>
<Pair single id="vandal-ex">Vandal (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier gains <Link to="/feat/improved_sunder">Improved Sunder</Link> as a bonus feat. In addition, when dealing damage to objects (including when using the <Link to="/rule/sunder">sunder</Link> combat maneuver), he adds half his cavalier level to the damage roll.</Pair>
<Pair title="Ability">If an order of the beast cavalier successfully breaks an object, he receives a +2 morale bonus on all attack rolls until the end of his next turn.</Pair>
</Ability>
<Ability id="havoc-ex" icon={["power","boost","lower"]}>
<Pair single id="havoc-ex">Havoc (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">The cavalier's mount gains the <Link to="/umr/trample">trample</Link> monster special ability. If the cavalier's mount has trample from another source, damage from the mount's trample attack instead increases as though the mount were one size category larger (see <Link to="/rule/natural_attacks">Natural Attacks</Link>); this does not alter the damage dealt by the mount's slam attack.</Pair>
<Pair title="Passive Ability">A creature that attempts a Reflex saving throw to avoid damage from the mount's trample attack provokes an attack of opportunity from the cavalier.</Pair>
</Ability>
<Ability id="unstoppable-ravager-ex" icon={["def","down"]}>
<Pair single id="unstoppable-ravager-ex" flavor="The cavalier becomes an unstoppable engine of destruction.">Unstoppable Ravager (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability"><p>If the cavalier's current hit points drop below 0, he does not fall unconscious. Instead, he continues to act so long as his negative hit point total does not exceed the amount of damage he dealt to an enemy on a single melee attack during the last round.</p>
<p>The cavalier receives no Constitution check to stabilize while using this ability, and automatically takes 1 point of damage each round.</p>
<p>When his current negative hit points exceed his negative Constitution score, the amount of damage he must deal to continue to act is now equal to the difference between his current negative hit point total and his negative Constitution score. Additionally, the cavalier can no longer benefit from magical healing (save for a <Link to="/spell/wish">wish</Link> or <Link to="/spell/miracle">miracle</Link> spell), and he immediately dies once he can no longer take an action due to this ability.</p>
</Pair>
</Ability>
</>};
const _order_of_the_blossom = {title: "Order of the Blossom", jsx: <><h2 id="order-order_of_the_blossom-order-of-the-blossom">Order of the Blossom</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_the_first_world">Legacy of the First World pg. 27</Link></p>
<p>Cavaliers of the order of the blossom dedicate their lives to protecting fey, especially those visiting the Material Plane from the First World. These cavaliers might be fey themselves, but even if they aren't, they exhibit the same whimsy and occasionally cruel sense of humor typical of most denizens of the First World.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier cannot refuse a fey's request for aid unless it will interfere with his existing duties, or he believes the fey seeks to directly oppose his other aims and goals. He must strive to prevent gates to the First World from being exploited or corrupted. If the cavalier encounters <Link to="/template/blighted_fey">blighted fey</Link> or other corrupted fey, he must strive to destroy them.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_blossom-lower-icons" wrapper="prefixIcon" list={["lower"]} /> Whenever an order of the blossom cavalier issues a <em>challenge,</em> the target of the <em>challenge</em> takes a penalty on saving throws against spells and spell-like abilities used by fey or by the cavalier. <Bonus m c="cavalier" n={4} type="penalty" p={1} />.<br/><br/><Icons id="order-order_of_the_blossom-down-icons" wrapper="prefixIcon" list={["down"]} /> An order of the blossom cavalier can't issue a <em>challenge</em> against any creature of the fey type unless that creature has the blighted fey template.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_blossom-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the blossom cavalier adds <Link to="/skill/disguise">Disguise</Link> and <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_blossom-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the blossom cavalier can attempt Knowledge (nature) skill checks untrained. Whenever an order of the blossom cavalier attempts a <Link to="/skill/bluff">Bluff</Link> check to feint in combat, he receives a bonus on the check equal to half his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_blossom-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the blossom gains the following abilities as he increases in level.</p>
<Ability id="sneak-attack-ex" icon={["boost"]}>
<Pair single id="sneak-attack-ex">Sneak Attack (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">An order of the blossom cavalier can make a <Link to="/ability/sneak_attack">sneak attack</Link>, as the rogue ability of the same name. At 2nd level, his sneak attack damage is +1d6. This damage increases by 1d6 at 8th level and every 6 levels thereafter.</Pair>
<Pair title="At 8th Level">This bonus damage becomes +2d6.</Pair>
<Pair title="At 14th Level">This bonus damage increases to +3d6.</Pair>
<Pair title="At 20th Level">This bonus damage becomes +4d6.</Pair>
<Pair title="Special">If the cavalier gets a sneak attack bonus from another source, the bonus damage stacks.</Pair>
</Ability>
<Ability id="fey-enchantments-sp" icon={["magic"]}>
<Pair single id="fey-enchantments-sp">Fey Enchantments (Sp)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">An order of the blossom cavalier learns to use the following spell-like abilities: <Link to="/spell/animal_messenger">animal messenger</Link>, <Link to="/spell/enthrall">enthrall</Link>, <Link to="/spell/hideous_laughter">hideous laughter</Link>, and <Link to="/spell/suggestion">suggestion</Link>, with a caster level equal to his cavalier level. He can use these spell-like abilities a total of three times per day, in any combination (such as by casting <em>enthrall</em> three times, or <em>animal messenger</em> once and <em>suggestion</em> twice). The saving throw DC for these spell-like abilities is 10 + half the cavalier's level + his Charisma modifier.</Pair>
<Pair title="At 16th Level">The cavalier can use his spell-like abilities seven times per day, and he adds <Link to="/spell/charm_monster">charm monster</Link> and <Link to="/spell/terrible_remorse">terrible remorse</Link> to the list.</Pair>
</Ability>
<Ability id="curse-of-the-first-world-su" icon={["boost","lower","roll"]}>
<Pair single id="curse-of-the-first-world-su" flavor="An order of the blossom cavalier channels pandemonium through his weapon.">Curse of the First World (Su)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">His melee attacks count as chaotic-aligned for the purpose of overcoming damage reduction.</Pair>
<Pair title="Ability">In addition, whenever he confirms a critical hit against a target under an enchantment effect, that target is <Link to="/misc/confused">confused</Link> for 1d6 rounds. Each round the confused creature rolls to determine its action, it rolls twice and the cavalier chooses which result to use. This is a mind-affecting effect.</Pair>
</Ability>
</>};
const _order_of_the_blue_rose = {title: "Order of the Blue Rose", jsx: <><h2 id="order-order_of_the_blue_rose-order-of-the-blue-rose">Order of the Blue Rose</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 34</Link></p>
<p>The cavaliers of the order of the blue rose dedicate themselves to promoting peace in the lands they roam. Skilled warriors and adept diplomats, these cavaliers counsel wisdom, patience, and understanding, but are ever mindful of the need to take up arms to strike down aggressors, tyrants, or evil usurpers. Although they believe wholeheartedly in peace as an aim and a final goal, cavaliers of the blue rose are warriors first, and embrace their role as guardians of those who cannot or will not take up arms to defend themselves.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must guard against needless violence, protecting both the land and its people from wars they neither started nor wish to fight. He must seek to stop conflict with a minimum of bloodshed, to encourage peaceful resolutions to disagreements between intelligent creatures, and to mend the wounds opened by battle. He must also honor quarter when he gives it, protecting captives who have surrendered from his own allies if need be.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_blue_rose-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the blue rose cavalier issues a <em>challenge,</em> he receives a morale bonus on attack rolls made against the target of his <em>challenge,</em> if the target is an intelligent creature to whom the cavalier offered the chance to surrender (by taking a <strong className="hl">standard action</strong> to offer terms). <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />, max +5.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_blue_rose-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the blue rose cavalier adds <Link to="/skill/knowledge_history">Knowledge (history)</Link> and <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_blue_rose-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the blue rose cavalier uses <Link to="/skill/diplomacy">Diplomacy</Link> to try to mediate a dispute between two parties that do not include him, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_blue_rose-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the blue rose gains the following abilities as he increases in level.</p>
<Ability id="flat-of-the-blade-ex" icon={["boost"]}>
<Pair single id="flat-of-the-blade-ex" flavor="The cavalier of the order of the blue rose gains the ability to moderate his attacks in order to take an enemy alive.">Flat of the Blade (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">The cavalier no longer takes a -4 penalty when attacking with a lethal weapon to deal nonlethal damage. When dealing nonlethal damage, the cavalier receives a +2 bonus on damage rolls.</Pair>
<Pair title="Special">When the cavalier makes use of this ability, he must attempt to subdue his target without killing it; dealing lethal damage after using this ability, or allowing his allies to kill the target, is considered a violation of his edicts.</Pair>
</Ability>
<Ability id="inner-peace-ex" icon={["def"]}>
<Pair single id="inner-peace-ex" flavor="The cavalier has learned that while not all things in the world will go as he wishes, he must remain calm and centered.">Inner Peace (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">1 time/day + 1 per four cavalier levels beyond 8th<ByLevelPop levels={[[8,1],[12,2],[16,3],[20,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Immediate Action">Once per day, the cavalier may ignore an amount of damage from a single source (one attack, spell, or effect) equal to his cavalier level plus his Charisma modifier. He can only ignore hit point damage in this fashion.</Pair>
</Ability>
<Ability id="shield-of-blades-ex" icon={["protect","def"]}>
<Pair single id="shield-of-blades-ex" flavor="The cavalier gains an expert sense of impending violence around him.">Shield of Blades (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">When taking the <Link to="/misc/total_defense">total defense</Link> action, the cavalier can extend his protection to those around him, granting a +2 circumstance bonus to AC to all adjacent allies.</Pair>
<Pair title="Immediate Action">In addition, while taking the total defense action, the cavalier can attempt to deflect an attack by making an attack roll opposed by the attacker's original attack roll. If successful, the attack is deflected and deals no damage.</Pair>
</Ability>
</>};
const _order_of_the_cockatrice = {title: "Order of the Cockatrice", jsx: <><h2 id="order-order_of_the_cockatrice-order-of-the-cockatrice">Order of the Cockatrice</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 34</Link></p>
<p>A cavalier who belongs to this order serves only himself, working to further his own aims and increase his own prestige. Cavaliers of this order tend to be selfish and concerned only with personal goals and objectives.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must keep his own interests and aims above those of all others. He must always accept payment when it is due, rewards when earned, and an even (or greater) share of loot. The cavalier must take every opportunity to increase his own stature, prestige, and power.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_cockatrice-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the cockatrice cavalier issues a <em>challenge,</em> he receives a morale bonus on all melee damage rolls made against the target of his <em>challenge</em> as long as he is the only creature threatening the target (not counting his mount). <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_cockatrice-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the cockatrice cavalier adds <Link to="/skill/appraise">Appraise</Link> and <Link to="/skill/perform">Perform</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_cockatrice-def-icons" wrapper="prefixIcon" list={["def"]} /> In addition, an order of the cockatrice cavalier adds his Charisma modifier to the DC on another creature's attempt to demoralize him through <Link to="/skill/intimidate">Intimidate</Link> (in addition to his Wisdom modifier, as normal).</Cell></Row></Block>
<h3 id="order-order_of_the_cockatrice-order-abilities">Order Abilities</h3>
<p>A cavalier that belongs to the order of the cockatrice gains the following abilities as he increases in level.</p>
<Ability id="braggart-ex" icon={["power","boost"]}>
<Pair single id="braggart-ex">Braggart (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier can spend a <strong className="hl">standard action</strong> to extol his own accomplishments and battle prowess.<sup><InnerLink showBacklink="backlink-order-order_of_the_cockatrice-fake-fn-1" id="order-order_of_the_cockatrice-fake-fn-1" data-hash-target to="order-order_of_the_cockatrice-fake-fn-1-target">1</InnerLink></sup> He receives <Link to="/feat/dazzling_display">Dazzling Display</Link> as a bonus feat. He does not need a weapon in hand to use this ability. The cavalier receives a +2 morale bonus on melee attack rolls made against demoralized targets.</Pair>
</Ability>
<Ability id="steal-glory-ex" icon={["melee"]}>
<Pair single id="steal-glory-ex" flavor="The cavalier can steal the glory from another creature's successful strike.">Steal Glory (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">Whenever a creature other than the cavalier scores a critical hit against a target that the cavalier is threatening, he can make an attack of opportunity against the same target.</Pair>
</Ability>
<Ability id="moment-of-triumph-ex" icon={["boost","def"]}>
<Pair single id="moment-of-triumph-ex">Moment of Triumph (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Usage">Once per day.</Pair>
<Pair title="Free Action">The cavalier can declare a moment of triumph. For 1 round, the cavalier receives a competence bonus equal to his Charisma modifier on all ability checks, attack rolls, damage rolls, saving throws, and skill checks. This bonus is also added to his AC. In addition, any critical threats he makes are automatically confirmed.</Pair>
</Ability>
<section data-footnotes><h3 id="order-order_of_the_cockatrice-label">Footnotes</h3><ol>
<li id="order-order_of_the_cockatrice-fake-fn-1-target"><p>This ability is confusingly worded. The general consensus is that the morale bonus is constant and you get Dazzling Display as a bonus feat (if you meet its prerequisites), but you can use it as a standard action instead of a full-round action, and you can use it without a weapon in hand. As always, consult your GM. <InnerLink aria-label="Back to reference 1" id="backlink-order-order_of_the_cockatrice-fake-fn-1" data-hash-target to="order-order_of_the_cockatrice-fake-fn-1">↩</InnerLink></p></li></ol></section></>};
const _order_of_the_dragon = {title: "Order of the Dragon", jsx: <><h2 id="order-order_of_the_dragon-order-of-the-dragon">Order of the Dragon</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 35</Link></p>
<p>Cavaliers belonging to the order of the dragon dedicate themselves to a group of like-minded individuals, be it a mercenary company or a small band of adventurers. These cavaliers believe in loyalty and friendship, and are willing to lay down their lives to protect their allies.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must remain loyal to his allies and must always work to further the aims of the group. He must protect his allies from harm and defend their honor when called into doubt.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_dragon-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the dragon cavalier issues a <em>challenge,</em> his allies receive a circumstance bonus on melee attack rolls against the target of his <em>challenge</em> whenever he is threatening the target. <Bonus m c="cavalier" n={4} type="circumstance bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_dragon-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the dragon cavalier adds <Link to="/skill/perception">Perception</Link> and <Link to="/skill/survival">Survival</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_dragon-boost-icons" wrapper="prefixIcon" list={["boost"]} /> In addition, whenever an order of the dragon cavalier uses Survival to provide food and water for his allies or to protect his allies from harsh weather, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_dragon-order-abilities">Order Abilities</h3>
<p>A cavalier that belongs to the order of the dragon gains the following abilities as he increases in level.</p>
<Ability id="aid-allies-ex" icon={["protect","boost"]}>
<Pair single id="aid-allies-ex">Aid Allies (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">Whenever an order of the dragon cavalier uses the <Link to="/rule/aid_another_2">aid another</Link> action to assist one of his allies, the ally receives a +3 bonus to his Armor Class, attack roll, saving throw, or skill check.</Pair>
<Pair title="At 8th Level">This bonus becomes +4.</Pair>
<Pair title="At 14th Level">This bonus increases to +5.</Pair>
<Pair title="At 20th Level">This bonus becomes +6.</Pair>
</Ability>
<Ability id="strategy-ex" icon={["protect","boost","power"]}>
<Pair single id="strategy-ex">Strategy (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Standard Action">The cavalier can grant one of a number of bonuses to all allies within 30 feet (including himself). The allies must be able to see or hear the cavalier to receive this bonus. The cavalier can grant a +2 dodge bonus to AC for 1 round, a +2 morale bonus on all attack rolls for 1 round, or the ability to move up to their speed as an <strong className="hl">immediate action</strong> once.</Pair>
<Pair title="Special">The cavalier can grant a different bonus to each ally within range, but allies can only benefit from this ability once per combat.</Pair>
</Ability>
<Ability id="act-as-one-ex" icon={["power","melee","def","protect"]}>
<Pair single id="act-as-one-ex">Act as One (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Standard Action">The cavalier can move up to his speed and make a melee attack. All allies within 30 feet can also move up to their speed and make a melee attack as an <strong className="hl">immediate action</strong>. This movement and attack can be made as a <Link to="/rule/charge">charge</Link> if the movement qualifies. All attacks are made at a +2 bonus (this stacks with the bonus from a charge) and all participants receive a +2 dodge bonus to their AC for 1 round.</Pair>
<Pair title="Special">A cavalier can use this ability once per combat.</Pair>
</Ability>
</>};
const _order_of_the_eastern_star = {title: "Order of the Eastern Star", jsx: <><h2 id="order-order_of_the_eastern_star-order-of-the-eastern-star">Order of the Eastern Star</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 116</Link></p>
<p>This cavalier order exists to keep dangerous secrets hidden from the world and secretly protect the world against unimaginable threats from beyond the mortal realms. These cavaliers scout and observe, concerning themselves not with the trivial pursuit of morality, but rather with ensuring the survival of society itself.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must preserve the secrets of his order while acting to protect civilization against occult threats. He must thwart the schemes of otherworldly horrors and must give his order a full accounting of any potential threats.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_eastern_star-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever a cavalier of the order of the eastern star issues a <em>challenge,</em> he receives a dodge bonus to AC and an insight bonus on saves against the attacks and abilities of the target of his <em>challenge.</em> <Bonus m c="cavalier" n={4} pl p={1} />. He must be wearing light armor and carrying no more than a light load to receive these bonuses.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_eastern_star-skill-icons" wrapper="prefixIcon" list={["skill"]} /> A cavalier belonging to the order of the eastern star adds <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> and <Link to="/skill/knowledge_planes">Knowledge (planes)</Link> to his class skills.<br/><br/><Icons id="order-order_of_the_eastern_star-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> He can attempt Knowledge (arcana) and Knowledge (planes) checks untrained. If he has ranks in these skills, as long as a check involves knowledge of the occult or supernatural, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row>
<Row><Cell>Feats</Cell><Cell><Icons id="order-order_of_the_eastern_star-power-icons" wrapper="prefixIcon" list={["power"]} /> A cavalier of this order gains <Link to="/feat/psychic_sensitivity">Psychic Sensitivity</Link> as a bonus feat.</Cell></Row></Block>
<h3 id="order-order_of_the_eastern_star-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to this order gains the following abilities as he increases in level.</p>
<Ability id="guarded-ex" icon={["def"]}>
<Pair single id="guarded-ex">Guarded (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">The cavalier gains DR 1/- and a +2 morale bonus on saving throws when wearing light armor or no armor and <Link to="/misc/fighting_defensively">fighting defensively</Link> or using <Link to="/feat/combat_expertise">Combat Expertise</Link>. He loses the benefits of this ability if carrying a medium or heavier load.</Pair>
<Pair title="At 6th Level">This DR becomes 2/-.</Pair>
<Pair title="At 10th Level">This DR increases to 3/-.</Pair>
<Pair title="At 14th Level">This DR becomes 4/-.</Pair>
<Pair title="At 18th Level">This DR increases to 5/-.</Pair>
</Ability>
<Ability id="pierce-the-guard-ex" icon={["boost"]}>
<Pair single id="pierce-the-guard-ex">Pierce the Guard (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability"><p>When attacking with a light or one-handed weapon, the cavalier ignores the penalty for fighting defensively or using Combat Expertise on his first melee attack roll each round.</p>
<p>If <Link to="/rule/two_weapon_fighting">fighting with two weapons</Link>, he ignores the penalty for the first attack with each weapon, as long as the off-hand weapon is a light weapon.</p>
</Pair>
<Pair title="Special">The cavalier can't use this ability with double weapons.</Pair>
</Ability>
<Ability id="one-purpose-ex" icon={["protect"]}>
<Pair single id="one-purpose-ex">One Purpose (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">The cavalier's mount shares the benefits of the cavalier's <em>guarded</em> ability as long as both are wearing light or no armor and carrying no more than a light load. The cavalier must fight defensively or use Combat Expertise to grant these benefits, but the mount need not. In addition, the mount gains all the benefits of the cavalier's <em>challenge,</em> regardless of what barding it wears.</Pair>
</Ability>
</>};
const _order_of_the_eclipse = {title: "Order of the Eclipse", jsx: <><h2 id="order-order_of_the_eclipse-order-of-the-eclipse">Order of the Eclipse</h2>
<p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 32</Link></p>
<p><Link to="/race/hobgoblin">Hobgoblins</Link> have long taken advantage of the tactical edge darkvision gives them when fighting in darkness, particularly against elves, humans, and samsarans. As the ruling class of Kaoling, hobgoblin samurai have adopted the benefit of darkness as a spiritual alliance that forms a guiding principle in not only how they fight, but every aspect of their lives. This has given rise to the order of the eclipse, a respected <Link to="/class/samurai">samurai</Link> order devoted to darkness itself. Although the order is not officially restricted to hobgoblins, its edicts make it difficult for any samurai without darkvision to operate in its ranks.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The samurai cannot create light where it is not necessary - anything that can be done in darkness should be. The samurai must belong to a military organization (within Kaoling this is likely to be a warband commanded by a senior samurai, who in turn answers to Warlord Tsung-cha Kavangaki or one of the Council of Nine). The samurai must enforce his place within this order and societies that recognize its authority, obeying those senior to him without question and demanding total obedience from those beneath him. The samurai must take every opportunity to extinguish the lights of his foes.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_eclipse-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The order of the eclipse samurai gains a bonus on all <Link to="/skill/intimidate">Intimidate</Link> checks made against the target of his <em>challenge.</em> <Bonus m c="samurai" n={4} p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_eclipse-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the eclipse samurai adds <Link to="/skill/perception">Perception</Link> and <Link to="/skill/survival">Survival</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_eclipse-boost-icons" wrapper="prefixIcon" list={["boost"]} /> In addition, whenever he makes a Perception check to notice an invisible creature or object, he receives a bonus on the check equal to 1/2 his samurai level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_eclipse-order-abilities">Order Abilities</h3>
<p>A samurai that belongs to the order of the eclipse gains the following abilities as he increases in level.</p>
<Ability id="dark-rider-su" icon={["power"]}>
<Pair single id="dark-rider-su">Dark Rider (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">Whenever the samurai is on his mount, both he and his mount share any of the following senses if either of them possesses it: darkvision, low-light vision, <Link to="/umr/scent">scent</Link>, and <Link to="/umr/see_in_darkness">see in darkness</Link>. This applies regardless of the source of the sense (including senses gained from spells or magic items), but only while the samurai is mounted.</Pair>
<Pair title="Special">If the samurai and mount both have a sense but one has an improved version (such as a samurai with darkvision with a range of 60 feet riding a mount that has darkvision with a range of 90 feet), both receive the improved version of the sense.</Pair>
</Ability>
<Ability id="eclipsing-blade-sp" icon={["magic"]}>
<Pair single id="eclipsing-blade-sp">Eclipsing Blade (Sp)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">1 time/day + 1 per four samurai levels beyond 8th<ByLevelPop levels={[[8,1],[12,2],[16,3],[20,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Ability">The samurai can cast <Link to="/spell/darkness">darkness</Link> on a weapon he is holding. The <em>darkness</em> does not affect the vision of any order of the eclipse samurai, or that of their mounts. The spell immediately ends if the weapon leaves the samurai's hand.</Pair>
</Ability>
<Ability id="see-in-darkness-ex" icon={["power"]}>
<Pair single id="see-in-darkness-ex">See in Darkness (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">The samurai can see perfectly in darkness, even magical darkness, as the <Link to="/umr/see_in_darkness">universal monster ability</Link> of the same name.</Pair>
</Ability>
</>};
const _order_of_the_eel = {title: "Order of the Eel", jsx: <><h2 id="order-order_of_the_eel-order-of-the-eel">Order of the Eel</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_sea">Blood of the Sea pg. 24</Link></p>
<p>Cavaliers who join the order of the eel believe communication and negotiation are the true paths to greatness and success for all. They seek out new individuals to befriend, offer their services as guides or mercenaries, and negotiate the terms of mutually beneficial arrangements. <Link to="/race/locathah">Locathah</Link> eel riders were the founders of the order of the eel, but other aquatic races have since joined. Even a few land-dwelling cavaliers along the coastline have pledged themselves to this order of diplomats and negotiators.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must greet all strangers with an open mind and show a willingness to cooperate with others. The cavalier must never turn down the opportunity to forge alliances or strike bargains, so long as the terms of such agreements remain fair. The cavalier must punish those who have reneged on bargains struck with the cavalier or others of his order.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_eel-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the eel cavalier issues a <em>challenge,</em> allies of a different race than the cavalier receive a circumstance bonus on attack rolls against the target of his <em>challenge</em> whenever he is threatening the target. <Bonus m c="cavalier" n={4} type="circumstance bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_eel-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the eel cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/perception">Perception</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_eel-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the eel cavalier can attempt Knowledge (local) skill checks untrained. In addition, whenever an order of the eel cavalier uses <Link to="/skill/diplomacy">Diplomacy</Link> to negotiate the terms of an agreement, he receives a bonus on the check equal to half his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_eel-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the eel gains the following abilities as he increases in level.</p>
<Ability id="temporary-alliance-ex" icon={["boost","protect"]}>
<Pair single id="temporary-alliance-ex" flavor="An order of the eel cavalier gains the ability to create a meaningful, if temporary, alliance with another individual.">Temporary Alliance (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Full-Round Action">The cavalier enters into an alliance with a willing creature that has an Intelligence score of 4 or higher. The creature thereafter receives a +1 competence bonus on attack rolls against targets the cavalier threatens and on saving throws against spells and effects generated by those targets. These bonuses last for a number of rounds equal to <Link to="/misc/half">half</Link> his cavalier level, or until the cavalier creates a new <em>alliance</em> with a different creature.</Pair>
<Pair title="Special">A cavalier can have only one <em>alliance</em> active at a time; if he creates a new <em>alliance</em> while under the effects of an existing <em>alliance,</em> the existing <em>alliance</em> immediately ends and the new one takes effect.</Pair>
</Ability>
<Ability id="rally-allies-ex" icon={["boost"]}>
<Pair single id="rally-allies-ex" flavor="An order of the eel cavalier inspires diverse groups of allies against their common enemies, bringing them together based on their similarities while downplaying their differences.">Rally Allies (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">1 time/day + 1 per four cavalier levels beyond 8th<ByLevelPop levels={[[8,1],[12,2],[16,3],[20,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">The cavalier can grant a competence bonus on weapon damage rolls to all allies within 30 feet. The bonus is equal to the number of distinct races in the ally group, including the cavalier's race, up to a maximum bonus equal to the cavalier's Charisma modifier (minimum +1). This bonus lasts for 1 round.</Pair>
</Ability>
<Ability id="share-the-danger-su" icon={["def","protect"]}>
<Pair single id="share-the-danger-su" flavor="An order of the eel cavalier can form a pact to share danger with an ally.">Share the Danger (Su)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Full-Round Action"><p>The cavalier enters into this pact with a willing creature that has an Intelligence score of 4 or higher. The cavalier and his partner each gain a deflection bonus to AC equal to the cavalier's Charisma modifier (minimum +1).</p>
<p>A partner that takes damage from attacks and effects that deal hit point damage (including from special abilities) takes only half damage, and the other half of the damage is dealt to the other partner in the pact. Forms of harm that do not involve hit points, such as charm effects, ability score damage and drain, negative levels, and death effects, are not affected. If either partner in the pact suffers a reduction of hit points from a lowered Constitution score, the reduction is not split, as it is not hit point damage.</p>
</Pair>
<Pair title="Special">This effect ends if the cavalier makes a new pact (at which point the existing pact immediately ends), if the partners in the pact move more than 1,000 feet apart, or if either partner in the pact takes a <strong className="hl">swift action</strong> to dissolve the partnership. Damage already divided is not reassigned when the pact ends.</Pair>
</Ability>
</>};
const _order_of_the_ennead_star = {title: "Order of the Ennead Star", jsx: <><h2 id="order-order_of_the_ennead_star-order-of-the-ennead-star">Order of the Ennead Star</h2>
<p><strong>Sources</strong> <Link to="/source/path_of_the_hellknight">Path of the Hellknight pg. 58</Link></p>
<p>Cavaliers belonging to this order have joined the <Link to="/rule/hellknights">Hellknight</Link> crusade against chaos, adopting a life of ironclad discipline and swearing to thwart disorder by any means. Through intimidation and strength of arms, these severe warriors embody the grim fist of law, pursuing and crushing disorder wherever it festers. Many strike out from one of the Hellknights' stark, black citadels. Others roam between cities and villages, serving as judges and emissaries of a harsh vision of justice (see the <Link to="/arc-cavalier/circuit_judge">circuit judge cavalier archetype</Link>). Like other Hellknights, most members of this order begin their service by undergoing training at a Hellknight citadel or instruction from a true Hellknight. Most eventually pursue levels in the <Link to="/pclass/hellknight">Hellknight</Link> prestige class, looking ahead to the day when they will face their lethal test against the forces of Hell. Until then, members of the order of the Ennead Star are typically Hellknight armigers or other initiates with dispensation to quest and quell disorder wherever they might find it. Regardless of his own goals, each cavalier is associated with a specific group of Hellknights and rigidly follows its unbending strictures. Members of the order of the Ennead Star are most commonly found in the lands of Absalom, Cheliax, Isger, Rahadoum, and Varisia, but the cavaliers' goals might take members anywhere across the Inner Sea region.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier is a merciless champion of the law, and if he must crush dreams, coerce obedience, or slay in the name of law, that is a small price to pay for peace and progress. The cavalier must bring lawbreakers to justice, and when that is not possible, he must serve as executioner of that justice. He must also uphold the tenets of his <Link to="/ability/hellknight_orders">Hellknight order</Link>.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_ennead_star-boost-icons" wrapper="prefixIcon" list={["boost"]} /> An order of the Ennead Star cavalier gains bonuses when he <em>challenges</em> a creature of chaotic alignment with an Intelligence score of 3 or higher or one that the cavalier has witnessed committing a crime against local laws within the past hour. Against such a targets of his <em>challenge,</em> he receives a morale bonus on attack rolls. He also gains this bonus on <Link to="/skill/intimidate">Intimidate</Link> checks to demoralize such targets. <Bonus m c="cavalier" n={4} p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_ennead_star-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the Ennead Star cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/perception">Perception</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_ennead_star-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Additionally, he gains a circumstance bonus on Perception checks to act in a surprise round equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_ennead_star-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the Ennead Star gains the following abilities as he increases in level.</p>
<Ability id="oppress-sp" icon={["magic","boost"]}>
<Pair single id="oppress-sp">Oppress (Sp)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Swift Action">When the cavalier deals damage to an opponent with his Hellknight order's favored weapon, he can learn whether that creature's alignment is chaotic, as if he had cast <Link to="/spell/detect_chaos">detect chaos</Link> and studied the creature for 3 rounds.</Pair>
<Pair title="Passive Ability">Additionally, if he learns that a creature is chaotic by using this ability, he gains a +1 morale bonus on attack rolls against it. This bonus does not stack with itself, but it does stack with the bonus from the cavalier's <em>challenge.</em></Pair>
</Ability>
<Ability id="subjugate-ex" icon={["boost","power"]}>
<Pair single id="subjugate-ex">Subjugate (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability">Whenever the cavalier confirms a critical hit with a melee weapon against a creature of chaotic alignment with an Intelligence score of 3 or higher, or against a creature that the cavalier has witnessed committing a crime within the past hour, he adds his Charisma modifier to the total critical hit damage.</Pair>
<Pair title="Immediate Action">If the critical hit kills the creature or renders it unconscious, the cavalier can attempt an Intimidate check to demoralize all foes within 15 feet who can see him. This ability can be used only once per combat.</Pair>
</Ability>
<Ability id="hand-of-the-law-ex" icon={["power","boost","lower"]}>
<Pair single id="hand-of-the-law-ex">Hand of the Law (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Swift Action"><p>The cavalier can declare himself an enforcer of martial law. For a number of rounds equal to his Charisma modifier, the cavalier can ignore <Link to="/rule/difficult_terrain">difficult terrain</Link> and gains an additional +2 bonus on attack rolls while <Link to="/rule/charging">charging</Link>.</p>
<p>Any creatures the cavalier demoralizes while this ability is in effect are <Link to="/misc/shaken">shaken</Link> for a number of additional rounds equal to the cavalier's Charisma modifier. Additionally, when these creatures attack the cavalier, attempt saving throws against the cavalier's abilities, or attempt opposed skill checks against the cavalier, they take a -3 penalty for being shaken (instead of -2).</p>
</Pair>
<Pair title="Special">A cavalier can use this ability only once per combat.</Pair>
</Ability>
</>};
const _order_of_the_first_law = {title: "Order of the First Law", jsx: <><h2 id="order-order_of_the_first_law-order-of-the-first-law">Order of the First Law</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_sands">People of the Sands pg. 21</Link></p>
<p>Cavaliers belonging to the order of the First Law are dedicated to hunting down anyone practicing, preaching, or otherwise facilitating religion in Rahadoum.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must strive to protect atheists and all those who reject the gods. He must never have a patron deity or willingly serve agents of the divine. He must protect the common folk from suffering due to the actions of divine agents.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_first_law-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever an order of the First Law cavalier issues a <em>challenge,</em> each round that he makes an attack against the target of his <em>challenge,</em> he gains a number of <Link to="/rule/temporary_hit_points">temporary hit points</Link> on his turn equal to 1 + <Link to="/misc/one_fourth">one-fourth</Link> of his cavalier level. These temporary hit points last up to 1 hour.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_first_law-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the First Law cavalier adds <Link to="/skill/heal">Heal</Link> and <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_first_law-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the First Law cavalier can attempt Knowledge (religion) skill checks untrained. If he has ranks in the skill, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1) when making checks to identify members of religious faiths or religious paraphernalia.</Cell></Row></Block>
<h3 id="order-order_of_the_first_law-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the First Law gains the following abilities as he increases in level.</p>
<Ability id="rejection-of-faith-ex" icon={["def"]}>
<Pair single id="rejection-of-faith-ex" flavor="The cavalier must refuse all divine magic, including helpful effects or spells.">Rejection of Faith (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">As long as he has not benefited from divine magic in the past 24 hours, he receives a +2 morale bonus on one saving throw of his choice. Each day he can change the saving throw to which this bonus applies.</Pair>
</Ability>
<Ability id="threat-of-reason-ex" icon={["lower"]}>
<Pair single id="threat-of-reason-ex">Threat of Reason (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability">Whenever the cavalier threatens a space occupied by a divine spellcaster, the spellcaster must add 4 to the DC of any <Link to="/rule/concentration">concentration</Link> checks, <Link to="/spell/dispel">dispel</Link> checks, or caster level checks she attempts.</Pair>
</Ability>
<Ability id="godslayer-ex" icon={["boost"]}>
<Pair single id="godslayer-ex">Godslayer (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">Whenever the cavalier makes a melee attack against the target of his <em>challenge</em> and that target is a divine spellcaster, the cavalier gains a bonus on attack and damage rolls equal to his Charisma modifier. This damage is multiplied on a critical hit.</Pair>
</Ability>
</>};
const _order_of_the_flame = {title: "Order of the Flame", jsx: <><h2 id="order-order_of_the_flame-order-of-the-flame">Order of the Flame</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_elements">Blood of the Elements pg. 7</Link></p>
<p>A cavalier of the order of the flame devotes his life to the pursuit of personal glory. Even if such pursuit puts his own life on the line, the cavalier pursues legendary status and the fame and glory associated with such renown.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must pursue glory for himself and those with whom he associates. He must strive to heap glory upon his name, no matter the costs. He must <em>challenge</em> and defeat an ever-increasing host of rivals to further cement his illustrious reputation.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell>A cavalier of the order of the flame becomes ever more emboldened with each glorious victory.<br/><br/><Icons id="order-order_of_the_flame-power-down-boost-icons" wrapper="prefixIcon" list={["power","down","boost"]} /> As an <strong className="hl">immediate action</strong> after reducing the target of his <em>challenge</em> to 0 hit points or fewer, the cavalier can elect to issue a <em>glorious challenge</em> to an opponent within 15 feet. A <em>glorious challenge</em> does not count against the cavalier's number of <em>challenges</em> per day, but otherwise acts like a cavalier's <em>challenge</em> class feature.<br/><br/>When he issues a <em>glorious challenge,</em> the cavalier takes a -2 penalty to AC for the duration of the <em>glorious challenge</em> (this penalty stacks with the usual -2 AC penalty against opponents other than the target of the cavalier's <em>challenge</em>). The cavalier gains a morale bonus on melee damage rolls against the target of his <em>glorious challenge</em> equal to 2 &times; the number of consecutive <em>glorious challenges</em> he has issued thus far.<br/><br/>As long as he continues to defeat targets of his <em>glorious challenges</em> and there are more opponents in range, the cavalier can continue to issue <em>glorious challenges</em> indefinitely, with the penalty to AC and the bonus on damage rolls increasing with each subsequent foe. For example, a 5th-level cavalier that has just issued his third <em>glorious challenge</em> after defeating the original target of his <em>challenge</em> takes a -6 penalty to AC (-8 against creatures other than the target of his <em>glorious challenge</em>) and gains a +11 bonus on melee damage rolls (a +5 bonus from his base <em>challenge</em> ability plus a +6 morale bonus for three consecutive <em>glorious challenges</em>).</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_flame-skill-icons" wrapper="prefixIcon" list={["skill"]} /> A cavalier of the order of the flame adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/survival">Survival</Link> to his class skills.<br/><br/><Icons id="order-order_of_the_flame-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever the cavalier's current hit point total matches or exceeds his maximum hit point total, he gains a bonus on <Link to="/skill/intimidate">Intimidate</Link> checks equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_flame-order-abilities">Order Abilities</h3>
<p>A cavalier of the order of the flame gains the following abilities as he increases in level.</p>
<Ability id="foolhardy-rush-ex" icon={["power"]}>
<Pair single id="foolhardy-rush-ex" flavor="The cavalier can charge across the battlefield at a moment's notice.">Foolhardy Rush (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Immediate Action">Whenever the cavalier attempts an initiative check, as long as he rolls an 11 or higher on the die, he can move up to his base speed and he is not considered <Link to="/rule/flat_footed">flat-footed</Link>. If the cavalier takes an action to move during his next turn, he subtracts the number of feet moved during the initiative check from his total movement.</Pair>
</Ability>
<Ability id="daunting-success-ex" icon={["lower"]}>
<Pair single id="daunting-success-ex">Daunting Success (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Immediate Action">Whenever the cavalier confirms a critical hit with a melee weapon, he can attempt an Intimidate check to demoralize all foes within 15 feet who can see him. This ability can be used only once per combat.</Pair>
</Ability>
<Ability id="blaze-of-glory-ex" icon={["boost"]}>
<Pair single id="blaze-of-glory-ex">Blaze of Glory (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Standard Action">The cavalier can declare a <em>blaze of glory.</em> For a number of rounds equal to his Charisma modifier, the cavalier increases his base speed by 10 feet, can ignore <Link to="/rule/difficult_terrain">difficult terrain</Link> while <Link to="/rule/charging">charging</Link>, and gains a +4 bonus on his attack rolls (instead of +2). A cavalier can use this ability only once per combat.</Pair>
</Ability>
</>};
const _order_of_the_green = {title: "Order of the Green", jsx: <><h2 id="order-order_of_the_green-order-of-the-green">Order of the Green</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 44</Link>, <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 13</Link></p>
<p>Cavaliers of the order of the Green are dedicated to protecting wild places and creatures, embracing the <Link to="/faith/green_faith">Green Faith</Link> in all its glory and natural wonder.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier knows his place in the natural order and strives to defend the balance of nature. He must be willing to allow nature to take its course, and he must stop all those who would do harm to its delicate balance. He will not tolerate aberrant creatures, undead, or the irresponsible and greedy consumption of natural resources. He may be farsighted and seek to establish agreements that lead to lasting protection of the natural world, but resorts to violence if it is the most effective way to enforce such protection.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_green-down-boost-icons" wrapper="prefixIcon" list={["down","boost"]} /> An order of the Green cavalier can't issue a <em>challenge</em> against any creature of the animal or plant type. Whenever he issues a <em>challenge,</em> he receives a morale bonus on attack rolls against the target of his <em>challenge.</em> <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.<br/><br/><Icons id="order-order_of_the_green-roll-icons" wrapper="prefixIcon" list={["roll"]} /> If the target of his <em>challenge</em> is of the aberration or undead type, each round he can roll his first attack roll against the target creature twice and take the higher result.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_green-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the Green cavalier adds <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> and <Link to="/skill/survival">Survival</Link> as class skills.<br/><br/><Icons id="order-order_of_the_green-boost-icons" wrapper="prefixIcon" list={["boost"]} /> In addition, whenever an order of the Green cavalier attempts a Survival check to track foes of the aberration or undead type, he receives a bonus on the check equal to half his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_green-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the Green gains the following abilities.</p>
<Ability id="favored-terrain-ex" icon={["power"]}>
<Pair single id="favored-terrain-ex">Favored Terrain (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Choice">An order of the Green cavalier chooses a <Link to="/ability/favored_terrain">favored terrain</Link> from the list of ranger favored terrains. He gains this as a <em>favored terrain,</em> as the ranger class feature of the same name.</Pair>
<Pair title="At 8th Level">He selects another favored terrain, and the skill bonus in any one favored terrain (including the one just selected, if so desired) increases by 2.</Pair>
<Pair title="At 14th Level">He selects another favored terrain, and the skill bonus in any one favored terrain (including the one just selected, if so desired) increases by 2.</Pair>
<Pair title="At 20th Level">He selects another favored terrain, and the skill bonus in any one favored terrain (including the one just selected, if so desired) increases by 2.</Pair>
</Ability>
<Ability id="cut-the-corruption-su" icon={["boost"]}>
<Pair single id="cut-the-corruption-su">Cut the Corruption (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Free Action">An order of the Green cavalier can touch a weapon and enhance it once per day. For 1 minute, the weapon glows with a deep-green light and deals an additional 1d6 points of damage against aberrations and undead. This damage does not stack with the additional damage granted by the <Link to="/magic-enh/bane">bane</Link> weapon special ability.</Pair>
<Pair title="At 16th Level">He can do this twice a day.</Pair>
</Ability>
<Ability id="end-of-the-cycle-su" icon={["magic"]}>
<Pair single id="end-of-the-cycle-su" flavor="Things killed by an order of the Green cavalier tends to stay dead.">End of the Cycle (Su)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">When the cavalier kills a creature, it is treated as if it were killed by a death effect for the purposes of magic that can restore it to life. In addition, it's placed under the effects of a permanent <Link to="/spell/sanctify_corpse">sanctify corpse</Link> effect (using the cavalier's level as the spell's caster level).</Pair>
</Ability>
</>};
const _order_of_the_guard = {title: "Order of the Guard", jsx: <><h2 id="order-order_of_the_guard-order-of-the-guard">Order of the Guard</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_combat">Inner Sea Combat pg. 30</Link></p>
<p>Cavaliers who join the order of the guard dedicate themselves to the staunch and unyielding protection of a specific person or object - generally one they have been hired to protect. Members of the order of the guard are often mercenaries, offering their valuable services for a fee to those who wish to protect their investments; this is especially in Druma, where many cavaliers belong to the illustrious and steadfast Blackjackets of the Mercenary League. An order of the guard cavalier can offer his services to a cause in which he believes without accepting a monetary payment, though the cavalier's protection must come at some price, be it a favor, the release of knowledge, or other intangible trade. A tenet of the order is that the high level of protection the order strives for is only obtainable if the protector invests something of himself in the task and stands to lose something valuable should he fail.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>An order of the guard cavalier must strive to protect his ward to the best of his ability, even if doing so costs the cavalier his life. The cavalier must always receive some compensation for his services, be it money, a favor, or other payment. A member of the order of the guard must carry out the orders stipulated in his contract or dictated by his employer as long as doing so does not violate other elements of the order's code or a previously agreed upon contract.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_guard-protect-def-icons" wrapper="prefixIcon" list={["protect","def"]} /> At the start of each day, an order of the guard cavalier must declare a person or object (including an easily defined group of objects, such as a series of chests or a collection of books) that he is dedicated to protecting that day, typically the subject he has been hired to protect; the selected item is known as the cavalier's <em>ward.</em> Whenever the cavalier issues a <em>challenge,</em> he receives a morale bonus to AC against the target of his <em>challenge</em> so long as the cavalier is physically located between his <em>ward</em> and the target. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_guard-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the guard cavalier adds <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> and <Link to="/skill/perception">Perception</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_guard-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Additionally, an order of the guard cavalier receives a bonus on <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> checks equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_guard-order-abilities">Order Abilities</h3>
<p>An order of the guard cavalier gains the following abilities as he increases in level.</p>
<Ability id="prepared-for-the-journey-ex" icon={["boost"]}>
<Pair single id="prepared-for-the-journey-ex">Prepared for the Journey (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability"><p>The cavalier can prepare for the terrain through which he will be traveling with 48 hours of study and customization of his equipment. He can select any terrain type from the list available to a ranger for his <Link to="/ability/favored_terrain">favored terrain</Link> class feature. While in the selected terrain, the cavalier gains a +2 bonus on initiative checks and on Knowledge (geography), Perception, <Link to="/skill/stealth">Stealth</Link>, and <Link to="/skill/survival">Survival</Link> skill checks.</p>
<p>Additionally, when calculating <Link to="/rule/overland_movement">overland movement</Link> speed in the selected terrain, the cavalier and his mount treat trackless terrain as though it contains a road or trail, and terrain with a road or trail as though it were a highway. If traveling along a highway, the cavalier and his mount can travel for 10 hours before needing to attempt Constitution checks for a forced march.</p>
</Pair>
<Pair title="At 8th Level">The bonus becomes +3.</Pair>
<Pair title="At 14th Level">The bonus increases to +4.</Pair>
<Pair title="At 20th Level">The bonus becomes +5.</Pair>
</Ability>
<Ability id="close-at-hand-ex" icon={["boost","def","magic"]}>
<Pair single id="close-at-hand-ex">Close at Hand (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability"><p>When the cavalier is within 30 feet of his <em>ward,</em> he gains a +1 morale bonus on attack rolls, damage rolls, and saving throws.</p>
<p>If his <em>ward</em> is captured, stolen, or otherwise in the possession or control of the cavalier's enemies, the cavalier loses these benefits. In their place, he gains the effects of a <Link to="/spell/locate_object">locate object</Link> or <Link to="/spell/status">status</Link> spell (depending on the nature of his <em>ward</em>) targeting his <em>ward</em> and lasting 24 hours. When moving toward his <em>ward,</em> the cavalier and his mount increase their speed by 10 feet.</p>
</Pair>
<Pair title="At 12th Level">The bonus speed increases to 15 feet and the other bonuses increase to +2.</Pair>
<Pair title="At 16th Level">The bonus speed increases to 20 feet and the other bonuses increase to +3.</Pair>
<Pair title="At 20th Level">The bonus speed increases to 25 feet and the other bonuses increase to +4.</Pair>
</Ability>
<Ability id="quick-retort-ex" icon={["melee","boost"]}>
<Pair single id="quick-retort-ex" flavor={<>The cavalier can strike out at those who mean his <em>ward</em> harm.</>}>Quick Retort (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">Whenever a creature attacks the cavalier's <em>ward,</em> or attempts to steal, sunder, or otherwise wrest control of it from the cavalier or his allies, the attacking creature provokes an attack of opportunity from the cavalier. The cavalier receives a +2 bonus on attacks of opportunity he makes against such creatures.</Pair>
</Ability>
</>};
const _order_of_the_hammer = {title: "Order of the Hammer", jsx: <><h2 id="order-order_of_the_hammer-order-of-the-hammer">Order of the Hammer</h2>
<p><strong>Sources</strong> <Link to="/source/the_harrow_handbook">The Harrow Handbook pg. 18</Link></p>
<p>Cavaliers of the order of the hammer respect might over all, and believe that those who prove their strength have earned the right to make decisions for the weak. When the cavalier's own goals conflict with those of a mighty ruler, the cavalier must prove that her own strength and ideals are superior.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must continually strive to prove her own strength as well as the strength of those she is allied with, especially when faced with adversity or by those who would seek to best the cavalier's brawn.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_hammer-melee-icons" wrapper="prefixIcon" list={["melee"]} /> An order of the hammer cavalier can attempt a free <Link to="/rule/grapple">grapple</Link> check or free <Link to="/rule/sunder">sunder</Link> combat maneuver check anytime she takes the full-attack action against the target of her <em>challenge.</em> This free combat maneuver does not provoke an attack of opportunity.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_hammer-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the hammer cavalier adds <Link to="/skill/acrobatics">Acrobatics</Link> and <Link to="/skill/knowledge_local">Knowledge (local)</Link> to her list of class skills.<br/><br/><Icons id="order-order_of_the_hammer-boost-icons" wrapper="prefixIcon" list={["boost"]} /> In addition, whenever the cavalier uses Acrobatics to jump, she can add her Strength bonus to the check in addition to her Dexterity modifier, and she receives a bonus on Acrobatics checks to jump equal to 1/2 her cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_hammer-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the hammer gains the following abilities as she increases in level.</p>
<Ability id="mighty-bash-ex" extraClasses="hasSubs" icon={["def","boost"]}>
<Pair single id="mighty-bash-ex">Mighty Bash (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">The cavalier does not provoke attacks of opportunity when she attacks foes while unarmed so long as she is dealing nonlethal damage.</Pair>
<Pair title="Ability">The cavalier's unarmed strikes deal more nonlethal damage than usual; she is treated as having a number of <Link to="/class/monk">monk</Link> levels equal to her cavalier level for the purpose of determining how much nonlethal damage her unarmed strikes deal. For example, a 12th-level cavalier of the order of the hammer would deal 2d6 points of nonlethal damage with her unarmed strike.</Pair>
<Pair title="Special">The cavalier must still select the <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link> feat if she wants to deal lethal damage with her unarmed strike, and lethal damage dealt with her unarmed strike is not increased by this ability.</Pair>
</Ability>
<Ability id="unarmed-strike" extraClasses="subAbility" icon={["melee"]}>
<Pair single id="unarmed-strike" flavor="Relevant text from the monk class ability.">Unarmed Strike</Pair>
<Pair title="Info">Unarmed strike damage is based on your size.</Pair>
<Pair title="At 1st Level">Your unarmed strike deals 1d4 (Small), 1d6 (Medium), or 1d8 (Large) damage.</Pair>
<Pair title="At 4th Level">Your unarmed strike now deals 1d6 (Small), 1d8 (Medium), or 2d6 (Large) damage.</Pair>
<Pair title="At 8th Level">Your unarmed strike now deals 1d8 (Small), 1d10 (Medium), or 2d8 (Large) damage.</Pair>
<Pair title="At 12th Level">Your unarmed strike now deals 1d10 (Small), 2d6 (Medium), or 3d6 (Large) damage.</Pair>
<Pair title="At 16th Level">Your unarmed strike now deals 2d6 (Small), 2d8 (Medium), or 3d8 (Large) damage.</Pair>
<Pair title="At 20th Level">Your unarmed strike now deals 2d8 (Small), 2d10 (Medium), or 4d8 (Large) damage.</Pair>
</Ability>
<Ability id="crushing-grapple-ex" icon={["power","boost"]}>
<Pair single id="crushing-grapple-ex">Crushing Grapple (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">The cavalier gains <Link to="/feat/chokehold">Chokehold</Link> as a bonus feat, even if she does not meet the prerequisites. She does not take the -5 penalty on <Link to="/rule/grapple">grapple</Link> checks to put an opponent in a chokehold.</Pair>
</Ability>
<Ability id="inspiring-flex-ex" icon={["boost","def","protect"]}>
<Pair single id="inspiring-flex-ex" flavor="The cavalier can display her own brawn to inspire greater strength in his allies.">Inspiring Flex (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Usage">1 round/day per two cavalier levels; these rounds need not be consecutive</Pair>
<Pair title="Standard Action">She can grant herself and any allies within 30 feet a +4 morale bonus on melee attack rolls, combat maneuver checks, Fortitude saves, and Strength checks. The cavalier can maintain her inspiring flex as a <strong className="hl">free action</strong>, and she can use this ability for a number of rounds per day equal 1/2 her cavalier level; this duration need not be continuous.</Pair>
</Ability>
</>};
const _order_of_the_hero = {title: "Order of the Hero", jsx: <><h2 id="order-order_of_the_hero-order-of-the-hero">Order of the Hero</h2>
<p><strong>Sources</strong> <Link to="/source/monster_hunters_handbook">Monster Hunter's Handbook pg. 13</Link></p>
<p>A cavalier belonging to this order specializes in hunting down large monsters and protecting communities from them. Cavaliers of this order tend to value bravery, dedication, and single-minded determination.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must choose an area, whether it's a settlement or nation, and vows to slay any monster threatening that area. He must fulfill any pledge he makes to slay a beast, tracking it to its lair if necessary, and forsaking any new quarry until his current target is slain. The cavalier must attempt to ensure that no lasting damage is dealt to his domain in the pursuit of his prey.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_hero-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the hero cavalier issues a <em>challenge,</em> he receives a morale bonus on melee damage rolls against the target of his <em>challenge</em> if it is at least one size category larger than he is. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_hero-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the hero cavalier adds <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> and <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_hero-boost-icons" wrapper="prefixIcon" list={["boost"]} /> In addition, whenever an order of the hero cavalier uses a Knowledge check to identify a monster, he gains a bonus on this check equal to half his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_hero-order-abilities">Order Abilities</h3>
<p>A cavalier who belongs to the order of the hero gains the following abilities as he increases in level.</p>
<Ability id="monster-expert-ex" icon={["def"]}>
<Pair single id="monster-expert-ex" flavor="The cavalier learns how to dodge the attacks of his monstrous foes and the traps in their lairs.">Monster Expert (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">He gains a bonus equal to his Charisma bonus on Fortitude and Reflex saves against abilities and spells that have an area of effect.</Pair>
</Ability>
<Ability id="resist-energy-su" icon={["def"]}>
<Pair single id="resist-energy-su" flavor="The cavalier can steel himself against harmful energies.">Resist Energy (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">1 time/day + 1 per four cavalier levels beyond 8th<ByLevelPop levels={[[8,1],[12,2],[16,3],[20,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Move-Equivalent Action">The cavalier chooses one of the following: acid, cold, electricity, or fire. He gains energy <Link to="/umr/resistance">resistance</Link> 5 against the chosen type for 1 minute.</Pair>
<Pair title="At 12th Level">The resistance becomes 10.</Pair>
<Pair title="At 16th Level">The resistance increases to 15.</Pair>
<Pair title="At 20th Level">The resistance becomes 20.</Pair>
</Ability>
<Ability id="counterstriking-challenge-ex" icon={["melee","lower"]}>
<Pair single id="counterstriking-challenge-ex">Counterstriking Challenge (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">Once per day when he <em>challenges</em> a Large or larger creature, the cavalier can also prepare to interrupt the creature's special attacks. The <em>challenged</em> target provokes an attack of opportunity from the cavalier whenever it activates an extraordinary or a supernatural attack (such as a breath weapon or gaze attack). If the cavalier deals damage with this attack, the creature must succeed at a Will save (DC = 10 + half the cavalier's level + his Charisma modifier) or it fails to activate the special attack and loses the action it took to do so.</Pair>
<Pair title="Special">The cavalier can perform three such attacks of opportunity over the course of a <em>counterstriking challenge.</em></Pair>
</Ability>
</>};
const _order_of_the_land = {title: "Order of the Land", jsx: <><h2 id="order-order_of_the_land-order-of-the-land">Order of the Land</h2>
<p><strong>Sources</strong> <Link to="/source/knights_of_the_inner_sea">Knights of the Inner Sea pg. 24</Link></p>
<p>There are some cavaliers who dedicate themselves to the land and the people who inhabit the rural areas between urban centers. These cavaliers often lead untrained militias of revolutionaries in backwoods towns, fighting against oppressive governments or the savage elements that threaten citizens in their daily lives. Self-reliance and the ability to make do with sparse resources are hallmarks of a cavalier who follows the order of the land.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must always strive to protect the common folk from the depredations of oppressive regimes. He must not decline any duty or mission because he is not properly equipped for it.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_land-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the land cavalier issues a <em>challenge,</em> he receives a morale bonus on ranged attack rolls against the target of his <em>challenge.</em> <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_land-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the land cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/survival">Survival</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_land-boost-icons" wrapper="prefixIcon" list={["boost"]} /> In addition, whenever an order of the land cavalier makes a Survival check to avoid getting lost, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_land-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the land gains the following abilities as he increases in level.</p>
<Ability id="adaptive-strike-ex" icon={["power","lower"]}>
<Pair single id="adaptive-strike-ex">Adaptive Strike (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier receives <Link to="/feat/catch_off_guard">Catch Off-Guard</Link> as a bonus feat.</Pair>
<Pair title="Swift Action">He can cause an armed opponent to become flat-footed against any attacks he makes during that round with an improvised weapon. This ability can be used once per combat.</Pair>
</Ability>
<Ability id="terrain-training-ex" icon={["boost"]}>
<Pair single id="terrain-training-ex">Terrain Training (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Choice">The cavalier may select a terrain type from the ranger <Link to="/ability/favored_terrain">Favored Terrains</Link> table.</Pair>
<Pair title="Standard Action">He can shout orders that grant all allies within 60 feet a competence bonus equal to his Charisma modifier on initiative checks and <Link to="/skill/knowledge_geography">Knowledge (geography)</Link>, <Link to="/skill/perception">Perception</Link>, and Survival checks while they are in the chosen terrain for a number of rounds equal to 1/2 his cavalier level.</Pair>
<Pair title="At 12th Level">The cavalier may select a new terrain type that this ability can affect.</Pair>
<Pair title="At 16th Level">The cavalier may select a new terrain type that this ability can affect.</Pair>
<Pair title="At 20th Level">The cavalier may select a new terrain type that this ability can affect.</Pair>
</Ability>
<Ability id="wild-charge-ex" icon={["boost"]}>
<Pair single id="wild-charge-ex">Wild Charge (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">The cavalier and his mount can ignore <Link to="/rule/difficult_terrain">difficult terrain</Link> for the purpose of making a <Link to="/rule/charge">charge</Link> attack. In addition, if the charge attack is successful and both he and his opponent are occupying squares with difficult terrain, the cavalier gains a +2 competence bonus when using his <em>mighty charge</em> ability to make a bull rush, disarm, sunder, or trip <Link to="/rule/combat_maneuver">combat maneuver</Link>.</Pair>
</Ability>
</>};
const _order_of_the_lion = {title: "Order of the Lion", jsx: <><h2 id="order-order_of_the_lion-order-of-the-lion">Order of the Lion</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 36</Link></p>
<p>A cavalier who belongs to this order has pledged himself to a sovereign; be it a king, queen, or even the local warlord. Cavaliers of this order are stalwart and dedicated to their cause, willing to go any length to ensure the safety of their lord and his domain.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must protect the life and lands of his sovereign at all costs. He must obey the commands of his sovereign without question. He must strive to expand the power and prestige of his realm.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_lion-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the lion cavalier issues a <em>challenge,</em> he receives a dodge bonus to his AC against attacks made by the target of his <em>challenge.</em> <Bonus m c="cavalier" n={4} type="dodge bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_lion-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the lion cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_lion-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the lion cavalier can make Knowledge (nobility) skill checks untrained. If he has ranks in the skill, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1) as long as the check involves his sovereign.</Cell></Row></Block>
<h3 id="order-order_of_the_lion-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the lion gains the following abilities as he increases in level.</p>
<Ability id="lions-call-ex" icon={["protect","boost"]}>
<Pair single id="lions-call-ex" flavor="An order of the lion cavalier gains the ability to rally his allies.">Lion's Call (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Standard Action"><p>The cavalier can give an encouraging speech which grants all allies within 60 feet a competence bonus on their saving throws against fear equal to his Charisma modifier and a +1 competence bonus on attack rolls for a number of rounds equal to his cavalier level.</p>
<p>If an ally within range is under the effect of a spell or ability that causes him to be frightened or panicked, he can immediately make another saving throw to resist the effect (if allowed).</p>
</Pair>
</Ability>
<Ability id="for-the-king-ex" icon={["boost"]}>
<Pair single id="for-the-king-ex" flavor="An order of the lion cavalier can call out to his allies, inspiring them to greatness.">For the King (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Swift Action">The cavalier can grant a competence bonus equal to his Charisma modifier on all attack and damage rolls to all allies within 30 feet. This bonus lasts for 1 round. This ability can be used once per combat.</Pair>
</Ability>
<Ability id="shield-of-the-liege-ex" icon={["protect"]}>
<Pair single id="shield-of-the-liege-ex" flavor="An order of the lion cavalier can protect those around him.">Shield of the Liege (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">Allies that are adjacent to the cavalier receive a +2 shield bonus to their AC.</Pair>
<Pair title="Immediate Action">The cavalier can redirect an attack made at a creature adjacent to himself, as long as the creature making the attack is within the cavalier's reach. This ability must be declared before the attack roll is made. The attack is made against the cavalier's AC and defenses, even if the creature could not normally reach or attack the cavalier. The cavalier loses any cover or concealment bonuses when subject to the redirected attack.</Pair>
</Ability>
</>};
const _order_of_the_monument = {title: "Order of the Monument", jsx: <><h2 id="order-order_of_the_monument-order-of-the-monument">Order of the Monument</h2>
<p><strong>Sources</strong> <Link to="/source/disciples_doctrine">Disciple's Doctrine pg. 15</Link></p>
<p>Cavaliers who join the order of the monument dedicate themselves to the protection and service of a particular city or settlement and often follow or respect the faiths of their home locale. Cavaliers belonging to this order hold themselves to their city's laws and customs even when traveling abroad.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must strive to protect the settlement, all those who reside within it, and those travelers who hail from it. He must adhere to the settlement's laws even while away from its borders and promote its populace's overarching ideals and values whenever possible.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_monument-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever an order of the monument cavalier issues a <em>challenge,</em> he gains a dodge bonus to his AC against attacks made by the target of his <em>challenge</em> when the cavalier is <Link to="/rule/flanked">flanked</Link>, as well as a morale bonus on saving throws against fear and mind-affecting effects. <Bonus m c="cavalier" n={4} pl p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_monument-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the monument cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_monument-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the monument cavalier chooses one of the two gained skills. He can attempt skill checks with his chosen skill untrained. If he has ranks in the skill, he receives a bonus on the check equal to half his cavalier level (minimum +1) as long as the check involves his chosen settlement or a faith with a significant presence in his chosen settlement.</Cell></Row></Block>
<h3 id="order-order_of_the_monument-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the monument gains the following as he increases in level.</p>
<Ability id="sworn-defender-ex" icon={["def"]}>
<Pair single id="sworn-defender-ex">Sworn Defender (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">The cavalier gains a +1 morale bonus on saving throws to resist effects created by creatures whose alignments are at least two steps away from his settlement's alignment (e.g., a cavalier of a lawful good settlement and an opponent of neutral alignment). If the creature's alignment is three or more steps away from his settlement's alignment, the bonus increases to +2.</Pair>
</Ability>
<Ability id="protector-of-the-people-ex" icon={["protect"]}>
<Pair single id="protector-of-the-people-ex" flavor="The cavalier can inspire the people around him.">Protector of the People (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">1 time/day + 1 per four cavalier levels beyond 8th<ByLevelPop levels={[[8,1],[12,2],[16,3],[20,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Swift Action">Each creature within 30 feet that is either a resident of his chosen settlement or whose alignment is within one step of the cavalier's settlement gains a morale bonus on saving throws equal to the cavalier's Charisma modifier for 1 round. This bonus doubles if a creature meets both requirements.</Pair>
</Ability>
<Ability id="bastion-of-the-monument-ex" icon={["boost","def","protect"]}>
<Pair single id="bastion-of-the-monument-ex" flavor="The cavalier defends his homeland with unmatched ferocity.">Bastion of the Monument (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Usage">1 round/day per two cavalier levels; these rounds need not be consecutive, but they must be spent in 1-round increments</Pair>
<Pair title="Swift Action">The cavalier can declare an opponent an enemy of his settlement. This grants the cavalier and his allies a +4 bonus on attack rolls, damage rolls, and ability and skill checks against the opponent, as well as on saving throws to resist effects originating from that opponent. The cavalier can end this ability as a <strong className="hl">swift action</strong>.</Pair>
</Ability>
</>};
const _order_of_the_paw = {title: "Order of the Paw", jsx: <><h2 id="order-order_of_the_paw-order-of-the-paw">Order of the Paw</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 64</Link></p>
<div className="sideNoteWrap roundish startAlign singular delist"><ScrollContainer id="order-order_of_the_paw--table-0"><table><tbody><tr><ThLink scope="row" to="/icons/confirmed"><IonIcon aria-label="Prerequisites" icon="/icons/confirmed.svg" /></ThLink><td><ul><li><Link to="/race/halfling">Halfling</Link></li><li>Mount is a dog or wolf</li></ul></td></tr></tbody></table></ScrollContainer></div><p>Only <Link to="/companion/dog">dog</Link>- or <Link to="/companion/wolf">wolf</Link>-riding halflings are eligible to join this order of cavaliers. When they do, they pledge to defend halflings, halfling settlements, and other innocent folks by patrolling the wilderness and seeking out possible threats to both individuals and whole communities. These cavaliers hunt down potential danger with a ruthless efficiency and determination that non-halflings find surprising and even somewhat alarming.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must strive to protect his community from rampaging monsters and fearsome conquers alike. His first priority is to aid halfling communities, but he also is sworn to protect those who cannot protect themselves from such threats in the wild. He must never take any action that would put a halfling community or an innocent creature in jeopardy. An order of the paw cavalier must take either a <Link to="/companion/wolf">wolf</Link> or a <Link to="/companion/dog">dog</Link> as his mount.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_paw-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever an order of the paw cavalier issues a <em>challenge,</em> his mount gains a dodge bonus to AC as long it is threatening the target of the cavalier's <em>challenge</em> and the cavalier is riding the mount. <Bonus m c="cavalier" n={4} type="dodge bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_paw-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the paw cavalier adds <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> and <Link to="/skill/survival">Survival</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_paw-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> He can make Knowledge (nature) checks untrained. Also, an order of the paw cavalier is adept at following tracks while mounted, using his mount's speed rather than his own to determine the penalty for tracking while moving, whether he is mounted or not.</Cell></Row></Block>
<h3 id="order-order_of_the_paw-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the paw gains the following abilities as he increases in level.</p>
<Ability id="danger-ward-ex" icon={["protect"]}>
<Pair single id="danger-ward-ex" flavor="The cavalier can ready his allies for impending danger.">Danger Ward (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Standard Action"><p>The cavalier can ready all allies within 30 feet of the danger ahead, granting a bonus on a single type of saving throw (Fortitude, Reflex or Will) that he chooses when he grants this boon.</p>
<p>At any point in the next minute, when these allies fail a saving throw of that type, they can choose to reroll the saving throw with a +4 competence bonus as an <strong className="hl">immediate action</strong>, but must take the results of the reroll even if it is worse.</p>
</Pair>
<Pair title="Special">He can use this ability up to three times per day, once for each type of saving throw.</Pair>
</Ability>
<Ability id="canine-ferocity-ex" icon={["boost"]}>
<Pair single id="canine-ferocity-ex">Canine Ferocity (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">When the cavalier uses his wolf or dog mount to perform a <Link to="/rule/bull_rush">bull rush</Link> or <Link to="/rule/overrun">overrun</Link> maneuver, the mount is considered to be one size category larger for the purposes of determining the size of creature it is maneuvering against and the mount's CMB. He also receives a bonus feat, chosen from the following list: <Link to="/feat/mounted_combat">Mounted Combat</Link>, <Link to="/feat/ride_by_attack">Ride-By Attack</Link>, <Link to="/feat/skill_focus">Skill Focus</Link> (Ride), <Link to="/feat/spirited_charge">Spirited Charge</Link>, <Link to="/feat/trample">Trample</Link> (the mount can make a bite attack in place of a hoof attack), or <Link to="/feat/unseat">Unseat</Link>. He must qualify for the feat selected.</Pair>
</Ability>
<Ability id="giant-slayer-ex" icon={["boost"]}>
<Pair single id="giant-slayer-ex">Giant Slayer (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">When the cavalier hits the target of his <em>challenge</em> with a melee attack, and that target is at least two size categories larger than the cavalier, he gains a bonus on damage rolls equal to <Link to="/misc/half">half</Link> his cavalier level. This damage is multiplied on a critical hit.</Pair>
</Ability>
</>};
const _order_of_the_penitent = {title: "Order of the Penitent", jsx: <><h2 id="order-order_of_the_penitent-order-of-the-penitent">Order of the Penitent</h2>
<p><strong>Sources</strong> <Link to="/source/knights_of_the_inner_sea">Knights of the Inner Sea pg. 24</Link></p>
<p>Not all knights begin their careers as nobles' children or as squires. Some start out as thieves, murderers, or cheats, and only after they see the suffering caused by their crimes do they dedicate themselves to honorable service. Cavaliers who follow this order seek to make up for the crimes they've committed in the past, and do whatever they can to restore their tainted honor.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must be merciful to wrongdoers and show unfettered fairness whenever he passes judgment. He must assume that only the most heinous monsters are irrevocably evil, and must deliver all foes capable of fair trial to the appropriate local law enforcers.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_penitent-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever an order of the penitent cavalier issues a <em>challenge,</em> he receives a morale bonus to his CMD against combat maneuvers made by the target of his <em>challenge</em> whenever he is threatening the target. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_penitent-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the penitent cavalier adds <Link to="/skill/escape_artist">Escape Artist</Link> and <Link to="/skill/sense_motive">Sense Motive</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_penitent-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever he makes an Escape Artist check, the cavalier may add his Strength bonus to the check in addition to his Dexterity modifier.</Cell></Row></Block>
<h3 id="order-order_of_the_penitent-order-abilities">Order Abilities</h3>
<p>An order of the penitent cavalier gains the following abilities as he increases in level.</p>
<Ability id="expert-captor-ex" icon={["melee"]}>
<Pair single id="expert-captor-ex">Expert Captor (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">As long as he has rope, the cavalier can tie up a <Link to="/rule/grappled">grappled</Link> opponent, even if the opponent is not pinned, otherwise restrained, or unconscious, and he does not take the usual -10 penalty on his combat maneuver check to do so. When determining the DC to escape bonds secured by the cavalier, the cavalier's Combat Maneuver Bonus increases by 1/2 his cavalier level.</Pair>
</Ability>
<Ability id="adept-disarmer-ex" icon={["power"]}>
<Pair single id="adept-disarmer-ex">Adept Disarmer (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">The cavalier gains <Link to="/feat/improved_disarm">Improved Disarm</Link> as a bonus feat. In addition, whenever he makes a successful <Link to="/rule/disarm">disarm</Link> check, as long as he has at least one hand free and the dropped item can be held in one hand, he can automatically pick up the dropped item in his free hand.</Pair>
</Ability>
<Ability id="saving-grace-ex" icon={["melee"]}>
<Pair single id="saving-grace-ex">Saving Grace (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Free Action">Whenever he would strike a creature with a melee attack that deals lethal damage and would bring the creature's hit points below 0, the cavalier can change the type of damage dealt to nonlethal damage. The cavalier can use this ability once per round.</Pair>
</Ability>
</>};
const _order_of_the_reins = {title: "Order of the Reins", jsx: <><h2 id="order-order_of_the_reins-order-of-the-reins">Order of the Reins</h2>
<p><strong>Sources</strong> <Link to="/source/merchants_manifest">Merchant's Manifest pg. 31</Link></p>
<p>The cavaliers of the order of the reins hold a strong rapport not just with their mounts, but with all tamed and domesticated animals on Golarion. From camels and horses to teams of sled dogs, these cavaliers hold themselves honor-bound to protect these creatures for their labor and loyalty. Cavaliers of the order of the reins often serve as the commanders of caravans or other expeditions, using their unique skills to ensure that the caravan and its wares safely reach their intended markets.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must do everything in his power to keep a caravan or traveling group safe once he has agreed to protect it. He must see that any allied animal injured under his watch is healed, or personally give it a merciful death if survival is not an option. He must not let any animal under his command suffer needlessly.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_reins-boost-protect-icons" wrapper="prefixIcon" list={["boost","protect"]} /> Whenever an order of the reins cavalier issues a <em>challenge,</em> all allied animals, animal companions, familiars, and mounts within 60 feet gain a +1 bonus on attack rolls. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />. They also gain a bonus to AC against the target equal to 2 + one-fourth of his cavalier level.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_reins-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the reins cavalier adds <Link to="/skill/appraise">Appraise</Link> and <Link to="/skill/perception">Perception</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_reins-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Any animal that the cavalier is riding can use the cavalier's <Link to="/skill/handle_animal">Handle Animal</Link> modifier in place of its own Acrobatics and <Link to="/skill/swim">Swim</Link> skill modifiers as long as the cavalier is mounted on it.</Cell></Row></Block>
<h3 id="order-order_of_the_reins-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the reins gains the following abilities as he increases in level.</p>
<Ability id="control-the-herd-ex" icon={["boost"]}>
<Pair single id="control-the-herd-ex" flavor="The cavalier can direct multiple animals with one forceful command.">Control the Herd (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability"><p>The cavalier can handle a number of non-hostile, riderless animals equal to his cavalier level with a single use of the <Link to="/skill/handle_animal">Handle Animal</Link> skill, so long as the commanded animals can see or hear the cavalier. The handled animals must all be ordered to perform the same trick. If an animal in the group does not know the trick the cavalier is commanding them to perform, the cavalier is considered to be pushing that animal.</p>
<p>Using this ability requires a <strong className="hl">move action</strong>, though if the cavalier is pushing any animal as described above, it requires a <strong className="hl">full-round action</strong>.</p>
</Pair>
<Pair title="Special">The cavalier cannot use this ability on animals more than two size categories smaller than he is.</Pair>
</Ability>
<Ability id="teamwork-tricks-ex" icon={["boost"]}>
<Pair single id="teamwork-tricks-ex">Teamwork Tricks (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Free Action">The cavalier can use <em>control the herd</em> to handle allied and riderless animals and animal companions. Friendly and helpful animals that the cavalier commands with Handle Animal or his <em>control the herd</em> ability are considered to know any tasks or tricks the cavalier's mount knows, in addition to any tasks or tricks they already know.</Pair>
</Ability>
<Ability id="stampede-ex" icon={["protect","power","boost"]}>
<Pair single id="stampede-ex">Stampede (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Standard Action">The cavalier can incite any riderless and non-hostile animals and animal companions within 60 feet of him to stampede. Each affected creature gains a +4 bonus to AC (this bonus stacks with the benefits of the cavalier's <em>challenge</em>), the <Link to="/umr/trample">trample</Link> universal monster rule, and a bonus to damage equal to half the cavalier's level for 1 round. The save DC against an incited animal's trample attack is 10 + half the cavalier's level + his Charisma modifier. Incited creatures attack whatever targets the cavalier directs them to unless commanded otherwise by a bonded master (in the case of a familiar or animal companion).</Pair>
</Ability>
</>};
const _order_of_the_saddle = {title: "Order of the Saddle", jsx: <><h2 id="order-order_of_the_saddle-order-of-the-saddle">Order of the Saddle</h2>
<p><strong>Sources</strong> <Link to="/source/qadira_jewel_of_the_east">Qadira, Jewel of the East pg. 43</Link></p>
<div className="sideNoteWrap roundish startAlign singular delist"><ScrollContainer id="order-order_of_the_saddle--table-0"><table><tbody><tr><ThLink scope="row" to="/icons/confirmed"><IonIcon aria-label="Prerequisites" icon="/icons/confirmed.svg" /></ThLink><td>Has a <Link to="/companion/horse">horse</Link> as a mount</td></tr></tbody></table></ScrollContainer></div><p>Cavaliers of the order of the saddle have pledged themselves to the pursuit of perfect partnership between rider and mount. This order holds that the balance found when such a partnership is achieved contains the seeds of a better self, a better relationship with one's community, and a better sense of how to keep the world itself healthy.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must care for her mount before herself. She must show mercy to any noncombatants or less intelligent creatures who serve her opponents. She must teach any who ask about how to better communicate with their mounts. The only meat she may eat must come from animals that have been humanely raised and slaughtered. She must strive to ensure her community lives in harmony with the land it occupies and that it doesn't cause unnecessary suffering to the animals under its care.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_saddle-power-def-icons" wrapper="prefixIcon" list={["power","def"]} /> Whenever an order of the saddle cavalier issues a <em>challenge</em> and is astride her mount, she can <Link to="/rule/charge">charge</Link> the target of her <em>challenge</em> - moving and attacking as if with a standard charge - and then move again as if using <Link to="/feat/ride_by_attack">Ride-By Attack</Link>.<br/><br/>Her total movement for the round can't exceed her mounted speed. This maneuver provokes attacks of opportunity, but the cavalier gains a dodge bonus to AC against attacks of opportunity while charging the target of her <em>challenge.</em> <Bonus f c="cavalier" n={4} type="dodge bonus" p={1} />. If the cavalier already has the Ride-By Attack feat, this dodge bonus increases by 2.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_saddle-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the saddle cavalier adds <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> and <Link to="/skill/perception">Perception</Link> to her list of class skills.<br/><br/><Icons id="order-order_of_the_saddle-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When she uses <Link to="/skill/survival">Survival</Link> to track a creature or find food and water for herself and her mount, she receives a bonus on the check equal to 1/2 her cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_saddle-order-abilities">Order Abilities</h3>
<p>A cavalier that belongs to the order of the saddle gains the following abilities as she increases in level.</p>
<Ability id="mounted-synergy-ex" icon={["power","boost"]}>
<Pair single id="mounted-synergy-ex">Mounted Synergy (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier receives <Link to="/feat/mounted_combat">Mounted Combat</Link> as a bonus feat and, whenever she is mounted, gains a +2 bonus on initiative checks as long as her mount is conscious and mobile.</Pair>
</Ability>
<Ability id="stalwart-mount-su" icon={["power","def"]}>
<Pair single id="stalwart-mount-su">Stalwart Mount (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">The cavalier's mount becomes healthier and more robust. It gains <Link to="/feat/toughness">Toughness</Link> as a bonus feat (if it already has Toughness, or takes this as a feat later, the hit points granted by the feat are doubled) and gains a +2 bonus on saving throws.</Pair>
</Ability>
<Ability id="protective-partner-ex" icon={["lower","boost"]}>
<Pair single id="protective-partner-ex" flavor="The cavalier wreaks terrible vengeance on those who would try to harm her mount.">Protective Partner (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">Whenever an opponent attacks the cavalier's mount, the attacking creature provokes an attack of opportunity from the cavalier. The cavalier receives a +2 bonus on attack rolls and damage rolls when she makes these attacks of opportunity.</Pair>
</Ability>
</>};
const _order_of_the_scales = {title: "Order of the Scales", jsx: <><h2 id="order-order_of_the_scales-order-of-the-scales">Order of the Scales</h2>
<p><strong>Sources</strong> <Link to="/source/champions_of_balance">Champions of Balance pg. 22</Link></p>
<p>Members of this cavalier order serve the cause of legal integrity. Many order of the scales cavaliers track down and apprehend fleeing lawbreakers so that these vagrants may answer for their crimes and make good on their debts. They often serve as judges or stakeholders, and work to ensure that wherever a bargain is made - whether it is monetary, a life debt, or an oath to be upheld - both ends make good on their promises.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must fulfill all binding agreements he makes with others. If a bargain becomes impossible to fulfill, he must satisfactorily compensate all aggrieved or adversely affected parties involved in the bargain. When serving as a judge or arbiter, the cavalier must make fair, impartial judgments, and if unable to do so, must recuse himself at the earliest possibility. If authorized to enforce an agreement, the cavalier must wholeheartedly strive to accomplish this, remaining unswayed by threats, bribery, and other deterrents.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_scales-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the scales cavalier issues a <em>challenge,</em> he receives a morale bonus on combat maneuvers and attacks of opportunity made against the target of his <em>challenge.</em> <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_scales-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the scales cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/linguistics">Linguistics</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_scales-boost-icons" wrapper="prefixIcon" list={["boost"]} /> He gains a bonus equal to <Link to="/misc/half">half</Link> his level (minimum +1) on <Link to="/skill/sense_motive">Sense Motive</Link> checks to determine whether someone is bluffing and to determine whether a creature's behavior is being influenced by an enchantment.</Cell></Row></Block>
<h3 id="order-order_of_the_scales-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the scales gains the following abilities as he increases in level.</p>
<Ability id="mobile-wall-ex" icon={["power","def"]}>
<Pair single id="mobile-wall-ex">Mobile Wall (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier receives <Link to="/feat/step_up">Step Up</Link> as a bonus feat. He can use this feat while mounted by succeeding at a DC 15 <Link to="/skill/ride">Ride</Link> check, directing his mount to move rather than himself.</Pair>
<Pair title="Passive Ability">The cavalier gains a +1 bonus to his CMD against attempts to tumble through squares he threatens.</Pair>
<Pair title="At 6th Level">This bonus becomes +2.</Pair>
<Pair title="At 10th Level">This bonus increases to +3.</Pair>
<Pair title="At 14th Level">This bonus becomes +4.</Pair>
<Pair title="At 18th Level">This bonus increases to +5.</Pair>
</Ability>
<Ability id="seek-retribution-ex" icon={["boost"]}>
<Pair single id="seek-retribution-ex">Seek Retribution (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Info">Once per day after receiving a request for aid from a legal authority or an aggrieved party regarding the breaking of an oath, whenever the cavalier encounters the oath-breaking creature, he can choose to vehemently exact retribution.</Pair>
<Pair title="Swift Action">The cavalier can grant himself a competence bonus equal to his Charisma modifier on all attack rolls, weapon damage rolls, and opposed checks against the oathbreaking creature. These bonuses last for 1 round per level.</Pair>
</Ability>
<Ability id="sworn-oathkeeper-ex" icon={["power","boost"]}>
<Pair single id="sworn-oathkeeper-ex">Sworn Oathkeeper (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">The cavalier can formally witness an oath or agreement between two creatures. If either creature breaks or reneges on the agreement and the cavalier becomes aware of this, he gains the bonuses from his <em>seek retribution</em> ability against that creature at all times.</Pair>
<Pair title="Special">This ability ends when the creature fulfills the conditions of the oath or receives just punishment for breaking the oath. The maximum number of witnessed oaths cavalier can have active at a time is equal to his Charisma modifier (minimum 1).</Pair>
</Ability>
</>};
const _order_of_the_seal = {title: "Order of the Seal", jsx: <><h2 id="order-order_of_the_seal-order-of-the-seal">Order of the Seal</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 34</Link></p>
<p>Cavaliers of the order of the seal are a secretive order, each charged with the protection of a specific object (such as a dangerous magic item), place (a lost temple), or secret (that a certain peasant is actually the last descendant of the royal line). Such cavaliers are the defenders of ancient traditions or the servants of rulers with important secrets to hide, sometimes having to search out such secrets in order to properly protect and preserve them.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must guard his sworn charge with all he has: his health, his honor, and his very life. If his charge is a place, he must keep intruders out. If it is a thing, he must keep it safe from thieves - and restore the item to its rightful place if taken.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_seal-melee-icons" wrapper="prefixIcon" list={["melee"]} /> An order of the seal cavalier can make a free bull rush or trip combat maneuver anytime he takes the full-attack action against the target of his <em>challenge.</em> This free combat maneuver does not provoke an attack of opportunity.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_seal-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the seal cavalier adds <Link to="/skill/disable_device">Disable Device</Link> and <Link to="/skill/linguistics">Linguistics</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_seal-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever the cavalier uses <Link to="/skill/bluff">Bluff</Link> to conceal information about his sworn charge, he receives a competence bonus equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_seal-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the seal gains the following abilities as he increases in level.</p>
<Ability id="keeper-ex" icon={["boost","def"]}>
<Pair single id="keeper-ex">Keeper (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Choice"><p>Once per day the cavalier must select a location, or a secret that he has sworn to protect.</p>
<p>If he chooses a location, he gains a +2 morale bonus on attack rolls when directly defending his charge.</p>
<p>If he chooses a secret, he gains a +2 morale bonus on saving throws and opposed checks to resist revealing information about his charge.</p>
</Pair>
<Pair title="Special">He gains these bonuses until he picks a new object, location, or secret to protect.</Pair>
</Ability>
<Ability id="i-shall-not-be-moved-ex" icon={["def"]}>
<Pair single id="i-shall-not-be-moved-ex" flavor="The cavalier can draw on his dedication to overcome physical weakness.">I Shall Not Be Moved (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability">Whenever the cavalier does not move more than a 5-foot step, he receives a +2 dodge bonus to his CMD to resist bull rush, overrun, reposition, and trip combat maneuvers until his next turn.</Pair>
</Ability>
<Ability id="staggering-assault-ex" icon={["melee","boost"]}>
<Pair single id="staggering-assault-ex" flavor="The cavalier can drive opponents back without giving ground.">Staggering Assault (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Full-Round Action">The cavalier can make a single attack at his highest attack bonus. If the attack hits, the attack does damage as normal, and the cavalier may attempt a <Link to="/rule/bull_rush">bull rush</Link> against the target. The cavalier gains a bonus on the bull rush combat maneuver check equal to half the amount of damage dealt on the initial attack.</Pair>
</Ability>
</>};
const _order_of_the_shield = {title: "Order of the Shield", jsx: <><h2 id="order-order_of_the_shield-order-of-the-shield">Order of the Shield</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 36</Link></p>
<p>Cavaliers who join the order of the shield devote their lives to protecting the common folk, from the simple farmer to the honest craftsman. These cavaliers stand before the tide, protecting the innocent from roving marauders and hungry monsters.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must protect the lives and prosperity of the common folk, shielding them from the deprivations of those who would seek to cause them harm or exploit them. He must give charity when it is warranted and aid when needed. He must take no action that would cause harm or hardship to those who cannot defend themselves.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_shield-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the shield cavalier issues a <em>challenge,</em> he receives a morale bonus on attack rolls made against the target of his <em>challenge</em> if the target makes an attack against a target other than the cavalier. This bonus lasts for 1 minute. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_shield-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the shield cavalier adds <Link to="/skill/heal">Heal</Link> and <Link to="/skill/knowledge_local">Knowledge (local)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_shield-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the shield cavalier uses the Heal skill on a creature other than himself, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_shield-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the shield gains the following abilities as he increases in level.</p>
<Ability id="resolute-ex" icon={["def"]}>
<Pair single id="resolute-ex">Resolute (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability"><p>Whenever the cavalier takes damage from a melee or ranged attack while wearing heavy armor, the cavalier can convert 1 point of lethal damage to 1 point of nonlethal damage. He can use this ability once each time he takes damage.</p>
<p>This ability cannot be used to convert <Link to="/rule/ability_damage">ability damage, ability drain</Link>, or energy damage to nonlethal damage.</p>
</Pair>
<Pair title="At 6th Level">He can convert 2 points of damage.</Pair>
<Pair title="At 10th Level">He can convert 3 points of damage.</Pair>
<Pair title="At 14th Level">He can convert 4 points of damage.</Pair>
<Pair title="At 18th Level">He can convert 5 points of damage.</Pair>
</Ability>
<Ability id="stem-the-tide-ex" icon={["power","boost"]}>
<Pair single id="stem-the-tide-ex">Stem the Tide (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">The cavalier receives <Link to="/feat/stand_still">Stand Still</Link> as a bonus feat, even if he does not meet the prerequisites. Instead of making a combat maneuver check to stop the creature from moving, a cavalier with this ability can elect to make a normal attack instead. If the attack hits and deals damage, the target must stop moving, just as if the cavalier had made a successful combat maneuver check.</Pair>
</Ability>
<Ability id="protect-the-meek-ex" icon={["melee"]}>
<Pair single id="protect-the-meek-ex" flavor="The cavalier can move to intercept foes.">Protect the Meek (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Immediate Action">The cavalier can move up to his speed (or his mount's speed, if mounted) and make a single melee attack. This movement provokes attacks of opportunity as normal. The cavalier must end his movement adjacent to an enemy. On his next turn, the cavalier is <Link to="/misc/staggered">staggered</Link> and cannot use this ability again for 1 round.</Pair>
</Ability>
</>};
const _order_of_the_shroud = {title: "Order of the Shroud", jsx: <><h2 id="order-order_of_the_shroud-order-of-the-shroud">Order of the Shroud</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 117</Link></p>
<p>Cavaliers of this order seek out and destroy undead and those who harbor or create them. They scour old crypts, graveyards, and battlefields to bring eternal rest.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must protect the common folk from the scourge of the undead. He must seek out and destroy the restless dead and give aid to those haunted by them. He must protect those who cannot defend themselves, and root out sources that birth the corruption of life and death.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_shroud-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the shroud cavalier issues a <em>challenge</em> to an undead creature, he receives a morale bonus on attack rolls against the target of his <em>challenge</em> for 1 minute. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_shroud-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the shroud cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_shroud-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the shroud cavalier can attempt Knowledge (religion) checks untrained. If he has ranks in that skill, as long as a Knowledge (religion) check involves undead or haunts, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_shroud-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the shroud gains the following abilities as he increases in level.</p>
<Ability id="spiritual-shield-su" icon={["def"]}>
<Pair single id="spiritual-shield-su" flavor="The cavalier can call upon the spirits of the fallen for protection.">Spiritual Shield (Su)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Immediate Action">Once per day when attacked by an undead target of his <em>challenge,</em> the cavalier can gain a deflection bonus equal to his Charisma modifier to his AC against that attack. The cavalier must decide to use this ability before the attack roll.</Pair>
</Ability>
<Ability id="destroyer-of-the-undead-su" icon={["boost","lower"]}>
<Pair single id="destroyer-of-the-undead-su">Destroyer of the Undead (Su)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">The cavalier's weapons are treated as having the cavalier's alignment for the purpose of overcoming the damage reduction of undead creatures. Against an undead target of his <em>challenge,</em> the cavalier automatically overcomes all damage reduction that undead possesses.</Pair>
</Ability>
<Ability id="stand-against-darkness-ex-or-su" icon={["def","protect","boost"]}>
<Pair single id="stand-against-darkness-ex-or-su" flavor="The cavalier can take revenge on undead that dare strike him or those he seeks to protect.">Stand Against Darkness (Ex or Su)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability"><p>Whenever an undead creature that is the subject of his <em>challenge</em> hits the cavalier or an adjacent ally with a melee attack, the creature provokes an attack of opportunity from the cavalier. The cavalier gains a +2 morale bonus on attacks of opportunity provoked as a result of this ability.</p>
<p>If an undead subject of the cavalier's <em>challenge</em> threatens a critical hit against the cavalier, the cavalier gains a deflection bonus equal to his Charisma modifier against the confirmation roll. This bonus functions as a supernatural ability.</p>
</Pair>
</Ability>
</>};
const _order_of_the_songbird = {title: "Order of the Songbird", jsx: <><h2 id="order-order_of_the_songbird-order-of-the-songbird">Order of the Songbird</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_from_the_fringe">Heroes from the Fringe pg. 14</Link></p>
<p><Link to="/class/samurai">Samurai</Link> of the order of the songbird are artists, scholars, and poets. They treat battle as a beautiful art form; many of these samurai seek pacifistic means of defeating their foes. Even samurai of this order who kill their opponents do so with respect, considering such a fight to be an act of poetic tragedy. These samurai are most common in lands where beauty is treasured, such as Hwanggot, Jinin, and Tianjing.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The samurai must never destroy art unless doing so is part of an artful act or performance of her own. She must respect the skill of her opponents and never desecrate or purposefully humiliate a foe. If she takes a sapient life, she must create a piece of art, performance, or poem in honor of the fallen creature or creatures in order to memorialize what she has taken from the world.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_songbird-def-boost-icons" wrapper="prefixIcon" list={["def","boost"]} /> An order of the songbird samurai gains a dodge bonus to AC and a sacred bonus on saves against the attacks and abilities of the target of her <em>challenge.</em> <Bonus f c="samurai" n={4} pl p={1} />. The samurai must be wearing light or no armor, not using a shield, and carrying no more than a light load to gain this benefit.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_songbird-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the songbird samurai adds <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> and <Link to="/skill/perform">Perform</Link> to her list of class skills.<br/><br/><Icons id="order-order_of_the_songbird-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The samurai adds half her level to <Link to="/skill/craft">Craft</Link> checks and <Link to="/skill/profession">Profession</Link> (gardener) checks.</Cell></Row></Block>
<h3 id="order-order_of_the_songbird-order-abilities">Order Abilities</h3>
<p>A samurai belonging to the order of the songbird gains the following abilities.</p>
<Ability id="versatile-performance-ex" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="versatile-performance-ex">Versatile Performance (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The order of the songbird samurai gains the benefits of the <Link to="/class/bard">bard's</Link> versatile performance ability with one Perform skill.</Pair>
</Ability>
<Ability id="versatile-performance-ex" extraClasses="subAbility" icon={["power"]}>
<Pair single id="versatile-performance-ex" flavor="Relevant text from the bard class ability.">Versatile Performance (Ex)</Pair>
<Pair title="Choice"><p>You can choose one type of Perform skill, using your bonus in that skill in place of your bonus in associated skills. When substituting in this way, you use your total Perform skill bonus, including class skill bonus, in place of its associated skill's bonus, whether or not you have ranks in that skill or if it is a class skill.</p>
<p>The types of Perform and their associated skills are:</p>
<ul>
<li><strong className="hl">Act:</strong> Bluff, Disguise</li>
<li><strong className="hl">Comedy:</strong> Bluff, Intimidate</li>
<li><strong className="hl">Dance:</strong> Acrobatics, Fly</li>
<li><strong className="hl">Keyboard Instruments:</strong> Diplomacy, Intimidate</li>
<li><strong className="hl">Oratory:</strong> Diplomacy, Sense Motive</li>
<li><strong className="hl">Percussion:</strong> Handle Animal, Intimidate</li>
<li><strong className="hl">Sing:</strong> Bluff, Sense Motive</li>
<li><strong className="hl">String:</strong> Bluff, Diplomacy</li>
<li><strong className="hl">Wind:</strong> Diplomacy, Handle Animal</li>
</ul>
</Pair>
</Ability>
<Ability id="poetic-inspiration-ex" icon={["boost"]}>
<Pair single id="poetic-inspiration-ex" flavor="An order of the songbird samurai can speak a few words, inspiring allies to great deeds.">Poetic Inspiration (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Swift Action">Allies within 30 feet who can hear the samurai gain a competence bonus equal to her Charisma modifier on attack and weapon damage rolls for 1 round. This ability can be used once per combat.</Pair>
</Ability>
<Ability id="beautiful-strike-su" icon={["magic"]}>
<Pair single id="beautiful-strike-su">Beautiful Strike (Su)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">Once per day when the order of the songbird samurai confirms a critical hit against the target of her <em>challenge,</em> she can declare it a <em>beautiful strike</em>S without spending an action. The damage dealt by the attack becomes nonlethal damage, and the target must succeed at a Will save (DC = 10 + half the samurai's class level + her Charisma modifier) or be charmed as per <Link to="/spell/charm_monster">charm monster</Link> (caster level equals the samurai's class level).</Pair>
</Ability>
</>};
const _order_of_the_staff = {title: "Order of the Staff", jsx: <><h2 id="order-order_of_the_staff-order-of-the-staff">Order of the Staff</h2>
<p><strong>Sources</strong> <Link to="/source/knights_of_the_inner_sea">Knights of the Inner Sea pg. 24</Link></p>
<p>Cavaliers belonging to the order of the staff dedicate their lives to guarding and assisting spellcasters, especially wizards and druids, and to overcoming those who seek to destroy items and locations of magical import.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier cannot refuse a spellcaster's request for aid unless it will interfere with his existing duties, or he believes the spellcaster seeks to directly oppose the cavalier's aims and goals.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_staff-lower-icons" wrapper="prefixIcon" list={["lower"]} /> Whenever an order of the staff cavalier issues a <em>challenge,</em> his target takes a penalty on saving throws against spells and spell-like abilities for 1 round after the cavalier successfully damages the target. <Bonus m c="cavalier" n={4} type="penalty" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_staff-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the staff cavalier adds <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> and <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_staff-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> He may use Knowledge (arcana) to identify spells being cast by arcane spellcasters as if he were using <Link to="/skill/spellcraft">Spellcraft</Link>, and may do the same with Knowledge (nature) for divine spellcasters. If the cavalier readies an action to strike a creature when it casts a spell, and identifies the spell to be cast with the appropriate Knowledge check, he gains a +1 bonus on the attack roll.</Cell></Row></Block>
<h3 id="order-order_of_the_staff-order-abilities">Order Abilities</h3>
<p>A cavalier who belongs to the order of the staff gains the following abilities as he increases in level.</p>
<Ability id="spell-aid-ex" icon={["boost"]}>
<Pair single id="spell-aid-ex">Spell Aid (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">Whenever the cavalier uses the <Link to="/rule/aid_another">aid another</Link> action to assist one of his allies, the ally receives a +2 competence bonus on the next <Link to="/rule/concentration">concentration</Link> check, <Link to="/spell/dispel">dispel</Link> check, or caster level check she makes (whichever comes first). At 8th level and every six levels thereafter, this bonus increases by an additional +1.</Pair>
<Pair title="At 8th Level">This bonus becomes +3.</Pair>
<Pair title="At 14th Level">This bonus increases to +4.</Pair>
<Pair title="At 20th Level">This bonus becomes +5.</Pair>
</Ability>
<Ability id="arcane-vessel-ex" icon={["aid"]}>
<Pair single id="arcane-vessel-ex">Arcane Vessel (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability"><p>Whenever the cavalier gains a bonus on attack rolls, saving throws, or damage rolls from a spell or spell-like ability cast by another creature, the cavalier also gains a number of <Link to="/rule/temporary_hit_points">temporary hit points</Link> equal to the level of the spell or spell-like ability.</p>
<p>Temporary hit points gained from this ability from different spells stack, but only to a maximum number of temporary hit points equal to the cavalier's level. These temporary hit points last for 10 minutes.</p>
</Pair>
</Ability>
<Ability id="synchronized-smash-ex" icon={["power"]}>
<Pair single id="synchronized-smash-ex" flavor="The cavalier can utilize the power of his spellcasting allies to make devastating attacks against the allies' targets.">Synchronized Smash (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">If the cavalier is adjacent to an enemy affected by a targeted or area spell or spell-like ability cast by one of the cavalier's allies, he can make an immediate attack of opportunity against the affected creature. If the cavalier is also affected by the spell (such as by being caught in the area of the same <Link to="/spell/fireball">fireball</Link> spell), during the rest of that round he automatically confirms any critical hits made against the affected creature while using this ability.</Pair>
</Ability>
</>};
const _order_of_the_star = {title: "Order of the Star", jsx: <><h2 id="order-order_of_the_star-order-of-the-star">Order of the Star</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 37</Link></p>
<p>Cavaliers who join the order of the star dedicate themselves to the protection and service of a faith and its members. Cavaliers belonging to this order tend to follow many of the tenets and guides of the religion that they serve. When a cavalier joins this order, he should select a single religion to serve.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must strive to protect the faith and all those who follow its teachings, from priest to common man. He must adhere to the strictures of the faith, promote its cause whenever possible, and serve the agents of the divine.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_star-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever an order of the star cavalier issues a <em>challenge,</em> he receives a morale bonus on all his saving throws as long as he is threatening the target of his <em>challenge.</em> <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_star-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the star cavalier adds <Link to="/skill/heal">Heal</Link> and <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_star-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the star cavalier can make Knowledge (religion) skill checks untrained. If he has ranks in the skill, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1) as long as the check involves his chosen faith.</Cell></Row></Block>
<h3 id="order-order_of_the_star-order-abilities">Order Abilities</h3>
<p>An order of the star cavalier gains the following abilities as he increases in level.</p>
<Ability id="calling-ex" icon={["boost","def"]}>
<Pair single id="calling-ex">Calling (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Standard Action"><p>The cavalier can make a short prayer, filling him with confidence in his abilities. At any point in the next minute, he can receive a competence bonus on an ability check, attack roll, saving throw, or skill check equal to his Charisma modifier. He must declare that he is using this bonus before the roll is made.</p>
<p>He can use this ability up to four times per day, once for each type of check or roll.</p>
</Pair>
<Pair title="Special">In addition, the cavalier adds <Link to="/misc/half">half</Link> his cavalier level to any levels of paladin or cleric he might possess for the purposes of determining the effects of <Link to="/ability/channel_energy">channel energy</Link> or <Link to="/ability/lay_on_hands">lay on hands</Link>.</Pair>
</Ability>
<Ability id="for-the-faith-ex" icon={["boost"]}>
<Pair single id="for-the-faith-ex" flavor="The cavalier can call upon his faith to bolster himself in combat.">For the Faith (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">1 time/day + 1 per four cavalier levels beyond 8th<ByLevelPop levels={[[8,1],[12,2],[16,3],[20,4]]} unit="time" postText="/day" /></Pair>
<Pair title="Free Action">The cavalier can call out the name of his deity, granting him a morale bonus on attack rolls equal to his Charisma modifier for 1 round. In addition, any allies within 30 feet that share his faith also receive half this bonus (minimum +1).</Pair>
</Ability>
<Ability id="retribution-ex" icon={["lower","boost"]}>
<Pair single id="retribution-ex" flavor="The cavalier can take retribution on those who dare to strike an agent of his faith.">Retribution (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability"><p>Whenever an enemy makes a successful melee attack against the cavalier or an adjacent ally devoted to the same faith as the cavalier, the enemy provokes an attack of opportunity from the cavalier. The cavalier receives a +2 morale bonus on the attack of opportunity.</p>
<p>If the attack made by the enemy was a critical hit, the cavalier may treat the enemy as the target of his <em>challenge</em> for the attack of opportunity.</p>
<p>The cavalier can use this ability once per round.</p>
</Pair>
</Ability>
</>};
const _order_of_the_sword = {title: "Order of the Sword", jsx: <><h2 id="order-order_of_the_sword-order-of-the-sword">Order of the Sword</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 37</Link></p>
<p>Cavaliers who join the order of the sword dedicate their lives to the code of chivalry, living a life of honor, valor, and fairness. Cavaliers of this order tend to swear service to a lord or a lady. Of all the orders, the order of the sword is perhaps the broadest in terms of its focus and ideals.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must show courage in the face of danger, mercy to those who have wronged him, and charity to the poor and the meek. He must be just and honorable at all times and in all things. He must defend his honor and, above all else, the honor of those he serves.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_sword-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the sword cavalier issues a <em>challenge,</em> he receives a morale bonus on attack rolls against the target of his <em>challenge</em> so long as he is astride his mount. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_sword-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the sword cavalier adds <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> and <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_sword-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever the cavalier uses <Link to="/skill/sense_motive">Sense Motive</Link> to oppose a <Link to="/skill/bluff">Bluff</Link> check, he receives a competence bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_sword-order-abilities">Order Abilities</h3>
<p>An order of the sword cavalier receives the following abilities as he increases in level.</p>
<Ability id="by-my-honor-ex" icon={["def"]}>
<Pair single id="by-my-honor-ex">By My Honor (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Choice">The cavalier must select one alignment. As long as he maintains the selected alignment, he receives a +2 morale bonus to one saving throw of his choice.</Pair>
</Ability>
<Ability id="mounted-mastery-ex" icon={["boost","def","power"]}>
<Pair single id="mounted-mastery-ex">Mounted Mastery (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability">The cavalier ignores the armor check penalty when using the <Link to="/skill/ride">Ride</Link> skill, regardless of whether or not the creature he is riding is his mount.</Pair>
<Pair title="Ability">Whenever he makes a <Link to="/rule/charge">charge</Link> attack while mounted, he receives a +4 dodge bonus to his AC to avoid attacks set against his charge. When making such an attack, he can add his mount's Strength modifier to the damage roll, in addition to his own.</Pair>
<Pair title="Ability">He also receives a bonus feat, chosen from the following list: <Link to="/feat/mounted_combat">Mounted Combat</Link>, <Link to="/feat/ride_by_attack">Ride-By Attack</Link>, <Link to="/feat/skill_focus">Skill Focus</Link> (Ride), <Link to="/feat/spirited_charge">Spirited Charge</Link>, <Link to="/feat/trample">Trample</Link>, or <Link to="/feat/unseat">Unseat</Link>. He must qualify for the feat selected.</Pair>
</Ability>
<Ability id="knights-challenge-ex" icon={["power","boost"]}>
<Pair single id="knights-challenge-ex">Knight's Challenge (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">The cavalier can make a <em>knight's challenge</em> once per day. This functions like a normal <em>challenge,</em> but the cavalier adds his Charisma bonus on all attack rolls and damage rolls made against the target of his <em>challenge.</em> In addition, he receives a +4 circumstance bonus on attack rolls made to confirm critical hits against the target of his <em>knight's challenge.</em></Pair>
</Ability>
</>};
const _order_of_the_tome = {title: "Order of the Tome", jsx: <><h2 id="order-order_of_the_tome-order-of-the-tome">Order of the Tome</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 35</Link></p>
<p>Knowledge is the stepping stone of both truth and power. The members of this order devote themselves to the preservation of knowledge. Most would protect written knowledge at all costs, but there are members that believe there is such thing as knowledge too dangerous to be allowed to exist, and seek to destroy it.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>An order of the tome cavalier must protect written knowledge (or at least approved knowledge) at all costs. Some are also devoted to the destruction of proscribed knowledge and are equally zealous in the pursuit of its destruction. Most of these cavaliers believe that the preservation of a written work is more important than a single life, even their own, as it ensures future generations benefit from its wisdom.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_tome-def-boost-icons" wrapper="prefixIcon" list={["def","boost"]} /> Whenever an order of the tome cavalier issues a <em>challenge,</em> he receives a +2 bonus on all saving throws against spells or spell-like abilities cast by the subject of his <em>challenge</em> and a +2 bonus on all <Link to="/skill/bluff">Bluff</Link> and <Link to="/skill/sense_motive">Sense Motive</Link> checks involving the subject of his <em>challenge.</em></Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_tome-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the tome cavalier adds <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link>, <Link to="/skill/knowledge_religion">Knowledge (religion)</Link>, and <Link to="/skill/linguistics">Linguistics</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_tome-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> Furthermore, he can use Linguistics untrained. If he has ranks in Linguistics, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_tome-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to the order of the tome gains the following abilities as he increases in level.</p>
<Ability id="specialized-knowledge-ex" icon={["power","boost"]}>
<Pair single id="specialized-knowledge-ex">Specialized Knowledge (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Choice">An order of the tome cavalier chooses either Knowledge (arcana) or Knowledge (religion). He can make the chosen skill checks untrained. He cannot change his chosen skill later. If he has ranks in his chosen skill, he receives a bonus on the check equal to <Link to="/misc/half">half</Link> his cavalier level (minimum +1) as long as that check involves a book, tome, scroll, or any other form of written knowledge.</Pair>
</Ability>
<Ability id="powerful-knowledge-ex" icon={["magic"]}>
<Pair single id="powerful-knowledge-ex">Powerful Knowledge (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability"><p>The cavalier gains the ability to read scrolls and cast arcane or divine spells from a scroll as if he had a caster level of his cavalier level - 4. He can decipher all scrolls, using his Linguistics skill in place of <Link to="/skill/spellcraft">Spellcraft</Link>, and does not need to cast <Link to="/spell/read_magic">read magic</Link> in order to decipher a scroll.</p>
<p>Which type of spell the cavalier can cast is based on the Knowledge skill he chose for <em>specialized knowledge.</em> If he chose Knowledge (arcana), he can cast any arcane spells from a scroll. If he chose Knowledge (religion), he can cast any divine spells from a scroll.</p>
</Pair>
<Pair title="Passive Ability">Furthermore, he gains a bonus equal to <Link to="/misc/one_fifth">one-fifth</Link> of his cavalier level to an ability score for purposes of determining the level of spells he can cast from a scroll. The ability score that gains the bonus is dependent on which skill the cavalier picked for his <em>specialized knowledge</em> ability. If the cavalier picked Knowledge (arcana), he gains the bonus to Intelligence. If he picked Knowledge (religion), he gains the bonus to Wisdom.</Pair>
</Ability>
<Ability id="defensive-knowledge-ex" icon={["protect"]}>
<Pair single id="defensive-knowledge-ex" flavor={<>An order of the tome cavalier can grant nearby allies some of the boons of his cavalier <em>challenge.</em></>}>Defensive Knowledge (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Passive Ability">While allies are adjacent to the cavalier, they gain a +2 bonus on all saving throws against spells or spell-like abilities cast by the subject of the cavalier's <em>challenge.</em></Pair>
<Pair title="Immediate Action"><p>In addition, a number of times per day equal to the cavalier's Intelligence modifier (minimum 1) or Wisdom modifier (minimum 1), the cavalier can allow an ally adjacent to him to reroll a single failed saving throw against a spell or spell-like ability from the target of his <em>challenge.</em> The ally must be able to see and hear the cavalier in order to gain this reroll.</p>
<p>The ability score that determines how many times per day a cavalier can use this ability depends on which Knowledge skill the cavalier picked for <em>specialized knowledge.</em> If the cavalier picked Knowledge (arcana), the number of times per day this ability can be used is based on Intelligence. If he picked Knowledge (religion) it is based on Wisdom.</p>
</Pair>
</Ability>
</>};
const _order_of_the_warrior = {title: "Order of the Warrior", jsx: <><h2 id="order-order_of_the_warrior-order-of-the-warrior">Order of the Warrior</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 21</Link></p>
<p>Most samurai swear themselves to the code of the warrior, which emphasizes duty, honor, loyalty, and obedience. This code extends not only to the samurai's lord and master, but also to his comrades and family. Samurai who follow the order of the warrior are among the most trusted and feared warriors in the land.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The <Link to="/class/samurai">samurai</Link> must protect the life and lands of his lord with his life. He must be truthful and courageous, respectful to his elders and his masters, and loyal to his friends and liege. He must conduct himself with honor and dignity.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_warrior-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever an order of the warrior samurai declares a <em>challenge,</em> he receives DR/- against attacks made by the target of his <em>challenge.</em> <Bonus m c="samurai" n={4} type="DR" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_warrior-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the warrior samurai adds <Link to="/skill/knowledge_history">Knowledge (history)</Link> and <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_warrior-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> An order of the warrior samurai can make Knowledge (nobility) checks untrained. If he has ranks in the skill, he receives a bonus on the check equal to 1/2 his samurai level (minimum +1) as long as the check involves the nobles or politics of his land.</Cell></Row></Block>
<h3 id="order-order_of_the_warrior-order-abilities">Order Abilities</h3>
<p>A samurai who belongs to the order of the warrior gains the following abilities as he increases in level.</p>
<Ability id="honor-in-all-things-ex" icon={["boost","def"]}>
<Pair single id="honor-in-all-things-ex" flavor="The order of the warrior samurai draws strength from his sense of honor.">Honor in All Things (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Usage">1 time/day + 1 per four cavalier levels beyond 2nd<ByLevelPop levels={[[2,1],[6,2],[10,3],[14,4],[18,5]]} unit="time" postText="/day" /></Pair>
<Pair title="Free Action">Whenever the samurai makes a skill check or saving throw, he can call upon his honor to grant him a +4 morale bonus on the roll.</Pair>
</Ability>
<Ability id="way-of-the-samurai-ex" icon={["roll"]}>
<Pair single id="way-of-the-samurai-ex" flavor="The order of the warrior samurai's sense of honor and loyalty drives him to accomplish seemingly impossible tasks.">Way of the Samurai (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Standard Action">The samurai can focus his mind and will. Once during the next minute, he can choose to roll an attack roll, skill check, or saving throw three times and take the best result. He must decide to use this ability before the roll is made.</Pair>
<Pair title="Special">Using this ability expends one daily use of his <em>resolve.</em></Pair>
</Ability>
<Ability id="strike-true-ex" icon={["power","boost","lower"]}>
<Pair single id="strike-true-ex" flavor="The order of the warrior samurai can use his years of training and focus to make the perfect strike.">Strike True (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Usage">Once per day</Pair>
<Pair title="Standard Action"><p>When he uses this ability, the samurai makes an attack as normal. If the attack hits, it is a critical threat. The samurai must roll to confirm the critical as normal.</p>
<p>The attack deals the maximum amount of damage, although additional dice from weapon qualities, <Link to="/ability/sneak_attack">sneak attack</Link>, and additional dice from a critical hit are rolled normally. The damage from this attack ignores any damage reduction the target might have and also causes the target to become <Link to="/misc/blinded">blinded</Link>, <Link to="/misc/deafened">deafened</Link>, <Link to="/misc/sickened">sickened</Link>, or <Link to="/misc/staggered">staggered</Link> for 1d4 rounds (the samurai's choice).</p>
</Pair>
</Ability>
</>};
const _order_of_the_waves = {title: "Order of the Waves", jsx: <><h2 id="order-order_of_the_waves-order-of-the-waves">Order of the Waves</h2>
<p><strong>Sources</strong> <Link to="/source/aquatic_adventures">Aquatic Adventures pg. 53</Link></p>
<p>Cavaliers of the order of the waves explore the secrets under the sea.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must perpetually seek out and explore new places and secrets under the sea, stopping only to fight to protect his newfound treasures and his people from undersea threats (typically evil undersea races like <Link to="/monster/sahuagin">sahuagin</Link>, but alternatively goodly or neutral enemy races for cavaliers from evil races).</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_waves-def-icons" wrapper="prefixIcon" list={["def"]} /> Whenever a cavalier of the order of the waves issues a <em>challenge,</em> he receives a morale bonus on his saving throws as long as he is underwater. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_waves-skill-icons" wrapper="prefixIcon" list={["skill"]} /> A cavalier belonging to the order of the waves adds <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> and <Link to="/skill/perception">Perception</Link> to his class skills.<br/><br/><Icons id="order-order_of_the_waves-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> He can attempt Knowledge (geography) checks untrained, but if he has ranks in the skill, he adds half his cavalier level (minimum 1) to all Knowledge (geography) checks that involve finding an underwater location.</Cell></Row></Block>
<h3 id="order-order_of_the_waves-order-abilities">Order Abilities</h3>
<p>A cavalier belonging to this order gains the following abilities as he increases in level.</p>
<Ability id="waverider-ex" icon={["power","boost"]}>
<Pair single id="waverider-ex">Waverider (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier gains a swim speed equal to his unmodified base land speed. If he already has a swim speed, his swim speed increases by 10 feet, and if he and his mount both have a swim speed, the mount's swim speed also increases by 10 feet.</Pair>
<Pair title="Passive Ability">He gains a +1 morale bonus on damage rolls when underwater.</Pair>
</Ability>
<Ability id="currents-rush-ex" icon={["boost"]}>
<Pair single id="currents-rush-ex">Current's Rush (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Passive Ability">The cavalier gains a +2 bonus on attack rolls when <Link to="/rule/charging">charging</Link> in the same direction as a current that's currently pushing him, as well as a +1 bonus on damage rolls for every 10 feet of the current's speed (maximum +6 points of damage).</Pair>
</Ability>
<Ability id="explore-the-seas-ex" icon={["power","boost"]}>
<Pair single id="explore-the-seas-ex">Explore the Seas (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">The cavalier gains <Link to="/feat/pressure_adept">Pressure Adept</Link> as a bonus feat and adds two oceanic zones to his native range instead of one.</Pair>
<Pair title="Ability">When exploring a new location underwater, he gains a +2 morale bonus on initiative checks and Perception checks, and can always act in the surprise round.</Pair>
</Ability>
</>};
const _order_of_the_whip = {title: "Order of the Whip", jsx: <><h2 id="order-order_of_the_whip-order-of-the-whip">Order of the Whip</h2>
<p><strong>Sources</strong> <Link to="/source/villain_codex">Villain Codex pg. 20</Link></p>
<p>A cavalier who belongs to this order has pledged himself to cruelty and malice, serving only those who grant him free rein to cause suffering. Cavaliers of this order inflict pain upon those they engage and capture those who submit.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must seek out those weaker than himself to punish and torture. He must force others to obey his commands without question. He must strive to cause pain and suffering wherever possible. Since these edicts are evil, he must be of an evil alignment.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_the_whip-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the whip cavalier issues a <em>challenge,</em> he receives a morale bonus on all melee damage rolls against the target of his <em>challenge</em> as long as he damaged the creature in the previous round. <Bonus m c="cavalier" n={4} type="morale bonus" p={1} />, maximum +5.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_the_whip-skill-icons" wrapper="prefixIcon" list={["skill"]} /> An order of the whip cavalier adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> to his list of class skills.<br/><br/><Icons id="order-order_of_the_whip-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever an order of the whip cavalier uses <Link to="/skill/intimidate">Intimidate</Link> to force another creature to do what he says, he receives a bonus on the check equal to 1/2 his cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_the_whip-order-abilities">Order Abilities</h3>
<p>A cavalier who belongs to the order of the whip gains the following abilities as he increases in level.</p>
<Ability id="whip-crack-ex" icon={["power","lower"]}>
<Pair single id="whip-crack-ex">Whip Crack (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">The cavalier becomes proficient with a <Link to="/eq-weapon/whip">whip</Link> and gains <Link to="/feat/whip_mastery">Whip Mastery</Link> as a bonus feat.</Pair>
<Pair title="Ability">When a creature whose number of Hit Dice is less than or equal to 1/2 the cavalier's level takes nonlethal damage from the cavalier's whip, it is <Link to="/misc/shaken">shaken</Link> for 1 round. This does not stack with other fear effects.</Pair>
</Ability>
<Ability id="inspiring-pain-ex" icon={["boost"]}>
<Pair single id="inspiring-pain-ex" flavor="The cavalier can inspire brutal malice among his allies.">Inspiring Pain (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Swift Action">The cavalier can allow allies within 30 feet to deal nonlethal damage with their weapons without taking the usual -4 penalty (the weapon must still be capable of dealing nonlethal damage). Affected allies gain a +2 bonus on nonlethal weapon damage rolls. This effect lasts for 1 round and can be used once every 5 minutes.</Pair>
</Ability>
<Ability id="assert-authority-ex" icon={["protect","def","boost"]}>
<Pair single id="assert-authority-ex" flavor="The cavalier demonstrates his ruthlessness against those who strike the cavalier or his slaves.">Assert Authority (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability"><p>Whenever an enemy makes a melee attack against the cavalier or one of his adjacent slaves or servants, that enemy provokes an attack of opportunity from the cavalier, and the cavalier gains a +2 morale bonus on this attack of opportunity.</p>
<p>If the enemy's attack was a confirmed critical hit, the cavalier counts the enemy as if it were the target of his <em>challenge</em> for this attack of opportunity.</p>
</Pair>
</Ability>
</>};
const _order_of_vengeance = {title: "Order of Vengeance", jsx: <><h2 id="order-order_of_vengeance-order-of-vengeance">Order of Vengeance</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_river">People of the River pg. 10</Link></p>
<p>Often affiliated with the church of Calistria, those ex-Galtan cavaliers who subscribe to the order of vengeance seek not only to reclaim their rightful homeland, but to punish those who betrayed them.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>The cavalier must seek retaliation (legal or otherwise) for any unjustified harm to her person or property. She may not forgive even the slightest insult.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-order_of_vengeance-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever a cavalier of the order of vengeance issues a <em>challenge</em> against a creature whose kind she has encountered in the past 24 hours, the cavalier gains a morale bonus on attack rolls made against the target of her <em>challenge.</em> <Bonus f c="cavalier" n={4} type="morale bonus" p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-order_of_vengeance-skill-icons" wrapper="prefixIcon" list={["skill"]} /> A cavalier of the order of vengeance adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link> to her list of class skills.<br/><br/><Icons id="order-order_of_vengeance-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Whenever the cavalier uses <Link to="/skill/diplomacy">Diplomacy</Link> to gather information, she receives a bonus on the check equal to 1/2 her cavalier level (minimum +1).</Cell></Row></Block>
<h3 id="order-order_of_vengeance-order-abilities">Order Abilities</h3>
<p>A cavalier that belongs to the order of vengeance gains the following abilities as she increases in level.</p>
<Ability id="air-grievances-ex" icon={["boost"]}>
<Pair single id="air-grievances-ex">Air Grievances (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Passive Ability">When the cavalier attempts to demoralize an opponent using <Link to="/skill/intimidate">Intimidate</Link>, the cavalier gains a bonus on her Intimidate check equal to <Link to="/misc/half">half</Link> her cavalier level.</Pair>
<Pair title="At 8th Level">The penalties a cavalier's target takes for being demoralized increase by 1.</Pair>
<Pair title="At 14th Level">The penalties a cavalier's target takes for being demoralized increase by 2.</Pair>
<Pair title="At 20th Level">The penalties a cavalier's target takes for being demoralized increase by 3.</Pair>
</Ability>
<Ability id="eye-for-an-eye-ex" icon={["power"]}>
<Pair single id="eye-for-an-eye-ex">Eye for an Eye (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Ability">The cavalier gains <Link to="/feat/critical_focus">Critical Focus</Link> as a bonus feat. The cavalier can grant a <Link to="/main/feats_critical">critical feat</Link> (in place of a teamwork feat) to her allies using the <em>tactician</em> ability.</Pair>
</Ability>
<Ability id="retribution-ex" icon={["lower","boost"]}>
<Pair single id="retribution-ex" flavor={<>This is the same as the <Link to="/order/order_of_the_star">order of the star</Link> ability of the same name: The cavalier can take retribution on those who dare to strike an agent of his faith.</>}>Retribution (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability"><p>Whenever an enemy makes a successful melee attack against the cavalier or an adjacent ally devoted to the same faith as the cavalier, the enemy provokes an attack of opportunity from the cavalier. The cavalier receives a +2 morale bonus on the attack of opportunity.</p>
<p>If the attack made by the enemy was a critical hit, the cavalier may treat the enemy as the target of his <em>challenge</em> for the attack of opportunity.</p>
<p>The cavalier can use this ability once per round.</p>
</Pair>
</Ability>
</>};
const _ronin = {title: "Ronin", jsx: <><h2 id="order-ronin-ronin">Ronin</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 21</Link></p>
<p>While most <Link to="/class/samurai">samurai</Link> belong to the order of the warrior, dedicating their considerable skills to the service of a lord, land, and people, some find themselves without a master, either as a result of disgrace or death, or occasionally by choice. Known as ronin, these samurai wander the lands, serving their own code of ideals. While ronin are significantly freer to do as they please, they do not receive the same respect and support that a more dedicated samurai can count on. Note that cavaliers can select this order, but they are typically called <strong>knights errant</strong> instead of ronin.</p>
<h3 id="order-ronin-becoming-ronin">Becoming Ronin</h3>
<p>Normally, when a samurai wishes to change his order, he must undergo a lengthy process that requires him to adhere to the edicts of his new order for a period of time before receiving any benefits. This is not the case with ronin. Once a samurai decides to become a ronin, he immediately loses all of the bonuses, skills, and abilities of his old order and gains those of the ronin order. If he wishes to once again dedicate himself to another order, he must do so using the normal rules.</p>
<Block size="simple" hl>
<Row><Cell>Edicts</Cell><Cell>Ronin follow their own personal code of ethics and honor. As such, their edicts are extremely flexible and subject to change. Each ronin should determine his own edicts, which should include at least three provisions. These edicts are subject to GM approval.</Cell></Row>
<Row><Cell>Challenge</Cell><Cell><Icons id="order-ronin-boost-def-icons" wrapper="prefixIcon" list={["boost","def"]} /> Whenever a ronin is the target of a <em>challenge,</em> a <em>smite,</em> a <em>quarry,</em> or similar effect, and he issues a <em>challenge</em> against that character in return, the ronin receives a morale bonus on attack rolls made against the target of his <em>challenge</em> and a dodge bonus to his AC against attacks made by the target of his <em>challenge.</em> <Bonus m c="samurai" n={4} pl p={1} />.</Cell></Row>
<Row><Cell>Skills</Cell><Cell><Icons id="order-ronin-skill-icons" wrapper="prefixIcon" list={["skill"]} /> A ronin adds <Link to="/skill/knowledge_local">Knowledge (local)</Link> and <Link to="/skill/survival">Survival</Link> to his list of class skills.</Cell></Row></Block>
<h3 id="order-ronin-order-abilities">Order Abilities</h3>
<p>A ronin samurai gains the following abilities as he increases in level.</p>
<Ability id="self-reliant-ex" icon={["def","roll"]}>
<Pair single id="self-reliant-ex" flavor="The ronin learns to rely solely on himself, even in the most difficult of times.">Self Reliant (Ex)</Pair>
<Pair title="Gained">At 2nd Level</Pair>
<Pair title="Ability">Whenever the ronin fails a Will saving throw against an effect with a duration greater than 1 round, he can attempt another saving throw at the end of the second round of the effect. If he makes this saving throw, it has the same effect as if he had made the original save (negating part or all of the effect).</Pair>
<Pair title="Special">In addition, whenever a ronin is brought below 0 hit points, on his next turn he can roll twice to stabilize, taking the better result.</Pair>
</Ability>
<Ability id="without-master-ex" icon={["def","roll"]}>
<Pair single id="without-master-ex" flavor="The ronin's fierce independence allows him to overcome staggering odds.">Without Master (Ex)</Pair>
<Pair title="Gained">At 8th Level</Pair>
<Pair title="Usage">Once during a combat</Pair>
<Pair title="Immediate Action"><p>The ronin can summon up his willpower and can use it in one of three ways.</p>
<ol>
<li>He can use his willpower whenever an attack would reduce him to fewer than 0 hit points but wouldn't kill him, to instead be at 1 hit point and conscious.</li>
<li>He can use his willpower after making an attack roll to confirm a critical hit in order to reroll the confirmation roll.</li>
<li>He can use his willpower to take 10 on a skill check during combat, even if the situation or the skill would not normally allow him to take 10.</li>
</ol>
</Pair>
</Ability>
<Ability id="chosen-destiny-ex" icon={["def","roll"]}>
<Pair single id="chosen-destiny-ex" flavor="The ronin is the master of his own destiny.">Chosen Destiny (Ex)</Pair>
<Pair title="Gained">At 15th Level</Pair>
<Pair title="Ability">Whenever the ronin makes a saving throw against a charm or compulsion effect, he may roll twice and take the better result.</Pair>
<Pair title="Ability">Once per day, the ronin can treat any one d20 roll as if the result were a natural 20. He must declare the use of this ability before the roll is made.</Pair>
</Ability>
</>};
export default {not_found:_not_found,order_of_the_asp:_order_of_the_asp,order_of_the_beast_acg:_order_of_the_beast_acg,order_of_the_beast_isc:_order_of_the_beast_isc,order_of_the_blossom:_order_of_the_blossom,order_of_the_blue_rose:_order_of_the_blue_rose,order_of_the_cockatrice:_order_of_the_cockatrice,order_of_the_dragon:_order_of_the_dragon,order_of_the_eastern_star:_order_of_the_eastern_star,order_of_the_eclipse:_order_of_the_eclipse,order_of_the_eel:_order_of_the_eel,order_of_the_ennead_star:_order_of_the_ennead_star,order_of_the_first_law:_order_of_the_first_law,order_of_the_flame:_order_of_the_flame,order_of_the_green:_order_of_the_green,order_of_the_guard:_order_of_the_guard,order_of_the_hammer:_order_of_the_hammer,order_of_the_hero:_order_of_the_hero,order_of_the_land:_order_of_the_land,order_of_the_lion:_order_of_the_lion,order_of_the_monument:_order_of_the_monument,order_of_the_paw:_order_of_the_paw,order_of_the_penitent:_order_of_the_penitent,order_of_the_reins:_order_of_the_reins,order_of_the_saddle:_order_of_the_saddle,order_of_the_scales:_order_of_the_scales,order_of_the_seal:_order_of_the_seal,order_of_the_shield:_order_of_the_shield,order_of_the_shroud:_order_of_the_shroud,order_of_the_songbird:_order_of_the_songbird,order_of_the_staff:_order_of_the_staff,order_of_the_star:_order_of_the_star,order_of_the_sword:_order_of_the_sword,order_of_the_tome:_order_of_the_tome,order_of_the_warrior:_order_of_the_warrior,order_of_the_waves:_order_of_the_waves,order_of_the_whip:_order_of_the_whip,order_of_vengeance:_order_of_vengeance,ronin:_ronin}