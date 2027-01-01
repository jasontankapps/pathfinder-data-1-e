import {IonAccordion,IonItem,IonLabel} from '@ionic/react';
import AccordionGroup from '../../components/AccordionGroup';
import Link from '../../components/Link';
import Pair from '../../components/AbPair';
import Ability from '../../components/Ability';
import {Block,Row,Cell} from '../../components/Block';
const _not_found = {title: "Unknown", jsx: <><p>Unable to find the requested mythic path ability.</p>
</>};
const _abundant_casting = {title: "Abundant Casting", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="abundant-casting-ex" icon={["boost"]}>
<Pair single id="abundant-casting-ex">Abundant Casting (Ex)</Pair>
<Pair title="Ability">Whenever you cast a spell that specifically targets a limited number of targets (such as "one creature/level" or "one or more creatures"), add your tier to the number of targets the spell can affect. For example, a 5th-level wizard/1st-tier archmage can target up to six creatures when casting <Link to="/spell/haste">haste</Link> (five from caster level 5th and one from 1st tier).</Pair>
<Pair title="Ability">Alternatively, you can expend one use of mythic power when casting a spell that affects only one target (such as "one creature") to have the spell affect an additional target. If the spell requires you to succeed at a melee touch attack, you must <Link to="/rule/hold_the_charge">hold the charge</Link> in order to make a second touch attack.</Pair>
</Ability>
</>};
const _arcane_endurance = {title: "Arcane Endurance", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="arcane-endurance-ex" icon={["boost"]}>
<Pair single id="arcane-endurance-ex">Arcane Endurance (Ex)</Pair>
<Pair title="Passive Ability">Treat your caster level as 4 higher when determining the duration of spells you cast. This doesn't alter any other variable effects of the spell.</Pair>
</Ability>
</>};
const _bloodline_intensity = {title: "Bloodline Intensity", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="bloodline-intensity-su" icon={["power","magic"]}>
<Pair single id="bloodline-intensity-su" flavor="Your mythic power intensifies your sorcerer bloodline.">Bloodline Intensity (Su)</Pair>
<Pair title="Prerequisites">Bloodline class feature</Pair>
<Pair title="Ability">Select an additional bloodline feat from your bloodline's list of feats. You must meet the prerequisites for that feat.</Pair>
<Pair title="Ability">You can also cast each of your bloodline spells once per day without them counting toward the number of spells you can cast per day.</Pair>
</Ability>
</>};
const _competent_caster = {title: "Competent Caster", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="competent-caster-ex" icon={["def"]}>
<Pair single id="competent-caster-ex">Competent Caster (Ex)</Pair>
<Pair title="Ability">You automatically succeed at <Link to="/rule/concentration">concentration</Link> checks to cast arcane spells.</Pair>
<Pair title="Special">This ability doesn't apply to spells of the highest spell level you can cast.</Pair>
</Ability>
</>};
const _coupled_arcana = {title: "Coupled Arcana", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="coupled-arcana-ex" icon={["power"]}>
<Pair single id="coupled-arcana-ex">Coupled Arcana (Ex)</Pair>
<Pair title="Free Action">Whenever you spend a standard action, move action, or swift action to activate an arcane school power, bardic performance, bloodline power, hex, or magus arcana, you can also activate an ability that uses mythic power.</Pair>
<Pair title="Special">The mythic ability you activate must require the same action type as the other ability you activated or faster (a swift action is faster than a move action, and a move action is faster than a standard action).</Pair>
</Ability>
</>};
const _coupled_phenomena = {title: "Coupled Phenomena", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 29</Link></p>
<Ability id="coupled-phenomena-su" icon={["power"]}>
<Pair single id="coupled-phenomena-su">Coupled Phenomena (Su)</Pair>
<Pair title="Free Action">Whenever you spend a standard action, move action, or swift action to implant a mesmerist trick (including masterful tricks), or use a discipline power, focus power, spirit power, touch treatment, or utility wild talent, you can also activate an ability that uses mythic power.</Pair>
<Pair title="Special">The mythic ability you activate must require the same action type as the other ability you activated or a faster one (a swift action is faster than a move action, and a move action is faster than a standard action).</Pair>
</Ability>
</>};
const _crafting_mastery = {title: "Crafting Mastery", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="crafting-mastery-ex" icon={["power","roll","boost"]}>
<Pair single id="crafting-mastery-ex">Crafting Mastery (Ex)</Pair>
<Pair title="Ability">You can craft any magic item as if you had the necessary item creation feats. If you actually have the item creation feat needed for a magic item you're crafting, whenever you attempt a skill check to create that item, roll twice and use the higher result, and you make twice as much progress on the item for any time spent.</Pair>
<Pair title="Special">This ability does not reduce the item's cost or any other requirements.</Pair>
</Ability>
</>};
const _deep_understanding = {title: "Deep Understanding", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="deep-understanding-ex" icon={["power"]}>
<Pair single id="deep-understanding-ex">Deep Understanding (Ex)</Pair>
<Pair title="Passive Ability">You automatically identify any arcane spell cast within 60 feet of you if it's on your class's spell list and you're of a high enough level to cast it.</Pair>
<Pair title="Ability">Whenever you attempt to identify a non-artifact magic item using <Link to="/spell/detect_magic">detect magic</Link>, you automatically learn its properties and command words in the first round of the spell (no <Link to="/skill/spellcraft">Spellcraft</Link> roll needed), but you can't automatically determine whether it's cursed.</Pair>
</Ability>
</>};
const _eldritch_breach_archmage = {title: "Eldritch Breach", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="eldritch-breach-su" icon={["roll"]}>
<Pair single id="eldritch-breach-su" flavor="You are adept at breaching magical defenses and overcoming resistance to your magic.">Eldritch Breach (Su)</Pair>
<Pair title="Ability">When attempting a caster level check to dispel an effect, overcome spell resistance, or otherwise determine whether your magic affects a target (such as with <Link to="/spell/knock">knock</Link> or <Link to="/spell/neutralize_poison">neutralize poison</Link>), roll twice and take the higher result.</Pair>
</Ability>
</>};
const _elemental_bond = {title: "Elemental Bond", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="elemental-bond-su" icon={["boost","def"]}>
<Pair single id="elemental-bond-su" flavor="You are connected to one of the elemental planes.">Elemental Bond (Su)</Pair>
<Pair title="Choice">Select one elemental plane: air, earth, fire, or water.</Pair>
<Pair title="Ability">Whenever you cast a spell with a descriptor matching your chosen plane, add your tier to your caster level for that spell.</Pair>
<Pair title="Passive Ability">You gain <Link to="/umr/resistance">resistance</Link> 10 against an energy type associated with your chosen plane - electricity for air, acid for earth, fire for fire, and cold for water.</Pair>
<Pair title="At 6th tier">This resistance increases to 20.</Pair>
<Pair title="At 9th tier">This resistance increases to 30.</Pair>
</Ability>
</>};
const _enduring_armor = {title: "Enduring Armor", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 15</Link></p>
<Ability id="enduring-armor-su" icon={["def"]}>
<Pair single id="enduring-armor-su">Enduring Armor (Su)</Pair>
<Pair title="Passive Ability">You are protected by armor made of force. This armor grants you an armor bonus to AC equal to 3 + your tier.</Pair>
<Pair title="Special">This ability is an abjuration effect with a spell level equal to your tier. If this armor is dispelled or otherwise ended, you can reactivate it as a <strong className="hl">swift action</strong>.</Pair>
</Ability>
</>};
const _energy_conversion = {title: "Energy Conversion", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="energy-conversion-su" icon={["magic"]}>
<Pair single id="energy-conversion-su">Energy Conversion (Su)</Pair>
<Pair title="Ability">Whenever you cast a spell with the acid, cold, electricity, or fire descriptor, you can expend one use of mythic power to switch the energy type to a different one of those energy types. If the spell normally has its original energy type as a descriptor, it loses that descriptor and gains the new type as a descriptor. All other effects of the spell remain unchanged.</Pair>
</Ability>
</>};
const _enhance_magic_items_archmage = {title: "Enhance Magic Items", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="enhance-magic-items-ex" icon={["boost","power"]}>
<Pair single id="enhance-magic-items-ex" flavor="Your mythic presence enhances the power of certain magic items.">Enhance Magic Items (Ex)</Pair>
<Pair title="Passive Ability">Add <Link to="/misc/half">half</Link> your tier to the caster level of potions, scrolls, staves, and wands you use.</Pair>
<Pair title="Ability">When using a staff or wand, you may activate the item by expending one use of mythic power instead of one of the item's charges.</Pair>
</Ability>
</>};
const _expanded_implement_knowledge = {title: "Expanded Implement Knowledge", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 29</Link></p>
<Ability id="expanded-implement-knowledge-su" icon={["learn","boost"]}>
<Pair single id="expanded-implement-knowledge-su">Expanded Implement Knowledge (Su)</Pair>
<Pair title="Prerequisites">Access to implement schools</Pair>
<Pair title="Choice">Choose a single implement school you have access to.</Pair>
<Pair title="Ability">For each spell level that you can cast, you add one additional spell from your chosen school of magic to your list of spells known.</Pair>
<Pair title="Ability">Additionally, by expending one use of mythic power as a swift action, you can add 2 points of mental focus to a single implement associated with the chosen implement school. These points of mental focus are created from the expended mythic energy and do not come from your daily allotment of mental focus. You must be touching the implement in which the mental focus will be invested when you use this ability.</Pair>
</Ability>
</>};
const _flash_of_omniscience = {title: "Flash of Omniscience", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="flash-of-omniscience-ex" icon={["boost","magic"]}>
<Pair single id="flash-of-omniscience-ex" flavor="Your ability to recall information is astounding.">Flash of Omniscience (Ex)</Pair>
<Pair title="Passive Ability">When you take 10 on any Intelligence-based skill check, add your tier to the result.</Pair>
<Pair title="Free Action">You can expend one use of mythic power to ask one question as if using <Link to="/spell/divination">divination</Link>. The base chance for a correct answer is 70% + your highest arcane caster level + your tier (maximum 100%). The answer doesn't come from a divine agent, but from your own native understanding; therefore, the answer is never cryptic. If you don't get a correct answer, it's like failing a Knowledge check, and you can't use this ability on this question again.</Pair>
</Ability>
</>};
const _flexible_counterspell_archmage = {title: "Flexible Counterspell", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="flexible-counterspell-su" icon={["def"]}>
<Pair single id="flexible-counterspell-su" flavor="Your mythic power enhances your ability to counter others' spells.">Flexible Counterspell (Su)</Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to attempt to counter a spell. This ability otherwise works like readying an action to <Link to="/rule/counterspells">counter a spell</Link>, except instead of using the exact spell or <Link to="/spell/dispel_magic">dispel magic</Link>, you can instead expend a spell or spell slot of a level equal to or higher than the target spell.</Pair>
</Ability>
</>};
const _flexible_school = {title: "Flexible School", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="flexible-school-ex" icon={["power"]}>
<Pair single id="flexible-school-ex">Flexible School (Ex)</Pair>
<Pair title="Prerequisites">Arcane School class feature</Pair>
<Pair title="Ability">Select one wizard arcane school that is not your arcane school. You gain powers from that arcane school, treating your tier as your wizard level for the purposes of these powers. Once you have chosen the arcane school, it cannot be changed. You cannot select an arcane school that is one of your opposition schools.</Pair>
<Pair title="Special">You can choose this ability up to three times, each time selecting another arcane school other than your own.</Pair>
</Ability>
</>};
const _greater_familiar_link = {title: "Greater Familiar Link", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="greater-familiar-link-su" icon={["def"]}>
<Pair single id="greater-familiar-link-su" flavor="You have bound yourself so deeply to your familiar that your life forces are intertwined.">Greater Familiar Link (Su)</Pair>
<Pair title="Prerequisites">Have a <Link to="/ability/familiar">familiar</Link></Pair>
<Pair title="Passive Ability">Anytime you or your familiar takes damage, you may split the damage evenly between you and your <Link to="/sidekick/familiar">familiar</Link> as if using <Link to="/spell/shield_other">shield other</Link>. Using this ability doesn't require an action, but it works only if you're conscious and both you and your familiar are alive.</Pair>
</Ability>
</>};
const _harmonious_mage = {title: "Harmonious Mage", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="harmonious-mage-ex" icon={["boost"]}>
<Pair single id="harmonious-mage-ex" flavor="Your wizardly studies have moved beyond the concept of opposition schools.">Harmonious Mage (Ex)</Pair>
<Pair title="Prerequisites">Arcane School class ability, not a universalist</Pair>
<Pair title="Ability">Select two opposition schools. These are no longer opposition schools for you, preparing spells from one of these schools now only requires one spell slot of the appropriate level instead of two, and you no longer take the -4 Spellcraft penalty for crafting items from an opposition school.</Pair>
</Ability>
</>};
const _mythic_bloodline = {title: "Mythic Bloodline", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 16</Link></p>
<Ability id="mythic-bloodline-su" icon={["boost"]}>
<Pair single id="mythic-bloodline-su">Mythic Bloodline (Su)</Pair>
<Pair title="Prerequisites">Bloodline class feature</Pair>
<Pair title="Passive Ability"><p>When determining the effects of your bloodline powers, you're considered 4 levels higher. This increases the effects of powers you have access to, but doesn't grant you powers at a lower level than normal.</p>
<p>If you have a sorcerer bloodline power that can be used multiple times per day, such as <em>metamagic adept,</em> you gain a number of extra uses of that power equal to half your tier (minimum 1).</p>
</Pair>
</Ability>
</>};
const _mythic_hexes = {title: "Mythic Hexes", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="mythic-hexes-su" icon={["lower"]}>
<Pair single id="mythic-hexes-su" flavor="Your hexes are more effective against non-mythic targets.">Mythic Hexes (Su)</Pair>
<Pair title="Prerequisites">Hex class feature</Pair>
<Pair title="Passive Ability">When you use a hex that requires a saving throw against a non-mythic target, that target is automatically affected for 1 round (which doesn't count toward the hex's duration) and can't attempt a saving throw to resist the hex. On your turn the next round, the creature attempts its saving throw as normal. If it succeeds at this saving throw, it breaks free of the hex; otherwise, it's affected as normal.</Pair>
<Pair title="Special">You can select this ability twice. If you select it a second time, it also affects your <em>major hexes.</em></Pair>
</Ability>
</>};
const _mythic_school = {title: "Mythic School", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="mythic-school-su" icon={["boost"]}>
<Pair single id="mythic-school-su">Mythic School (Su)</Pair>
<Pair title="Prerequisites"><em>Arcane school</em> class feature</Pair>
<Pair title="Passive Ability"><p>When determining the effects of your arcane school powers, you're considered 4 levels higher. This increases the effects of powers you have access to, but doesn't grant you powers at a lower level than normal.</p>
<p>If you have an arcane school power that can be used multiple times per day, such as <em>blinding ray,</em> you gain a number of extra uses of that power equal <Link to="/misc/half">half</Link> your tier (minimum 1).</p>
</Pair>
</Ability>
</>};
const _necromantic_mastery = {title: "Necromantic Mastery", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 7</Link></p>
<Ability id="necromantic-mastery-su" icon={["boost"]}>
<Pair single id="necromantic-mastery-su">Necromantic Mastery (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via <Link to="/rule/the_cenotaph">The Cenotaph</Link></Pair>
<Pair title="Free Action">When casting a necromancy spell, you can expend one use of mythic power to increase its caster level by your tier (minimum 2).</Pair>
</Ability>
</>};
const _perfect_preparation = {title: "Perfect Preparation", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="perfect-preparation-ex" icon={["power"]}>
<Pair single id="perfect-preparation-ex" flavor="You have discovered the secret to preparing spells without having to refer to outside sources.">Perfect Preparation (Ex)</Pair>
<Pair title="Passive Ability">You no longer need to prepare spells from a spellbook (if you're a magus or wizard) or a familiar (if you're a witch). You still must spend the normal amount of time preparing spells. You may keep or discard your spellbook or familiar.</Pair>
</Ability>
</>};
const _rapid_preparation = {title: "Rapid Preparation", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="rapid-preparation-su" icon={["boost"]}>
<Pair single id="rapid-preparation-su">Rapid Preparation (Su)</Pair>
<Pair title="Ability">You can prepare a spell in an open spell slot in only 1 minute instead of the normal 15 minutes. You can prepare spells in all of your available spell slots in only 15 minutes instead of the normal 1 hour.</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to instantly prepare one spell in an open spell slot.</Pair>
</Ability>
</>};
const _reactive_ward = {title: "Reactive Ward", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 11</Link></p>
<Ability id="reactive-ward-su" icon={["def"]}>
<Pair single id="reactive-ward-su">Reactive Ward (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via <Link to="/rule/the_mana_wells">The Mana Wells</Link></Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to ward against a spell that would require you to make a saving throw. You attempt a <Link to="/skill/spellcraft">Spellcraft</Link> check instead of your saving throw, with a natural 1 automatically failing and a natural 20 automatically succeeding as normal for saving throws. If you succeed at this check against a spell that has a reduced effect with a successful saving throw, it has no effect on you instead. You must choose to use this ability before rolling the saving throw, and you must be capable of using either verbal or somatic components to enact the ward.</Pair>
</Ability>
</>};
const _remixer = {title: "Remixer", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 20</Link></p>
<Ability id="remixer-ex" icon={["magic"]}>
<Pair single id="remixer-ex" flavor="You can instantly remix any potion you touch to alter its effects.">Remixer (Ex)</Pair>
<Pair title="Ability">You can expend one use of mythic power to change the spell or formula contained in a potion or extract to that of any spell or extract you have prepared of the same spell level. The resulting potion uses the caster level of the original potion. The new spell contained in the potion or elixir must be one that could normally serve as a potion.</Pair>
<Pair title="Special">If the effect you are trying to use requires expensive material components, you must provide them at the time of the change. The DC of a Perception check to successfully identify the powers of the potion (normally equal to 15 + the potion's caster level) increases by an amount equal to your tier.</Pair>
</Ability>
</>};
const _resilient_arcana = {title: "Resilient Arcana", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="resilient-arcana-su" icon={["def"]}>
<Pair single id="resilient-arcana-su" flavor="Your spells and effects become more difficult to identify and dispel.">Resilient Arcana (Su)</Pair>
<Pair title="Passive Ability">Add your tier to the DC of any checks to identify your spells, recognize them as they are being cast, or dispel them using <Link to="/spell/dispel_magic">dispel magic</Link> or similar effects.</Pair>
</Ability>
</>};
const _sensory_link = {title: "Sensory Link", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="sensory-link-su" icon={["power"]}>
<Pair single id="sensory-link-su">Sensory Link (Su)</Pair>
<Pair title="Prerequisites">Have a familiar</Pair>
<Pair title="Standard Action">You can see and hear through your familiar's eyes and ears. While using this ability, you can't see or hear using your normal senses. You can speak through your familiar using any language you know, even if the familiar can't normally speak. You may end the link and restore your own senses as another standard action.</Pair>
<Pair title="Ability">While linked, you can expend one use of mythic power to cast a spell and have it originate from your familiar instead of you.</Pair>
</Ability>
</>};
const _shapeshifting_mastery = {title: "Shapeshifting Mastery", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 20</Link></p>
<Ability id="shapeshifting-mastery-ex" icon={["boost"]}>
<Pair single id="shapeshifting-mastery-ex" flavor="Your ability to magically adopt other forms is unparalleled, and you can expertly translate your arcane might into brawn.">Shapeshifting Mastery (Ex)</Pair>
<Pair title="Passive Ability">You add half your tier to the caster level of spells or extracts from the <Link to="/spelldef/polymorph">polymorph</Link> subschool. While under the effects of a spell or extract of the polymorph subschool, you can use your caster level instead of your base attack bonus when making natural attacks that rely on your new form.</Pair>
</Ability>
</>};
const _shifting_mastery = {title: "Shifting Mastery", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="shifting-mastery-su" icon={["power"]}>
<Pair single id="shifting-mastery-su">Shifting Mastery (Su)</Pair>
<Pair title="Ability"><p>Whenever you cast or use an arcane polymorph spell, you can grant the target the ability to expend 1 minute of the spell's duration to assume another form allowed by the spell. Changing form in this way is a <strong className="hl">standard action</strong>. The target can assume another form as often as it likes for the duration of the spell. If you're the target, you can change forms as a <strong className="hl">swift action</strong> rather than a standard action.</p>
<p>If you expend one use of mythic power when you cast the spell, you can also grant the target the ability to assume the shape of one specific individual that the spell could duplicate (for example, the target could use polymorph to assume the form of a specific animal, humanoid, or elemental, but not a dragon because dragon forms aren't allowed by polymorph). This specific creature must be known to you, but it doesn't have to be known by the target. The target gains a +10 bonus on <Link to="/skill/disguise">Disguise</Link> checks to pass as that individual, but <Link to="/skill/bluff">Bluff</Link> checks or knowledge of the individual might be required to make the disguise truly convincing.</p>
</Pair>
</Ability>
</>};
const _spellbane_counterstrike = {title: "Spellbane Counterstrike", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="spellbane-counterstrike-su" icon={["melee"]}>
<Pair single id="spellbane-counterstrike-su" flavor="With a quick sprint, you retaliate against the caster of a spell you countered.">Spellbane Counterstrike (Su)</Pair>
<Pair title="Ability">When you successfully counter a spell, you can move up to your speed as part of the counterspell action, as long as you end your movement with the target of the counterspell within melee reach. Your movement from this ability doesn't count toward your total movement for the round. If the target's casting would have provoked an attack of opportunity, you can immediately take an attack of opportunity against the target.</Pair>
</Ability>
</>};
const _telekinetic_master = {title: "Telekinetic Master", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="telekinetic-master-su" icon={["magic","boost"]}>
<Pair single id="telekinetic-master-su">Telekinetic Master (Su)</Pair>
<Pair title="Standard Action">You can use <Link to="/spell/mage_hand">mage hand</Link> or <Link to="/spell/open_close">open/close</Link> at will, and you can affect unattended magical objects with <em>mage hand.</em> The weight limit for these abilities increases by 5 pounds per tier.</Pair>
<Pair title="Passive Ability">Treat your caster level as 2 levels higher when casting <Link to="/spell/levitate">levitate</Link>, <Link to="/spell/telekinesis">telekinesis</Link>, and similar spells.</Pair>
</Ability>
</>};
const _throw_spell = {title: "Throw Spell", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 17</Link></p>
<Ability id="throw-spell-su" icon={["zap"]}>
<Pair single id="throw-spell-su">Throw Spell (Su)</Pair>
<Pair title="Ability">When casting a melee touch spell, you can expend one use of mythic power to throw that spell as a ranged touch attack. The range of this thrown spell is 10 feet per tier. If the spell allows you to make multiple melee touch attacks, you may make any number of the attacks as melee touch attacks and throw the rest as you see fit.</Pair>
</Ability>
</>};
const _transformative_familiar = {title: "Transformative Familiar", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 20</Link></p>
<Ability id="transformative-familiar-ex" icon={["power"]}>
<Pair single id="transformative-familiar-ex">Transformative Familiar (Ex)</Pair>
<Pair title="Prerequisites">Have a familiar</Pair>
<Pair title="Ability"><p>Your familiar is able to assume the shape of a single masterwork amulet, ring, staff, wand, or weapon. While it's in this form, treat the familiar as an <Link to="/rule/intelligent_magic_item">intelligent magic item</Link> with the familiar's mental ability scores but no magical abilities.</p>
<p>You can add magical enhancements, <Link to="/rule/intelligent_item_powers">intelligent item powers</Link>, and <Link to="/rule/intelligent_item_senses">intelligent item senses</Link> as if you possessed the appropriate crafting feat. (For example, if your familiar transforms into a staff, you could craft it into an intelligent staff of fire as if you possessed the <Link to="/feat/craft_staff">Craft Staff</Link> feat.) You must still pay for enhancements as normal.</p>
<p>As a <strong className="hl">standard action</strong>, the familiar can transform into and out of its item form and does so in such a way that you can have it immediately equipped when the transformation is complete.</p>
</Pair>
<Pair title="Special">While in item form, your familiar retains its original hit points, but gains the <Link to="/rule/hardness">hardness</Link> of the item it transforms into. If your familiar takes enough points of damage in item form to become <Link to="/misc/broken">broken</Link>, it automatically reverts to its familiar form and cannot change to item form again until it is healed to its maximum hit point total.</Pair>
</Ability>
</>};
const _arcane_metamastery = {title: "Arcane Metamastery", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="arcane-metamastery-su" icon={["boost"]}>
<Pair single id="arcane-metamastery-su">Arcane Metamastery (Su)</Pair>
<Pair title="Swift Action">You can expend one use of mythic power and pick any one metamagic feat you know that increases the slot level of the spell by 0 or 1 levels. For the next 10 rounds, you can apply this metamagic feat to any arcane spell you cast without increasing the spell slot used or casting time. You can also use this ability on an arcane spell you cast from a scroll, staff, or wand. You can't have more than one use of this ability active at a time. If you use this ability again, any previous use immediately ends (though this doesn't affect spells already cast).</Pair>
<Pair title="Special">You can select this ability more than once. Each time you select this ability, the maximum spell slot level increase of the metamagic feat you can choose goes up by 1, to a maximum of 4.</Pair>
</Ability>
</>};
const _arcane_potency = {title: "Arcane Potency", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="arcane-potency-su" icon={["learn"]}>
<Pair single id="arcane-potency-su">Arcane Potency (Su)</Pair>
<Pair title="Ability">Choose one of your arcane spellcasting classes. You gain four bonus 1st-level arcane spell slots for that class (like the bonus spells gained from a high ability score). This ability doesn't change your number of spells known.</Pair>
<Pair title="Special">You can select this ability more than once. If you choose the same arcane spellcasting class a second time, you gain four bonus 2nd-level spell slots; if you choose it again, you gain 3rd-level slots for choosing it a third time, and so on. This ability can't grant you bonus spells for a spell level that you don't have the ability to cast.</Pair>
</Ability>
</>};
const _bloodline_immunity = {title: "Bloodline Immunity", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="bloodline-immunity-su" icon={["def"]}>
<Pair single id="bloodline-immunity-su" flavor="The intense power of your sorcerer blood makes you immune to the weapons you rely on.">Bloodline Immunity (Su)</Pair>
<Pair title="Prerequisites">Bloodline class feature</Pair>
<Pair title="Passive Ability">You don't take damage or suffer harmful effects from spells on your bloodline spell list, even ones you aren't of a high enough level to cast.</Pair>
<Pair title="Immediate Action">If you're targeted by any of these spells, you can expend one use of mythic power to turn the spell back upon the original caster as if using <Link to="/spell/spell_turning">spell turning</Link>.</Pair>
<Pair title="Special">Beneficial effects of spells on your bloodline spell list affect you normally.</Pair>
</Ability>
</>};
const _component_freedom = {title: "Component Freedom", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="component-freedom-ex" icon={["boost"]}>
<Pair single id="component-freedom-ex">Component Freedom (Ex)</Pair>
<Pair title="Ability">When you cast an arcane spell, you can ignore one component of the spell: focus, material, somatic, or verbal. You can ignore a focus or material component only if its total value is equal to or less than 100 gp &times; your tier.</Pair>
<Pair title="Special">You can select this ability more than once; each time you take this ability, the number of components you may ignore for each spell you cast increases by 1.</Pair>
</Ability>
</>};
const _eldritch_flight = {title: "Eldritch Flight", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="eldritch-flight-sp-su" icon={["boost","power"]}>
<Pair single id="eldritch-flight-sp-su">Eldritch Flight (Sp, Su)</Pair>
<Pair title="Passive Ability">You gain a bonus on <Link to="/skill/fly">Fly</Link> checks equal to your tier.</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to fly (as the <Link to="/spell/fly">fly</Link> spell) for a number of minutes equal to your tier.</Pair>
<Pair title="At 6th tier">You instead gain a supernatural fly speed of 60 feet (40 feet if you wear medium or heavy armor, or are carrying a medium or heavy load).</Pair>
</Ability>
</>};
const _infectious_spell = {title: "Infectious Spell", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 20</Link></p>
<Ability id="infectious-spell-su" icon={["boost"]}>
<Pair single id="infectious-spell-su" flavor="You know no limits when it comes to the potency and ravaging effects of your spells.">Infectious Spell (Su)</Pair>
<Pair title="Ability"><p>Whenever you cast a spell that specifically targets a limited number of targets (such as "one creature/level" or "one or more creatures") and has a duration longer than 1 round, you can expend one use of mythic power to make the spell <em>infectious.</em></p>
<p>Each round on your turn, so long as at least one creature is still under the effect of the <em>infectious spell,</em> the spell targets one additional enemy per mythic tier you possess. The range of the spell is the same, but it originates from a creature currently affected by the spell (your choice).</p>
<p>A creature affected by an <em>infectious spell</em> suffers all of the effects of the original spell (and may attempt any saving throws as appropriate at the original save DC), but the duration does not reset (meaning the effect ends for all affected targets when the original duration of the spell expires).</p>
</Pair>
<Pair title="Special">A creature can only be targeted by a given <em>infectious spell</em> once per casting. Once a round passes without any additional creatures affected by the spell, the spell stops being <em>infectious.</em> This ability can only affect spells whose level is equal to or less than double your tier.</Pair>
</Ability>
</>};
const _many_forms = {title: "Many Forms", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="many-forms-su" icon={["magic"]}>
<Pair single id="many-forms-su">Many Forms (Su)</Pair>
<Pair title="Ability">You can alter your appearance at will as if using <Link to="/spell/alter_self">alter self</Link>.</Pair>
<Pair title="Ability">You can expend one use of mythic power to change shape as if using <Link to="/spell/polymorph">polymorph</Link>, with a duration of 1 minute per tier. Your caster level for this ability is a number equal to 10 + your tier.</Pair>
<Pair title="At 6th tier">The duration of the polymorph ability increases to 10 minutes per tier.</Pair>
</Ability>
</>};
const _mirror_dodge_archmage = {title: "Mirror Dodge", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="mirror-dodge-su" icon={["def"]}>
<Pair single id="mirror-dodge-su">Mirror Dodge (Su)</Pair>
<Pair title="Immediate Action">When hit by a melee or ranged attack, you can expend one use of mythic power to replace yourself with an illusory duplicate and teleport to any open square within 30 feet of your current position. You take no damage from this attack, which instead destroys your illusory duplicate (similar to <Link to="/spell/mirror_image">mirror image</Link>). Using this ability requires a line of effect to the teleportation target square.</Pair>
</Ability>
</>};
const _mythic_amplification = {title: "Mythic Amplification", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 29</Link></p>
<Ability id="mythic-amplification-su" icon={["boost"]}>
<Pair single id="mythic-amplification-su">Mythic Amplification (Su)</Pair>
<Pair title="Ability">Whenever you cast a psychic spell, you can expend one use of mythic power to apply a single phrenic amplification you know to the spell, without expending any points from your phrenic pool to do so. The phrenic amplification added in this way does not count against the normal limit of one phrenic amplification per spell.</Pair>
</Ability>
</>};
const _mythic_spellpower = {title: "Mythic Spellpower", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="mythic-spellpower-sp" icon={["magic"]}>
<Pair single id="mythic-spellpower-sp">Mythic Spellpower (Sp)</Pair>
<Pair title="Ability">You have a pool of magical power you can draw upon for casting <Link to="/rule/mythic_spells">mythic spells</Link>. Up to twice per day, you can use this power to cast a mythic spell without expending any uses of mythic power.</Pair>
<Pair title="Special">You can select this ability up to three times; each time you do, you gain two additional uses of this ability per day.</Pair>
</Ability>
</>};
const _reverse_scrying = {title: "Reverse Scrying", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="reverse-scrying-su" icon={["magic"]}>
<Pair single id="reverse-scrying-su">Reverse Scrying (Su)</Pair>
<Pair title="Standard Action"><p>When you notice a scrying sensor created by a scrying magical effect, you can expend one use of mythic power to use that sensor to observe its creator. If the initial scrying effect allows the target a saving throw, the sensor's creator can attempt a saving throw with a DC equal to 10 plus double your tier to realize you are attempting to observe it and block this attempt.</p>
<p>If you act strangely once you notice the sensor, its creator might realize you're aware of it; at the GM's discretion, you may need to attempt a <Link to="/skill/bluff">Bluff</Link> check against the creator's Sense Motive.</p>
<p>If your reverse scrying goes unnoticed, you can expend an additional use of mythic power to control what the caster perceives, as if you had cast <Link to="/spell/false_vision">false vision</Link> with a duration of concentration and a caster level equal to double your tier.</p>
</Pair>
</Ability>
</>};
const _speedy_summons = {title: "Speedy Summons", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="speedy-summons-su" icon={["boost"]}>
<Pair single id="speedy-summons-su">Speedy Summons (Su)</Pair>
<Pair title="Ability"><p>When you cast a <Link to="/spell/summon_monster">summon monster</Link> spell, the casting time is 1 standard action instead of 1 round. If you expend one use of mythic power, the casting time becomes 1 swift action.</p>
<p>If you're a <Link to="/class/summoner">summoner</Link>, as a full-round action you can expend one use of mythic power to summon your eidolon.</p>
</Pair>
</Ability>
</>};
const _spell_sieve = {title: "Spell Sieve", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="spell-sieve-sp" icon={["magic"]}>
<Pair single id="spell-sieve-sp">Spell Sieve (Sp)</Pair>
<Pair title="Ability">If you successfully counterspell an arcane spell that is on your spell list and of a level you can cast, you can absorb the countered spell's power and use it for your own purposes. On your next turn, you can cast that spell as a spell-like ability using your arcane spellcaster level as the caster level.</Pair>
</Ability>
</>};
const _tangible_illusion = {title: "Tangible Illusion", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 18</Link></p>
<Ability id="tangible-illusion-su" icon={["magic"]}>
<Pair single id="tangible-illusion-su" flavor="You can temporarily transform an illusory object into a real one.">Tangible Illusion (Su)</Pair>
<Pair title="Full-Round Action">You you can expend one use of mythic power to temporarily transform a single object created by an illusion spell that you cast into a physical, nonmagical version of that object. The object lasts for 10 minutes per tier, after which it reverts to being an illusion (or vanishes, if the duration of the original illusion has expired). During that time, the illusion gains all the physical properties of the depicted illusory object.</Pair>
<Pair title="Special">You must touch the illusion to use this ability, and the object can be no larger than 5 cubic feet per tier. For example, if you create an illusory stone door, you transform it into an actual nonmagical stone door.</Pair>
</Ability>
</>};
const _teleportation_master = {title: "Teleportation Master", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 21</Link></p>
<Ability id="teleportation-master-su" icon={["magic","power"]}>
<Pair single id="teleportation-master-su" flavor="You have become an expert at teleportation magic.">Teleportation Master (Su)</Pair>
<Pair title="Ability">You can expend one use of mythic power when casting any spell of the teleportation subschool to visualize your destination before you fully materialize there, gaining sensory information of the area as though via a <Link to="/spell/clairaudience_clairvoyance">clairaudience/clairvoyance</Link> spell. After gaining this sensory information, you can choose to alter your teleportation destination by up to 100 feet in any direction. The new destination must be a legal location for the effect.</Pair>
</Ability>
</>};
const _channel_power = {title: "Channel Power", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 19</Link></p>
<Ability id="channel-power-su" icon={["boost"]}>
<Pair single id="channel-power-su" flavor="You gain the ability to channel raw arcane power into a spell.">Channel Power (Su)</Pair>
<Pair title="Ability">You can expend one use of mythic power when casting an arcane spell to increase its damage by 50%. If the spell has a duration greater than 1 round, the duration doubles. Any saves required by the spell take a -4 penalty, although for mythic creatures, this penalty is reduced to -2. This spell ignores any spell resistance the targets have, although targets immune to the spell or to magic still retain that protection.</Pair>
</Ability>
</>};
const _divine_knowledge = {title: "Divine Knowledge", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 19</Link></p>
<Ability id="divine-knowledge-ex" icon={["learn"]}>
<Pair single id="divine-knowledge-ex" flavor="You can use arcane power to cast a small number of divine spells.">Divine Knowledge (Ex)</Pair>
<Pair title="Prerequisites">Must be a magus, witch, or wizard</Pair>
<Pair title="Ability">Choose three 1st-level spells from the cleric spell list or three 1st-level spells from the druid spell list. You can add those spells to your spellbook (if you're a magus or wizard) or familiar (if you're a witch) for free and can cast those spells as if they were arcane spells on your class list.</Pair>
<Pair title="Special">You can select this ability up to three times. Each time you select it, you choose three more spells from the same class's spell list (cleric or druid), and the highest spell level you can select from increases by 1 (up to 2nd level the second time and up to 3rd level the third time).</Pair>
</Ability>
</>};
const _dominion_over_outsiders = {title: "Dominion over Outsiders", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 21</Link></p>
<Ability id="dominion-over-outsiders-ex" icon={["boost"]}>
<Pair single id="dominion-over-outsiders-ex" flavor="You have a way with words when dealing with extraplanar forces called to the Material Plane to serve you.">Dominion over Outsiders (Ex)</Pair>
<Pair title="Ability"><p>When bargaining with outsiders called via a <Link to="/spell/planar_binding">planar binding</Link> or similar spell, you add a bonus equal to your tier on Charisma checks against the called creature and on caster level checks to prevent the creature from escaping your magic circle.</p>
<p>In addition, you can expend a number of uses of mythic power equal to half the Hit Dice of the outsider to attempt to bind the outsider to perform a task for up to a year and a day. The creature gains a +5 bonus on the opposed Charisma check to refuse this request. If the outsider agrees to carry out this request, it is bound to perform that task for up to a year and a day or until otherwise released (either by completing the task or by your will).</p>
<p>You cannot regain that use of mythic power until the outsider is released, effectively decreasing your total number of uses of mythic power per day by the number of uses spent to bind the outsider.</p>
</Pair>
</Ability>
</>};
const _eldritch_reciprocation = {title: "Eldritch Reciprocation", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 19</Link></p>
<Ability id="eldritch-reciprocation-su" icon={["down","boost"]}>
<Pair single id="eldritch-reciprocation-su" flavor="You can choose to take extra damage from an arcane spell to replenish mythic power.">Eldritch Reciprocation (Su)</Pair>
<Pair title="Immediate Action"><p>When you are hit by or fail a saving throw against an arcane spell that deals hit point damage, you can choose to take damage as if that spell were affected by the <Link to="/feat/maximize_spell">Maximize Spell</Link> feat. If the spell's damage can't be increased by the Maximize Spell feat or is already under the effect of the Maximize Spell feat, you instead take double damage from it. The spell's damage ignores your spell resistance, energy resistance, energy immunities, and other protections against damage.</p>
<p>If you take at least 25 points of damage from the spell, you regain one use of mythic power.</p>
</Pair>
</Ability>
</>};
const _sanctum = {title: "Sanctum", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 19</Link></p>
<Ability id="sanctum-su" icon={["magic"]}>
<Pair single id="sanctum-su" flavor="You gain access to your own personal extradimensional sanctum.">Sanctum (Su)</Pair>
<Pair title="Ability"><p>By concentrating for 1 minute without interruption, you conjure the door to your own personal sanctum, similar to <Link to="/spell/mages_magnificent_mansion">mage's magnificent mansion</Link>, but with the following differences.</p>
<p>The sanctum takes up a space equal to six 20-foot cubes per tier, shapeable when you first create it as if it were a spell whose area or effect is <Link to="/rule/aiming_a_spell">shapeable</Link>. The sanctum is permanent and persistent, so you can store objects within the sanctum and retrieve them on future visits. The sanctum includes one <Link to="/spell/unseen_servant">unseen servant</Link> per tier.</p>
<p>When you conjure the sanctum's door, you decide which creatures can see and use it (to all other creatures it's invisible and impermeable). The door remains until you dismiss it - a <strong className="hl">standard action</strong> with unlimited range as long as you are on the same plane as the door. If you dismiss the door while you are outside the sanctum, all creatures other than your familiar are immediately shunted outside.</p>
</Pair>
<Pair title="Special">Conjuring the door automatically dismisses any other active door. As a <strong className="hl">full-round action</strong>, your familiar can enter or leave the sanctum from any square adjacent to you, without using the conjured door.</Pair>
</Ability>
</>};
const _star_walker = {title: "Star Walker", topLink: ["Archmage Path Abilities","ability/archmage_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 21</Link></p>
<Ability id="star-walker-su" icon={["power","magic"]}>
<Pair single id="star-walker-su" flavor="You can transform your power to enable you to travel great distances.">Star Walker (Su)</Pair>
<Pair title="Standard Action"><p>You can expend two uses of mythic power to surround yourself with a bubble of air enclosed by a thin iridescent layer of force. While this bubble offers no protection from attacks, you can propel yourself through the air at great speed.</p>
<p>As long as you concentrate, you gain a fly speed of 240 feet per round. If you cease concentrating, the bubble stops and then sinks 30 feet per round until it reaches the ground and collapses; you can expend one use of mythic power before the bubble collapses to regain control.</p>
<p>In the void of outer space, the bubble's speed is much faster. Although exact travel times vary, a trip within a single solar system takes 3d20 hours, while a trip beyond takes 3d20 days (or more, at the GM's discretion). Ceasing concentration while in the void of outer space has no effect on the bubble - it continues traveling in the previously stated direction at the same speed until an outside force slows it down.</p>
<p>The air in the sphere is constantly refreshed and kept at a constant temperature, protecting occupants from the void of space, but not necessarily the harsh climates of other planets or planes.</p>
</Pair>
<Pair title="Special">By expending two additional uses of mythic power, you can increase the size of the bubble to a 10-foot-radius sphere and you can bring along up to 11 Medium creatures within the bubble. Other creatures can enter or exit the bubble freely.</Pair>
</Ability>
</>};
const _aerial_assault = {title: "Aerial Assault", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 20</Link></p>
<Ability id="aerial-assault-su" icon={["melee"]}>
<Pair single id="aerial-assault-su" flavor="You can charge at creatures in the air, or leap across obstacles as part of a charge.">Aerial Assault (Su)</Pair>
<Pair title="Ability"><p>When making a <Link to="/rule/charge">charge</Link> attack, you can expend one use of mythic power to include a single <Link to="/skill/acrobatics">Acrobatics</Link> check made to jump, adding 10 feet per tier to the height or distance you jump. You take no falling damage from the height gained as part of this leap.</p>
<p>If your attack hits, you may deal an amount of additional damage equal to the falling damage appropriate for the height you reached.</p>
<p>Alternatively, you may replace your melee attack from this charge with a <Link to="/rule/grapple">grapple</Link> check. If you successfully grapple a creature, you bring it to the ground with you at the end of your jump, and it takes an appropriate amount of falling damage for the height it was at when you grappled it.</p>
</Pair>
</Ability>
</>};
const _always_a_chance = {title: "Always a Chance", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 20</Link></p>
<Ability id="always-a-chance-ex" icon={["boost"]}>
<Pair single id="always-a-chance-ex">Always a Chance (Ex)</Pair>
<Pair title="Passive Ability">You don't automatically miss when you roll a 1 on an attack roll.</Pair>
</Ability>
</>};
const _always_armed = {title: "Always Armed", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 20</Link></p>
<Ability id="always-armed-ex" icon={["boost"]}>
<Pair single id="always-armed-ex">Always Armed (Ex)</Pair>
<Pair title="Ability">You don't take any penalties from using an <Link to="/misc/improvised_weapon">improvised weapon</Link>. In addition, whenever you confirm a critical hit with an improvised weapon, you can treat its critical multiplier as &times;3 instead of &times;2, but the weapon is destroyed.</Pair>
</Ability>
</>};
const _armor_master_guardian = {title: "Armor Master", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 20</Link></p>
<Ability id="armor-master-ex" icon={["boost"]}>
<Pair single id="armor-master-ex">Armor Master (Ex)</Pair>
<Pair title="Passive Ability">You don't take an armor check penalty or incur an arcane spell failure chance when wearing light armor or using a shield (including a tower shield). In addition, the maximum Dexterity bonus of light armor doesn't apply to you.</Pair>
<Pair title="Special">You can select this ability up to three times. The second time, it also applies to medium armor. The third time, it also applies to heavy armor.</Pair>
</Ability>
</>};
const _backlash = {title: "Backlash", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 21</Link></p>
<Ability id="backlash-ex" icon={["melee"]}>
<Pair single id="backlash-ex" flavor="You strike back at those who penetrate your defenses.">Backlash (Ex)</Pair>
<Pair title="Ability">Whenever an adjacent enemy confirms a critical hit against you, that enemy also provokes an attack of opportunity from you. If you have used all of your attacks of opportunity for the round, you may expend one use of mythic power to make this attack of opportunity anyway.</Pair>
</Ability>
</>};
const _blowback = {title: "Blowback", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 21</Link></p>
<Ability id="blowback-ex" icon={["melee","ranged"]}>
<Pair single id="blowback-ex">Blowback (Ex)</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to make one melee or ranged attack at your full base attack bonus. If the attack hits, your foe is also knocked directly away from you a distance equal to 10 feet per tier. If the foe strikes a solid object before reaching this distance, it takes 1d6 points of bludgeoning damage for every 10 feet it couldn't travel. If it strikes another creature, both it and the creature it strikes take half this damage.</Pair>
</Ability>
</>};
const _burst_through_champion = {title: "Burst Through", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 21</Link></p>
<Ability id="burst-through-ex" icon={["melee","def"]}>
<Pair single id="burst-through-ex">Burst Through (Ex)</Pair>
<Pair title="Ability">When you <Link to="/rule/charge">charge</Link>, you can move through allies and opponents almost as if they were not there to obstruct your path. You can move through squares containing allies freely, but you must succeed at an <Link to="/rule/overrun">overrun</Link> combat maneuver check for each opponent that obstructs your path to the target of your charge. If the result of the check exceeds the opponent's CMD, you may move through the opponent's square and continue toward the target without provoking an attack of opportunity from that opponent. If you fail any of these combat maneuver checks, your movement ends in the square before that opponent, but you may resolve the charge attack against the foe that stopped you.</Pair>
</Ability>
</>};
const _clean_blade = {title: "Clean Blade", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 21</Link></p>
<Ability id="clean-blade-ex" icon={["zap","lower"]}>
<Pair single id="clean-blade-ex">Clean Blade (Ex)</Pair>
<Pair title="Free Action">Whenever you score a critical hit, you can make a ranged touch attack to fling the blood and gore at another opponent within 30 feet. If the touch attack hits, the foe is <Link to="/misc/sickened">sickened</Link> for a number of rounds equal to your tier. If the touch attack is a critical hit, the foe is also <Link to="/misc/blinded">blinded</Link> for the same duration. A blinded foe can spend a full-round action to remove the gore and end the blindness.</Pair>
<Pair title="Special">At the GM's discretion, creatures that are immune to disease, those that live in filth (such as <Link to="/monster/otyugh">otyughs</Link>), or those that revel in bloodshed (such as <Link to="/family/demon">demons</Link>) might be immune to the sickened effect of this ability.</Pair>
</Ability>
</>};
const _climbing_master = {title: "Climbing Master", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 21</Link></p>
<Ability id="climbing-master-ex" icon={["power","boost"]}>
<Pair single id="climbing-master-ex">Climbing Master (Ex)</Pair>
<Pair title="Ability">You gain a climb speed equal to your base land speed and a +8 racial bonus on Climb checks. If you already have a climb speed, your base climb speed increases by 30 feet. In addition, you retain your Dexterity bonus to AC while climbing. You can climb perfectly flat or smooth surfaces, treating them as if they had a Climb DC of 40.</Pair>
</Ability>
</>};
const _crusader = {title: "Crusader", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 21</Link></p>
<Ability id="crusader-ex" icon={["power","boost"]}>
<Pair single id="crusader-ex" flavor="Your prowess and ability draw countless followers to your banner.">Crusader (Ex)</Pair>
<Pair title="Ability"><p>You gain followers as if you had the <Link to="/feat/leadership">Leadership</Link> feat. In addition, you add your tier to your leadership score when determining the number of followers you gain.</p>
<p>Whenever you are within 100 feet of such followers, each follower can use the <em>surge</em> ability once per day without needing to expend mythic power. The followers use the same die type as your <em>surge</em> ability.</p>
</Pair>
<Pair title="Special">If you have or gain the Leadership feat, you gain followers from both this ability and the Leadership feat (in effect doubling the number of followers gained).</Pair>
</Ability>
</>};
const _devastating_smash = {title: "Devastating Smash", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="devastating-smash-su" icon={["boost"]}>
<Pair single id="devastating-smash-su">Devastating Smash (Su)</Pair>
<Pair title="Passive Ability">Whenever you attack a construct or object, treat its <Link to="/rule/hardness">hardness</Link> (or damage reduction in the case of constructs) as 10 less than normal. Add your tier to damage rolls against constructs and objects.</Pair>
<Pair title="Ability">If you expend one use of mythic power as part of an attack against a construct or object, you treat its hardness (or damage reduction) as 0 and add double your tier to damage instead.</Pair>
</Ability>
</>};
const _endless_hatred = {title: "Endless Hatred", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="endless-hatred-ex" icon={["boost"]}>
<Pair single id="endless-hatred-ex">Endless Hatred (Ex)</Pair>
<Pair title="Prerequisites">Favored enemy class feature</Pair>
<Pair title="Free Action">You can expend one use of mythic power to increase all of your favored enemy bonuses by 2 for 1 minute. When you use this ability, for the rest of your turn any attacks you make against a favored enemy bypass all damage reduction.</Pair>
</Ability>
</>};
const _ever_ready_champion = {title: "Ever Ready", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="ever-ready-ex" icon={["boost"]}>
<Pair single id="ever-ready-ex">Ever Ready (Ex)</Pair>
<Pair title="Ability"><p>Whenever you make an attack of opportunity, you gain a bonus on the attack and damage rolls equal to your mythic tier.</p>
<p>You can make attacks of opportunity while flat-footed, even if you don't have the <Link to="/feat/combat_reflexes">Combat Reflexes</Link> feat.</p>
<p>You gain a number of extra attacks of opportunity per round equal to <Link to="/misc/one_third">one-third</Link> of your tier.</p>
</Pair>
</Ability>
</>};
const _flash_of_rage = {title: "Flash of Rage", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="flash-of-rage-ex" icon={["power"]}>
<Pair single id="flash-of-rage-ex">Flash of Rage (Ex)</Pair>
<Pair title="Free Action"><p>Whenever you or an ally within 30 feet is struck by a critical hit, on your next turn you can enter a rage. This rage functions as the <Link to="/class/barbarian">barbarian</Link> class feature, and lasts a number of rounds equal to your tier. You aren't fatigued after this rage.</p>
<p>If you have the rage class feature, these rounds don't count toward your daily uses of that ability, you can use abilities that require patience and concentration while in this rage (although you are still restricted when using your rage class feature normally), and these rounds of rage don't count toward the total number of rounds of rage used when determining how long you are fatigued.</p>
</Pair>
<Pair title="Special">Rounds of rage granted by this ability don't stack, but the duration is reset if another critical hit occurs.</Pair>
</Ability>
</>};
const _impossible_speed = {title: "Impossible Speed", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="impossible-speed-ex" icon={["boost"]}>
<Pair single id="impossible-speed-ex">Impossible Speed (Ex)</Pair>
<Pair title="Ability">Your base land speed increases by 30 feet. In addition, if you expend one use of mythic power, for 1 hour your base land speed increases by 10 feet per mythic tier.</Pair>
</Ability>
</>};
const _imprinting_hand_champion = {title: "Imprinting Hand", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="imprinting-hand-su" icon={["power"]}>
<Pair single id="imprinting-hand-su" flavor="By touching a foe, you can gain knowledge about it, including its weaknesses.">Imprinting Hand (Su)</Pair>
<Pair title="Ability">To use this ability, you must first successfully hit a foe with an unarmed strike, natural weapon, or melee touch attack to make contact, then use this ability as a <strong className="hl">free action</strong>. As long as the target remains within 1 mile of you, you always know the direction and approximate distance to it. If the foe has any weaknesses or vulnerabilities (including a <Link to="/rule/mythic_flaws">mythic flaw</Link>), you immediately know this information.</Pair>
<Pair title="Special">You can maintain this connection with only one creature at a time; if you use this ability on another creature, your connection with the previous creature is lost.</Pair>
</Ability>
</>};
const _juggernaut = {title: "Juggernaut", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 22</Link></p>
<Ability id="juggernaut-ex" icon={["melee"]}>
<Pair single id="juggernaut-ex" flavor={<>Little can stand in your way when you charge forth into battle - even solid doors and walls don't stand a chance. While <Link to="/rule/charging">charging</Link>, you may attempt a free Strength check to break through a single door or wall in your path. You can expend one use of mythic power while performing this charge to gain a +10 circumstance bonus on your Strength check to break the object.~~~If you destroy the object, you can continue your charge as though it were never there. If you fail to destroy the object, your movement ends in the square before that object.</>}>Juggernaut (Ex)</Pair>
<Pair title="Special"><p>Note that destroying integral parts of a structure may trigger a collapse (treat as a cave-in) at the GM's discretion. This ability can be combined with other path abilities and effects that modify charge attacks, such as the <Link to="/mythic/burst_through">burst through</Link> path ability.</p>
<p>You can select this ability up to three times. Each additional time you select it, you may break through one more wall or door during your charge, and the circumstance bonus on your Strength check increases by 10 (to a maximum of a +30 circumstance bonus).</p>
</Pair>
</Ability>
</>};
const _lesson_learned_champion = {title: "Lesson Learned", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="lesson-learned-ex" icon={["def"]}>
<Pair single id="lesson-learned-ex">Lesson Learned (Ex)</Pair>
<Pair title="Passive Ability"><p>Whenever you fail a saving throw against a supernatural or spell-like ability, you gain a +5 bonus on all further saving throws against that ability, including subsequent saves against an ongoing effect, or against the same effect produced by a different source or creature. This bonus lasts for a number of minutes equal to your tier.</p>
<p>For example, if you fail a save against a demon's <Link to="/spell/fireball">fireball</Link> spell-like ability, you gain this bonus against a <em>fireball</em> spell-like ability from any creature; if you fail a save against a <Link to="/family/blue_dragon">blue dragon's</Link> electricity breath weapon, you gain this bonus against all blue dragon electricity breath weapons, but not against a <Link to="/family/black_dragon">black dragon's</Link> acid breath weapon or a <Link to="/monster/gorgon">gorgon's</Link> petrification breath weapon.</p>
</Pair>
<Pair title="Special">If you fail another saving throw against the same ability, the duration of <em>lesson learned</em> resets but the bonus doesn't stack with itself.</Pair>
</Ability>
</>};
const _limitless_range = {title: "Limitless Range", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="limitless-range-ex" icon={["ranged","boost"]}>
<Pair single id="limitless-range-ex">Limitless Range (Ex)</Pair>
<Pair title="Passive Ability">Multiply the range increment on all of your ranged and thrown weapons by 5 feet, and these weapons no longer have a maximum range increment for you. You can throw any melee weapon as if it had a range increment of 20 feet - this increment isn't multiplied by 5, but the weapon doesn't have a maximum range increment.</Pair>
</Ability>
</>};
const _meat_shield = {title: "Meat Shield", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="meat-shield-ex" icon={["def","lower"]}>
<Pair single id="meat-shield-ex" flavor="You can use a creature you're grappling to protect you from harm.">Meat Shield (Ex)</Pair>
<Pair title="Immediate Action">If you're grappling a creature and are attacked with a melee or ranged attack, you can attempt a grapple combat maneuver check against your grappled opponent. If you succeed, the incoming attack targets your grappled opponent instead of you. If you fail, the grappled opponent breaks free from the grapple and the incoming attack targets you as normal.</Pair>
</Ability>
</>};
const _mounted_maniac = {title: "Mounted Maniac", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="mounted-maniac-ex" icon={["lower","aura"]}>
<Pair single id="mounted-maniac-ex" flavor="Your unstoppable momentum while mounted is terrifying.">Mounted Maniac (Ex)</Pair>
<Pair title="Ability">Whenever you charge a creature while mounted, you can attempt an <Link to="/skill/intimidate">Intimidate</Link> check to demoralize all enemies within 30 feet of your target, adding your tier to the result of the check. If you expend one use of mythic power, any creature demoralized by this ability is <Link to="/misc/frightened">frightened</Link> instead of <Link to="/misc/shaken">shaken</Link>. The duration of this condition is dependent upon your check, as noted in the Intimidate skill.</Pair>
</Ability>
</>};
const _mules_strength_champion = {title: "Mule's Strength", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 22</Link></p>
<Ability id="mules-strength-ex" icon={["boost"]}>
<Pair single id="mules-strength-ex">Mule's Strength (Ex)</Pair>
<Pair title="Passive Ability">You treat your Strength score as 5 higher when determining your <Link to="/rule/carrying_capacity">carrying capacity</Link>. This bonus applies to encumbrance, the maximum weight you can lift over your head, dragging and pushing, and so on.</Pair>
<Pair title="Special">You can take this path ability multiple times. Each time you do, you treat your Strength score as an additional 5 points higher when determining your carrying capacity.</Pair>
</Ability>
</>};
const _myth_slayer = {title: "Myth Slayer", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 12</Link></p>
<Ability id="myth-slayer-ex" icon={["boost"]}>
<Pair single id="myth-slayer-ex">Myth Slayer (Ex)</Pair>
<Pair title="Prerequisites">At least 1st tier, gained mythic power from a <Link to="/rule/cyclopean_myth_speaker">cyclopean myth-speaker</Link></Pair>
<Pair title="Ability"><p>When you use the surge mythic ability against a creature whose mythic tier or rank is higher than yours, you add the difference between your tiers as a bonus to the surge result; if the surge applied to an attack roll, the attack also deals additional damage equal to your tier.</p>
<p>In addition, you can use the surge mythic ability twice per day without using one use of mythic power, but only when the roll modified is against a mythic creature.</p>
</Pair>
</Ability>
</>};
const _mythic_ki = {title: "Mythic Ki", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="mythic-ki-su" icon={["boost"]}>
<Pair single id="mythic-ki-su">Mythic Ki (Su)</Pair>
<Pair title="Prerequisites">Ki pool class feature</Pair>
<Pair title="Free Action">You can expend one use of mythic power to regain 2 points in your <em>ki pool</em> (up to your maximum). For the rest of your turn, your successful attacks with unarmed strikes or monk weapons bypass all damage reduction.</Pair>
</Ability>
</>};
const _mythic_rage = {title: "Mythic Rage", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="mythic-rage-su" icon={["boost"]}>
<Pair single id="mythic-rage-su">Mythic Rage (Su)</Pair>
<Pair title="Prerequisites">Rage class feature</Pair>
<Pair title="Free Action">You can expend one use of mythic power to regain 1/4 your maximum number of <em>rage</em> rounds (minimum 4 rounds). For the rest of your turn, your successful attacks while raging bypass all damage reduction.</Pair>
</Ability>
</>};
const _mythic_smite = {title: "Mythic Smite", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="mythic-smite-su" icon={["boost"]}>
<Pair single id="mythic-smite-su">Mythic Smite (Su)</Pair>
<Pair title="Prerequisites">Smite evil class feature</Pair>
<Pair title="Free Action">You can expend one use of mythic power to regain one use of your <em>smite evil</em> ability. For the rest of your turn, your successful attacks against evil creatures bypass all damage reduction.</Pair>
</Ability>
</>};
const _mythic_weapon_training = {title: "Mythic Weapon Training", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="mythic-weapon-training-ex" icon={["power","def"]}>
<Pair single id="mythic-weapon-training-ex">Mythic Weapon Training (Ex)</Pair>
<Pair title="Ability">Select one group of weapons from the list of <Link to="/ability/weapon_groups">fighter weapon groups</Link>. You gain proficiency with all weapons in this group. If you possess a feat such as <Link to="/feat/weapon_focus">Weapon Focus</Link> that requires you to choose a kind of weapon, you can instead apply the effects of that feat to all weapons from that weapon group.</Pair>
<Pair title="Passive Ability">When wielding a weapon from that group, add a number equal to your tier to your CMD against <Link to="/rule/disarm">disarm</Link> and <Link to="/rule/sunder">sunder</Link> attempts made against that weapon.</Pair>
<Pair title="Special">You can select this ability more than once. Each time you select this ability, it applies to a different weapon group.</Pair>
</Ability>
</>};
const _overcharged_blast = {title: "Overcharged Blast", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="overcharged-blast-su" icon={["boost"]}>
<Pair single id="overcharged-blast-su">Overcharged Blast (Su)</Pair>
<Pair title="Free Action"><p>Whenever you use one of your kinetic blasts, you can expend one use of mythic power to apply one additional infusion to the blast, beyond the normal limit of one form infusion and one substance infusion per blast.</p>
<p>Additionally, whenever you use this ability, you reduce the total amount of burn you would accept from the blast by 2 (to a minimum of 0).</p>
</Pair>
</Ability>
</>};
const _punishing_blow = {title: "Punishing Blow", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="punishing-blow-ex" icon={["lower"]}>
<Pair single id="punishing-blow-ex">Punishing Blow (Ex)</Pair>
<Pair title="Ability">Any opponent you hit with a melee or ranged attack loses the benefits of <Link to="/umr/regeneration">regeneration</Link> and <Link to="/umr/fast_healing">fast healing</Link> for 1 round. In addition, if you score a critical hit against the target, it loses the benefit of its damage reduction for 1 round.</Pair>
<Pair title="Special">A creature whose regeneration can't be suppressed or ignored (such as the tarrasque) is immune to this effect.</Pair>
</Ability>
</>};
const _snipers_riposte_champion = {title: "Sniper's Riposte", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 22</Link></p>
<Ability id="snipers-riposte-ex" icon={["def","boost"]}>
<Pair single id="snipers-riposte-ex" flavor="You're an expert at defending yourself while aiming a ranged weapon.">Sniper's Riposte (Ex)</Pair>
<Pair title="Passive Ability">You don't provoke attacks of opportunity from making ranged attacks.</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to negate the <Link to="/skill/stealth">Stealth</Link> check penalty for sniping for 1 round.</Pair>
</Ability>
</>};
const _sunder_storm = {title: "Sunder Storm", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="sunder-storm-ex" icon={["melee"]}>
<Pair single id="sunder-storm-ex">Sunder Storm (Ex)</Pair>
<Pair title="Full-Round Action"><p>You can expend one use of mythic power to attempt a <Link to="/rule/sunder">sunder</Link> combat maneuver against each opponent within reach, selecting one item on each opponent to sunder. The damage from these sunder attempts ignores item <Link to="/rule/hardness">hardness</Link>.</p>
<p>If you destroy an item in this way, you drive the shattered pieces of the item into the flesh of its wearer or wielder, dealing 1d6 + a number of points equal to your tier of piercing damage. This damage bypasses all damage reduction.</p>
</Pair>
</Ability>
</>};
const _swimming_master = {title: "Swimming Master", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="swimming-master-ex" icon={["power","boost"]}>
<Pair single id="swimming-master-ex">Swimming Master (Ex)</Pair>
<Pair title="Ability"><p>You gain a swim speed equal to your base land speed and a +8 racial bonus on Swim checks. If you already have a swim speed, your base swim speed increases by 30 feet. You can <Link to="/misc/hold_your_breath">hold your breath</Link> for a number of minutes equal to 10 &times; your Constitution score, but afterward you must succeed at checks as normal to avoid drowning.</p>
<p>If you expend one use of mythic power, for 1 hour your base swim speed increases by 10 feet per mythic tier.</p>
</Pair>
</Ability>
</>};
const _tear_apart = {title: "Tear Apart", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="tear-apart-ex" icon={["lower"]}>
<Pair single id="tear-apart-ex" flavor="You can attempt to rend the armor of your opponent, reducing its effectiveness.">Tear Apart (Ex)</Pair>
<Pair title="Standard Action">You attempt a <Link to="/rule/sunder">sunder</Link> combat maneuver check against your foe. If the check is successful, reduce the target's armor bonus, natural armor bonus, or shield bonus (your choice) by <Link to="/misc/half">half</Link> your tier (minimum 1). If the creature has an enhancement bonus to the bonus you chose, reduce the normal bonus first, then apply any leftover reduction to the enhancement bonus. You can't reduce the bonus below 0.</Pair>
<Pair title="Special">Armor and shields damaged in this way can be repaired as if they had the <Link to="/misc/broken">broken</Link> condition. Natural armor regains the lost bonus at the rate of 1 point per day. <Link to="/spell/lesser_restoration">Lesser restoration</Link> restores 1d4 points of natural armor bonus, and <Link to="/spell/restoration">restoration</Link> restores all of it.</Pair>
</Ability>
</>};
const _titans_bane_champion = {title: "Titan's Bane", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="titans-bane-ex" icon={["def","power"]}>
<Pair single id="titans-bane-ex">Titan's Bane (Ex)</Pair>
<Pair title="Ability">You can move through the space of any creature two or more size categories larger than you without provoking attacks of opportunity, and you can share such a creature's space. When sharing a larger opponent's space, you gain <Link to="/rule/cover">cover</Link> against all melee and ranged attacks made by the creature, and it is considered flat-footed for the purposes of any melee or ranged attacks you make against it.</Pair>
</Ability>
</>};
const _uncanny_grapple = {title: "Uncanny Grapple", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], tree: ["Master Grappler"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="uncanny-grapple-ex" icon={["melee"]}>
<Pair single id="uncanny-grapple-ex">Uncanny Grapple (Ex)</Pair>
<Pair title="Ability"><p>Upon making a successful <Link to="/rule/grapple">grapple</Link> combat maneuver check against a creature you are grappling, you can perform one of the following actions: throw, crush, or swing.</p>
<p>For a throw, you can throw the target of your grapple up to 10 feet per tier; if the creature strikes a solid object before reaching this distance, it takes 1d6 points of damage per 10 feet of the remaining throwing distance and lands prone.</p>
<p>For a crush, you deal 1d6 points of nonlethal damage per tier.</p>
<p>For a swing, you can use the target as a weapon against another creature, treating the grappled creature as a two-handed weapon. If you succeed at a melee attack against an opponent adjacent to the target, both that opponent and the grappled creature take 1d8 points of bludgeoning damage from this attack + 1&frac12; &times; your Strength modifier.</p>
</Pair>
</Ability>
</>};
const _wall_smasher = {title: "Wall Smasher", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="wall-smasher-ex" icon={["melee"]}>
<Pair single id="wall-smasher-ex">Wall Smasher (Ex)</Pair>
<Pair title="Ability">Whenever you succeed at a <em>ki throw</em> or a <Link to="/rule/bull_rush">bull rush</Link> or <Link to="/rule/reposition">reposition</Link> combat maneuver, you can smash your opponent against a wall (or suitable large obstacle) within the range you could move the target into as a result of the maneuver, dealing unarmed strike damage to your opponent and the wall. If you expend one use of mythic power when you use this ability, this damage ignores the hardness of the wall. If the damage destroys the wall, you move the opponent into the space beyond the wall and it immediately falls <Link to="/rule/prone">prone</Link>.</Pair>
</Ability>
</>};
const _destroyer = {title: "Destroyer", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="destroyer-ex" icon={["boost"]}>
<Pair single id="destroyer-ex">Destroyer (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">Whenever you attack an object, including a held or worn item, you ignore any <Link to="/rule/hardness">hardness</Link> the object might possess. This includes spell effects such as <Link to="/spell/wall_of_force">wall of force</Link>, but not objects that are also creatures, such as <Link to="/monster/animated_object">animated objects</Link>.</Pair>
</Ability>
</>};
const _disabling_strike = {title: "Disabling Strike", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 22</Link></p>
<Ability id="disabling-strike-ex" icon={["lower"]}>
<Pair single id="disabling-strike-ex" flavor="With your mighty strikes, you can brutally batter the limbs of your foes.">Disabling Strike (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Free Action"><p>Whenever you score a successful critical hit against an adjacent creature, you can expend one use of mythic power to potentially disable one of that creature's limbs. Mythic creatures receive a Fortitude save to negate this effect (DC = 10 + your Strength modifier + your tier), while non-mythic creatures do not.</p>
<p>An affected creature takes 1d4 points of <Link to="/rule/constitution_damage">Constitution damage</Link> and one of its limbs (your choice) is mangled. If you choose to disable an arm, the creature drops anything held in that arm, cannot hold items in that arm, and makes natural attacks with that arm at a -4 penalty. If you choose to disable a leg, the target's base movement speed is halved.</p>
<p>These penalties are removed when the Constitution damage taken from this ability is healed. Foes that are immune to critical hits are immune to this ability, as are those with unusual anatomies (subject to GM discretion).</p>
</Pair>
</Ability>
</>};
const _elemental_fury = {title: "Elemental Fury", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="elemental-fury-su" icon={["def","melee","ranged"]}>
<Pair single id="elemental-fury-su" flavor="You can cause your body to erupt with elemental power.">Elemental Fury (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Move-Equivalent Action">You can expend one use of mythic power and pick one of the following energy types: acid, cold, electricity, or fire. For a number of rounds equal to your tier, you are immune to this energy type and all of your melee and ranged attacks deal an extra 1d6 points of damage of this energy type. On a critical hit, this extra energy damage increases to 3d6.</Pair>
</Ability>
</>};
const _fleet_warrior = {title: "Fleet Warrior", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 23</Link></p>
<Ability id="fleet-warrior-ex" icon={["power","melee"]}>
<Pair single id="fleet-warrior-ex">Fleet Warrior (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">When making a full attack, you can move up to your speed either before or after your attacks. This movement provokes attacks of opportunity as normal.</Pair>
</Ability>
</>};
const _groundshaker = {title: "Groundshaker", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 22</Link></p>
<Ability id="groundshaker-su" icon={["aura","lower"]}>
<Pair single id="groundshaker-su">Groundshaker (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to stomp or punch the ground with mighty force, forcing creatures within 5 feet per tier to attempt a Reflex save (DC = 10 + your tier + your Strength modifier). Non-mythic creatures that fail their saves fall <Link to="/rule/prone">prone</Link> and are <Link to="/misc/staggered">staggered</Link> for 1 round. Non-mythic creatures that succeed at their saves and mythic creatures that fail are staggered for 1 round. Mythic creatures that succeed at their saves are unaffected. You are not affected by this ability, and you may designate a number of creatures up to your tier to also not be affected.</Pair>
</Ability>
</>};
const _incredible_parry_champion = {title: "Incredible Parry", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 22</Link></p>
<Ability id="incredible-parry-ex" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="incredible-parry-ex">Incredible Parry (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">You gain the <Link to="/pclass/duelist">duelist's</Link> <em>parry</em> ability, and may expend one use of mythic power to add your tier to the parry roll. If you already have the duelist's <em>parry</em> ability, you can use <em>incredible parry</em> and <em>duelist's parry</em> in the same round, electing to not make two attacks and instead parrying up to two attacks.</Pair>
</Ability>
<Ability id="parry-ex" extraClasses="subAbility" icon={["def"]}>
<Pair single id="parry-ex" flavor="Text from the prestige class ability">Parry (Ex)</Pair>
<Pair title="Ability"><p>Whenever the duelist takes a full attack action with a light or one-handed piercing weapon, she can elect not to take one of her attacks. At any time before her next turn, she can attempt to parry an attack against her or an adjacent ally as an <strong className="hl">immediate action</strong>. To parry the attack, the duelist makes an attack roll, using the same bonuses as the attack she chose to forego during her previous action. If her attack roll is greater than the roll of the attacking creature, the attack automatically misses.</p>
<p>For each size category that the attacking creature is larger than the duelist, the duelist takes a -4 penalty on her attack roll. The duelist also takes a -4 penalty when attempting to parry an attack made against an adjacent ally.</p>
<p>The duelist must declare the use of this ability after the attack is announced, but before the roll is made.</p>
</Pair>
</Ability>
</>};
const _maneuver_expert = {title: "Maneuver Expert", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 24</Link></p>
<Ability id="maneuver-expert-ex" icon={["def","boost"]}>
<Pair single id="maneuver-expert-ex">Maneuver Expert (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">You do not provoke any attacks of opportunity when you attempt a combat maneuver check.</Pair>
<Pair title="Free Action">You can expend one use of your mythic power whenever you attempt a combat maneuver check to gain the benefits of the Improved and Greater feats tied to that maneuver. You must decide to use this ability before making the roll.</Pair>
</Ability>
</>};
const _master_grappler = {title: "Master Grappler", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 23</Link></p>
<Ability id="master-grappler-ex" icon={["boost"]}>
<Pair single id="master-grappler-ex" flavor="You are a legendary wrestler, and few can withstand your mighty throws, holds, and blows.">Master Grappler (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher; <Link to="/mythic/uncanny_grapple">uncanny grapple</Link> champion path ability</Pair>
<Pair title="Ability"><p>While using the <em>uncanny grapple</em> path ability, if you throw a creature into a solid object, that object takes the same amount of damage as the creature; if this is enough to break the object, the creature continues to move through it.</p>
<p>If you throw the creature into another creature, resolve the attack as a <Link to="/rule/bull_rush">bull rush</Link> by you, except the thrown creature moves with the bull rush and does not incur any attacks of opportunity for moving through threatened squares.</p>
<p>If you crush the creature, you can choose to deal either 1d6 points of lethal damage per tier or 1d8 points of nonlethal damage per tier, and you can limit the damage you deal to the amount required to render the target unconscious.</p>
<p>If you swing the creature as a weapon, add your tier to the amount of damage you deal to both creatures; if you score a critical hit, the target of the swing attack also takes damage from a melee natural attack from the creature you are swinging (if it has one; choose randomly if it has more than one).</p>
</Pair>
</Ability>
</>};
const _maximized_critical = {title: "Maximized Critical", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 24</Link></p>
<Ability id="maximized-critical-ex" icon={["boost"]}>
<Pair single id="maximized-critical-ex">Maximized Critical (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">Whenever you score a critical hit, the weapon's damage result is always the maximum possible amount you could roll. This doesn't affect other dice added to the damage, such as from sneak attack or the <Link to="/magic-enh/flaming">flaming</Link> weapon special ability. For example, if you score a critical hit with a longsword (1d8/&times;2), treat the sword's damage dice as if you had rolled 8 both times, then add any other damage bonuses that you would normally apply to a critical hit.</Pair>
</Ability>
</>};
const _mighty_hurler_champion = {title: "Mighty Hurler", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 23</Link></p>
<Ability id="mighty-hurler-ex" icon={["power"]}>
<Pair single id="mighty-hurler-ex">Mighty Hurler (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">You gain the <Link to="/umr/rock_throwing">rock throwing</Link> and <Link to="/umr/rock_catching">rock catching</Link> universal monster abilities. The range increment of your rock throwing ability is 10 feet per tier. You can use these abilities with any solid, mostly inflexible object, not just rocks. The maximum size of an object you can throw is two size categories smaller than you.</Pair>
<Pair title="Special">You can take this ability three times. Each additional time you select it, the range increment increases by an additional 10 feet per tier and the maximum size of an object you can throw increases by one size category.</Pair>
</Ability>
</>};
const _penetrating_damage = {title: "Penetrating Damage", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 24</Link></p>
<Ability id="penetrating-damage-su" icon={["lower"]}>
<Pair single id="penetrating-damage-su">Penetrating Damage (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">Whenever you deal damage to a creature with damage reduction, you can overcome one of the following types of damage reduction: chaotic, cold iron, evil, good, lawful, magic, or silver. You can change this type with each attack.</Pair>
<Pair title="Special">This ability only aids in overcoming one type of damage reduction; if the creature's damage reduction requires a combination of different types of damage, you must be able to overcome the other types using other means.</Pair>
</Ability>
</>};
const _precision = {title: "Precision", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 24</Link></p>
<Ability id="precision-ex" icon={["boost"]}>
<Pair single id="precision-ex" flavor="Your deadly attacks are far more likely to hit their target than those of others.">Precision (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>Whenever you make a full attack, your attack bonus on the additional attacks you gain by having a high base attack bonus is 5 higher. This ability can't give any of these attacks a higher attack bonus than your base attack bonus.</p>
<p>For example, a 12th-level fighter normally has a base attack bonus of +12/+7/+2; with this ability, his base attack bonus is +12/+12/+7.</p>
<p>This ability doesn't reduce the penalties from two-weapon fighting or other situational penalties on attack rolls (such as <Link to="/feat/combat_expertise">Combat Expertise</Link>, <Link to="/feat/power_attack">Power Attack</Link>, fighting defensively, or harmful conditions).</p>
</Pair>
<Pair title="Special">You can select this ability more than once. Each time you select it, the attack bonus on additional attacks increases by another 5.</Pair>
</Ability>
</>};
const _titans_rage = {title: "Titan's Rage", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 24</Link></p>
<Ability id="titans-rage-su" icon={["magic"]}>
<Pair single id="titans-rage-su">Titan's Rage (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">As a <strong className="hl">standard action</strong> (or a <strong className="hl">free action</strong> if you have the <em>rage</em> class feature), you can expend one use of mythic power to increase your size to one size category larger. This grants you a +4 size bonus to Strength and Constitution, imposes a -2 penalty to Dexterity, grants you a +2 natural armor bonus, increases your natural reach by 5 feet, and increases your weapon damage based on the new size of your weapons.</Pair>
<Pair title="Special">This size increase lasts a number of rounds equal to your tier, and doesn't stack with any other spell or ability that alters your size.</Pair>
</Ability>
</>};
const _to_the_death_champion = {title: "To the Death", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 24</Link></p>
<Ability id="to-the-death-ex" icon={["def"]}>
<Pair single id="to-the-death-ex" flavor="You can shrug off wounds that others would find devastating.">To the Death (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">When below 0 hit points, you don't fall unconscious, but are instead <Link to="/misc/staggered">staggered</Link>. You lose 1 hit point at the end of each turn when you take a standard action while staggered in this way.</Pair>
</Ability>
</>};
const _unorthodox_infusion = {title: "Unorthodox Infusion", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="unorthodox-infusion-su" icon={["power"]}>
<Pair single id="unorthodox-infusion-su" flavor="You learn to master an infusion beyond those that normally apply to the elements in which you specialize.">Unorthodox Infusion (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">You learn a new infusion of your choice, regardless of that infusion's associated blasts. You can apply the chosen infusion to any blasts you are capable of using, even if they are not one of that infusion's associated blasts.</Pair>
</Ability>
</>};
const _unstoppable_shot = {title: "Unstoppable Shot", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 24</Link></p>
<Ability id="unstoppable-shot-ex" icon={["line"]}>
<Pair single id="unstoppable-shot-ex" flavor="You can use a ranged or thrown weapon to make a single powerful shot that shoots through all creatures in a line.">Unstoppable Shot (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Standard Action">Make a single ranged attack roll and resolve the attack against all targets in a straight line up to the maximum range of your weapon, stopping at any barrier the attack couldn't penetrate. Roll damage once and apply that damage to each creature hit by the attack.</Pair>
<Pair title="Special">Before making the attack roll, you can expend one use of mythic power to bend the path of the attack up to two times as it strikes targets or objects. Each deflection can alter the line of the attack up to 90 degrees, allowing you to shoot around corners or cover.</Pair>
</Ability>
</>};
const _critical_master = {title: "Critical Master", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 25</Link></p>
<Ability id="critical-master-ex" icon={["boost"]}>
<Pair single id="critical-master-ex">Critical Master (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">Whenever you roll a critical threat against a non-mythic creature, you automatically confirm the critical hit and deal the maximum amount of damage to that creature.</Pair>
<Pair title="Special">This ability can be selected twice. The second time it is selected, it also applies to mythic creatures.</Pair>
</Ability>
</>};
const _fistful_of_daggers = {title: "Fistful of Daggers", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 25</Link></p>
<Ability id="fistful-of-daggers-ex" icon={["cone"]}>
<Pair single id="fistful-of-daggers-ex">Fistful of Daggers (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability"><p>When you could make a full attack with thrown weapons, you can instead make a single attack roll at your highest attack bonus and apply the result to any number of creatures in a 30-foot cone. Roll damage once and deal it to all creatures hit by the attack. This attack can't deal <Link to="/misc/precision_damage">precision damage</Link>.</p>
<p>You must throw one weapon at each target. Use the bonuses to attack and damage from the least powerful weapon thrown (for example, if you have one +2 dagger and 20 masterwork daggers, the attacks are treated as masterwork daggers).</p>
<p>Apply any effects of <Link to="/rule/concealment">concealment</Link> for individual targets as normal. If the attack roll is a critical threat, choose one target you hit and attempt to confirm the critical against that target.</p>
</Pair>
</Ability>
</>};
const _kinetic_font = {title: "Kinetic Font", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="kinetic-font-su" icon={["boost"]}>
<Pair single id="kinetic-font-su">Kinetic Font (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to open up a wellspring of kinetic energy within yourself. Each round, beginning on the round in which you use this ability, you can reduce the total amount of burn you would take for a single blast or utility wild talent by 1, to a minimum of 0. This effect lasts a number of rounds equal to half your mythic tier.</Pair>
</Ability>
</>};
const _perfect_strike = {title: "Perfect Strike", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 25</Link></p>
<Ability id="perfect-strike-ex" icon={["boost"]}>
<Pair single id="perfect-strike-ex">Perfect Strike (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to deliver a <em>perfect strike.</em> A <em>perfect strike</em> attack is made using your full base attack bonus. If the attack hits, it deals double the normal amount of damage, and this damage bypasses all damage reduction and hardness. If the <em>perfect strike</em> is a critical hit, increase the critical multiplier for the attack by 1 (so a &times;2 weapon deals &times;3 damage). Damage that isn't multiplied on a critical hit isn't multiplied on a <em>perfect strike.</em></Pair>
<Pair title="Special"><em>Perfect strike</em> can be used in conjunction with any <em>champion's strike</em> if you expend uses of mythic power for each ability separately.</Pair>
</Ability>
</>};
const _seven_league_leap = {title: "Seven-League Leap", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 23</Link></p>
<Ability id="seven-league-leap-ex" icon={["boost","power"]}>
<Pair single id="seven-league-leap-ex" flavor="Your leap is so mighty that you defy gravity.">Seven-League Leap (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Passive Ability">Add your tier to <Link to="/skill/acrobatics">Acrobatics</Link> checks made to jump. The distance you can jump in a round is not limited by your movement speed.</Pair>
<Pair title="Ability"><p>If you are carrying no more than a light load, you can expend one use of mythic power to make a powerful jump that lets you sail through the air. In order to use this ability, you must be able to run in a straight line for 1 minute. Any obstacles or impediments that prevent you from completing this sprint uninterrupted prevent you from being able to use this ability, though the expenditure of mythic power is not wasted.</p>
<p>At the end of your 1-minute sprint, you attempt an Acrobatics check and leap a distance up to half the check's result in miles, rounded down to the nearest mile (for example, an Acrobatics check result of 29 would allow you to jump 14 miles). This trip takes 1 round per mile, and you reach a maximum height at the apex of your arc equal to half the distance traveled. You do not take falling damage from using this ability.</p>
<p>You must have a clear arc of travel to complete this jump; if you strike an obstacle mid-jump, you and the obstacle each take a number of points of damage equal to 1d8 &times; the number of miles you have left to travel. If this damage destroys the obstacle, you continue your jump; otherwise, your jump comes to an end and you fall, taking falling damage as appropriate.</p>
<p>You cannot aim this leap accurately, and always land 50 to 5,000 feet (5d%) from your intended destination.</p>
</Pair>
</Ability>
</>};
const _shatter_spells = {title: "Shatter Spells", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 25</Link></p>
<Ability id="shatter-spells-su" icon={["melee","touch"]}>
<Pair single id="shatter-spells-su">Shatter Spells (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability"><p>You can destroy a magical effect (whether it's on a creature or an independent effect such as a <Link to="/spell/wall_of_fire">wall of fire</Link>) by attacking it with an unarmed strike or natural weapon. You must succeed at a melee touch attack against the creature or effect and expend one use of mythic power. If this attack hits, the creature or effect is subject to targeted <Link to="/spell/greater_dispel_magic">greater dispel magic</Link>, using double your tier as your caster level.</p>
<p>If you dispel an effect, you suffer no harmful effects from touching it. If the effect is on a creature, the creature takes 1 point of damage per spell level of each effect dispelled.</p>
</Pair>
</Ability>
</>};
const _sweeping_strike = {title: "Sweeping Strike", topLink: ["Champion Path Abilities","ability/champion_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 25</Link></p>
<Ability id="sweeping-strike-su" icon={["melee","aura"]}>
<Pair single id="sweeping-strike-su" flavor="Even when you're swarmed, your foes are not safe from danger.">Sweeping Strike (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">Whenever you could make a full attack, you may instead make a single attack at your highest attack bonus and apply the results to all opponents within your reach. Roll damage once and apply it to all opponents hit by the attack. This attack can't deal precision damage. If the attack roll is a critical threat, choose one target you hit and attempt to confirm the critical against that target.</Pair>
</Ability>
</>};
const _adamantine_mind = {title: "Adamantine Mind", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 26</Link></p>
<Ability id="adamantine-mind-ex" icon={["def","lower"]}>
<Pair single id="adamantine-mind-ex" flavor="Your mind is as hard as any armor, and is dangerous to engage.">Adamantine Mind (Ex)</Pair>
<Pair title="Passive Ability">You gain a bonus equal to your tier on saving throws against mind-affecting effects. Whenever you succeed at a save against a mind-affecting effect, the creature attacking you with that effect must succeed at a Will save (at the same DC) or be <Link to="/misc/stunned">stunned</Link> for 1 round.</Pair>
</Ability>
</>};
const _additional_call = {title: "Additional Call", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="additional-call-ex" icon={["power"]}>
<Pair single id="additional-call-ex">Additional Call (Ex)</Pair>
<Pair title="Ability">You learn an additional <em>guardian's call</em> ability.</Pair>
<Pair title="Special">You can select this ability twice.</Pair>
</Ability>
</>};
const _affliction_resistance = {title: "Affliction Resistance", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 24</Link></p>
<Ability id="affliction-resistance-ex" icon={["def"]}>
<Pair single id="affliction-resistance-ex" flavor="Your body is honed to fight off even the most virulent illnesses.">Affliction Resistance (Ex)</Pair>
<Pair title="Passive Ability"><p>Whenever you succeed at a saving a throw against a disease or poison, you become immune to that disease or poison for a number of hours equal to half your tier.</p>
<p>If you are affected by the disease or poison and succeed at a saving throw to cure it, you automatically cure yourself of the affliction (even if it would normally require more than one saving throw to cure), and you become immune to it for a number of hours equal to half your tier.</p>
</Pair>
</Ability>
</>};
const _armor_master = {title: "Armor Master", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="armor-master-ex" icon={["boost"]}>
<Pair single id="armor-master-ex">Armor Master (Ex)</Pair>
<Pair title="Passive Ability">You don't take an armor check penalty or incur an arcane spell failure chance when wearing light armor or using a shield (including a tower shield). In addition, the maximum Dexterity bonus of light armor doesn't apply to you.</Pair>
<Pair title="Special">You can select this ability up to three times. The second time, it also applies to medium armor. The third time, it also applies to heavy armor.</Pair>
</Ability>
</>};
const _armored_might = {title: "Armored Might", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="armored-might-ex" icon={["def"]}>
<Pair single id="armored-might-ex">Armored Might (Ex)</Pair>
<Pair title="Passive Ability">You treat the armor bonus from your armor as 50% higher than normal, to maximum increase of half your tier (minimum 1). For example, if you are 4th tier and wearing +2 breastplate, you treat the armor's +6 armor bonus as +8 (50% of +6 is +3, limited to +2 by half your tier).</Pair>
</Ability>
</>};
const _avenging_maneuver = {title: "Avenging Maneuver", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="avenging-maneuver-ex" icon={["melee"]}>
<Pair single id="avenging-maneuver-ex" flavor="Taking grievous wounds only empowers you.">Avenging Maneuver (Ex)</Pair>
<Pair title="Ability">Any creature that confirms a critical hit with a melee attack against you provokes an attack of opportunity from you. You can use this attack of opportunity only to attempt a <Link to="/rule/bull_rush">bull rush</Link>, <Link to="/rule/disarm">disarm</Link>, <Link to="/rule/sunder">sunder</Link>, or <Link to="/rule/trip">trip</Link> combat maneuver check. You don't provoke attacks of opportunity for attempting this combat maneuver check.</Pair>
</Ability>
</>};
const _borrow_elements = {title: "Borrow Elements", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="borrow-elements-su" icon={["melee"]}>
<Pair single id="borrow-elements-su" flavor="When you take energy damage, you store some of this energy within yourself and can direct it outward through your attacks.">Borrow Elements (Su)</Pair>
<Pair title="Ability">Whenever you take acid, cold, electricity, fire, or sonic damage, you gain an amount of energy of that type equal to &frac12; the damage taken (after any resistances or immunities are applied). Whenever you hit with a melee attack, you may expend 5 points from the pool of one energy type to have the attack deal an additional 1d6 points of energy damage of that type.</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to release all stored energy of one type as a ray with a 60-foot range. The ray deals 1d6 points of energy damage for every 5 points of energy stored.</Pair>
<Pair title="Special">If unused, the stored energy harmlessly dissipates 1 minute after the last time you took energy damage of any type.</Pair>
</Ability>
</>};
const _burst_through = {title: "Burst Through", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="burst-through-ex" icon={["melee","def"]}>
<Pair single id="burst-through-ex">Burst Through (Ex)</Pair>
<Pair title="Ability">Whenever you <Link to="/rule/charge">charge</Link>, you can move through squares containing allies and opponents almost as if they were not obstructing your charge. You can move through squares containing allies freely, but you must succeed at an <Link to="/rule/overrun">overrun</Link> combat maneuver check for each opponent that obstructs your path to the target of your charge. If the result of the check exceeds the opponent's CMD, you may move through the opponent's square and continue toward the target without provoking an attack of opportunity from that opponent. If you fail any of these combat maneuver checks, your movement ends in the square before that opponent, but you may resolve the charge attack against the foe that stopped you.</Pair>
</Ability>
</>};
const _draw_fire = {title: "Draw Fire", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="draw-fire-su" icon={["protect"]}>
<Pair single id="draw-fire-su">Draw Fire (Su)</Pair>
<Pair title="Immediate Action">When an ally within 30 feet is targeted with a ranged weapon attack, you can have that attack target you instead. If you would normally be out of range for that attack, the attack is able to hit you as if you were at maximum range.</Pair>
<Pair title="Special">You can use this ability without using an immediate action by expending one use of mythic power.</Pair>
</Ability>
</>};
const _empathic_healing_guardian = {title: "Empathic Healing", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 27</Link></p>
<Ability id="empathic-healing-su" icon={["protect","aid"]}>
<Pair single id="empathic-healing-su">Empathic Healing (Su)</Pair>
<Pair title="Ability"><p>You can expend one use of mythic power to transfer up to 10 points of damage per tier from a touched ally to yourself, healing the target and damaging you. This transferred damage bypasses all effects that reduce or negate hit point damage (such as damage reduction).</p>
<p>Alternatively, you can expend two uses of mythic power to transfer an ongoing disease or poison from a touched ally to yourself, which halts ongoing effects on the target from that affliction and requires you to attempt any remaining saves against it. If you're immune to the disease or poison, transferring it to yourself destroys the affliction.</p>
</Pair>
</Ability>
</>};
const _ever_ready = {title: "Ever Ready", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 28</Link></p>
<Ability id="ever-ready-ex" icon={["boost","melee"]}>
<Pair single id="ever-ready-ex">Ever Ready (Ex)</Pair>
<Pair title="Ability"><p>Whenever you make an attack of opportunity, you gain a bonus on the attack and damage rolls equal to your mythic tier.</p>
<p>You can make attacks of opportunity while flat-footed, even if you don't have the <Link to="/feat/combat_reflexes">Combat Reflexes</Link> feat.</p>
<p>You gain a number of extra attacks of opportunity per round equal to <Link to="/misc/one_third">one-third</Link> of your tier.</p>
</Pair>
</Ability>
</>};
const _fast_healing = {title: "Fast Healing", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 28</Link></p>
<Ability id="fast-healing-ex" icon={["def"]}>
<Pair single id="fast-healing-ex">Fast Healing (Ex)</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to gain <Link to="/umr/fast_healing">fast healing</Link> 5 for 1 minute.</Pair>
<Pair title="Special">This ability can be taken a second time at 3rd tier or higher and a third time at 6th tier or higher. Each additional time you take this ability, the fast healing increases by 5.</Pair>
</Ability>
</>};
const _guarded_gathering = {title: "Guarded Gathering", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="guarded-gathering-su" icon={["def"]}>
<Pair single id="guarded-gathering-su">Guarded Gathering (Su)</Pair>
<Pair title="Prerequisites">Gather Power class feature</Pair>
<Pair title="Passive Ability">Whenever you use your <em>gather power</em> class feature, the gathered energy swirls around you, forming a protective barrier. You gain a deflection bonus to AC equal to half your mythic tier (rounded down, minimum 1).</Pair>
</Ability>
</>};
const _guardians_shout = {title: "Guardian's Shout", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 28</Link></p>
<Ability id="guardians-shout-ex" icon={["protect","aura"]}>
<Pair single id="guardians-shout-ex" flavor="Your warning shouts keep allies from danger.">Guardian's Shout (Ex)</Pair>
<Pair title="Ability">Whenever you attempt a Reflex save to avoid an effect that affects multiple creatures, you can expend one use of your mythic power to call out a warning to your allies. Any allies within 100 feet who can hear you gain a bonus equal to your tier on their saving throws against that effect.</Pair>
</Ability>
</>};
const _immovable = {title: "Immovable", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 28</Link></p>
<Ability id="immovable-su" icon={["def"]}>
<Pair single id="immovable-su">Immovable (Su)</Pair>
<Pair title="Passive Ability">Add your tier to your CMD whenever an enemy attempts a <Link to="/rule/bull_rush">bull rush</Link>, <Link to="/rule/drag">drag</Link>, <Link to="/rule/reposition">reposition</Link>, or <Link to="/rule/trip">trip</Link> combat maneuver check against you.</Pair>
<Pair title="Immediate Action">If the check is successful, you can expend one use of mythic power to cause it to fail instead.</Pair>
</Ability>
</>};
const _imprinting_hand = {title: "Imprinting Hand", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 28</Link></p>
<Ability id="imprinting-hand-su" icon={["power"]}>
<Pair single id="imprinting-hand-su" flavor="By touching a foe, you can gain knowledge about it, including its weaknesses.">Imprinting Hand (Su)</Pair>
<Pair title="Ability">To use this ability, you must first successfully hit a foe with an unarmed strike, natural weapon, or melee touch attack to make contact, then use this ability as a <strong className="hl">free action</strong>. As long as the target remains within 1 mile of you, you always know the direction and approximate distance to it. If the foe has any weaknesses or vulnerabilities (including a <Link to="/rule/mythic_flaws">mythic flaw</Link>), you immediately know this information.</Pair>
<Pair title="Special">You can maintain this connection with only one creature at a time; if you use this ability on another creature, your connection with the previous creature is lost.</Pair>
</Ability>
</>};
const _indefatigable_traveler = {title: "Indefatigable Traveler", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 24</Link></p>
<Ability id="indefatigable-traveler-ex" icon={["boost"]}>
<Pair single id="indefatigable-traveler-ex">Indefatigable Traveler (Ex)</Pair>
<Pair title="Ability">You can <Link to="/rule/run">run</Link> and <Link to="/rule/charge">charge</Link> while <Link to="/misc/fatigued">fatigued</Link> or <Link to="/misc/exhausted">exhausted</Link>, and you ignore the movement penalty while exhausted.</Pair>
<Pair title="Ability">When <Link to="/rule/overland_movement">traveling overland</Link>, you can expend one use of mythic power to be able to hustle for a number of hours equal to your tier without taking nonlethal damage or becoming fatigued (this is in addition to the 1 hour per day normally allowed for hustling). In a day of normal walking, you can walk 8 hours plus 1 hour per tier before you must start making Constitution checks to avoid nonlethal damage.</Pair>
</Ability>
</>};
const _irrepressible_soul = {title: "Irrepressible Soul", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 24</Link></p>
<Ability id="irrepressible-soul-su" icon={["def"]}>
<Pair single id="irrepressible-soul-su" flavor="Your true self can't be buried beneath disguises or magical effects.">Irrepressible Soul (Su)</Pair>
<Pair title="Free Action">Once per round, you can expend one use of mythic power to attempt to end one effect that is currently affecting you. When you use this ability, you make an additional saving throw against the effect at its original DC, even if one would not normally be allowed. This ability can end only polymorph effects, charm and compulsion effects, domination effects, illusion effects that change your appearance, and any effects that control or conceal your true identity. If you succeed at the second saving throw, the effect immediately ends.</Pair>
</Ability>
</>};
const _knowledgeable_guardian = {title: "Knowledgeable Guardian", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 28</Link></p>
<Ability id="knowledgeable-guardian-su" icon={["boost","power"]}>
<Pair single id="knowledgeable-guardian-su">Knowledgeable Guardian (Su)</Pair>
<Pair title="Passive Ability">Add double your tier as a bonus on <Link to="/skill/knowledge">Knowledge</Link> checks you attempt to identify monsters, including checks made to learn any special powers and vulnerabilities.</Pair>
<Pair title="Free Action">You can expend one use of mythic power to telepathically communicate the knowledge you obtain from this check to all allies within 100 feet.</Pair>
</Ability>
</>};
const _lesson_learned = {title: "Lesson Learned", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 28</Link></p>
<Ability id="lesson-learned-ex" icon={["def"]}>
<Pair single id="lesson-learned-ex">Lesson Learned (Ex)</Pair>
<Pair title="Passive Ability"><p>Whenever you fail a saving throw against a supernatural or spell-like ability, you gain a +5 bonus on all further saving throws against that ability, including subsequent saves against an ongoing effect, or against the same effect produced by a different source or creature. This bonus lasts for a number of minutes equal to your tier.</p>
<p>For example, if you fail a save against a demon's <Link to="/spell/fireball">fireball</Link> spell-like ability, you gain this bonus against a <em>fireball</em> spell-like ability from any creature; if you fail a save against a <Link to="/family/blue_dragon">blue dragon's</Link> electricity breath weapon, you gain this bonus against all blue dragon electricity breath weapons, but not against a <Link to="/family/black_dragon">black dragon's</Link> acid breath weapon or a <Link to="/monster/gorgon">gorgon's</Link> petrification breath weapon.</p>
</Pair>
<Pair title="Special">If you fail another saving throw against the same ability, the duration of <em>lesson learned</em> resets but the bonus doesn't stack with itself.</Pair>
</Ability>
</>};
const _mules_strength = {title: "Mule's Strength", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 24</Link></p>
<Ability id="mules-strength-ex" icon={["boost"]}>
<Pair single id="mules-strength-ex">Mule's Strength (Ex)</Pair>
<Pair title="Passive Ability">You treat your Strength score as 5 higher when determining your <Link to="/rule/carrying_capacity">carrying capacity</Link>. This bonus applies to encumbrance, the maximum weight you can lift over your head, dragging and pushing, and so on.</Pair>
<Pair title="Special">You can take this path ability multiple times. Each time you do, you treat your Strength score as an additional 5 points higher when determining your carrying capacity.</Pair>
</Ability>
</>};
const _mythic_companion_guardian = {title: "Mythic Companion", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="mythic-companion-su" icon={["power"]}>
<Pair single id="mythic-companion-su">Mythic Companion (Su)</Pair>
<Pair title="Ability">Select one animal companion, cohort, eidolon, familiar, or bonded mount. That creature can use the <em>surge</em> ability a number of times per day equal to your tier. Its <em>surge</em> ability uses the same bonus die type as you do when you use your <em>surge</em> ability.</Pair>
</Ability>
</>};
const _mythic_mercy = {title: "Mythic Mercy", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="mythic-mercy-su" icon={["boost"]}>
<Pair single id="mythic-mercy-su">Mythic Mercy (Su)</Pair>
<Pair title="Prerequisites">Mercy class feature</Pair>
<Pair title="Passive Ability">When you use the <Link to="/ability/mercy">mercy</Link> paladin class feature, your caster level check to remove curses, diseases, and poisons automatically succeeds unless the affliction is from a mythic source.</Pair>
<Pair title="Ability">If you expend one use of mythic power when using a <em>mercy,</em> you add <Link to="/spell/break_enchantment">break enchantment</Link> to its effect, using your paladin level as your caster level.</Pair>
</Ability>
</>};
const _pack_wild_shape_guardian = {title: "Pack Wild Shape", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="pack-wild-shape-su" icon={["power"]}>
<Pair single id="pack-wild-shape-su" flavor={<>When you use the <em>wild shape</em> class feature, you can also transform allies when you change shape.</>}>Pack Wild Shape (Su)</Pair>
<Pair title="Prerequisites">Wild shape class feature</Pair>
<Pair title="Ability">When you use <em>wild shape,</em> you can expend one use of mythic power to select a number of willing allies equal to your tier. These allies take the same animal form as you do, with the same abilities as yours. Divide the duration of that use of <em>wild shape</em> evenly (rounded down) among yourself and the affected allies. The transformation ends for everyone when you return to your normal form or use <em>wild shape</em> again.</Pair>
<Pair title="Special">An ally can end its own transformation early as a <strong className="hl">standard action</strong> without affecting the duration for you or other allies.</Pair>
</Ability>
</>};
const _partial_transformation = {title: "Partial Transformation", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="partial-transformation-su" icon={["power"]}>
<Pair single id="partial-transformation-su" flavor="You have refined control over your transformation ability.">Partial Transformation (Su)</Pair>
<Pair title="Prerequisites">Wild shape class feature</Pair>
<Pair title="Ability"><p>When using <em>wild shape,</em> you can expend one use of mythic power to only partially transform into or out of animal form. For example, you could transform your hands into tiger claws and your head into a tiger's head (giving you low-light vision and scent, and allowing you to make claw and bite attacks but still wear armor and use worn magic items normally), transform into a deinonychus with human hands (allowing you to still manipulate objects and wear rings), or transform into a constrictor snake with a humanoid head (allowing you to speak and cast spells with verbal components).</p>
<p>You may make one such change per round as a <strong className="hl">free action</strong> for the duration of that use of <em>wild shape.</em> For example, if you change into a tiger, this ability allows you to partially transform yourself from tiger form to your normal form and back as needed until the duration ends or you fully return to your normal form.</p>
</Pair>
</Ability>
</>};
const _quick_recovery = {title: "Quick Recovery", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="quick-recovery-ex" icon={["def"]}>
<Pair single id="quick-recovery-ex">Quick Recovery (Ex)</Pair>
<Pair title="Passive Ability">Whenever you are dazed, dazzled, deafened, sickened, or stunned, reduce the duration of that condition by half (minimum 1 round). Any other effects relating to the source of that condition are unaffected; for example, if you are panicked and sickened from an <Link to="/spell/eyebite">eyebite</Link> spell, the panicked effect has the normal duration even though you are sickened for only half as long.</Pair>
<Pair title="Special">You can select this ability twice. The second time you select it, you also reduce the duration of the blinded, nauseated, and paralyzed conditions by half.</Pair>
</Ability>
</>};
const _raise_animal = {title: "Raise Animal", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="raise-animal-su" icon={["magic","aid"]}>
<Pair single id="raise-animal-su">Raise Animal (Su)</Pair>
<Pair title="Ability">By burying the corpse of a dead animal (at least its bones) and expending one use of mythic power, you raise it from the dead overnight. This functions like <Link to="/spell/raise_dead">raise dead</Link>. You can use this ability on an animal companion, familiar, or bonded mount even if it is not a creature of the animal type.</Pair>
<Pair title="At 3rd tier">This functions like <Link to="/spell/resurrection">resurrection</Link>.</Pair>
<Pair title="At 6th tier">This functions like <Link to="/spell/true_resurrection">true resurrection</Link>.</Pair>
</Ability>
</>};
const _ranged_disarm = {title: "Ranged Disarm", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="ranged-disarm-ex" icon={["ranged"]}>
<Pair single id="ranged-disarm-ex">Ranged Disarm (Ex)</Pair>
<Pair title="Ability">You can use a ranged attack to disarm an opponent. Attempt a <Link to="/rule/disarm">disarm</Link> combat maneuver check using your Dexterity modifier instead of your Strength modifier, and add your tier to the roll. Using this ability doesn't provoke attacks of opportunity. If your attack is successful, your target drops one item of your choice that it is carrying, even if the item is wielded with two hands. If your attack exceeds the CMD of the target by 10 or more, the target drops the items it is carrying in both hands (maximum two items if the target has more than two hands).</Pair>
<Pair title="Special">Unlike with a melee disarm, failing the attack by 10 or more doesn't make you drop your weapon, and you can't automatically pick up the item dropped.</Pair>
</Ability>
</>};
const _relentless_healing_guardian = {title: "Relentless Healing", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="relentless-healing-su" icon={["aid"]}>
<Pair single id="relentless-healing-su" flavor="You can restore life to the recently dead.">Relentless Healing (Su)</Pair>
<Pair title="Free Action"><p>If a creature has died within 1 round, you can expend one use of mythic power when casting a healing spell or using a class feature that heals damage to apply that healing to the dead creature. If this healing brings the creature's hit points above the threshold for death, it comes back to life and stabilizes at its new hit point total (similar to the way <Link to="/spell/breath_of_life">breath of life</Link> functions); otherwise, it remains dead.</p>
<p>Alternatively, you can expend two uses of mythic power on a dead creature that would have the ability to magically heal itself if it were alive (such as a dead cleric with a prepared <Link to="/spell/cure_light_wounds">cure light wounds</Link> spell) in order to trigger the most powerful healing magic it knows or has prepared. If this brings the creature's hit points above its death threshold, it returns to life.</p>
</Pair>
</Ability>
</>};
const _retributive_reach = {title: "Retributive Reach", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="retributive-reach-ex" icon={["boost"]}>
<Pair single id="retributive-reach-ex">Retributive Reach (Ex)</Pair>
<Pair title="Ability">Treat your reach as 5 feet greater than normal for the purpose of determining whether or not you can make an attack of opportunity. If a creature provokes an attack of opportunity within this area of increased reach, you can expend one use of mythic power to gain a bonus equal to your tier on the attack roll and damage roll of the attack of opportunity.</Pair>
</Ability>
</>};
const _sacrificial_shield = {title: "Sacrificial Shield", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 29</Link></p>
<Ability id="sacrificial-shield-ex" icon={["def"]}>
<Pair single id="sacrificial-shield-ex">Sacrificial Shield (Ex)</Pair>
<Pair title="Ability"><p>Once per round when you would normally be hit by a weapon attack, you can use your shield to block the attack. You must be using a shield in order to use this ability. Subtract your shield's hardness and hit points <Link to="/rule/breaking_things">see Table 7-12</Link>) from the damage of the attack and apply the remaining damage to your hit points. If the shield takes enough damage to destroy it, it's destroyed. Otherwise, it gains the <Link to="/misc/broken">broken</Link> condition, even if the damage was not enough to give it the broken condition under other circumstances.</p>
<p>You can expend one use of mythic power when using this ability to negate any damage dealt to the shield, though you still take any damage that exceeds its hardness and hit points.</p>
</Pair>
<Pair title="Special">You can choose to negate the damage after the damage is rolled.</Pair>
</Ability>
</>};
const _supreme_tracker = {title: "Supreme Tracker", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="supreme-tracker-su" icon={["power"]}>
<Pair single id="supreme-tracker-su">Supreme Tracker (Su)</Pair>
<Pair title="Ability">If you have something that carries a creature's scent (such as a personal item or piece of flesh), you can expend one use of mythic power to create a supernatural bond that allows you track that individual.</Pair>
<Pair title="Free Action">You can sense the creature's general direction and distance, as well as know whether it is alive, dead, destroyed, dying, or undead. The creature must be on the same plane as you for this ability to function. For the purpose of spells and effects that block scrying and divination, your caster level for this effect is a number equal to double your tier.</Pair>
<Pair title="At 6th tier">You can track the creature if it's on a different plane than you.</Pair>
</Ability>
</>};
const _worlds_heart = {title: "World's Heart", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 15</Link></p>
<Ability id="worlds-heart-su" icon={["boost","aid"]}>
<Pair single id="worlds-heart-su">World's Heart (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via a <Link to="/rule/star_towers">Star Tower</Link></Pair>
<Pair title="Passive Ability">While touching the ground, you gain a bonus on Strength checks and to your CMD equal to half your mythic tier (minimum +1).</Pair>
<Pair title="Swift Action">You can expend one use of mythic power while touching the ground to remove the exhausted or fatigued condition and gain a bonus on attack and weapon damage rolls equal to half your mythic tier (minimum +1) for 1 round.</Pair>
<Pair title="Special">For the purposes of this ability, you are considered to be touching the ground when you are outside or underground and on the ground, or when you are touching the floor in a stone or earthen building built on solid ground.</Pair>
</Ability>
</>};
const _cage_enemy = {title: "Cage Enemy", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], tree: ["Impassable"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="cage-enemy-ex" icon={["melee","lower"]}>
<Pair single id="cage-enemy-ex" flavor="You can pin enemies foolish enough to face you.">Cage Enemy (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Immediate Action"><p>You can expend one use of mythic power to hinder opponents until the end of your next turn. When this ability is active, any creature moving out of one of your threatened squares, even when making a 5-foot step or using a form of movement that doesn't usually provoke attacks of opportunity, provokes an attack of opportunity from you. If your attack of opportunity hits and deals damage, the creature remains in its current space and its movement ends.</p>
<p>Alternatively, you can expend one use of mythic power as part of a <Link to="/rule/charge">charge</Link>. If the charge attack hits, the target can't move itself from its space until the beginning of your next turn (though others can move the creature).</p>
</Pair>
</Ability>
</>};
const _dimensional_grappler = {title: "Dimensional Grappler", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="dimensional-grappler-su" icon={["power","magic"]}>
<Pair single id="dimensional-grappler-su">Dimensional Grappler (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">When you have an opponent grappled or pinned and it attempts to use a teleportation effect, you can attempt a Will save against the effect, even if it would not normally allow a save. If you succeed, you learn the type of teleportation effect (such as <Link to="/spell/dimension_door">dimension door</Link>) and the creature's intended destination, and then may prevent the effect (as if using a <Link to="/feat/quickened">quickened</Link> <Link to="/spell/dimensional_anchor">dimensional anchor</Link>, using your character level as your caster level) or accompany the opponent as if you were part of its gear with negligible weight.</Pair>
</Ability>
</>};
const _drive_back = {title: "Drive Back", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="drive-back-ex" icon={["melee"]}>
<Pair single id="drive-back-ex">Drive Back (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Full-Round Action">You can attempt one <Link to="/rule/bull_rush">bull rush</Link> combat maneuver check and apply it to all opponents within reach. If you have the <Link to="/feat/whirlwind_attack">Whirlwind Attack</Link> feat, you can use this ability at the same time that you make an attack against each foe within reach, allowing you to attempt a free bull rush combat maneuver check against each foe that you hit. After you've pushed opponents backward, you may move with any one of your bull rush targets.</Pair>
</Ability>
</>};
const _earth_protection = {title: "Earth Protection", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="earth-protection-su" icon={["protect","aura"]}>
<Pair single id="earth-protection-su">Earth Protection (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Standard Action">As long as you're in contact with earth or unworked stone, you can expend one use of mythic power to draw energy from the earth and radiate it outward, granting yourself and allies within 30 feet DR 10/adamantine for 1 minute.</Pair>
</Ability>
</>};
const _impervious_body = {title: "Impervious Body", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], tree: ["Impervious Companion"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="impervious-body-su" icon={["def"]}>
<Pair single id="impervious-body-su">Impervious Body (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">You gain DR 5/epic.</Pair>
<Pair title="Special">This ability can be taken a second time at 6th tier or higher and a third time at 9th tier or higher. Each additional time it's taken, the DR increases by 5.</Pair>
</Ability>
</>};
const _impervious_companion = {title: "Impervious Companion", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="impervious-companion-su" icon={["def"]}>
<Pair single id="impervious-companion-su" flavor="You can make your bonded creature more resistant to damage.">Impervious Companion (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; <Link to="/mythic/impervious_body">impervious body</Link> path ability</Pair>
<Pair title="Ability">Select one animal companion, eidolon, familiar, or bonded mount. This creature gains any epic damage reduction that you gain from the <em>impervious body</em> path ability.</Pair>
</Ability>
</>};
const _incredible_parry = {title: "Incredible Parry", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="incredible-parry-ex" extraClasses="hasSubs" icon={["power"]}>
<Pair single id="incredible-parry-ex">Incredible Parry (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">You gain the <Link to="/pclass/duelist">duelist's</Link> <em>parry</em> ability, and you may expend one use of mythic power to add a number equal to your tier to the parry roll. If you already have the duelist's <em>parry</em> ability, you can use <em>incredible parry</em> and the duelist's <em>parry</em> class ability in the same round, electing to not make two attacks and instead parrying up to two attacks.</Pair>
</Ability>
<Ability id="parry-ex" extraClasses="subAbility" icon={["def"]}>
<Pair single id="parry-ex" flavor="Text from the prestige class ability">Parry (Ex)</Pair>
<Pair title="Ability"><p>Whenever the duelist takes a full attack action with a light or one-handed piercing weapon, she can elect not to take one of her attacks. At any time before her next turn, she can attempt to parry an attack against her or an adjacent ally as an <strong className="hl">immediate action</strong>. To parry the attack, the duelist makes an attack roll, using the same bonuses as the attack she chose to forego during her previous action. If her attack roll is greater than the roll of the attacking creature, the attack automatically misses.</p>
<p>For each size category that the attacking creature is larger than the duelist, the duelist takes a -4 penalty on her attack roll. The duelist also takes a -4 penalty when attempting to parry an attack made against an adjacent ally.</p>
<p>The duelist must declare the use of this ability after the attack is announced, but before the roll is made.</p>
</Pair>
</Ability>
</>};
const _mighty_hurler = {title: "Mighty Hurler", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 24</Link></p>
<Ability id="mighty-hurler-ex" icon={["power"]}>
<Pair single id="mighty-hurler-ex">Mighty Hurler (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">You gain the <Link to="/umr/rock_throwing">rock throwing</Link> and <Link to="/umr/rock_catching">rock catching</Link> universal monster abilities. The range increment of your rock throwing ability is 10 feet per tier. You can use these abilities with any solid, mostly inflexible object, not just rocks. The maximum size of an object you can throw is two size categories smaller than you.</Pair>
<Pair title="Special">You can take this ability three times. Each additional time you select it, the range increment increases by an additional 10 feet per tier and the maximum size of an object you can throw increases by one size category.</Pair>
</Ability>
</>};
const _opportunistic_blast = {title: "Opportunistic Blast", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="opportunistic-blast-su" icon={["ranged"]}>
<Pair single id="opportunistic-blast-su" flavor="You can take advantage of momentary lapses in defense to assault your foes with your kinetic blast.">Opportunistic Blast (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; <em>kinetic blast</em> ability</Pair>
<Pair title="Immediate Action">Once per round, when an ally within 30 feet of you makes an attack of opportunity against an opponent you can see, you can expend one use of mythic power to make an attack of opportunity against that opponent using one of your kinetic blasts. You can apply infusion wild talents to the blast, and you accept burn for doing so.</Pair>
</Ability>
</>};
const _parry_spell = {title: "Parry Spell", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="parry-spell-su" icon={["def","protect"]}>
<Pair single id="parry-spell-su">Parry Spell (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Immediate Action"><p>You can expend one use of mythic power to block a spell targeting you or an ally adjacent to you. The spell must be a ray, a single-target spell, or a spell that creates an effect targeting one creature (such as <Link to="/spell/acid_arrow">acid arrow</Link>), and the level of the spell's spell slot must be equal to or lower than your tier.</p>
<p>Make an attack roll as if making an attack of opportunity. If the result of the attack roll is greater than the spell's attack roll or save DC, the spell has no effect on the intended target (though other targets from the same spell, such as multiple targets of <Link to="/spell/scorching_ray">scorching ray</Link>, are affected normally). A spell that has neither a DC nor an attack roll (such as <Link to="/spell/magic_missile">magic missile</Link>) can't be affected by this ability.</p>
</Pair>
<Pair title="Special">You must declare using <em>spell parry</em> after the spellcaster's target is announced, but before the target's saving throw or attack roll is made.</Pair>
</Ability>
</>};
const _possess_companion = {title: "Possess Companion", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="possess-companion-su" icon={["power","magic"]}>
<Pair single id="possess-companion-su">Possess Companion (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">You can expend one use of mythic power to project your soul from your body and into your animal companion, cohort, eidolon, familiar, or bonded mount as if possessing that creature with the <Link to="/spell/magic_jar">magic jar</Link> spell. Unlike with <em>magic jar,</em> the companion creature's soul remains within its body, allowing you to know what it knows and share its memories. This effect lasts until you end it as a <strong className="hl">standard action</strong>.</Pair>
</Ability>
</>};
const _shadows_embrace = {title: "Shadow's Embrace", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 15</Link></p>
<Ability id="shadows-embrace-su" icon={["magic"]}>
<Pair single id="shadows-embrace-su">Shadow's Embrace (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; gained mythic power via a <Link to="/rule/star_towers">Star Tower</Link></Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to become both corporeal and incorporeal for 1 round. During that round, you can instantly shift between corporeal and incorporeal as an immediate action. If you become corporeal while inside a solid object, you are expelled and take 5d6 points of damage.</Pair>
<Pair title="Free Action">You can expend one additional use of mythic power each round to extend the effects of shadow's embrace by 1 round.</Pair>
</Ability>
</>};
const _shrug_it_off = {title: "Shrug It Off", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 30</Link></p>
<Ability id="shrug-it-off-ex" icon={["def"]}>
<Pair single id="shrug-it-off-ex">Shrug It Off (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Immediate Action">Whenever an enemy confirms a critical hit against you or your animal companion, eidolon, familiar, or bonded mount, you can expend one use of your mythic power to convert the critical hit into a normal hit. Effects that trigger only on a critical hit don't trigger when you use this ability to negate the critical hit.</Pair>
</Ability>
</>};
const _to_the_death = {title: "To the Death", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="to-the-death-ex" icon={["def"]}>
<Pair single id="to-the-death-ex" flavor="You can shrug off wounds that others would find devastating.">To the Death (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">When below 0 hit points, you don't fall unconscious, but are instead <Link to="/misc/staggered">staggered</Link>. You lose 1 hit point at the end of each turn when you take a standard action while staggered in this way.</Pair>
</Ability>
</>};
const _turn_the_tables = {title: "Turn the Tables", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="turn-the-tables-ex" icon={["def","melee"]}>
<Pair single id="turn-the-tables-ex">Turn the Tables (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Immediate Action">If a creature fails a combat maneuver check made against you, you can expend one use of mythic power to attempt that same maneuver against that creature. You receive a +10 bonus on this combat maneuver check.</Pair>
</Ability>
</>};
const _uncanny_adaptability = {title: "Uncanny Adaptability", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 25</Link></p>
<Ability id="uncanny-adaptability-sp" icon={["def","protect"]}>
<Pair single id="uncanny-adaptability-sp">Uncanny Adaptability (Sp)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Standard Action"><p>You can expend one use of mythic power to create an invisible sphere around you that protects anyone inside from harsh environmental effects, as <Link to="/spell/planar_adaptation">planar adaptation</Link>, except this effect also works for extreme physical conditions on the Material Plane.</p>
<p>The radius of the sphere is equal to 5 feet per tier, and only creatures within the sphere receive the benefits of this effect. Anyone who steps outside of the sphere immediately loses the benefits of this ability until she steps back inside the sphere.</p>
</Pair>
<Pair title="Special">This effect lasts for a number of hours equal to your tier or until you end it as a <strong className="hl">free action</strong>, whichever comes first.</Pair>
</Ability>
</>};
const _cling_to_life = {title: "Cling to Life", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="cling-to-life-su" icon={["def"]}>
<Pair single id="cling-to-life-su">Cling to Life (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Passive Ability">When you die, as long as your body remains, you can be healed by any spell or effect that heals damage, though you regain only half the normal number of hit points. If you're healed to full hit points, you come back to life and gain 1 permanent <Link to="/rule/negative_level">negative level</Link> for each minute you were dead (these negative levels can be removed as normal). Until you're healed to full hit points, you don't regain consciousness and are still dead no matter what other abilities you might have.</Pair>
<Pair title="Special">If you aren't brought back to life within a number of minutes equal to your total character level, your death is permanent (although you can still be brought back by spells such as <Link to="/spell/raise_dead">raise dead</Link>).</Pair>
</Ability>
</>};
const _companion_power = {title: "Companion Power", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="companion-power-su" icon={["power"]}>
<Pair single id="companion-power-su" flavor="You can imbue your bonded creature with your own mythic nature.">Companion Power (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">Select one animal companion, eidolon, familiar, or bonded mount. This creature gains any one guardian path ability as if it were a 1st-tier guardian. If that ability can be used only by expending mythic power, your companion can instead use the ability three times per day.</Pair>
</Ability>
</>};
const _energy_conduit = {title: "Energy Conduit", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="energy-conduit-su" icon={["def","boost"]}>
<Pair single id="energy-conduit-su">Energy Conduit (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to harness harmful energy within your body and use it to empower your kinetic abilities. For a number of rounds equal to your mythic tier, whenever you take acid, cold, electricity, fire, or sonic damage, you ignore the first 5 points of that damage. For every 5 points of damage ignored in this way, you gain an energy point, which you can expend to reduce the total burn cost of a blast or utility wild talent by 1 (to a minimum of 0). Unspent energy points dissipate after 10 minutes.</Pair>
</Ability>
</>};
const _impassable = {title: "Impassable", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 25</Link></p>
<Ability id="impassable-ex" icon={["melee"]}>
<Pair single id="impassable-ex" flavor="You are a beacon of stalwart bravery, and none may pass before you without first being judged.">Impassable (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher; <Link to="/mythic/cage_enemy">cage enemy</Link> guardian path ability</Pair>
<Pair title="Free Action">When you use the <em>cage enemy</em> path ability and you successfully deal damage to a creature moving out of one of your threatened squares, you may attempt a <Link to="/rule/trip">trip</Link>, <Link to="/rule/dirty_trick">dirty trick</Link>, or <Link to="/rule/sunder">sunder</Link> combat maneuver against that creature with a +2 circumstance bonus. This doesn't provoke attacks of opportunity. Regardless of whether your maneuver is successful, the creature remains in its current space and its movement ends.</Pair>
</Ability>
</>};
const _indomitable = {title: "Indomitable", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="indomitable-su" icon={["def"]}>
<Pair single id="indomitable-su">Indomitable (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Passive Ability">Select one of the following conditions: bleed, blinded, confused, dazed, deafened, entangled, fatigued, frightened, shaken, sickened, or staggered. You are immune to that condition. Greater and lesser versions of the selected condition (such as <Link to="/misc/panicked">panicked</Link>, a more powerful version of frightened) still affect you.</Pair>
</Ability>
</>};
const _invincible_stand = {title: "Invincible Stand", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="invincible-stand-su" icon={["def"]}>
<Pair single id="invincible-stand-su">Invincible Stand (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to make yourself nearly invincible for a short period of time. You gain DR 20/- for a number of rounds equal to your tier.</Pair>
<Pair title="Special">If you choose to move or are moved by another creature during this time, this protection immediately ends.</Pair>
</Ability>
</>};
const _mythic_resolve = {title: "Mythic Resolve", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="mythic-resolve-su" icon={["roll"]}>
<Pair single id="mythic-resolve-su" flavor="You're imbued with power and grace that protects you.">Mythic Resolve (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">Whenever you attempt a saving throw, you can expend one use of mythic power to roll again. You can use this ability more than once and take the highest result of all the rolls. You can use this ability only after the initial roll is made, but before the results are revealed. Using this ability doesn't require an action, and it can be used as long as you are conscious.</Pair>
</Ability>
</>};
const _shield_of_the_martyr = {title: "Shield of the Martyr", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 25</Link></p>
<Ability id="shield-of-the-martyr-su" icon={["boost","protect"]}>
<Pair single id="shield-of-the-martyr-su">Shield of the Martyr (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher; <Link to="/mythic/take_the_hit">take the hit</Link> guardian path ability</Pair>
<Pair title="Ability"><p>By expending one use of mythic power, you can use the <em>take the hit</em> path ability on an ally within 30 feet rather than an adjacent ally.</p>
<p>Alternatively, you can expend one use of mythic power when using take the hit on an adjacent ally to take all of the damage (as well as any other effects, such as disease, grab, or poison), not just half.</p>
</Pair>
<Pair title="Special">This damage is not subject to any resistances or damage reduction you have.</Pair>
</Ability>
</>};
const _stasis = {title: "Stasis", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 25</Link></p>
<Ability id="stasis-su" icon={["power"]}>
<Pair single id="stasis-su">Stasis (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Full-Round Action"><p>You can expend one use of mythic power to enter a trance that drastically slows your vital functions. You are <Link to="/misc/helpless">helpless</Link> and can't move or take other actions, nor replenish mythic power, but you age and consume bodily resources as though each year that passes were 1 minute. For example, if you could normally hold your breath for 3 minutes, you can use this ability to survive without air for 3 years. You remain partially aware during this stasis and can detect any lethal threats within 5 feet of you.</p>
<p>There are several ways to end this stasis. By expending one use of mythic power as a full-round action, you can awaken from your stasis at any time. If you take damage while in stasis, you immediately awaken, though you are <Link to="/misc/staggered">staggered</Link> for 1 hour. Finally, you can use sheer force of will to awaken from stasis without expending mythic power, taking 1d4 weeks for you to awaken. When activating this ability, you can put adjacent willing allies into stasis as well. There is no limit to the number of allies you can put into stasis in this way, but you must expend three additional uses of mythic power for each ally.</p>
</Pair>
</Ability>
</>};
const _take_the_hit = {title: "Take the Hit", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], tree: ["Shield of the Martyr"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 31</Link></p>
<Ability id="take-the-hit-ex" icon={["protect"]}>
<Pair single id="take-the-hit-ex" flavor="You are a living shield for your allies.">Take the Hit (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Immediate Action">Whenever an adjacent ally takes damage from a melee or ranged attack, you can split the damage. You take half of the damage (rounded down), and your ally takes the remaining amount. This damage is not subject to any resistances or damage reduction you might have, but any such defenses the target of the attack possesses apply before the damage is split. You don't suffer any other effects from the attack (such as disease, grab, or poison).</Pair>
</Ability>
</>};
const _unbreakable_resilience = {title: "Unbreakable Resilience", topLink: ["Guardian Path Abilities","ability/guardian_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 25</Link></p>
<Ability id="unbreakable-resilience-ex" icon={["aid"]}>
<Pair single id="unbreakable-resilience-ex">Unbreakable Resilience (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Choice">When you take this ability, choose either physical ability scores (Strength, Dexterity, and Constitution) or mental ability scores (Intelligence, Wisdom, and Charisma).</Pair>
<Pair title="Passive Ability">You recover <Link to="/rule/ability_damage_drain">ability damage and drain</Link> to the selected ability scores at a rate of 1 hour per point of damage rather than 1 day per point.</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to recover 1 point of ability damage to any of the three selected abilities.</Pair>
<Pair title="Special">You can take this ability twice. The second time you select it, <em>unbreakable resilience</em> applies to all six ability scores.</Pair>
</Ability>
</>};
const _alter_channel = {title: "Alter Channel", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 32</Link></p>
<Ability id="alter-channel-su" icon={["magic"]}>
<Pair single id="alter-channel-su">Alter Channel (Su)</Pair>
<Pair title="Prerequisites"><Link to="/ability/channel_energy">Channel energy</Link> ability</Pair>
<Pair title="Immediate Action"><p>If you're in the area of an opponent's channel energy ability and the energy type is the opposite of yours, you can expend one use of mythic power to transform the opponent's channeled energy to the opposite type. You can cause the altered energy to either affect the opposite kind of targets (undead or living), or change whether it heals or harms, but not both.</p>
<p>Channeled energy that has been changed in this way heals or deals half the normal amount of damage. For example, if an evil cleric attempts to channel negative energy to heal undead, you can expend one use of mythic power to convert that to channeled positive energy that either heals the living or harms undead.</p>
</Pair>
</Ability>
</>};
const _bleed_holy_power = {title: "Bleed Holy Power", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 33</Link></p>
<Ability id="bleed-holy-power-su" icon={["def"]}>
<Pair single id="bleed-holy-power-su">Bleed Holy Power (Su)</Pair>
<Pair title="Immediate Action">If you <Link to="/ability/channel_positive_energy">channel positive energy</Link>, when an undead creature damages you with a melee attack, you can expend one use of channeled energy to channel energy to deal damage to undead creatures around you (as detailed in the <em>channel energy</em> ability). Alternatively, you may focus this channeled energy so it affects only the undead creature that hit you. If you focus solely on that creature, you are considered 4 levels higher in the class that grants you the channel energy feature when determining its effects.</Pair>
</Ability>
</>};
const _channel_shockwave = {title: "Channel Shockwave", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 33</Link></p>
<Ability id="channel-shockwave-su" icon={["boost"]}>
<Pair single id="channel-shockwave-su">Channel Shockwave (Su)</Pair>
<Pair title="Ability">You can expend one use of <Link to="/ability/channel_energy">channel energy</Link> whenever you score a critical hit against a creature that has an element of alignment opposite to your own (chaotic and lawful are opposite, as are evil and good, so if you were lawful good, you could use this ability against a chaotic creature or evil creature). If you do, add your channel energy damage to the damage from the critical hit. This damage is the same type as your channeled energy (positive or negative) but damages the target regardless of whether it's living or undead. The target can attempt a Will save against your channel energy DC to halve this bonus damage. All other effects of your critical hit still apply.</Pair>
</Ability>
</>};
const _contingent_channel_energy = {title: "Contingent Channel Energy", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 33</Link></p>
<Ability id="contingent-channel-energy-su" icon={["magic"]}>
<Pair single id="contingent-channel-energy-su">Contingent Channel Energy (Su)</Pair>
<Pair title="Ability"><p>You can simultaneously expend one use of mythic power and one use of your <Link to="/ability/channel_energy">channel energy</Link> ability to delay your channel energy so that it comes into effect under some condition you dictate. The conditions needed to bring the channel energy into effect must be clear, although they can be general.</p>
<p>In all cases, the channel effect occurs instantaneously when the prescribed circumstances occur. For example, you could create a trigger that uses your channel positive energy if you are reduced to 0 or fewer hit points.</p>
<p>If you prescribe complicated or convoluted conditions, your contingent channel energy ability could fail to trigger. The ability triggers based solely on the stated conditions, regardless of whether you want it to. You make all decisions about the ability when you expend the use of mythic power, according to what you can normally do with your channel energy ability; if you wish to exclude targets, you must name them at that time.</p>
</Pair>
<Pair title="Special">You can have only one use of this ability waiting to be triggered at a time; if you use this ability again, the previous use expires. This use also expires after 1 day per tier if it hasn't been triggered. This use of channel energy can't be regained until after the contingent channel energy ability is triggered or expires.</Pair>
</Ability>
</>};
const _divine_countenance = {title: "Divine Countenance", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 33</Link></p>
<Ability id="divine-countenance-su" icon={["boost"]}>
<Pair single id="divine-countenance-su">Divine Countenance (Su)</Pair>
<Pair title="Passive Ability">Whenever you encounter a creature whose alignment is within one step of yours, treat its attitude as one step better. If the creature's starting attitude is helpful, you can make requests of the creature with a +5 bonus on your <Link to="/skill/diplomacy">Diplomacy</Link> or <Link to="/skill/intimidate">Intimidate</Link> skill check.</Pair>
</Ability>
</>};
const _divine_guardian = {title: "Divine Guardian", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 33</Link></p>
<Ability id="divine-guardian-sp" icon={["magic"]}>
<Pair single id="divine-guardian-sp">Divine Guardian (Sp)</Pair>
<Pair title="Full-Round Action"><p>You can expend one use of mythic power to summon one extraplanar creature as if using a <Link to="/spell/summon_monster">summon monster</Link> or <Link to="/spell/summon_natures_ally">summon nature's ally</Link> spell, with the level of the summoning spell equal to half your tier. Your caster level for this ability is equal to your character level. You can have only one creature that has been summoned using this ability at a time; summoning another causes the previous one to disappear.</p>
<p>If you expend two uses of mythic power, the level of the summoning spell is equal to your tier instead. For example, if you are a 10th-level druid, 5th-tier hierophant, you can use this ability to summon one creature from the <em>summon monster II</em> or <em>summon nature's ally II</em> list (or a lower-level list) for 10 rounds; if you expend two uses, you can instead summon one creature from the <em>summon monster V</em> or <em>summon nature's ally V</em> list (or a lower-level list).</p>
</Pair>
</Ability>
</>};
const _eldritch_breach = {title: "Eldritch Breach", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="eldritch-breach-su" icon={["roll"]}>
<Pair single id="eldritch-breach-su" flavor="You are adept at breaching magical defenses and resistance to your magic.">Eldritch Breach (Su)</Pair>
<Pair title="Ability">When attempting a caster level check to dispel an effect, overcome spell resistance, or otherwise determine whether or not your magic affects a target (such as with <Link to="/spell/knock">knock</Link> or <Link to="/spell/neutralize_poison">neutralize poison</Link>), roll twice and take the higher result.</Pair>
</Ability>
</>};
const _empathic_healing = {title: "Empathic Healing", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="empathic-healing-su" icon={["protect","aid"]}>
<Pair single id="empathic-healing-su">Empathic Healing (Su)</Pair>
<Pair title="Ability"><p>You can expend one use of mythic power to transfer up to 10 points of damage per tier from a touched ally to yourself, healing the target and damaging you. This transferred damage bypasses all effects that reduce or negate hit point damage (such as damage reduction).</p>
<p>Alternatively, you can expend two uses of mythic power to transfer an ongoing disease or poison from a touched ally to yourself, which halts ongoing effects on the target from that affliction and requires you to attempt any remaining saves against it. If you're immune to the disease or poison, transferring it to yourself destroys the affliction.</p>
</Pair>
</Ability>
</>};
const _endless_bounty = {title: "Endless Bounty", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 26</Link></p>
<Ability id="endless-bounty-ex" icon={["boost"]}>
<Pair single id="endless-bounty-ex">Endless Bounty (Ex)</Pair>
<Pair title="Ability">Whenever you cast <Link to="/spell/create_food_and_water">create food and water</Link>, you can continue to cast it indefinitely (subject to fatigue and other physical constraints) after the initial 10-minute casting time. For every extra 10 minutes you spend casting the spell, you create enough food to sustain an additional number of humans equal to your caster level for 24 hours.</Pair>
<Pair title="At 6th tier">You may also use this ability when you cast <Link to="/spell/heroes_feast">heroes' feast</Link>.</Pair>
</Ability>
</>};
const _faiths_reach = {title: "Faith's Reach", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="faiths-reach-su" icon={["boost","zap"]}>
<Pair single id="faiths-reach-su">Faith's Reach (Su)</Pair>
<Pair title="Ability">Whenever you cast a divine spell with a range of touch, you can instead cast the spell with a range of 30 feet. If the spell normally requires a melee touch attack, it instead requires a ranged touch attack.</Pair>
</Ability>
</>};
const _flexible_counterspell = {title: "Flexible Counterspell", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="flexible-counterspell-su" icon={["def"]}>
<Pair single id="flexible-counterspell-su" flavor="Your mythic power enhances your ability to counter spells.">Flexible Counterspell (Su)</Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to attempt to <Link to="/rule/counterspells">counter a spell</Link>. This ability otherwise works like readying an action to counter a spell, except instead of using the exact spell or <Link to="/spell/dispel_magic">dispel magic</Link>, you can instead expend a spell or spell slot of a level equal to or higher than the target spell.</Pair>
</Ability>
</>};
const _heathen_slayer = {title: "Heathen Slayer", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="heathen-slayer-ex" icon={["boost"]}>
<Pair single id="heathen-slayer-ex">Heathen Slayer (Ex)</Pair>
<Pair title="Ability">Pick one deity (or similar entity able to grant divine spells to followers) as your religious rival. You gain a +2 bonus on weapon attack and damage rolls against this deity's followers, as well as a +2 bonus on <Link to="/skill/bluff">Bluff</Link>, <Link to="/skill/knowledge">Knowledge</Link>, <Link to="/skill/perception">Perception</Link>, <Link to="/skill/sense_motive">Sense Motive</Link>, and <Link to="/skill/survival">Survival</Link> checks attempted against this deity's followers.</Pair>
<Pair title="At 6th tier">These bonuses increase to +4.</Pair>
<Pair title="Special">You can select this ability multiple times. Each time you do, choose an additional deity to be a religious rival.</Pair>
</Ability>
</>};
const _impeccable_intuition = {title: "Impeccable Intuition", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 26</Link></p>
<Ability id="impeccable-intuition-ex" icon={["power"]}>
<Pair single id="impeccable-intuition-ex">Impeccable Intuition (Ex)</Pair>
<Pair title="Choice">Choose one of the following: <em>concealed information, concealed emotion,</em> or <em>secret messages.</em></Pair>
<Pair title="Ability">When talking or dealing with a non-mythic intelligent creature, you always detect the selected type of information without a skill check, though you do not necessarily understand what the information means. For example, realizing that someone is concealing an emotion doesn't necessarily tell you what emotion the person is hiding, whether she's lying, or why. </Pair>
<Pair title="Special">This ability has no effect against mythic creatures. You can select this path ability up to three times. Each additional time you take it, you must choose an additional option.</Pair>
</Ability>
</>};
const _insightful_interaction = {title: "Insightful Interaction", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 26</Link></p>
<Ability id="insightful-interaction-ex" icon={["boost"]}>
<Pair single id="insightful-interaction-ex">Insightful Interaction (Ex)</Pair>
<Pair title="Passive Ability">Add half your tier to Wisdom-based skill checks in which you are trained.</Pair>
<Pair title="Ability">Additionally, by expending one use of mythic power, you can use your Wisdom modifier plus half your tier in place of your Charisma modifier for <Link to="/skill/bluff">Bluff</Link>, <Link to="/skill/diplomacy">Diplomacy</Link>, and <Link to="/skill/intimidate">Intimidate</Link> checks for 1 hour.</Pair>
</Ability>
</>};
const _instrument_of_faith = {title: "Instrument of Faith", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="instrument-of-faith-su" icon={["def","aura","lower"]}>
<Pair single id="instrument-of-faith-su">Instrument of Faith (Su)</Pair>
<Pair title="Passive Ability">You gain DR 15/- against attacks made with your deity's favored weapon.</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to attempt a <Link to="/rule/disarm">disarm</Link> or <Link to="/rule/sunder">sunder</Link> combat maneuver check against each opponent within 60 feet that is wielding your deity's favored weapon. You decide individually whether to disarm or sunder each opponent's weapon. Attempt one combat maneuver check, using your caster level in place of your base attack bonus and adding your tier to the total, and use that result against all opponents.</Pair>
</Ability>
</>};
const _inverted_spontaneous_casting = {title: "Inverted Spontaneous Casting", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="inverted-spontaneous-casting-su" icon={["magic"]}>
<Pair single id="inverted-spontaneous-casting-su">Inverted Spontaneous Casting (Su)</Pair>
<Pair title="Ability">If you can spontaneously cast <Link to="/main/inflict_spells">cure or inflict spells</Link>, you gain the ability to spontaneously cast the opposite type of spell (i.e., you can spontaneously cast <em>inflict</em> spells if you can normally cast <em>cure</em> spells, or cures spell if you can normally cast <em>inflict</em> spells).</Pair>
<Pair title="Special">When spontaneously casting the opposite type of spell, you must use a spell slot that is at least 1 level higher than that of the spell you want to cast. For example, if you can spontaneously cast <em>cure</em> spells and want to spontaneously cast <em>inflict</em> light wounds, you must expend a 2nd-level spell slot.</Pair>
</Ability>
</>};
const _mighty_summons = {title: "Mighty Summons", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="mighty-summons-su" icon={["def","boost"]}>
<Pair single id="mighty-summons-su">Mighty Summons (Su)</Pair>
<Pair title="Passive Ability">Each creature you conjure with any <em>summon</em> spell gains DR 5/epic for the duration of the summoning. If you cast a <em>summon</em> spell to summon more than one creature, you summon one additional creature of the same type. If you cast a <em>summon</em> spell to summon just one creature, you can expend one use of mythic power to give it the <em>agile</em> or <em>savage</em> <Link to="/rule/mythic_simple_templates">mythic simple template</Link> for the duration of the summoning.</Pair>
</Ability>
</>};
const _mythic_companion = {title: "Mythic Companion", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="mythic-companion-su" icon={["power"]}>
<Pair single id="mythic-companion-su">Mythic Companion (Su)</Pair>
<Pair title="Ability">Select one animal companion, cohort, eidolon, familiar, or bonded mount. That creature can use the <em>surge</em> ability a number of times per day equal to your tier. Its <em>surge</em> ability uses the same bonus die type as you do when you use your <em>surge</em> ability.</Pair>
</Ability>
</>};
const _mythic_domain = {title: "Mythic Domain", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="mythic-domain-su" icon={["boost"]}>
<Pair single id="mythic-domain-su">Mythic Domain (Su)</Pair>
<Pair title="Prerequisites"><em>Domain</em> class feature or <em>mystery</em> class feature</Pair>
<Pair title="Passive Ability">When determining the effects of your domain's granted powers, you're considered 4 levels higher. This increases the effects of powers you have access to, but doesn't grant you powers at a lower level than normal.</Pair>
<Pair title="Standard Action">Once per day, you can expend one use of mythic power to regain the use of all your domain granted powers as if you had rested for 8 hours.</Pair>
<Pair title="Special">If you're an oracle, all aspects of this ability apply to your revelations instead of to domain granted powers.</Pair>
</Ability>
</>};
const _mythic_wild_shape = {title: "Mythic Wild Shape", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="mythic-wild-shape-su" icon={["boost"]}>
<Pair single id="mythic-wild-shape-su">Mythic Wild Shape (Su)</Pair>
<Pair title="Prerequisites">Wild shape class feature</Pair>
<Pair title="Ability">Choose one form you can take using <em>wild shape.</em> Using <em>wild shape</em> to take this form doesn't count against your daily uses of <em>wild shape.</em></Pair>
<Pair title="Special">You can select this ability multiple times. Each time you select it, choose another form to not count against your daily uses of <em>wild shape.</em></Pair>
</Ability>
</>};
const _overflowing_grace = {title: "Overflowing Grace", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 34</Link></p>
<Ability id="overflowing-grace-su" icon={["boost","def"]}>
<Pair single id="overflowing-grace-su">Overflowing Grace (Su)</Pair>
<Pair title="Ability">When you heal a creature with positive energy (such as by <Link to="/ability/channel_positive_energy">channeling positive energy</Link> to heal the living, using <em>cure</em> spells, or using <Link to="/ability/lay_on_hands">lay on hands</Link>), any affected creature at full hit points (whether already at full hit points or healed to full hit points by your channeled energy) gains a +1 sacred bonus on attack rolls, skill checks, ability checks, and saving throws for 1 minute. If you channel negative energy to heal undead, this is a profane bonus rather than a sacred bonus.</Pair>
</Ability>
</>};
const _pack_wild_shape = {title: "Pack Wild Shape", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="pack-wild-shape-su" icon={["power"]}>
<Pair single id="pack-wild-shape-su" flavor={<>When you use the <em>wild shape</em> class feature, you can also transform allies when you change shape.</>}>Pack Wild Shape (Su)</Pair>
<Pair title="Prerequisites">Wild shape class feature</Pair>
<Pair title="Ability">When you use <em>wild shape,</em> you can expend one use of mythic power to select a number of willing allies equal to your tier. These allies take the same animal form as you do, with the same abilities as yours. Divide the duration of that use of <em>wild shape</em> evenly (rounded down) among yourself and the affected allies. The transformation ends for everyone when you return to your normal form or use <em>wild shape</em> again.</Pair>
<Pair title="Special">An ally can end its own transformation early as a <strong className="hl">standard action</strong> without affecting the duration for you or other allies.</Pair>
</Ability>
</>};
const _plantbringer = {title: "Plantbringer", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="plantbringer-su" icon={["boost"]}>
<Pair single id="plantbringer-su">Plantbringer (Su)</Pair>
<Pair title="Passive Ability">All plants within a 1-mile radius of you grow at double their normal rate and don't suffer from any diseases or maladies. Furthermore, allied plant creatures within 30 feet of you gain <Link to="/umr/fast_healing">fast healing</Link> equal to your tier. If you use <em>plant shape</em> or <em>wild shape</em> to take the form of a plant, you gain this fast healing in plant form.</Pair>
</Ability>
</>};
const _relentless_healing = {title: "Relentless Healing", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="relentless-healing-su" icon={["aid"]}>
<Pair single id="relentless-healing-su" flavor="You can restore life to the recently dead.">Relentless Healing (Su)</Pair>
<Pair title="Free Action"><p>If a creature has died within 1 round, you can expend one use of mythic power to apply healing magic to that creature. If this healing brings the creature's hit points above the threshold for death, it comes back to life and stabilizes at its new hit point total (similar to the way <Link to="/spell/breath_of_life">breath of life</Link> functions); otherwise, it remains dead.</p>
<p>Alternatively, you can expend two uses of mythic power on a dead creature that would have the ability to magically heal itself if it were alive (such as a dead cleric with a prepared <Link to="/spell/cure_light_wounds">cure light wounds</Link> spell) in order to trigger the most powerful healing magic it knows or has prepared. If this brings the creature's hit points above its death threshold, it returns to life.</p>
</Pair>
</Ability>
</>};
const _shielding_phantom = {title: "Shielding Phantom", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 29</Link></p>
<Ability id="shielding-phantom-su" icon={["boost"]}>
<Pair single id="shielding-phantom-su" flavor="Your phantom is especially adept at protecting you and your allies from harm.">Shielding Phantom (Su)</Pair>
<Pair title="Prerequisites">Have a <Link to="/sidekick/phantom">phantom</Link>, <em>spiritual interference</em> class feature</Pair>
<Pair title="Passive Ability">The shield and circumstance bonuses granted by your <em>spiritual interference</em> class feature are both increased by an amount equal to half your mythic tier.</Pair>
</Ability>
</>};
const _sustained_by_faith = {title: "Sustained by Faith", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="sustained-by-faith-su" icon={["boost","def"]}>
<Pair single id="sustained-by-faith-su">Sustained by Faith (Su)</Pair>
<Pair title="Passive Ability">You require no food, water, or sleep. If you have abilities or class features that require rest before they can be regained, you can choose to regain them once per day by spending 1 hour in uninterrupted meditation.</Pair>
<Pair title="At 3rd tier">You can expend one use of mythic power in order to also not need to breathe for 24 hours.</Pair>
</Ability>
</>};
const _symbol_of_the_holy = {title: "Symbol of the Holy", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="symbol-of-the-holy-su" icon={["power"]}>
<Pair single id="symbol-of-the-holy-su">Symbol of the Holy (Su)</Pair>
<Pair title="Standard Action">You can create a wooden holy symbol dedicated to your deity. If it ever leaves your possession, it fades away after 1 hour. Whenever you use this holy symbol as a divine focus when casting a spell, you don't need to have any other material component, unless that component costs more than 50 gp per tier you possess.</Pair>
</Ability>
</>};
const _tongue_of_the_land = {title: "Tongue of the Land", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="tongue-of-the-land-su" icon={["power"]}>
<Pair single id="tongue-of-the-land-su">Tongue of the Land (Su)</Pair>
<Pair title="Ability"><p>Animals, elementals, fey, and plants are magically able to understand you when you speak Druidic, as if you were using <Link to="/spell/speak_with_animals">speak with animals</Link> or <Link to="/spell/tongues">tongues</Link>.</p>
<p>If speaking to creatures of different types at the same time, you can allow all of them to understand you or speak understandably to just one type at a time. For example, if speaking to a group of animals and fey, you can make yourself understandable to all of them, just to the animals, or just to the fey.</p>
</Pair>
</Ability>
</>};
const _water_of_life = {title: "Water of Life", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="water-of-life-su" icon={["boost"]}>
<Pair single id="water-of-life-su">Water of Life (Su)</Pair>
<Pair title="Passive Ability">Any potions you consume have the maximum effect, as if they were created using the <Link to="/feat/maximize_spell">Maximize Spell</Link> feat.</Pair>
<Pair title="Ability">You can quickly create a temporary potion by casting a spell into a pint of water. The spell must be a valid choice for the <Link to="/feat/brew_potion">Brew Potion</Link> feat and have a spell level no higher than your tier. The targeted liquid becomes a potion of that spell. If not consumed, the temporary potion reverts to normal water after 1 hour per tier.</Pair>
</Ability>
</>};
const _abundant_healing = {title: "Abundant Healing", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="abundant-healing-su" icon={["aid"]}>
<Pair single id="abundant-healing-su">Abundant Healing (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">When you use a spell or class ability to heal a creature's hit point damage, you can apply excess healing (over the target's full hit points) to one ally adjacent to you. You can continue to apply excess healing to other adjacent allies until no injured allies are adjacent or you run out of excess healing. For example, if you could cure 40 points of damage with your <Link to="/spell/cure_critical_wounds">cure critical wounds</Link> spell and the target has taken only 20 points of damage, you can apply the remaining 20 points of healing to an adjacent ally; if that second ally has taken only 15 points of damage, you can apply the remaining 5 points of healing to another adjacent ally.</Pair>
</Ability>
</>};
const _alignment_insight = {title: "Alignment Insight", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="alignment-insight-ex" icon={["power"]}>
<Pair single id="alignment-insight-ex">Alignment Insight (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>You can automatically detect the alignment of any outsider you can see. This ability doesn't function if the creature is magically disguised or has been polymorphed into a different shape.</p>
<p>You can automatically detect the alignment of any creature you see casting a divine spell; if that creature worships a deity, you also learn its deity.</p>
<p>Spells and effects that mask a creature's alignment prevent the use of this ability.</p>
</Pair>
<Pair title="Ability">Whenever you cast a spell that affects creatures differently based on their alignment (such as <Link to="/spell/holy_smite">holy smite</Link>), you may have the spell treat creatures of one particular alignment as an alignment one step away from that alignment. For example, when casting <em>holy smite,</em> you could treat all lawful neutral creatures as lawful good or lawful evil, all chaotic neutral creature as chaotic good or chaotic evil, or all neutral creatures as neutral good or neutral evil.</Pair>
</Ability>
</>};
const _animal_friend = {title: "Animal Friend", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 35</Link></p>
<Ability id="animal-friend-ex" icon={["power"]}>
<Pair single id="animal-friend-ex">Animal Friend (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>If you have the <Link to="/ability/wild_empathy">wild empathy</Link> ability, you can use it as a <strong className="hl">free action</strong> once per round. If you don't have that ability, you can instead attempt <Link to="/skill/diplomacy">Diplomacy</Link> checks (with a -8 penalty) to improve the attitude of animals as if they were intelligent creatures.</p>
<p>Add your tier to wild empathy or Diplomacy checks to influence animals.</p>
</Pair>
</Ability>
</>};
const _blessed_companion = {title: "Blessed Companion", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 36</Link></p>
<Ability id="blessed-companion-su" icon={["def"]}>
<Pair single id="blessed-companion-su">Blessed Companion (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">Select one animal companion, eidolon, familiar, or bonded mount. It gains DR 5/epic.</Pair>
<Pair title="Special">This ability can be taken a second time at 6th tier or higher and a third time at 9th tier or higher. Each additional time it's taken, the DR increases by 5.</Pair>
</Ability>
</>};
const _divine_metamastery = {title: "Divine Metamastery", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 36</Link></p>
<Ability id="divine-metamastery-su" icon={["boost"]}>
<Pair single id="divine-metamastery-su">Divine Metamastery (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Swift Action">You can expend one use of mythic power and pick any one metamagic feat you know that increases the slot level of the spell by 0 levels or 1 level. For the next 10 rounds, you can apply this metamagic feat to any divine spell you cast without increasing the spell slot used or casting time. You can also use this ability on a divine spell cast from a scroll, staff, or wand.</Pair>
<Pair title="Special"><p>You can't have more than one use of this ability active at a time. If you use this ability again, any previous use immediately ends (though any metamagic effects on spells already cast remain).</p>
<p>You can select this ability more than once. Each time you select it, the maximum spell slot level increase of the metamagic feat goes up by 1 to a maximum of 4.</p>
</Pair>
</Ability>
</>};
const _divine_potency = {title: "Divine Potency", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 36</Link></p>
<Ability id="divine-potency-su" icon={["boost"]}>
<Pair single id="divine-potency-su">Divine Potency (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">Choose one of your divine spellcasting classes. You gain four bonus 1st-level divine spell slots for that class (like the bonus spells gained from a high ability score). This doesn't change your number of spells known.</Pair>
<Pair title="Special">You can select this ability more than once. If you choose the same divine spellcasting class a second time, you gain four bonus 2nd-level spell slots; if you choose it again, you gain 3rd-level slots for choosing it a third time, and so on. This ability can't grant you bonus spells for a spell level that you don't have the ability to cast.</Pair>
</Ability>
</>};
const _domain_immunity = {title: "Domain Immunity", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 36</Link></p>
<Ability id="domain-immunity-su" icon={["def"]}>
<Pair single id="domain-immunity-su">Domain Immunity (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; <em>domain</em> class feature or <em>mystery</em> class feature</Pair>
<Pair title="Passive Ability">You don't take damage or suffer harmful effects from spells on your domain spell list, even ones you aren't of a high enough level to cast.</Pair>
<Pair title="Immediate Action">If you're targeted by any of these spells, you can expend one use of mythic power to turn the spell back upon the original caster as if using <Link to="/spell/spell_turning">spell turning</Link>.</Pair>
<Pair title="Special">Beneficial effects of spells on your domain spell list affect you normally. If you're an oracle, this ability applies to your mystery's bonus spells.</Pair>
</Ability>
</>};
const _enduring_blessing = {title: "Enduring Blessing", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 36</Link></p>
<Ability id="enduring-blessing-su" icon={["boost"]}>
<Pair single id="enduring-blessing-su">Enduring Blessing (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">Whenever you cast a spell with a duration of 10 minutes per level or longer upon one willing target, you can change that spell's duration to 24 hours. If the spell has other duration conditions, those still apply (for example, the duration of <Link to="/spell/stoneskin">stoneskin</Link> changes to 24 hours or until discharged).</Pair>
<Pair title="Special"><p>A creature can't be subject to more than one spell affected by this ability at a time; if another is cast upon the creature, the first one ends.</p>
<p>You can select this ability a second time at 6th tier or higher. The second time you select it, you can use it on spells with a duration of 1 minute per level or longer.</p>
</Pair>
</Ability>
</>};
const _flowers_in_your_footsteps = {title: "Flowers in Your Footsteps", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 26</Link></p>
<Ability id="flowers-in-your-footsteps-sp" icon={["aura","boost"]}>
<Pair single id="flowers-in-your-footsteps-sp">Flowers in Your Footsteps (Sp)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Standard Action"><p>You can expend one use of mythic power to radiate an aura of plant growth. Vegetation within 60 feet of you grows rapidly, as though you had cast the overgrowth version of <Link to="/spell/plant_growth">plant growth</Link> (caster level equal to your character level).</p>
<p>This ability lasts for 1 minute per tier, and follows you wherever you move until the duration expires or you end the effect as a <strong className="hl">free action</strong>. You are immune to the effects of this overgrowth, as are any allies you designate upon using this ability, up to a maximum number of creatures equal to your tier.</p>
</Pair>
</Ability>
</>};
const _hand_of_mercy = {title: "Hand of Mercy", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 36</Link></p>
<Ability id="hand-of-mercy-su" icon={["aid"]}>
<Pair single id="hand-of-mercy-su">Hand of Mercy (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">If you have the <Link to="/ability/channel_energy">channel energy</Link> ability, you can touch a creature and expend one use of channel energy to remove a condition afflicting that creature. Each time you use this ability, you can choose one of the following conditions: dazed, fatigued, shaken, sickened, or staggered.</Pair>
<Pair title="At 6th tier">You can also choose from among the cursed, exhausted, frightened, and nauseated conditions.</Pair>
<Pair title="At 9th tier">You can also choose from among the blinded, deafened, paralyzed, and stunned conditions.</Pair>
</Ability>
</>};
const _hear_the_word = {title: "Hear the Word", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 26</Link></p>
<Ability id="hear-the-word-su" icon={["boost","aura","lower"]}>
<Pair single id="hear-the-word-su">Hear the Word (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>When you cast a spell such as <Link to="/spell/augury">augury</Link> that gives you information directly from a divine source, you can expend one use of mythic power to reduce the casting time to a standard action and have the answer be audible in the unmistakable voice of your deity, granting you a bonus equal to your tier on <Link to="/skill/diplomacy">Diplomacy</Link> and <Link to="/skill/intimidate">Intimidate</Link> checks against those who hear the voice for a number of hours equal to your tier.</p>
<p>If you expend one additional use of mythic power, the voice deals 1d6 points of sonic damage per tier to enemies within 60 feet of you who can hear it, and they are <Link to="/misc/stunned">stunned</Link> for 1 round. A successful Fortitude save (DC = 10 + your tier + your Wis modifier) halves the damage and negates the stun effect.</p>
</Pair>
</Ability>
</>};
const _hurling_vengeance = {title: "Hurling Vengeance", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 36</Link></p>
<Ability id="hurling-vengeance-su" icon={["ranged"]}>
<Pair single id="hurling-vengeance-su">Hurling Vengeance (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>Whenever you are wielding your deity's favored weapon or your paladin bonded weapon, you can throw it as if it had the <Link to="/magic-enh/returning">returning</Link> and <Link to="/magic-enh/throwing">throwing</Link> weapon special abilities. If using a paladin bonded weapon, it retains its bonded abilities when thrown this way.</p>
<p>By expending one use of mythic power as part of a full attack, the weapon returns to you immediately after each time you throw it (instead of just before your next turn) allowing you to make your full number of attacks that round.</p>
</Pair>
</Ability>
</>};
const _life_current = {title: "Life Current", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 37</Link></p>
<Ability id="life-current-su" icon={["boost"]}>
<Pair single id="life-current-su" flavor="You are more attuned to the source of life or unlife and better able to access its power.">Life Current (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">When casting a <em>cure</em> or <em>inflict</em> spell or use a class feature that uses positive or negative energy (such as <Link to="/ability/channel_energy">channel energy</Link> or <Link to="/ability/lay_on_hands">lay on hands</Link>), treat any natural 1s on the dice rolled to heal or deal damage as 2s.</Pair>
<Pair title="Special">You can select this ability up to four times. The second time you select it, treat natural 1s and 2s as 3s. The third time you select it, treat natural 1s, 2s, and 3s as 4s. The fourth time, treat natural 1s, 2s, 3s, and 4s as 5s.</Pair>
</Ability>
</>};
const _mind_to_mindlessness = {title: "Mind to Mindlessness", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 7</Link></p>
<Ability id="mind-to-mindlessness-su" icon={["magic"]}>
<Pair single id="mind-to-mindlessness-su" flavor="You possess the ability to wipe the mind of an intelligent undead, leaving the creature intact but mindless as a result.">Mind to Mindlessness (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; gained mythic power via <Link to="/rule/the_cenotaph">The Cenotaph</Link></Pair>
<Pair title="Standard Action"><p>You can expend one use of mythic power to target a single non-mythic intelligent undead creature within 60 feet with a blast of necromantic energy. Alternatively, you can expend an additional use of mythic power to target a mythic creature.</p>
<p>The target can attempt a Will save against the effect (DC = 10 + half your tier + either your Charisma or Wisdom modifier, whichever is higher). If the target fails, its Intelligence score drops to -, leaving the creature mindless for a number of rounds equal to your tier. A target that fails its save receives a new saving throw each round to overcome the effect.</p>
</Pair>
</Ability>
</>};
const _mythic_treatment = {title: "Mythic Treatment", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 29</Link></p>
<Ability id="mythic-treatment-su" icon={["protect"]}>
<Pair single id="mythic-treatment-su">Mythic Treatment (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher, <em>touch treatment</em> class feature</Pair>
<Pair title="Ability">Whenever you use your <em>touch treatment</em> class feature, you can expend one use of mythic power to grant the touched creature a new saving throw to resist a single harmful effect that initially allowed a Fortitude or Will save to resist. The touched creature gains a bonus on this saving throw equal to half your mythic tier. If the saving throw is successful, the effect ends immediately.</Pair>
</Ability>
</>};
const _pilgrim_of_the_waves = {title: "Pilgrim of the Waves", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 27</Link></p>
<Ability id="pilgrim-of-the-waves-su" icon={["def","power"]}>
<Pair single id="pilgrim-of-the-waves-su">Pilgrim of the Waves (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>You can breathe water as easily as you breathe air. You can also walk on any body of water, as <Link to="/spell/water_walk">water walk</Link>, except this ability does not allow you to walk upon any bodies of liquid other than water.</p>
<p>You can choose to sink to the bottom of any body of water you could walk upon, descending at a rate of 60 feet per round, and thereafter you can travel along the bottom of the water as though it were dry land. While at the bottom of a body of water, you can attack and act normally, as though under the effects of a <Link to="/spell/freedom_of_movement">freedom of movement</Link> spell, though this ability does not impart the other benefits of that spell.</p>
</Pair>
</Ability>
</>};
const _shape_channel = {title: "Shape Channel", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 27</Link></p>
<Ability id="shape-channel-ex" icon={["cone","aura","line","lower"]}>
<Pair single id="shape-channel-ex">Shape Channel (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher; <Link to="/ability/channel_energy">channel energy</Link> ability</Pair>
<Pair title="Standard Action"><p>You can simultaneously expend one use of mythic power and one use of your <em>channel energy</em> ability to channel energy in a 60-foot cone, a 20-foot-tall cylinder with a 20-foot radius, or a 120-foot line.</p>
<p>In addition, whenever you channel energy to damage creatures (whether undead creatures with positive energy or living creatures with negative energy), you can choose to deal half damage (or one-quarter damage to creatures that succeed at their saving throws) and then push back all creatures damaged by the effect. You push each creature back 5 feet for every 1d6 points of <em>channel energy</em> damage you are capable of dealing. Creatures that succeed at their saving throws against your channeled energy are only pushed back half as far (minimum 5 feet).</p>
</Pair>
</Ability>
</>};
const _arcane_knowledge = {title: "Arcane Knowledge", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 37</Link></p>
<Ability id="arcane-knowledge-ex" icon={["learn"]}>
<Pair single id="arcane-knowledge-ex" flavor="You can use divine power to cast a small number of arcane spells.">Arcane Knowledge (Ex)</Pair>
<Pair title="Prerequisites">6th tier or higher, either a cleric or druid</Pair>
<Pair title="Ability">Choose three 1st-level spells from the <Link to="/main/spells_sorcerer">sorcerer</Link>/<Link to="/main/spells_wizard">wizard</Link> spell list or three 1st-level spells from the <Link to="/main/spells_bard">bard</Link> spell list. You can add those spells to your list of spells that you can prepare each day.</Pair>
<Pair title="Special">You can select this ability up to three times. Each time you select it, you choose three more spells from the same class's spell list (sorcerer/wizard or bard), and the highest spell level you can select from increases by 1 (up to 2nd level the second time and up to 3rd level the third time).</Pair>
</Ability>
</>};
const _conduit_of_divine_will = {title: "Conduit of Divine Will", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 37</Link></p>
<Ability id="conduit-of-divine-will-su" icon={["magic","def"]}>
<Pair single id="conduit-of-divine-will-su" flavor="Your mythic nature is directly connected to the divine.">Conduit of Divine Will (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Standard Action"><p>You can expend one use of mythic power to use <Link to="/ability/channel_energy">channel energy</Link>, use <Link to="/ability/lay_on_hands">lay on hands</Link>, or cast any one spell from your domain spell lists (as long as you can normally prepare a spell of that level).</p>
<p>Whenever you use this ability, you also gain spell resistance equal to 10 + your tier and a +4 sacred bonus (or profane bonus if you're evil) to your AC for a number of rounds equal to your tier.</p>
</Pair>
</Ability>
</>};
const _overcome_curse = {title: "Overcome Curse", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 37</Link></p>
<Ability id="overcome-curse-su" icon={["def"]}>
<Pair single id="overcome-curse-su">Overcome Curse (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Passive Ability">You are immune to curse effects. For example, <Link to="/spell/bestow_curse">bestow curse</Link> has no effect on you, and you can handle, carry, or discard a cursed magic item without harm. If a cursed item has useful functions and a cursed effect (such as <Link to="/magic-armor/armor_of_arrow_attraction">armor of arrow attraction</Link>) or drawback (such as a <Link to="/magic-weapon/mace_of_blood">mace of blood</Link>), you are immune to the cursed effect and drawback, and can still use its other abilities. If a cursed item works normally for a period of time before its curse triggers (such as <Link to="/magic-wondrous/gauntlets_of_fumbling">gauntlets of fumbling</Link>), the item stops working for you when the curse would normally trigger.</Pair>
<Pair title="Special">If you're an oracle, you can ignore the negative effects of your oracle's curse.</Pair>
</Ability>
</>};
const _pilgrim_of_the_sky = {title: "Pilgrim of the Sky", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 27</Link></p>
<Ability id="pilgrim-of-the-sky-su" icon={["power","magic"]}>
<Pair single id="pilgrim-of-the-sky-su">Pilgrim of the Sky (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability"><p>You can walk on clouds as easily as flat land, and are never affected by altitude-based effects such as <Link to="/rule/altitude_sickness">altitude sickness</Link>. If you are on a mountain or other geographically high location, you can simply step from the earth onto the clouds. Otherwise, you must find your own way to the clouds overhead if you wish to walk on them. This ability only works when there are clouds present; you cannot walk on clear skies.</p>
<p>You can expend one use of mythic power to use <Link to="/spell/air_walk">air walk</Link> (caster level equal to your character level). You may expend one additional point of mythic power to grant the same ability to an ally touching you. There is no limit to the number of allies you can affect with this ability.</p>
</Pair>
<Pair title="At 9th tier">You can expend one use of mythic power to use <Link to="/spell/overland_flight">overland flight</Link>.</Pair>
</Ability>
</>};
const _psychic_healing = {title: "Psychic Healing", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 29</Link></p>
<Ability id="psychic-healing-su" icon={["protect"]}>
<Pair single id="psychic-healing-su">Psychic Healing (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher, <em>touch treatment</em> class feature</Pair>
<Pair title="Ability">Whenever you use your <em>touch treatment</em> class feature, you can expend one use of mythic power to grant the touched creature a new saving throw to resist a single harmful effect that initially allowed a Fortitude or Will save to resist. The touched creature gains a bonus on this saving throw equal to half your mythic tier. If the saving throw is successful, the effect ends immediately.</Pair>
</Ability>
</>};
const _puppet_master = {title: "Puppet Master", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 27</Link></p>
<Ability id="puppet-master-su" icon={["magic"]}>
<Pair single id="puppet-master-su">Puppet Master (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher; <Link to="/ability/channel_energy">channel energy</Link> ability</Pair>
<Pair title="Standard Action"><p>You can temporarily raise a dead creature within 60 feet to serve as your puppet for up to a number of rounds equal to your tier or until you end this effect as a <strong className="hl">free action</strong>, whichever comes first.</p>
<p>In order to use this ability, you must expend a number of uses of mythic power equal to half the target's Hit Dice. The creature must have been slain within a number of rounds equal to your tier. You imbue the creature with enough positive or negative energy to allow its body to function without its spirit.</p>
<p>This shell of a creature gains the mindless quality, and it acts like a puppet with you as the puppeteer. The creature is neither living nor dead, and positive and negative energy have no effect on the creature. It immediately regains half its maximum number of hit points, which becomes its new maximum hit point total for the duration of this effect.</p>
<p>You can command the puppet as though it were under the effects of a <Link to="/spell/dominate_monster">dominate monster</Link> spell cast by you (no save), and it can use any of the abilities it normally had access to at the time of death (prepared spells, special abilities, and so on). The puppet must still have all the necessary components to activate special abilities and spells. Abilities that normally refresh periodically, like breath weapons, do not refresh.</p>
<p>Once the puppet takes an amount of damage equal to its total number of hit points or the duration of this effect ends, the puppet is destroyed and becomes a corpse once again. The puppet can be affected as normal by <Link to="/spell/resurrection">resurrection</Link> spells and effects during this time, which immediately end the effects of this ability. You can't affect the same creature with this ability more than once in 24 hours.</p>
</Pair>
</Ability>
</>};
const _servant_of_balance = {title: "Servant of Balance", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 37</Link></p>
<Ability id="servant-of-balance-su" icon={["def"]}>
<Pair single id="servant-of-balance-su">Servant of Balance (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Passive Ability">Whenever a critical hit is confirmed against you, the attack deals normal damage instead of critical damage. Other effects that trigger on a successful critical hit (such as the <Link to="/feat/blinding_critical">Blinding Critical</Link> feat, the fire damage from a critical hit with a <Link to="/magic-enh/flaming_burst">flaming burst</Link> weapon, or the effects of a <Link to="/magic-enh/vorpal">vorpal</Link> weapon) all affect you normally.</Pair>
</Ability>
</>};
const _undying_healer = {title: "Undying Healer", topLink: ["Hierophant Path Abilities","ability/hierophant_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 37</Link></p>
<Ability id="undying-healer-su" icon={["power","magic"]}>
<Pair single id="undying-healer-su">Undying Healer (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Passive Ability">Whenever you fall unconscious, a ghostly image of you manifests from out of your body. Even though you're unconscious, you control this image. On your turn each round, this image can fly up to 30 feet and use your ability to <Link to="/ability/lay_on_hands">lay on hands</Link> to heal, <Link to="/ability/channel_energy">channel energy</Link> to heal, or cast any conjuration (healing) spell that you could cast. This consumes these abilities as normal.</Pair>
<Pair title="Special">Abilities used by the image can't benefit you. This image lasts a number of rounds equal to your tier. This ability can be dispelled, using double your tier as the caster level. If you die or regain consciousness, the image immediately ends.</Pair>
</Ability>
</>};
const _additional_order = {title: "Additional Order", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 38</Link></p>
<Ability id="additional-order-ex" icon={["power"]}>
<Pair single id="additional-order-ex">Additional Order (Ex)</Pair>
<Pair title="Ability">You learn an additional <em>marshal's order</em> ability.</Pair>
<Pair title="Special">You can select this ability twice.</Pair>
</Ability>
</>};
const _assured_skill_marshal = {title: "Assured Skill", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 38</Link></p>
<Ability id="assured-skill-ex" icon={["roll","boost"]}>
<Pair single id="assured-skill-ex" flavor="In times of need, you're virtually assured success when using skills.">Assured Skill (Ex)</Pair>
<Pair title="Free Action">Before you attempt a skill check, you can expend one use of mythic power to roll that skill check twice, take the higher result, and add your tier to the total.</Pair>
</Ability>
</>};
const _clarion_call = {title: "Clarion Call", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 38</Link></p>
<Ability id="clarion-call-ex" icon={["aura","boost"]}>
<Pair single id="clarion-call-ex" flavor="You bestow your wrath on your allies.">Clarion Call (Ex)</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to grant all allies within 30 feet the benefits of your active <em>smite</em> or <em>challenge</em> ability, directed at the same opponent you're targeting with that ability. Only the constant effects from the <em>smite</em> or <em>challenge</em> are conferred with this ability, not the ones you can use only once.</Pair>
<Pair title="Special">This ability lasts a number of rounds equal to your tier or until either the combat ends or the subject of the <em>smite</em> or <em>challenge</em> is dead or unconscious.</Pair>
</Ability>
</>};
const _commanding_entrance = {title: "Commanding Entrance", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 28</Link></p>
<Ability id="commanding-entrance-ex" icon={["aura","boost"]}>
<Pair single id="commanding-entrance-ex">Commanding Entrance (Ex)</Pair>
<Pair title="Free Action"><p>When you first enter an area or make your presence known to a group of strangers, you can expend one use of mythic power and attempt a single <Link to="/skill/diplomacy">Diplomacy</Link> or <Link to="/skill/intimidate">Intimidate</Link> check to modify the attitudes of everyone within 10 feet per tier, and an additional number of characters equal to your Charisma modifier who are outside that range but have line of sight to you. (For instance, you could affect everyone near the entrance of a throne room and key people on the dais at the far end.)</p>
<p>Alternatively, when you reveal yourself during the first round of combat (not counting the surprise round), you can expend one use of mythic power as a free action to use Intimidate to demoralize your targets.</p>
</Pair>
</Ability>
</>};
const _deadly_guidance = {title: "Deadly Guidance", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 38</Link></p>
<Ability id="deadly-guidance-ex" icon={["aura","boost","lower"]}>
<Pair single id="deadly-guidance-ex" flavor="You are able to point out the weak points in an enemy's defenses, and your allies benefit from your tactical insight.">Deadly Guidance (Ex)</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to designate a single opponent within 30 feet of you. All allies within 30 feet of that opponent gain the <Link to="/ability/sneak_attack">sneak attack</Link> ability when attacking it, and can thus deal +1d6 points of damage when flanking that opponent or when the opponent is otherwise denied its Dexterity bonus to AC. This sneak attack damage stacks with sneak attack damage from other sources.</Pair>
<Pair title="Special">This ability lasts a number of rounds equal to half your tier (minimum 1). You can take this ability up to four times. Each time you take it, the sneak attack damage from this ability increases by 1d6.</Pair>
</Ability>
</>};
const _directed_assault = {title: "Directed Assault", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 39</Link></p>
<Ability id="directed-assault-ex" icon={["aura","boost","lower"]}>
<Pair single id="directed-assault-ex" flavor="By finding a gap in your enemy's defenses, you allow your allies to take advantage of your discovery.">Directed Assault (Ex)</Pair>
<Pair title="Ability"><p>When you confirm a critical hit with a melee or ranged weapon against an opponent, allies within 30 feet of that opponent add your tier to their critical confirmation rolls against that opponent. This bonus lasts for a number of rounds equal to your tier.</p>
<p>During this duration, you can expend one use of mythic power to convert an ally's successful attack into a critical threat. The ally must be within 30 feet, and can also gain the bonus to its confirmation roll.</p>
</Pair>
<Pair title="Special">Only one opponent can be the focus of your <em>directed assault</em> at a time. If you confirm a critical hit against another creature, you may make it the new focus (immediately ending the previous focus) or maintain the current focus.</Pair>
</Ability>
</>};
const _distracting_assailant = {title: "Distracting Assailant", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 39</Link></p>
<Ability id="distracting-assailant-ex" icon={["melee","lower"]}>
<Pair single id="distracting-assailant-ex" flavor="You make a barrage of attacks and quick feints that are so distracting your opponent loses focus against all other assailants.">Distracting Assailant (Ex)</Pair>
<Pair title="Swift Action">Whenever you successfully strike a foe with a melee weapon or natural attack, you can expend one use of mythic power. For 1 round, that opponent loses its Dexterity bonus to AC on all attacks against it other than yours. While this ability is in effect, any allies who flank that foe gain a +4 bonus on attack rolls against it, instead of the normal +2.</Pair>
<Pair title="Special">While the opponent is affected by this ability, each time you hit it, the duration increases by 1 round. This effect automatically ends if your turn ends and the target is not within your melee reach.</Pair>
</Ability>
</>};
const _focus = {title: "Focus", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 39</Link></p>
<Ability id="focus-su" icon={["aura","roll"]}>
<Pair single id="focus-su" flavor="Your mighty and inspiring presence enhances the power of your companions' heroic surges.">Focus (Su)</Pair>
<Pair title="Passive Ability">Whenever a mythic ally that is within 30 feet uses the <em>surge</em> ability, it rolls its bonus die twice and takes the higher result.</Pair>
</Ability>
</>};
const _granted_stride = {title: "Granted Stride", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 39</Link></p>
<Ability id="granted-stride-ex" icon={["aura","power"]}>
<Pair single id="granted-stride-ex" flavor="Your mythic grace means that you and your allies easily pass through undergrowth at full speed.">Granted Stride (Ex)</Pair>
<Pair title="Prerequisites"><em>Woodland stride</em> and <em>favored terrain</em> class features</Pair>
<Pair title="Passive Ability">Allies within 30 feet of you gain the benefits of <Link to="/ability/woodland_stride">woodland stride</Link> (as the ranger class feature), as long as they can see and hear you.</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to allow allies within 30 feet to ignore naturally occurring difficult terrain in any of your favored terrains for 1 minute per tier.</Pair>
</Ability>
</>};
const _greater_surge = {title: "Greater Surge", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 39</Link></p>
<Ability id="greater-surge-su" icon={["boost"]}>
<Pair single id="greater-surge-su" flavor="Your surge is more powerful than most.">Greater Surge (Su)</Pair>
<Pair title="Passive Ability">Treat your tier as if it were 3 higher for the purpose of determining your mythic surge die (maximum 10th tier).</Pair>
<Pair title="At 10th tier">Your surge die becomes 2d8.</Pair>
</Ability>
</>};
const _helpful_rebuke = {title: "Helpful Rebuke", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 39</Link></p>
<Ability id="helpful-rebuke-ex" icon={["roll","boost"]}>
<Pair single id="helpful-rebuke-ex" flavor="You are quick with stern yet helpful words of advice.">Helpful Rebuke (Ex)</Pair>
<Pair title="Immediate Action">Whenever an ally within line of sight fails a skill check with a skill you're trained in, you can expend one use of mythic power to allow that ally to reroll that skill check with a bonus equal to your tier. If the new roll is successful, your ally succeeds at that check instead of failing it. The ally who failed the skill check must be able to see and hear you to gain this reroll.</Pair>
<Pair title="Special">You can use this ability with a skill you aren't trained in, but you must expend two uses of mythic power to do so, and the ally doesn't gain your tier as a bonus on the reroll.</Pair>
</Ability>
</>};
const _heroic_block = {title: "Heroic Block", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 39</Link></p>
<Ability id="heroic-block-ex" icon={["protect"]}>
<Pair single id="heroic-block-ex" flavor="With surprising speed, you can leap to an ally's defense.">Heroic Block (Ex)</Pair>
<Pair title="Immediate Action">When an opponent makes a melee attack against one of your allies, you can expend one use of mythic power to move up to double your speed or take a 5-foot step. You must end this movement adjacent to the attacking opponent. When you end this movement, you can immediately use the <Link to="/rule/aid_another_2">aid another</Link> action to grant a bonus to your ally's AC. This bonus is applied before the opponent's triggering attack. These actions don't count against your actions this turn.</Pair>
</Ability>
</>};
const _inspire_minions_marshal = {title: "Inspire Minions", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="inspire-minions-ex" icon={["boost"]}>
<Pair single id="inspire-minions-ex">Inspire Minions (Ex)</Pair>
<Pair title="Passive Ability">When you use a spell, a bardic performance, or another class feature to grant a morale or competence bonus, the bonus increases by 2 for creatures with at least 4 Hit Dice fewer than you. For example, if you're a 6th-level bard using <Link to="/performance/inspire_courage">inspire courage</Link>, creatures with 2 Hit Dice or fewer receive a +4 morale bonus on fear saves and a +4 competence bonus on attack and weapon damage rolls instead of +2.</Pair>
</Ability>
</>};
const _inspired_defense = {title: "Inspired Defense", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="inspired-defense-ex" icon={["protect"]}>
<Pair single id="inspired-defense-ex">Inspired Defense (Ex)</Pair>
<Pair title="Ability">Whenever you use bardic performance to <Link to="/performance/inspire_courage">inspire courage</Link>, the competence bonus against charm and fear effects instead applies to all saving throws. If you expend one use of mythic power when you start a bardic performance to inspire courage, you add your tier to this bonus.</Pair>
</Ability>
</>};
const _inspiring_surge = {title: "Inspiring Surge", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="inspiring-surge-ex" icon={["aura","boost"]}>
<Pair single id="inspiring-surge-ex" flavor="Your surge inspires non-mythic allies to greater acts of martial daring.">Inspiring Surge (Ex)</Pair>
<Pair title="Passive Ability">Each time you use your <em>surge</em> ability, each non-mythic ally within 30 feet gains a +1 bonus on attack rolls and damage rolls for the next weapon attack it makes before the start of your next turn. An ally must be able to see and hear you to gain the bonus.</Pair>
<Pair title="Special">You can take this ability up to three times. When you take it the second time, the bonus on attack and damage rolls increases to a number equal to <Link to="/misc/half">half</Link> your tier. When you take it a third time, the bonus on attack and damage rolls increases to a number equal to your tier instead of half your tier.</Pair>
</Ability>
</>};
const _lend_power = {title: "Lend Power", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="lend-power-su" icon={["boost"]}>
<Pair single id="lend-power-su" flavor="You are an invaluable asset to your comrades.">Lend Power (Su)</Pair>
<Pair title="Immediate Action">You can expend one use of mythic power or your <Link to="/mythic/confidence">Confidence</Link> ability to grant the benefit of your <em>surge</em> ability to a mythic ally within 30 feet. The ally uses your surge die.</Pair>
</Ability>
</>};
const _lightning_performance = {title: "Lightning Performance", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="lightning-performance-ex" icon={["boost"]}>
<Pair single id="lightning-performance-ex" flavor="Your tongue is as quick as any blade.">Lightning Performance (Ex)</Pair>
<Pair title="Ability">You can start a bardic performance as a <strong className="hl">swift action</strong> instead of a standard action. If you expend one use of mythic power, you can instead start a bardic performance as a <strong className="hl">free action</strong>.</Pair>
</Ability>
</>};
const _loyalty = {title: "Loyalty", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="loyalty-ex" icon={["power","boost"]}>
<Pair single id="loyalty-ex">Loyalty (Ex)</Pair>
<Pair title="Ability">You gain <Link to="/feat/leadership">Leadership</Link> as a bonus feat. If you already have the Leadership feat (or if you take it at a later level), add your tier to your Leadership score. Whenever you use your <em>marshal's order</em> ability and your cohort is within 100 feet, you can include your cohort as an additional ally affected by your <em>order.</em></Pair>
</Ability>
</>};
const _menacing_presence = {title: "Menacing Presence", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="menacing-presence-su" icon={["boost"]}>
<Pair single id="menacing-presence-su" flavor="Something about you puts others on edge.">Menacing Presence (Su)</Pair>
<Pair title="Ability"><p>You can attempt an <Link to="/skill/intimidate">Intimidate</Link> check to influence a creature's attitude as <strong className="hl">full-round action</strong> instead of it taking 1 minute. In combat, you can attempt an Intimidate check to demoralize an opponent as a <strong className="hl">move action</strong>.</p>
<p>If you expend one use of mythic power, you can attempt to use Intimidate to demoralize all enemies within 30 feet as a <strong className="hl">standard action</strong>, or as a <strong className="hl">move action</strong> if using the <Link to="/feat/dazzling_display">Dazzling Display</Link> feat.</p>
</Pair>
</Ability>
</>};
const _mounted_marshal = {title: "Mounted Marshal", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 28</Link></p>
<Ability id="mounted-marshal-ex" icon={["lower","aid","boost"]}>
<Pair single id="mounted-marshal-ex">Mounted Marshal (Ex)</Pair>
<Pair title="Ability">Whenever you're riding on a bonded mount or animal companion, you and your mount are each treated as <Link to="/rule/flanking">flanking</Link> any opponent you both threaten.</Pair>
<Pair title="Passive Ability">Whenever you use your <em>surge</em> ability while mounted, your mount heals a number of hit points equal to your surge result plus your tier.</Pair>
<Pair title="Ability">You can expend one use of mythic power while <Link to="/rule/charging">charging</Link> with your mount to deal double damage to the target of your charge (or triple damage if you're wielding a <Link to="/eq-weapon/lance">lance</Link>).</Pair>
</Ability>
</>};
const _mythic_fascination = {title: "Mythic Fascination", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="mythic-fascination-su" icon={["lower"]}>
<Pair single id="mythic-fascination-su">Mythic Fascination (Su)</Pair>
<Pair title="Ability">When you use the <Link to="/performance/fascinate">fascinate</Link> or <Link to="/performance/suggestion">suggestion</Link> bardic performance ability, non-mythic creatures take a penalty on their saving throws against it equal to half your tier. If you expend one use of mythic power when you activate the performance, the penalty also applies to mythic creatures.</Pair>
</Ability>
</>};
const _painful_gambit = {title: "Painful Gambit", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 40</Link></p>
<Ability id="painful-gambit-ex" icon={["melee"]}>
<Pair single id="painful-gambit-ex" flavor="Facing off against you is never a safe option when your allies stand beside you.">Painful Gambit (Ex)</Pair>
<Pair title="Immediate Action">When you are hit by an attack of opportunity, you can expend one use of mythic power to allow all of your allies to make an attack of opportunity against the creature that attacked you if it's within their melee reach.</Pair>
</Ability>
</>};
const _perfect_aid = {title: "Perfect Aid", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="perfect-aid-ex" icon={["boost"]}>
<Pair single id="perfect-aid-ex">Perfect Aid (Ex)</Pair>
<Pair title="Ability">Whenever you successfully use the <Link to="/rule/aid_another">aid another</Link> action, your ally also adds your tier to the aid another bonus. If you use your <em>surge</em> ability on the <Link to="/rule/aid_another_2">aid another</Link> roll, add the result of the surge die to this bonus as well.</Pair>
</Ability>
</>};
const _persuasive_countenance_marshal = {title: "Persuasive Countenance", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], tree: ["Inspire Martyrdom"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="persuasive-countenance-su" icon={["boost"]}>
<Pair single id="persuasive-countenance-su">Persuasive Countenance (Su)</Pair>
<Pair title="Ability">Whenever you encounter a creature whose attitude is at least indifferent to you, treat its attitude as one step better. If the creature's starting attitude is helpful, you can make requests of the creature with a +5 bonus on your <Link to="/skill/diplomacy">Diplomacy</Link> or <Link to="/skill/intimidate">Intimidate</Link> check.</Pair>
</Ability>
</>};
const _potent_message = {title: "Potent Message", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 28</Link></p>
<Ability id="potent-message-ex" icon={["magic","lower"]}>
<Pair single id="potent-message-ex">Potent Message (Ex)</Pair>
<Pair title="Ability"><p>You can expend one use of mythic power to create a song, oration, poem, or joke that contains information that you want to spread. This can include points of fact or simple instructions.</p>
<p>You only need to perform the work once (which takes 1d4 hours to complete); thereafter it will spread through the community by itself. For 1 day per tier, all non-mythic beings that hear this message (whether from you or someone else) are compelled to spread it to others by slipping it naturally into conversation or otherwise bringing it up.</p>
<p>Anyone who has heard this message takes a -4 penalty on opposed <Link to="/skill/diplomacy">Diplomacy</Link>, <Link to="/skill/intimidate">Intimidate</Link>, or <Link to="/skill/sense_motive">Sense Motive</Link> checks against you when you request that they to carry out duties related to this message.</p>
</Pair>
<Pair title="At 6th tier">You can expend one additional use of mythic power to make this work universally understandable, regardless of any language barriers.</Pair>
<Pair title="Special">This is a language-dependent effect.</Pair>
</Ability>
</>};
const _press_the_advantage = {title: "Press the Advantage", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="press-the-advantage-ex" icon={["melee","boost"]}>
<Pair single id="press-the-advantage-ex" flavor="When an ally seriously harms a foe, you seize the moment.">Press the Advantage (Ex)</Pair>
<Pair title="Ability">When an ally within 30 feet confirms a critical hit against a creature you threaten, the target of the critical hit provokes an attack of opportunity from you. If you hit with your attack of opportunity, all of your allies gain a +2 bonus on attack rolls against that creature for 1 round.</Pair>
</Ability>
</>};
const _redirect_attention_marshal = {title: "Redirect Attention", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 28</Link></p>
<Ability id="redirect-attention-ex" icon={["power","boost","cone","lower"]}>
<Pair single id="redirect-attention-ex" flavor="Where you point, others feel overwhelmingly compelled to look.">Redirect Attention (Ex)</Pair>
<Pair title="Ability"><p>You can expend one use of mythic power to direct the attention of a number of creatures equal to your tier within line of sight toward a location or general direction you choose - and away from others; non-mythic creatures automatically turn toward the point you choose. Mythic targets receive a Will saving throw to resist this effect (DC = 10 + your tier + your Wisdom modifier).</p>
<p>The effect persists for 1 round per tier, during which time affected targets receive a +5 bonus on <Link to="/skill/perception">Perception</Link> checks to notice anything unusual within a 60-foot-cone in the direction you indicate and a -15 penalty on Perception checks to notice anything elsewhere.</p>
</Pair>
<Pair title="Special">This effect counts as a diversion to hide for creatures attempting to use Stealth in any area other than the location you directed attention toward.</Pair>
</Ability>
</>};
const _resurging_words = {title: "Resurging Words", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="resurging-words-su" icon={["aid","protect"]}>
<Pair single id="resurging-words-su" flavor="Using the power of your mythic presence, you spur on allies even when all seems lost.">Resurging Words (Su)</Pair>
<Pair title="Ability">Using this ability takes 10 uninterrupted minutes, during which time you give a stirring speech to all allies within 30 feet of you. If you expend one use of mythic power at the end of the speech, your allies gain a number of <Link to="/rule/temporary_hit_points">temporary hit points</Link> equal to your tier plus your Charisma modifier, and a bonus on saving throws against fear equal to half your tier (minimum 1).</Pair>
<Pair title="Special">Any ally who currently has &frac14; of its full hit points or fewer gains twice as many temporary hit points from this ability. The temporary hit points and saving throw bonus last for 24 hours. Allies can benefit from this ability only once every 24 hours.</Pair>
</Ability>
</>};
const _rise_up = {title: "Rise Up", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="rise-up-su" icon={["aura","power"]}>
<Pair single id="rise-up-su" flavor="Your allies draw strength from your courage and leadership.">Rise Up (Su)</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to grant all of your non-mythic allies within 30 feet one use of the <em>surge</em> ability, using your surge die. This surge must be used within a number of rounds equal to your tier. An ally can benefit from this ability only once every 24 hours.</Pair>
</Ability>
</>};
const _shout_of_defiance = {title: "Shout of Defiance", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="shout-of-defiance-su" icon={["aura","aid"]}>
<Pair single id="shout-of-defiance-su" flavor="You can channel holy energy into a righteous shout of defiance.">Shout of Defiance (Su)</Pair>
<Pair title="Standard Action">You can expend one use of mythic power and one use of either <Link to="/ability/channel_energy">channel energy</Link> or <Link to="/ability/lay_on_hands">lay on hands</Link> to create a 100-foot spread of healing energy. All allies within this spread heal a number of hit points equal to 1d6 plus double your tier.</Pair>
<Pair title="Special">If this brings an ally from negative hit points to 0 hit points or more, the ally can immediately stand up from prone without provoking an attack of opportunity.</Pair>
</Ability>
</>};
const _smiting_aura = {title: "Smiting Aura", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="smiting-aura-su" icon={["aura","lower"]}>
<Pair single id="smiting-aura-su">Smiting Aura (Su)</Pair>
<Pair title="Prerequisites">Smite evil class ability</Pair>
<Pair title="Ability">Whenever you use your <em>smite evil</em> ability, you can expend one use of your mythic power to create a 20-foot-radius aura centered on you that lasts for a number of rounds equal to your tier. Any evil creature that starts its turn in or moves into this area takes a number of points of damage equal to your tier. This damage comes from holy power, and is not affected by damage reduction or energy resistance.</Pair>
</Ability>
</>};
const _spirit_influence = {title: "Spirit Influence", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="spirit-influence-su" icon={["boost"]}>
<Pair single id="spirit-influence-su">Spirit Influence (Su)</Pair>
<Pair title="Prerequisites">Seance class feature</Pair>
<Pair title="Ability">When you complete a <em>seance,</em> you can choose a number of allies equal to half your mythic tier (minimum 1). The chosen allies also gain your spirit's <em>spirit bonus.</em></Pair>
</Ability>
</>};
const _stand_tall = {title: "Stand Tall", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="stand-tall-su" icon={["protect"]}>
<Pair single id="stand-tall-su">Stand Tall (Su)</Pair>
<Pair title="Immediate Action">Before you attempt a saving throw against a spell or effect that also targets one or more allies within 30 feet, you can expend one use of mythic power to allow your allies to use your saving throw result or their own, whichever is higher.</Pair>
</Ability>
</>};
const _tactical_genius = {title: "Tactical Genius", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="tactical-genius-su" icon={["power"]}>
<Pair single id="tactical-genius-su">Tactical Genius (Su)</Pair>
<Pair title="Ability"><p>You gain a bonus <Link to="/main/teamwork_feat">teamwork feat</Link>. You must meet all prerequisites for the feat.</p>
<p>Any ally within 30 feet of you counts as having that teamwork feat for the purposes of you gaining bonuses from the feat (the ally doesn't gain the bonus unless it actually has the feat).</p>
</Pair>
<Pair title="Ability">At the start of each day, you can spend 10 minutes and expend one use of mythic power to replace this teamwork feat with any other teamwork feat you qualify for.</Pair>
<Pair title="Special"><p>You can select this ability up to three times. Each time, you gain an additional bonus teamwork feat.</p>
<p>If you have selected this ability more than once, at the start of each day you can replace any number of teamwork feats this ability grants you, spending time and uses of mythic power for each feat you replace.</p>
</Pair>
</Ability>
</>};
const _unwavering_skill_marshal = {title: "Unwavering Skill", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="unwavering-skill-ex" icon={["power"]}>
<Pair single id="unwavering-skill-ex">Unwavering Skill (Ex)</Pair>
<Pair title="Ability">You can always take 10 or 20 on checks using class skills, even if threatened or in a hazardous situation.</Pair>
<Pair title="Special">You can't use this ability with skill checks that don't normally allow you to take 10 or take 20.</Pair>
</Ability>
</>};
const _aura_of_perseverance = {title: "Aura of Perseverance", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="aura-of-perseverance-ex" icon={["aura","protect"]}>
<Pair single id="aura-of-perseverance-ex" flavor="Your leadership keeps your allies going even when they're at death's door.">Aura of Perseverance (Ex)</Pair>
<Pair title="Passive Ability">Allies within 30 feet of you don't become unconscious or disabled when reduced to 0 hit points or fewer. As soon as you and an ally at 0 hit points or fewer are more than 30 feet apart, that ally becomes unconscious or disabled.</Pair>
<Pair title="Ability">You can expend one use of mythic power to stabilize all dying allies within 30 feet and let all allies within this range ignore the staggered condition for a number of rounds equal to your tier.</Pair>
</Ability>
</>};
const _casters_friend = {title: "Caster's Friend", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="casters-friend-ex" icon={["protect"]}>
<Pair single id="casters-friend-ex" flavor="You bolster the concentration of spellcasting allies standing next to you.">Caster's Friend (Ex)</Pair>
<Pair title="Passive Ability">A spellcaster who is adjacent to you gains a bonus on <Link to="/rule/concentration">concentration</Link> checks equal to your tier.</Pair>
<Pair title="Immediate Action">If a spellcaster fails a concentration check while adjacent to you, you can expend one use of mythic power to allow that spellcaster to instead automatically succeed at that concentration check.</Pair>
</Ability>
</>};
const _commanding_presence = {title: "Commanding Presence", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 41</Link></p>
<Ability id="commanding-presence-ex" icon={["power","boost"]}>
<Pair single id="commanding-presence-ex" flavor="Your force of presence is so overwhelming that others know what you want and can comprehend what you are saying even if they don't understand the words you speak.">Commanding Presence (Ex)</Pair>
<Pair title="Ability"><p>You can use your body language and tone of voice alone to ask questions and make statements to those who don't know your language. When they answer or respond to your communications, you must succeed at a DC 20 <Link to="/skill/sense_motive">Sense Motive</Link> check to get the general idea of what they are saying in return.</p>
<p>Furthermore, when you use a spell or ability with the language-dependent descriptor, you can still affect creatures that cannot understand the language you are using, but they must be able to hear you and must have an Intelligence score of 1 or higher.</p>
</Pair>
</Ability>
</>};
const _concentrated_barrage = {title: "Concentrated Barrage", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 29</Link></p>
<Ability id="concentrated-barrage-ex" icon={["power","melee","ranged"]}>
<Pair single id="concentrated-barrage-ex" flavor="You can direct your allies to attack as a unified force.">Concentrated Barrage (Ex)</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to enable two allies within 30 feet of you to each make a single ranged or melee attack at a target you designate. Allies must be able to attack the target (either with a ranged weapon or by being close enough to use a melee weapon), and may choose not to. Each attack is resolved using the attacker's highest base attack bonus, and this attack doesn't count toward the ally's total number of actions on its turn.</Pair>
<Pair title="At 6th tier">You can affect up to three allies with this ability.</Pair>
<Pair title="At 9th tier">You can affect up to four allies with this ability.</Pair>
</Ability>
</>};
const _confidence = {title: "Confidence", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], tree: ["Flexible Confidence"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="confidence-su" icon={["boost"]}>
<Pair single id="confidence-su" flavor="You can draw upon a deep reserve of confidence in times of need.">Confidence (Su)</Pair>
<Pair title="Ability">You can call on <em>confidence</em> three times per day to use the <em>surge</em> mythic ability without expending one use of mythic power.</Pair>
<Pair title="Special">You can select this ability up to three times. Each additional time you select it, you gain three additional uses of <em>confidence</em> per day.</Pair>
</Ability>
</>};
const _corner_of_the_eyes = {title: "Corner of the Eyes", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 13</Link></p>
<Ability id="corner-of-the-eyes-su" icon={["magic","down"]}>
<Pair single id="corner-of-the-eyes-su" flavor="By focusing, you sense and analyze magical auras through your peripheral vision.">Corner of the Eyes (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via <Link to="/rule/the_mordant_spire">The Mordant Spire</Link></Pair>
<Pair title="Standard Action">You can expend one use of mythic power to gain the benefits of <Link to="/spell/arcane_sight">arcane sight</Link>, except your eyes don't glow. You can maintain this ability for up to 1 minute per tier, but while using it you're <Link to="/misc/staggered">staggered</Link> from the focus required. The staggered condition can't be removed as long as you maintain the effect, but you can cease focusing as a <strong className="hl">free action</strong>.</Pair>
</Ability>
</>};
const _demagogue = {title: "Demagogue", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="demagogue-su" icon={["power","boost"]}>
<Pair single id="demagogue-su" flavor="You have an unnatural ability to call and sway crowds with your commanding presence and flawless rhetoric.">Demagogue (Su)</Pair>
<Pair title="Ability"><p>When in a small town or larger settlement, you can expend one use of mythic power to <Link to="/rule/city_streets">gather a crowd</Link>. Doing so takes 4d10 minutes. Add your tier to your Charisma bonus and then multiply the sum by 5 to determine how many creatures are in the crowd (as long as the settlement has a sufficient population to provide a crowd of that size, as determined by the GM). For example, a 4th-tier marshal with a +6 bonus to Charisma could gather as many as 50 creatures.</p>
<p>The crowd remains for 1 hour, and you gain a +10 competence bonus on <Link to="/skill/diplomacy">Diplomacy</Link> and <Link to="/skill/intimidate">Intimidate</Link> checks to direct the crowd.</p>
</Pair>
<Pair title="Special">You can expend another use of mythic power to extend the effect for another hour. This is a language-dependent effect.</Pair>
</Ability>
</>};
const _dispel_fear = {title: "Dispel Fear", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="dispel-fear-su" icon={["aid","aura"]}>
<Pair single id="dispel-fear-su" flavor="You can rally your allies and relieve their fear.">Dispel Fear (Su)</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to either end all fear effects affecting allies within 30 feet of you, or end all fear effects on one ally within line of sight who can clearly see you and hear you.</Pair>
</Ability>
</>};
const _dont_cross_me = {title: "Don't Cross Me", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 29</Link></p>
<Ability id="dont-cross-me-ex" icon={["boost"]}>
<Pair single id="dont-cross-me-ex" flavor="Even when you're away from your thralls, they fear and obey you.">Don't Cross Me (Ex)</Pair>
<Pair title="Ability">When you successfully use <Link to="/skill/intimidate">Intimidate</Link> to make someone helpful, you can expend one use of mythic power to cause the creature to remain helpful to you even in your absence for up to a number of days equal to your tier. At the beginning of each day, the creature may attempt a Will save; if it succeeds, this effect ends prematurely (DC equal to the result of your original Intimidate check minus 2 for each day since the creature last had direct contact with you).</Pair>
<Pair title="Special">This is a mind-affecting fear effect.</Pair>
</Ability>
</>};
const _flexible_confidence = {title: "Flexible Confidence", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="flexible-confidence-ex" icon={["boost"]}>
<Pair single id="flexible-confidence-ex" flavor="Your resolve is more useful that others'.">Flexible Confidence (Ex)</Pair>
<Pair title="Prerequisites"><Link to="/mythic/confidence">Confidence</Link></Pair>
<Pair title="Ability">You can expend the uses of your <em>confidence</em> ability as uses of mythic power for the purposes of your marshal path abilities.</Pair>
</Ability>
</>};
const _glorious_charge = {title: "Glorious Charge", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="glorious-charge-ex" icon={["melee"]}>
<Pair single id="glorious-charge-ex" flavor="You call your allies to make a coordinated charge at the same time.">Glorious Charge (Ex)</Pair>
<Pair title="Immediate Action">When you start a <Link to="/rule/charge">charge</Link>, you can expend one use of mythic power and allow an ally to charge immediately after your charge is complete. You can expend additional uses, allowing one more ally to charge per use spent. An ally's charge doesn't count toward the number of actions it can take on its next turn.</Pair>
</Ability>
</>};
const _inspire_martyrdom = {title: "Inspire Martyrdom", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 29</Link></p>
<Ability id="inspire-martyrdom-ex" icon={["boost"]}>
<Pair single id="inspire-martyrdom-ex" flavor="Your friends and allies are compelled to fulfill your requests, even at the risk of their own safety.">Inspire Martyrdom (Ex)</Pair>
<Pair title="Prerequisites"><Link to="/mythic/persuasive_countenance">Persuasive countenance</Link> marshal path ability</Pair>
<Pair title="Passive Ability">When you attempt a <Link to="/skill/diplomacy">Diplomacy</Link> check to make a request of someone who has an attitude of helpful toward you, the DC of your Diplomacy check doesn't increase when you request dangerous aid or request aid that could result in punishment for your target.</Pair>
<Pair title="Ability">You can expend one use of mythic power to use this ability when attempting <Link to="/skill/intimidate">Intimidate</Link> checks, effectively allowing you to coerce someone into performing obviously dangerous or harmful acts. (Such use of this ability is often an evil act.)</Pair>
</Ability>
</>};
const _master_of_mercy = {title: "Master of Mercy", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="master-of-mercy-su" icon={["aid"]}>
<Pair single id="master-of-mercy-su" flavor="Your touch provides great relief.">Master of Mercy (Su)</Pair>
<Pair title="Ability"><p>If you have the <Link to="/ability/mercy">mercy</Link> class feature, when you <Link to="/ability/lay_on_hands">lay on hands</Link>, you can expend one use of mythic power to apply all the mercies of your level or lower instead of just the mercies you've selected.</p>
<p>If you don't have the mercy class feature, you can expend one use of mythic power as a <strong className="hl">standard action</strong> to remove a single condition from a creature you touch, using your tier as your paladin level to determine what mercies are available to you. You can select a different mercy each time you use this ability.</p>
</Pair>
</Ability>
</>};
const _master_of_shadows = {title: "Master of Shadows", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="master-of-shadows-ex" icon={["roll","boost"]}>
<Pair single id="master-of-shadows-ex" flavor="You are a master of moving unseen and unheard, and adept at guiding others in quiet and undetected movement.">Master of Shadows (Ex)</Pair>
<Pair title="Passive Ability">When you or any ally within 30 feet attempts Stealth checks, each of you rolls twice and takes the higher result.</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to add your tier to one ally's next Stealth check. The ally must be within 30 feet and the check must occur within the next minute.</Pair>
</Ability>
</>};
const _mob_ruler = {title: "Mob Ruler", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 29</Link></p>
<Ability id="mob-ruler-sp" icon={["aura","magic"]}>
<Pair single id="mob-ruler-sp" flavor="You can move a crowd to tranquility or whip it into a frenzy.">Mob Ruler (Sp)</Pair>
<Pair title="Ability"><p>By expending one use of mythic power, you can affect a large group of non-mythic creatures - anyone within 20 feet per tier who can see or hear you - with either <Link to="/spell/rage">rage</Link> or <Link to="/spell/calm_emotions">calm emotions</Link> (caster level equal to your character level).</p>
<p>If you expend two uses of mythic power, you can escalate an already riotous crowd into <Link to="/spell/confusion">confusion</Link> (as the spell) or direct their ire toward a target of your choosing (as <Link to="/spell/mass_suggestion">mass suggestion</Link>).</p>
</Pair>
</Ability>
</>};
const _mythic_bond = {title: "Mythic Bond", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="mythic-bond-ex" icon={["boost"]}>
<Pair single id="mythic-bond-ex">Mythic Bond (Ex)</Pair>
<Pair title="Ability">Your <em>hunter's bond</em> ability is more powerful than most. If your bond is with an animal, that animal gains half your favored enemy bonuses. If your <em>hunter's bond</em> is with your companions, you can activate the bond as a <strong className="hl">swift action</strong>, granting your allies your full <em>favored enemy</em> bonus instead of just half.</Pair>
</Ability>
</>};
const _shared_alertness = {title: "Shared Alertness", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="shared-alertness-ex" icon={["protect"]}>
<Pair single id="shared-alertness-ex" flavor="Your presence and guidance allow others to avoid traps and other dangers.">Shared Alertness (Ex)</Pair>
<Pair title="Prerequisites">Trap Sense ability</Pair>
<Pair title="Passive Ability">Allies within 30 feet of you that can clearly see and hear you gain your <em>trap sense</em> ability.</Pair>
<Pair title="Immediate Action">If you have <em>evasion</em> or <em>improved evasion,</em> you can expend one use of your mythic power to grant that ability to one ally within 30 feet until the beginning of your next turn.</Pair>
</Ability>
</>};
const _shatter_resilience = {title: "Shatter Resilience", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="shatter-resilience-ex" icon={["lower"]}>
<Pair single id="shatter-resilience-ex" flavor="You can channel your mythic power through your strike to lower your target's damage reduction.">Shatter Resilience (Ex)</Pair>
<Pair title="Ability">When you hit a creature that has DR, you can expend one use of mythic power as part of the attack to lower the target's DR by an amount equal to your tier (to a minimum of 0) for 1 minute. Multiple uses of this ability on the same creature don't stack.</Pair>
</Ability>
</>};
const _unfettered_spirit = {title: "Unfettered Spirit", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="unfettered-spirit-su" icon={["boost"]}>
<Pair single id="unfettered-spirit-su">Unfettered Spirit (Su)</Pair>
<Pair title="Prerequisites">Spirit Surge ability</Pair>
<Pair title="Immediate Action">When an ally within 30 feet fails a d20 roll that could be modified by your <em>spirit</em> bonus, you can spend 1 point of mythic power and allow your spirit to gain 1 additional point of influence over you to add your <em>spirit surge</em> die to the check's result. If the ally is receiving your spirit bonus from the <em>spirit influence</em> ability, you can choose to either spend your mythic power or allow your spirit to gain additional influence instead.</Pair>
</Ability>
</>};
const _words_of_hope = {title: "Words of Hope", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="words-of-hope-su" icon={["aura","roll"]}>
<Pair single id="words-of-hope-su">Words of Hope (Su)</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to inspire allies within a 30-foot radius, granting each of them the ability to roll twice and take the higher result on one attack roll, saving throw, skill check, or ability check. An ally can use this ability once per round for a number of rounds equal to half your tier, and must choose whether to roll twice before rolling the die. This is a language-dependent emotion effect.</Pair>
</Ability>
</>};
const _beacon_of_hope = {title: "Beacon of Hope", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 42</Link></p>
<Ability id="beacon-of-hope-su" icon={["aura","protect","aid"]}>
<Pair single id="beacon-of-hope-su" flavor="You radiate a supernatural aura that fills your allies with hope and resolve.">Beacon of Hope (Su)</Pair>
<Pair title="Passive Ability">All allies within 30 feet gain a +2 morale bonus against fear and emotion effects, and a +4 bonus on stabilization checks. Furthermore, each time one of these allies is subject to a healing spell or effect, it heals a number of additional hit points equal to your tier.</Pair>
<Pair title="Standard Action">Once per day, you can expend one use of mythic power and end this aura to heal all allies within 30 feet of an amount of damage equal to 1d6 hit points per tier you possess. If dismissed, the aura automatically reactivates 24 hours later.</Pair>
</Ability>
</>};
const _castigate = {title: "Castigate", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 43</Link></p>
<Ability id="castigate-su" icon={["aura","lower"]}>
<Pair single id="castigate-su" flavor="While your words can soothe and aid your friends, they are equally adept at assaulting your foes.">Castigate (Su)</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to unleash a scathing verbal assault that demoralizes all opponents within 30 feet for 1 minute, as if you had successfully used the <Link to="/skill/intimidate">Intimidate</Link> skill. These opponents must be able to clearly see and hear you, but this ability is not language dependent.</Pair>
</Ability>
</>};
const _fast_friends = {title: "Fast Friends", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 27</Link></p>
<Ability id="fast-friends-su" icon={["power"]}>
<Pair single id="fast-friends-su" flavor="You have such a way with words that you can befriend entire groups of people with a single utterance.">Fast Friends (Su)</Pair>
<Pair title="Standard Action"><p>You can expend one use of mythic power to improve the <Link to="/skill/attitude">attitudes</Link> of all non-mythic creatures within 30 feet by one step. You can use this ability multiple times to improve these creatures' attitudes by multiple steps. Mythic creatures receive a Will save (DC = 10 + your tier + your Charisma modifier) to negate this effect.</p>
<p>The improvement to attitude lasts a number of hours equal to your tier. This ability is generally ineffective in combat (except perhaps to sway the attitude of a crowd of bystanders or an unaffiliated neutral party) or against creatures that intend to harm you and your allies in the immediate future.</p>
</Pair>
</Ability>
</>};
const _fight_on = {title: "Fight On", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 43</Link></p>
<Ability id="fight-on-su" icon={["protect"]}>
<Pair single id="fight-on-su" flavor="With an order or a determined look, you spur a wounded ally to keep fighting.">Fight On (Su)</Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to allow a creature other than yourself that is reduced to fewer than 0 hit points to remain conscious and alive. The creature can't die from hit point damage until after the start of your next turn. You can extend this effect for 1 round at the start of your next turn by expending another use of mythic power as a <strong className="hl">free action</strong>.</Pair>
<Pair title="Special">Though the creature can't be killed by hit point damage, any damage it takes still applies to its current hit points. When this ability's effect ends, the creature falls unconscious or dies if its current hit points or other circumstances would otherwise cause it to do so. The creature must be within 30 feet for you to start or extend this effect.</Pair>
</Ability>
</>};
const _free_your_mind = {title: "Free Your Mind", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="free-your-mind-su" icon={["protect","down"]}>
<Pair single id="free-your-mind-su" flavor="You can reach into the mind of your allies and free them from unwanted influence.">Free Your Mind (Su)</Pair>
<Pair title="Full-Round Action">You can spend 1 point of mythic power to remove a mind-affecting effect currently affecting an ally within 30 feet. The effect immediately affects you instead, and you receive a saving throw to resist the effect as if you were the original target. If you succeed, the effect has no effect on you; otherwise, you are subject to it.</Pair>
</Ability>
</>};
const _inspiring_assault = {title: "Inspiring Assault", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 43</Link></p>
<Ability id="inspiring-assault-su" icon={["power","melee","ranged"]}>
<Pair single id="inspiring-assault-su">Inspiring Assault (Su)</Pair>
<Pair title="Swift Action"><p>You can expend one use of mythic power to inspire your allies to greatness in combat. Once per turn as a <strong className="hl">free action</strong>, each of your allies can either move up to its speed or make one melee or ranged attack at its full base attack bonus. These actions don't count against its actions for the turn.</p>
<p>Once activated, this ability lasts a number of rounds equal to your tier, but immediately ends if you don't damage an opponent with an attack or spell on your turn.</p>
</Pair>
<Pair title="Special">This ability doesn't stack with <Link to="/spell/haste">haste</Link> or similar effects. An ally must be within 30 feet of you at the start of its turn to benefit from this ability.</Pair>
</Ability>
</>};
const _stones_will_weep = {title: "Stones Will Weep", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 27</Link></p>
<Ability id="stones-will-weep-su" icon={["boost"]}>
<Pair single id="stones-will-weep-su" flavor="Your art can awaken the spirits of beasts, plants, and even the elements.">Stones Will Weep (Su)</Pair>
<Pair title="Prerequisites"><em>Bardic performance</em> ability</Pair>
<Pair title="Ability">You can attempt <Link to="/skill/perform">Perform</Link> checks in place of <Link to="/skill/handle_animal">Handle Animal</Link> checks.</Pair>
<Pair title="Ability"><p>You can expend one use of mythic power to speak with animals (as <Link to="/spell/speak_with_animals">speak with animals</Link>), plants (as <Link to="/spell/speak_with_plants">speak with plants</Link>) and elements (as <Link to="/spell/stone_tell">stone tell</Link>, except this effect targets fire, wind, and water as well as earth) for a number of minutes equal to your tier.</p>
<p>While speaking with plants or the elements, you can also request their aid, effectively allowing you to use <Link to="/spell/animate_objects">animate objects</Link>, <Link to="/spell/animate_plants">animate plants</Link>, <Link to="/spell/control_water">control water</Link>, <Link to="/spell/control_winds">control winds</Link>, and <Link to="/spell/stone_shape">stone shape</Link>.</p>
<p>You must expend one use of mythic power as well as one use of bardic performance for each round you want to use these spell-like abilities, and on each round you can simultaneously use a number of these abilities equal to half your tier.</p>
</Pair>
</Ability>
</>};
const _surge_of_inspiration = {title: "Surge of Inspiration", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 43</Link></p>
<Ability id="surge-of-inspiration-su" icon={["boost","protect"]}>
<Pair single id="surge-of-inspiration-su" flavor="Your very presence pushes those around you to be their very best.">Surge of Inspiration (Su)</Pair>
<Pair title="Immediate Action">When an ally within line of sight misses with an attack or fails a saving throw, you can expend one use of mythic power or your <Link to="/mythic/confidence">confidence</Link> ability to grant the ally the benefits of your <em>surge</em> ability on that attack roll or saving throw. The ally uses your surge die, and can apply the bonus after the result is revealed, possibly turning a failure into a success.</Pair>
</Ability>
</>};
const _unswerving_loyalty = {title: "Unswerving Loyalty", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 43</Link></p>
<Ability id="unswerving-loyalty-su" icon={["def"]}>
<Pair single id="unswerving-loyalty-su" flavor="You are a bastion of strength and resolve, and you possess the ability to protect your mind from even the most powerful charms and compulsions.">Unswerving Loyalty (Su)</Pair>
<Pair title="Passive Ability">You gain immunity to non-mythic mind-affecting effects, though you can choose to be affected by them if you wish.</Pair>
<Pair title="Immediate Action">When subject to a mind-affecting effect from a mythic source, you can expend one use of mythic power to gain immunity to that effect.</Pair>
</Ability>
</>};
const _words_of_valor = {title: "Words of Valor", topLink: ["Marshal Path Abilities","ability/marshal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 43</Link></p>
<Ability id="words-of-valor-su" icon={["aura","magic","protect"]}>
<Pair single id="words-of-valor-su" flavor="With a mere speech, you empower your allies to take on any foe.">Words of Valor (Su)</Pair>
<Pair title="Standard Action">You can expend two uses of mythic power to inspire all of your allies within a 30-foot radius, granting them the effects of the spell <Link to="/spell/heroism">heroism</Link> and making them immune to fear for 1 round per tier. Each mythic creature that is affected by this ability can use its <em>surge</em> ability once during this duration without having to expend one use of mythic power.</Pair>
</Ability>
</>};
const _additional_trick = {title: "Additional Trick", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 44</Link></p>
<Ability id="additional-trick-ex" icon={["power"]}>
<Pair single id="additional-trick-ex">Additional Trick (Ex)</Pair>
<Pair title="Ability">You learn an additional <em>trickster attack</em> ability.</Pair>
<Pair title="Special">You can select this ability twice.</Pair>
</Ability>
</>};
const _aim_for_the_eye = {title: "Aim for the Eye", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 30</Link></p>
<Ability id="aim-for-the-eye-ex" icon={["boost"]}>
<Pair single id="aim-for-the-eye-ex" flavor="You can home in on your targets with uncanny and supernatural accuracy.">Aim for the Eye (Ex)</Pair>
<Pair title="Ability"><p>You can make ranged sneak attacks from up to 60 feet away (rather than 30 feet).</p>
<p>When calculating range penalties for ranged attacks, you are always considered to be one range increment closer to the target than you actually are.</p>
</Pair>
<Pair title="Free Action"><p>Whenever you successfully score a critical hit against a flat-footed creature with a ranged attack, you can expend one use of mythic power to <Link to="/misc/blind">blind</Link> that creature for 1d4+1 rounds.</p>
<p>A mythic creature can attempt a Fortitude save to negate this effect (DC = 10 + your tier + your Dexterity modifier). Creatures that are immune to critical hits are immune to this ability, as are creatures with unusual anatomies (GM's discretion).</p>
</Pair>
</Ability>
</>};
const _assured_drinker = {title: "Assured Drinker", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 44</Link></p>
<Ability id="assured-drinker-ex" icon={["def"]}>
<Pair single id="assured-drinker-ex" flavor="No one can stop you from imbibing, even in combat.">Assured Drinker (Ex)</Pair>
<Pair title="Passive Ability">You don't provoke attacks of opportunity when drinking an elixir, extract, or potion.</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to retrieve and drink an elixir, extract, or potion.</Pair>
</Ability>
</>};
const _assured_skill = {title: "Assured Skill", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 44</Link></p>
<Ability id="assured-skill-ex" icon={["roll","boost"]}>
<Pair single id="assured-skill-ex" flavor="In times of need, you're virtually assured success when using skills.">Assured Skill (Ex)</Pair>
<Pair title="Free Action">Before you roll a skill check, you can expend one use of mythic power to roll that skill check twice, take the higher result, and add your tier to the total.</Pair>
</Ability>
</>};
const _astounding_disable = {title: "Astounding Disable", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 44</Link></p>
<Ability id="astounding-disable-ex" icon={["boost","def"]}>
<Pair single id="astounding-disable-ex">Astounding Disable (Ex)</Pair>
<Pair title="Ability">Whenever you use <Link to="/skill/disable_device">Disable Device</Link> to disarm a trap or open a lock, doing so is only a move action and doesn't provoke attacks of opportunity.</Pair>
</Ability>
</>};
const _clown = {title: "Clown", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 44</Link></p>
<Ability id="clown-su" icon={["lower","aura"]}>
<Pair single id="clown-su">Clown (Su)</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to make one creature laugh uncontrollably, as the <Link to="/spell/hideous_laughter">hideous laughter</Link> spell. The saving throw against this effect is equal to 10 + your tier + your Charisma modifier.</Pair>
<Pair title="Special">If you aren't in combat when you use this ability, it can affect any number of creatures in a burst with a radius of 10 feet per tier.</Pair>
</Ability>
</>};
const _combat_trickery = {title: "Combat Trickery", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 45</Link></p>
<Ability id="combat-trickery-ex" icon={["melee"]}>
<Pair single id="combat-trickery-ex" flavor="Through buffoonery and deceit, you can trick opponents into moving where you want them.">Combat Trickery (Ex)</Pair>
<Pair title="Ability"><p>You can make a single combat maneuver check using your <Link to="/skill/bluff">Bluff</Link> check modifier in place of your CMB. Apply the result of this check to all adjacent opponents, and resolve it for each enemy independently as a <Link to="/rule/bull_rush">bull rush</Link>, <Link to="/rule/drag">drag</Link>, or <Link to="/rule/reposition">reposition</Link> combat maneuver.</p>
<p>For example, if facing three opponents, you can roll one check and attempt to bull rush the first, drag the second, and reposition the third.</p>
</Pair>
</Ability>
</>};
const _compelling_feint = {title: "Compelling Feint", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 30</Link></p>
<Ability id="compelling-feint-ex" icon={["melee","lower"]}>
<Pair single id="compelling-feint-ex" flavor="Your parries, attacks, and dodges are sporadic and difficult to predict by those who oppose you.">Compelling Feint (Ex)</Pair>
<Pair title="Ability"><p>Whenever you <Link to="/rule/feint">feint</Link>, you can choose to feint against all opponents within 10 feet, using the same <Link to="/skill/bluff">Bluff</Link> check for each opponent.</p>
<p>If you expend one use of mythic power while you're feinting, any target you successfully feint against is considered flat-footed against the first attack any creature makes against it before its next turn.</p>
</Pair>
<Pair title="Special">You must use this ability after your Bluff check is rolled but before the results are revealed.</Pair>
</Ability>
</>};
const _control_the_mindless = {title: "Control the Mindless", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 45</Link></p>
<Ability id="control-the-mindless-su" icon={["magic"]}>
<Pair single id="control-the-mindless-su" flavor="You can gain control over mindless constructs and undead.">Control the Mindless (Su)</Pair>
<Pair title="Standard Action">Using this ability requires you to make a Knowledge check against the target's CMD. Use a <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> check against a mindless construct, or a <Link to="/skill/knowledge_religion">Knowledge (religion)</Link> check against a mindless undead. If your check equals or exceeds the creature's CMD, you can give the creature an order that lasts up to 1 round. For every 5 by which you beat the DC, your control lasts 1 additional round. The creature's creator or controller can't regain control during this time unless it also uses this ability.</Pair>
<Pair title="Special">If you expend one use of mythic power when attempting to use this ability, the duration of your control increases from rounds to an equal number of minutes.</Pair>
</Ability>
</>};
const _crime_spree = {title: "Crime Spree", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 45</Link></p>
<Ability id="crime-spree-su" icon={["power","melee"]}>
<Pair single id="crime-spree-su">Crime Spree (Su)</Pair>
<Pair title="Standard Action"><p>When not in combat, you can attempt two <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> checks to take items from other creatures, but you take a -5 penalty on each check.</p>
<p>In combat, you can expend one use of mythic power to attempt a <Link to="/rule/steal">steal</Link> combat maneuver check against each creature within your reach that you choose, without provoking attacks of opportunity.</p>
</Pair>
</Ability>
</>};
const _deadly_dodge = {title: "Deadly Dodge", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 45</Link></p>
<Ability id="deadly-dodge-ex" icon={["def","lower","roll"]}>
<Pair single id="deadly-dodge-ex">Deadly Dodge (Ex)</Pair>
<Pair title="Swift Action"><p>You can expend one use of mythic power to gain a +4 dodge bonus to your AC until the start of your next turn.</p>
<p>During this time, whenever a creature misses on a melee attack against you, it provokes an attack of opportunity from you. You can choose to either take this attack of opportunity or force that creature to reroll the attack and change the target to a creature of your choice that is adjacent to you and within the attacker's reach. This reroll uses the same modifiers as the initial attack roll.</p>
</Pair>
</Ability>
</>};
const _defensive_move = {title: "Defensive Move", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 45</Link></p>
<Ability id="defensive-move-ex" icon={["def"]}>
<Pair single id="defensive-move-ex">Defensive Move (Ex)</Pair>
<Pair title="Ability">Once per round, you can designate one opponent. Unless you attempt to move through that opponent's space, your movement (including standing up from a prone position) doesn't provoke attacks of opportunity from that opponent. If you move through the opponent's space, you can still attempt an <Link to="/skill/acrobatics">Acrobatics</Link> check to do so without provoking an attack of opportunity.</Pair>
<Pair title="Special">You can take this ability more than once. Each additional time you select it, you can designate one additional opponent when you move.</Pair>
</Ability>
</>};
const _down_like_dominoes = {title: "Down Like Dominoes", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 30</Link></p>
<Ability id="down-like-dominoes-ex" icon={["melee"]}>
<Pair single id="down-like-dominoes-ex">Down Like Dominoes (Ex)</Pair>
<Pair title="Free Action"><p>When you successfully <Link to="/rule/trip">trip</Link> a foe, you can attempt an additional trip attack against a creature adjacent to the first foe tripped at a -4 penalty. The adjacent creature must be no more than one size category larger than the creature you just tripped.</p>
<p>If this second trip is successful, you can continue to attempt to trip creatures as long as they are adjacent to the last one successfully tripped, taking a cumulative -4 penalty on each trip attempt after the first.</p>
</Pair>
<Pair title="Special">In a round, you can trip a number of creatures equal to half your tier in this way, and only until your first failed trip attempt. You don't provoke attacks of opportunity for tripping additional foes with this ability, and if you fail a trip attempt after the first there's no chance of you tripping yourself.</Pair>
</Ability>
</>};
const _enhance_magic_items = {title: "Enhance Magic Items", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 45</Link></p>
<Ability id="enhance-magic-items-ex" icon={["boost","power"]}>
<Pair single id="enhance-magic-items-ex" flavor="Your mythic presence enhances the power of certain magic items.">Enhance Magic Items (Ex)</Pair>
<Pair title="Passive Ability">Add <Link to="/misc/half">half</Link> your tier to the caster level of potions, scrolls, staves, and wands you use.</Pair>
<Pair title="Ability">When using a staff or wand, you may activate the item by expending one use of mythic power instead of one of the item's charges.</Pair>
</Ability>
</>};
const _faster_than_the_eye = {title: "Faster than the Eye", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 30</Link></p>
<Ability id="faster-than-the-eye-ex" icon={["boost","lower","power"]}>
<Pair single id="faster-than-the-eye-ex" flavor="Few can trace your expert skills of legerdemain.">Faster than the Eye (Ex)</Pair>
<Pair title="Move-Equivalent Action">You can use <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> to lift or plant objects with no penalty.</Pair>
<Pair title="Passive Ability">When you use Sleight of Hand to steal something, the target takes a penalty equal to your tier on its <Link to="/skill/perception">Perception</Link> check to notice the theft.</Pair>
<Pair title="Ability">You can use Sleight of Hand to plant a small object on someone else. When doing so, you use the same method and bonuses as you would for lifting the same item.</Pair>
</Ability>
</>};
const _ghostly_performance = {title: "Ghostly Performance", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 45</Link></p>
<Ability id="ghostly-performance-su" icon={["boost"]}>
<Pair single id="ghostly-performance-su">Ghostly Performance (Su)</Pair>
<Pair title="Ability"><p>Whenever you use <Link to="/ability/bardic_performance">bardic performance</Link>, you don't need to spend an action to maintain the effect. This means you can maintain the performance if <Link to="/rule/paralyzed">paralyzed</Link> or <Link to="/misc/stunned">stunned</Link>, although it still ends if you are unconscious or dead. You must still expend rounds of bardic performance to continue the effect.</p>
<p>Once you start a performance, its effect continues whether or not the subjects can perceive you or the performance. When the performance ends, its effects linger for a number of rounds equal to your tier. This extended duration stacks with any other abilities that extend the duration of your performance, such as <Link to="/feat/lingering_performance">Lingering Performance</Link>.</p>
</Pair>
<Pair title="Special">This ability doesn't change how many active performances you can have at once.</Pair>
</Ability>
</>};
const _impeccable_balance = {title: "Impeccable Balance", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="impeccable-balance-ex" icon={["boost","def"]}>
<Pair single id="impeccable-balance-ex" flavor="Even the smallest of handholds and outcroppings are more than sufficient for your purposes.">Impeccable Balance (Ex)</Pair>
<Pair title="Ability">You automatically succeed at all <Link to="/skill/acrobatics">Acrobatics</Link> checks to walk along narrow ledges. Your Acrobatics checks never take a penalty because of obstructed, slippery, sloped, or unsteady surfaces, and you can move at full speed across such surfaces with no penalty.</Pair>
<Pair title="Special">You also gain a +10 bonus to CMD against trip attacks.</Pair>
</Ability>
</>};
const _improbable_prestidigitation = {title: "Improbable Prestidigitation", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="improbable-prestidigitation-su" icon={["power"]}>
<Pair single id="improbable-prestidigitation-su">Improbable Prestidigitation (Su)</Pair>
<Pair title="Ability"><p>You can attempt a <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> check to hide or retrieve objects in a personal extradimensional space, similar to a <Link to="/magic-wondrous/glove_of_storing">glove of storing</Link>. You can take 10 or 20 on this check, and the space can hold up to 1 cubic foot of material per tier.</p>
<p>An item the size of a potion or dagger can be stored or retrieved with a successful DC 20 Sleight of Hand check; the DC increases to 25 for an item roughly the size of a one-handed weapon. Storing an item is a <strong className="hl">swift action</strong>, and retrieving it is a <strong className="hl">move action</strong>.</p>
</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to retrieve any number of items from your extradimensional space.</Pair>
</Ability>
</>};
const _inspire_minions = {title: "Inspire Minions", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="inspire-minions-ex" icon={["boost"]}>
<Pair single id="inspire-minions-ex">Inspire Minions (Ex)</Pair>
<Pair title="Passive Ability">When you use a spell, a bardic performance, or another class feature to grant a morale or competence bonus, the bonus increases by 2 for creatures with at least 4 Hit Dice fewer than you. For example, if you're a 6th-level bard using <Link to="/performance/inspire_courage">inspire courage</Link>, creatures with 2 Hit Dice or fewer receive a +4 morale bonus on fear saves and a +4 competence bonus on attack and weapon damage rolls instead of +2.</Pair>
</Ability>
</>};
const _knot_expert = {title: "Knot Expert", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 30</Link></p>
<Ability id="knot-expert-ex" icon={["power","melee"]}>
<Pair single id="knot-expert-ex" flavor="You can tie knots in rope with a flick of your wrist, and can do so from the far end of the rope.">Knot Expert (Ex)</Pair>
<Pair title="Swift Action">You can tie a knot in any rope you hold, including turning it into a lasso.</Pair>
<Pair title="Ability">You can also use a <Link to="/eq-weapon/whip">whip</Link>, <Link to="/eq-weapon/lasso">lasso</Link>, <Link to="/eq-weapon/spiked_chain">spiked chain</Link>, or similar weapon to constrict an opponent. In order to do so, you must make a successful attack with the rope-like weapon, after which you can, as a <strong className="hl">swift action</strong>, attempt a <Link to="/rule/grapple">grapple</Link> combat maneuver against that creature, adding your tier to your combat maneuver check. If you are successful, the creature is considered to be <Link to="/rule/grappled">grappled</Link>, though you are not, and you can deal <Link to="/umr/constrict">constrict</Link> damage to the creature equal to the amount of damage you could normally deal with the weapon used.</Pair>
</Ability>
</>};
const _master_dilettante = {title: "Master Dilettante", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="master-dilettante-ex" icon={["boost","power"]}>
<Pair single id="master-dilettante-ex" flavor="You are passingly familiar with almost every subject and have dabbled in numerous fields and activities.">Master Dilettante (Ex)</Pair>
<Pair title="Ability">You gain a competence bonus equal to your tier on all untrained skill checks. You can attempt all skill checks untrained, even if the skill normally cannot be used untrained.</Pair>
</Ability>
</>};
const _master_of_escape = {title: "Master of Escape", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="master-of-escape-su" icon={["def"]}>
<Pair single id="master-of-escape-su" flavor="You can use the Escape Artist skill to break free from spells and magical effects that limit your movement or actions.">Master of Escape (Su)</Pair>
<Pair title="Ability">While you're subject to a spell or effect that gives you the entangled, grappled, paralyzed, pinned, staggered, or stunned condition, once per round as a free action, you can attempt an <Link to="/skill/escape_artist">Escape Artist</Link> check to end the condition. The DC for this check is equal to the save DC of the spell or effect that caused the condition. If you succeed, you end one such condition on yourself (your choice), though this doesn't make you immune to similar effects from the same source (such as moving through <Link to="/spell/black_tentacles">black tentacles</Link> or <Link to="/spell/web">web</Link>). If the spell or effect doesn't allow a saving throw, you can't use this ability to overcome it.</Pair>
</Ability>
</>};
const _nimble_glide = {title: "Nimble Glide", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="nimble-glide-ex" icon={["def"]}>
<Pair single id="nimble-glide-ex">Nimble Glide (Ex)</Pair>
<Pair title="Ability">Whenever you fall, you don't take any damage and you land on your feet. When using this ability, you fall at a rate of 150 feet per round, and can move up to 5 feet horizontally for every 10 feet you fall.</Pair>
</Ability>
</>};
const _no_one_of_consequence = {title: "No One of Consequence", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="no-one-of-consequence-ex" icon={["def","magic"]}>
<Pair single id="no-one-of-consequence-ex" flavor="Your mythic nature is a cloak that can shield you from the minds and memories of others.">No One of Consequence (Ex)</Pair>
<Pair title="Passive Ability"><p>Creatures struggle to recognize you, recall your appearance, remember the nature of conversations they had with you, and recount the actions you took when you were in their presence. If a creature makes a deliberate attempt to recall details about time spent with you, it must succeed at a Will save (DC 10 + your tier + your Charisma modifier) to recall anything beyond vague details.</p>
<p>In addition, you're under a permanent <Link to="/spell/nondetection">nondetection</Link> effect with a caster level equal to your character level plus your tier.</p>
</Pair>
<Pair title="Special">You can end this effect at any time, and can resume it as a <strong className="hl">swift action</strong>.</Pair>
</Ability>
</>};
const _path_dabbling = {title: "Path Dabbling", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="path-dabbling-su" icon={["power"]}>
<Pair single id="path-dabbling-su">Path Dabbling (Su)</Pair>
<Pair title="Ability">Select one path ability from another mythic path. You must meet any other requirements that path ability has, including a minimum tier restriction.</Pair>
</Ability>
</>};
const _persuasive_countenance = {title: "Persuasive Countenance", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="persuasive-countenance-su" icon={["boost"]}>
<Pair single id="persuasive-countenance-su">Persuasive Countenance (Su)</Pair>
<Pair title="Ability">Whenever you encounter a creature whose attitude is at least indifferent to you, treat its attitude as one step better. If the creature's starting attitude is helpful, you can make requests of the creature with a +5 bonus on your <Link to="/skill/diplomacy">Diplomacy</Link> or <Link to="/skill/intimidate">Intimidate</Link> check.</Pair>
</Ability>
</>};
const _ranged_disable = {title: "Ranged Disable", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="ranged-disable-ex" icon={["power"]}>
<Pair single id="ranged-disable-ex">Ranged Disable (Ex)</Pair>
<Pair title="Standard Action"><p>You can use a thrown weapon or reach weapon to attempt a <Link to="/skill/disable_device">Disable Device</Link> check to disable a device. If you're using a thrown weapon, the range of this ability is 30 feet; otherwise, it's your reach with the reach weapon. You take a -5 penalty on the check and can't take 10 on the check, even if you have an ability that would normally allow you to do so.</p>
<p>If you expend one use of mythic power, you ignore the -5 penalty and can attempt the check in place of an attack (such as if making a full attack or attack of opportunity).</p>
</Pair>
</Ability>
</>};
const _rebounding_stare = {title: "Rebounding Stare", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="rebounding-stare-su" icon={["boost"]}>
<Pair single id="rebounding-stare-su" flavor="You can cause your hypnotic stare to bounce between creatures.">Rebounding Stare (Su)</Pair>
<Pair title="Prerequisites"><em>Hypnotic Stare</em> ability</Pair>
<Pair title="Ability">When you use your <em>hypnotic stare,</em> you can spend 1 point of mythic power to affect an additional creature within 30 feet of the original target with the stare for 1 round. You can affect additional creatures up to your mythic tier. You can maintain additional stares by spending 1 point of mythic power per additional stare each round.</Pair>
</Ability>
</>};
const _redirect_attention = {title: "Redirect Attention", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 31</Link></p>
<Ability id="redirect-attention-ex" icon={["power","boost","cone","lower"]}>
<Pair single id="redirect-attention-ex">Redirect Attention (Ex)</Pair>
<Pair title="Ability"><p>You can expend one use of mythic power to direct the attention of a number of creatures equal to your tier within line of sight toward a location or general direction you choose - and away from others. Non-mythic creatures automatically turn toward the point you choose. Mythic targets receive a Will saving throw to resist this effect (DC = 10 + your tier + your Wisdom modifier).</p>
<p>The effect persists for 1 round per tier, during which time affected targets receive a +5 bonus on <Link to="/skill/perception">Perception</Link> checks to notice anything unusual within a 60-foot-cone in the direction you indicate and a -15 penalty on Perception checks to notice anything elsewhere.</p>
</Pair>
<Pair title="Special">This effect counts as a diversion to hide for creatures attempting to use <Link to="/skill/stealth">Stealth</Link> in any area other than the location you directed attention toward.</Pair>
</Ability>
</>};
const _ricochet = {title: "Ricochet", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="ricochet-ex" icon={["ranged"]}>
<Pair single id="ricochet-ex">Ricochet (Ex)</Pair>
<Pair title="Ability">Whenever a creature has cover from your ranged attack, you can deflect the shot off a nearby surface, treating that surface as the origin point of the attack to determine whether the target receives a <Link to="/rule/cover">cover</Link> bonus to its AC. You can use this ability to attack a creature with total concealment from you if you know what square it occupies, but the attack still has a 50% miss chance.</Pair>
</Ability>
</>};
const _shadow_stealth = {title: "Shadow Stealth", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="shadow-stealth-ex" icon={["def","magic"]}>
<Pair single id="shadow-stealth-ex">Shadow Stealth (Ex)</Pair>
<Pair title="Passive Ability">Whenever you're in darkness, you can move at full speed within that area without taking a penalty on <Link to="/skill/stealth">Stealth</Link> checks.</Pair>
<Pair title="Move-Equivalent Action">You can expend one use of mythic power to teleport from one area of darkness to another within 100 feet as if using <Link to="/spell/greater_teleport">greater teleport</Link>. You must have line of effect to the destination.</Pair>
</Ability>
</>};
const _snipers_riposte = {title: "Sniper's Riposte", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 31</Link></p>
<Ability id="snipers-riposte-ex" icon={["def","boost"]}>
<Pair single id="snipers-riposte-ex" flavor="You're an expert at defending yourself while aiming a ranged weapon.">Sniper's Riposte (Ex)</Pair>
<Pair title="Passive Ability">You don't provoke attacks of opportunity from making ranged attacks.</Pair>
<Pair title="Swift Action">You can expend one use of mythic power to negate the Stealth check penalty for sniping for 1 round.</Pair>
</Ability>
</>};
const _subtle_magic = {title: "Subtle Magic", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 46</Link></p>
<Ability id="subtle-magic-ex" icon={["def"]}>
<Pair single id="subtle-magic-ex">Subtle Magic (Ex)</Pair>
<Pair title="Ability">Whenever you cast a spell or activate a spell trigger or spell completion magic item, you can attempt a <Link to="/skill/bluff">Bluff</Link> skill check opposed by a <Link to="/skill/sense_motive">Sense Motive</Link> check from anyone that can see you. Those who fail the opposed check don't know that you cast a spell or activated an item unless it has an obvious effect that emanates from you. In addition, the magical auras of magical effects on you and magic items you carry (except for artifacts) can't be detected.</Pair>
</Ability>
</>};
const _supreme_stealth = {title: "Supreme Stealth", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="supreme-stealth-ex" icon={["def"]}>
<Pair single id="supreme-stealth-ex">Supreme Stealth (Ex)</Pair>
<Pair title="Ability">Choose one of the following senses: <Link to="/umr/blindsight">blindsight</Link>, <Link to="/umr/scent">scent</Link>, or <Link to="/umr/tremorsense">tremorsense</Link>. A creature using the chosen sense can't automatically detect you, and must succeed at <Link to="/skill/perception">Perception</Link> checks as normal to do so. If you choose blindsight, this ability also affects <Link to="/umr/blindsense">blindsense</Link>.</Pair>
<Pair title="Special">You can select this ability up to three times, each time choosing a different sense.</Pair>
</Ability>
</>};
const _this_might_just_work = {title: "This Might Just Work", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="this-might-just-work-ex" icon={["boost"]}>
<Pair single id="this-might-just-work-ex" flavor="You're adept at combining optimistic resourcefulness with natural skill.">This Might Just Work (Ex)</Pair>
<Pair title="Ability">You can attempt a skill check with a class skill in place of a skill that uses the same ability score modifier. For example, you could attempt an <Link to="/skill/acrobatics">Acrobatics</Link> check in place of a <Link to="/skill/stealth">Stealth</Link> check because both skills are based on Dexterity. You take a -5 penalty on this check and can't take 10 or 20 on it. The GM can disallow certain uses of this ability when the skill can't possibly be applied to the task.</Pair>
</Ability>
</>};
const _thwart_detection = {title: "Thwart Detection", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="thwart-detection-su" icon={["def","protect"]}>
<Pair single id="thwart-detection-su">Thwart Detection (Su)</Pair>
<Pair title="Ability"><p>You can bypass magical constructs, spells, and traps that are meant to allow only certain creatures to move or act within their range. This includes constructs, spells, and traps that can be bypassed with a password as well as those that can be programmed to exclude specific creatures based on type or other physical characteristics (such as <Link to="/spell/alarm">alarm</Link>, <Link to="/spell/forbiddance">forbiddance</Link>, <Link to="/spell/glyph_of_warding">glyph of warding</Link>, and <Link to="/spell/symbol_of_death">symbol of death</Link>).</p>
<p>You must be aware of the construct, spell, or trap's existence, though not necessarily its specific parameters, for this ability to function. For instance, you can't bypass a trap you haven't noticed.</p>
<p>You can fool a mindless construct if it was programmed to allow certain creatures to enter its area without provoking a response, but not if it was ordered to prevent anyone from entering with no exceptions.</p>
</Pair>
<Pair title="Special">If you expend one use of mythic power for each effect, you can bring with you a number of allies equal to your tier. They must remain within 10 feet of you until out of range of the bypassed effect.</Pair>
</Ability>
</>};
const _titans_bane = {title: "Titan's Bane", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="titans-bane-ex" icon={["def","lower"]}>
<Pair single id="titans-bane-ex">Titan's Bane (Ex)</Pair>
<Pair title="Ability">You can move through the space of any creature two or more size categories larger than you without provoking attacks of opportunity, and you can share such a creature's space. When sharing a larger opponent's space, you gain <Link to="/rule/cover">cover</Link> against all melee and ranged attacks it makes, and it is considered flat-footed for the purposes of any melee or ranged attacks you make against it.</Pair>
</Ability>
</>};
const _transfer_magic = {title: "Transfer Magic", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="transfer-magic-su" icon={["touch"]}>
<Pair single id="transfer-magic-su" flavor="Your mythic nature allows you to take magic from others as easily as you could take their gold.">Transfer Magic (Su)</Pair>
<Pair title="Standard Action"><p>By expending one use of mythic power, you can make a melee touch attack to transfer an active magical effect from a target creature to you. If you succeed, the highest-level effect on the target transfers to you (determine randomly if the target has multiple effects with the same level), ending the effect for the target and continuing it on you with the remaining duration as if you were the original target.</p>
<p>You may end the effect on yourself as a <strong className="hl">standard action</strong>; this doesn't cause it to revert to the original target. If the transferred magic can't affect you (for example, if it doesn't affect creatures of your type), it ends immediately as if dispelled. You can't use this ability to transfer continuous bonuses from magic items, such as an armor bonus from bracers of armor.</p>
</Pair>
</Ability>
</>};
const _trap_taker = {title: "Trap Taker", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="trap-taker-ex" icon={["power"]}>
<Pair single id="trap-taker-ex">Trap Taker (Ex)</Pair>
<Pair title="Ability"><p>You can use the <Link to="/skill/use_magic_device">Use Magic Device</Link> skill instead of <Link to="/skill/disable_device">Disable Device</Link> to disable magical traps. If your Use Magic Device check overcomes the DC to disable the trap by 5 or more, you can instead leave the trap in place, but change it so that you and your allies can bypass it.</p>
<p>You can also alter the trap so the original creator and any creatures he might have designated as safe instead set off the trap. If you expend one use of mythic power when altering a trap in this way, you can move the trap to any point within 100 feet that is in line of sight.</p>
</Pair>
</Ability>
</>};
const _treacherous_critical = {title: "Treacherous Critical", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="treacherous-critical-ex" icon={["melee"]}>
<Pair single id="treacherous-critical-ex">Treacherous Critical (Ex)</Pair>
<Pair title="Ability">When you score a critical threat, you can attempt a free combat maneuver check instead of dealing extra damage. If you do, attempt your confirmation roll as normal and add your tier to the result. If the result is equal to or greater than your opponent's CMD, the attack deals damage as normal and you can attempt a free <Link to="/rule/dirty_trick">dirty trick</Link>, <Link to="/rule/disarm">disarm</Link>, <Link to="/rule/reposition">reposition</Link>, or <Link to="/rule/trip">trip</Link> combat maneuver check against that opponent, using the confirmation roll as your combat maneuver check for the purpose of determining the effects of the maneuver.</Pair>
</Ability>
</>};
const _unintentional_feint = {title: "Unintentional Feint", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 31</Link></p>
<Ability id="unintentional-feint-ex" icon={["melee","ranged"]}>
<Pair single id="unintentional-feint-ex" flavor="You make near misses look like expert feints, and your efforts are rarely wasted.">Unintentional Feint (Ex)</Pair>
<Pair title="Ability">If you make an attack roll that misses your original target, you can expend one use of mythic power to specify a second target, which must be adjacent to you (if a melee attack) or the original target (if a ranged attack). If the second target would be hit by what you rolled, you hit that target and deal damage as normal.</Pair>
</Ability>
</>};
const _unwavering_skill = {title: "Unwavering Skill", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="unwavering-skill-ex" icon={["power"]}>
<Pair single id="unwavering-skill-ex">Unwavering Skill (Ex)</Pair>
<Pair title="Ability">You can always take 10 or 20 on class skills, even if threatened or in a hazardous situation. You can't use this ability with skill checks that don't normally allow you to take 10 or take 20.</Pair>
</Ability>
</>};
const _wall_run = {title: "Wall Run", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="wall-run-ex" icon={["power"]}>
<Pair single id="wall-run-ex">Wall Run (Ex)</Pair>
<Pair title="Ability">When you move, you can travel across vertical surfaces as if they were floors. If your movement doesn't end on a horizontal surface, you fall at the end of your move unless you are able to remain in place using another ability (such as using the <Link to="/skill/climb">Climb</Link> skill to cling to a handhold). The vertical surface must be capable of supporting your weight - for example, you couldn't move across a windowpane or curtain.</Pair>
</Ability>
</>};
const _combat_saboteur = {title: "Combat Saboteur", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 47</Link></p>
<Ability id="combat-saboteur-ex" icon={["melee","lower"]}>
<Pair single id="combat-saboteur-ex">Combat Saboteur (Ex)</Pair>
<Pair title="Ability">You can sabotage an opponent's gear with a simple touch. This sabotage is a <Link to="/rule/sunder">sunder</Link> combat maneuver that doesn't provoke attacks of opportunity. Add your tier to your CMB when attempting this maneuver. If you succeed, you can give the <Link to="/misc/broken">broken</Link> condition to a single item the opponent is wielding or carrying. This attack doesn't deal any damage to the object. The condition can be removed by spending 1 minute undoing the sabotage, or instantaneously with <Link to="/spell/mending">mending</Link> or a similar spell.</Pair>
</Ability>
</>};
const _critical_skill = {title: "Critical Skill", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="critical-skill-su" icon={["boost"]}>
<Pair single id="critical-skill-su">Critical Skill (Su)</Pair>
<Pair title="Ability">Whenever you roll a natural 20 on a skill check, you perform that skill with exceptional proficiency. Typically, this means that the task takes half the normal amount of time to accomplish. If the skill would normally take a full-round action, it instead takes a standard action. If it would normally take a standard or move action, it instead takes a swift action. If it would normally take a swift or free action, it instead takes no time at all.</Pair>
<Pair title="Special">The GM might rule that instead of reducing the amount of time needed, using the skill takes the normal amount of time but the critical success results in some other added benefit, depending on the skill being used and the situation.</Pair>
</Ability>
</>};
const _ethereal_trapsmith = {title: "Ethereal Trapsmith", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 31</Link></p>
<Ability id="ethereal-trapsmith-su" icon={["power"]}>
<Pair single id="ethereal-trapsmith-su">Ethereal Trapsmith (Su)</Pair>
<Pair title="Full-Round Action"><p>You can expend one use of mythic power to spontaneously create a mechanical trap in any empty space within 30 feet. This trap must be chosen from those listed below (other traps may be allowed at the GM's discretion). The trap's CR can't be higher than your tier, and the trap remains in the place you designate for a number of hours equal to your tier. As long as you have line of sight to a trap that you've summoned with this ability, created through other means, bypassed, or reprogrammed to your benefit, you can trigger that trap as a <strong className="hl">swift action</strong>, no matter your distance to it.</p>
</Pair>
</Ability>
<div className="constrained"><AccordionGroup id="List of Traps"><IonAccordion value="List of Traps"><IonItem color="light" slot="header"><IonLabel>List of Traps</IonLabel></IonItem><div slot="content">
<Block titled size="minimal"><Row><Cell><p>Ethereal Traps</p>
</Cell></Row>
<Row><Cell>CR 1</Cell><Cell><Link to="/trap/arrow_trap">Arrow Trap</Link><del>- <Link to="/trap/pit_trap">Pit Trap</Link></del>- <Link to="/trap/poisoned_dart_trap">Poisoned Dart Trap</Link>~- <Link to="/trap/swinging_axe_trap">Swinging Axe Trap</Link></Cell></Row>
<Row><Cell>CR 2</Cell><Cell><Link to="/trap/burning_hands_trap">Burning Hands Trap</Link><del>- <Link to="/trap/javelin_trap">Javelin Trap</Link></del>- <Link to="/trap/spiked_pit_trap">Spiked Pit Trap</Link></Cell></Row>
<Row><Cell>CR 3</Cell><Cell><Link to="/trap/acid_arrow_trap">Acid Arrow Trap</Link>~- <Link to="/trap/camouflaged_pit_trap">Camouflaged Pit Trap</Link></Cell></Row>
<Row><Cell>CR 4</Cell><Cell><Link to="/trap/electricity_arc_trap">Electricity Arc Trap</Link>~- <Link to="/trap/wall_scythe_trap">Wall Scythe Trap</Link></Cell></Row>
<Row><Cell>CR 5</Cell><Cell><Link to="/trap/falling_block_trap">Falling Block Trap</Link>~- <Link to="/trap/fireball_trap">Fireball Trap</Link></Cell></Row>
<Row><Cell>CR 6</Cell><Cell><Link to="/trap/flame_strike_trap">Flame Strike Trap</Link>~- <Link to="/trap/wyvern_arrow_trap">Wyvern Arrow Trap</Link></Cell></Row>
<Row><Cell>CR 7</Cell><Cell><Link to="/trap/frost_fangs_trap">Frost Fangs Trap</Link>~- <Link to="/trap/summon_monster_vi_trap">Summon Monster VI Trap</Link></Cell></Row>
<Row><Cell>CR 8</Cell><Cell><Link to="/trap/camouflaged_spiked_pit_trap">Camouflaged Spiked Pit Trap</Link>~- <Link to="/trap/insanity_mist_trap">Insanity Mist Trap</Link></Cell></Row>
<Row><Cell>CR 9</Cell><Cell><Link to="/trap/hail_of_arrows_trap">Hail of Arrows Trap</Link>~- <Link to="/trap/shocking_floor_trap">Shocking Floor Trap</Link></Cell></Row>
<Row><Cell>CR 10</Cell><Cell><Link to="/trap/chamber_of_blades_trap">Chamber of Blades Trap</Link>~- <Link to="/trap/energy_drain_trap">Energy Drain Trap</Link></Cell></Row>
<Row><Cell>CR 11</Cell><Cell><Link to="/trap/cone_of_cold_trap">Cone of Cold Trap</Link></Cell></Row>
<Row><Cell>CR 12</Cell><Cell><Link to="/trap/poisoned_pit_trap">Poisoned Pit Trap</Link></Cell></Row>
<Row><Cell>CR 13</Cell><Cell><Link to="/trap/maximized_fireball_trap">Maximized Fireball Trap</Link></Cell></Row>
<Row><Cell>CR 14</Cell><Cell><Link to="/trap/harm_trap">Harm Trap</Link></Cell></Row>
<Row><Cell>CR 15</Cell><Cell><Link to="/trap/crushing_stone_trap">Crushing Stone Trap</Link></Cell></Row>
<Row><Cell>CR 16</Cell><Cell><Link to="/trap/empowered_disintegrate_trap">Empowered Disintegrate Trap</Link></Cell></Row>
<Row><Cell>CR 17</Cell><Cell><Link to="/trap/lightning_bolt_gallery_trap">Lightning Bolt Gallery Trap</Link></Cell></Row>
<Row><Cell>CR 18</Cell><Cell><Link to="/trap/deadly_spear_trap">Deadly Spear Trap</Link></Cell></Row>
<Row><Cell>CR 19</Cell><Cell><Link to="/trap/meteor_swarm_trap">Meteor Swarm Trap</Link></Cell></Row></Block>
</div></IonAccordion></AccordionGroup></div>
</>};
const _feather_step = {title: "Feather Step", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 31</Link></p>
<Ability id="feather-step-su" icon={["boost","def","power"]}>
<Pair single id="feather-step-su" flavor="Your steps are deft and always sure.">Feather Step (Su)</Pair>
<Pair title="Ability">You gain a bonus on <Link to="/skill/acrobatics">Acrobatics</Link> checks equal to your tier. You can move at full speed across any narrow or uneven surface, and can run across fragile surfaces that can't hold your weight (including liquids) without peril as long as you end your turn on a solid surface. You leave no tracks (as <Link to="/spell/pass_without_trace">pass without trace</Link>), and ignore adverse effects from nonmagical difficult terrain and ground hazards, including <Link to="/eq-misc/caltrops">caltrops</Link>.</Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to balance on razor edges and pinpoints, allowing you to ignore damage from spiked pit traps and similar hazards for a number of rounds equal to your tier.</Pair>
</Ability>
</>};
const _fickle_attack = {title: "Fickle Attack", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="fickle-attack-ex" icon={["roll","boost"]}>
<Pair single id="fickle-attack-ex">Fickle Attack (Ex)</Pair>
<Pair title="Ability">Whenever you roll damage for a melee or ranged attack with a weapon or alchemical item, you can treat any natural 1s on the damage dice as if they were the highest possible number on those dice.</Pair>
<Pair title="Special">You can select this ability up to three times. The second time you select it, treat 1s and 2s as the highest value. The third time, treat 1s, 2s, and 3s as the highest value.</Pair>
</Ability>
</>};
const _menacing_whisper = {title: "Menacing Whisper", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="menacing-whisper-ex" icon={["lower","magic"]}>
<Pair single id="menacing-whisper-ex">Menacing Whisper (Ex)</Pair>
<Pair title="Swift Action">Whenever you're adjacent to a creature that can't see you (whether through <Link to="/skill/stealth">Stealth</Link>, magic, or the creature being unable to see) but can hear you, you can attempt an <Link to="/skill/intimidate">Intimidate</Link> check to demoralize that creature. You can expend one use of mythic power as a <strong className="hl">free action</strong> to give such a creature a <Link to="/spell/suggestion">suggestion</Link>. The save DC against this effect is 10 + your tier + your Charisma modifier.</Pair>
</Ability>
</>};
const _mirror_dodge = {title: "Mirror Dodge", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="mirror-dodge-su" icon={["def"]}>
<Pair single id="mirror-dodge-su">Mirror Dodge (Su)</Pair>
<Pair title="Immediate Action">When hit by a melee or ranged attack, you can expend one use of mythic power to replace yourself with an illusory duplicate and teleport to any open square within 30 feet of your current position. You take no damage from this attack, which instead destroys your illusory duplicate (similar to <Link to="/spell/mirror_image">mirror image</Link>). Using this ability requires a line of effect to the teleportation target square.</Pair>
</Ability>
</>};
const _perfect_lie = {title: "Perfect Lie", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="perfect-lie-ex" icon={["boost"]}>
<Pair single id="perfect-lie-ex">Perfect Lie (Ex)</Pair>
<Pair title="Ability">When telling a lie, you can expend one use of mythic power to make the lie indiscernible from the truth by both <Link to="/skill/sense_motive">Sense Motive</Link> and magic. Obvious proof of your falsehood still reveals the lie for what it is, but in absence of proof, those who hear your lie believe it.</Pair>
</Ability>
</>};
const _perfect_mimic = {title: "Perfect Mimic", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="perfect-mimic-su" icon={["lower","magic","boost"]}>
<Pair single id="perfect-mimic-su">Perfect Mimic (Su)</Pair>
<Pair title="Ability"><p>You can use the <Link to="/skill/disguise">Disguise</Link> skill as a <strong className="hl">full-round action</strong>. When you attempt to impersonate a specific person, those familiar with the individual receive only half the normal bonus from familiarity to see through your disguise.</p>
<p>If you expend one use of mythic power when creating a disguise to impersonate an individual, you can read that creature's mind as if using <Link to="/spell/detect_thoughts">detect thoughts</Link> with a range of 1 mile. This allows you to better mimic the individual, granting you a further +10 bonus on opposed Disguise skill checks.</p>
<p>The target of your impersonation receives a Will saving throw (DC 10 + your tier + your Charisma modifier) to negate the detect thoughts aspect of this ability.</p>
</Pair>
</Ability>
</>};
const _quick_trick = {title: "Quick Trick", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="quick-trick-su" icon={["power"]}>
<Pair single id="quick-trick-su">Quick Trick (Su)</Pair>
<Pair title="Prerequisites">Mesmerist trick ability</Pair>
<Pair title="Immediate Action">When a triggering condition is met against you or an ally within reach for a trick you know, you can spend 1 point of mythic power to implant the trick in yourself or the ally and immediately activate the trick.</Pair>
</Ability>
</>};
const _sardonic_wit = {title: "Sardonic Wit", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="sardonic-wit-su" icon={["aid"]}>
<Pair single id="sardonic-wit-su" flavor="You know exactly when to lighten the mood and help shake off the doldrums.">Sardonic Wit (Su)</Pair>
<Pair title="Move-Equivalent Action">You can expend one use of mythic power to remove a single mind-affecting effect from one creature within 30 feet. This ability doesn't work on effects with an instantaneous or permanent duration.</Pair>
</Ability>
</>};
const _vanishing_move = {title: "Vanishing Move", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 48</Link></p>
<Ability id="vanishing-move-su" icon={["def"]}>
<Pair single id="vanishing-move-su" flavor="When you wish to not be seen, you aren't.">Vanishing Move (Su)</Pair>
<Pair title="Swift Action">You can make yourself invisible until the end of your turn. This effect ends if you do anything other than move. If you expend one use of mythic power when using this ability, it instead acts as <Link to="/spell/greater_invisibility">greater invisibility</Link> using double your tier as your caster level.</Pair>
</Ability>
</>};
const _bloody_streak = {title: "Bloody Streak", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 31</Link></p>
<Ability id="bloody-streak-ex" icon={["boost"]}>
<Pair single id="bloody-streak-ex">Bloody Streak (Ex)</Pair>
<Pair title="Swift Action"><p>Whenever you successfully deal <Link to="/ability/sneak_attack">sneak attack</Link> damage to a creature, you can expend one use of mythic power to heighten your bloodshed. Thereafter, every consecutive round that you deal sneak attack damage, add a cumulative +1d6 bonus on your sneak attack damage roll. The targets of these sneak attacks don't need to be the same. You can gain a maximum number of bonus d6s on your sneak attack damage in this way equal to your tier.</p>
<p>As soon as you fail to deal sneak attack damage to a creature in a round, this effect ends and you no longer gain the bonus on sneak attack damage until you use this ability again.</p>
<p>For example, a 10th-level rogue, 6th-tier trickster uses this ability after dealing 5d6 points of sneak attack damage to a foe. On the next round, she deals 6d6 points of sneak attack damage to a foe (5d6 from her rogue levels + 1d6 from this ability). The round after that, she deals 7d6 points of sneak attack damage, but on the next round, she fails to deal any sneak attack damage, and so her sneak attack damage resets back to 5d6.</p>
</Pair>
</Ability>
</>};
const _bottled_talent = {title: "Bottled Talent", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 30</Link></p>
<Ability id="bottled-talent-su" icon={["touch","power"]}>
<Pair single id="bottled-talent-su">Bottled Talent (Su)</Pair>
<Pair title="Standard Action"><p>You can expend one use of mythic power and attempt a melee touch attack against a creature with class levels. If you succeed, choose one of that creature's class features with limited uses, such as <em>rage,</em> <em>smite evil,</em> or a single spell with a casting time of 1 standard action. You replicate that ability and place it into an item you hold for 10 minutes per tier.</p>
<p>Any creature holding the item can expend 1 point of mythic power as a <strong className="hl">standard action</strong> to activate the replicated feature, using the level of the creature touched as their level for any effects based on level. You cannot replicate a specific feature from a creature more than once every 24 hours in this way.</p>
</Pair>
</Ability>
</>};
const _class_mimic = {title: "Class Mimic", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 49</Link></p>
<Ability id="class-mimic-su" icon={["power"]}>
<Pair single id="class-mimic-su" flavor="The abilities of your allies are available to you with a touch.">Class Mimic (Su)</Pair>
<Pair title="Standard Action">You can expend one use of mythic power and touch a willing creature to copy one of that creature's class features. You gain the use of this class feature for 10 minutes per tier, using the level of the creature touched as your level for any effects based on level. You can't copy an ability that has a limited number of uses per day (such as <em>rage,</em> <em>smite evil,</em> or spellcasting) or an ability that involves a companion (such as eidolon, <em>hunter's bond,</em> or <em>nature bond</em>).</Pair>
<Pair title="Special">You can have only one use of this ability in effect at one time. If you use this ability again, any previous use immediately ends. You can't copy the same ability more than once per day.</Pair>
</Ability>
</>};
const _enduring_elixir = {title: "Enduring Elixir", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 49</Link></p>
<Ability id="enduring-elixir-su" icon={["boost"]}>
<Pair single id="enduring-elixir-su">Enduring Elixir (Su)</Pair>
<Pair title="Ability">Whenever you drink an elixir, extract, or potion with a duration of 10 minutes per level or longer, you can change its duration to 1 day. You can have this ability in effect on only one elixir, extract, or potion at a time. Using it on a second one causes the duration of the first to revert to normal - and to end immediately if the normal duration would have expired.</Pair>
<Pair title="Special">If you're at least 9th tier, you can select this ability a second time to have it work on extracts and potions with a duration of 1 minute or longer.</Pair>
</Ability>
</>};
const _precision_critical = {title: "Precision Critical", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 49</Link></p>
<Ability id="precision-critical-ex" icon={["boost"]}>
<Pair single id="precision-critical-ex">Precision Critical (Ex)</Pair>
<Pair title="Passive Ability">Whenever you score a critical hit, double any extra <Link to="/misc/precision_damage">precision damage</Link> dice, such as sneak attack damage. These dice are only doubled, not multiplied by the weapon's critical modifier.</Pair>
</Ability>
</>};
const _slayers_cyclone = {title: "Slayer's Cyclone", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 49</Link></p>
<Ability id="slayers-cyclone-ex" icon={["melee"]}>
<Pair single id="slayers-cyclone-ex" flavor="When you spot a breach in an enemy's defenses, you make attacks with a lethal blend of speed and precision.">Slayer's Cyclone (Ex)</Pair>
<Pair title="Full-Round Action">You can make a single melee attack at your highest base attack bonus. If you hit and the target is flat-footed, deal damage as normal. You can then move and make another attack. You may continue this process until you miss, attack an opponent that isn't flat-footed, or attack an opponent you already hit this round. You can't move more than double your speed in this way in 1 round.</Pair>
</Ability>
</>};
const _steal_power = {title: "Steal Power", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 49</Link></p>
<Ability id="steal-power-su" icon={["touch","boost","lower"]}>
<Pair single id="steal-power-su">Steal Power (Su)</Pair>
<Pair title="Standard Action">By attempting a melee touch attack, you can try to steal mythic power from another creature. The target must have at least one use of mythic power available. If the attack hits, attempt an opposed d20 roll against the target, adding your tier. If your total exceeds that of the target, the target loses one use of mythic power and you gain one use. You can use this ability on a given creature only once per day.</Pair>
</Ability>
</>};
const _unending_performance = {title: "Unending Performance", topLink: ["Trickster Path Abilities","ability/trickster_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 49</Link></p>
<Ability id="unending-performance-su" icon={["boost"]}>
<Pair single id="unending-performance-su" flavor="You can imbue an ally with power that lingers for a full day.">Unending Performance (Su)</Pair>
<Pair title="Ability">Whenever you use a spell, bardic performance, or another class feature to grant a morale or competence bonus, you can designate any one creature affected by this bonus. The designated creature keeps this bonus for up to 24 hours.</Pair>
<Pair title="Special">You can have only one creature designated in this way at a time. If you designate a new creature, the bonus immediately ends for the previous target. The creature you designate must be one of the targets when you cast the spell, start the performance, or use the class feature.</Pair>
</Ability>
</>};
const _akitonian_physiology = {title: "Akitonian Physiology", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 9</Link></p>
<Ability id="akitonian-physiology-ex" icon={["power","down"]}>
<Pair single id="akitonian-physiology-ex">Akitonian Physiology (Ex)</Pair>
<Pair title="Prerequisites">Gained mythic power via <Link to="/rule/doorway_to_the_red_star">Doorway to the Red Star</Link></Pair>
<Pair title="Ability">When you select this path ability, you permanently reshape your body in imitation of the alien species of Akiton, permanently gaining the benefits of one of the following alchemist discoveries: <Link to="/discovery/chameleon">chameleon</Link>, <Link to="/discovery/preserve_organs">preserve organs</Link>, <Link to="/discovery/tumor_familiar">tumor familiar</Link>, or <Link to="/discovery/vestigial_arm">vestigial arm</Link>. Your <Link to="/class/alchemist">alchemist</Link> level for the purpose of this ability is equal to your tier plus your alchemist level.</Pair>
<Pair title="Special">You can select this path ability multiple times, each time selecting a new permanent mutation. Each time beyond the first that you take this path ability, your pool of mythic power is permanently reduced by 1 (as that power is used to maintain your alien physiology) and you take a cumulative -1 penalty on all Charisma checks and Charisma-based skill checks when interacting with animals, fey, and humanoids.</Pair>
</Ability>
</>};
const _as_foretold = {title: "As Foretold", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 12</Link></p>
<Ability id="as-foretold-su" icon={["boost"]}>
<Pair single id="as-foretold-su" flavor="Just as the cyclopes foretold your mythic ascension, so too can you foresee your own greatness.">As Foretold (Su)</Pair>
<Pair title="Prerequisites">At least 1st tier, gained mythic power from a <Link to="/rule/cyclopean_myth_speaker">cyclopean myth-speaker</Link></Pair>
<Pair title="Full-Round Action">You can expend two uses of mythic power to roll your mythic surge die and add 10 (treat any result of 21 or higher as 20). At any point within the next 10 minutes, you may use the result of the roll as the result of any one d20 roll you are required to make. If you do not use the result within 10 minutes, it is lost. You can use this ability to replace an attack roll or saving throw only once per day each.</Pair>
</Ability>
</>};
const _borrow_mythic_power = {title: "Borrow Mythic Power", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 31</Link></p>
<Ability id="borrow-mythic-power-su" icon={["down","boost"]}>
<Pair single id="borrow-mythic-power-su">Borrow Mythic Power (Su)</Pair>
<Pair title="Prerequisites">Ability to channel a spirit</Pair>
<Pair title="Move-Equivalent Action">You can call on a channeled spirit to grant you a fraction of its mythic power. Your channeled spirit gains 1 point of influence over you, and you gain two uses of mythic power. Uses of mythic power gained in this way are lost once the spirit leaves you, and they can be spent only on path abilities from the same mythic path with which the spirit is associated.</Pair>
</Ability>
</>};
const _commune_with_power = {title: "Commune with Power", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="commune-with-power-su" icon={["magic"]}>
<Pair single id="commune-with-power-su" flavor="You can tap into your mythic nature to seek answers to the quandaries you encounter in your adventures.">Commune with Power (Su)</Pair>
<Pair title="Ability">Once per day, in a special ritual that requires you to spend 1 hour of uninterrupted meditation, you can commune with the source of your power. This acts as the <Link to="/spell/commune">commune</Link> spell, using your tier as your caster level. The source of your power may be limited in the knowledge it possesses or can deliver, as decided upon by the GM.</Pair>
</Ability>
</>};
const _dampen_magic = {title: "Dampen Magic", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 11</Link></p>
<Ability id="dampen-magic-su" icon={["magic"]}>
<Pair single id="dampen-magic-su">Dampen Magic (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via <Link to="/rule/the_mana_wells">The Mana Wells</Link></Pair>
<Pair title="Swift Action">You can expend one use of mythic power to halve the remaining duration of a spell or spell-like ability affecting you. You can't reduce the duration below 1 round. You can use this ability even when otherwise denied the ability to take actions, as long as you're conscious.</Pair>
<Pair title="Special">You can reduce the duration of an effect multiple times, using a swift action each time.</Pair>
</Ability>
</>};
const _display_of_charisma = {title: "Display of Charisma", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="display-of-charisma-su" icon={["boost"]}>
<Pair single id="display-of-charisma-su">Display of Charisma (Su)</Pair>
<Pair title="Free Action">You can expend one use of mythic power to attempt a feat of Charisma, gaining a +20 circumstance bonus on one Charisma-based skill check or Charisma ability check.</Pair>
</Ability>
</>};
const _display_of_constitution = {title: "Display of Constitution", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="display-of-constitution-su" icon={["boost","def"]}>
<Pair single id="display-of-constitution-su">Display of Constitution (Su)</Pair>
<Pair title="Free Action">You can expend one use of mythic power to attempt a feat of Constitution, gaining a +20 circumstance bonus on one Constitution ability check. Alternatively, you can use this ability to apply a +20 circumstance bonus to your Constitution score for a number of hours equal to your mythic tier for the purpose of making Constitution checks against heat, cold, fatigue, and exhaustion.</Pair>
</Ability>
</>};
const _display_of_dexterity = {title: "Display of Dexterity", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="display-of-dexterity-su" icon={["boost"]}>
<Pair single id="display-of-dexterity-su">Display of Dexterity (Su)</Pair>
<Pair title="Free Action">You can expend one use of mythic power to attempt a feat of Dexterity, gaining a +20 circumstance bonus on one Dexterity-based skill check or Dexterity ability check.</Pair>
</Ability>
</>};
const _display_of_intelligence = {title: "Display of Intelligence", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="display-of-intelligence-su" icon={["boost"]}>
<Pair single id="display-of-intelligence-su">Display of Intelligence (Su)</Pair>
<Pair title="Free Action">You can expend one use of mythic power to attempt a feat of Intelligence, gaining a +20 circumstance bonus on one Intelligence-based skill check or Intelligence ability check.</Pair>
</Ability>
</>};
const _display_of_strength = {title: "Display of Strength", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="display-of-strength-su" icon={["boost"]}>
<Pair single id="display-of-strength-su">Display of Strength (Su)</Pair>
<Pair title="Free Action">You can expend one use of mythic power to attempt a feat of Strength, gaining a +20 circumstance bonus on one Strength-based skill check or Strength ability check. Alternatively, you can use this ability to apply a +20 circumstance bonus to your Strength score for a number of hours equal to your mythic tier for the purpose of determining your <Link to="/rule/carrying_capacity">carrying capacity</Link>.</Pair>
</Ability>
</>};
const _display_of_wisdom = {title: "Display of Wisdom", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="display-of-wisdom-su" icon={["boost"]}>
<Pair single id="display-of-wisdom-su">Display of Wisdom (Su)</Pair>
<Pair title="Free Action">You can expend one use of mythic power to attempt a feat of Wisdom, gaining a +20 circumstance bonus on one Wisdom-based skill check or Wisdom ability check.</Pair>
</Ability>
</>};
const _extra_mythic_feat = {title: "Extra Mythic Feat", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="extra-mythic-feat-ex" icon={["power"]}>
<Pair single id="extra-mythic-feat-ex">Extra Mythic Feat (Ex)</Pair>
<Pair title="Ability">You gain an extra mythic feat.</Pair>
<Pair title="Special">You can take this ability a number of times equal to half your mythic tier (minimum 1). Each time you do, you gain another mythic feat.</Pair>
</Ability>
</>};
const _extra_mythic_power = {title: "Extra Mythic Power", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="extra-mythic-power-su" icon={["boost"]}>
<Pair single id="extra-mythic-power-su">Extra Mythic Power (Su)</Pair>
<Pair title="Ability">You can call upon your mythic power two additional times per day.</Pair>
<Pair title="Special">You can select this ability up to three times.</Pair>
</Ability>
</>};
const _legendary_item = {title: "Legendary Item", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="legendary-item-ex" icon={["power"]}>
<Pair single id="legendary-item-ex">Legendary Item (Ex)</Pair>
<Pair title="Ability">You gain a <Link to="/rule/legendary_items">legendary item</Link>. This item grants a number of abilities equal to your tier (maximum 3).</Pair>
<Pair title="At 3rd tier">You can select this ability again, increasing the maximum to six abilities and causing the item to become a lesser <Link to="/rule/artifacts">artifact</Link>.</Pair>
<Pair title="At 6th tier">You can select this ability again, increasing the maximum to 10 abilities; the item then becomes a greater artifact.</Pair>
</Ability>
</>};
const _longevity = {title: "Longevity", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="longevity-su" icon={["def"]}>
<Pair single id="longevity-su">Longevity (Su)</Pair>
<Pair title="Passive Ability">Upon taking this ability, you can no longer die from old age. If you have penalties to your physical ability scores due to aging, you no longer take those penalties. You still continue to age, and you gain all the benefits to your mental ability scores.</Pair>
</Ability>
</>};
const _mortal_herald = {title: "Mortal Herald", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_origins">Mythic Origins pg. 16</Link></p>
<Ability id="mortal-herald-sp" icon={["magic"]}>
<Pair single id="mortal-herald-sp" flavor="You become a mortal herald of your chosen deity.">Mortal Herald (Sp)</Pair>
<Pair title="Prerequisites">Gained mythic power via completing a <Link to="/rule/heraldic_trials">Herald trial</Link></Pair>
<Pair title="Ability">Choose a domain granted by your deity. Once chosen, this cannot be changed. By expending one use of mythic power, you may cast a domain spell granted by that domain as a spell-like ability (caster level equal to your character level), provided the spell's level is not greater than your tier.</Pair>
<Pair title="At 6th tier">In addition, once per day you may commune with your deity (as the <Link to="/spell/commune">commune</Link> spell). If you expend one use of mythic power while doing so, this ability is a <strong className="hl">free action</strong> and time stops (from the point of view of everyone else) to allow you to ask your questions and receive answers instantly.</Pair>
</Ability>
</>};
const _mythic_burn = {title: "Mythic Burn", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 31</Link></p>
<Ability id="mythic-burn-su" icon={["boost"]}>
<Pair single id="mythic-burn-su" flavor="You are able to convert mythic energy into the energy used to fuel your kinetic powers, and vice versa.">Mythic Burn (Su)</Pair>
<Pair title="Prerequisites"><em>Burn</em> class feature</Pair>
<Pair title="Ability">You can expend mythic power to reduce the total burn cost of a blast or utility wild talent on a one-for-one basis. Alternatively, you can accept 1 point of burn in place of expending one use of mythic power.</Pair>
</Ability>
</>};
const _mythic_craft = {title: "Mythic Craft", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="mythic-craft-ex" icon={["boost"]}>
<Pair single id="mythic-craft-ex">Mythic Craft (Ex)</Pair>
<Pair title="Ability">When you use the <Link to="/skill/craft">Craft</Link> skill to create an item, you double the progress each check provides. In addition, you can make an item masterwork simply by paying for the cost, and don't need to increase the time to create the item or attempt additional checks. Add your tier to any skill checks associated with making magic items.</Pair>
</Ability>
</>};
const _mythic_spellcasting = {title: "Mythic Spellcasting", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="mythic-spellcasting-ex" icon={["learn"]}>
<Pair single id="mythic-spellcasting-ex">Mythic Spellcasting (Ex)</Pair>
<Pair title="Ability">You can learn a number of mythic spells equal to your tier and can expend mythic power when casting them to enhance the results.</Pair>
<Pair title="Special"><p>To select a mythic spell, you must be able to cast the non-mythic version or have it on your list of spells known.</p>
<p>Every time you gain a new tier, you can select an additional mythic spell.</p>
<p>You can take this ability up to three times. Each additional time you take it, you can select an additional number of spells equal to your tier and you gain one additional mythic spell whenever you gain a tier.</p>
</Pair>
</Ability>
</>};
const _mythic_sustenance = {title: "Mythic Sustenance", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="mythic-sustenance-su" icon={["def"]}>
<Pair single id="mythic-sustenance-su" flavor="Your mythic power is enough to sustain you.">Mythic Sustenance (Su)</Pair>
<Pair title="Ability">You no longer need to eat, drink, or breathe to live. You're immune to inhaled poisons and any spell or effect that requires breathing, though you are still affected by any food or drink you intake.</Pair>
</Ability>
</>};
const _occult_mastery = {title: "Occult Mastery", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 31</Link></p>
<Ability id="occult-mastery-su" icon={["boost"]}>
<Pair single id="occult-mastery-su" flavor={<>You are a master of <Link to="/rule/occult_skill_unlocks">occult skill unlocks</Link>.</>}>Occult Mastery (Su)</Pair>
<Pair title="Ability"><p>You gain a bonus equal to your mythic tier on skill checks made as part of an occult skill unlock, and you can use each occult skill unlock you have access to a number of additional times per day equal to your mythic tier.</p>
<p>Further, by expending one use of mythic power, you gain the ability to use an occult skill unlock you would not otherwise have access to (whether because you cannot cast psychic spells or because you are not trained in that skill). You can use this occult skill unlock until the next time you regain uses of mythic power. The extra uses of occult skill unlocks granted by this ability also apply to skill unlocks you gain access to in this way.</p>
</Pair>
</Ability>
</>};
const _pierce_the_darkness = {title: "Pierce the Darkness", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="pierce-the-darkness-sp" icon={["power","boost"]}>
<Pair single id="pierce-the-darkness-sp">Pierce the Darkness (Sp)</Pair>
<Pair title="Ability">You gain permanent <Link to="/umr/darkvision">darkvision</Link> with a 60-foot range. If you possess darkvision, the range increases by 60 feet.</Pair>
</Ability>
</>};
const _returning_flasks = {title: "Returning Flasks", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 26</Link></p>
<Ability id="returning-flasks-ex" icon={["ranged"]}>
<Pair single id="returning-flasks-ex">Returning Flasks (Ex)</Pair>
<Pair title="Free Action">Whenever you throw a splash weapon but fail to land a direct hit against your target, you can will your splash weapon to return to you at the beginning of your next turn, as if it were enchanted with the <Link to="/magic-enh/returning">returning</Link> weapon special ability. The splash weapon has no effect and deals no damage when you use this ability.</Pair>
<Pair title="Swift Action">Alternatively, by expending one use of mythic power when you make a failed ranged attack with a splash weapon, you can choose which square the splash weapon lands in.</Pair>
</Ability>
</>};
const _seal_of_the_star_tower = {title: "Seal of the Star Tower", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 15</Link></p>
<Ability id="seal-of-the-star-tower-su" icon={["touch","lower"]}>
<Pair single id="seal-of-the-star-tower-su">Seal of the Star Tower (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via a <Link to="/rule/star_towers">Star Tower</Link></Pair>
<Pair title="Standard Action">You can expend one use of mythic power to make a melee touch attack. If the attack hits, the target can't use spells, spell-like abilities, or supernatural abilities that require actions.</Pair>
<Pair title="Special">You can't affect a target whose mythic tier exceeds your own. The effects of this ability last for 1 round. You can expend two additional uses of mythic power to increase the duration to 2 rounds. You can affect a given creature with seal of the Star Tower only once within any 24-hour period.</Pair>
</Ability>
</>};
const _seat_of_power = {title: "Seat of Power", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 12</Link></p>
<Ability id="seat-of-power-su" icon={["power","boost"]}>
<Pair single id="seat-of-power-su">Seat of Power (Su)</Pair>
<Pair title="Prerequisites">At least 1st tier, gained mythic power from a <Link to="/rule/cyclopean_myth_speaker">cyclopean myth-speaker</Link></Pair>
<Pair title="Ability"><p>You can grant divine spells, but doing so requires considerable effort and only functions over a limited area.</p>
<p>When you choose this path ability, choose a temple, monument, tree, or similar structure to serve as the principle holy site for your burgeoning religion. This site has a limited area of influence that extends in all directions a number of miles equal to 10 times your mythic tier.</p>
<p>This functions in all ways as the <Link to="/mythic/divine_source">Divine Source</Link> universal path ability with two limitations. First, you can only grant spells to followers who prepare their spells within your holy site's area of influence. Second, you must spend at least 10 minutes in contact with the holy site and expend one use of mythic power each day to continue granting spells to your followers. While doing so, you may choose to expend two additional uses of mythic power in order to increase your effective tier by one when determining what level spells you can grant.</p>
</Pair>
<Pair title="Special">If you later gain the <em>Divine Source</em> path ability, this ability instead permanently increases your effective tier by one when determining what level spells you can grant, and once per day by spending at least 10 minutes in contact with your holy site, you can regain one use of mythic power for every 3 tiers you possess.</Pair>
</Ability>
</>};
const _splash_back = {title: "Splash Back", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 26</Link></p>
<Ability id="splash-back-ex" icon={["ranged"]}>
<Pair single id="splash-back-ex">Splash Back (Ex)</Pair>
<Pair title="Ability">Whenever you throw a splash weapon, any creatures providing your target with soft <Link to="/rule/cover">cover</Link> take splash damage from your attack.</Pair>
<Pair title="Ability">Whenever you confirm a critical hit with a splash weapon, you can expend one use of mythic power to forgo the multiplied damage against your target and instead deal a direct hit to both the target and a creature adjacent to the target. Creatures adjacent to either of these two creatures take splash damage.</Pair>
</Ability>
</>};
const _touched_by_the_depths = {title: "Touched by the Depths", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 13</Link></p>
<Ability id="touched-by-the-depths-su" icon={["def"]}>
<Pair single id="touched-by-the-depths-su">Touched by the Depths (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via <Link to="/rule/the_mordant_spire">The Mordant Spire</Link></Pair>
<Pair title="Ability">You gain the <Link to="/umr/hold_breath">hold breath</Link> ability.</Pair>
<Pair title="Standard Action">You can expend one use of mythic power to gain a swim speed equal to your land speed, the ability to breathe water, and <Link to="/umr/tremorsense">tremorsense</Link> out to a range of 30 feet that only functions while under water.</Pair>
<Pair title="Special">The ability to breathe water does not hinder your ability to breathe air. These effects last for 10 minutes per mythic tier.</Pair>
</Ability>
</>};
const _voice_of_the_spire = {title: "Voice of the Spire", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 13</Link></p>
<Ability id="voice-of-the-spire-su" icon={["def"]}>
<Pair single id="voice-of-the-spire-su" flavor="A voice only you can hear warns you of peril.">Voice of the Spire (Su)</Pair>
<Pair title="Prerequisites">Gained mythic power via <Link to="/rule/the_mordant_spire">The Mordant Spire</Link></Pair>
<Pair title="Ability">If you're unaware at the start of a surprise round, you can expend one use of mythic power to act in that surprise round.</Pair>
<Pair title="Ability">When acting in a surprise round, you can expend two uses of mythic power to take both a standard and a move action (or a full-round action) in the surprise round.</Pair>
<Pair title="Special">This ability doesn't prevent you from being flat-footed before you have acted.</Pair>
</Ability>
</>};
const _beyond_morality = {title: "Beyond Morality", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 50</Link></p>
<Ability id="beyond-morality-ex" icon={["power","def"]}>
<Pair single id="beyond-morality-ex">Beyond Morality (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability"><p>You have no alignment. You can become a member of any class, even one with an alignment requirement, and can never lose your membership because of a change in alignment.</p>
<p>If you violate the code of ethics of any of your classes, you might still lose access to certain features of such classes, subject to GM discretion.</p>
<p>Attempts to detect your alignment don't return any results.</p>
<p>If a class restricts you from casting spells with an alignment descriptor, you can cast such spells without restrictions or repercussions.</p>
<p>If you're the target of a spell or effect that is based on alignment, you're treated as the most favorable alignment when determining the spell's effect on you.</p>
<p>Any effects that alter alignment have no effect on you.</p>
<p>If you lose this effect, you revert to your previous alignment.</p>
</Pair>
</Ability>
</>};
const _binding_ritual = {title: "Binding Ritual", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/cohorts_and_companions">Cohorts and Companions pg. 10</Link></p>
<Ability id="binding-ritual-su" icon={["learn"]}>
<Pair single id="binding-ritual-su" flavor="You have learned the eldritch rituals required to draw creatures from the planes into your presence.">Binding Ritual (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">If you are a spellcaster, you add the following spells to your list of spells known: <Link to="/spell/binding">binding</Link>, <Link to="/spell/dimensional_anchor">dimensional anchor</Link>, <Link to="/spell/magic_circle_against_chaos">magic circle against chaos</Link>, <Link to="/spell/magic_circle_against_evil">magic circle against evil</Link>, <Link to="/spell/magic_circle_against_good">magic circle against good</Link>, <Link to="/spell/magic_circle_against_law">magic circle against law</Link>, <Link to="/spell/planar_binding">planar binding</Link>, <Link to="/spell/planar_binding_greater">planar binding (greater)</Link>, and <Link to="/spell/planar_binding_lesser">planar binding (lesser)</Link>. If these spells are not normally on your class list, you add them to your list of spells known at the level they appear on the <Link to="/main/spells_sorcerer">sorcerer</Link>/<Link to="/main/spells_wizard">wizard</Link> spell list, though you do not gain spells whose level exceeds the level of spells your class can cast.</Pair>
<Pair title="Ability">Whether or not you are a spellcaster, you can expend one use of your mythic power to create a <em>magic circle</em> (of any type) as part of a calling diagram; if you expend an additional use of your mythic power, this diagram is fortified with <em>dimensional anchor.</em></Pair>
<Pair title="At 9th Level">You may also spend two uses of your mythic power to cast <Link to="/spell/lesser_planar_binding">lesser planar binding</Link> as a spell-like ability.</Pair>
<Pair title="At 11th Level">If you are at least 6th tier, you can expend three uses of your mythic power to cast <em>planar binding</em> as a spell-like ability.</Pair>
<Pair title="At 15th Level">If you are at least 9th tier, you can expend four uses of your mythic power to cast <Link to="/spell/greater_planar_binding">greater planar binding</Link> as a spell-like ability.</Pair>
<Pair title="Special">For all these effects, treat your mythic tier as your caster level, unless your own caster level is higher.</Pair>
</Ability>
</>};
const _defy_death = {title: "Defy Death", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 7</Link></p>
<Ability id="defy-death-su" icon={["def"]}>
<Pair single id="defy-death-su">Defy Death (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; gained mythic power via <Link to="/rule/the_cenotaph">The Cenotaph</Link></Pair>
<Pair title="Immediate Action">You can expend one use of mythic power to gain a +5 bonus on a single saving throw made to resist <Link to="/rule/energy_drain">energy drain</Link>, a death effect, or a negative level becoming permanent.</Pair>
<Pair title="Special">You can select this path ability multiple times. If you take it a second time, you gain a +10 bonus on saving throws to resist the above effects. If you take it three times, you can instead expend one use of mythic power to automatically succeed at a saving throw made to resist the above effects.</Pair>
</Ability>
</>};
const _divine_source = {title: "Divine Source", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="divine-source-su" icon={["power"]}>
<Pair single id="divine-source-su">Divine Source (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>You can grant divine spells to those who follow your cause, allowing them to select you as their deity for the purposes of determining their spells and domains.</p>
<p>Select two domains upon taking this ability. These domains must be alignment domains matching your alignment if possible, unless your alignment is neutral. You grant access to these domains as if you were a deity. Creatures that gain spells from you don't receive any spells per day of levels higher than your tier; they lose those spell slots.</p>
<p>In addition, you can cast spells from domains you grant as long as their level is equal to or less than your tier.</p>
</Pair>
<Pair title="Ability">Each day as a spell-like ability, you can cast one spell of each level equal to or less than your tier (selecting from those available to you from your divine source domains).</Pair>
<Pair title="Special"><p>If you're a cleric or you venerate a deity, you may change your spell domains to those you grant others.</p>
<p>At 6th tier and 9th tier, you can select this ability again, adding one domain and two subdomains to your list each time and adding their spells to the list of those that you can cast.</p>
</Pair>
</Ability>
</>};
const _enhanced_ability = {title: "Enhanced Ability", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="enhanced-ability-ex" icon={["boost"]}>
<Pair single id="enhanced-ability-ex">Enhanced Ability (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">You gain a permanent +2 bonus to one ability score of your choice.</Pair>
<Pair title="Special">You can select this path ability up to six times. Each time you do, it must apply to a different ability score.</Pair>
</Ability>
</>};
const _fearless = {title: "Fearless", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="fearless-su" icon={["def"]}>
<Pair single id="fearless-su" flavor="Few things in the world still inspire fear in you.">Fearless (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">You are immune to all fear effects from non-mythic sources. Fear effects from mythic sources count as mythic for the purposes of this ability.</Pair>
</Ability>
</>};
const _interplanar_prestige = {title: "Interplanar Prestige", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/cohorts_and_companions">Cohorts and Companions pg. 10</Link></p>
<Ability id="interplanar-prestige-ex-sp" icon={["boost"]}>
<Pair single id="interplanar-prestige-ex-sp" flavor="Your mighty accomplishments have drawn the notice of creatures beyond your home plane.">Interplanar Prestige (Ex, Sp)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability">You gain a bonus equal to half your mythic tier on <Link to="/skill/diplomacy">Diplomacy</Link> checks against outsiders with an alignment subtype that matches at least one portion of your alignment, and on <Link to="/skill/intimidate">Intimidate</Link> checks against outsiders with an alignment subtype that opposes at least one portion of your alignment.</Pair>
<Pair title="Ability">If you have the <Link to="/feat/leadership">Leadership</Link> feat, you add half your mythic tier to your Leadership score for the purpose of attracting an outsider cohort.</Pair>
<Pair title="At 7th Level">You can expend two uses of your mythic power to cast <Link to="/spell/lesser_planar_ally">lesser planar ally</Link> as a spell-like ability, treating your mythic tier as your caster level.</Pair>
<Pair title="At 11th Level">If you are at least 6th tier, you can expend three uses of your mythic power to cast <Link to="/spell/planar_ally">planar ally</Link>.</Pair>
<Pair title="At 15th Level">If you are at least 9th tier, you can expend four uses of your mythic power to cast <Link to="/spell/greater_planar_ally">greater planar ally</Link>. You must provide the required offering to bargain for your ally's service.</Pair>
</Ability>
</>};
const _mythic_contact = {title: "Mythic Contact", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 31</Link></p>
<Ability id="mythic-contact-su" icon={["power"]}>
<Pair single id="mythic-contact-su">Mythic Contact (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher, <em>outside contact</em> class feature</Pair>
<Pair title="Ability">You learn the true name of a particularly powerful and knowledgeable outsider with up to 20 Hit Dice. When using your <em>outside contact</em> class feature, you can expend one use of mythic power to conjure this particularly potent contact instead of one of your other contacts. If you do, the contact can provide much more detailed information, such as anything that can be learned with a <Link to="/spell/legend_lore">legend lore</Link> spell, and the contact can provide the information immediately. However, the cost is much higher: typically 1,000 gp, although in some cases the contact may instead accept services or an exchange of information.</Pair>
<Pair title="Special"><p>As with <em>outside contact,</em> you can attempt to bargain with the contact, using <Link to="/skill/diplomacy">Diplomacy</Link> or <Link to="/skill/intimidate">Intimidate</Link> to try to halve the payment cost. Failure causes the cost to be doubled, and failure by 5 or more causes the mythic contact to depart without providing information of any kind.</p>
<p>Typically, a mythic contact will not lower itself to delivering messages, but at the GM's discretion, it may be willing to perform other services for you in exchange for appropriate compensation.</p>
</Pair>
</Ability>
</>};
const _pure_body = {title: "Pure Body", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="pure-body-su" icon={["def"]}>
<Pair single id="pure-body-su">Pure Body (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">Your body is so pure that you're immune to all non-mythic diseases and poisons. Diseases and poisons from mythic sources count as mythic for the purposes of this ability.</Pair>
</Ability>
</>};
const _pure_destiny = {title: "Pure Destiny", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="pure-destiny-su" icon={["def"]}>
<Pair single id="pure-destiny-su" flavor="Your mythic destiny is guided by providence.">Pure Destiny (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">You're immune to all non-mythic curses and compulsions. Curses and compulsions from mythic sources count as mythic for the purposes of this ability.</Pair>
</Ability>
</>};
const _pure_senses = {title: "Pure Senses", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="pure-senses-su" icon={["def"]}>
<Pair single id="pure-senses-su" flavor="Your senses are extraordinarily keen.">Pure Senses (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">You're immune to blindness and deafness caused by non-mythic sources. Such effects from mythic sources count as mythic for the purposes of this ability.</Pair>
</Ability>
</>};
const _sleepless = {title: "Sleepless", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="sleepless-su" icon={["boost"]}>
<Pair single id="sleepless-su">Sleepless (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">You no longer require sleep, don't become fatigued or exhausted from lack of sleep, and are immune to sleep effects. If you have abilities or class features that require rest before they can be regained, you can choose to regain them once per day by spending 1 hour in uninterrupted meditation.</Pair>
</Ability>
</>};
const _spellscarred = {title: "Spellscarred", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 11</Link></p>
<Ability id="spellscarred-su" icon={["def"]}>
<Pair single id="spellscarred-su">Spellscarred (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; gained mythic power via <Link to="/rule/the_mana_wells">The Mana Wells</Link></Pair>
<Pair title="Ability">When you're targeted by or inside the area of effect of a spell or spell-like ability that allows spell resistance, you can call upon your mythic power to gain spell resistance equal to 11 + your character level + your mythic tier against that effect alone. If the spell fails to bypass your spell resistance, one of your uses of mythic power is expended; otherwise, the ability has no cost.</Pair>
<Pair title="Special">Using this ability doesn't require an action, but you must be aware of the effect, be able to take actions, have at least one use of mythic power remaining, and not be <Link to="/rule/flat_footed">flat-footed</Link> to use this ability.</Pair>
</Ability>
</>};
const _telepathic_mindlink = {title: "Telepathic Mindlink", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 9</Link></p>
<Ability id="telepathic-mindlink-sp" icon={["magic"]}>
<Pair single id="telepathic-mindlink-sp">Telepathic Mindlink (Sp)</Pair>
<Pair title="Prerequisites">3rd tier or higher; gained mythic power via <Link to="/rule/doorway_to_the_red_star">Doorway to the Red Star</Link></Pair>
<Pair title="Ability">You can expend one use of mythic power to cast <Link to="/spell/sending">sending</Link> or <Link to="/spell/telepathic_bond">telepathic bond</Link> with a caster level equal to double your tier.</Pair>
<Pair title="Special">If you take this path ability twice, you gain a permanent <em>telepathic bond</em> with one other creature. You can change the creature with whom you share the bond in a special ritual that takes 1 hour.</Pair>
</Ability>
</>};
const _ultimate_versatility = {title: "Ultimate Versatility", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="ultimate-versatility-ex" icon={["power"]}>
<Pair single id="ultimate-versatility-ex">Ultimate Versatility (Ex)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Ability"><p>Once per day, you can temporarily change one decision made for one of your class features. This change lasts for a number of minutes equal to your tier. During this time, you're treated as if you had always had the new class feature.</p>
<p>For example, you could use this ability to change the decision made with the <em>arcane bond</em> class feature, causing your bonded item to disappear (along with all of its bonuses and restrictions) and a familiar to appear in its place.</p>
<p>This doesn't affect any prepared spells or spells you have already cast. If the new ability is limited in its uses per day, you receive half the normal number of uses (minimum 1). When this ability ends, your previous choice returns with the same number of uses as before you used this ability.</p>
<p>If you use this ability to change a class feature that grants access to spells (such as a bloodline, patron, domain, or school), you lose access to any spells from the old choice but don't gain the ability to cast new spells. When the effect ends, the previous spells return and can be cast again.</p>
</Pair>
<Pair title="Special">You can use this ability to change a feat or skill if you receive it from a class feature, but any other abilities that rely on the missing feat or skill as a prerequisite don't function while this ability is in effect.</Pair>
</Ability>
</>};
const _unchanging = {title: "Unchanging", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="unchanging-su" icon={["def"]}>
<Pair single id="unchanging-su">Unchanging (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher</Pair>
<Pair title="Passive Ability">Your form is so stable that you become immune to non-mythic polymorph and petrification effects. Polymorph and petrification from mythic sources count as mythic for the purposes of this ability.</Pair>
</Ability>
</>};
const _waters_of_contemplation = {title: "Waters of Contemplation", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 9</Link></p>
<Ability id="waters-of-contemplation-su" icon={["boost"]}>
<Pair single id="waters-of-contemplation-su">Waters of Contemplation (Su)</Pair>
<Pair title="Prerequisites">3rd tier or higher; gained mythic power via <Link to="/rule/doorway_to_the_red_star">Doorway to the Red Star</Link></Pair>
<Pair title="Ability">You can meditate for 1 hour and expend one use of mythic power to transmute any magical potion into an alchemical <Link to="/discovery/cognatogen">cognatogen</Link> that increases your mental faculties at the expense of your physical prowess usable only by you. Your effective alchemist level for this cognatogen is equal to your tier plus your alchemist level.</Pair>
<Pair title="At 6th tier">You can use this ability to create a <Link to="/discovery/greater_cognatogen">greater cognatogen</Link>.</Pair>
<Pair title="At 9th tier">You can use this ability to create a <Link to="/discovery/grand_cognatogen">grand cognatogen</Link>.</Pair>
<Pair title="Special">If you expend one additional use of mythic power when brewing the waters of contemplation, you gain the benefit of <Link to="/spell/tongues">tongues</Link> for as long as the cognatogen lasts.</Pair>
</Ability>
</>};
const _farwalker = {title: "Farwalker", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="farwalker-sp" icon={["magic"]}>
<Pair single id="farwalker-sp" flavor="The boundaries of the Material Plane mean little to you.">Farwalker (Sp)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">You can <Link to="/spell/plane_shift">plane shift</Link> once per day, using double your tier as your caster level.</Pair>
<Pair title="Special">You can take this ability twice. When you take it a second time, you can use this ability three times per day.</Pair>
</Ability>
</>};
const _mythic_presence = {title: "Mythic Presence", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="mythic-presence-su" icon={["lower","aura"]}>
<Pair single id="mythic-presence-su" flavor="Your power unnerves ordinary mortals.">Mythic Presence (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">By expending one use of mythic power, you gain an effect similar to <Link to="/umr/frightful_presence">frightful presence</Link>, except that creatures are affected according to their tier (or rank, in the case of monsters) instead of their Hit Dice. Non-mythic creatures that fail their saves are <Link to="/misc/panicked">panicked</Link> for 1 minute, and those that succeed are <Link to="/misc/shaken">shaken</Link> for 1 minute. Creatures with a mythic tier or rank equal to or less than your tier are unaffected if they succeed, and are shaken for 1 minute if they fail. Creatures with a mythic tier or rank higher than yours are unaffected by your <em>mythic presence.</em></Pair>
<Pair title="Special">The Will save against your <em>mythic presence</em> equals 10 + your tier + your Charisma modifier. This ability lasts for 1 minute and has a range of 30 feet.</Pair>
</Ability>
</>};
const _mythic_sight = {title: "Mythic Sight", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="mythic-sight-sp" icon={["power"]}>
<Pair single id="mythic-sight-sp">Mythic Sight (Sp)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">When you take this ability, you gain <Link to="/umr/blindsense">blindsense</Link> out to a range of 30 feet.</Pair>
<Pair title="Special"><p>You can take this ability twice. The second time you take it, you can see illusions and magical deceptions for what they truly are, as if using <Link to="/spell/true_seeing">true seeing</Link>. This ability doesn't apply to illusions and magical effects that were cast by other mythic creatures or that are affecting other mythic creatures.</p>
<p>If this ability is dispelled, you can resume it as a <strong className="hl">free action</strong>.</p>
</Pair>
</Ability>
</>};
const _phantom_possession = {title: "Phantom Possession", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 31</Link></p>
<Ability id="phantom-possession-su" icon={["magic"]}>
<Pair single id="phantom-possession-su">Phantom Possession (Su)</Pair>
<Pair title="Prerequisites">6th tier or higher, <em>phantom</em> class feature</Pair>
<Pair title="Full-Round Action"><p>By expending one use of mythic power, you can invite your phantom to control your body while you project your spirit incorporeally.</p>
<p>While your spirit is outside of your body in this fashion, you become incorporeal and gain a fly speed of 60 feet (perfect), but your statistics remain otherwise unchanged. Your projected spirit has incorporeal versions of all of your equipment, although consumable equipment and equipment with limited numbers of charges or uses cannot be used while incorporeal. At the same time, your phantom takes control of your body, as the spell <Link to="/spell/possession">possession</Link>.</p>
<p>You can end the effect at any time by returning to your body, and it ends automatically after 1 minute per mythic tier unless you expend an additional use of mythic power to extend the duration.</p>
</Pair>
<Pair title="Special">If your spiritual form is slain, your spirit returns to your body automatically and the effect ends.</Pair>
</Ability>
</>};
const _tongues = {title: "Tongues", topLink: ["Universal Path Abilities","ability/universal_path_abilities"], jsx: <><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 51</Link></p>
<Ability id="tongues-sp" icon={["power","magic"]}>
<Pair single id="tongues-sp">Tongues (Sp)</Pair>
<Pair title="Prerequisites">6th tier or higher</Pair>
<Pair title="Ability">You can understand and speak any language, as the <Link to="/spell/tongues">tongues</Link> spell. If this ability is dispelled, you can resume it as a <strong className="hl">free action</strong>.</Pair>
</Ability>
</>};
export default {not_found:_not_found,abundant_casting:_abundant_casting,arcane_endurance:_arcane_endurance,bloodline_intensity:_bloodline_intensity,competent_caster:_competent_caster,coupled_arcana:_coupled_arcana,coupled_phenomena:_coupled_phenomena,crafting_mastery:_crafting_mastery,deep_understanding:_deep_understanding,eldritch_breach_archmage:_eldritch_breach_archmage,elemental_bond:_elemental_bond,enduring_armor:_enduring_armor,energy_conversion:_energy_conversion,enhance_magic_items_archmage:_enhance_magic_items_archmage,expanded_implement_knowledge:_expanded_implement_knowledge,flash_of_omniscience:_flash_of_omniscience,flexible_counterspell_archmage:_flexible_counterspell_archmage,flexible_school:_flexible_school,greater_familiar_link:_greater_familiar_link,harmonious_mage:_harmonious_mage,mythic_bloodline:_mythic_bloodline,mythic_hexes:_mythic_hexes,mythic_school:_mythic_school,necromantic_mastery:_necromantic_mastery,perfect_preparation:_perfect_preparation,rapid_preparation:_rapid_preparation,reactive_ward:_reactive_ward,remixer:_remixer,resilient_arcana:_resilient_arcana,sensory_link:_sensory_link,shapeshifting_mastery:_shapeshifting_mastery,shifting_mastery:_shifting_mastery,spellbane_counterstrike:_spellbane_counterstrike,telekinetic_master:_telekinetic_master,throw_spell:_throw_spell,transformative_familiar:_transformative_familiar,arcane_metamastery:_arcane_metamastery,arcane_potency:_arcane_potency,bloodline_immunity:_bloodline_immunity,component_freedom:_component_freedom,eldritch_flight:_eldritch_flight,infectious_spell:_infectious_spell,many_forms:_many_forms,mirror_dodge_archmage:_mirror_dodge_archmage,mythic_amplification:_mythic_amplification,mythic_spellpower:_mythic_spellpower,reverse_scrying:_reverse_scrying,speedy_summons:_speedy_summons,spell_sieve:_spell_sieve,tangible_illusion:_tangible_illusion,teleportation_master:_teleportation_master,channel_power:_channel_power,divine_knowledge:_divine_knowledge,dominion_over_outsiders:_dominion_over_outsiders,eldritch_reciprocation:_eldritch_reciprocation,sanctum:_sanctum,star_walker:_star_walker,aerial_assault:_aerial_assault,always_a_chance:_always_a_chance,always_armed:_always_armed,armor_master_guardian:_armor_master_guardian,backlash:_backlash,blowback:_blowback,burst_through_champion:_burst_through_champion,clean_blade:_clean_blade,climbing_master:_climbing_master,crusader:_crusader,devastating_smash:_devastating_smash,endless_hatred:_endless_hatred,ever_ready_champion:_ever_ready_champion,flash_of_rage:_flash_of_rage,impossible_speed:_impossible_speed,imprinting_hand_champion:_imprinting_hand_champion,juggernaut:_juggernaut,lesson_learned_champion:_lesson_learned_champion,limitless_range:_limitless_range,meat_shield:_meat_shield,mounted_maniac:_mounted_maniac,mules_strength_champion:_mules_strength_champion,myth_slayer:_myth_slayer,mythic_ki:_mythic_ki,mythic_rage:_mythic_rage,mythic_smite:_mythic_smite,mythic_weapon_training:_mythic_weapon_training,overcharged_blast:_overcharged_blast,punishing_blow:_punishing_blow,snipers_riposte_champion:_snipers_riposte_champion,sunder_storm:_sunder_storm,swimming_master:_swimming_master,tear_apart:_tear_apart,titans_bane_champion:_titans_bane_champion,uncanny_grapple:_uncanny_grapple,wall_smasher:_wall_smasher,destroyer:_destroyer,disabling_strike:_disabling_strike,elemental_fury:_elemental_fury,fleet_warrior:_fleet_warrior,groundshaker:_groundshaker,incredible_parry_champion:_incredible_parry_champion,maneuver_expert:_maneuver_expert,master_grappler:_master_grappler,maximized_critical:_maximized_critical,mighty_hurler_champion:_mighty_hurler_champion,penetrating_damage:_penetrating_damage,precision:_precision,titans_rage:_titans_rage,to_the_death_champion:_to_the_death_champion,unorthodox_infusion:_unorthodox_infusion,unstoppable_shot:_unstoppable_shot,critical_master:_critical_master,fistful_of_daggers:_fistful_of_daggers,kinetic_font:_kinetic_font,perfect_strike:_perfect_strike,seven_league_leap:_seven_league_leap,shatter_spells:_shatter_spells,sweeping_strike:_sweeping_strike,adamantine_mind:_adamantine_mind,additional_call:_additional_call,affliction_resistance:_affliction_resistance,armor_master:_armor_master,armored_might:_armored_might,avenging_maneuver:_avenging_maneuver,borrow_elements:_borrow_elements,burst_through:_burst_through,draw_fire:_draw_fire,empathic_healing_guardian:_empathic_healing_guardian,ever_ready:_ever_ready,fast_healing:_fast_healing,guarded_gathering:_guarded_gathering,guardians_shout:_guardians_shout,immovable:_immovable,imprinting_hand:_imprinting_hand,indefatigable_traveler:_indefatigable_traveler,irrepressible_soul:_irrepressible_soul,knowledgeable_guardian:_knowledgeable_guardian,lesson_learned:_lesson_learned,mules_strength:_mules_strength,mythic_companion_guardian:_mythic_companion_guardian,mythic_mercy:_mythic_mercy,pack_wild_shape_guardian:_pack_wild_shape_guardian,partial_transformation:_partial_transformation,quick_recovery:_quick_recovery,raise_animal:_raise_animal,ranged_disarm:_ranged_disarm,relentless_healing_guardian:_relentless_healing_guardian,retributive_reach:_retributive_reach,sacrificial_shield:_sacrificial_shield,supreme_tracker:_supreme_tracker,worlds_heart:_worlds_heart,cage_enemy:_cage_enemy,dimensional_grappler:_dimensional_grappler,drive_back:_drive_back,earth_protection:_earth_protection,impervious_body:_impervious_body,impervious_companion:_impervious_companion,incredible_parry:_incredible_parry,mighty_hurler:_mighty_hurler,opportunistic_blast:_opportunistic_blast,parry_spell:_parry_spell,possess_companion:_possess_companion,shadows_embrace:_shadows_embrace,shrug_it_off:_shrug_it_off,to_the_death:_to_the_death,turn_the_tables:_turn_the_tables,uncanny_adaptability:_uncanny_adaptability,cling_to_life:_cling_to_life,companion_power:_companion_power,energy_conduit:_energy_conduit,impassable:_impassable,indomitable:_indomitable,invincible_stand:_invincible_stand,mythic_resolve:_mythic_resolve,shield_of_the_martyr:_shield_of_the_martyr,stasis:_stasis,take_the_hit:_take_the_hit,unbreakable_resilience:_unbreakable_resilience,alter_channel:_alter_channel,bleed_holy_power:_bleed_holy_power,channel_shockwave:_channel_shockwave,contingent_channel_energy:_contingent_channel_energy,divine_countenance:_divine_countenance,divine_guardian:_divine_guardian,eldritch_breach:_eldritch_breach,empathic_healing:_empathic_healing,endless_bounty:_endless_bounty,faiths_reach:_faiths_reach,flexible_counterspell:_flexible_counterspell,heathen_slayer:_heathen_slayer,impeccable_intuition:_impeccable_intuition,insightful_interaction:_insightful_interaction,instrument_of_faith:_instrument_of_faith,inverted_spontaneous_casting:_inverted_spontaneous_casting,mighty_summons:_mighty_summons,mythic_companion:_mythic_companion,mythic_domain:_mythic_domain,mythic_wild_shape:_mythic_wild_shape,overflowing_grace:_overflowing_grace,pack_wild_shape:_pack_wild_shape,plantbringer:_plantbringer,relentless_healing:_relentless_healing,shielding_phantom:_shielding_phantom,sustained_by_faith:_sustained_by_faith,symbol_of_the_holy:_symbol_of_the_holy,tongue_of_the_land:_tongue_of_the_land,water_of_life:_water_of_life,abundant_healing:_abundant_healing,alignment_insight:_alignment_insight,animal_friend:_animal_friend,blessed_companion:_blessed_companion,divine_metamastery:_divine_metamastery,divine_potency:_divine_potency,domain_immunity:_domain_immunity,enduring_blessing:_enduring_blessing,flowers_in_your_footsteps:_flowers_in_your_footsteps,hand_of_mercy:_hand_of_mercy,hear_the_word:_hear_the_word,hurling_vengeance:_hurling_vengeance,life_current:_life_current,mind_to_mindlessness:_mind_to_mindlessness,mythic_treatment:_mythic_treatment,pilgrim_of_the_waves:_pilgrim_of_the_waves,shape_channel:_shape_channel,arcane_knowledge:_arcane_knowledge,conduit_of_divine_will:_conduit_of_divine_will,overcome_curse:_overcome_curse,pilgrim_of_the_sky:_pilgrim_of_the_sky,psychic_healing:_psychic_healing,puppet_master:_puppet_master,servant_of_balance:_servant_of_balance,undying_healer:_undying_healer,additional_order:_additional_order,assured_skill_marshal:_assured_skill_marshal,clarion_call:_clarion_call,commanding_entrance:_commanding_entrance,deadly_guidance:_deadly_guidance,directed_assault:_directed_assault,distracting_assailant:_distracting_assailant,focus:_focus,granted_stride:_granted_stride,greater_surge:_greater_surge,helpful_rebuke:_helpful_rebuke,heroic_block:_heroic_block,inspire_minions_marshal:_inspire_minions_marshal,inspired_defense:_inspired_defense,inspiring_surge:_inspiring_surge,lend_power:_lend_power,lightning_performance:_lightning_performance,loyalty:_loyalty,menacing_presence:_menacing_presence,mounted_marshal:_mounted_marshal,mythic_fascination:_mythic_fascination,painful_gambit:_painful_gambit,perfect_aid:_perfect_aid,persuasive_countenance_marshal:_persuasive_countenance_marshal,potent_message:_potent_message,press_the_advantage:_press_the_advantage,redirect_attention_marshal:_redirect_attention_marshal,resurging_words:_resurging_words,rise_up:_rise_up,shout_of_defiance:_shout_of_defiance,smiting_aura:_smiting_aura,spirit_influence:_spirit_influence,stand_tall:_stand_tall,tactical_genius:_tactical_genius,unwavering_skill_marshal:_unwavering_skill_marshal,aura_of_perseverance:_aura_of_perseverance,casters_friend:_casters_friend,commanding_presence:_commanding_presence,concentrated_barrage:_concentrated_barrage,confidence:_confidence,corner_of_the_eyes:_corner_of_the_eyes,demagogue:_demagogue,dispel_fear:_dispel_fear,dont_cross_me:_dont_cross_me,flexible_confidence:_flexible_confidence,glorious_charge:_glorious_charge,inspire_martyrdom:_inspire_martyrdom,master_of_mercy:_master_of_mercy,master_of_shadows:_master_of_shadows,mob_ruler:_mob_ruler,mythic_bond:_mythic_bond,shared_alertness:_shared_alertness,shatter_resilience:_shatter_resilience,unfettered_spirit:_unfettered_spirit,words_of_hope:_words_of_hope,beacon_of_hope:_beacon_of_hope,castigate:_castigate,fast_friends:_fast_friends,fight_on:_fight_on,free_your_mind:_free_your_mind,inspiring_assault:_inspiring_assault,stones_will_weep:_stones_will_weep,surge_of_inspiration:_surge_of_inspiration,unswerving_loyalty:_unswerving_loyalty,words_of_valor:_words_of_valor,additional_trick:_additional_trick,aim_for_the_eye:_aim_for_the_eye,assured_drinker:_assured_drinker,assured_skill:_assured_skill,astounding_disable:_astounding_disable,clown:_clown,combat_trickery:_combat_trickery,compelling_feint:_compelling_feint,control_the_mindless:_control_the_mindless,crime_spree:_crime_spree,deadly_dodge:_deadly_dodge,defensive_move:_defensive_move,down_like_dominoes:_down_like_dominoes,enhance_magic_items:_enhance_magic_items,faster_than_the_eye:_faster_than_the_eye,ghostly_performance:_ghostly_performance,impeccable_balance:_impeccable_balance,improbable_prestidigitation:_improbable_prestidigitation,inspire_minions:_inspire_minions,knot_expert:_knot_expert,master_dilettante:_master_dilettante,master_of_escape:_master_of_escape,nimble_glide:_nimble_glide,no_one_of_consequence:_no_one_of_consequence,path_dabbling:_path_dabbling,persuasive_countenance:_persuasive_countenance,ranged_disable:_ranged_disable,rebounding_stare:_rebounding_stare,redirect_attention:_redirect_attention,ricochet:_ricochet,shadow_stealth:_shadow_stealth,snipers_riposte:_snipers_riposte,subtle_magic:_subtle_magic,supreme_stealth:_supreme_stealth,this_might_just_work:_this_might_just_work,thwart_detection:_thwart_detection,titans_bane:_titans_bane,transfer_magic:_transfer_magic,trap_taker:_trap_taker,treacherous_critical:_treacherous_critical,unintentional_feint:_unintentional_feint,unwavering_skill:_unwavering_skill,wall_run:_wall_run,combat_saboteur:_combat_saboteur,critical_skill:_critical_skill,ethereal_trapsmith:_ethereal_trapsmith,feather_step:_feather_step,fickle_attack:_fickle_attack,menacing_whisper:_menacing_whisper,mirror_dodge:_mirror_dodge,perfect_lie:_perfect_lie,perfect_mimic:_perfect_mimic,quick_trick:_quick_trick,sardonic_wit:_sardonic_wit,vanishing_move:_vanishing_move,bloody_streak:_bloody_streak,bottled_talent:_bottled_talent,class_mimic:_class_mimic,enduring_elixir:_enduring_elixir,precision_critical:_precision_critical,slayers_cyclone:_slayers_cyclone,steal_power:_steal_power,unending_performance:_unending_performance,akitonian_physiology:_akitonian_physiology,as_foretold:_as_foretold,borrow_mythic_power:_borrow_mythic_power,commune_with_power:_commune_with_power,dampen_magic:_dampen_magic,display_of_charisma:_display_of_charisma,display_of_constitution:_display_of_constitution,display_of_dexterity:_display_of_dexterity,display_of_intelligence:_display_of_intelligence,display_of_strength:_display_of_strength,display_of_wisdom:_display_of_wisdom,extra_mythic_feat:_extra_mythic_feat,extra_mythic_power:_extra_mythic_power,legendary_item:_legendary_item,longevity:_longevity,mortal_herald:_mortal_herald,mythic_burn:_mythic_burn,mythic_craft:_mythic_craft,mythic_spellcasting:_mythic_spellcasting,mythic_sustenance:_mythic_sustenance,occult_mastery:_occult_mastery,pierce_the_darkness:_pierce_the_darkness,returning_flasks:_returning_flasks,seal_of_the_star_tower:_seal_of_the_star_tower,seat_of_power:_seat_of_power,splash_back:_splash_back,touched_by_the_depths:_touched_by_the_depths,voice_of_the_spire:_voice_of_the_spire,beyond_morality:_beyond_morality,binding_ritual:_binding_ritual,defy_death:_defy_death,divine_source:_divine_source,enhanced_ability:_enhanced_ability,fearless:_fearless,interplanar_prestige:_interplanar_prestige,mythic_contact:_mythic_contact,pure_body:_pure_body,pure_destiny:_pure_destiny,pure_senses:_pure_senses,sleepless:_sleepless,spellscarred:_spellscarred,telepathic_mindlink:_telepathic_mindlink,ultimate_versatility:_ultimate_versatility,unchanging:_unchanging,waters_of_contemplation:_waters_of_contemplation,farwalker:_farwalker,mythic_presence:_mythic_presence,mythic_sight:_mythic_sight,phantom_possession:_phantom_possession,tongues:_tongues}