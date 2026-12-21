import {IonAccordionGroup,IonAccordion,IonItem,IonLabel} from '@ionic/react';
import Link from '../../components/Link';
import Pair from '../../components/AbPair';
import Ability from '../../components/Ability';
import {Block,Row,Cell} from '../../components/Block';
import ScrollContainer from '../../components/ScrollContainer';
import InnerLink from '../../components/InnerLink';
import Icons from '../../components/Icons';
const _mythic_rules = {title: "Mythic Rules", parent_topics: ["gm_specific_campaigns"], siblings: ["aquatic_adventures_aa","caravans","horror_rules","interstellar_adventures","intrigue_systems","kingdoms_and_war","militias","mythic_rules","occult_rules","planar_adventures","the_first_world","seafaring_and_piracy_rules","technological_equipment"], subtopics: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 4</Link></p>
<p>Legend speaks of the coming of great heroes. As the darkness gathers and the forces of the underworld rise to swallow the land of the living, a few brave souls will hear the call to greatness. Their deeds will become the stories of our time, and their victories will be celebrated for centuries to come. Even now, they walk among us, unaware of the destiny that awaits them. The moment is almost here. Their hour is at hand.</p>
<blockquote className="showIfNoMythic">
<p><em>You have toggled Mythic feats and spells off on the <Link to="/settings">settings page</Link>. You will need to toggle it back on in order to see them.</em></p>
</blockquote>
</>};
const _what_is_mythic = {title: "What is Mythic?", parent_topics: ["gm_specific_campaigns","mythic_rules"], siblings: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], subtopics: ["what_makes_mythic_adventures_different","mythic_versus_non_mythic","glossary"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 4</Link></p>
<p>Everyone knows the story of the blacksmith's son who, after taking up arms to defend his village, continues on to become a renowned adventurer. And of the young elf who spends years studying musty tomes and practicing simple spells before she heads out into the world to seek ancient lore. These are the stories of everyday adventurers, risen from the ranks of the common folk to make a name for themselves in places harsh and unforgiving.</p>
<p>But these are not the only stories of heroism. Some adventurers are beyond exemplary - their stories forge the greatest sagas of history, and their every deed births a legend. From the children of gods, blessed with the divine spark, to the lucky heroes born under auspicious stars, these characters are destined to greatness. They are mythic: possessed of unparalleled heroism and capable of astounding acts.</p>
<p>To be mythic means to draw upon a power that few even dare to understand, and even fewer hope to wield. An air of destiny surrounds mythic characters, and each choice they make shapes the world at large. Their story is intertwined with the great events of the day, and their actions are central to the outcomes. Mythic characters are more resilient and powerful than others, and as a result are awe-inspiring in ways their non-mythic counterparts could never match. Other adventurers might balk at taking on a dragon that plagues a village, but mythic heroes would not only take on the dragon, but also clear the entire region of threats.</p>
<p>Ultimately, the story of mythic heroes is defined by the challenges they face. The GM has a number of new and awe-inspiring tools with which to confront mythic player characters, ranging from immense and deadly mythic monsters to vile and cunning mythic villains. Mythic monsters are unique creatures or remnants of a bygone age when such terrifying beasts ruled over the land. They now dwell in the lost places of the world, waiting for their time to bring great terror. Mythic villains have many of the powers of mythic characters, but they use their abilities selfishly - to subjugate kingdoms, slaughter the innocent, and bring ruin to the world. Unless heroes rise to stop them, mythic villains can cause destruction and chaos on an unimaginable scale.</p>
<p>Even with such great power, mythic characters are not invulnerable, just more able to deal with the dangers of the world around them. If a mythic character dies, her loss is a great tragedy to the world, as the light of one of its true champions has been extinguished. This is what makes a mythic story exciting: these heroes might fall, just as non-mythic heroes might succumb to lesser threats. And when they do succeed, their victory often comes at a high cost, and usually leaves them scarred.</p>
<p>The rules herein give players and GMs the tools they need to run mythic adventures. The mythic rules add to the base rules of the Pathfinder Roleplaying Game, either as part of an adventure in which the PCs attain mythic power for a limited time, or as the backbone of an entire campaign charting the legend of a group of mythic characters.</p>
</>};
const _what_makes_mythic_adventures_different = {title: "What Makes Mythic Adventures Different", parent_topics: ["gm_specific_campaigns","mythic_rules","what_is_mythic"], siblings: ["what_makes_mythic_adventures_different","mythic_versus_non_mythic","glossary"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 5</Link></p>
<p>In a world of might and sorcery, with dragons and elves, what does it mean to be "mythic"? Being mythic means possessing a degree of might unusual even in a fantasy world. Scenes turn more dramatic, the enemies are more lethal, and the consequences of the heroes' actions make a far-ranging impact. Being mythic means invoking a sense of wonder and awe even in those already accustomed to the strange and unusual.</p>
<p>The way this section portrays the mythic narrative isn't solely about stories at 20th level and monsters with high Challenge Ratings - it's about the surprising and unfamiliar regardless of power and scale. Even 1st-level characters could be imbued with mythic power and become forces to be reckoned with. Similarly, lesser monsters such as ogres and skeletons that become mythic transform into terrifying foes with unknown powers, changing the nature of the story you're playing - and startling those accustomed to their non-mythic ilk.</p>
<p>Not only the characters take on unexpected forms in mythic adventures; the setting does as well. The vistas are more dramatic, featuring flying islands and keeps that float in raging volcanoes. The colors are brighter, the sounds are more mysterious, and all of the other stimuli are sharper and more vibrant. Where the non-mythic hero would encounter a crumbling keep filled with familiar monsters, a mythic hero faces a towering citadel that builds itself from the bones of would-be invaders and is inhabited by cruel and malign creatures of nearly god-like power.</p>
<p>Besides the setting, the challenges that face mythic characters are far more harrowing than usual. Enhanced abilities allow mythic characters to take on threats beyond the reach of those without such power. They can face with ease foes both powerful and numerous. The real challenge is when they take on mythic creatures that possess the same resilient nature and abilities similar in potency to those they themselves rely on. When a mythic hero comes face to face with a mythic monster, the battle is truly legendary.</p>
<p>Finally, mythic adventures feature difficult choices and far-reaching consequences. As the characters progress through the story, they're tasked with taking on challenges that seem impossible even to them, and might be tempted to wander from their path. As mythic heroes, they're the first to respond to cataclysmic events, just as they're the last bastion to stem the tide of evil and darkness that threatens to wash over the world. Their successes and failures leave marks on the world for centuries to come.</p>
</>};
const _mythic_versus_non_mythic = {title: "Mythic versus Non-Mythic", parent_topics: ["gm_specific_campaigns","mythic_rules","what_is_mythic"], siblings: ["what_makes_mythic_adventures_different","mythic_versus_non_mythic","glossary"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 5</Link></p>
<p>As you make your way through these rules, you will see a number of abilities, feats, spells, magic items, and monsters refer to "mythic" versus "non-mythic" creatures and sources. For the purposes of the rules that follow, a creature is mythic if it has a mythic tier or mythic rank. Any mythic creature is considered a mythic source. The term "mythic source" can also apply to an attack, feat, spell, magic item, or other effect that originates from a mythic source.</p>
<p>Creatures are non-mythic if they don't have any mythic ranks or tiers. Any non-mythic creature is a non-mythic source, as is any attack or effect originating from a non-mythic source.</p>
</>};
const _glossary = {title: "Glossary", parent_topics: ["gm_specific_campaigns","mythic_rules","what_is_mythic"], siblings: ["what_makes_mythic_adventures_different","mythic_versus_non_mythic","glossary"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 7</Link></p>
<p>Mythic Adventures uses several terms that are new to the Pathfinder Roleplaying Game, or that previously existed but were rarely used. These terms are worth reviewing before continuing on with the rest of this section.</p>
<p><strong className="hl">Ascension:</strong> The <Link to="/rule/mythic_ascension">moment of ascension</Link> is the moment when a normal character becomes a mythic character. This event is usually a critical moment in the story that helps to define the mythic character's origin and the source of her power. Once a character has undergone ascension, she gains her first mythic tier and can select a mythic path.</p>
<p><strong className="hl">Boon:</strong> When a mythic character completes a particularly difficult task, the GM might reward that character with a <Link to="/rule/mythic_boons">boon</Link>. A boon represents having earned the favor of the source of the character's power. Once acquired, a boon allows the character to draw upon mythic power one additional time that day. A mythic character might be rewarded with a boon several times in a single session, but no more than once per encounter.</p>
<p><strong className="hl">DR/Epic:</strong> A type of damage reduction, DR/epic can be overcome only by a weapon with an enhancement bonus of +6 or greater. Weapons with special abilities also count as epic for the purposes of overcoming damage reduction if the total bonus value of all of their abilities (including the enhancement bonus) is +6 or greater.</p>
<p><strong className="hl">Mythic:</strong> With abilities seemingly beyond the those of ordinary mortals, a mythic character or mythic monster becomes part of a story that plays out on a greater scale than ordinary people can understand. An attack, spell, or other effect is considered mythic if it originates from a mythic source, such as a character or creature with a mythic tier or rank. (See <Link to="/rule/mythic_versus_non_mythic">Mythic versus Non-Mythic</Link>.)</p>
<p><strong className="hl">Mythic Path:</strong> (Often referred to just as a "path.") The theme of a character's mythic abilities is determined by her <Link to="/rule/mythic_paths">mythic path</Link>-archmage, champion, guardian, hierophant, marshal, or trickster. Each path has a number of special abilities associated with it that the character can select as she advances in tier.</p>
<p><strong className="hl">Mythic Power:</strong> Each mythic character can call upon this <Link to="/rule/base_mythic_abilities">base mythic ability</Link> to influence destiny and fuel other abilities. At its most basic, mythic power is needed to use the surge ability, but it can also be called upon to use a number of other mythic abilities.</p>
<p><strong className="hl">Mythic Rank:</strong> (Often referred to just as a "rank.") Similar to tiers, <Link to="/rule/mythic_rank">mythic ranks</Link> are used to describe the approximate mythic power possessed by a monster. All creatures with a mythic rank are considered mythic for the purposes of feats, spells, magic items, and other abilities. Mythic ranks range from 1 to 10.</p>
<p><strong className="hl">Mythic Tier:</strong> (Often referred to just as a "tier.") Mythic characters advance in power by <Link to="/rule/gaining_tiers">gaining tiers</Link>, each of which grants new abilities. Attaining a new mythic tier requires completing difficult trials within the campaign's story rather than accumulating experience points. Mythic tiers range from 1 to 10. Characters who achieve 10th tier are at the height of mythic power, and are in some respects akin to minor deities.</p>
<p><strong className="hl">Mythic Trial:</strong> (Often referred to just as a "trial.") A <Link to="/rule/gaining_tiers">trial</Link> is a difficult task that awaits mythic heroes. It usually represents the culmination of part of the heroes' story, marking it as an important point in their legend. A mythic character has to complete one or more trials in order to reach a new mythic tier. Trials and mythic path advancement are separate from XP and character level advancement, and are based on grand achievements within the story rather than individual encounters.</p>
<p><strong className="hl">Non-Mythic:</strong> Any attack, spell, or effect originating from a character or creature without any mythic abilities is non-mythic. This term can also refer to a character without a mythic tier or a creature without a mythic rank.(See <Link to="/rule/mythic_versus_non_mythic">Mythic versus Non-Mythic</Link>.)</p>
<p><strong className="hl">Surge:</strong> Surge is a basic ability that each mythic character receives. It allows her to roll a die and add the result to a d20 roll, influencing the outcome after the results are revealed.</p>
</>};
const _mythic_heroes = {title: "Mythic Heroes", parent_topics: ["gm_specific_campaigns","mythic_rules"], siblings: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], subtopics: ["creating_a_mythic_character","mythic_paths","base_mythic_abilities","gaining_tiers","mythic_hot_spots","godlings_of_golarion"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 10</Link></p>
<p>Mythic heroes are set apart from their contemporaries, capable of amazing feats of courage in the face of overwhelming odds. In spite of this, they're still similar in many ways to other adventurers. They have hit points, an Armor Class, and saving throws - in fact, most of their statistics are comparable to non-mythic characters of an equal level. Where mythic characters differ is in the special abilities they gain from mythic paths - collections of similar abilities that they can choose to represent their mythic power. These abilities enhance mythic characters both in and out of battle, allowing them to take part in extraordinary, larger-than-life adventures.</p>
</>};
const _creating_a_mythic_character = {title: "Creating a Mythic Character", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes"], siblings: ["creating_a_mythic_character","mythic_paths","base_mythic_abilities","gaining_tiers","mythic_hot_spots","godlings_of_golarion"], subtopics: ["mythic_ascension","selecting_a_path"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 10</Link></p>
<p>Unlike normal characters, those with mythic power have greater ties to the world around them and a greater place in legend. A skilled fighter might impact the history of a region, but a mythic champion can change its fate, and his every move is chronicled and recorded. Because of this greater impact on the campaign world, creating a mythic character requires you to work with the GM to find your place in the story and determine the source of your power.</p>
<p>To create a mythic character, start by <Link to="/rule/character_creation">creating a normal character using the standard rules</Link>. Despite their incredible abilities, mythic characters start with the same class features and abilities as normal ones.</p>
<p>The process by which your character becomes mythic is determined by the shape of the overall campaign. Generally, characters become mythic in one of two ways - either the GM decides to make the characters mythic as one part of the campaign, or their ascension and subsequent deeds are the central focus of the story from nearly the very beginning. Whichever path is chosen influences how you create your mythic character.</p>
<p>If mythic power is added to your character as part of a larger campaign (possibly only for a short period of time), that story defines the source of your newfound power, which is likely the same for all of the PCs. While you might not make all of the decisions about that power's origins and nature, you will still be able to customize your character by selecting your mythic path and abilities.</p>
<p>If mythic power will instead be a central theme of the entire campaign, each PC might have a different, individual source of power. In such a campaign, you should work with your GM to determine the source of your mythic power. This could be anything from contact with an ancient artifact to gaining the sponsorship of a deity. The GM might ask for all of the PCs to share some aspects of their power - such as its source - to give them a common bond, or you might come together as part of a larger destiny, a gathering of great heroes to accomplish truly legendary deeds.</p>
<p>In either case, there will be a moment in the campaign when you gain mythic power (or when it manifests, in the case of mythic power that has been latent in you since birth). This critical part of the story is called the <strong className="hl">moment of ascension</strong>. Depending on the style of the campaign, this could occur very early in the story or much later in your character's career, as part of larger plotline. From this moment onward, your character is mythic, and gains a mythic path and a variety of mythic abilities.</p>
</>};
const _mythic_ascension = {title: "Mythic Ascension", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes","creating_a_mythic_character"], siblings: ["mythic_ascension","selecting_a_path"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 10</Link></p>
<p>The moment a character gains her first mythic tier is called the moment of ascension (or simply ascension) and is usually concurrent with an extraordinary event. Generally speaking, the GM determines this event, which has many implications on the story of the character. Ascension determines the source of a mythic character's power, and though this doesn't affect the types of abilities she gains, it can influence future choices and roleplaying decisions.</p>
<p>The GM is free to invent any sort of event to serve as the moment of ascension, as required by the needs of the campaign. <Link to="/rule/running_a_mythic_game">Running a Mythic Game</Link> includes more information for GMs to consider when designing the moment of ascension. The following ideas represent some of the most common means of ascension.</p>
<p><strong className="hl">Artifact:</strong> The character comes into contact with an unstable artifact that unleashes some of its power into her, granting her mythic power. The mythic character might need to protect the artifact, as it is the source of her power.</p>
<p><strong className="hl">Fated:</strong> The character was born under an auspicious sign, such as a planetary conjunction or lunar eclipse, and as such was destined to greatness. The moment of ascension comes when those circumstances repeat themselves and the character gains mythic power.</p>
<p><strong className="hl">Godling:</strong> The mythic character is the child of a god, typically born from the union of that deity and a mortal. The moment of ascension is when the character learns of her true heritage or is visited by her divine parent (or an agent of that deity).</p>
<p><strong className="hl">Granted:</strong> A divine agent or other incredibly powerful being calls upon the character to act as its representative. This role gives the character mythic power, but possibly only while serving the interests of this benefactor and while holding to that patron's tenets.</p>
<p><strong className="hl">Passed On:</strong> The character is present at the death of a powerful - perhaps even mythic - creature. In its final moments, it passes on its power to the character, granting mythic abilities. Alternatively, its power might not be given voluntarily, but rather taken by the PCs when they slaying a mythic creature. These methods could even be the way that all mythic power is gained in a campaign.</p>
</>};
const _selecting_a_path = {title: "Selecting a Path", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes","creating_a_mythic_character"], siblings: ["mythic_ascension","selecting_a_path"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 11</Link></p>
<p>Once you gain mythic power, you select a mythic path, which is much like an additional class. It determines the majority of your mythic abilities. But instead of gaining levels in a mythic path, you gain tiers that grant additional abilities and bonuses. Gaining a tier in a path doesn't replace gaining experience and character levels. You still receive experience points for defeating challenges, but these apply only to your class levels. You gain additional mythic tiers by completing a number of trials; see <Link to="/rule/gaining_tiers">Gaining Tiers</Link>.</p>
<p>Each path grants a number of specific abilities. In addition, all mythic characters have certain mythic abilities in common (see <Link to="/rule/base_mythic_abilities">Table 1-1</Link>). As soon as your mythic character achieves a new tier, you must select all of the new powers that come with that tier.</p>
</>};
const _mythic_paths = {title: "Mythic Paths", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes"], siblings: ["creating_a_mythic_character","mythic_paths","base_mythic_abilities","gaining_tiers","mythic_hot_spots","godlings_of_golarion"], subtopics: ["mythic_occult_classes","archmage","champion","guardian","hierophant","marshal_2","trickster"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 11</Link></p>
<p>Every mythic character belongs to a mythic path. Each path represents a journey into legend, and each tier in that path grants abilities and features related to that pursuit. Upon achieving his 1st mythic tier, a character must choose one mythic path to follow. Characters can choose from the following mythic paths.</p>
<p><strong className="hl">Archmage:</strong> A master of arcane magic, the archmage casts powerful spells with great skill and ease, and shapes reality at whim. The powers of the archmage allow her to alter her spells, penetrate foes' defenses, and master nearly any subject. While many of the archmage's abilities are most valuable to a character with a high Intelligence score, those with high Charisma scores will also find a wide variety of powerful options. The path of the archmage is suitable for arcane spellcasters.</p>
<p><strong className="hl">Champion:</strong> Unparalleled in combat, the champion stands triumphant on the battlefield, surrounded by bruised and broken foes. The abilities of the champion allow him to deliver strikes more accurately, perform astounding combat maneuvers, and move effortlessly around the battlefield. Characters with a high Strength score will find this path extremely useful, as will those with a high Constitution score. The path of the champion is suitable for characters who rely on martial arms and combat maneuvers.</p>
<p><strong className="hl">Guardian:</strong> None can get past the impervious guardian - those who threaten this devout hero's charges are doomed to fail. The powers of the guardian allow her to hold her ground, protect her allies, prevent enemies from moving past her, and survive hits that would defeat lesser heroes. Characters that have a high Constitution score and frequently find themselves in the middle of combat gain valuable powers by becoming a guardian. The path of the guardian is suitable for those who routinely sustain massive amounts of damage.</p>
<p><strong className="hl">Hierophant:</strong> Drawing on power that goes beyond the gods, the hierophant is an inviolate vessel for the divine. The abilities of the hierophant allow him to enhance the power of his spells, heal others with greater potency, and commune with the gods. Most characters that become hierophants have a high Wisdom score, although many also have an above-average Charisma score. The path of the hierophant is suitable for divine spellcasters.</p>
<p><strong className="hl">Marshal:</strong> Inspiration and courage make the marshal the greatest leader, capable of leading troops to victory over any challenge. The powers of the marshal allow her to inspire others, which grants bonuses and additional opportunities to all of her comrades. Characters with a high Charisma score and an above-average Intelligence score will gain a variety of useful abilities by becoming marshals. The path of the marshal is suitable for those who continually aid others.</p>
<p><strong className="hl">Trickster:</strong> Skill, training, and savvy make the trickster the master of the impossible - defying unbeatable obstacles and traps, tricking the wise, and hitting otherwise unattainable targets. The trickster's abilities allow him to change his appearance, manipulate others, and strike with deadly accuracy. Characters with high Dexterity and Charisma scores have a lot to gain from becoming tricksters. The path of the trickster is suitable for those who rely on subterfuge and cunning.</p>
<p>No matter which path you follow, you always have access to <Link to="/ability/universal_path_abilities">Universal Path Abilities</Link>.</p>
</>};
const _building_a_mythic_creature = {title: "Building a Mythic Creature", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters","mythic_monster_advancement"], siblings: ["mythic_simple_templates","building_a_mythic_creature","modify_an_existing_monster","create_a_new_monster","mythic_subtype","evaluating_monster_statistics"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 224</Link></p>
<p>In addition to using a mythic simple template, there are two ways to create a new mythic monster. The first is to take an existing monster, give it the mythic subtype, and <Link to="/rule/modify_an_existing_monster">add abilities</Link> as described in that subtype. The second method is to <Link to="/rule/create_a_new_monster">create an entirely new monster</Link> with the mythic subtype and incorporate additional abilities into the final monster. Both methods are described in the following sections.</p>
</>};
const _modify_an_existing_monster = {title: "Modify an Existing Monster", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters","mythic_monster_advancement"], siblings: ["mythic_simple_templates","building_a_mythic_creature","modify_an_existing_monster","create_a_new_monster","mythic_subtype","evaluating_monster_statistics"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 225</Link></p>
<p>Making a mythic monster out of an ordinary monster is fairly straightforward - just follow these steps.</p>
<p>Step 1-Determine its mythic rank (MR). Divide your monster's CR by 2 to get its approximate mythic rank. If the result is not a whole number, it just means you have some flexibility in choosing the MR. For example, if your monster is a CR 7 chimera, half of 7 is 3.5, which means you can try it at MR 3 or MR 4. It's easier to start with a lower MR - you can always increase the MR later if you need the monster to be a little more powerful.</p>
<p>Step 2-Add the <Link to="/rule/mythic_subtype">mythic subtype</Link>. The modifications to the creature's ability scores, hit points, and other game statistics depend on your monster's MR.</p>
<p>Step 3-Add additional mythic abilities. As described in the mythic subtype, the monster gains a number of mythic abilities equal to its MR + 1.</p>
<p>Step 4-Evaluate the monster at its final CR. Your monster's final CR is its initial CR + 1/2 its MR (round down; minimum 1). Use <Link to="/rule/evaluating_monster_statistics">Table 6-8: Monster Statistics by CR</Link> to evaluate whether the monster's abilities are appropriately challenging for its final CR. If a creature's mythic abilities complement its non-mythic abilities particularly well, that mythic creature may be too powerful for its final CR. If a creature's mythic abilities don't interact with its non-mythic abilities, that creature may be too weak for its final CR. If either of these situations occur, make adjustments to the creature so it better fits the intended CR.</p>
<p>If the creature is too weak and you rounded the creature's MR down in Step 1, you can round up instead (adjusting the modifiers from the mythic subtype). If the creature is too strong and you rounded the creature's MR up in Step 1, you can round down instead (adjusting the modifiers from the mythic subtype).</p>
<p>Once the creature's abilities and statistics fit its CR, you're done.</p>
</>};
const _create_a_new_monster = {title: "Create a New Monster", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters","mythic_monster_advancement"], siblings: ["mythic_simple_templates","building_a_mythic_creature","modify_an_existing_monster","create_a_new_monster","mythic_subtype","evaluating_monster_statistics"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 225</Link></p>
<p>Creating a new mythic monster is especially challenging because you're basically creating a monster with two CRs: an initial CR, which determines its appropriate mythic rank and thus how many mythic abilities it gets, and its final CR, which determines appropriate values for its AC, hit points, damage per round, and so on. Though it's possible to create the monster all at once with a particular CR and MR in mind, it's generally easier to build it in several steps (some of which are very similar to the steps for modifying an existing monster).</p>
<p>Step 1-Estimate its final CR. Knowing the intended CR of your new monster is critical. This target helps determine the starting power level for your monster in the later steps, and means you won't have to reconfigure your monster if it's too weak or too powerful. For example, you might want a CR 7 mythic monster to challenge a 5th-level mythic party.</p>
<p>Step 2-Determine its mythic rank (MR). Divide your final CR by 2.5 to get the approximate mythic rank of your monster. If the result is not a whole number, it just means you have some flexibility in choosing the MR. For example, if your final CR is 7, dividing that by 2.5 is 2.8, so your monster could be 2nd rank or 3rd rank. It's generally easier to start with a lower MR - you can always increase the MR later if you need the monster to be a little more powerful.</p>
<p>Step 3-Determine its initial CR. Subtract half the MR from the final CR to get the initial CR. If the final CR is 7 and the MR is 2, half of 2 is 1, so the initial CR is 7 - 1 = 6.</p>
<p>Step 4-Build a new monster for that initial CR. This is identical to the process for creating a non-mythic monster. Follow the guidelines in the Pathfinder RPG Bestiary, creating a creature balanced for its CR, or starting with a base creature known to be appropriate for its CR and altering that monster to suit your purposes. The next three steps make the creature mythic.</p>
<p>Step 5-Add the <Link to="/rule/mythic_subtype">mythic subtype</Link>. The modifications to the creature's ability scores, hit points, and so on depend on its MR.</p>
<p>Step 6-Add additional mythic abilities. As described in the mythic subtype, the monster gains a number of mythic abilities equal to its MR + 1.</p>
<p>Step 7-Evaluate the monster at its final CR. Your monster's final CR is its initial CR + 1/2 its MR (which should be close to your estimate from Step 1). If half the MR isn't an even number, round down to get the monster's final CR. Use <Link to="/rule/evaluating_monster_statistics">Table 6-8: Monster Statistics by CR</Link> to evaluate whether the monster's abilities are appropriately challenging for its final CR. If a creature's mythic abilities complement its non-mythic abilities particularly well, that mythic creature may be too powerful for its final CR. If a creature's mythic abilities don't interact with its non-mythic abilities, that creature may be too weak for its final CR. If either of these situations occur, make adjustments to the monster so it better fits the intended CR.</p>
<p>If the monster is too weak and the MR from Step 2 isn't a whole number, increase the monster's MR by 1 (adjusting the modifiers from the mythic subtype). If the monster is too strong and you have to round down to get its final CR, compare the monster to the statistics for the next highest CR. Once the monster's abilities and statistics fit its CR, you're done.</p>
</>};
const _mythic_subtype = {title: "Mythic Subtype", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters","mythic_monster_advancement"], siblings: ["mythic_simple_templates","building_a_mythic_creature","modify_an_existing_monster","create_a_new_monster","mythic_subtype","evaluating_monster_statistics"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 226</Link></p>
<p>A creature with this subtype is infused with mythic power and is capable of terrible and awe-inspiring feats. Creatures with the mythic subtype gain the following abilities.</p>
<p><strong className="hl">Mythic Rank:</strong> A creature with the mythic subtype gains 1 to 10 mythic ranks, representing its overall mythic power. Its rank is generally equal to 1/2 its original CR.</p>
<p><strong className="hl">Natural Armor Bonus:</strong> Add the creature's mythic rank to its natural armor bonus. A creature without natural armor has an effective natural armor bonus of +0.</p>
<p><strong className="hl">Bonus Hit Points:</strong> A creature with d6 Hit Dice gains 6 hit points per mythic rank, a creature with d8 Hit Dice gains 8 hit points per rank, and a creature with d10 or d12 Hit Dice gains 10 hit points per rank. Note that this is the same number of bonus hit points the creature would gain if it had a <Link to="/rule/mythic_simple_templates">mythic simple template</Link>.</p>
<p><strong className="hl">Damage Reduction:</strong> A creature with 5 to 10 Hit Dice gains DR 5/epic. A creature with 11 or more Hit Dice gains DR 10/epic.</p>
<p>If the creature already has damage reduction, it adds epic to the qualities needed to bypass that reduction. If the damage reduction granted from this subtype has a larger numerical value than the creature's original damage reduction, increase the creature's original damage reduction to the amount of the epic DR. For example, a monster with DR 5/bludgeoning that gains DR 10/epic from the mythic subtype gains DR 10/bludgeoning and epic.</p>
<p><strong className="hl">Spell Resistance:</strong> If the creature has spell resistance, add its mythic rank to its spell resistance.</p>
<p><strong className="hl">Mythic Power:</strong> The creature gains the <Link to="/umr/mythic_power">mythic power</Link> and <Link to="/umr/surge">surge</Link> universal monster abilities. The monster's surge die depends on its rank, as summarized in Table 6-5: Mythic Subtype Abilities.</p>
<p><strong className="hl">Ability Bonus:</strong> At 2nd rank and every 2 ranks thereafter, the monster gains a permanent +2 bonus to an ability score. If it has multiple bonuses, it can apply them to the same ability score or to different ability scores.</p>
<p><strong className="hl">Mythic Feats:</strong> At 1st rank and every 2 ranks thereafter, the monster gains a mythic feat. It must meet all of the prerequisites for this feat.</p>
<p><strong className="hl">Additional Mythic Abilities:</strong> The monster gains a number of mythic abilities equal to its MR + 1. Such abilities can be drawn from the regular <Link to="/rule/mythic_paths">mythic path</Link> abilities or the mythic abilities listed with the monsters, or it can be a new ability you create by taking inspiration from those abilities. These abilities should be thematically appropriate for the creature.</p>
<p>Some new monster abilities are especially powerful; at the GM's discretion, they can count as two abilities toward this total. For example, the <Link to="/monster/fire_giant_mythic">mythic fire giant's</Link> fire vortex ability could count as two mythic abilities. In place of a mythic ability, the monster may gain a universal monster ability, such as <Link to="/umr/rend">rend</Link> or <Link to="/umr/pounce">pounce</Link>.</p>
<p><strong className="hl">CR:</strong> When you're finished adding abilities to the monster, add 1/2 the monster's mythic rank to its CR to determine its new CR. Evaluate the monster at its new CR using <Link to="/rule/evaluating_monster_statistics">Table 6-8: Monster Statistics by CR</Link> to make sure it falls within the expected values for its new CR.</p>
<p><strong className="hl">XP:</strong> Change the creature's <Link to="/rule/awarding_experience">XP award to match its new CR</Link>.</p>
<h3 id="rule-mythic_subtype-table-6-5-mythic-subtype-abilities">Table 6-5: Mythic Subtype Abilities</h3>
<ScrollContainer id="rule-mythic_subtype--table-0"><table>
<thead>
<tr>
<th>Mythic Rank</th>
<th>Ability Bonus</th>
<th>Mythic Feat</th>
<th>Surge Die Type</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>-</td>
<td>1st</td>
<td>1d6</td>
</tr>
<tr>
<td>2nd</td>
<td>1st</td>
<td>-</td>
<td>1d6</td>
</tr>
<tr>
<td>3rd</td>
<td>-</td>
<td>2nd</td>
<td>1d6</td>
</tr>
<tr>
<td>4th</td>
<td>2nd</td>
<td>-</td>
<td>1d8</td>
</tr>
<tr>
<td>5th</td>
<td>-</td>
<td>3rd</td>
<td>1d8</td>
</tr>
<tr>
<td>6th</td>
<td>3rd</td>
<td>-</td>
<td>1d8</td>
</tr>
<tr>
<td>7th</td>
<td>-</td>
<td>4th</td>
<td>1d10</td>
</tr>
<tr>
<td>8th</td>
<td>4th</td>
<td>-</td>
<td>1d10</td>
</tr>
<tr>
<td>9th</td>
<td>-</td>
<td>5th</td>
<td>1d10</td>
</tr>
<tr>
<td>10th</td>
<td>5th</td>
<td>-</td>
<td>1d12</td>
</tr>
</tbody></table></ScrollContainer>
</>};
const _evaluating_monster_statistics = {title: "Evaluating Monster Statistics", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters","mythic_monster_advancement"], siblings: ["mythic_simple_templates","building_a_mythic_creature","modify_an_existing_monster","create_a_new_monster","mythic_subtype","evaluating_monster_statistics"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 228</Link></p>
<p>Table 6-8: Monster Statistics by CR is an expansion of <Link to="/rule/step_2_target_statistics">the table of the same name</Link>, listing approximate statistics for monsters up to CR 30 (the information for CR 1-20 is identical to that presented in the Bestiary). These values are rough guidelines. You'll notice that many of the existing monsters don't follow these guidelines exactly. Most monsters excel in one of these areas (usually in the amount of damage dealt), but lag in one or two other areas to balance them out. For example, a monster might have higher damage than what's listed in the table, but have a lower AC and hit points. The entries on the table are as follows.</p>
<h3 id="rule-evaluating_monster_statistics-table-6-8-monster-statistics-by-cr">Table 6-8: Monster Statistics by CR</h3>
<ScrollContainer id="rule-evaluating_monster_statistics--table-0"><table>
<thead>
<tr>
<th>CR</th>
<th>Hit Points</th>
<th>Armor Class</th>
<th>High Attack</th>
<th>Low Attack</th>
<th>High (avg damage)</th>
<th>Low (avg damage)</th>
<th>Primary Ability DC</th>
<th>Secondary Ability DC</th>
<th>Good Save</th>
<th>Poor Save</th>
</tr>
</thead>
<tbody><tr>
<td>1/2</td>
<td>10</td>
<td>11</td>
<td>1</td>
<td>0</td>
<td>4</td>
<td>3</td>
<td>11</td>
<td>8</td>
<td>3</td>
<td>0</td>
</tr>
<tr>
<td>1</td>
<td>15</td>
<td>12</td>
<td>2</td>
<td>1</td>
<td>7</td>
<td>5</td>
<td>12</td>
<td>9</td>
<td>4</td>
<td>1</td>
</tr>
<tr>
<td>2</td>
<td>20</td>
<td>14</td>
<td>4</td>
<td>3</td>
<td>10</td>
<td>7</td>
<td>13</td>
<td>9</td>
<td>5</td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>30</td>
<td>15</td>
<td>6</td>
<td>4</td>
<td>13</td>
<td>9</td>
<td>14</td>
<td>10</td>
<td>6</td>
<td>2</td>
</tr>
<tr>
<td>4</td>
<td>40</td>
<td>17</td>
<td>8</td>
<td>6</td>
<td>16</td>
<td>12</td>
<td>15</td>
<td>10</td>
<td>7</td>
<td>3</td>
</tr>
<tr>
<td>5</td>
<td>55</td>
<td>18</td>
<td>10</td>
<td>7</td>
<td>20</td>
<td>15</td>
<td>15</td>
<td>11</td>
<td>8</td>
<td>4</td>
</tr>
<tr>
<td>6</td>
<td>70</td>
<td>19</td>
<td>12</td>
<td>8</td>
<td>25</td>
<td>18</td>
<td>16</td>
<td>11</td>
<td>9</td>
<td>5</td>
</tr>
<tr>
<td>7</td>
<td>85</td>
<td>20</td>
<td>13</td>
<td>10</td>
<td>30</td>
<td>22</td>
<td>17</td>
<td>12</td>
<td>10</td>
<td>6</td>
</tr>
<tr>
<td>8</td>
<td>100</td>
<td>21</td>
<td>15</td>
<td>11</td>
<td>35</td>
<td>26</td>
<td>18</td>
<td>12</td>
<td>11</td>
<td>7</td>
</tr>
<tr>
<td>9</td>
<td>115</td>
<td>23</td>
<td>17</td>
<td>12</td>
<td>40</td>
<td>30</td>
<td>18</td>
<td>13</td>
<td>12</td>
<td>8</td>
</tr>
<tr>
<td>10</td>
<td>130</td>
<td>24</td>
<td>18</td>
<td>13</td>
<td>45</td>
<td>33</td>
<td>19</td>
<td>13</td>
<td>13</td>
<td>9</td>
</tr>
<tr>
<td>11</td>
<td>145</td>
<td>25</td>
<td>19</td>
<td>14</td>
<td>50</td>
<td>37</td>
<td>20</td>
<td>14</td>
<td>14</td>
<td>10</td>
</tr>
<tr>
<td>12</td>
<td>160</td>
<td>27</td>
<td>21</td>
<td>15</td>
<td>55</td>
<td>41</td>
<td>21</td>
<td>15</td>
<td>15</td>
<td>11</td>
</tr>
<tr>
<td>13</td>
<td>180</td>
<td>28</td>
<td>22</td>
<td>16</td>
<td>60</td>
<td>45</td>
<td>21</td>
<td>15</td>
<td>16</td>
<td>12</td>
</tr>
<tr>
<td>14</td>
<td>200</td>
<td>29</td>
<td>23</td>
<td>17</td>
<td>65</td>
<td>48</td>
<td>22</td>
<td>16</td>
<td>17</td>
<td>12</td>
</tr>
<tr>
<td>15</td>
<td>220</td>
<td>30</td>
<td>24</td>
<td>18</td>
<td>70</td>
<td>52</td>
<td>23</td>
<td>16</td>
<td>18</td>
<td>13</td>
</tr>
<tr>
<td>16</td>
<td>240</td>
<td>31</td>
<td>26</td>
<td>19</td>
<td>80</td>
<td>60</td>
<td>24</td>
<td>17</td>
<td>19</td>
<td>14</td>
</tr>
<tr>
<td>17</td>
<td>270</td>
<td>32</td>
<td>27</td>
<td>20</td>
<td>90</td>
<td>67</td>
<td>24</td>
<td>18</td>
<td>20</td>
<td>15</td>
</tr>
<tr>
<td>18</td>
<td>300</td>
<td>33</td>
<td>28</td>
<td>21</td>
<td>100</td>
<td>75</td>
<td>25</td>
<td>18</td>
<td>20</td>
<td>16</td>
</tr>
<tr>
<td>19</td>
<td>330</td>
<td>34</td>
<td>29</td>
<td>22</td>
<td>110</td>
<td>82</td>
<td>26</td>
<td>19</td>
<td>21</td>
<td>16</td>
</tr>
<tr>
<td>20</td>
<td>370</td>
<td>36</td>
<td>30</td>
<td>23</td>
<td>120</td>
<td>90</td>
<td>27</td>
<td>20</td>
<td>22</td>
<td>17</td>
</tr>
<tr>
<td>21</td>
<td>400</td>
<td>37</td>
<td>31</td>
<td>24</td>
<td>130</td>
<td>98</td>
<td>27</td>
<td>20</td>
<td>23</td>
<td>18</td>
</tr>
<tr>
<td>22</td>
<td>440</td>
<td>39</td>
<td>32</td>
<td>25</td>
<td>140</td>
<td>105</td>
<td>28</td>
<td>21</td>
<td>23</td>
<td>18</td>
</tr>
<tr>
<td>23</td>
<td>480</td>
<td>40</td>
<td>33</td>
<td>26</td>
<td>150</td>
<td>113</td>
<td>29</td>
<td>22</td>
<td>24</td>
<td>19</td>
</tr>
<tr>
<td>24</td>
<td>520</td>
<td>42</td>
<td>35</td>
<td>27</td>
<td>165</td>
<td>124</td>
<td>30</td>
<td>23</td>
<td>25</td>
<td>20</td>
</tr>
<tr>
<td>25</td>
<td>560</td>
<td>43</td>
<td>36</td>
<td>28</td>
<td>180</td>
<td>135</td>
<td>30</td>
<td>24</td>
<td>26</td>
<td>21</td>
</tr>
<tr>
<td>26</td>
<td>600</td>
<td>44</td>
<td>37</td>
<td>29</td>
<td>195</td>
<td>145</td>
<td>31</td>
<td>25</td>
<td>27</td>
<td>22</td>
</tr>
<tr>
<td>27</td>
<td>640</td>
<td>45</td>
<td>38</td>
<td>30</td>
<td>210</td>
<td>155</td>
<td>32</td>
<td>26</td>
<td>28</td>
<td>23</td>
</tr>
<tr>
<td>28</td>
<td>680</td>
<td>46</td>
<td>39</td>
<td>31</td>
<td>225</td>
<td>165</td>
<td>33</td>
<td>27</td>
<td>29</td>
<td>24</td>
</tr>
<tr>
<td>29</td>
<td>720</td>
<td>47</td>
<td>40</td>
<td>32</td>
<td>240</td>
<td>175</td>
<td>34</td>
<td>28</td>
<td>30</td>
<td>25</td>
</tr>
<tr>
<td>30</td>
<td>760</td>
<td>48</td>
<td>41</td>
<td>33</td>
<td>255</td>
<td>185</td>
<td>35</td>
<td>29</td>
<td>31</td>
<td>26</td>
</tr>
</tbody></table></ScrollContainer>
<p><strong className="hl">CR:</strong> This is the approximate CR of the monster. This number might change as the design progresses.</p>
<p><strong className="hl">Hit Points:</strong> This is the approximate hit point total for the monster. A creature with a particularly high AC, especially large saving throw bonuses, or a number of resistances might have a lower number. Outsiders and constructs typically have lower hit point totals.</p>
<p><strong className="hl">Armor Class:</strong> This is the average AC for a creature of this CR. When it comes time to design the creature's protections, keep this number in mind. Creatures whose hit point totals are above average typically have lower AC to compensate.</p>
<p><strong className="hl">High Attack:</strong> This is the average total attack bonus for a creature of this CR that is primarily a melee or ranged combatant. Creatures with a higher than normal average damage typically have a lower attack value to compensate.</p>
<p><strong className="hl">Low Attack:</strong> This is the average total attack bonus for a creature of this CR that doesn't rely upon melee or ranged attacks to deal damage. This includes most creatures that mainly use spells and spell-like abilities in combat.</p>
<p><strong className="hl">Average Damage:</strong> This is the average amount of damage dealt by a creature of this CR if all of its attacks are successful. To determine a creature's average damage, add the average value for all of the damage dice rolled (as determined by <Link to="/rule/step_7_other_statistics">Table 1-5: Average Die Results</Link>) to the damage modifier for each attack.</p>
<p>A creature that relies on melee or ranged weapons in combat should have average damage within the range of high and low damage.</p>
<p>A creature with higher than normal attack bonuses often deals less damage, and a creature with lower than normal attack bonuses often deals more damage.</p>
<p><strong className="hl">Primary Ability DC:</strong> This is the average difficulty class (DC) for any spells, spell-like abilities, and special abilities (such as breath weapons) possessed by a creature of this CR that relies on such attacks in combat. If an ability is particularly powerful, it might have a lower DC to compensate for that.</p>
<p><strong className="hl">Secondary Ability DC:</strong> This is the average DC for spells and special abilities for a creature that does not rely on such attacks in combat. Generally, an ability's DC should not be lower than this number.</p>
<p><strong className="hl">Good Save:</strong> This is the average saving throw bonus for a creature of this CR, if the saving throw is one of the creature's <Link to="/misc/good_saving_throws">good saving throws</Link>.</p>
<p><strong className="hl">Poor Save:</strong> This is the average saving throw bonus for a creature of this CR, if the saving throw is one of the creature's <Link to="/misc/poor_saving_throws">poor saving throws</Link>.</p>
</>};
const _base_mythic_abilities = {title: "Base Mythic Abilities", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes"], siblings: ["creating_a_mythic_character","mythic_paths","base_mythic_abilities","gaining_tiers","mythic_hot_spots","godlings_of_golarion"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 12</Link></p>
<p>Every mythic PC gains a number of base abilities common to all mythic characters, in addition to the special abilities granted by each mythic path. These abilities are gained based on the character's mythic tier.</p>
<h3 id="rule-base_mythic_abilities-table-1-1-base-mythic-abilities">Table 1-1: Base Mythic Abilities</h3>
<ScrollContainer id="rule-base_mythic_abilities--table-0"><table>
<thead>
<tr>
<th>Mythic Tier</th>
<th>Ability Score</th>
<th>Mythic Feat</th>
<th>Base Mythic Abilities</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>-</td>
<td>1st</td>
<td>Hard to kill, mythic power, surge +1d6</td>
</tr>
<tr>
<td>2nd</td>
<td>1st</td>
<td>-</td>
<td>Amazing initiative</td>
</tr>
<tr>
<td>3rd</td>
<td>-</td>
<td>2nd</td>
<td>Recuperation</td>
</tr>
<tr>
<td>4th</td>
<td>2nd</td>
<td>-</td>
<td>Surge +1d8</td>
</tr>
<tr>
<td>5th</td>
<td>-</td>
<td>3rd</td>
<td>Mythic saves</td>
</tr>
<tr>
<td>6th</td>
<td>3rd</td>
<td>-</td>
<td>Force of will</td>
</tr>
<tr>
<td>7th</td>
<td>-</td>
<td>4th</td>
<td>Surge +1d10</td>
</tr>
<tr>
<td>8th</td>
<td>4th</td>
<td>-</td>
<td>Unstoppable</td>
</tr>
<tr>
<td>9th</td>
<td>-</td>
<td>5th</td>
<td>Immortal</td>
</tr>
<tr>
<td>10th</td>
<td>5th</td>
<td>-</td>
<td>Legendary hero, surge +1d12</td>
</tr>
</tbody></table></ScrollContainer>
<p><strong className="hl">Ability Score:</strong> Upon reaching the 2nd mythic tier, an ability score of your choice permanently increases by 2. At 4th, 6th, 8th, and 10th tiers, another ability score of your choice permanently increases by 2; this can be an ability score you've already increased or a different ability score.</p>
<p><strong className="hl">Mythic Feat:</strong> Select one mythic feat or non-mythic feat as a bonus feat. You must qualify for this feat normally. You gain another mythic feat at 3rd tier, and again every 2 tiers thereafter.</p>
<p><strong className="hl">Hard to Kill (Ex):</strong> Whenever you're below 0 hit points, you automatically stabilize without needing to attempt a Constitution check. If you have an ability that allows you to act while below 0 hit points, you still lose hit points for taking actions, as specified by that ability. Bleed damage still causes you to lose hit points when below 0 hit points. In addition, you don't die until your total number of negative hit points is equal to or greater than double your Constitution score.</p>
<p><strong className="hl">Mythic Power (Su):</strong> Mythic characters can draw upon a wellspring of power to accomplish amazing deeds and cheat fate. This power is used by a number of different abilities. Each day, you can expend an amount of mythic power equal to 3 plus double your mythic tier (5/day at 1st tier, 7/day at 2nd, etc.). This amount is your maximum amount of mythic power. If an ability allows you to regain uses of your mythic power, you can never have more than this amount.</p>
<p><strong className="hl">Surge (Su):</strong> You can call upon your mythic power to overcome difficult challenges. You can expend one use of mythic power to increase any d20 roll you just made by rolling 1d6 and adding it to the result. Using this ability is an immediate action taken after the result of the original roll is revealed. This can change the outcome of the roll. The bonus die gained by using this ability increases to 1d8 at 4th tier, 1d10 at 7th tier, and 1d12 at 10th tier.</p>
<p><strong className="hl">Amazing Initiative (Ex):</strong> At 2nd tier, you gain a bonus on initiative checks equal to your mythic tier. In addition, as a free action on your turn, you can expend one use of mythic power to take an additional standard action during that turn. This additional standard action can't be used to cast a spell. You can't gain an extra action in this way more than once per round.</p>
<p><strong className="hl">Recuperation (Ex):</strong> At 3rd tier, you are restored to full hit points after 8 hours of rest so long as you aren't dead. In addition, by expending one use of mythic power and resting for 1 hour, you regain a number of hit points equal to half your full hit points (up to a maximum of your full hit points) and regain the use of any class features that are limited to a certain number of uses per day (such as barbarian rage, bardic performance, spells per day, and so on). This rest is treated as 8 hours of sleep for such abilities. This rest doesn't refresh uses of mythic power or any mythic abilities that are limited to a number of times per day.</p>
<p><strong className="hl">Mythic Saving Throws (Ex):</strong> At 5th tier, whenever you succeed at a saving throw against a spell or special ability, you suffer no effects as long as that ability didn't come from a mythic source (such as a creature with a mythic tier or mythic ranks). If you fail a saving throw that results from a mythic source, you take the full effects as normal.</p>
<p><strong className="hl">Force of Will (Ex):</strong> At 7th tier, you can exert your will to force events to unfold as you would like. As an immediate action, you can expend one use of mythic power to reroll a d20 roll you just made, or force any non-mythic creature to reroll a d20 roll it just made. You can use this ability after the results are revealed. Whoever rerolls a roll must take the result of the second roll, even if it is lower.</p>
<p><strong className="hl">Unstoppable (Ex):</strong> At 8th tier, you can expend one use of mythic power as a free action to immediately end any one of the following conditions currently affecting you: bleed, blind, confused, cowering, dazed, dazzled, deafened, entangled, exhausted, fascinated, fatigued, frightened, nauseated, panicked, paralyzed, shaken, sickened, staggered, or stunned. All other conditions and effects remain, even those resulting from the same spell or effect that caused the selected condition. You can use this ability at the start of your turn even if a condition would prevent you from acting.</p>
<p><strong className="hl">Immortal (Su):</strong> At 9th tier, if you are killed, you return to life 24 hours later, regardless of the condition of your body or the means by which you were killed. When you return to life, you aren't treated as if you had rested, and don't regain the use of abilities that recharge with rest until you next rest. This ability doesn't apply if you're killed by a coup de grace or critical hit performed by either a mythic creature (or creature of even greater power) or a non-mythic creature wielding a weapon capable of bypassing epic damage reduction. At 10th tier, you can be killed only by a coup de grace or critical hit made with an artifact.</p>
<p><strong className="hl">Legendary Hero (Su):</strong> At 10th tier, you have reached the height of mortal power. You regain uses of your mythic power at the rate of one use per hour, in addition to completely refreshing your uses each day.</p>
</>};
const _gaining_tiers = {title: "Gaining Tiers", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes"], siblings: ["creating_a_mythic_character","mythic_paths","base_mythic_abilities","gaining_tiers","mythic_hot_spots","godlings_of_golarion"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 13</Link></p>
<p>A character's mythic power is classified by tier, with a 1st-tier mythic character already being significantly more powerful than a non-mythic character of the same level and a 10th-tier mythic character possessing nearly god-like puissance. Mythic tiers are similar to levels in a class or prestige class in that the powers gained at each tier are added to all those that came before, but tiers are gained in a different manner from levels. A character gains a new mythic tier by completing a number of trials that occur during play. A trial is a difficult task that adds to the legend and story of your character. Achieving a new mythic tier occurs independently of experience point progression (though you will also gain experience points for the various encounters you complete as you progress through your trials).</p>
<p>Trials are moments in the story when you must rise above the deeds of lesser heroes. These moments become critical junctures in your legend. The GM decides what qualifies as a trial, and it's up to you to complete it as you would other adventures. You might not even know you are attempting a trial until it is completed and the GM informs you to note it on your mythic character sheet, though you'll likely get an inkling when you find yourself facing a particularly challenging foe or attempting something that most would find impossible.</p>
<p>The number of trials required to attain each new tier appears on Table 1-2: Mythic Trials per Tier. For example, suppose a 5th-level fighter discovers her mythic heritage and becomes a 1st-tier champion. Over a number of sessions, she earns enough experience points to gain her 6th level of fighter. During this time, she doesn't complete a trial, so she doesn't advance to the next tier of the champion path. During the next session, however, she engages in a climactic battle against a mythic troll that has plagued the town for years; by defeating the troll, she completes her trial, allowing her to become a 2nd-tier champion. To reach 3rd tier, she will need to accomplish two more trials. A mythic character can't gain more than 10 tiers.</p>
<p>Note that the number of trials needed to achieve the next tier might vary from the number listed on Table 1-2. The GM can reduce or increase this number as needed to suit the campaign - refer to the <Link to="/rule/mythic_trials">Mythic Trials</Link> section for more guidance.</p>
<h3 id="rule-gaining_tiers-table-1-2-mythic-trials-per-tier">Table 1-2: Mythic Trials per Tier</h3>
<ScrollContainer id="rule-gaining_tiers--table-0"><table>
<thead>
<tr>
<th>Tier</th>
<th>Trials</th>
</tr>
</thead>
<tbody><tr>
<td>1st*</td>
<td>-</td>
</tr>
<tr>
<td>2nd</td>
<td>1</td>
</tr>
<tr>
<td>3rd</td>
<td>2</td>
</tr>
<tr>
<td>4th</td>
<td>2</td>
</tr>
<tr>
<td>5th</td>
<td>3</td>
</tr>
<tr>
<td>6th</td>
<td>3</td>
</tr>
<tr>
<td>7th</td>
<td>4</td>
</tr>
<tr>
<td>8th</td>
<td>4</td>
</tr>
<tr>
<td>9th</td>
<td>5</td>
</tr>
<tr>
<td>10th</td>
<td>5</td>
</tr>
</tbody></table></ScrollContainer>
<p>* The first tier is gained at the moment of ascension.</p>
</>};
const _mythic_hot_spots = {title: "Mythic Hot Spots", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes"], siblings: ["creating_a_mythic_character","mythic_paths","base_mythic_abilities","gaining_tiers","mythic_hot_spots","godlings_of_golarion"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 5</Link></p>
<p>Golarion is rife with mysterious locations, long-forgotten kingdoms, and buried secrets just waiting for mythic characters to discover. The following are but a few of the locations in or around the Inner Sea region where mythic heroes might find additional adventures or possible ties to their mythic backgrounds.</p>
<p><strong className="hl">Eye of Abendego:</strong> Off the coast of western Garund, the eternal tempest known as the Eye of Abendego rages on, ever churning since its cataclysmic emergence at the dawn of the Age of Lost Omens. While no one knows what truly lies at the heart of this maelstrom, there's no shortage of legends claiming that within lurk fragments of divinity, god-killing artifacts, or any number of untold powers</p>
<p><strong className="hl">Spire of Nex:</strong> Just outside the walls of Absalom stands the mysterious Spire of Nex: the greatest of the archmage's siege towers left over from his failed attempts to control the City at the Center of the World. This spire is said to have been constructed from a shard of Nex's personal demiplane, and few can fathom the arcane wonders that lurk inside.</p>
<p><strong className="hl">Starstone Cathedral:</strong> Above the site where Aroden raised the Starstone and achieved godhood millennia ago stands the legendary Starstone Cathedral, a monolithic temple where the Starstone rests to this day. Those who brave the countless monsters, traps, and other unspeakable perils that make up the Test of the Starstone may hope to touch the artifact and ascend to divinity themselves.</p>
<p><strong className="hl"><Link to="/rule/the_starstone">The Starstone:</Link></strong> Sunderer of worlds and giver of godly might, the Starstone is arguably the most famous mythic relic on all of Golarion. Those who attempt the Test of the Starstone and survive come back forever changed and empowered.</p>
<p><strong className="hl">Vaults of Orv:</strong> In the deepest parts of the Darklands are the Vaults of Orv: massive chambers, each its own small world created by a long-vanished race known by some as the Vault Builders. Few from the surface have glimpsed these chambers, and even fewer have survived expeditions into the fell regions. Little is known of the Vaults, but most agree they hold forgotten secrets and relics of vast power.</p>
<p><strong className="hl"><Link to="/rule/the_cenotaph">The Cenotaph:</Link></strong> This enormous black monolith - once the stronghold of a runelord of ancient Thassilon - supposedly contains the key to ancient arcane powers just waiting for an ambitious and worthy necromancer to unlock them.</p>
<p><strong className="hl"><Link to="/rule/the_mordant_spire">The Mordant Spire:</Link></strong> As old as the aboleths, the Mordant Spire is thought to have housed elven spies from Celwynvian tasked with keeping dangerous knowledge from Azlant. However, the actual origin story of this lone spire remains a mystery.</p>
<p><strong className="hl"><Link to="/rule/star_towers">Star Towers:</Link></strong> It is said that during the gods' battle against Rovagug, the then-goodly Zon-Kuthon forged these massive spires. Their power healed a dying world, and to this day the Star Towers help keep the Rough Beast imprisoned and all of creation safe.</p>
<p><strong className="hl"><Link to="/rule/doorway_to_the_red_star">Doorway to the Red Star:</Link></strong> This ruined, three-part cathedral lies deep in the Mwangi Expanse and surrounds a mysterious ring of red stone - a legendary artifact that supposedly acts as a gateway between Golarion and a distant planet.</p>
<p><strong className="hl"><Link to="/rule/the_mana_wells">Mana Wells:</Link></strong> Beneath the Spellscar Desert lie wells of unbridled arcane power - the manifested aftermath of the war between Nex and Geb - whose turbulent eruptions plague the Mana Wastes with eldritch storms and geysers of <Link to="/rule/primal_magic">primal magic</Link>.</p>
</>};
const _godlings_of_golarion = {title: "Godlings of Golarion", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_heroes"], siblings: ["creating_a_mythic_character","mythic_paths","base_mythic_abilities","gaining_tiers","mythic_hot_spots","godlings_of_golarion"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 5</Link></p>
<p>While <em>Mythic Adventures</em> touches on the subject of mythic characters gaining their power as a result of being directly descended from deities, this section expands on that idea by offering rules options for godling characters. While the mythic power gained by the son or daughter of a deity is comparable to that gained from other means of ascension, godlings are unique in that they have close ties to the deities with which they are associated. Most godlings come to appreciate their divine roots and become proud scions of their deific parents, though some scorn the source of their unasked-for power, and rise to epic heights of power in hopes of one day defeating their immortal progenitors. Depending on the individual and the deity, a godling may be in near-constant contact with the divine or may be kept completely in the dark as to his progenitor's motives. Most lie somewhere in between, receiving only occasional and cryptic guidance from the beings that granted them mythic power.</p>
<p>The three godling sections in this section detail what godlings of the various Pathfinder deities might be like, as well as provide a new universal path ability for a godling of each deity. Unless otherwise specified, a mythic character can only select one godling path ability.</p>
<p>In some cases, it doesn't always make sense for a deity to parent a godling by forming a physical union with a mortal. Some deities instead use their divine power to simply bless a child from birth or sow the seeds of mythic fate in entirely unsuspecting mortals. Choosing heralds from mortal ranks is not unknown for inscrutable deities like Pharasma or Gozreh, and godlings descended from these less direct entities typically realize their ascension to mythic power later in life, such as when they come of age.</p>
<h3 id="rule-godlings_of_golarion-1st-tier-godling-path-abilities">1st-Tier Godling Path Abilities</h3>
<p><strong className="hl">Barbs of Ecstasy (Su) [</strong><strong className="hl"><Link to="/faith/zon_kuthon">Zon-Kuthon</Link></strong><strong className="hl">]:</strong> Barbs and spikes grow out of you - piercing your flesh, ripping through any armor or clothing, and filling you with exquisite pleasure but your enemies with pain. These spines function as +2 armor spikes. Any creature striking you with a natural weapon or grappling with you takes 1d6+2 points of piercing damage. As a swift action, you can expend one use of mythic power to give these spikes the <Link to="/magic-enh/unholy">unholy</Link> weapon special ability for 1 round per tier.</p>
<p><strong className="hl">Drunken Luck (Su) [</strong><strong className="hl"><Link to="/faith/cayden_cailean">Cayden Cailean</Link></strong><strong className="hl">]:</strong> You can expend one use of mythic power to gain an insight bonus equal to double your tier to your AC against a single attack, or on your saving throw against a single effect. Using this ability is an immediate action taken after the result of the original roll is revealed. This can change the outcome of the roll. After using this ability, you are staggered for 1 round.</p>
<p><strong className="hl">Fires of Dawn (Su) [</strong><strong className="hl"><Link to="/faith/sarenrae">Sarenrae</Link></strong><strong className="hl">]:</strong> As a swift action, you can expend one use of mythic power to burst into flames. You are protected as though by fire shield (warm shield), except the flames deal a number of points of fire damage equal to 1d8 + double your tier to attackers. A creature wielding a melee weapon with reach is still affected by this damage. These flames last for 1 minute per tier or until you dismiss them as a free action.</p>
<p><strong className="hl">Gozreh's Grace (Su) [</strong><strong className="hl"><Link to="/faith/gozreh">Gozreh</Link></strong><strong className="hl">]:</strong> As a move action, you can expend one use of mythic power to surround yourself with wind or waves for 1 minute per tier. If you choose wind, swirling winds surround you, guarding you from ranged weapons as though you were protected by wind wall and increasing the effective caster level of any spells you cast that have the air descriptor by 2. If you choose waves, rippling water manifests and swirls around your body, giving melee attacks against you a 20% miss chance, reducing any fire damage taken by 50%, and making it impossible for you to catch on fire.</p>
<p><strong className="hl">Mantle of the Inheritor (Su) [</strong><strong className="hl"><Link to="/faith/iomedae">Iomedae</Link></strong><strong className="hl">]:</strong> As a swift action, you can expend one use of mythic power to automatically rid yourself of any one disease, fear, or poison effect affecting you. As a standard action, you can expend one use of mythic power to rid an ally within 30 feet of an effect of one of these types.</p>
<p><strong className="hl">Prior Claim (Su) [</strong><strong className="hl"><Link to="/faith/asmodeus">Asmodeus</Link></strong><strong className="hl">]:</strong> As an immediate action, you can expend one use of mythic power to delay the effects of a mind-affecting effect for a number of rounds equal to your mythic tier. You can continue to delay the effects each round with further expenditures of mythic power as a free action. Any mind-affecting effect already affecting you or any mind-affecting effect to which you are exposed during this ability's duration does not affect you until the ability's duration has expired.</p>
<p><strong className="hl">Roar of Triumph (Su) [</strong><strong className="hl"><Link to="/faith/gorum">Gorum</Link></strong><strong className="hl">]:</strong> As a free action when you kill an enemy or render it unconscious, you can expend one use of mythic power to give voice to a fearsome roar that rattles the very essence of any foes who hear. Non-mythic enemies within 30 feet are deafened and shaken for 1 round per mythic tier you possess (Will halves this duration; DC = 10 + your tier + your Cha modifier). Using this ability on creatures that are already shaken increases the duration; it does not create a stronger fear condition.</p>
<p><strong className="hl">Savored Sting (Su) [</strong><strong className="hl"><Link to="/faith/calistria">Calistria</Link></strong><strong className="hl">]:</strong> As a free action after making a successful melee attack, you can expend one use of mythic power to poison the target. A successful Fortitude save (DC = 10 + your tier + your Con modifier) negates the poison. This poison deals 1d3 points of Dexterity damage and 1d3 points of Charisma damage per round for a number of rounds equal to your tier. The duration is halved for poisoned mythic creatures.</p>
<p><strong className="hl">Still the Blade (Su) [</strong><strong className="hl"><Link to="/faith/shelyn">Shelyn</Link></strong><strong className="hl">]:</strong> As an immediate action, you can expend one use of mythic power to prevent a single creature within 30 feet from attacking another creature (Will negates; DC = 10 + your tier + your Cha modifier). The target doesn't lose the action and can take any other action that doesn't directly cause harm to another creature. This effect can affect only creatures with fewer mythic ranks or tiers than yourself.</p>
<p><strong className="hl">Tempered Steel (Su) [</strong><strong className="hl"><Link to="/faith/torag">Torag</Link></strong><strong className="hl">]:</strong> As a swift action while wearing armor, you can expend one use of mythic power to gain DR 5/adamantine. Once this effect has prevented a total of 20 points of damage per tier you possess, the protection ends. For example, a mythic character with 3 mythic tiers could prevent a total of 60 points of non-adamantine damage with this effect.</p>
<p><strong className="hl">Wanderer's Touch (Su) [</strong><strong className="hl"><Link to="/faith/desna">Desna</Link></strong><strong className="hl">]:</strong> As a swift action, you can expend one use of mythic power to imbue a weapon in your hand with the <Link to="/magic-enh/throwing">throwing</Link> and <Link to="/magic-enh/returning">returning</Link> weapon special abilities. These weapon special abilities apply only to you, and this effect lasts for 1 minute per tier. By expending one use of mythic power as part of a full attack, you can will the thrown weapon to slice through multiple foes in 1 round, allowing you to make up to your full number of attacks that round against multiple opponents. The weapon strikes the first foe, then bounces to the next, and so on, before returning to you at the beginning of your next turn.</p>
<p><strong className="hl">Way of Knowing (Su) [</strong><strong className="hl"><Link to="/faith/erastil">Erastil</Link></strong><strong className="hl">]:</strong> As a standard action, you can expend one use of mythic power and name a creature to determine what direction it lies from you. You must choose a creature you have encountered before and can unambiguously identify. If this creature is on another plane, you instead become aware of this fact, but not which plane. This effect doesn't reveal the distance to the selected creature. This ability can be blocked only by effects that can also block discern location.</p>
<p><strong className="hl">World Breaker (Ex) [</strong><strong className="hl"><Link to="/faith/rovagug">Rovagug</Link></strong><strong className="hl">]:</strong> As a free action after you confirm a critical hit with a melee weapon, you can expend one use of mythic power to shatter the ground beneath your foe. This creates difficult terrain in an area centered on your target with a radius equal to 10 feet &times; your tier. You movement is not impeded by the difficult terrain created by this effect. By expending two uses of mythic power when you use this ability, you can create an additional shock wave that extends beneath your target's feet in a cylinder with a depth equal to 5 feet &times; your tier. If this shock wave breaks the surface of the floor (such as if you used this ability on the second floor of a building), the area beneath the target collapses entirely and anyone in the area lands prone on the level below (possibly incurring falling damage in the process).</p>
<h3 id="rule-godlings_of_golarion-3rd-tier-godling-path-abilities">3rd-Tier Godling Path Abilities</h3>
<p>You must be at least 3rd tier to select these path abilities.</p>
<p><strong className="hl">Birth Nightmare (Sp) [</strong><strong className="hl"><Link to="/faith/lamashtu">Lamashtu</Link></strong><strong className="hl">]:</strong> As a full-round action, you can expend one use of mythic power while violently ripping open your belly and revealing the unholy horrors within. You take 3d6 points of damage as a horribly deformed creature of shadow crawls forth. This shadow merges with a creature of your choice within 30 feet, affecting the target as though with a phantasmal killer spell (DC = 10 + your tier + your Cha modifier) with a caster level equal to double your tier. This ability can only affect creatures with fewer mythic ranks or tiers than yourself.</p>
<p><strong className="hl">Blackfingers' Blessing (Su) [</strong><strong className="hl"><Link to="/faith/norgorber">Norgorber</Link></strong><strong className="hl">]:</strong> You can expend one use of mythic power to instantly coat your weapon and your allies' weapons in a poison that you are carrying on your person. This ability only applies poison to the weapons your allies are currently wielding (the weapons they are merely carrying are unaffected), and there is no chance of accidentally poisoning yourself or your allies. You must be carrying a number of doses of poison equal to the number of weapons you wish to apply the poison to, and the doses of poison are consumed in the process of using this ability. Only willing allies can have their weapons affected by this ability.</p>
<p><strong className="hl">Blade of the Undying (Su) [</strong><strong className="hl"><Link to="/faith/urgathoa">Urgathoa</Link></strong><strong className="hl">]:</strong> As a swift action, you can expend one use of mythic power to transform one of your arms into a scythe of bone, blood, and sinew. This weapon does damage as a +1 scythe of your size, and lasts for 1 round per tier. By expending one additional use of mythic power, your blade gains the wounding ability. Although it only uses one hand, the scythe deals damage as though wielded with two hands. When you activate this ability, whatever you are holding in your hand is melded with your body for the duration of this effect. Any weapon used in your other hand counts as an off-hand attack, regardless of which arm you transform. You can only transform one limb at a time in this fashion.</p>
<p><strong className="hl">Claim the Price (Su) [Any Lord of Evil]:</strong> Whenever an adjacent enemy confirms a critical hit against you, you can expend two uses of your mythic power to imprint some of your blood on that creature and force it to carry out some action or course of activity, as determined by you. This effect is similar to that of a lesser geas spell, but can affect any creature with fewer Hit Dice than your character level plus your mythic tier. Creatures with mythic ranks or tiers equal to or greater than your mythic tier are unaffected by this ability.</p>
<p><strong className="hl">Eldritch Insight (Su) [</strong><strong className="hl"><Link to="/faith/nethys">Nethys</Link></strong><strong className="hl">]:</strong> The arcane might of Nethys infuses your every use of magic. The save DCs of any metamagic spells you cast are determined according to the level of the spell slot they occupy after applying the <Link to="/main/metamagic_feat">metamagic feat</Link>. As a free action while casting a spell prepared with one of more metamagic feats, you can expend one use of mythic power to replace those metamagic feats with any other metamagic feats you know as long as the spell's effective spell level is no higher than it was before.</p>
<p><strong className="hl">Final Rest (Su) [</strong><strong className="hl"><Link to="/faith/pharasma">Pharasma</Link></strong><strong className="hl">]:</strong> You can always sense the presence of undead creatures as though using <Link to="/spell/detect_undead">detect undead</Link> (this ability can be suppressed at will). As a standard action, you can expend one use of mythic power to make a melee touch attack against an undead creature that deals a number of points of damage equal to 1d10 &times; your tier. Mythic undead and any undead whose Hit Dice are equal to or greater than your character level plus your mythic tier receive a Will save to halve this damage (DC = 10 + your Wis or Cha [whichever is higher] + your tier). Undead whose mythic rank or tier equals or exceeds your own are unaffected by this ability.</p>
<p><strong className="hl">Shadow of the First Vault (Ex) [</strong><strong className="hl"><Link to="/faith/abadar">Abadar</Link></strong><strong className="hl">]:</strong> Magic items you touch gain a portion of the essence of the perfect representation of that item in Abadar's First Vault. Add half your tier to the caster level of potions, scrolls, staves, and wands you use. When activating a spell from a spell completion or spell trigger magic item, you may expend an amount of mythic power as a free action to imbue the spell being cast from that item with one metamagic feat you have access to. The number of uses of mythic power you must expend when doing so is equal to the number of levels by which the chosen metamagic feat increases the spell's level.</p>
<p><strong className="hl">Tip the Balance (Su) [Any Lord of Equilibrium]:</strong> As a swift action, you can expend one use of mythic power to make your weapons, natural weapons, and unarmed strikes count as any alignment needed to overcome a foe's alignment-based damage reduction for 1 minute per tier. During this time, your alignment also counts as the most favorable possible for spells or effects that are based on alignment.</p>
<h3 id="rule-godlings_of_golarion-6th-tier-godling-path-abilities">6th-Tier Godling Path Abilities</h3>
<p>You must be at least 6th tier to select these path abilities.</p>
<p><strong className="hl">Champion of Weal (Su) [Any Empyreal Lord]:</strong> You can show the path of light to those who are tainted by evil. As a standard action, you can expend two uses of mythic power to attempt to temporarily redeem a non-mythic evil creature within 30 feet. If the target fails its Will save (DC = 10 + your tier + your Cha modifier), its alignment immediately changes to lawful good, neutral good, or chaotic good (your choice) for a number of minutes equal to your tier, and for the duration of this effect the creature pursues a path of righteousness in keeping with its new alignment. Creatures with the evil subtype are immune to this effect. Regardless of whether or not the saving throw is successful, a creature can't be affected by this ability more than once in 24 hours.</p>
<p><strong className="hl">Transcendent Self (Su) [</strong><strong className="hl"><Link to="/faith/irori">Irori</Link></strong><strong className="hl">]:</strong> As a swift action, you can expend one use of mythic power to grant yourself a +1 sacred bonus to all ability scores for 1 minute per tier. You can expend two additional uses of mythic power to increase this bonus to +2, or four more to increase this bonus to +3. If you have a ki pool, you can substitute ki for mythic power on a one-to-one basis when activating this ability, as long as you expend at least one use of mythic power.</p>
</>};
const _mythic_feats = {title: "Mythic Feats", parent_topics: ["gm_specific_campaigns","mythic_rules"], siblings: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 54</Link></p>
<p>Mythic characters and monsters gain mythic feats as they gain tiers or ranks. These feats can be selected only as part of mythic advancement (see <Link to="/rule/base_mythic_abilities">Table 1-1</Link>), not as part of a character's normal advancement or in place of any other bonus feat.</p>
<p>Most mythic feats require a non-mythic feat as a prerequisite. These mythic feats enhance the benefits of their prerequisite feats, making them truly awe-inspiring. If a character doesn't possess any of the necessary prerequisite feats when she gains a mythic feat, she can wait to select a mythic feat until the next time she gains a tier or level.</p>
<p>A value in a mythic feat based on a fraction of your tier (such as a +1 bonus for every 3 tiers you possess) always has a minimum of 1.</p>
<p>This section includes some non-mythic feats. These grant a character who hasn't had a moment of ascension a measure of mythic might, and remain relevant if that character later becomes mythic.</p>
<p><strong className="hl">Mythic Feats</strong> Only characters with mythic tiers or creatures with mythic ranks can take these feats. If a creature becomes non-mythic, it no longer gains the benefit of these feats, but it doesn't lose them permanently. If the creature becomes mythic again, it regains the use of all the mythic feats it once had. Many mythic feats enhance non-mythic feats with the same name. When a creature has a mythic version of a feat, it is noted its stat block.</p>
<p>See <Link to="/main/feats_mythic">here</Link> for the list of mythic feats.</p>
<blockquote className="showIfNoMythic">
<p><em>You have toggled Mythic feats and spells off on the <Link to="/settings">settings page</Link>. You will need to toggle it back on in order to see them.</em></p>
</blockquote>
</>};
const _mythic_spells = {title: "Mythic Spells", parent_topics: ["gm_specific_campaigns","mythic_rules"], siblings: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 78</Link></p>
<p>Mythic spells draw upon the caster's mythic power to create more powerful magical effects - <Link to="/spell/fireball">mythic fireball</Link> sets affected creatures on fire, <Link to="/spell/mage_armor">mythic mage armor</Link> can negate critical hits, and so on. These spells aren't separate spells you gain as a spell known from your spellcasting class, but rather mythically charged versions of spells you already know. All mythic spells <Link to="/main/spells_mythic">can be found here</Link>, sorted by class.</p>
<blockquote className="showIfNoMythic">
<p><em>You have toggled Mythic feats and spells off on the <Link to="/settings">settings page</Link>. You will need to toggle it back on in order to see them.</em></p>
</blockquote>
<p><strong className="hl">Learning Mythic Spells:</strong> To learn a mythic spell, you must either select the mythic spellcasting <Link to="/rule/universal_path_abilities">universal path abilities lists</Link> or the <Link to="/feat/mythic_spell_lore">Mythic Spell Lore</Link> feat. In doing so, you unlock the secret of using your mythic power to amplify non-mythic spells you choose.</p>
<p><strong className="hl">Casting Mythic Spells:</strong> If you know the mythic version of a spell, any time you cast the spell, you may expend one use of mythic power to convert the spell into its mythic version as you cast it. This doesn't change the level of the spell slot you use to cast the spell.</p>
<p>If you're a caster who prepares spells (such as a cleric or wizard), you never have to prepare the mythic version of a spell - if you prepare the non-mythic version, you may cast it as the mythic version by expending one use of mythic power. Unless otherwise specified, casting the mythic version of a spell doesn't take any longer than casting the non-mythic version.</p>
<p><strong className="hl">Effects of Mythic Spells:</strong> Unless otherwise specified, a mythic spell works just like the non-mythic version of the spell. For example, zombies created by both <Link to="/spell/animate_dead">animate dead</Link> and <Link to="/spell/animate_dead">mythic animate dead</Link> count toward the spell's HD limit of how many undead you can control at one time, and a chaotic creature is immune to <Link to="/spell/chaos_hammer">mythic chaos hammer</Link> in the same way it's immune to <Link to="/spell/chaos_hammer">chaos hammer</Link>.</p>
<p>Unless a mythic spell's description says it improves, replaces, or upgrades an effect of the non-mythic spell, or says that it creates an effect instead of the non-mythic spell's effect, it retains all the effects of the non-mythic spell in addition to the effects of the mythic version. For example, the <Link to="/spell/blasphemy">mythic blasphemy</Link> spell has penalties for creatures that fail their saves; because the description doesn't indicate that these penalties replace those of non-mythic <Link to="/spell/blasphemy">blasphemy</Link>, the penalties are in addition to the non-mythic spell's effects.</p>
<p><strong className="hl">Augmented Mythic Spells:</strong> An augmented version of a mythic spell has the same effect as the mythic spell, plus additional benefits, options, or an increased effect. Some augmented effects require you to have a minimum tier in order to cast it as an augmented mythic spell. If so, the tier requirement for the augmented effects is listed in parentheses in the entry. For example, <em>Augmented (4th)</em> means you must have at least 4 mythic tiers to use this option. If you know a mythic spell, you automatically know how to cast the augmented version of that mythic spell upon reaching the required tier.</p>
<p>Casting the augmented version of a mythic spell requires you to expend more uses of mythic power when you cast it. The number of additional uses required for the augmented version is listed in the spell's augmented entry and includes the one use of mythic power necessary to cast the mythic version of the spell. When you cast a spell, you must decide whether you want to cast the non-mythic version, the mythic version, or the augmented mythic version, and expend the appropriate number of uses of mythic power. You can't cast the non-mythic version of the spell and later expend one use of mythic power to change it to the mythic version, nor can you cast the base mythic version of a spell and later in the duration expend the difference in mythic power to change it to the augmented version.</p>
<p>Example: You're a 9th-level wizard/6th-tier archmage who knows <em>mythic animate dead</em> and has <em>animate dead</em> prepared. Casting <em>animate dead</em> works as normal and requires no uses of mythic power. Casting <em>mythic animate dead</em> requires you to expend one use of mythic power when you cast your prepared animate dead. Casting the augmented version of <em>mythic animate dead</em> requires you to expend two (not three) uses of mythic power when you cast your prepared animate dead spell.</p>
<p><strong className="hl">Mythic Spells in Magic Items:</strong> Mythic spells can't be crafted into magic items unless the item is an artifact (for example, you can't brew a <Link to="/spell/cure_light_wounds">potion of mythic cure light wounds</Link>).</p>
<p><strong className="hl">Mythic Spells in Stat Blocks:</strong> In a creature stat block, a footnote will indicate that the creature knows the mythic version of the spell.</p>
<p><strong className="hl">Potent:</strong> Any spell you cast as a mythic spell can also be cast in a potent form that is harder to resist. By expending one additional use of mythic power, you increase the spell's save DC by 2 and gain a +2 bonus on your caster level check to overcome spell resistance.</p>
<p><strong className="hl">Resilient:</strong> Any spell you cast as a mythic spell can also be cast in a resilient form that is harder to dispel or counterspell. Expend one additional use of mythic power; any check attempted in order to dispel the spell then takes a -4 penalty, and the spell can't be countered unless the opposing caster also expends a use of mythic power to overcome your spell's resilience (in which case the normal rules for counterspelling apply).</p>
<p>You may combine the potent and resilient forms of a spell; to do so, you must expend a total of two additional uses of mythic power. You can cast potent and resilient forms of augmented mythic spells in the same manner.</p>
<p><strong className="hl">Tiers in Mythic Spell Descriptions:</strong> Unless otherwise stated, any reference to tier in a mythic spell description refers to the tier of the creature casting the spell. Whenever a mythic spell refers to half your tier, the minimum is 1 (meaning you still get a benefit at 1st tier).</p>
</>};
const _running_a_mythic_game = {title: "Running a Mythic Game", parent_topics: ["gm_specific_campaigns","mythic_rules"], siblings: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], subtopics: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 118</Link></p>
<p>Running a mythic game has many similarities to running other games. The PCs still go on adventures, fight monsters, discover treasure, and gain experience. The difference is that mythic games have an added level of drama, theater, and tension. Compared to non-mythic parties of the same character level, a mythic party's adventures feature incredibly difficult foes and far greater challenges. Of course, there are also splendorous rewards for the bold mythic adventurer (see <Link to="/rule/mythic_magic_items">Mythic Magic Items</Link>).</p>
<p>This section gives guidelines for running a mythic campaign, including a discussion of what makes a game mythic, types of mythic games, rules for adjudicating the difficulty of encounters, and guidelines for advancing play and fulfilling trials.</p>
</>};
const _making_a_mythic_atmosphere = {title: "Making a Mythic Atmosphere", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 118</Link></p>
<p>For a game to feel mythic, it must evoke wonder and awe in the GM and the players. It represents a power shrouded in mystery and beyond the reach of mortals. When characters encounter the mythic, they should feel as though they've just received a glimpse into an unseen world, promising so much more if they're bold enough to explore its wonders and face its dangers. A mythic atmosphere involves legends coming to life, and the characters will have a part to play in shaping these myths. If they succeed, they'll be the subject of tales and epic ballads for generations to come.</p>
<p>Running a mythic game requires more than just allowing the players to have mythic power and face off against mythic foes. While that is certainly part of it, creating a mythic atmosphere is just as important. The world itself and the structure of the story need to change to make room for the mythic to exist alongside the normal. This change doesn't require you to reinvent the world, but mythic creatures and their environments should feel as if they are part of the world; they may be hidden, but they should still be tied to the mundane events and lands around them.</p>
<p>Contrasting the mythic with the normal world is crucial to conveying an atmosphere of legend and mystery. The extraordinary only seems that way if it's in sharp contrast with the mundane. For example, a flying castle with a 1,000-foot-tall tower at its heart, drifting through the air on a thunderous storm cloud, is certainly a dramatic sight, but only when compared to the pastoral farmland and grime-covered town in its shadow. Picture the same floating castle in a world of towering volcanoes, and 500-foot-tall fortresses and the castle just becomes another extreme element in a world of extremes. If your game is set on Golarion (or some other established world), inserting contrasting mythic elements is easy, since the world already has a specific feel. Making your game mythic simply requires you to push beyond the boundaries of the setting, identifying hidden places where mythic elements have always dwelled, waiting to be discovered.</p>
</>};
const _different_scales_of_mythic_campaigns = {title: "Different Scales of Mythic Campaigns", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 118</Link></p>
<p>The mythic rules can be used in a number of ways to add truly fantastic elements to your game, from simply including a mythic foe at the end of an adventure to allowing the PCs to play mythic characters for their entire adventuring careers, taking on other mythic foes and rivaling the power of the gods. Ultimately, it's up to the GM to decide how much influence these rules have on the campaign and world as a whole. The following types of scale are provided to give GMs an easy guideline for incorporating mythic rules into their games.</p>
<p><strong className="hl">Rare:</strong> At this scale, mythic creatures live only in remote parts of the world, content to be bygones of a lost age. People speak of them in stories, but none have actually encountered them. The PCs are not themselves mythic in this type of campaign, but throughout their travels, they may be up against a mythic creature at the conclusion of a noteworthy quest. Alternatively, a mythic creature might be forced into the world to terrorize the land, driving the PCs to find a way to deal with such a powerful threat.</p>
<p><strong className="hl">Limited:</strong> At the limited scale, the PCs get a taste of mythic power through some extraordinary event, albeit only for a short time. For the duration of an adventure or short campaign arc, they can wield this power to further their goals. Unfortunately, it's fleeting, and they soon become normal once again, perhaps with a few remnants of power they might call on in a future time of need. Perhaps their power will return at a later date - possibly even regularly according to some mysterious cycle, allowing them to plan out when they take on more difficult challenges coinciding with their resurgence of power.</p>
<p><strong className="hl">Uncommon:</strong> Mythic creatures and characters are uncommon in this scale of game, but not wholly resigned to the whispers of legend. The PCs also get mythic power, but their advancement in tier is slow. The GM can control this by limiting the number of trials that are presented. Likewise, mythic foes are still not pervasive, but are found with some regularity - leading secret cabals, harassing quiet villages on the edge of civilization, and dwelling in the dark places of the world.</p>
<p><strong className="hl">Common:</strong> In the common scale, mythic characters and monsters are an everyday part of life. This doesn't mean that every town has a group of mythic heroes defending it, but that such characters are known to exist and their deeds are common knowledge. Nobles, priests, and other powerful people call upon the PCs for help against those dangerous monsters and villains others are powerless to fight. In this type of campaign, the PCs begin play with mythic power and see it grow as they gain levels, roughly at the rate of one mythic tier per two character levels.</p>
</>};
const _mythic_story_structure = {title: "Mythic Story Structure", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], subtopics: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 119</Link></p>
<p>Campaigns and adventures come in many forms, taking shape organically with the whims of the players and the needs of the Game Master, but the key to running a successful mythic campaign or adventure involves a little more planning. The following structure is a guide to help GMs in planning out their mythic experience, regardless of length. This formula can work for a single session, where the PCs gain mythic power at the beginning and lose it by the end. Or you can apply it to an entire campaign, where the PCs gain mythic power early on and retire after of dozens of adventures.</p>
<p>Many mythic stories follow a common narrative structure (see <Link to="/rule/mythic_themes">The Monomyth under Mythic Themes</Link>). This structure is divided into five parts: the contact, the awakening, the journey, the return, and the life after. In the contact, the PCs encounter a threat too great for them to handle. In the awakening, they're granted mythic power to handle this threat. In the journey, the heroes quest to increase that power and gain what they need to vanquish that threat. In the return, they finally encounter the threats as equals (or near-equals) and have the opportunity to forever right the world. In the life after, the mythic heroes deal with the aftermath of their trials, and either become normal characters once again or hold onto their new power.</p>
<p>This structure isn't set in stone. GMs should improvise details to suit the campaign. The steps represent story ideas that might reveal themselves in one or more encounters.</p>
<h3 id="rule-mythic_story_structure-the-importance-of-failure">The Importance of Failure</h3>
<p>In a mythic game, failure can play an important role in motivating the characters. Failure doesn't need to mean death, but instead that the PCs' efforts aren't enough to solve all problems before them. They might win the battle, but find that around them the town was destroyed, or someone close to them died during the conflict. This failure is a story opportunity - it can be used as motivation to continue on their journey, even against loss and extreme adversity. This also illustrates that the PCs' enemies have power similar to theirs, and that challenges ahead will test the heroes' limits and resolve.</p>
<h3 id="rule-mythic_story_structure-starting-off-mythic">Starting Off Mythic</h3>
<p>A key part of the mythic narrative is that the characters don't start out as mythic heroes. Even if they gain their powers during the opening scenes of their first adventure, each character has an ordinary life before their ascension. This helps to ground them in the world and gives them a framework by which they can understand the magnitude of this change within them. That's not to say the seed of mythic power couldn't have been a part of them since birth, but such latent power should be hidden from them until the appropriate time.</p>
</>};
const _contact = {title: "Contact", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_story_structure"], siblings: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 119</Link></p>
<p>At the start of the campaign, the PCs should be normal adventurers, developing and advancing without the aid of mythic power. This gives them a chance to experience life as mundane heroes, struggling to earn enough gold to keep themselves fed and allowing them to explore the normal world around them.</p>
<p>When the PCs first come in contact with something truly wondrous, the mythic campaign starts in earnest. They learn that there's much more to the world around them than they first realized. This can take the form of some great, emerging danger that the PCs cannot hope to defeat as they currently are. Perhaps an incredibly powerful dragon threatens the land, a long-dead god returns to the world, or the fearsome tarrasque reawakens. The PCs are drawn into this story as their lives are forever changed by this unchallengeable threat. These low-level characters should not combat such a beast, but they might be in a town ravaged by the threat, leaving them with no choice but to flee along with everyone else or perish. After that event, they're linked to the threat, but right now have no means of dealing with it.</p>
</>};
const _awakening = {title: "Awakening", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_story_structure"], siblings: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 120</Link></p>
<p>The next step is for the PCs to receive the aid they need, in the form of mythic power. The actual means by which the PCs receive this power may vary (see <Link to="/rule/mythic_themes">Mythic Themes</Link>), even between PCs in the same game. By the end of this part of the story, the PCs have had their <Link to="/rule/mythic_ascension">moment of ascension</Link>, whether together or separately, and are now mythic. They are not yet ready to face their primary challenge, but the first steps down the path to victory should be revealed at this point.</p>
<p>Often, the source of this power gives them a clue to their journey. For example, the <Link to="/monster/tarrasque">tarrasque</Link> is tearing through the countryside, devouring entire towns. The PCs are forced to flee into a secluded valley near where the beast was slumbering, only to find that the valley contains an ancient seal recently broken. A guardian spirit explains to them that it has failed in its duty to keep the beast contained, and beseeches the PCs to intervene if they are brave enough. Giving the last of its strength, the spirit imbues the PCs with mythic power. As the spirit fades away, it tells them to seek out a legendary blade capable of ending the tarrasque.</p>
<p>After receiving aid, the PCs are ready to begin their journey, but first they must leave their old world behind. Make this a painful choice for them, as the PCs must leave loved ones and comfort to venture into the unknown and ready themselves against true danger. This is a good time to present their first major challenge, so they can fully grasp the power they now command. The GM should also mark this point with some sort of loss or setback, to emphasize the gravity of the situation and the need for the PCs to undertake their quest. In the example above, the PCs might leave the valley only to find that their hometown is completely gone, devoured by the tarrasque. Before the PCs have a chance to mourn, they're beset by a group of cultists who helped to weaken the seal. After a deadly fight, the PCs see that they must leave to retrieve the blade if they're going to save other towns from this horrible fate.</p>
</>};
const _journey = {title: "Journey", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_story_structure"], siblings: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 120</Link></p>
<p>The second part of the mythic structure is the journey. This part of the story can be nearly any length, from composing the middle of one session to encompassing dozens of sessions. The PCs, now enhanced with mythic power, must contend with various trials and dangers. Although these tests can take many different forms, there are some common types.</p>
<p>One type of test is that of the heart, compelling the PCs to struggle for something they care about other than themselves. These tests provide the PCs with a goal other than their own well-being and power. There should be something threatened if they fail, which serves to give the PCs resolve, a reason to carry on. As they visit a city in the path of the monster, the PCs might encounter people who remind them of home, or of friends lost. Or they could find a child in the clutches of an enemy, only to learn that he's the key to their diabolical plan, and the PCs must succeed if they're to save him in time. If the threat is powerful enough, the PCs may even come to learn that their own survival is secondary their quest's completion.</p>
<p>Temptation is another type of test, one that has different twists. Some temptations are obvious, and you expect the heroes to refuse, such as discovering a bucolic valley where they could forgo their journey and retire in peace, or a dubious stranger offering them a shortcut through a cursed forest. Such temptations are important to a mythic tale because refusal defines the characters and shows us their limits. Then there are the subtle temptations, ones that heroes might actually consider - either because the price seems small (or even non-existent) compared to the gain or because the source seems trustworthy: taking food from an evil witch after starving for days, or choosing to give up a child they're protecting in exchange for an entire city's safety. Keep in mind that forces of good and evil are equally likely to test the heroes, to either reveal their mettle or lead them down the path of corruption. In any case, the PCs might be tempted a number of times along their journey and they must find the resolve to carry on and stay on the path.</p>
<p>The PCs will eventually come to a point where they must confront the source of their own power, which provides another form of test. During their travels, they learn more and more about that source, ultimately revealing the truth about its nature. This might lead to a confrontation with the source of their power, after which the PCs feel they are equals to this source rather than its servants. For example, the PCs might learn their power comes from a divine source, and that deity is using them for its own ends. At great risk, they confront an aspect of the god to find answers. At the conclusion of the conflict, the PCs realize that while they're only a piece of the god's grand scheme, they're no mere pawns. Just as the god is using them to achieve her ends, they're using the god to achieve theirs.</p>
<p>At the end of their journey, the PCs find their ultimate goal just within reach. Achieving this should be their most difficult test yet. Some foes are there to cull the unworthy, while others are agents of evil set to destroy the PCs. This last step in the journey should include a reward the likes of which the PCs have never seen, the culmination of their entire journey. With our earlier example, the PCs arrive at the resting place of the legendary sword capable of ending the tarrasque. Retrieving the sword from its ancient tomb is no easy task though, as the weapon is guarded by a host of mythic monsters and deadly traps. With the sword in hand, they must return to defeat the danger.</p>
</>};
const _return = {title: "Return", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_story_structure"], siblings: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 121</Link></p>
<p>The trip back can be just as perilous as the journey to achieve their goal. The heroes are at the height of their power, but they are now beset on all sides by those who would see them fail. Their enemies should be aware of this quest, and go to any means to put an end to the PCs. The mythic characters have the tools necessary, however, to brush aside such lesser threats and travel back to the beginning of their journey. This gives them a chance to fully appreciate their power, and use it to defeat foes that would have been truly dangerous not long ago.</p>
<p>During the journey back, the PCs can take a different path than before. They might travel the planes, use a magic carpet, or use some other wondrous means to expedite their trip. Or they simply take a more direct route, no longer needing to roam about the land searching for clues. They might receive aid from their patron should they get lost or need help tracking down the monster that started their journey. Regardless of their method of travel, they should get a sense that they are leaving the mythical world behind, returning to the mundane. They are returning home changed and ready to take on the challenge that awaits them.</p>
<p>At the conclusion of the mythic game, the heroes face their ultimate foe. This final encounter will be their greatest challenge, one that might even claim their lives. By now, if properly motivated, the PCs will make the sacrifice gladly to end the threat. When the conflict is over and the threat has been dealt with, the PCs' journey is finally complete.</p>
</>};
const _life_afterward = {title: "Life Afterward", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_story_structure"], siblings: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 121</Link></p>
<p>The GM and players must decide what happens to the PCs' power, once all is well again. Do they transcend ordinary life to continue down the path of a mythic hero, to go on other journeys, facing even greater threats? Do they find their mythic power fleeting, leaving them with the difficult task of returning to a mundane life? Many of these decisions will be guided by the needs of the story and your campaign.</p>
<p>If this was only a short mythic session, in which the PCs gained and lost mythic power in a single evening, the transition will be simpler than if it was at the end of an arc lasting for many months. If mythic power was a central theme of the entire campaign, this might be the logical end to it. The next campaign might take place in the same world, years or even generations later, where the player's previous characters have faded into legend and their new characters grew up hearing tales of those mythic heroes.</p>
</>};
const _elements_of_a_mythic_adventure = {title: "Elements of a Mythic Adventure", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_story_structure"], siblings: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 122</Link></p>
<p>Beyond the story, there are a wide variety of elements you can add to give your campaign a mythic feel. These elements are different ways of looking at various parts of an adventure. A mythic adventure should contain some of these, though not necessarily all at once.</p>
<p><strong className="hl">Cunning Foes:</strong> The enemies mythic characters face should be cunning and devious in their plans. Unlike normal monsters that tend to wait around to be fought, a cunning foe is proactive in its efforts to defeat the PCs. Such enemies use the environment to their benefit, utilize their abilities to the fullest, and have at least one contingency plan. Cunning foes frequently escape a losing battle to regroup and prepare another attack. After the PCs' first encounter with a cunning enemy, their foe learns from that experience and uses new tricks and tactics to neutralize the PCs' strengths. The foe might even do research or conduct reconnaissance before the fight, pitting the PCs against her minions while she watches silently, noting the PCs' capabilities.</p>
<p><strong className="hl">Hard Consequences:</strong> With all the incredible power at characters' fingertips, it's easy to forget that the heroes are still people - complicated and flawed. Mythic heroes suffer or witness dramatic consequences in stories all the time, and it's those moments that define a hero and help us connect with her. There are different ways to bring about consequences. Failure is one option, whether it is failing a combat or skill check or to failing to make the right decision (see <Link to="/rule/mythic_story_structure">The Importance of Failure under Mythic Story Structure</Link>). There are other ways to bring about consequences, though, such as having something unforeseen happen because of the PCs' actions. Imagine watching the countryside burn because you used a <Link to="/spell/fireball">mythic fireball</Link> to defeat a foe. And there is always the classic story moment of presenting a hard choice, where no option is without cost. It's through suffering and reacting to such consequences that the true nature of these mythic heroes emerges.</p>
<p><strong className="hl">Impressive Settings:</strong> The world of mythic adventures is enormous and dramatic. While a large keep is certainly impressive, one with a 200-foot-tall tower at its heart is more suitably awe-inspiring. This applies to natural environments as well, such as an entire forest with plants five times the normal size, waterfalls more than 100 feet high, or an immense volcano erupting at its heart. This might also take the form of a location with supernatural effects, such as a lake that is perfectly calm even when disturbed, or a swamp that is preternaturally dark. These places should appeal to all the senses, making them vibrant and memorable.</p>
<p><strong className="hl">Legendary Creatures:</strong> Some creatures the PCs face should be legends in their own rights. While those that are drawn from ancient myth (such as the minotaur and the medusa), are likely candidates, any monster can fit into this category given the proper backstory. A random encounter with a dire wolf in the wilderness isn't especially legendary, but if the PCs visit the nearby town first and learn that there's a feral monster that's been feeding on townsfolk for a decade, and there are many local myths about the beast, that same encounter gains a legendary quality. Defeating such foes adds to the mythic characters' story, making these moments important to a mythic adventure.</p>
<p><strong className="hl">Otherworldly Influence:</strong> Whether from artifacts, ancient magic, or the gods, mythic power is beyond that of the mortal realm. When the PCs gain such power, they attract the attention of mysterious forces that seek to control or otherwise influence them. This can take many forms, from a deity speaking to them through a cryptic seer, a strange sign from the stars, or gifts left in a tranquil glade to aid the heroes on their journey. Not all such influences will be beneficial - the PCs might be hammered by powerful storms, led astray by a constantly changing map, or attacked by agents of an evil power. The PCs should feel like their quest has caught the attention of powerful forces, even if they do not understand their sources or motives.</p>
<p><strong className="hl">Powerful Enemies:</strong> Foes should have powers and abilities far beyond those the PCs normally expect to face. Through their mythic abilities, the PCs have the tools to defeat these challenges, but such foes are powerful and dangerous nonetheless - more than capable of bringing pain to the world if not defeated. Battles with powerful foes make it clear that the PCs truly need their mythic power to survive. Of course, not every fight should be against a powerful foe; lesser foes give the PCs a chance to show off their talents.</p>
<p><strong className="hl">Supernatural Events:</strong> Strange and wonderful events surround mythic characters, events that twist and alter the world around them. Such events might be local (a perpetual blizzard in a small valley) or they might cover a vast area (a gloom that covers the sun). These supernatural events are in some way tied to the story of the characters. Perhaps the blizzard is the sign of a mystical frozen water elemental seer who is trying to get the heroes' attention. Or the gloom covering the sun is caused by a mythic demon seeking to bring ruin to the surface world.</p>
</>};
const _the_worlds_reaction = {title: "The World's Reaction", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_story_structure"], siblings: ["contact","awakening","journey","return","life_afterward","elements_of_a_mythic_adventure","the_worlds_reaction"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 123</Link></p>
<p>Amazing powers and impressive foes are only part of a mythic story. The world's reaction to such heroes is also a significant part of making a campaign actually feel mythic. The NPCs encountered in a mythic game should have a sense - possibly vague, possibly unmistakable - that the PCs are marked with grandeur.</p>
<p>When portraying the PCs' mythic origins and powers, the GM has a few options. The mythic nature could be apparent to everyone in some visible way, like a glowing brand or faint aura. This could be always visible, or manifest only as a character uses mythic power. Alternatively its nature could be subtle and felt rather than seen. Of course, it could start as something subtle at lower tiers, and become more pronounced as a mythic character progresses. Regardless of what direction you take, the people in the world should not mistake mythic characters for normal people.</p>
<p>The way that common people talk to these heroes needs to be different from the way they would talk to other characters. Mythic PCs should never be "tasked" or "ordered" to do anything (except perhaps by a demanding foe in a momentary position of power). Beings, even rulers or powerful planar allies, should address the mythic characters as peers or possibly entreat them as supplicants.</p>
<p>Likewise, when NPCs are in the presence of such greatness, they should not waste time asking for trivial favors. That's what normal low-level adventurers are for. Even a 1st-level/1st-tier character is worthy of respect. That doesn't mean you have to throw away the quests you've planned, but you should present them to the PCs (and players) as something worth a mythic character's time and energy.</p>
<p>The true powers in the world, whether the raw power of angels and demons or the political power of kingdoms and churches, recognize the potential in the mythic heroes. Wise ones know to be polite to low-tier heroes today, because in the future they will be formidable allies or devastating foes.</p>
<p>On the flip side, mythic power is an alienating force. Very few people have it, and many of those who do are threats, not friends. So the people the heroes encounter will look at them with reverence, fear, or even resentment, but never with familiarity and ease. In some ways, mythic characters are the ultimate outsiders, saving a world that they don't quite fit in anymore.</p>
</>};
const _mythic_themes = {title: "Mythic Themes", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], subtopics: ["eldritch_magic","legendary_encounter","lost_inheritance","planar_might","power_of_the_gods","stolen_might"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 123</Link></p>
<p>Mythic adventures can gain their legendary powers in a variety of ways, from a gift from the gods, to the influence of ancient magic thought lost to the world, to traveling to a distant land filled with power. Such themes describe the source of mythic power in a given campaign and give general guidelines about how it functions. Some campaigns will focus on one theme to tell a mythic story, and others will include multiple themes - although the GM should be careful when using more than one theme, as this might muddle the story behind such power. In some cases, merging various themes will make more dramatic sense than using one theme alone.</p>
<p>The following themes are just a few types that the GM can work into the world when introducing the mythic rules into her campaign. These are generally compatible with any type of mythic game. Each one includes the following sections.</p>
<p><strong className="hl">Description:</strong> This gives a basic overview of the theme.</p>
<p><strong className="hl">Scope:</strong> This describes how much of an impact the mythic elements have on the campaign, indicating how those elements change the tone of the game.</p>
<p><strong className="hl">Ascension:</strong> This includes some sample ways the PCs might become mythic using this theme.</p>
<p><strong className="hl">Story:</strong> This describes the types of adventures and campaigns that work well with this mythic theme.</p>
<p><strong className="hl">Challenges:</strong> This lists some types of mythic challenges relating to this theme that the PCs will likely face.</p>
<p><strong className="hl">Ending:</strong> This describes a few ways the campaign might reach its mythic climax.</p>
<h3 id="rule-mythic_themes-the-monomyth">The Monomyth</h3>
<p>The structure of a mythic game is drawn from the concept of the "monomyth," outlined in Joseph Campbell's book, The Hero with a Thousand Faces. This pattern is found throughout countless modern and ancient mythological tales, from the Bible to The Lord of the Rings. You won't have to search hard to find examples in books and films. Game Masters are encouraged to read up on the monomyth in more detail, as well as examine other stories and media that use this pervasive narrative structure.</p>
</>};
const _eldritch_magic = {title: "Eldritch Magic", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_themes"], siblings: ["eldritch_magic","legendary_encounter","lost_inheritance","planar_might","power_of_the_gods","stolen_might"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 123</Link></p>
<p>An ancient artifact, forgotten spell, or fantastic magical event grants the PCs mythic powers. Regardless of its particular source, this power comes from the very fabric of magic itself, a power few dare to harness.</p>
<p><strong className="hl">Scope:</strong> While the scope of a campaign featuring eldritch magic can be broad, since this power comes from a particular item or event, the powers should be tied to it. Perhaps the ancients created a sacred seal to be broken if certain signs presented themselves, such as a week of a blood-red moon or three comets in the sky at the same time. In this way, the mythic rules have an impact on the entire setting, but their direct influence can be limited by the source of the power.</p>
<p><strong className="hl">Ascension:</strong> Rumors persist of books that, once read, unlock potential hidden deep within the mind and body. An ancient seer possesses these volumes and offers the heroes a chance to read one that will grant them mythic power, but only if they will defeat a creature terrorizing the city.</p>
<p>While exploring a long-forgotten valley, the PCs encounter a strange stone monument with an ancient spell carved upon it. They discover that this is a relic from a bygone age of magic, and that it grants mythic power. Unfortunately, they aren't the only ones who've found it, and now this power has been loosed upon the world.</p>
<p>Deep inside a forgotten dungeon, the PCs discover a room sealed by a series of complicated mundane and powerful arcane locks. Promises of great treasure led the PCs to this spot. As they break the seal on the door, a blast of arcane energy emanates from the door, knocking out the heroes and imbuing them with mythic powers. While the heroes are stunned, a creature bashes through the doors with such force that it breaks the hinges and escapes. When the PCs come to, a guardian spirit waits over them, imploring them to recapture the monstrosity they unleashed.</p>
<p>The PCs realize that each of them inherited a curved piece of metal inscribed with symbols in an archaic script. By placing the pieces together, they form a circle. When the circle is complete, the PCs each feel energy pulse through them that causes them to ascend.</p>
<p><strong className="hl">Story:</strong> Adventures using this theme are always tied to the source of power, either by those who wield it or those who seek to steal such power away for themselves. The PCs are drawn into this struggle and must prevent such power from falling into the wrong hands - possibly even realizing that those hands are their own.</p>
<p>Ancient artifacts and items from distant planes carry secrets and abilities rarely accessible to those living today. Interacting with such items is dangerous, and will forever change the wielder in unforeseen ways. These items find their ways into the collections of great and long-living creatures, such as dragons and liches, or are buried in the most remote areas beyond the known world. Not only will interacting with these items change a character, but the power released is a beacon for frightening entities linked into that same source.</p>
<p>Some of these items are part of a set or pieces of a larger item. Collecting the various pieces will increase the PCs' powers and give them further insight into the world of mythic creatures that surrounds them. But such items are jealously guarded, and it may cost the PCs even more than they expect to attain this greater power.</p>
<p><strong className="hl">Challenges:</strong> The PCs must face off against foes who have harnessed the same power they have, or who seek to take it from them. If the PCs' power stems from an event, perhaps they are not the only ones to gain power in this way. If their power comes from an artifact, perhaps there are other relics granting power to their enemies. In either case, the PCs must deal with foes who not only understand their power (possibly better than the PCs do), but wield it as well.</p>
<p><strong className="hl">Ending:</strong> The heroes take on an ancient mythic creature, the very one that has been placing challenges before them. It does this not to defeat the PCs, but to force them to gain more power - power it seeks to rip from them. This foe has designs upon the power that the PCs possess and wishes to either take it all for itself or remove the threat of that power from the world.</p>
</>};
const _legendary_encounter = {title: "Legendary Encounter", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_themes"], siblings: ["eldritch_magic","legendary_encounter","lost_inheritance","planar_might","power_of_the_gods","stolen_might"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 124</Link></p>
<p>After the heroes achieve a monumental task thought to be too much for them, the essence of the mythic world bows to their achievement and fills them. This could come from destroying a plane-shattering artifact, defeating a legendary monster, or surviving a deadly journey to a wondrous location.</p>
<p><strong className="hl">Scope:</strong> The scope of this campaign can be quite farranging. The experience that grants the heroes mythic powers could occur anywhere in the campaign world (though that could be merely one of many such moments happening all around the world). Events related to the experience could send the heroes to distant lands - perhaps the heroes gain their powers from destroying an evil artifact, and learn of other such artifacts hidden in dungeons around the world.</p>
<p><strong className="hl">Ascension:</strong> An NPC begs the heroes to destroy an artifact that's corrupting the land. After a deadly adventure, the PCs finally manage to destroy the object, but in doing so release a wave of energy that grants them mythic power.</p>
<p>Reports of an ancient dragon ravaging an entire valley reach the heroes' ears. When they battle the beast, they find themselves vastly outmatched, but through cunning and luck, they manage to slay the dragon. Upon its death, its blood washes over them, infusing them with mythic power.</p>
<p>While traveling overland, the heroes become lost in a wild storm. For hours, they're battered by sheets of rain, and surrounded by unnaturally thick mist that refuses to be dispersed. When the storm lifts, the heroes find themselves on the rim of an ancient, enchanted valley - one told of in many tales but few people believed to truly exist.</p>
<p><strong className="hl">Story:</strong> Any sort of adventure could appeal to parties of legendary origin. The nature of their mythic powers could inspire certain storylines, such as recovering pieces of an artifact or hunting down the source of a pack of mythic monsters. The heroes may realize that if their experience granted them power, it could do the same for others, including those with sinister or chaotic motives. The mythic power in the heroes' bodies seems attuned to other such sources of power, and the main campaign arc involves the heroes tracking down these sources and keeping them from becoming tools of evil.</p>
<p><strong className="hl">Challenges:</strong> Since many different experiences, objects, and places in the world can be sources of mythic power, mythic villains and monsters could appear frequently. If the PCs destroyed an artifact or killed an ancient beast to gain their power, others may seek revenge for that act.</p>
<p><strong className="hl">Ending:</strong> At the end of their journey, the heroes should come full circle, perhaps even returning to the place where they first gained their mythic power. They might have to face off against the villain that precipitated their journey, or maybe even the source of their power itself. In the end, they should feel like their legend has closure, even if they keep their mythic power.</p>
</>};
const _lost_inheritance = {title: "Lost Inheritance", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_themes"], siblings: ["eldritch_magic","legendary_encounter","lost_inheritance","planar_might","power_of_the_gods","stolen_might"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 124</Link></p>
<p>Mythic power comes from a lost age when mythic creatures and characters were common. That power has faded from this world, but once an age, when the time is right, mythic power returns for a short time.</p>
<p><strong className="hl">Scope:</strong> In this theme, mythic power is a rarity, held only by a few who often hide from the world and those who would seek to take it from them. To widen the scope, mythic power might be returning to the world, heralded by some grand conjunction of events.</p>
<p><strong className="hl">Ascension:</strong> A celestial event marks the return of mythic power to the world. Possibly by accident, the PCs are standing in just the right place at the time of this omen, and are imbued with such power. The PCs are not alone, however - others were also at different places of power at the same time.</p>
<p>At the conclusion of an adventure, the PCs learn that their births had been carefully arranged over the past 100 years in an attempt to recreate a powerful, mythic lineage long thought to be lost. With this discovery, they also find the means to unlocking their potential.</p>
<p>Exploring a fabled lost city, the PCs learn its inhabitants held power far beyond that of their modern cousins. The secret to this magic came from a special ritual that could only be performed once every 1,000 years, but it came at a terrible price and with a great deal of risk. The next ritual is fast approaching, presenting an opportunity for the PCs to become mythic if they choose to pursue this dangerous path.</p>
<p><strong className="hl">Story:</strong> With these adventures, mythic power itself is the story. They contain a great deal of mystery, as there are few in the world who know about mythic power and what perils come along with wielding it. The PCs travel around the world, seeking knowledge of its origins, what caused its downfall, and how it can be used. Of course, others have also learned about this power, and they intend to use it for nefarious ends.</p>
<p><strong className="hl">Challenges:</strong> The PCs aren't the only ones to gain mythic power from this source. Perhaps there are others of this bloodline, or other creatures that discover a way to awaken power within them. Most mysterious, however, are creatures from the lost age, returned to the world to take back what they see as rightfully theirs - whether that's the mythic power or the whole world.</p>
<p><strong className="hl">Ending:</strong> As events draw to a conclusion, the PCs must choose whether this power remains in the world. Keeping it for themselves means the power can be taken by other villains, and the heroes will need to keep constant vigil for the sake of their mythic nature. Or they can let this power fade away, even knowing there are other threats out there that could use their mythic talents. Alternatively, there may be no choice in the matter; the power has returned and the PCs must find a way to deal with it. In any case, the villains that seek to abuse this power must be stopped, no matter the cost.</p>
</>};
const _planar_might = {title: "Planar Might", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_themes"], siblings: ["eldritch_magic","legendary_encounter","lost_inheritance","planar_might","power_of_the_gods","stolen_might"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 126</Link></p>
<p>Upon traveling to another plane, the PCs acquire mythic power. These powers might last only as long as the PCs are on this plane, or the PCs may be forever transformed by the visit.</p>
<p><strong className="hl">Scope:</strong> This might only apply to one plane of existence, with the power fading immediately when the heroes leave and resurging the moment they return. The scope can be extended by making the campaign about a group of planes somehow mythically connected. Or the powers last beyond the visit, but fade over time, requiring return trips for the heroes so they may drink from the mythic wellspring and renew their powers.</p>
<p><strong className="hl">Ascension:</strong> Before a powerful wizard ally can complete an important ritual to save the country, a strange creature steps through a nearby mirror and steals him away. The mirror portal remains open behind it, allowing the PCs to follow. They emerge onto an unknown plane, and the physics of this place are nothing like those of home. As a result, the PCs now have access to a wide range of abilities they once considered unthinkable.</p>
<p>A messenger of the gods appears to the PCs, asking them to deliver a relic to a plane where even the gods fear to tread. It gives them each a blessing that, upon entering this fearsome plane, provides protections through ascension.</p>
<p>Found guilty of high treason for a crime they didn't commit, the PCs are sentenced by a tribunal to wander the endless planes, wearing the "collars of judgment," until they prove themselves worthy to return. They now jump from plane to plane, attempting to defeat other threats to their homeland. The collars around their necks give them access to mythic powers and transport them to their next labor when they finish their current one. Hopefully their last will be against the one who framed them.</p>
<p><strong className="hl">Story:</strong> While some planes function much like the Material Plane - in that they have gravity, breathable air, etc. - other planes have truly alien environs. Several of the latter augment those who enter to allow them to survive; this power sometimes lasts only while a visitor is on that plane, while other times it's permanent. (Some believe this augmentation occurs when latent abilities that reside in all life forms are triggered.) In other instances, special items or rituals grant these powers during travel through specific planes.</p>
<p><strong className="hl">Challenges:</strong> The planes are full of unpredictable oddities and surreal monsters. Many of these creatures are incredibly powerful without being mythic at all, making them more than a match for the PCs. Despite their power, the PCs must tread lightly in the presence of archangels and demon princes. Ultimately, they will have to face such beings, even if they start by challenging their minions and other, lesser agents.</p>
<p><strong className="hl">Ending:</strong> At the end of their journey, the heroes must ultimately face some sort of gatekeeper that keeps them from going home. This creature might literally be preventing their travel, or it might be so great a threat that it must be defeated before the heroes can return to their ordinary lives. Even if the PCs traveled to the plane accidentally, there should be some incredibly powerful force standing in the way of their return to normal life.</p>
</>};
const _power_of_the_gods = {title: "Power of the Gods", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_themes"], siblings: ["eldritch_magic","legendary_encounter","lost_inheritance","planar_might","power_of_the_gods","stolen_might"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 126</Link></p>
<p>A god grants the heroes mythic powers, either in response to deeds they have accomplished or in anticipation of deeds they have yet to perform. In this theme, mythic power is the provenance of the gods and only divine agents may wield such power.</p>
<p><strong className="hl">Scope:</strong> Since the heroes' mythic powers come from a specific deity, their activities may occur in places where the deity is popularly worshiped or challenged. The heroes could function as champions of the deity, protecting lands their god has deemed only for the righteous. They could also be emissaries, traveling to distant lands where their god is unknown. A campaign could even take place in lands where worship of the heroes' god is strictly outlawed by the ruling religion.</p>
<p>In any case, the scope is somewhat defined by the gods' wishes, for what they give they can just as easily take away. (Or perhaps they can only bestow mythic powers, and are incapable of removing them, making ascending mortals a risky proposition.)</p>
<p><strong className="hl">Ascension:</strong> The PCs are actually children of a god, the result of a pairing with a mortal. This is unknown to them until the appointed hour, when their divine heritage manifests. Using this hook, it's possible that all of the PCs are related, even if they don't realize it at first (each having been raised by a mortal surrogate parent).</p>
<p>During a vicious battle at an especially holy site, one of the heroes is slain. As her companions use <Link to="/spell/resurrection">resurrection</Link> magic to bring her back from the dead, the spell expands in a glowing aura that imbues all the heroes, including the newly risen one, with mythic powers.</p>
<p>The heroes fight bravely to defend or restore a site of worship. When the last enemy is slain and the site is reconsecrated, the heroes are filled with a sense of divine gratitude and blessed with mythic powers.</p>
<p><strong className="hl">Story:</strong> In this theme, the gods take a much more active role in the world. They may be only able to act indirectly, and need heroes like the PCs to carry out their will. Or there are too many threats for even the gods to face, so they need champions to fight on other fronts.</p>
<p>A party with several members dedicated to the same god lends itself naturally to such a story. These heroes receive occasional divine communications from their patron through dreams, omens, or visitations. While they may go on adventures unrelated to their deity, the overall arc of the campaign is guided by their faith and culminates in a battle against an enemy of their patron.</p>
<p>In a party of mixed faiths, the story could center on discovering the identity of the mysterious benefactor who gifted the PCs with mythic powers. Dreams and omens could still trigger adventures, but these are muddled and cloudy. In the end, the heroes could find their power came from one particular patron, or from an alliance of deities who have joined together against a particularly formidable villain.</p>
<p><strong className="hl">Challenges:</strong> Rival gods can imbue their own champions with power, or create mythic monsters to oppose the heroes. While not every adventure needs to contain a mythic challenge, the major villains and ultimate challenge should be mythic in nature and diametrically opposed to the PCs' patrons.</p>
<p><strong className="hl">Ending:</strong> The final stage of the journey for the heroes should center on the goals of their patron deity. A rival deity almost always opposes the goals, and will stop at nothing to see the PCs fail. The PCs might have to face off against a powerful agent of that rival or maybe even against some sort of avatar of the divine being itself. At the loftiest heights of power, the PCs might be tasked with going to the rivals' home realm and fighting the angry god directly. They might not survive such an encounter, but with the backing of their patron, they might still accomplish their goal - and their heroism may become a religious story to be told down through the ages.</p>
</>};
const _stolen_might = {title: "Stolen Might", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_themes"], siblings: ["eldritch_magic","legendary_encounter","lost_inheritance","planar_might","power_of_the_gods","stolen_might"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 127</Link></p>
<p>The PCs gain mythic power by taking it from another mythic creature, either by force, happenstance, or through some more elaborate ritual or ceremony. In this theme, the amount of mythic power is finite; to gain more, one must take it from another.</p>
<p><strong className="hl">Scope:</strong> The amount of mythic power in the world is limited, but the actual amount can vary depending on the needs of the campaign. Maybe there are many mythic beings scattered throughout the world, some secret and others overt about their mythic nature. Or there are few such people in the world, but each one is a force to be reckoned with. Regardless, there are those with power who forever crave more, while others are merely content to possess what power they have and to use it wisely. The PCs must decide how to handle their power, whether or not to seek out more, and how to deal with those who come to take theirs away.</p>
<p><strong className="hl">Ascension:</strong> After the heroes defeat a particularly powerful foe, a storm of lightning emerges from his body, washing over the PCs and granting them mythic power. They quickly learn that to gain additional tiers, they must defeat other mythic foes and harvest power from them.</p>
<p>The PCs are summoned to a lonely mountaintop where an ancient monk awaits. Before succumbing to old age, the monk grants them the mythic power that he's held for many years, entrusting them to guard it and carry on his legacy.</p>
<p>A strange messenger from a mysterious cult approaches the PCs and offers them membership. They're brought to a strange ritual and infused with mythic power stolen from a bound captive. They soon learn that the cult they have joined is in an eternal struggle with their rivals, both sides playing a centuries-long game of stealing power from the other using this ancient ritual.</p>
<p>After some chance omen, the PCs wake up with mythic power. They discover that this very power means they're now a part of a secret world, one where other mythic beings now hunt them down to kill them for what they possess. It's through a chance meeting with a friendly mythic character that the PCs understand what has befallen them.</p>
<p><strong className="hl">Story:</strong> The PCs might go on plenty of regular adventures in this theme, but every encounter they have with a mythic creature or character is fraught with peril. These rivals might seek to steal their power, or help explain how their power might be used. The PCs will have to decide if taking it is something they can morally accept. If gaining mythic power requires the death of others who possess it, the power itself becomes a sort of curse, with villains around every corner seeking to end the PCs' lives and steal their mythic spark.</p>
<p><strong className="hl">Challenges:</strong> Mythic foes will be relatively uncommon in this theme, because each successful encounter with one causes the PCs to increase in power. As they gain tiers, the PCs might discover that slaying a being of lesser tier is not enough to advance their power. Or perhaps the highest tiers are only possible to those willing to kill a great many mythic creatures, collecting all that power into one body. The PCs must constantly be vigilant for other mythic foes, both above them in power and below.</p>
<p><strong className="hl">Ending:</strong> Ultimately, the PCs will reach the 10th tier and be left with no more to gain. From this lofty perch, they must defend themselves from all mythic threats seeking to steal what they have earned. Alternatively, those who reach that height of power might find there is only one more step to take - stealing more power from a deity or other source of immense power. Or there may be a grand reward awaiting those who capture all the mythic power in the world.</p>
</>};
const _designing_encounters_ma = {title: "Designing Encounters", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], subtopics: ["rewarding_mythic_characters"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 128</Link></p>
<p>Designing a mythic encounter is a lot like designing an encounter in any other adventure. During play, the PCs will face a variety of challenges: monsters, NPCs, traps, and more. The difference is that during a mythic adventure, the challenges are far deadlier. It's important to stress to the players, through the encounters that they face, that these are dangers beyond what they might normally expect in the game. Much of this comes through the design of the encounters, which can vary greatly depending on the PCs and how you want to challenge them. In the most basic terms, the mythic rules can be used in one of two ways: to challenge normal PCs and to challenge mythic PCs.</p>
<p><strong className="hl">Encounters for Normal PCs:</strong> If the PCs aren't mythic, then these rules can be used to present challenges of an unexpected nature. Mythic creatures and villains are more powerful than their normal counterparts, making encounters significantly more dangerous. See Adjusting CR and Level below.</p>
<p>Normal PCs should be rewarded with experience points and treasure based on this adjusted CR. This means the PCs will face creatures that would normally be below them in terms of their original CRs, but whose strange abilities make them true threats. Such encounters should generally be at least challenging in relation to the PCs' Average Party Level (APL; see <Link to="/rule/designing_encounters">Table 12-1</Link>).</p>
<p>For example, a group of four 6th-level PCs is exploring an ancient crypt filled with undead. As they face a variety of normal undead foes, they also begin to discover a far greater evil dwelling within, sealed away centuries ago by a holy brotherhood. Upon breaching the final chamber, they face a pair of mythic mummies crackling with dark magic. The pair of mythic mummies has an adjusted CR of 8, making it a deadly threat to the 6th-level PCs.</p>
<p><strong className="hl">Encounters for Mythic PCs:</strong> Mythic adventurers are ready for challenges beyond those normally expected for characters of their level. (See Adjusting CR and Level below.) When designing encounters to challenge these characters, roughly one-third of the encounters should use their adjusted APL, one-third should use the characters' original APL, and the remaining should fall somewhere between those two values.</p>
<p>Of course, individual encounters can vary from these numbers as normal (such as a challenging encounter versus an easy encounter, as noted on <Link to="/rule/designing_encounters">Table 12-1</Link>). When facing a mythic foe, add half its mythic rank to its original CR to determine the foe's adjusted CR (as above).</p>
<p>For example, when designing challenges for a group of four 12th-level, 6th-tier mythic PCs, approximately one-third of the encounters they face should be CR 12, one-third should be CR 15, and the remaining encounters should be CR 13 or 14. That means some of their encounters are rather easy (allowing them to dominate foes using their mythic power), some are of average difficulty, and some truly push them to their limits. The challenging encounters should be against other mythic foes, forcing the PCs to confront enemies with similar power.</p>
<h3 id="rule-designing_encounters_ma-adjusting-cr-and-level">Adjusting CR and Level</h3>
<p>Having mythic tiers changes the effective level of the character for the purposes of determining what threats they can face and what treasures they should earn. Likewise, having mythic tiers or ranks changes the effective CR of the foes heroes must contend with.</p>
<p>To adjust a character's level, add half his tier (minimum 1) to his total character level. So a 10th-level/5th-tier character is effectively a 12th-level character for challenge and reward purposes, and a 20th-level/10th-tier character is effectively a 25th-level character for those purposes.</p>
<p>To adjust a foe's CR, add half its tier or rank (minimum 1) to its CR. So a 2nd-rank minotaur is effectively a CR 6 monster, while a 6th-tier champion pit fiend would be CR 23. For the monsters presented <Link to="/rule/mythic_monsters">here</Link>, this calculation has already been made.</p>
</>};
const _rewarding_mythic_characters = {title: "Rewarding Mythic Characters", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","designing_encounters_ma"], siblings: ["rewarding_mythic_characters"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 129</Link></p>
<p>Mythic characters should be rewarded with experience points and treasure based on the higher overall CR of the encounters they face. In general, this means mythic characters will earn experience points and treasure at a faster rate than their normal counterparts. As a result, the GM is encouraged to use the medium or even slow experience point and treasure value progressions for such characters (see <Link to="/rule/character_advancement">Table 3-1</Link> and <Link to="/rule/placing_treasure">Table 12-5</Link>). Note that mythic characters will face fewer encounters to reach their next character level, but their XP and treasure totals should still fall relatively close to those of a non-mythic character of the same level.</p>
<p>The Core Rulebook doesn't include XP rewards for encounters above CR 25 or treasure rewards for encounters above APL 20, but mythic characters might regularly face such challenges and gain such rewards. Table 4-1: High CR Experience Point Awards and Table 4-2: High CR Treasure per Encounter give you the XP and treasure rewards for encounters up to CR and APL 30.</p>
<h3 id="rule-rewarding_mythic_characters-table-4-1-high-cr-experience-point-awards">Table 4-1: High CR Experience Point Awards</h3>
<ScrollContainer id="rule-rewarding_mythic_characters--table-0"><table>
<thead>
<tr>
<th>CR</th>
<th>Total XP</th>
<th>1-3 PCs</th>
<th>4-5 PCs</th>
<th>6+ PCs</th>
</tr>
</thead>
<tbody><tr>
<td>26</td>
<td>2,457,600</td>
<td>820,000</td>
<td>614,400</td>
<td>409,600</td>
</tr>
<tr>
<td>27</td>
<td>3,276,800</td>
<td>1,092,000</td>
<td>819,200</td>
<td>546,000</td>
</tr>
<tr>
<td>28</td>
<td>4,915,200</td>
<td>1,640,000</td>
<td>1,228,800</td>
<td>819,200</td>
</tr>
<tr>
<td>29</td>
<td>6,553,600</td>
<td>2,184,000</td>
<td>1,638,400</td>
<td>1,092,000</td>
</tr>
<tr>
<td>30</td>
<td>9,830,400</td>
<td>3,280,000</td>
<td>2,457,600</td>
<td>1,638,400</td>
</tr>
</tbody></table></ScrollContainer>
<h3 id="rule-rewarding_mythic_characters-table-4-2-high-cr-treasure-per-encounter">Table 4-2: High CR Treasure per Encounter</h3>
<ScrollContainer id="rule-rewarding_mythic_characters--table-1"><table>
<thead>
<tr>
<th>CR</th>
<th>Slow</th>
<th>Medium</th>
<th>Fast</th>
</tr>
</thead>
<tbody><tr>
<td>21</td>
<td>55,000 gp</td>
<td>84,000 gp</td>
<td>125,000 gp</td>
</tr>
<tr>
<td>22</td>
<td>69,000 gp</td>
<td>104,000 gp</td>
<td>155,000 gp</td>
</tr>
<tr>
<td>23</td>
<td>85,000 gp</td>
<td>127,000 gp</td>
<td>190,000 gp</td>
</tr>
<tr>
<td>24</td>
<td>102,000 gp</td>
<td>155,000 gp</td>
<td>230,000 gp</td>
</tr>
<tr>
<td>25</td>
<td>125,000 gp</td>
<td>185,000 gp</td>
<td>275,000 gp</td>
</tr>
<tr>
<td>26</td>
<td>150,000 gp</td>
<td>220,000 gp</td>
<td>330,000 gp</td>
</tr>
<tr>
<td>27</td>
<td>175,000 gp</td>
<td>260,000 gp</td>
<td>390,000 gp</td>
</tr>
<tr>
<td>28</td>
<td>205,000 gp</td>
<td>305,000 gp</td>
<td>460,000 gp</td>
</tr>
<tr>
<td>29</td>
<td>240,000 gp</td>
<td>360,000 gp</td>
<td>540,000 gp</td>
</tr>
<tr>
<td>30</td>
<td>280,000 gp</td>
<td>420,000 gp</td>
<td>630,000 gp</td>
</tr>
</tbody></table></ScrollContainer>
</>};
const _mythic_trials = {title: "Mythic Trials", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], subtopics: ["sample_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 129</Link></p>
<p>The saga of mythic heroes is filled with wild adventures, deadly foes, and mysterious forces. For most, their journey is defined by such moments. These trials are the peaks of the story, turning points at which one wrong move or costly mistake might cause the entire quest to fail. In the game, these events denote the stages of the mythic character's journey. Think of trials as an important plot point, one that is intrinsically tied to the legend of the characters.</p>
<p>Mythic characters advance in two ways: they gain character levels by accumulating experience points, and they gain tiers by accomplishing a number of trials (see <Link to="/rule/gaining_tiers">Table 1-2: Mythic Trials per Tier</Link>). These trials are the true tales of mythic heroism, representing the culmination of an entire adventure or campaign arc in which the PCs overcome a terrifying challenge or achieve some fantastic victory. The trial can be anything the GM imagines, but it's not accomplished until some major goal is completed - be it to defeat a monster, save a town, or recover an artifact. So while an entire adventure might be a trial, it does not count toward advancement until the heroes complete it.</p>
<p>The rate at which these trials are accomplished determines how quickly the PCs gain mythic tiers. As a guideline, the PCs should face a number of trials equal to the amount needed to gain a tier in the time it takes for them to gain two character levels. This should keep the character's mythic tier roughly equal to 1/2 the character's overall level. (Of course, the GM can alter this rate to suit the campaign.) That means if the PCs attain their first mythic tier at 1st level, they should probably face only a single greater trial by the time they reach 4th level, so that they reach 2nd tier at that time. Conversely, higher-level characters that gain mythic power later in their careers might face a number of trials in quick succession to gain tiers quickly, or they might even start with multiple tiers right away to get them closer to the average. <Link to="/rule/gaining_tiers">Table 1-2</Link> lists the number of trials a character must overcome to gain a new tier, but this number is subject to GM discretion and the needs of the story.</p>
<p>A GM might instead decide that every time the PCs complete a trial, they gain a tier. In this case, such trials are far less common. Alternatively, a GM might double the number of trials needed, and in turn make them more common. Either way, the rate of tier progression shouldn't feel much different from what would normally happen.</p>
<p>When designing a trial, GMs should keep the following points in mind. Trials represent important stories in the legend of mythic characters. Unlike an anecdote about particularly nasty fight or dangerous trap, trials are lengthy tales of multiple dangerous encounters, against mythic foes and unimaginable adversity. A trial should be the culmination of an entire adventure or a short series of adventures.</p>
<p>In addition, each trial should include at least three of the elements noted in <Link to="/rule/elements_of_a_mythic_adventure">Elements of a Mythic Adventure</Link>. These elements define a trial as mythic and help the players understand that they're approaching a vital stage of their journey without directly telling them that a trial is forthcoming.</p>
</>};
const _sample_trials = {title: "Sample Trials", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","mythic_trials"], siblings: ["sample_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 130</Link></p>
<p>The following trials should give GMs ideas of the various challenges mythic characters need to face to gain tiers. Use these as is or as inspiration for designing your own. Some of these suggest a mythic origin as well, but can be reworked for other mythic characters. Note that some of these are larger in scope and might represent an entire campaign arc. At the GM's discretion, such longer events might represent several trials.</p>
<p><strong className="hl">A Noble's Mind Overthrown:</strong> A great king or emperor succumbs to a strange madness, either from some unforeseen disease or a villain's magical corruption. In the ensuing mania, the ruler declares war on followers of the major religions, hitherto great supporters of the crown and a boon to the common people. Not wanting to provoke outright war between the crown and the faiths, the mythic characters are charged by their patron to discover the cure for their monarch's besieged mind.</p>
<p><strong className="hl">Abyssal Parasite:</strong> A powerful interaction of multiple mythic spells destroyed the body of a powerful demon, but in its place created a vengeful spirit neither dead nor alive. The spirit is capable of possessing others and infusing its host with demonic powers, using this as an opportunity to gather evil allies and gain strength. A celestial being that opposes demonkind calls the upon PCs to stop the vile being. They must then track the demon spirit as it moves from victim to victim, until the heroes can eradicate the demonic shade.</p>
<p><strong className="hl">Aftermath:</strong> The kingdom has been ravaged by a terrible battle with an invading force. The king's armies suffered a pyrrhic victory - the realm is all but destroyed. The PCs must help restore the domain to its former glory by rooting out remaining enemies, tending to the suffering people, rebuilding the cities, striking deals with neighboring nations for aid, and protecting the kingdom against further attack by emboldened foes.</p>
<p><strong className="hl">First Steps:</strong> The PCs are normal adventurers who come to the aid of a strange creature beset by vicious enemies. Unfortunately, by the time the PCs fend off the attackers, the gravely wounded creature is drawing its last breaths. Just before dying, it bestows mythic power upon the heroes and entrusts them with a quest that it was not able to complete. With their new abilities, the PCs can finish the mission, avenge their fallen benefactor, and take their first steps into a larger world of challenges and foes greater than they ever knew existed.</p>
<p><strong className="hl">For Those Who Must Follow:</strong> The PCs are heroes in the days before a coming apocalypse at the hands of a dark divine or even extraterrestrial power. Unlike a campaign where the PCs must stop a cataclysm, in this trial they have no hope of averting the impending disaster. Instead, they must draw on mythic power to lay a foundation for future heroes to save the world. Their adventures will lead them to create secret repositories containing knowledge and small slivers of their own mythic power. While doing this they also attempt to form deep alliances with disparate groups the world over, laying the groundwork for the heroes that will one day rise and change the fate of a world that they themselves had not time enough to save.</p>
<p><strong className="hl">Into the Abyss:</strong> The PCs go on a quest to the Abyss, and must endure a harrowing expedition through the infinite layers of that chaotic evil realm. They're tasked to rescue an important mortal sold into demonic slavery, retrieve a soul that was condemned to the Abyss by mistake, or topple a particularly destructive demon lord. Whatever the reason, the adventurers face challenges that push their new abilities to the limit.</p>
<p><strong className="hl">Lost Souls:</strong> The souls of the dead are not reaching their final destinations, but are instead trapped in a state of waiting. The PCs must discover what is powerful enough to interfere with this cosmic process - and for what dark purpose. Worse, the denied souls are being twisted into monstrous forms, causing pockets of corruption and instability, and presenting other threats to the world. The PCs struggle to unravel the mystery and defeat the furtive villain behind it all.</p>
<p><strong className="hl">Mirror through the Multiverse:</strong> A sudden magical event, like an arcane earthquake, shreds the barrier between parallel worlds. The divine powers of each realm perceive the others as threats and seek to do away with the rival "mockeries" of their own world through their ascended champions. The PCs are selected on behalf of their world's pantheon of gods while searching out their opponents, some of whom might be eerily similar to them. GMs can offer players the choice of vanquishing their opponents or of allying with them in a joint effort to stop this cosmic bout.</p>
<p><strong className="hl">Proving Grounds of the Great Beyond:</strong> The PCs are captured and taken to a grand arena where they must fight against other legendary creatures for the amusement of powerful planar entities. Each round of the competition proves more deadly than the last, as it becomes clear that only one team will survive this tournament. If the PCs are victorious, a great boon might be bestowed upon them, so when the chance to escape presents itself, they must decide whether or not to continue.</p>
<p><strong className="hl">Redemption:</strong> Pursuing a once-strong champion of goodness like a fallen angel or an antipaladin, the PCs use mythic power not to oppose their enemy but to discover the source of his defection in the hopes of turning him back to the light. Or they must cleanse a relic that's been polluted by some festering malignancy. The corruption is so deep-seated that the PCs must journey to a distant place of renown that can be reached only by heroes wielding the strongest of mythic powers.</p>
<p><strong className="hl">Revenge Unyielding:</strong> Some legendary warrior or powerful monster returns, like a dragon or giant once imprisoned in stasis, petrified, or under an enchanted sleep. Finding its world gone and all of its family and kin perished at the hands of heroes long since past, its mind collapses into madness. The creature vows revenge on all its foes' descendants, or perhaps even the entire world, and slaughters in blind rage. The heroes must find a way to stay the avenger's madness or put the tormented soul to rest.</p>
<p><strong className="hl">The Culling Plague:</strong> A rare disease has stricken one of the great races of the world. Giants, dragons, even outsiders might be victim to this debilitating plague. The oldest members of the afflicted species beseech the adventurers to stem this horrible contagion. Such a quest could take the PCs to far-flung parts of the world (and perhaps even beyond) searching for rare ingredients to concoct a cure. Alternatively, a sickness that strikes a species spread across the spectrum of good and evil, like outsiders or dragons, might make the PCs unlikely peace brokers between angels and devils or chromatic and metallic dragonkind while trying to find the cure.</p>
<p><strong className="hl">The Giving Rain:</strong> The flensed flesh of a deity executed for unknowable crimes falls in a gory rain across the land. The areas with the highest concentration exhibit bizarre, troubling effects. The PCs, being close to one such place, gain mythic powers. Drawn to other epicenters as if pulled by the godflesh, the heroes must deal with the changes wrought by the storm. This includes putting down monsters that have likewise gained strange new abilities, hunting down masses of godflesh that are hidden deep underground or atop the highest peaks, and restoring peace to kingdoms that have gone to war over possession of these divine blessings.</p>
<p><strong className="hl">The Old Guard:</strong> The PCs inherit a grand duty from a group of aging heroes with a sacred and momentous charge. This might be guarding a rift in the multiverse, manning the prison of a dreaded lich or even an elder god, or preserving the first teachings of arcane magic or a hallowed fighting style. The aging guardians deputize the PCs and charge them with a sacred quest to find others able to wield mythic power and take over for the august veterans when their time has come, or grant the PCs a chance to become the new guardians themselves. In the latter case, the older heroes direct the PCs toward quests and accomplishments that will increase their mythic power to the levels needed to replace the retiring guardians. Perhaps the PCs don't even realize they're being vetted for this crucial role as they undergo their adventures.</p>
<p><strong className="hl">To Challenge a God:</strong> An evil deity and its minions are making a play for ultimate power in the mortal realms. Other gods, prevented from interfering in the matter by a divine compact, task the characters to oppose the usurper. The PCs must disrupt the schemes of the deity's minions and work their way up through the ranks, breaking the chain one link at a time, until they finally confront the ambitious god.</p>
<p><strong className="hl">Uniting the Armies:</strong> War rages across the land. Disparate humanoid and monstrous races fight with one another, oblivious to a rising threat that will soon endanger them all - and that might have orchestrated their conflicts in the first place to keep their armies occupied. The heroes alone learn the truth and must use their mythic powers to unite the warring groups - but doing so means facing a series of challenges of diplomacy, intrigue, and brute force. Only by banding together will the land be able to fight off their immense foe in the ultimate battle.</p>
</>};
const _mythic_boons = {title: "Mythic Boons", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 132</Link></p>
<p>Mythic boons are special rewards given for moments of dramatic achievement. Mythic PCs should repeatedly act in a heroic fashion, charging boldly into danger with confidence, and they should be rewarded for accomplishing such astonishing feats of daring, luck, and courage. Awarding mythic boons is one way for the GM to encourage the players to push their characters to their limits.</p>
<p>Granting a boon is simple: when the PCs accomplish an astounding feat of bravery, cunning, or luck, they should regain one use of their mythic power (but may not exceed their total uses). This can represent different things depending on the origin: the divine smiling upon the PCs, eldritch energy surging within, or even a character's pride made manifest as actual power.</p>
<p>When rewarding boons, the GM should reward all the PCs involved in that moment and keep these rewards balanced across the whole group. For example, if a barbarian champion charges forward and slays a powerful villain with a lucky critical hit with his axe, you might reward the barbarian, but don't neglect the rogue trickster flanking the villain with the barbarian and the bard marshal granting bonuses on the attack roll with his bardic performance as well. A character should get a boon no more than once per encounter, but the GM might waive this guideline in special circumstances.</p>
<p>Included below are example moments worthy of a boon. This is not an exhaustive list, as any situation can result in an extraordinary outcome. These should not be automatic; if a character is built to perform critical hits, he shouldn't be rewarded every time he scores three or more in one combat, but only when he does so in extreme circumstances.</p>
<p>Many of these boons require the character to perform the task against a mythic foe, but a suitably challenging normal foe might qualify as well, as determined by the GM. Unless otherwise specified, these moments must take place within the same encounter; the indestructible boon moment doesn't count if you survive two critical hits in one combat and one in the next, for instance.</p>
<p><strong className="hl">Assassinate:</strong> With just a single melee or ranged attack, the character defeats a mythic creature that has its full hit point total.</p>
<p><strong className="hl">Behind Me:</strong> The PCs defeat at least four or more creatures, but only one (or none) of the PCs takes any damage during the battle.</p>
<p><strong className="hl">Bloodless Victory:</strong> The PCs defeat a mythic foe by dealing nonlethal damage only.</p>
<p><strong className="hl">Calm Down:</strong> The character ends or prevents a combat against a mythic foe with a single skill check, most likely Diplomacy or Bluff.</p>
<p><strong className="hl">Cling to Life:</strong> The character survives a single attack that deals massive damage to her (damage equal to or greater than half her maximum hit point total, minimum 50) and exceeds the DC of the subsequent Fortitude saving throw by 5 or more.</p>
<p><strong className="hl">Close Call:</strong> The character defeats a creature that has him entangled, grappled, or swallowed whole.</p>
<p><strong className="hl">Counter Caster:</strong> The character counterspells three or more spells from a single enemy spellcaster.</p>
<p><strong className="hl">Critical Chain:</strong> Without failing any attack rolls, the character scores three critical hits in a row.</p>
<p><strong className="hl">Deadly Dance:</strong> In 1 round, the character provokes four or more attacks of opportunity, but none of them hit.</p>
<p><strong className="hl">Death's Door:</strong> The character confirms a critical hit against a mythic foe while at 0 or fewer hit points.</p>
<p><strong className="hl">Deep Breath:</strong> The character defeats a mythic foe entirely while underwater, without the aid of any spells or abilities that allow the character to breathe.</p>
<p><strong className="hl">Desperate Measures:</strong> The character starts a combat against a mythic foe without any uses of mythic power remaining (or confidence).</p>
<p><strong className="hl">Distant Crit:</strong> The character scores a critical hit using a ranged weapon against a target who is in the maximum range increment for the weapon.</p>
<p><strong className="hl">Final Gift:</strong> While at 0 hit points, the character uses a spell, item, or special ability to heal an ally instead of herself, causing her to fall unconscious and gain the dying condition.</p>
<p><strong className="hl">First to Fall:</strong> The character defeats a mythic foe at the beginning of combat, before any other creature has a chance to act.</p>
<p><strong className="hl">Indestructible:</strong> The character survives taking three critical hits.</p>
<p><strong className="hl">Maneuver Display:</strong> The character successfully performs at least four different combat maneuvers.</p>
<p><strong className="hl">Mass Obliteration:</strong> Using only one spell, the character defeats six or more creatures, ending the encounter.</p>
<p><strong className="hl">Massive Attack:</strong> The character makes a single attack against a mythic creature that deals massive damage (equal to or greater than half its total hit points, minimum 50).</p>
<p><strong className="hl">Massive Swing:</strong> The character deals damage to five or more creatures in a single round with melee or ranged attacks.</p>
<p><strong className="hl">Master Healer:</strong> Using only a single spell, item, or ability, the character heals a dying creature to full hit points.</p>
<p><strong className="hl">Mythic Challenge:</strong> In one day, the group defeats a number of mythic creatures with a combined total mythic tier equal to or greater than 3 &times; the highest mythic tier among the characters in the party.</p>
<p><strong className="hl">Outrageous Lie:</strong> Using Bluff, the character convinces a creature of a nearly impossible lie (-20 modifier to the check).</p>
<p><strong className="hl">Overkill:</strong> The character uses a catapult, ballista, or ram to deal massive damage to a mythic creature (equal to or greater than half the creature's total hit points, minimum 50).</p>
<p><strong className="hl">Performance Victory:</strong> The character uses bardic performance to inspire its allies for 8 or more rounds.</p>
<p><strong className="hl">Pinpoint:</strong> The character makes three successful attacks against a creature that has total <Link to="/rule/concealment">concealment</Link> from him.</p>
<p><strong className="hl">Push On:</strong> The group overcomes six or more encounters without resting or regaining any abilities.</p>
<p><strong className="hl">Resilient Caster:</strong> After sustaining a critical hit while casting a spell, the character succeeds at the <Link to="/rule/concentration">concentration</Link> check and defeats a foe with that spell.</p>
<p><strong className="hl">Return to Sender:</strong> The creature catches an arrow or other projectile from a ranged attack and uses it to make a successful hit on the attacker within 1 round.</p>
<p><strong className="hl">Savant:</strong> The character succeeds at a skill check with a DC of 20 or higher when he rolled a natural 5 or lower.</p>
<p><strong className="hl">School Display:</strong> The character casts at least one spell from each school of magic (not counting spells that are two or more levels below the highest level of spell he can cast).</p>
<p><strong className="hl">Shield Ally:</strong> Using path abilities, the character prevents an ally from taking any damage from an attack at least three times.</p>
<p><strong className="hl">Skill Supremacy:</strong> The character exceeds the DC of a skill check by 20 or more.</p>
<p><strong className="hl">Solo Warrior:</strong> The character defeats a mythic creature without assistance from any allies, including animal companions, cohorts, etc.</p>
<p><strong className="hl">Swift Doom:</strong> The character defeats a mythic creature with a single spell on the first round of combat, before it has a chance to act.</p>
<p><strong className="hl">Swift Victory:</strong> The group defeats an encounter in a single round.</p>
<p><strong className="hl">Tumbler:</strong> In 1 round, the character uses Acrobatics to move through the threatened areas of at least five foes without provoking any attacks of opportunity.</p>
<p><strong className="hl">Undead Bane:</strong> With a single use of channel energy, the character defeats eight or more undead creatures or four or more mythic undead.</p>
<p><strong className="hl">Unstoppable:</strong> The character suffers the effects of at least three of the following conditions at the same time while in combat with a mythic foe: blinded, confused, deafened, disabled, exhausted, frightened, nauseated, paralyzed, pinned, and stunned.</p>
<p><strong className="hl">Wild Warrior:</strong> While using wild shape or some other polymorph effect, the character defeats a mythic foe.</p>
<p><strong className="hl">Wrestler:</strong> The character reverses a grapple against a foe and pins that foe on the following turn.</p>
</>};
const _recurring_mythic_villains = {title: "Recurring Mythic Villains", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 133</Link></p>
<p>Recurring villains are a staple of fantasy fiction and with a little careful planning you can make your mythic villains memorable opponents your players to remember and talk about for years to come. With the heroes possessing extraordinary power, the villains that defy them should also possess a measure of that power. A memorable, iconic villain will bump elbows with the PCs over and over again. Such a villain builds tension - for even as the PCs foil her plans, they're kept frustrated by failing to permanently stop this fiend. Creating such nasty villains is challenging as heroes grow stronger and get better at killing off persistent foes. To ensure the mythic villain survives, make use of noncombat encounters, ensure your villain always has an escape plan, and don't be afraid to reintroduce her after the players think she's had been finished off.</p>
<p>Noncombat encounters help players develop a connection between their PCs and the villain in a way that doesn't risk the villain's life (or the PCs'). Early on, she can appear as a harmless or even helpful NPC. Or, if the PCs have already fought the villain, she can leave notes or use magic to taunt them. Various mythic powers, the Disguise skill, or even simple magic like <Link to="/spell/disguise_self">disguise self</Link>, <Link to="/spell/glibness">glibness</Link>, or <Link to="/spell/nondetection">nondetection</Link> can be used to help a villain blend in and rub elbows with the heroes all while seeming innocuous. Later, once the villain is revealed, she can work behind the scenes, using minions and other allies to accomplish her ends, all the while making it plain to the PCs that she's continuing to thwart them.</p>
<p>In a world where powerful creatures are hunting you, paranoia and the willingness to abandon plans and allies are key to survival. If you want your villain to fight the players, plan an early exit. It's okay for a villain to flee even if she might win a confrontation, as her plans are a long game and require that she survive to see them through. There are many spells, mythic powers, and class abilities that give the villain the ability to get away in a hurry. She should use more mundane escape methods when possible, concealing her iconic escapes as much as possible so they're more difficult for the PCs to counter.</p>
<p>Should the villain be killed, don't be afraid to have her revisit your campaign for a little posthumous mockery and mayhem. There are many ways to reintroduce a dead villain - sometimes it's as simple as having a minion cast <Link to="/spell/raise_dead">raise dead</Link> or <Link to="/spell/resurrection">resurrection</Link>, but there are other, more sophisticated options. You can introduce a new recurring villain who tracks down one of the PCs' dead foes and brings him to some semblance of life in the form of an undead minion or possessed item, or who uses <Link to="/spell/speak_with_dead">speak with dead</Link> to learn the deceased foe's secrets.</p>
</>};
const _mythic_flaws = {title: "Mythic Flaws", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 134</Link></p>
<p>Mythic heroes, for all their might, are still people with troubles and flaws. Many such legendary beings have equally legendary flaws that are ultimately their undoing. Because of the heroes' great power, these failings and weaknesses are also often dramatic, and if their enemies learn of these flaws, they will seek to exploit them.</p>
<p>The following mythic flaws are optional rules the GM may want to include in a mythic campaign in order to reflect heroes of old. They force characters to suffer a particular ailment in certain situations, one that they can't mitigate or work off over time - a flaw truly a part of their mythic nature.</p>
<p>Flaws don't provide great benefits to the characters - including them is purely for dramatic purposes, not to create an optimal character. The GM should carefully weigh whether or not to include them in the game, and decide if their addition is a benefit to the story as a whole and (more importantly) something the players will enjoy playing.</p>
<p>If you decide to include mythic flaws in the game, they are gained at the same time the character gains mythic power, during the moment of ascension. You can select these flaws yourself, making them an aspect of the theme used to grant the PCs mythic power, or you can allow the PCs to select them, integrating the flaws into their backstories. The following mythic flaws are examples of the types of flaws you could include in your game.</p>
<p><strong className="hl">Dependency:</strong> There is only one food or drink that can nourish your hero, and without it your powers fade. Select one specific type of food or drink (other than water). If you don't ingest that food or drink at least once per day, you begin to lose your mythic powers. After the first day of absence, you can no longer regain uses of mythic power. After the second day, you lose all the powers and abilities granted by your mythic path. After the third day, you lose all of your mythic abilities, with the exception of ability score increases, bonus hit points, and bonus mythic feats. These powers and abilities are immediately restored as soon as you consume that food or drink.</p>
<p><strong className="hl">Elemental Vulnerability:</strong> One element above all others has an adverse effect on your power and is capable of harming you like no other. Select either acid, cold, electricity, or fire. You take double the amount of damage whenever that damage is of the selected type. You never benefit from resistance or immunity to that element. When an effect of that type is used against you, it is always treated as though it's from a mythic source.</p>
<p><strong className="hl">Furious Rage:</strong> Your rage is a beast, one that you can barely control. Whenever you are hit by a critical hit or demoralized by the Intimidate skill, you go into an uncontrollable rage. This functions like the <Link to="/class/barbarian">barbarian's</Link> rage class feature, but you don't gain a bonus to your Strength or Constitution score (even if you have the rage class feature). This limits the actions you can perform and gives you a -2 penalty to Armor Class. The rage lasts for a number of rounds equal to 1d4 plus your mythic tier, but you aren't fatigued after this duration expires. If you have the rage class feature, this does not count toward your uses of that feature. If you are raging when this flaw is triggered, that rage immediately ends and this effect begins.</p>
<p><strong className="hl">Hubris:</strong> You are first, best, and above all others. Your power is unrivaled and you know it. You receive a +4 morale bonus on saving throws against fear. Whenever you succeed at a saving throw against an effect that would have caused you to gain the shaken, frightened, or panicked condition, you instead gain the staggered condition for a duration equal to the duration of the effect that you saved against, as you spend part of each round boasting about your prowess. If you instead fail a saving throw against such an effect, that effect's duration is doubled as you're also confronted with doubt or shame.</p>
<p><strong className="hl">Material Weakness:</strong> There is one material that can penetrate even your toughest defenses. Select cold iron, silver, or wood. Weapons made primarily from that material automatically confirm all critical hits against you and the critical multiplier is increased by 1 (to a maximum of &times;4). If you have damage reduction, weapons made primarily of that type always bypass that reduction.</p>
<p><strong className="hl">Mercurial Mind:</strong> The power that you wield speaks to you, and it befuddles your mind at critical moments. Whenever you're hit by a critical hit or fail a saving throw against a mind-affecting spell or special ability, you also gain the confused condition for 1d4 rounds.</p>
<p><strong className="hl">School Aversion:</strong> Despite your power, there is one type of magic that is foretold to be your undoing. Those that wield it are of great danger to you. Select one school of magic (except divination). Whenever you attempt a saving throw against a spell or effect of that school, you take a -4 penalty on the saving throw. The effects of such spells (if harmful) last twice as long if you fail the saving throw. In addition, all spells and effects of that school used against you are always treated as though they're from a mythic source. You also may not benefit from spells and effects from the selected school, subject to GM discretion.</p>
<p><strong className="hl">Weapon Weakness:</strong> The prophecies say that one weapon will be your doom. Select one group of weapons from the list of fighter weapons. Weapons from the selected group gain a +4 bonus on attack and damage rolls against you. If a weapon from the selected group scores a critical hit against you, the critical multiplier is increased by 1 (to a maximum of &times;4). If you have damage reduction, weapons from that group always bypass that reduction.</p>
</>};
const _ideas_for_mythic_adventures = {title: "Ideas for Mythic Adventures", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], subtopics: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 135</Link></p>
<p>Creating an adventure that feels mythic can be a daunting task, as there are a lot of factors to consider. The following ideas give you something to work with when designing your campaign. Each idea includes a basic synopsis of the plot, a list of some of the challenges the heroes could face, a look at the primary adversary, and ideas for further adventures. Some of these ideas imply the heroes' mythic origin, but they can easily be tailored for PCs who have already gone on other mythic adventures.</p>
<h3 id="rule-ideas_for_mythic_adventures-moments-of-powerlessness">Moments of Powerlessness</h3>
<p>Many stories in novels, comic books, television shows, and movies involve powerful characters losing their abilities for a short time. It's tempting for many GMs to make that a part of a mythic campaign. While you can certainly use such a plot device in your game, the loss of power must be handled carefully to avoid turning an otherwise fun string of adventures into something no one wants to play anymore. Here are a few tips to make this idea work in a fun way.</p>
<p>To start with, this is only a good option when the characters are in the middle tiers (between 4th and 7th tier). If the heroes are of a lower tier, they haven't used their mythic power enough to make the powerlessness storyline interesting. If they're of a higher tier, the gulf between their mythic story and the story being told now is so great that it may break the flow of the story.</p>
<p>Powerlessness arcs should last no more than a couple sessions, lest the temporary loss of power start to seem like a permanent disability.</p>
<p>Causes of the PCs' powerlessness need to be explainable- and either the characters know about it beforehand or someone informs them of the cause after they've lost their powers. It could be an event that comes to pass, like a lunar eclipse or a great volcano's eruption disrupting the flow of power in the world. Or a foe might enact a ritual to nullify the heroes' power. The PCs might even be responsible for their own loss of power, especially if the divine being who granted the powers doesn't approve of their recent activities.</p>
<p>Solutions to the PCs' plight should make sense from a story perspective. Events pass, reinstating the PCs' mythic power (in which case, the PCs need merely to wait, and possibly fight to survive until then). The foe's rituals are undone by the temporarily normal PCs. Or penance can be granted as the PCs show that they're still worthy.</p>
<p>Drama happens between the cause and solution: foes that should have been easy before become challenges again, and those the heroes have angered can now retaliate, whether they are monstrous foes or slighted townsfolk. The rewards acquired during this time should reflect the difficulty of the challenges the PCs face.</p>
</>};
const _eternal_gaze = {title: "Eternal Gaze", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","ideas_for_mythic_adventures"], siblings: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 135</Link></p>
<p>Not too far from the city is a famous holy site dedicated to a powerful deity. Pilgrims constantly trek to the site to receive the god's blessing, but recently those pilgrims have been found turned to stone along the side of the road. The local clergy is deeply concerned, both for their parishioners' lives and for the sanctity of the site.</p>
<p><strong className="hl">Challenges:</strong> The souls of the petrified pilgrims hover around their bodies. Frightened and confused, the spirits (manifesting as ghosts, spectres, or even will-o'-wisps) attack anyone who comes near. Destroying the spirits doesn't kill them, but drives them back into their bodies to lie quiescent.</p>
<p>The holy site was corrupted by cultists of an enemy to the deity. This place has always been dangerous to approach, seated atop a high peak reaching up to the heavens, but now some of the paths have been destroyed, forcing the heroes to take a far more perilous route to reach the summit.</p>
<p><strong className="hl">Adversary:</strong> The cultists are led by a mythic medusa, once a devotee of this deity before being cursed and tortured into serving the rival power. The PCs are being used as pawns in this ancient struggle - but for the good of the pilgrims, they must defeat this menace and her cultists.</p>
<p><strong className="hl">Further Adventures:</strong> Returning the pilgrims to life might be a difficult task, requiring the PCs to venture to faraway lands to recover the ingredients necessary to undo the petrification. The cult might seek revenge for ruining their plans. Or the church might ask the PCs to seek out and destroy the cult once and for all.</p>
</>};
const _falling_stars = {title: "Falling Stars", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","ideas_for_mythic_adventures"], siblings: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 135</Link></p>
<p>A town has had a secretive mythic protector - a mythic phoenix - watching over it for the last few decades and keeping it from harm. When an ancient red dragon woke from its slumber and went on a rampage, this protector had no choice but to act. The phoenix soared into the sky to meet the challenge, but in the ensuing battle, both were left crippled, falling back to earth. While the dragon was wounded and forced to flee back to its lair, the phoenix had the very fires of its being corrupted by the evil wyrm. Now it stalks the land, burning everything it its wake, mad with pain, its mind clouded by the dragon's magic.</p>
<p><strong className="hl">Challenges:</strong> During the battle up above the town, the phoenix's tears rain down on the PCs, granting them mythic power and imbuing them each with a piece of its pure spirit. In the coming days, as the corrupted phoenix sets huge fires all around the realm, the PCs realize they must find a way to heal the creature, or at the very least put it out of its misery.</p>
<p>They must travel to its secret home to uncover all they can about the phoenix, all the while battling fires, protecting the community, and dealing with various monsters imbued with the phoenix's corrupted essence. Once they uncover the guardian's true nature, they must find a way to track it down and heal it, or put an end to it.</p>
<p><strong className="hl">Adversary:</strong> The mythic phoenix is their foe, although not a traditional one. The PCs might wish to save it by purging the evil that has corrupted its fire. In doing so, they must find a way to approach and cure it without being destroyed. Or they see that the phoenix is too far gone, and choose instead to end it and take up its mantle of protector (and hope that their mythic powers remain after the phoenix is dead).</p>
<p><strong className="hl">Further Adventures:</strong> The evil dragon is still out there, healing from its own wounds and biding its time to attack again. If the heroes heal the phoenix, it tells them about the dragon, and gives them information to help defeat it. The phoenix might reveal that the dragon has been its rival for countless years, and that they need to acquire some sort of legendary weapon if they ever hope to finally defeat it.</p>
<p>On the other hand, if the PCs do kill the phoenix, they could very well meet it again after its rebirth. Whether it will be grateful to the PCs for releasing it or angry at them is anyone's guess.</p>
</>};
const _for_love_of_sport = {title: "For Love of Sport", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","ideas_for_mythic_adventures"], siblings: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 137</Link></p>
<p>What was to be a joyous occasion, the naming ceremony for the king and queen's newborn child, quickly turned to a scene of horror. The doors to the grand chamber opened and an old woman playing an ancient silver pipe entered. The attendees froze in place, unable to resist the piper's tune. As she made her way to the throne, the shadows of the king and queen rose up and seized the newborn royal, carrying the prince out through the doors with the piper following the procession. Left behind was a note instructing the kingdom to send its finest champions to the great arena in the pit of the world "and if they survive our gladiator games, so will your kingdom."</p>
<p><strong className="hl">Challenges:</strong> The PCs are called upon to venture to the arena and return the missing prince by any means necessary. Upon arriving, they realize that the arena is run by incredibly powerful devils and that the only way to succeed is to enter the games. Mythic creatures are perfect for these contests. Manticores, giants, hydras - nothing is out of reach of the organizers. The ring reforms itself for each match, reflecting the normal environs of the creature the heroes are pitted against. For one match, the environment might be a swamp, the perfect home for a hydra. For the next match, it might be a graveyard, full of fresh bodies for a talented necromancer. Another match might fill the ring with shifting sands, perfect for a mummy intent on seeking revenge against the living.</p>
<p>There's more than one way to win, however. If the heroes convince the other contestants to band together, it's possible they could overthrow the devils, rescue the captured prince, and return home.</p>
<p><strong className="hl">Adversary:</strong> A powerful group of devils has organized these games, ostensibly to pass the time torturing mortals by forcing them to fight for the fiends' amusement. The devils, however, have a secret agenda. Powerful auguries have told them that the heroes will be a great threat to their kind and they kidnapped the prince to lure them here. They have no actual care for the prince or his kingdom, hoping instead only to slay the heroes before they can become a threat. While the PCs may never fight the devils directly, winning in the arena ruins the fiends' plans.</p>
<p><strong className="hl">Further Adventures:</strong> Some of the devils don't appreciate watching as their prized possessions lose in the ring. They may seek revenge against the heroes at a later date, or attempt to capture them for a repeat performance. There's still the matter of the heroes and their destiny, and it may turn out that luring them to the arena is what sets them on the course to defeating the devils.</p>
</>};
const _legacy_of_earth = {title: "Legacy of Earth", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","ideas_for_mythic_adventures"], siblings: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 137</Link></p>
<p>For centuries, a stretch of fertile land has been tended by several small settlements of halfling farmers. These halflings have developed a mystical bond with the land, creating a birthright of governance they pass down from generation to generation. Just recently, this bond was rudely severed by forces unknown. The land blighted, the crops withered, and the fields fell fallow.</p>
<p><strong className="hl">Challenges:</strong> To make matters worse, vicious carnivorous plants have sprung up in the once verdant fields. Aggressive mythic plant creatures wander the area in droves, and a yellow musk creeper spawns unusually powerful and relentless zombies. The halflings beg the heroes to find the root of the problem and restore the natural balance.</p>
<p><strong className="hl">Adversary:</strong> The destructive plants are being orchestrated by an evil mythic druid. The druid lives in a series of underground tunnels reinforced by giant, slimy roots. Dire rats and badgers, bat swarms, and venomous snake swarms could all guard the druid. Once confronted, the druid turns out to be an evil fey creature - a <Link to="/monster/forlarren">forlarren</Link>. Destroying it isn't enough to cleanse the land, though. The tunnels may stretch even deeper, leading to a strange cavern lair housing a terrible threat: a band of myceloids worshiping a mythic myceloid leader, or even worse, a sard. Destroying these toxic creatures returns the birthright of the land back to the halflings.</p>
<p><strong className="hl">Further Adventures:</strong> As they finish the last of the evil creatures, the heroes gain the ability to create the type of mystical bond that joins the halflings with the land. They can teach this secret to others and may even consider it their duty to pass on this knowledge to farming communities in difficult areas. Evidence in the underground cavern may also point to more of these evil colonies in other parts of the world.</p>
</>};
const _the_nascent_sphere = {title: "The Nascent Sphere", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","ideas_for_mythic_adventures"], siblings: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 138</Link></p>
<p>The heroes come upon a portion of the world left unmade. Whether an oversight of the creator, natural forces of the world, or unique arcane phenomena, this zone is a roiling mass of primeval matter that proves dangerous. Violent creatures of chaos drift in the mutable depths, and other powerful individuals with less noble intentions seek to control what sages term the Nascent Sphere. The heroes must learn to master and shape the primeval matter while keeping ill-meaning forces from encroaching. If the heroes lose control of the Nascent Sphere, a mythic villain may step forward to create a literal hell on the face of the world.</p>
<p><strong className="hl">Challenges:</strong> The Nascent Sphere is a place of pure chaos and creation. Its mythic denizens include chaos beasts with the <Link to="/rule/mythic_simple_templates">savage template</Link>, howlers, and elementals. A community of proteans, led by a powerful keketar, live within the Nascent Sphere and claim it as their territory, but aren't immediately hostile to the heroes. The proteans are also not strong enough to defend the Nascent Sphere against evil attackers, including a band of vicious demodands. The arrival of a powerful azata emissary, perhaps a brijidine, complicates matters when she levies as much suspicion on the heroes as she does on the demodands.</p>
<p><strong className="hl">Adversary:</strong> If the heroes can navigate the dangers of the Nascent Sphere, defeat the demodands, and either destroy or gain the aid of the proteans and the azata, they may finally reach the heart of the Nascent Sphere. There they find the source of the Nascent Sphere's creative forces and also its final guardian - a mythic <Link to="/monster/hekatonkheires">hekatonkheires titan</Link>, exiled to the mortal world long ago and nearly able to free itself.</p>
<p><strong className="hl">Further Adventures:</strong> Once the heroes choose a form for the Nascent Sphere, it permanently assumes that shape. However, the thwarted demodands believe they can reverse the process and turn the entire area into seething chaos. Demodand assassins lurk in the shadows, ready to strike when the heroes least suspect it. Archons visit from Heaven, believing that the heroes' new home holds the key to bringing order to chaos, and may be a weapon against the legions of the Abyss. The archons are insistent in their studies and suspicious of any reluctance on the heroes' part to house their divine visitors. Peasants and mercenaries flock to the heroes' new home, looking for land and work, and if the heroes take on citizens, they may find themselves suddenly rulers of a nation and unwittingly infringing on sovereign borders. (See <Link to="/rule/kingdoms_and_war">Kingdoms and War</Link> for more on kingdom building.)</p>
</>};
const _perilous_peaks = {title: "Perilous Peaks", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","ideas_for_mythic_adventures"], siblings: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 138</Link></p>
<p>An ancient civilization once dominated a valley, but its citizens have since degenerated into savagery. Still, vestiges of the civilization remain. Rumors reach the heroes that vast treasures and ancient magic reside on three mountain peaks surrounding the valley.</p>
<p><strong className="hl">Challenges:</strong> The modern descendants of the civilization remain in the area, but they are brutal and xenophobic. These antagonists could be athachs, hill giants, or lamia. They roam in packs on the lower mountain reaches, attacking intruders on sight, and craft pit traps and falling-rock traps. The upper reaches of the mountains are home to giant eagles, mythic leucrottas, mythic rocs, and yrthaks.</p>
<p>The peak of each mountain holds a different challenge. One peak holds the lair of a mythic crag linnorm. Among its treasure is a golden crown of the ancient civilization. A second peak holds a deep cavern, where a fearsome mythic neothelid dwells. Its treasure includes a heavy tome written in an ancient language containing the collected wisdom of long-ago rulers who lived through difficult challenges and recorded their thoughts and decisions. When the heroes descend from the second peak, they may encounter the bulk of the valley's inhabitants, led by a ferocious barbarian with guardian tiers. The third peak is clouded in perpetual storms and home to a mythic thunderbird. Once the thunderbird is slain, the clouds clear to reveal that the top of the mountain bears a carved stone throne.</p>
<p><strong className="hl">Adversary:</strong> The true threat here is the degenerate race that might be returned to greatness if only the PCs can convince them to leave their barbaric ways behind. If the heroes can get the leader up to the stone throne, and sit him there with the book on his lap and the crown on his head, a spark of enlightenment lights within him and all his people. The heroes have started the race on a path back to greatness. Accomplishing this might require them to defeat the leader in single combat, or perhaps even the leader and his personal guard.</p>
<p><strong className="hl">Further Adventures:</strong> If the heroes destroyed all the valley dwellers before uncovering the secret of the three peaks, they may go in search of other members of the race to sit upon the throne. If the heroes restored the civilization, they become valuable allies who may provide further adventuring opportunities.</p>
</>};
const _unexpected_travels = {title: "Unexpected Travels", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","ideas_for_mythic_adventures"], siblings: ["eternal_gaze","falling_stars","for_love_of_sport","legacy_of_earth","the_nascent_sphere","perilous_peaks","unexpected_travels"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 139</Link></p>
<p>After spending the night in a hollow, the heroes waken to a feeling of unease. The trees appear to have moved during the night, the road is missing, and the hill giant that just wandered into camp seems to think the heroes are creatures from childhood tales. Here, humans, dwarves, elves, halflings, and all the other common races are all thought to have been extinguished from the land long ago. The PCs also realize that they have newfound powers in this strange land. Little did they know that they camped near a mystical artifact that transported them to this new world due to unknown conditions that just happened to be right.</p>
<p><strong className="hl">Challenges:</strong> To get back, the group must either locate a specific artifact - the twin of the one that transported them in the first place - or find another way to create a portal back. Many of the denizens tell the PCs about a wise woman who might be able to show them a way they could return, but lament that the queen captured her long ago.</p>
<p>Survival in a land where the heroes are considered to be legendary, extinct creatures presents interesting opportunities for interaction. Groups might seek a favor or two before providing much needed information to the heroes. Normally hostile groups might worship the newcomers. Others that would have called them allies back home might instead view them as a threat, especially since the information and insights the newcomers bring threaten the balance of power and the land's fragile peace.</p>
<p>If the heroes make their way to the queen's gigantic fortress, they find a new challenge before them, as every inhabitant is over twice their size. The queen's familiar, an enormous black cat, becomes a truly terrifying beast as it plays with new prey.</p>
<p><strong className="hl">Adversary:</strong> For the PCs to rescue the wise woman, they must defeat the queen (who could be based on a type of mythic giant). For her part, she does not necessarily want the PCs dead right away, but instead wants to learn more about their world so that she can expand her domain.</p>
<p><strong className="hl">Further Adventures:</strong> Other creatures might seek out the heroes' home world now that they know it exists. If the PCs don't kill the queen in her world, she may seek revenge in theirs. The PCs might learn that the queen sent the artifacts to other worlds and that she has many other captives who need the PCs' help. Perhaps the mythic power even remains when the PCs return home, only to discover their returning has awakened long-dormant mythic power across their world, unleashing many perils.</p>
</>};
const _founts_of_mythic_power = {hasJL:true,title: "Founts of Mythic Power", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], subtopics: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><div className="jumpList" id="rule-founts_of_mythic_power-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="rule-founts_of_mythic_power-claiming-mythic-power">Claiming Mythic Power</InnerLink></li></ul></div><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 5</Link></p>
<p>Throughout a character's career, she must overcome many obstacles before she can hope to gain mythic power. Those adventurers destined for greatness or who know how to steal mythic power from those greater than themselves, however, may find sites in the world that can grant them such powers. These metaphorical founts of mythic power might or might not inherently grant a character a mythic tier or precipitate a moment of ascension, but they unlock within mythic characters new, thematic path abilities whenever they can choose new character options.</p>
<p>This section presents six such founts, spread throughout the Inner Sea region. A single fount could serve as the centerpiece of a mythic campaign, or a party of mythic characters could travel the world in search of more and more sources of power. The six founts are as the following.</p>
<blockquote>
<p><strong className="hl">The Cenotaph:</strong> The burial place of the Runelord of Gluttony, this mausoleum holds within it the secrets of mythic necromancy.</p>
<p><strong className="hl">Doorway to the Red Star:</strong> Deep in the jungles of the Mwangi Expanse stands this enigmatic relic - a portal to the red planet of <Link to="/rule/akiton">Akiton</Link>.</p>
<p><strong className="hl">The Mana Wells:</strong> These focal points of the wild magic of the Mana Wastes act as cisterns for the potent and unpredictable energy that suffuses the region.</p>
<p><strong className="hl">The Mordant Spire:</strong> The isolationist elves of the Mordant Spire stand watch over the ruins of Azlant, ensuring none of the secrets destroyed at Earthfall make it into the hands of modern humans, all the while absorbing the power of a dead god in whose remains they live.</p>
<p><strong className="hl">Star Towers:</strong> Manifested to pin together a tearing world, the Star Towers still resonate with unfathomable magic. Occupied by mighty wardens, the remaining towers keep <Link to="/faith/rovagug">Rovagug</Link> from being released - just barely.</p>
<p><strong className="hl">The Starstone:</strong> Perhaps the most famous source of mythic power in the Inner Sea region, the <em>Starstone</em> has brought about the ascension of four mortals to godhood. By reaching the stone and petitioning to the gods, mortals can gain the favor of the existing pantheon and claim a place among the gods as they advance along their mythic paths.</p>
</blockquote>
<h3 id="rule-founts_of_mythic_power-claiming-mythic-power" data-hash-target>Claiming Mythic Power</h3>
<p>Each of these mythic sources presents a number of ways a character can draw upon the raw mythic energy inherent to the site, whether it's the blessing of a deity, unfettered magical energy or the influence of powerful intelligences from other planets. One or two methods of claiming mythic power are presented for each location, and GMs are encouraged to expand upon the flavor of the sources to create other paths to power that fit their specific campaigns.</p>
<p>Bear in mind that claiming mythic power and overcoming a mythic trial aren't necessarily the same thing. <Link to="/rule/mythic_trials">Mythic trials</Link>, as always, should meet the needs of the story the Game Master is telling, and the methods of claiming mythic power presented in the following sections should grant players a new mythic tier only if this makes sense in the campaign's narrative. It's entirely possible for the player characters to attain access to some of the unique mythic powers presented here along the way to completing a mythic trial, and only discover the new mythic resources available to them when they next gain a tier and can select a new path ability.</p>
</>};
const _the_cenotaph = {title: "Founts of Mythic Power", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","founts_of_mythic_power"], siblings: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 6</Link></p>
<p>The Cenotaph is an immense column of unmarked black stone rising from a cliff near the border between Ustalav and the Hold of Belkzen. Its 50-foot-high doors have stood sealed since the time of <Link to="/monster/the_whispering_tyrant">the Whispering Tyrant</Link>, who at the peak of his reign marched entire legions of his troops into its gates in case of future need. When he was defeated at the hands of the Shining Crusade, the gates swung shut and remain so to this day. The legions still lie in wait within.</p>
<p>The Cenotaph attracted the Whispering Tyrant's attention when he was still the mortal wizard-king Tar-Baphon, for the ambitious warlord had heard of the ancient monolith and its connection to a mighty wizard lost to time. The Cenotaph's creator was none other than Zutha, the terrible Runelord of Gluttony, master of the Thassilonian realm of Gastash and the greatest necromancer to grace Golarion's surface until Tar-Baphon himself. When Zutha went into hibernation just prior to Earthfall, he buried himself deep in the earth beneath the Cenotaph, where he is believed to still slumber today. Whatever the runelord's fate, his power remains potent in the seamless stone above him.</p>
<p>The entrance to the Cenotaph is a set of noqual doors at the end of a precarious bridge. The room within is tall and featureless, a massive hall stretching hundreds of feet from floor to ceiling, and containing no stairways that ascend its heights, no decorations, and no balconies or additional stories. Halfway up the tower's height is another set of noqual doors accessible only from the outside. These doors don't open into the Cenotaph, but rather directly to the Negative Energy Plane. The Cenotaph was constructed on this location and to its final height specifically to allow access to a naturally occurring extraplanar gateway, and this portal served both Zutha and the Whispering Tyrant well in their necromantic endeavors. The negative energy that escapes this portal is channeled into the very walls of the Cenotaph, and all creatures of the undead type or with negative energy affinity gain fast healing 5 while within the mausoleum and its underground dungeons (creatures that already have fast healing 5 or higher receive no additional benefit).</p>
<p>The true scope of the site isn't immediately visible even to those who make it inside the Cenotaph. In the center of the central chamber, a shaft descends into the dungeon below. Beneath the Cenotaph Zutha's body lies, and his greatest sources of power can be found there, amid a sprawling complex of dungeon chambers reaching down into the bowels of the earth. The guardians and inhabitants of this complex, remnants of Zutha's servants from before Earthfall, are far older even than Tar-Baphon's armies.</p>
<h3 id="rule-the_cenotaph-claiming-mythic-power">Claiming Mythic Power</h3>
<p>The process of acquiring mythic power at the Cenotaph can be undertaken in many ways, but the two most common are to venture into the Negative Energy Plane via the mausoleum's upper doors, and to reach the site of Zutha's resting corpse in the depths of the dungeon below. How Tar-Baphon first ascended to mythic power remains unknown, but he did so within the doors of the Cenotaph, so most hypothesize it was via the second method or another that remains unknown to this day. Characters who claim mythic power at the Cenotaph can select from the following mythic path abilities when they gain new mythic tiers.</p>
<ul>
<li><Link to="/mythic/necromantic_mastery">Necromantic Mastery</Link> (archmage)</li>
<li><Link to="/mythic/mind_to_mindlessness">Mind to Mindlessness</Link> (hierophant)</li>
<li><Link to="/mythic/defy_death">Defy Death</Link> (universal)</li>
</ul>
</>};
const _doorway_to_the_red_star = {title: "Doorway to the Red Star", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","founts_of_mythic_power"], siblings: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 8</Link></p>
<p>Millennia ago, long before the rise of <Link to="/monster/old_mage_jatembe">Old-Mage Jatembe</Link> and the founding of the Magaambya, the inhabitants of the planet <Link to="/rule/akiton">Akiton</Link> set a powerful artifact within the deepest jungles of the Mwangi Expanse. The highly intelligent mystics known as the <Link to="/monster/contemplative">Contemplatives</Link> of Ashok magically transmuted raw stone from their red planet into a ring that would maintain a link to Akiton across cosmic distances. The resulting relic is both a beacon and a transmitter, allowing the Contemplatives to share the thoughts of those they encounter through it and, they hope, lead the people of Golarion toward a path of enlightenment. Unknown to most, the Doorway to the Red Star is also an interplanetary doorway - one long sealed but prone to open again at any time, either because of its own erratic fluctuations or because those who have spent time near the artifact develop enough of an affinity for its potent magic to open it. The portal only rarely transports physical material from planet to planet, but when active allows magic of all sorts to travel the great distance.</p>
<p>The path of wisdom is not without risk, and many who seek to solve the mystery of the Doorway to the Red Star have found instead madness and despair, some forsaking their humanity entirely in pursuit of some mad misinterpretation of the half-heard whisperings of the Contemplatives. The most notorious were the nihilistic cultists known as the Throat-of-Nothingness and the sorcerer called the King of Biting Ants. The Throat-of-Nothingness sowed chaos throughout the region for nearly 200 years before bringing about their own demise when they adopted the belief that procreation was counterproductive. The King of Biting Ants, on the other hand, was defeated only with the intervention of Old-Mage Jatembe and his Ten Magic Warriors. After the great battle between the King and Jatembe destroyed much of the three cathedrals surrounding the Doorway to the Red Star, few came in search of the portal any longer, both out of fear that they could be tainted as the cultists were, and out of respect for the will of Jatembe, who would not claim the portal's power as his own.</p>
<p>For their part, the Contemplatives gave up on regular contact with Golarion, deeming its natives unready for their message of enlightenment. In later years, the crackling static of their telepathic relays and the flickering teleportation transit device have only rarely flared to life, but the potential for its permanent reactivation still draws adventurers to the jungle ruin who seek to fathom the artifact's mysterious purpose.</p>
<h3 id="rule-doorway_to_the_red_star-claiming-mythic-power">Claiming Mythic Power</h3>
<p>Those who attain mythic power from this source do so by spending significant amounts of time in close proximity to the Doorway to the Red Star itself and becoming attuned to its mysterious, alien powers. Attunement requires varying amounts of time - a lifetime for some, less than a month for others. Repeated contact is key, but some become attuned to it unconsciously over decades. A mythic character who attunes herself to the artifact can select from the following mythic path abilities when she gains a new mythic tier.</p>
<ul>
<li><Link to="/mythic/akitonian_physiology">Akitonian Physiology</Link> (universal)</li>
<li><Link to="/mythic/telepathic_mindlink">Telepathic Mindlink</Link> (universal)</li>
<li><Link to="/mythic/waters_of_contemplation">Waters of Contemplation</Link> (universal)</li>
</ul>
</>};
const _the_mana_wells = {title: "The Mana Wells", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","founts_of_mythic_power"], siblings: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 10</Link></p>
<p>A thousand years of war between the immortal wizard-kings Geb and Nex left the border between their kingdoms a shattered ruin. Yet their battles did more than scar the land - they shattered magic itself. In what is now known as the Mana Wastes, magic may fail entirely, surge beyond the intentions of its wielder, or produce erratic and unintended effects. The western Mana Wastes remain dead to magic more than 4,000 years later, safe from the ravages of <Link to="/rule/primal_magic">primal magic</Link>. But in the Spellscar Desert of the eastern wastes, eldritch storms and eddies of primal magic scour the land. This uncontrolled magic warps the inhabitants of the desert, giving rise to wasteland mutants and other monstrosities.</p>
<p>The mana wells lie in caverns beneath the Spellscar Desert. The <Link to="/template/mana_wastes_mutant">Mana Wastes mutants</Link> know the locations of a few, and prostrate themselves before the wells' unbridled power as if worshiping gods. Some tribes even bring their young not yet warped by the wastes to the wells to have their true natures awakened. These mana wells can be located by studying the storms of the Mana Wastes. Though such repeat observations are hazardous in the extreme, searchers can identify the locations most prone to magical eruptions, which often signal that a mana well lies below. These eruptions blast energy through the rock above the mana well and into the surrounding tunnels, causing surges of primal magic below and raging magical storms in the lands above. Such eruptions release considerable magical energy, but usually cause no physical harm to the well, its cavern, or any occupants there. When brimming with magical potential, mana wells are coruscating pools of energy - auroras trapped beneath the ground. After erupting, a well fades to a barely perceptible glimmer, its potential exhausted until filled anew by the currents of the Mana Wastes.</p>
<h3 id="rule-the_mana_wells-eldritch-surge">Eldritch Surge</h3>
<p>Exposure to the unbound magic of the Spellscar Desert has unpredictable, often disastrous effects. When a creature immerses itself in a mana well or is caught in a well's eruption, consult the following table. Effects are permanent unless noted otherwise, and can be reversed only with magic at least as powerful as a <Link to="/spell/miracle">miracle</Link> or <Link to="/spell/wish">wish</Link> spell. Unless noted otherwise, effects don't stack with themselves. For each successive exposure, add 10 to the result.</p>
<ScrollContainer id="rule-the_mana_wells--table-0"><table>
<thead>
<tr>
<th>d%</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td>01-10</td>
<td>You gain a +4 bonus on saves against mind-affecting effects, and a –4 penalty on concentration checks because of lack of focus.</td>
</tr>
<tr>
<td>11-25</td>
<td>You gain a +1 inherent bonus to a random ability score and a –1 penalty on checks (including skill checks) involving a different random ability score. You can receive this result multiple times.</td>
</tr>
<tr>
<td>26-40</td>
<td>You gain 1d4 uses of mythic power, even if this exceeds your normal limit. If you aren't mythic, you can expend one of these uses of mythic power to use the <em>surge</em> base mythic ability, with a surge die of 1d4. The extra uses of mythic power last until expended.</td>
</tr>
<tr>
<td>41-45</td>
<td>You gain SR equal to 5 plus your character level. Each time a spell successfully affects you, this SR increases by 2 for 1 hour, to a maximum of 11 plus your character level. You can't suppress this spell resistance.</td>
</tr>
<tr>
<td>46-50</td>
<td>Whenever you are in the area of an ongoing spell effect, your skin itches uncontrollably, giving you a –1 penalty on ability checks, attack rolls, saving throws, and skill checks. Spells affecting creatures rather than areas don't provoke itching, but emanations centered on creatures do.</td>
</tr>
<tr>
<td>51-70</td>
<td>No effect.</td>
</tr>
<tr>
<td>71-75</td>
<td>You grow thick scales or your existing scales thicken. Your natural armor increases by 3, and your speed decreases by 10 feet.</td>
</tr>
<tr>
<td>76-79</td>
<td>If you're a Small or Medium humanoid, you transform into a new creature; roll on the table in the <Link to="/spell/reincarnate">reincarnate</Link> spell entry. Otherwise, there is no effect.</td>
</tr>
<tr>
<td>80-95</td>
<td>You lose all prepared spells and unused spell slots. They can be recovered as normal.</td>
</tr>
<tr>
<td>96-100</td>
<td>You gain the Mana Wastes mutant template. Further exposure has no effect.</td>
</tr>
</tbody></table></ScrollContainer>
<h3 id="rule-the_mana_wells-claiming-mythic-power">Claiming Mythic Power</h3>
<p>Mana wells offer a straightforward means of claiming mythic power. The recipient merely steps into the pool and embraces its power, with all attendant risks. More cautious sorts can claim this power with less risk of being caught in an eldritch surge by studying the well's ebb and flow under the effects of <Link to="/spell/detect_magic">detect magic</Link> or similar effects for at least 1 day and succeeding at a DC 35 <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> check. Each extra day spent in study adds 5 to the check, to a maximum bonus of +20. A typical well has a 20% chance of erupting on any given day.</p>
<ul>
<li><Link to="/mythic/reactive_ward">Reactive Ward</Link> (archmage)</li>
<li><Link to="/mythic/dampen_magic">Dampen Magic</Link> (universal)</li>
<li><Link to="/mythic/spellscarred">Spellscarred</Link> (universal)</li>
</ul>
</>};
const _the_mordant_spire = {title: "The Mordant Spire", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","founts_of_mythic_power"], siblings: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 12</Link></p>
<p>The aboleths weren't the only ancient race troubled by Azlant's supremacy. The elves of Celwynvian, in northwestern Avistan, sent some of their number to an island to the west of their stronghold, miles south of the Thassilonian realm of Edasseril. The island was said to be the ideal location from which to gaze upon the face of the moon, and the elves constructed a grand observatory there - a series of towers, libraries, and laboratories. Celwynvian sent astronomers to the spire, but its true purpose was to shelter elven spies and assassins tasked with keeping dangerous knowledge out of Azlanti hands. The entire complex functioned as an eldritch device for scrying and analyzing dweomers across the whole span of Azlant.</p>
<p>Shortly before Earthfall, the elves placed wards to seal the observatory against intruders and fled Golarion through the <em>Sovyrian Stone</em> with the majority of their people. The wake of Azlant's violent descent into the ocean depths obliterated all traces of the original elven structures there, and when the elves returned, thousands of years later, they found their ancestral observatory missing from the island they once claimed. In its place stood a strange, twisted tower - a structure of wood and igneous rock that resembled a limbless tree. The elves named it the Mordant Spire.</p>
<p>The tower's true origin was even stranger than most mortals' wildest theories. The Azlanti goddess of the moon and battle, <Link to="/faith/acavna">Acavna</Link>, was slain attempting to protect Golarion from the immense asteroid sent to destroy the planet. The dead god's corpse fell upon the elven observatory, perhaps drawn by its connection to the moon, and destroyed it. She was buried deep in the world's crust. The Mordant Spire rose from her grave, grown of her essence and drawn ever upward as her soul attempted to free itself and journey to the Boneyard for <Link to="/faith/pharasma">Pharasma's</Link> judgment.</p>
<p>Whether the elves of the Mordant Spire know of their home's true nature is a mystery; they're isolationist even by elven standards. The few who actually live within the spire are known as the Listeners, for the walls speak to them, and some believe that the dead god's whispers impart mythic power to the elven residents. The rest of the elves on the island dwell in thatched huts and wicker structures floating on the sea surrounding the spire. They anchor their homes to the island and rely on outsiders for nothing, subsisting through fishing and kelp farming.</p>
<p>The Mordant Spire elves go masked, listen to unheard voices, and spend as much time beneath the water's surface as above it. They speak Azlanti in preference to Elven, to better understand the fallen empire whose secrets they protect. Though their forebears used their observatory to spy on Azlant, the elves of the Mordant Spire have turned their gaze to watch the mysterious aboleths beneath the waves and the ambitious humans of the Inner Sea region. They intend to keep the secrets of Azlant lost to humankind forever, for Golarion cannot endure a second Earthfall.</p>
<h3 id="rule-the_mordant_spire-claiming-mythic-power">Claiming Mythic Power</h3>
<p>To claim power from the Mordant Spire, a creature must bond with the bodiless voice that permeates its walls. The voice can be truly heard only in the spire's upper reaches, where the monitors watch over the tower's scrying pools. Succumbing to the tower's domination while in its upper reaches automatically opens the victim's mind to the tower's voice. Otherwise, a bond can be established by studying the devices in the upper levels of the tower with <Link to="/spell/analyze_dweomer">analyze dweomer</Link> or similarly powerful divination effects.</p>
<ul>
<li><Link to="/mythic/corner_of_the_eyes">Corner of the Eyes</Link> (marshal)</li>
<li><Link to="/mythic/touched_by_the_depths">Touched by the Depths</Link> (universal)</li>
<li><Link to="/mythic/voice_of_the_spire">Voice of the Spire</Link> (universal)</li>
</ul>
</>};
const _star_towers = {title: "Star Towers", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","founts_of_mythic_power"], siblings: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 14</Link></p>
<p>Before his torture in the darkness between the planes, <Link to="/faith/zon_kuthon">Zon-Kuthon</Link> was known as Dou-Bral, brother of <Link to="/faith/shelyn">Shelyn</Link>. He stood beside the other gods in battle with <Link to="/faith/rovagug">Rovagug</Link>. With the Rough Beast cast into the heart of Golarion and bound in the Dead Vault by <Link to="/faith/asmodeus">Asmodeus</Link>, it fell to Dou-Bral to seal the wound that the <Link to="/faith/sarenrae">Dawnflower's</Link> blade had rent in Golarion's surface. Dou-Bral's matchless voice rose, singing back the lava that welled up from Golarion's mortal wound. As his song reached its crescendo, it called great star-shaped structures into being. Anchored deep in the Darklands, the Star Towers held Golarion's surface together and formed the final seal of Rovagug's prison.</p>
<p>Though the Star Towers were conceived as stitches to close Golarion's wound, Dou-Bral wove intricate magics into each one, equipping them to channel devotional energy and manipulate it to cut Rovagug off from his followers outside the Dead Vault. Within each tower Dou-Bral placed a curate, often one of his clerics, held ageless as long as the vigil over the tower was kept. The curates are tasked with maintaining their respective towers and marshaling their resources against any stirring of the Rough Beast.</p>
<p>Even after Dou-Bral's torture and transformation into Zon-Kuthon, the Midnight Lord has kept his watch on the surviving Star Towers to this day. Many have been lost to the endless march of time, swallowed up by Golarion's geological activity. Others stand unguarded, their curates lost. In each of these abandoned towers, a servant of Zon-Kuthon waits, prepared to offer the mantle of guardianship to a suitable mortal. With each tower lost, the chains isolating Rovagug's divine influence from his mortal followers weakens, and today the Rough Beast's cult is as strong as ever on Golarion.</p>
<p>Scattered towers survive across the face of Golarion. In the Hold of Belkzen, one was incorporated into Kazavon's great fortress of Scarwall. In Nidal, Mother Ravel terrorizes any who trespass in her Tower of Slant Shadows. In the Vale of Shadows near the Five Kings Mountains, a Star Tower that once housed powerful relics blessed by both Dou-Bral and Shelyn has malfunctioned and pulled its surroundings into shadow. As structures brought into being by a god, the remaining Star Towers retain considerable power even beyond their binding of Rovagug.</p>
<h3 id="rule-star_towers-claiming-mythic-power">Claiming Mythic Power</h3>
<p>Any creature that accepts the mantle of curate from Zon-Kuthon gains access to the powers of the Star Tower, and undergoes a moment of ascension if not already mythic. However, torture at the hands of Zon-Kuthon's minions robs the recipient of any trace of free will. A safer path to power involves descending the Star Tower into the Darklands below. Some towers provide magic to ease this passage, but others require descending a mile or more of winding stairs. Darklands creatures drawn by the resonant power of the edifices often dwell at the base of the Star Towers, especially <Link to="/monster/gug">gugs</Link>, <Link to="/monster/drow">drow</Link>, and shadow-worshiping <Link to="/family/dark_folk">dark folk</Link>. A character who claims mythic power from a Star Tower can select from the following abilities when gaining a new mythic tier.</p>
<ul>
<li><Link to="/mythic/worlds_heart">World's Heart</Link> (guardian)</li>
<li><Link to="/mythic/shadows_embrace">Shadow's Embrace</Link> (guardian)</li>
<li><Link to="/mythic/seal_of_the_star_tower">Seal of the Star Tower</Link> (universal)</li>
</ul>
</>};
const _the_starstone = {hasJL:true,title: "The Starstone", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","founts_of_mythic_power"], siblings: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><div className="jumpList" id="rule-the_starstone-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="rule-the_starstone-modified-3rd-tier-hierophant-path-abilities">Modified 3rd-Tier Hierophant Path Abilities</InnerLink></li></ul></div><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 16</Link></p>
<p>Tiring of their manipulations of Azlant, the <Link to="/monster/aboleth">aboleths</Link> sought to put and end to an age of experiments. Their magic reached far beyond the lands of Golarion, stretching into the depths of space to the very fringes of reality. There, in a place devoid of warmth and light, they found a body of star-born poison and metal, the drifting corpse of an unborn planet, a weapon for murdering worlds. Their power wrapped around this star-forged blade, and drew it to Golarion.</p>
<p>The people of Azlant were not without their protectors, though. <Link to="/faith/acavna">Acavna</Link>, warrior goddess of Azlant and mistress of the moon, realized the aboleths' plot and acted. As the alien weapon drew near, she dragged the moon out of its orbit, into the projectile's deadly path. The dark star collided with her lunar shield and shattered. But it did not slow. The resulting rain of otherworldly blades riddled Acavna's manifestation, exacting wounds lethal even to a deity.</p>
<p><Link to="/faith/amaznen">Amaznen</Link>, Azlanti god of magic, distraught at his beloved's death, appeared before the rain of mountainous daggers still hurtling toward Golarion. Concentrating his essence, he sought out the ageless aboleth magic and spoke a word. With it, he faded from being, taking the aboleth magic with him.</p>
<p>A storm from space rained down upon Golarion that day, but what fell were stones only, without direction or drive. Although Azlant was destroyed, the continents reshaped, and the world forced into an age of ash and darkness, life on Golarion survived, and the aboleths seethed.</p>
<p>Centuries later, <Link to="/faith/aroden">Aroden</Link>, last of the Azlanti, was called to a young sea, where the heart of the lost aboleth weapon lay forgotten. He meant only to raise it from the water, but it burst from the depths as an entire island - a pillar crowned by a singular gem composed of starstuff, aboleth magic, god blood, and the scar tissue of Golarion itself. It was a thing of singular rarity in a multiverse of wonders, and beings across the planes took notice - of it, and the being that stood before it. Aroden was the first to use this Starstone to gain the attention of gods, and in return for setting a guard against its misuse, he was elevated among the divine. Ever since, the Starstone has remained a threshold upon which one might petition the divine, a test or trap for those whose ambitions exceed their mortal forms.</p>
<h3 id="rule-the_starstone-claiming-mythic-power">Claiming Mythic Power</h3>
<p>When you ascend to mythic power with the Starstone, you most likely gain tiers of the hierophant path and can entreat a deity for aid, swearing to further her goals in return for a measure of her power. The deity might immediately accept or reject you. If you're accepted, you can take the 1st-tier divine patron hierophant path ability below. If you're rejected, after 24 hours you can petition a different deity or chose a different ability (or even a different mythic path, if you wish).</p>
<Ability id="divine-patron-su" icon={["boost"]}>
<Pair single id="divine-patron-su">Divine Patron (Su)</Pair>
<Pair title="Ability">When you encounter a creature who serves your sworn deity, treat its <Link to="/skill/attitude">attitude</Link> as one step better. When you cast divine spells upon yourself or another creature who serves your deity, treat your caster level as 2 higher.</Pair>
</Ability>
<p>In addition, every deity grants a modified version of a 3rd-tier hierophant ability (see below). You must select this path ability in order to gain the additional benefits; it is not automatically granted. If you already have mythic power and the listed ability upon taking divine patron, the other ability immediately turns into its modified version. In addition, a deity grants access to an ability from another path that reflects its interests and power.</p>
<h3 id="rule-the_starstone-modified-3rd-tier-hierophant-path-abilities" data-hash-target>Modified 3rd-Tier Hierophant Path Abilities</h3>
<p>Hierophants with the <em>divine patron</em> path ability can take one of the following modified path abilities at 3rd tier or higher.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Abadar"><IonItem color="light" slot="header"><IonLabel>Abadar</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/divine_metamastery">Divine Metamastery</Link></Cell></Row>
<Row><Cell>Abadar's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You can expend one additional use of mythic power to increase the maximum spell slot level increase of the metamagic feat by 1 (to a maximum of 5 if you've taken this ability multiple times). For example, if you have this ability once, you can expend two uses of mythic power to pick a metamagic feat that increases the slot level of a spell by 2.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/assured_skill">Assured skill</Link> (marshal)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Asmodeus"><IonItem color="light" slot="header"><IonLabel>Asmodeus</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/alignment_insight">Alignment Insight</Link></Cell></Row>
<Row><Cell>Asmodeus's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You can recognize outsiders of an alignment within one step of your own, even when they're magically disguised or polymorphed.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/eldritch_breach">Eldritch breach</Link> (archmage)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Calistria"><IonItem color="light" slot="header"><IonLabel>Calistria</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/domain_immunity">Domain Immunity</Link></Cell></Row>
<Row><Cell>Calistria's Modification</Cell><Cell><Icons id="rule-the_starstone-magic-icons" wrapper="prefixIcon" list={["magic"]} /> Whenever you <em>turn</em> a spell, you can either reflect it back at the original caster or any other creature within 15 feet.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/treacherous_critical">Treacherous critical</Link> (trickster)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Cayden Cailean"><IonItem color="light" slot="header"><IonLabel>Cayden Cailean</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/domain_immunity">Domain Immunity</Link></Cell></Row>
<Row><Cell>Cayden Cailean's Modification</Cell><Cell><Icons id="rule-the_starstone-aid-icons" wrapper="prefixIcon" list={["aid"]} /> Whenever you are targeted by a spell you're immune to, you can expend one use of mythic power to either <em>turn</em> the spell or heal 1d6 hit points per level of the spell that targeted you.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/assured_drinker">Assured drinker</Link> (trickster)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Desna"><IonItem color="light" slot="header"><IonLabel>Desna</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/divine_potency">Divine Potency</Link></Cell></Row>
<Row><Cell>Desna's Modification</Cell><Cell><Icons id="rule-the_starstone-magic-icons" wrapper="prefixIcon" list={["magic"]} /> Every time you prepare spells, roll 1d4. You gain one bonus spell slot of a level equal to the result of that roll (with a maximum of the highest spell level you can cast).<br/><br/>Once you've achieved 6th tier, you can select this ability a second time, allowing you to roll 2d4.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/impossible_speed">Impossible speed</Link> (champion)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Erastil"><IonItem color="light" slot="header"><IonLabel>Erastil</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/blessed_companion">Blessed Companion</Link></Cell></Row>
<Row><Cell>Erastil's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Your companion also can select <Link to="/feat/ability_focus">Ability Focus</Link>, <Link to="/feat/improved_natural_armor">Improved Natural Armor</Link>, <Link to="/feat/improved_natural_attack">Improved Natural Attack</Link>, or <Link to="/feat/multiattack">Multiattack</Link> as a bonus feat.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/limitless_range">Limitless range</Link> (champion)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Gorum"><IonItem color="light" slot="header"><IonLabel>Gorum</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/hurling_vengeance">Hurling Vengeance</Link></Cell></Row>
<Row><Cell>Gorum's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Any <Link to="/eq-weapon/greatsword">greatsword</Link> you wield also gains the <Link to="/magic-enh/keen">keen</Link> weapon special ability. If the weapon already has the keen weapon special ability, its critical multiplier instead increases to &times;3.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/blowback">Blowback</Link> (champion)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Gozreh"><IonItem color="light" slot="header"><IonLabel>Gozreh</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/animal_friend">Animal Friend</Link></Cell></Row>
<Row><Cell>Gozreh's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You can also use this ability to influence creatures of the plant and vermin creature types.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/raise_animal">Raise animal</Link> (guardian)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Iomedae"><IonItem color="light" slot="header"><IonLabel>Iomedae</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/enduring_blessing">Enduring Blessing</Link></Cell></Row>
<Row><Cell>Iomedae's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You can either extend the duration of the effect or immediately cast the same spell on a second adjacent creature.<br/><br/>If you take this ability a second time, you can use this ability to affect three creatures.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/crusader">Crusader</Link> (champion)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Irori"><IonItem color="light" slot="header"><IonLabel>Irori</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/divine_metamastery">Divine Metamastery</Link></Cell></Row>
<Row><Cell>Irori's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You are treated as though you had taken this ability an additional time.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/adamantine_mind">Adamantine mind</Link> (guardian)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Lamashtu"><IonItem color="light" slot="header"><IonLabel>Lamashtu</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/blessed_companion">Blessed Companion</Link></Cell></Row>
<Row><Cell>Lamashtu's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You can perform a <Link to="/misc/coup_de_grace">coup de grace</Link> action to kill your own <em>blessed companion</em> and regain 1d3 uses of mythic power. This ability also applies to your new companion when your class ability allows you to regain one.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/menacing_presence">Menacing presence</Link> (marshal)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Nethys"><IonItem color="light" slot="header"><IonLabel>Nethys</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/arcane_knowledge">Arcane Knowledge</Link></Cell></Row>
<Row><Cell>Nethys's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-down-icons" wrapper="prefixIcon" list={["boost","down"]} /> You can select this path ability at 3rd tier instead of 6th.<br/><br/>The spells you select can only be from the <Link to="/main/spells_sorcerer">sorcerer</Link>/<Link to="/main/spells_wizard">wizard</Link> spell list.<br/><br/>You can only choose this ability once before 6th tier, after which you can choose it multiple times as normal.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/energy_conversion">Energy conversion</Link> (archmage)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Norgorber"><IonItem color="light" slot="header"><IonLabel>Norgorber</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/hurling_vengeance">Hurling Vengeance</Link></Cell></Row>
<Row><Cell>Norgorber's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-magic-icons" wrapper="prefixIcon" list={["boost","magic"]} /> You can use this ability to affect a <Link to="/eq-weapon/dagger">dagger</Link> or <Link to="/eq-weapon/short_sword">short sword</Link>. When you damage a creature using a ranged attack, you can expend one use of mythic power to cast <Link to="/spell/poison">poison</Link> upon the target as a spell-like ability.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/shadow_stealth">Shadow stealth</Link> (trickster)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Pharasma"><IonItem color="light" slot="header"><IonLabel>Pharasma</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/domain_immunity">Domain Immunity</Link></Cell></Row>
<Row><Cell>Pharasma's Modification</Cell><Cell><Icons id="rule-the_starstone-magic-icons" wrapper="prefixIcon" list={["magic"]} /> You can select a third <Link to="/ability/domains">domain</Link> (granted by any deity). You are immune to the harmful effects of this domain.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/flash_of_omniscience">Flash of omniscience</Link> (archmage)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Rovagug"><IonItem color="light" slot="header"><IonLabel>Rovagug</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/hurling_vengeance">Hurling Vengeance</Link></Cell></Row>
<Row><Cell>Rovagug's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Any <Link to="/eq-weapon/greataxe">greataxe</Link> you wield also gains the <Link to="/magic-enh/vicious">vicious</Link> weapon special ability. If the weapon is already vicious, it deals an additional 1d6 points of damage to the target.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/flash_of_rage">Flash of rage</Link> (champion)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Sarenrae"><IonItem color="light" slot="header"><IonLabel>Sarenrae</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/life_current">Life Current</Link></Cell></Row>
<Row><Cell>Sarenrae's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You are treated as though you had taken this ability an additional time.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/sacrificial_shield">Sacrificial shield</Link> (guardian)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Shelyn"><IonItem color="light" slot="header"><IonLabel>Shelyn</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/enduring_blessing">Enduring Blessing</Link></Cell></Row>
<Row><Cell>Shelyn's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Select a single spell with a duration of 1 minute per level. You can use this ability to change that spell's duration to 24 hours.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/inspiring_surge">Inspiring surge</Link> (marshal)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Torag"><IonItem color="light" slot="header"><IonLabel>Torag</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/hurling_vengeance">Hurling Vengeance</Link></Cell></Row>
<Row><Cell>Torag's Modification</Cell><Cell><Icons id="rule-the_starstone-melee-ranged-icons" wrapper="prefixIcon" list={["melee","ranged"]} /> Whenever you make a successful critical hit using a <Link to="/eq-weapon/warhammer">warhammer</Link> (whether this is a ranged or melee attack), as an <strong className="hl">immediate action</strong> you may make an additional attack against a different target within 10 feet of the creature you just critically hit.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/immovable">Immovable</Link> (guardian)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Urgathoa"><IonItem color="light" slot="header"><IonLabel>Urgathoa</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/abundant_healing">Abundant Healing</Link></Cell></Row>
<Row><Cell>Urgathoa's Modification</Cell><Cell><Icons id="rule-the_starstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You can use this ability to affect spells that deal damage. After rolling damage when using a spell or class ability that uses negative energy to deal damage (such as an <Link to="/spell/inflict_moderate_wounds">inflict moderate wounds</Link> spell or an <Link to="/class/antipaladin">antipaladin's</Link> <em>touch of corruption</em>), you can deal a portion of that damage to other adjacent targets. You must deal at least 10 points of damage to a creature before selecting an additional creature to damage.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/control_the_mindless">Control the mindless</Link> (trickster)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Zon-Kuthon"><IonItem color="light" slot="header"><IonLabel>Zon-Kuthon</IonLabel></IonItem><div slot="content">
<Block size="minimal">
<Row><Cell>Path Ability</Cell><Cell><Link to="/mythic/hand_of_mercy">Hand of Mercy</Link></Cell></Row>
<Row><Cell>Zon-Kuthon's Modification</Cell><Cell><Icons id="rule-the_starstone-lower-icons" wrapper="prefixIcon" list={["lower"]} /> You can expend one use of <em>channel energy</em> to bestow any condition this ability can remove.</Cell></Row>
<Row><Cell>Bonus Path Ability</Cell><Cell><Link to="/mythic/painful_gambit">Painful gambit</Link> (marshal)</Cell></Row></Block>
</div></IonAccordion></IonAccordionGroup></div>
</>};
const _cyclopean_myth_speaking = {title: "Cyclopean Myth-Speaking", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game","founts_of_mythic_power"], siblings: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 11</Link></p>
<p>Iblydos is an archipelago imbued with monstrous power and mythic potential, from the thanatotic magma of Mount Ebaios to the rare harpies, minotaurs, chimeras, and worse born with legendary strength. Just as the <Link to="/monster/cyclops">cyclopes</Link> were key to the Iblydans' surviving the Age of Darkness, so too are they the traditional gatekeepers of mythic power, harnessing their diminished prophetic powers to foretell the means of a hero's mythic ascension. In the millennia since the tradition began, hundreds of mortal paragons - warriors, artists, leaders, and explorers - have immortalized their names and delivered prosperity to their people by becoming hero-gods.</p>
<p>Myth-speaking is a ritualized soothsaying that allows a cyclopean cabal to sense a mythic font, short-lived phenomenon, primordial creature, or other extraordinary task woven into a petitioner's fate that might allow the mortal to achieve semi-divine status - i.e. the trial that earns a creature its first mythic tier. The cyclopes often deliver these predictions in a disjointed tale of deeds to come, hinting at the challenges ahead. The rite is physically taxing and costly to perform, so only those who have demonstrated excellence and meet the community's approval tend to qualify for a myth-speaking. Occasionally the cyclopes perform the ritual for one who has already ascended; however, the giants' prophetic vision is disrupted in the presence of a mythic being, making it increasingly difficult to discern the future the higher the petitioner's tier.</p>
<p>With the death of <Link to="/faith/aroden">Aroden</Link> and the failure of prophecy, attempts at myth-speaking have failed with troubling regularity. Combined with the deaths of so many hero-gods while fighting Ousmariku and the passage of time, these failures have ensured that few mythic NPCs remain in Iblydos. Those that remain grow increasingly worried that they are the last of a dying tradition - and perhaps the last hope of defeating the behemoth that threatens the Obari Ocean.</p>
<ul>
<li><Link to="/mythic/myth_slayer">Myth Slayer</Link> (champion)</li>
<li><Link to="/mythic/as_foretold">As Foretold</Link> (universal)</li>
<li><Link to="/mythic/seat_of_power">Seat of Power</Link> (universal)</li>
</ul>
</>};
const _heraldic_trials = {title: "Heraldic Trials", parent_topics: ["gm_specific_campaigns","mythic_rules","running_a_mythic_game"], siblings: ["making_a_mythic_atmosphere","different_scales_of_mythic_campaigns","mythic_story_structure","mythic_themes","designing_encounters_ma","mythic_trials","mythic_boons","recurring_mythic_villains","mythic_flaws","ideas_for_mythic_adventures","founts_of_mythic_power","heraldic_trials"], subtopics: ["the_cenotaph","doorway_to_the_red_star","the_mana_wells","the_mordant_spire","star_towers","the_starstone","cyclopean_myth_speaking"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 16</Link></p>
<p>Stories have always been told of those mortals bold enough to gain the attention of the gods and become the mightiest of heroes and adversaries. But even among those legendary figures who have earned a deity's favor, tales of becoming one's herald are rare indeed - only the worthiest and most devout mortals may be considered to become a living, breathing aspect of a member of the divine.</p>
<p>Unlike a deity's true heralds - ancient and powerful extraplanar beings who live only to serve - a mortal herald has the free will and basic nature necessary to inspire others to act, for good or for ill, with that deity's will in mind.</p>
<h3 id="rule-heraldic_trials-becoming-a-mortal-herald">Becoming a Mortal Herald</h3>
<p>If a character somehow manages to gain a deity's attention and proves her worth to said deity, that deity may visit the character - appearing in person or in her dreams, teleporting her to its domain, and so on. The deity may then make her an offer to become a mortal herald. For a non-mythic character, this is a moment of ascension; for one already mythic, this could be at the end of a trial that grants another tier. In either case, the mortal herald is always a mythic being with the same alignment as the deity (though not all mortal creatures that serve a god as holy messengers are mythic beings).</p>
<p>This offer is not made lightly or with subterfuge. Deities watch carefully before choosing a mortal herald, for investing such power also means creating a new liability if the mortal is not up to the challenges ahead.</p>
<p>The benefits of being a mortal herald vary from deity to deity, and are always personal: a gift of a powerful relic, recognition from worshipers that you are a direct conduit to the deity, access to that deity's <Link to="/rule/godlings_of_golarion">godling path ability</Link>, and so on. However, there are drawbacks to being a mortal herald as well: the god's ever-watchful eye is on you, as you hold a portion of its presence; foes of that deity also recognize you as a direct conduit; and your soul is undeniably your deity's in the afterlife.</p>
<p>A character who completes one of the example trials detailed below or who completes another appropriately mythic task for a deity (GM's discretion) may take the <Link to="/mythic/mortal_herald">Mortal Herald</Link> universal path ability at 1st tier or higher.</p>
<h3 id="rule-heraldic_trials-trials">Trials</h3>
<p>The trials capable of garnering a deity's attention are both harrowing and personal to that deity. Accomplishing such a trial usually puts a character in the good graces of that deity while also earning him the enmity of those who oppose that god or goddess. Not every trial necessarily results in the subject becoming a mortal herald, as the deities of Golarion show gratitude in a number of cryptic and mysterious ways (if only to encourage a mortal to continue such actions).</p>
<p>Mythic characters who complete one of the following example trials or another task appropriate to their deity (at the GM's discretion) may gain access to the mortal herald universal path ability above.</p>
<blockquote>
<p><strong className="hl"><Link to="/faith/abadar">Abadar:</Link></strong> The Master of the First Vault honors those who shepherd a wholly new concept that promises to heighten and spread civilization.</p>
<p><strong className="hl"><Link to="/faith/asmodeus">Asmodeus:</Link></strong> Those who forge a covenant binding an entire metropolis to the infernal may gain the Prince of Darkness's attention.</p>
<p><strong className="hl"><Link to="/faith/calistria">Calistria:</Link></strong> Causing an incorruptible being (such as an <Link to="/family/inevitable">inevitable</Link>) to experience ecstasy for the first time, and then withholding it, arouses the Savored Sting's curiosity.</p>
<p><strong className="hl"><Link to="/faith/cayden_cailean">Cayden Cailean:</Link></strong> The Lucky Drunk looks for no specific act, but for heroes who complete a trial that ends with an entire kingdom celebrating freedom with joyous revelry.</p>
<p><strong className="hl"><Link to="/faith/desna">Desna:</Link></strong> Legend has it that those who cause the very stars to sing their names find the Song of the Spheres joining in.</p>
<p><strong className="hl"><Link to="/faith/erastil">Erastil:</Link></strong> Old Deadeye may reward one who hunts down and slays a mythic being that has corrupted the animals and land alike.</p>
<p><strong className="hl"><Link to="/faith/gorum">Gorum:</Link></strong> It is said that Our Lord in Iron would prize one who can seek out a bloody battle between vast armies, join it, and leave no one alive on any side.</p>
<p><strong className="hl"><Link to="/faith/gozreh">Gozreh:</Link></strong> Sages of the Wind and the Waves claim the path is as simple as truly becoming one with the wind and waves - and nothing else.</p>
<p><strong className="hl"><Link to="/faith/iomedae">Iomedae:</Link></strong> The Inheritor's highest priests believe it would take acts of valor equal to those recorded in her holy text to become the herald of a god who was herself a herald.</p>
<p><strong className="hl"><Link to="/faith/irori">Irori:</Link></strong> Only by achieving a perfect self rivaling that of Irori's before his own ascension can one gain the attention of the Master of Masters.</p>
<p><strong className="hl"><Link to="/faith/lamashtu">Lamashtu:</Link></strong> The Mother of Monsters smiles upon those who would use their own bodies to bring wholly new beasts into the world.</p>
<p><strong className="hl"><Link to="/faith/nethys">Nethys:</Link></strong> The All-Seeing Eye's intentions and desires are nigh unfathomable, but he has been known to smile on those who create magic rivaling that of the gods.</p>
<p><strong className="hl"><Link to="/faith/norgorber">Norgorber:</Link></strong> Perhaps the only way to become a mortal herald of the Reaper of Reputation is to perform unspeakable acts that shake nations with none knowing of the mortal's involvement.</p>
<p><strong className="hl"><Link to="/faith/pharasma">Pharasma:</Link></strong> Sending a powerful immortal's soul to its final rest may garner the favor of the Lady of Graves.</p>
<p><strong className="hl"><Link to="/faith/rovagug">Rovagug:</Link></strong> The trial capable of gaining the Rough Beast's attention would no doubt cost one her own mind at the end, and require sundering a piece of reality itself.</p>
<p><strong className="hl"><Link to="/faith/sarenrae">Sarenrae:</Link></strong> The Dawnflower's admiration may be earned by redeeming a soul that all believed to be lost - such as that of a <Link to="/monster/vampire_lord">vampire lord</Link> or <Link to="/class/antipaladin">antipaladin</Link> tyrant.</p>
<p><strong className="hl"><Link to="/faith/shelyn">Shelyn:</Link></strong> Shelyn would honor one who could perform a single song that made an entire army lay down its arms and walk away.</p>
<p><strong className="hl"><Link to="/faith/torag">Torag:</Link></strong> Protecting an entire country isn't enough to earn the Father of Creation's esteem, for he already expects that - teaching an entire nation to protect itself, on the other hand, might just do.</p>
<p><strong className="hl"><Link to="/faith/urgathoa">Urgathoa:</Link></strong> Making Urgathoa's herald, the <Link to="/monster/mothers_maw">Mother's Maw</Link>, feel something other than pure hunger - even for just a moment - would no doubt cause the Pallid Princess to take notice.</p>
<p><strong className="hl"><Link to="/faith/zon_kuthon">Zon-Kuthon:</Link></strong> One who causes the last members of a dying race to experience sweet and painful rapture might earn the respect of the Midnight Lord.</p>
</blockquote>
</>};
const _mythic_magic_items = {title: "Mythic Magic Items", parent_topics: ["gm_specific_campaigns","mythic_rules"], siblings: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], subtopics: ["magic_items_ma","legendary_items"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 140</Link></p>
<p>Just as their non-mythic counterparts, mythic characters use magic to aid them in their daring quests, but they can utilize some magic items in more powerful ways. In addition, mythic characters encounter artifacts somewhat more often, as such legendary items are often intertwined in their sagas.</p>
</>};
const _magic_items_ma = {title: "Magic Items", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_magic_items"], siblings: ["magic_items_ma","legendary_items"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 142</Link></p>
<p>Though most items associated with mythic characters and monsters are artifacts in their own right, lesser magic items still help mythic creatures with their powers or aid normal creatures in resisting the power of mythic foes.</p>
</>};
const _legendary_items = {title: "Legendary Items", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_magic_items"], siblings: ["magic_items_ma","legendary_items"], subtopics: ["becoming_legendary","legendary_artifacts","base_legendary_abilities","legendary_item_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 169</Link></p>
<p>Mythic heroes are known for their trials and the incredible deeds they accomplish during those trials. These trials are often acts of great courage or defiance in the face of insurmountable adversity. Many legendary magic items become so intrinsically tied to a hero's trials that it's hard to separate the legend of the hero from the legend of the item.</p>
<p>Legendary items often start out as simple magic items, but can grow in power to become artifacts in their own right. Even long after their creators pass away, they influence events, becoming instrumental in the creation of future legends.</p>
</>};
const _becoming_legendary = {title: "Becoming Legendary", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_magic_items","legendary_items"], siblings: ["becoming_legendary","legendary_artifacts","base_legendary_abilities","legendary_item_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 169</Link></p>
<p>Legendary items are magic items that transcend mere magic and become tied to mythic destiny. Though all are powerful, some become even greater magical objects - minor and major artifacts.</p>
<p>Paralleling the trajectory of a mythic character, a legendary item begins as a normal magic item that ascends to something greater. Typically this ascension occurs when a character first takes the <Link to="/rule/universal_path_abilities">legendary item universal path ability</Link> (1st tier), but this isn't always the case. Deities, the servants of deities, peculiar chance, magical experimentation, and destiny can serve as catalysts for legendary item ascension. Such items can be bestowed upon the worthy or found by the lucky.</p>
<p>Legendary items are always non-consumable magic items, and are typically magic weapons, magic armor, or magic items that take up an item slot (though there are a few legendary items that don't take up slots). Even vehicles and siege weapons can become legendary items.</p>
</>};
const _legendary_artifacts = {title: "Legendary Artifacts", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_magic_items","legendary_items"], siblings: ["becoming_legendary","legendary_artifacts","base_legendary_abilities","legendary_item_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 169</Link></p>
<p>When a magic item ascends to legendary status, it gains the suite of base legendary abilities and can have up to three additional legendary abilities. By selecting the legendary item universal path ability more than once, a mythic creature can transform a normal legendary item into either a minor artifact (if the character chooses it a second time) or a major artifact (if the character chooses it a third time). A minor artifact legendary item can have up to six additional legendary abilities, and gains the difficult to destroy ability (see below). A major artifact legendary item can have up to 10 additional legendary abilities and gains the difficult to destroy ability.</p>
<p><strong className="hl">Difficult to Destroy:</strong> An artifact can't be destroyed by normal means. Though a minor artifact has hit points and can be broken, it can't be destroyed by taking additional hit point damage. A major artifact is immune to hit point damage and can't gain the broken condition. Instead of being destroyed by taking hit point damage, both minor and major artifacts are instead destroyed when a creature successfully performs a very specific and often difficult task. The GM gets to determine what action is necessary to destroy the artifact, and should look to other artifacts' destruction entries for inspiration.</p>
</>};
const _base_legendary_abilities = {title: "Base Legendary Abilities", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_magic_items","legendary_items"], siblings: ["becoming_legendary","legendary_artifacts","base_legendary_abilities","legendary_item_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 169</Link></p>
<p>Base legendary abilities affect the item's bearer, whether the item is wielded, worn, carried, or otherwise used. All legendary items have the following abilities, which don't count against the maximum number of legendary abilities an item can have or the maximum number of abilities the item's bearer can use.</p>
<p><strong className="hl">Mythic Bond:</strong> A legendary item is typically bonded to a single mythic creature. Others can pick up and use a legendary item for its basic functions (like hitting a foe with a legendary mace), but only the creature bonded to the item can utilize it fully.</p>
<p>A mythic creature can be bonded to only one legendary item at a time. If a mythic creature is already bonded to a legendary item, she can't become bonded to another item until the previous bond is broken. Likewise, a legendary item that is already bonded to a mythic creature can't be bonded to another until the former bond is broken.</p>
<p>Creatures that aren't bonded to the legendary item can typically use all of its special abilities that aren't legendary item abilities. Such creatures can also use the item's legendary surge base legendary ability, but only by using the item's reservoir of legendary power. They can't use any other legendary item abilities requiring an expenditure of legendary power, though some legendary item abilities (such as intelligence) are persistent abilities, which means they continue to function whether the user is bonded to the item or not.</p>
<p>A mythic creature bonded to a legendary item can use a number of that item's legendary abilities equal to or less than her tier. If the legendary item has more legendary abilities than the bonded creature has tiers, the creature can select which abilities it gains access to when it first wields, wears, or possesses the item, but must select all of the persistent abilities first, after which it can select non-persistent abilities. For example, if a legendary item has the intelligence ability along with other non-persistent abilities, a 1st-tier character can't manifest any of its powers other than intelligence until she gains another tier.</p>
<p>If the bonded creature has taken the legendary item universal path ability a sufficient number of times, she can add legendary abilities to the item.</p>
<p>Lastly, a bonded creature can expend uses of her mythic power to activate an item's legendary abilities that otherwise require uses of legendary power. One use of the creature's mythic power counts as one use of the item's legendary power.</p>
<p>A mythic creature becomes bonded with an item either when she makes the item ascend using the legendary item universal path ability, or when she completes a trial while wielding, wearing, or carrying the item. The nature of the trial needed to bond with a legendary item and any other prerequisites for bonding are determined by the GM.</p>
<p>The bond between a mythic creature and a legendary item can be broken in the following ways. If the bonded creature dies, the bond is broken. If that creature comes back to life, the bond is typically not reinstated unless the item has the eternal bond ability. The bonded creature can also relinquish the bond. Doing so requires a special ritual that takes 24 hours to perform, though the GM might add other requirements. If the bonded creature becomes non-mythic, the bond is broken. Lastly, the bond is broken if a legendary item gains the broken condition.</p>
<p><strong className="hl">Legendary Power:</strong> All legendary items contain a pool of power - at least two uses that recharge each day. This power is called legendary power, and it works differently than mythic power. Any creature bearing the item can expend the items uses of legendary power, whether or not that creature is mythic. These uses of legendary power can be expended only to activate the legendary item's abilities. If the item's bearer isn't bonded to the item, she can expend the item's legendary power only to use its legendary surge ability</p>
<p><strong className="hl">Legendary Surge:</strong> All legendary items have a legendary surge ability, similar to a mythic character's surge ability. It can be used only on specific rolls or checks based on the nature or purpose of the legendary item.</p>
<p>The legendary surge ability allows the bearer to add the result of a d6 to the appropriate type of roll or check. A mythic bearer can use her surge die type in place of the d6. If she's bonded to the item, she can increase that die type by one step.</p>
<p>A legendary item's nature or purpose determines the rolls its legendary surge ability modifies. The following are rolls that legendary surge ability typically modifies based on item type, but these are merely guidelines. A GM who creates a legendary item can alter this ability based on the item's history or nature.</p>
<p><strong className="hl">Armor:</strong> Saving throws</p>
<p><strong className="hl">Belt:</strong> Strength- and Dexterity-based skill checks, and Constitution checks</p>
<p><strong className="hl">Body:</strong> Strength- and Dexterity-based skill checks, and Constitution checks</p>
<p><strong className="hl">Chest:</strong> Strength- and Dexterity-based skill checks and Constitution checks</p>
<p><strong className="hl">Eyes:</strong> Intelligence-, Wisdom-, and Charisma-based skill checks</p>
<p><strong className="hl">Feet:</strong> Dexterity-based skill checks, initiative checks, and Reflex saving throws</p>
<p><strong className="hl">Hands:</strong> Attack rolls and combat maneuvers checks</p>
<p><strong className="hl">Head:</strong> Intelligence-, Wisdom-, and Charisma-based skill checks</p>
<p><strong className="hl">Headband:</strong> Intelligence-, Wisdom-, and Charisma-based skill checks</p>
<p><strong className="hl">Neck:</strong> Saving throws</p>
<p><strong className="hl">Ring:</strong> Either saving throws or both concentration checks and caster level checks</p>
<p><strong className="hl">Rod:</strong> <Link to="/rule/concentration">Concentration</Link> checks and caster level checks</p>
<p><strong className="hl">Shield:</strong> Saving throws</p>
<p><strong className="hl">Shoulders:</strong> Saving throws</p>
<p><strong className="hl">Staff:</strong> Concentration checks and caster level checks</p>
<p><strong className="hl">Weapons:</strong> Attack rolls and combat maneuver checks made while using the weapon</p>
<p><strong className="hl">Wrists:</strong> Saving throws or ranged attack rolls</p>
</>};
const _legendary_item_abilities = {title: "Legendary Item Abilities", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_magic_items","legendary_items"], siblings: ["becoming_legendary","legendary_artifacts","base_legendary_abilities","legendary_item_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 171</Link></p>
<p>When a mythic creature creates a legendary item (using the <Link to="/rule/universal_path_abilities">legendary item universal path ability</Link>, 1st tier), the item can have up to three additional abilities, but no more than the number of tiers possessed by the creature bonded to it. This maximum increases to six if the bonded creature selects the legendary item universal path ability twice, and then to 10 if the bonded creature selects the ability three times (again, the maximum cannot exceed the bonded creature's number of tiers). These abilities are added at the rate of one per day. Once selected, these abilities cannot be changed.</p>
<p>If a mythic creature bonds to an existing legendary item, it can use a number of the item's existing abilities equal to its tier, but cannot add abilities unless it possesses the legendary item universal path ability (subject to the limitations of that ability).</p>
<p>The following legendary abilities can be added to a legendary item.</p>
<p><strong className="hl">Adroit:</strong> Choose a single skill that can be augmented by the item's legendary surge. As a swift action, the item's bonded creature can expend one use of legendary power to gain a +20 insight bonus on the next check she attempts with that skill before the end of her turn. The item must have a legendary surge that augments skill checks to have this ability.</p>
<p><strong className="hl">Dedicated Bond:</strong> An item with this ability can't be used by anyone not bonded with it. Such creatures can't use the item's non-mythic special abilities, its legendary power, or its legendary surge. Furthermore, using a special ritual that takes 10 minutes to perform, the bonded creature can sequester the item in a solid object at least twice as large as the item (such as putting a sword in a stone or an oak tree). The item becomes impossible to remove by any creature not bonded to it unless by means of a <Link to="/spell/wish">wish</Link> or <Link to="/spell/miracle">miracle</Link> cast by a mythic creature of higher tier than the bonded creature. If the bonded creature is at least 8th tier, she can instead perform this sequestering ritual and transfer the bond to another mythic creature she designates upon completing the ritual.</p>
<p>An item must be a minor or major artifact to have this ability. This is a persistent ability.</p>
<p><strong className="hl">Eternal Bond:</strong> When this ability is taken, the item becomes intimately tied to the creature that gave it this ability. This item can't be bonded to another creature as long as the creature that gave it this ability is alive and mythic. If the creature that gave it this ability dies or becomes non-mythic, this item can be bonded to another creature, but that creature doesn't gain the benefit of this ability. If the creature who placed the eternal bond comes back to life or becomes mythic again, and this item is bonded to another, the bond reverts back to the eternally bonded creature at any time the eternally bonded creature wishes. Reinstating a bond in this way is a free action. If this item is broken, the bond is temporarily severed, but is reinstated when the item is repaired. Lastly, the bonded creature can't use the special ritual to relinquish the bond (see <Link to="/rule/base_legendary_abilities">Mythic Bond</Link>).</p>
<p>An item must be a minor or major artifact to have this ability. This is a persistent ability.</p>
<p><strong className="hl">Everlasting:</strong> This ability grants its bearer limited immortality. While in contact with this item, the bonded creature doesn't age; doesn't need to eat, drink, or breathe; and doesn't suffer any ill effects from extreme heat or extreme cold.</p>
<p>An item must be a major artifact to have this ability. This is a persistent ability.</p>
<p><strong className="hl">Flexible Bond:</strong> The bonded creature can lend this item out with full utility to other creatures. As a standard action, the bonded creature can grant a temporary bond to a number of creatures equal to or less than her mythic tier. These creatures can be mythic or non-mythic. A creature with a temporary bond can fully utilize all of the item's legendary abilities, and if that creature has mythic power, he can expend it to use the item's legendary abilities that require legendary power use (including its legendary surge). This temporary bond ends either when the bonded creature wills it - a mental command requiring no action, which can be done at any time while she is conscious - or when the bond is broken between this item and its bonded creature.</p>
<p><strong className="hl">Foe-Biting:</strong> When this item deals damage, its user can use mythic power to double the total amount of damage it deals. If the attack is a normal attack, the bearer can expend one use of legendary power to double the total amount of damage. If the attack is a confirmed critical hit, the bearer must instead expend two uses of legendary power to double the total damage. Damage from weapon special abilities (such as <Link to="/magic-enh/flaming">flaming</Link>) and precision-based damage are also doubled.</p>
<p>This ability can be applied only to weapons. An item must be a minor or major artifact to have this ability.</p>
<p><strong className="hl">Intelligent:</strong> A legendary item with this ability becomes an <Link to="/rule/intelligent_items">intelligent magic item</Link>. When this ability is first selected, the legendary item starts with base Intelligence, Wisdom, and Charisma scores of 10. The item gains speech as a supernatural ability. It can speak Common plus a number of additional <Link to="/misc/languages">languages</Link> based on its Intelligence score. The additional languages can be any that the bonded creature wants, except for secret languages (such as Druidic). The item gains senses with a range of 30 feet. Furthermore, this item always has the alignment of the bonded creature who first selected this ability.</p>
<p>An intelligent legendary item has an Ego score, just like a non-mythic intelligent item, but it can never become dominant in its relationship with its bonded creature as long as the bonded creature's alignment corresponds to the item's (using the normal rules for intelligent items).</p>
<p>This is a persistent ability. An intelligent legendary item gains a +4 bonus to its Ego when interacting with non-mythic wielders.</p>
<p>You can select this ability more than once. Each time you do, you can increase its ability scores (to a maximum of 20 each) and select one of the following special abilities. You can increase all three of its ability scores by 2 points, or one of these ability scores by 4 points and one other ability score by 2 points.</p>
<p>The special abilities are listed below. Some have another ability as a prerequisite.</p>
<blockquote>
<p><strong className="hl">Animate:</strong> This item can sprout limbs and move with a speed of 10 feet.</p>
<p><strong className="hl">Blindsense:</strong> This item gains blindsense with the same range as its other senses. The item must have the darkvision ability to have this ability.</p>
<p><strong className="hl">Darkvision:</strong> This item gains darkvision with the same range as its other senses.</p>
<p><strong className="hl">Expanded Senses (60 ft.):</strong> The range of this item's senses increases to 60 feet.</p>
<p><strong className="hl">Expanded Senses (120 ft.):</strong> The range of this item's senses increases to 120 feet. The item must have expanded senses (60 ft.) to have this ability.</p>
<p><strong className="hl">Fly:</strong> The item gains a fly speed of 30 feet with average maneuverability. The item must have the animate ability to have this ability.</p>
<p><strong className="hl">Read Languages:</strong> This item can read script in any language regardless of its known languages.</p>
<p><strong className="hl">Read Magic:</strong> This item can read magical writing and scrolls as if using <Link to="/spell/read_magic">read magic</Link>. This ability doesn't allow the item to activate scrolls or other spell-completion items. The item can suppress and resume this ability as a free action.</p>
<p><strong className="hl">Shape Change:</strong> The item can change its shape into one other form of the same size.</p>
<p><strong className="hl">Skill Ranks:</strong> This item gains 10 ranks in one skill. This must be an Intelligence-, Wisdom-, or Charisma-based skill, unless the item has the animate ability (allowing it to choose Acrobatics) or the fly ability (allowing it to choose Fly).</p>
<p><strong className="hl">Spellcasting:</strong> This item allows its bearer to cast a limited number of spells as spell-like abilities. This ability can be taken more than once. Each time it's taken, the bonded creature gains 5 points to spend on selecting what spells the item can cast. A spell costs a number of points equal to its level (minimum 1). The bearer can then activate the item to use each spell-like ability once per day. By spending double the cost, the bearer can use each spell-like ability three times per day. All spells must come from the same class's spell list. No spell can have a level higher than the bonded creature's tier. The caster level for these spells is equal to double the bonded creature's tier. The save DC for these spells is equal to 10 + the spell level + the bonded creature's tier.</p>
<p><strong className="hl">Telepathy:</strong> This item can hold private mental conversations with its bearer, regardless of whether they share a known language. The item must be in physical contact with a creature to communicate this way.</p>
<p><strong className="hl">Teleport:</strong> Once per day, the item can <Link to="/spell/teleport">teleport</Link> as the spell. It must have either the spellcasting ability or the fly ability to have this ability.</p>
</blockquote>
<p><strong className="hl">Legendary Fortification:</strong> When a critical hit or sneak attack is scored against a creature wearing an item with this ability, the wearer can expend one use of legendary power to negate the critical hit or sneak attack and instead take normal damage.</p>
<p>Only armor, shields, and worn items can have this ability.</p>
<p><strong className="hl">Metamagician:</strong> This ability allows a spellcaster to apply a <Link to="/main/metamagic_feat">metamagic feat</Link> she knows to a spell as she casts it. She must expend a number of uses of legendary power equal to the increase of spell level the metamagic feat usually applies (minimum 1). This metamagic feat is applied spontaneously and without changing the casting time. This ability can be placed only on a head, headband, staff, ring, or rod legendary item.</p>
<p><strong className="hl">Perfect Surge:</strong> This item's legendary surge can apply to any d20 roll. The surge adds a further +2 bonus when applied to one of the types of rolls initially chosen for it. A legendary item must be a major artifact to have this ability.</p>
<p><strong className="hl">Powerful:</strong> An item with this ability has two additional uses of legendary power per day. This ability can be taken up to three times. The item must be a minor or major artifact to take this a second time, and a major artifact to take this a third time. This is a persistent ability.</p>
<p><strong className="hl">Rejuvenating:</strong> The bearer of this item can expend uses of legendary power to rejuvenate her body. As a standard action, she can expend one use of legendary power to heal herself of 10 points of damage per mythic tier she possesses. Alternatively, as a standard action she can expend two uses of legendary power to remove a single condition affecting her.</p>
<p>A legendary item must be a minor or major artifact to have this ability.</p>
<p><strong className="hl">Returning:</strong> The creature bonded to this item can expend one use of mythic power to teleport the item to her waiting hand, as if using <Link to="/spell/teleport_object">teleport object</Link>. The item must be on the same plane as the bonded creature for this ability to function. This ability can be taken a second time, allowing the item to cross planes to return to the bonded creature. The item must be a major artifact to take this ability again.</p>
<p><strong className="hl">Undetectable:</strong> This grants its bonded user the ability to become utterly undetectable while invisible. While invisible and in physical contact with this item, the bonded creature can't be detected or scryed by any method.</p>
<p><strong className="hl">Unstoppable Strike:</strong> This weapon bypasses all armor. The wielder can expend one use of legendary power when attacking to make the attack against touch AC. If she instead expends two uses of legendary power, the weapon also bypasses any deflection bonus to AC the target has.</p>
<p>An item must be a weapon and be a minor or major artifact to have this ability.</p>
<p><strong className="hl">Unyielding:</strong> A legendary item with this ability has double the hardness of a typical item of its type and triple the hit points. Furthermore, it's immune to all attempts to sunder it made by non-mythic creatures. This is a persistent ability.</p>
<p><strong className="hl">Upgradable:</strong> This ability grants the bonded creature the ability to more easily increase the non-mythic magical power of the legendary item. If the base magic item has a version with a higher bonus or greater version (such as a +1 longsword, a +2 light steel shield, a <Link to="/magic-wondrous/cloak_of_resistance_3">cloak of resistance +3</Link>, an <Link to="/magic-wondrous/amulet_of_mighty_fists_4">amulet of mighty fists +4</Link>, or a <Link to="/magic-ring/minor_ring_of_inner_fortitude">minor ring of inner fortitude</Link>), the bonded creature can improve it by performing a special ritual. She must spend a number of gold pieces equal to half the difference between the cost of the legendary item's current, non-mythic base item and the greater version she wishes to upgrade the item into. For example, she would pay 3,000 gp to upgrade a +1 longsword into a +2 longsword.</p>
<p>This ritual takes 8 hours. When it's completed, the bonded creature transmutes the item's base version into the desired version. When upgraded in this fashion, the legendary item retains all legendary item abilities it had before the transmutation.</p>
</>};
const _mythic_monsters = {title: "Mythic Monsters", parent_topics: ["gm_specific_campaigns","mythic_rules"], siblings: ["what_is_mythic","mythic_heroes","mythic_feats","mythic_spells","running_a_mythic_game","mythic_magic_items","mythic_monsters"], subtopics: ["mythic_monster_origins","mythic_rank","reading_a_mythic_monster_stat_block","mythic_monster_advancement"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 174</Link></p>
<p>Just as mythic heroes can call upon power beyond reckoning, mythic monsters are greater than others of their kind. Some are empowered by deities or great magic and sent into the world to sow ruin and reap destruction. Others are instead relics of a bygone age when the power of creation itself flowed through the veins of every living being. Though not necessarily malevolent, these ancient creatures are a force to be respected and feared.</p>
<p>The rules assume monsters that wield mythic power are rare in the world. Such creatures fall into one of two categories: powerful versions of existing monsters and entirely new breeds of monsters. You can easily create the first type of monster by using one of the <Link to="/rule/mythic_simple_templates">mythic simple templates</Link> presented in this section. Creating the second type of monster is more complicated, and requires adding the <Link to="/rule/mythic_subtype">mythic subtype</Link> and custom abilities appropriate to the creature, with more powerful monsters gaining more abilities than weaker monsters.</p>
<p>This section includes over 40 example creatures' mythic versions of cyclopes, demons, dragons, elementals, giants, medusas, and other creatures of legend - each of which represents an ancient predecessor or powerful evolution of the non-mythic version. Following these example monsters, this section continues with information on the mythic simple templates and mythic subtype, advice on how to create and balance new mythic monsters, and several new universal monster rules used by the monsters in this section.</p>
<p><Link to="/main/monsters_mythic">You can find all of the mythic monsters here</Link>.</p>
</>};
const _mythic_monster_origins = {title: "Mythic Monster Origins", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters"], siblings: ["mythic_monster_origins","mythic_rank","reading_a_mythic_monster_stat_block","mythic_monster_advancement"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 176</Link></p>
<p>Depending on your campaign, a mythic monster might be unique - the only one of a kind in the entire world or on all the planes - rare, or even relatively common. The following are some examples of how frequently mythic monsters could appear in a particular campaign.</p>
<ul>
<li>Some say there is only one mythic red dragon - the oldest living ancestor of all red dragons - and it sleeps for centuries at a time.</li>
<li>A deadly pack of mythic trolls might rule over a hidden realm under the earth. Non-mythic trolls are the least of their kind, cast out because of their inborn weakness.</li>
<li>There may be only two mythic medusas, both mourning their third sister who was slain by a hero centuries ago. They now breed giant snakes (with a mythic simple template) to send after the hero's descendants.</li>
<li>A demon lord might imbue some of its servants with mythic power, making them captains and generals over the armies it's amassing to invade the mortal world.</li>
</ul>
<p>How prevalent you want mythic creatures to be in your campaign is up to you, and their mythic abilities can be permanent or temporary.</p>
</>};
const _mythic_rank = {title: "Mythic Rank", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters"], siblings: ["mythic_monster_origins","mythic_rank","reading_a_mythic_monster_stat_block","mythic_monster_advancement"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 176</Link></p>
<p>A monster's mythic rank (MR) is a game statistic for monsters that's roughly equivalent to a mythic tier; monsters with only a little mythic power are 1st rank, and the greatest mythic monsters are 10th rank. Unlike PCs, monsters usually start with a specific mythic rank and that rank never changes. For example, a mythic troll is 2nd rank and is always going to be 2nd rank, unless the GM has a reason for its rank to increase - like if a tribe of trolls has an artifact that grants the trolls mythic power, and the longer it takes the PCs to deal with them, the more powerful the artifact makes these monsters.</p>
<p>In terms of power, mythic ranks and mythic tiers are similar, but not exactly the same. For any ability, spell, magic item, or other rule that requires a mythic tier or interfaces with the tier rules, a monster's mythic rank counts as its tier. For example, a sword that gains additional abilities when wielded by a character of 3rd tier or higher gains those bonuses when wielded by a monster of 3rd rank or higher. A few mythic monsters have mythic tier abilities identical to those available to PCs; a monster's mythic rank counts as its tier for any effects dependent on tier. For example, a monster with the <Link to="/rule/guardian_3">parry spell</Link> guardian path ability uses its mythic rank to determine the level of spells it can parry with that ability.</p>
<p>It is possible for a low-CR creature to have a high mythic rank, or for a high-CR creature to have a low mythic rank. For a typical monster that's acquired mythic power, its rank is equal to half its original CR. For example, a CR 4 owlbear that becomes a mythic creature should be 2nd rank. To determine a mythic monster's final CR, add half its mythic rank to its original CR. For example, a 2nd rank mythic owlbear's final CR is 5 (2 &times; 1/2 + 4). See <Link to="/rule/designing_encounters">Designing Encounters</Link> for more details. All the monsters presented use this typical MR value.</p>
<p>A creature shouldn't have both a mythic tier and a mythic rank. For example, a mythic creature that gains the <Link to="/template/vampire">vampire template</Link> has a mythic tier, and a non-mythic creature that gains the <Link to="/template/mythic_vampire">mythic vampire template</Link> has a mythic rank, but a mythic creature that becomes a mythic vampire loses its tier and gains ranks instead, as explained in the mythic vampire template. Mythic templates and other effects that grant a creature a mythic rank should include information about what happens when a mythic creature gains that template or effect.</p>
</>};
const _reading_a_mythic_monster_stat_block = {title: "Reading a Mythic Monster Stat Block", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters"], siblings: ["mythic_monster_origins","mythic_rank","reading_a_mythic_monster_stat_block","mythic_monster_advancement"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 176</Link></p>
<p>Mythic monster stat blocks work just like non-mythic monster stat blocks, but have a few additional pieces of information. The differences are summarized in the following section.</p>
<p><strong className="hl">Name, CR, and MR:</strong> The monster's name is presented first, along with its challenge rating (CR), its mythic rank (MR), and three icons you can use to quickly identify the creature's role in the game. The monster's CR already factors in the CR increase it gets for having mythic ranks.</p>
<p><strong className="hl">Init and Senses:</strong> Several mythic monsters have the <Link to="/feat/improved_initiative">Mythic Improved Initiative</Link> feat, which allows the creature to expend one use of mythic power to treat its initiative roll as a 20. Because you rarely check the Feats entry for a monster when rolling initiative, it would be easy to forget that ability when using the monster. As a reminder of this ability, a monster with that feat will have a footnote after its initiative modifier, pointing to this ability. The listed initiative modifier already includes the additional bonus from the Mythic Improved Initiative feat.</p>
<p><strong className="hl">Feats:</strong> The creature's feats are listed here. Most mythic feats improve non-mythic feats, and have the non-mythic feat as a prerequisite. In these cases, the non-mythic feat isn't listed along with the mythic feat.</p>
<p><strong className="hl">Special Attacks:</strong> All of the monsters presented have the <Link to="/rule/mythic_subtype">mythic subtype</Link>, which grants them the <Link to="/umr/mythic_power">mythic power</Link> universal monster ability, allows them to expend uses of mythic power to add surge dice to d20 rolls, and may add other abilities as well. When running a monster with mythic power, always remember that it can use the surge ability - especially because some mythic creatures don't use mythic power for anything else, so that ability is necessary for the monster to keep up with and challenge mythic PCs. (Plus, part of the fun of using mythic rules is getting to use mythic surges, and the GM should get to do that, too.)</p>
<p><strong className="hl">Environment:</strong> The mythic monsters presented here list the same environment as the non-mythic version of the creature - by default, mythic trolls prefer cold mountains like common trolls do, and mythic owlbears prefer temperate forests like common owlbears do. Of course, you can change the environment of a mythic monster to anything appropriate for your campaign, especially if the mythic monster is unique. For example, if you want the one mythic hydra in your world to live in the desert instead of in marshes like non-mythic hydras, that change serves to make the mythic hydra even more unusual and iconic.</p>
<p><strong className="hl">Organization:</strong> The mythic monsters presented here list the same information on organization as the non-mythic versions of the creatures. These stat blocks make no assumptions about the uniqueness or rarity of these mythic monsters in your campaign. This allows you to adapt existing encounters in printed adventures to a mythic campaign by replacing one, some, or all non-mythic creatures in a specific encounter with their mythic equivalents. For example, to challenge a group of mythic PCs in an adventure featuring an encounter with six trolls, you could replace any number of those trolls with mythic trolls - perhaps just the leader is a mythic troll, creating a slightly more difficult encounter, or perhaps all of them are mythic, resulting in a much harder challenge.</p>
<p><strong className="hl">Treasure:</strong> Most of the mythic monsters presented here use the same treasure notation as their non-mythic counterparts. For example, trolls have standard treasure, so mythic trolls also have standard treasure. However, a mythic monster's CR will be higher than its non-mythic equivalent, so when awarding treasure you should account for the CR increase and adjust the monster's treasure accordingly. A mythic troll encountered with non-mythic trolls should have slightly better treasure because of its higher CR (just as a fiendish troll encountered with a gang of normal trolls should have better treasure). If a monster normally has NPC-type treasure (like an ogre does), the mythic version of that monster usually has better treasure than its non-mythic counterparts, since its CR is higher.</p>
<p>Mythic monsters - especially intelligent ones - may be more likely to use magical treasures found in their lairs, perhaps out of some instinctive cunning about the item or because the item was given to the monster by the entity that granted the monster its mythic power. For example, a mythic hydra with an amulet of mighty fists +1 in its treasure hoard could be a sacred guardian created by the god of snakes, and the amulet could have been granted to the hydra by the god, giving the creature the full benefit of the item.</p>
<p><strong className="hl">Special Abilities:</strong> These monsters include descriptions of the non-mythic monster's special abilities, so you don't need to reference the non-mythic monster in another book to use the mythic monster. In some cases, these descriptions are simplified or shortened to make room for the mythic monster's new abilities. If you have questions about how a monster's special ability works, refer to the full text of the non-mythic monster's original description in the Bestiary.</p>
<p><strong className="hl">Description:</strong> Rather than repeating information about the original, non-mythic monster, this section presents information on the mythic version of the monster, such as suggesting how its origin or its role in the game differs from that of a non-mythic creature of its type. Unless otherwise stated, a mythic monster lives and acts very much like its non-mythic counterpart.</p>
</>};
const _mythic_monster_advancement = {title: "Mythic Monster Advancement", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters"], siblings: ["mythic_monster_origins","mythic_rank","reading_a_mythic_monster_stat_block","mythic_monster_advancement"], subtopics: ["mythic_simple_templates","building_a_mythic_creature","modify_an_existing_monster","create_a_new_monster","mythic_subtype","evaluating_monster_statistics"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 224</Link></p>
<p>This section addresses how to turn a non-mythic monster into a mythic monster and how to create an entirely new mythic creature. Just as characters' abilities depend on their mythic tier, monsters' abilities depend on their mythic rank (MR), with a higher rank meaning a creature has additional mythic abilities.</p>
</>};
const _mythic_simple_templates = {title: "Mythic Simple Templates", parent_topics: ["gm_specific_campaigns","mythic_rules","mythic_monsters","mythic_monster_advancement"], siblings: ["mythic_simple_templates","building_a_mythic_creature","modify_an_existing_monster","create_a_new_monster","mythic_subtype","evaluating_monster_statistics"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 224</Link></p>
<p>The following simple templates can be used to turn any monster into a mythic creature. A creature given one of these templates counts as a mythic creature for the purposes of spells, abilities, and magic items even though it doesn't have the <Link to="/rule/mythic_subtype">mythic subtype</Link>. Note that because it doesn't have the mythic subtype, it doesn't gain the many benefits of having the mythic subtype - the creature only gains the benefits described in the simple template.</p>
<h3 id="rule-mythic_simple_templates-mythic-bonus-hit-points">Mythic Bonus Hit Points</h3>
<p>A creature with one of the mythic templates listed below gains additional hit points according to its Hit Die type. A creature with d6 Hit Dice gains 6 hit points per mythic rank, a creature with d8 Hit Dice gains 8 hit points per rank, and a creature with d10 or d12 Hit Dice gains 10 hit points per rank.</p>
<h3 id="rule-mythic_simple_templates-agile-mr-1-cr-1">Agile (MR 1, CR +1)</h3>
<p>Creatures with the agile template are quick and deadly, moving faster than their normal counterparts and striking with incredible speed and agility. An agile creature's quick and rebuild rules are the same.</p>
<p><strong>Rebuild Rules:</strong> Init +20 bonus; AC +2 dodge bonus; hp mythic bonus hit points; Defensive Abilities evasion (as the <Link to="/class/rogue">rogue</Link> class feature); Speed +30 feet for all movement types (up to double the creature's base movement speed); Special Attacks <Link to="/umr/dual_initiative">dual initiative</Link>.</p>
<h3 id="rule-mythic_simple_templates-arcane-mr-1-or-2-cr-1">Arcane (MR 1 or 2, CR +1)</h3>
<p>Creatures with the arcane template are infused with arcane power, capable of casting a limited number of arcane spells. If the creature has 11 or more Hit Dice, this simple template grants a mythic rank of 2 instead of 1. An arcane creature's quick and rebuild rules are the same.</p>
<p><strong>Rebuild Rules:</strong> AC +2 deflection bonus; hp mythic bonus hit points; SR gains SR equal to its new CR + 11; Special Attacks <Link to="/umr/simple_arcane_spellcasting">mythic magic, simple arcane casting</Link>.</p>
<h3 id="rule-mythic_simple_templates-divine-mr-1-or-2-cr-1">Divine (MR 1 or 2, CR +1)</h3>
<p>Creatures with the divine template can call upon the power of the gods, allowing them to cast a limited number of divine spells. If the creature has 11 or more Hit Dice, this simple template grants a mythic rank of 2 instead of 1. A divine creature's quick and rebuild rules are the same.</p>
<p><strong>Rebuild Rules:</strong> Aura aura of grace (creature and all allies within 10 feet receive a +2 sacred bonus on saving throws - or a profane bonus if the templated creature is evil); AC +2 deflection bonus; hp mythic bonus hit points; Special Attacks <Link to="/umr/simple_divine_spellcasting">mythic magic, simple divine spellcasting</Link>.</p>
<h3 id="rule-mythic_simple_templates-invincible-mr-1-or-2-cr-1">Invincible (MR 1 or 2, CR +1)</h3>
<p>Creatures with the invincible template are incredibly difficult to harm. They can withstand immense punishment and continue to fight. If the creature has 11 or more Hit Dice, this simple template grants a mythic rank of 2 instead of 1. An invincible creature's quick and rebuild rules are the same.</p>
<p><strong>Rebuild Rules:</strong> AC increase natural armor bonus by 2 (or 4 if the creature has 11 or more Hit Dice); hp mythic bonus hit points; Defensive Abilities gains DR and resistance to all types of energy as per Table 6-3, as well as <Link to="/umr/block_attacks">block attacks</Link> and <Link to="/umr/second_save">second save</Link>.</p>
<h4 id="rule-mythic_simple_templates-table-6-3-invincible-template-defenses">Table 6-3: Invincible Template Defenses</h4>
<ScrollContainer id="rule-mythic_simple_templates--table-0"><table>
<thead>
<tr>
<th>Hit Dice</th>
<th>Energy Resistance</th>
<th>DR</th>
</tr>
</thead>
<tbody><tr>
<td>1-4</td>
<td>5</td>
<td>-</td>
</tr>
<tr>
<td>5-10</td>
<td>10</td>
<td>5/Epic</td>
</tr>
<tr>
<td>11+</td>
<td>15</td>
<td>10/Epic</td>
</tr>
</tbody></table></ScrollContainer>
<h3 id="rule-mythic_simple_templates-savage-mr-1-or-2-cr-1">Savage (MR 1 or 2, CR +1)</h3>
<p>Creatures with the savage template are untamed, primordial versions of their non-mythic cousins. Their claws are sharper, their fangs larger, and their hides thicker. If the creature has 11 or more Hit Dice, this simple template grants a mythic rank of 2 instead of 1. A savage creature's quick and rebuild rules are the same.</p>
<p><strong>Rebuild Rules:</strong> AC increase natural armor bonus by 2; hp mythic bonus hit points; Defensive Abilities gains DR and resistance to all types of energy as per Table 6-4; Special Attacks all attacks gain bleed 1 (this stacks with itself), <Link to="/umr/feral_savagery">feral savagery (full attack)</Link>.</p>
<h4 id="rule-mythic_simple_templates-table-6-4-savage-template-defenses">Table 6-4: Savage Template Defenses</h4>
<ScrollContainer id="rule-mythic_simple_templates--table-1"><table>
<thead>
<tr>
<th>Hit Dice</th>
<th>Energy Resistance</th>
<th>DR</th>
</tr>
</thead>
<tbody><tr>
<td>1-4</td>
<td>5</td>
<td>-</td>
</tr>
<tr>
<td>5-10</td>
<td>10</td>
<td>5/Epic</td>
</tr>
<tr>
<td>11+</td>
<td>15</td>
<td>10/Epic</td>
</tr>
</tbody></table></ScrollContainer>
</>};
export default {mythic_rules:_mythic_rules,what_is_mythic:_what_is_mythic,what_makes_mythic_adventures_different:_what_makes_mythic_adventures_different,mythic_versus_non_mythic:_mythic_versus_non_mythic,glossary:_glossary,mythic_heroes:_mythic_heroes,creating_a_mythic_character:_creating_a_mythic_character,mythic_ascension:_mythic_ascension,selecting_a_path:_selecting_a_path,mythic_paths:_mythic_paths,building_a_mythic_creature:_building_a_mythic_creature,modify_an_existing_monster:_modify_an_existing_monster,create_a_new_monster:_create_a_new_monster,mythic_subtype:_mythic_subtype,evaluating_monster_statistics:_evaluating_monster_statistics,base_mythic_abilities:_base_mythic_abilities,gaining_tiers:_gaining_tiers,mythic_hot_spots:_mythic_hot_spots,godlings_of_golarion:_godlings_of_golarion,mythic_feats:_mythic_feats,mythic_spells:_mythic_spells,running_a_mythic_game:_running_a_mythic_game,making_a_mythic_atmosphere:_making_a_mythic_atmosphere,different_scales_of_mythic_campaigns:_different_scales_of_mythic_campaigns,mythic_story_structure:_mythic_story_structure,contact:_contact,awakening:_awakening,journey:_journey,return:_return,life_afterward:_life_afterward,elements_of_a_mythic_adventure:_elements_of_a_mythic_adventure,the_worlds_reaction:_the_worlds_reaction,mythic_themes:_mythic_themes,eldritch_magic:_eldritch_magic,legendary_encounter:_legendary_encounter,lost_inheritance:_lost_inheritance,planar_might:_planar_might,power_of_the_gods:_power_of_the_gods,stolen_might:_stolen_might,designing_encounters_ma:_designing_encounters_ma,rewarding_mythic_characters:_rewarding_mythic_characters,mythic_trials:_mythic_trials,sample_trials:_sample_trials,mythic_boons:_mythic_boons,recurring_mythic_villains:_recurring_mythic_villains,mythic_flaws:_mythic_flaws,ideas_for_mythic_adventures:_ideas_for_mythic_adventures,eternal_gaze:_eternal_gaze,falling_stars:_falling_stars,for_love_of_sport:_for_love_of_sport,legacy_of_earth:_legacy_of_earth,the_nascent_sphere:_the_nascent_sphere,perilous_peaks:_perilous_peaks,unexpected_travels:_unexpected_travels,founts_of_mythic_power:_founts_of_mythic_power,the_cenotaph:_the_cenotaph,doorway_to_the_red_star:_doorway_to_the_red_star,the_mana_wells:_the_mana_wells,the_mordant_spire:_the_mordant_spire,star_towers:_star_towers,the_starstone:_the_starstone,cyclopean_myth_speaking:_cyclopean_myth_speaking,heraldic_trials:_heraldic_trials,mythic_magic_items:_mythic_magic_items,magic_items_ma:_magic_items_ma,legendary_items:_legendary_items,becoming_legendary:_becoming_legendary,legendary_artifacts:_legendary_artifacts,base_legendary_abilities:_base_legendary_abilities,legendary_item_abilities:_legendary_item_abilities,mythic_monsters:_mythic_monsters,mythic_monster_origins:_mythic_monster_origins,mythic_rank:_mythic_rank,reading_a_mythic_monster_stat_block:_reading_a_mythic_monster_stat_block,mythic_monster_advancement:_mythic_monster_advancement,mythic_simple_templates:_mythic_simple_templates}