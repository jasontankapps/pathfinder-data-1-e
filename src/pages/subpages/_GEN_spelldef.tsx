import Link from '../../components/Link';
import ScrollContainer from '../../components/ScrollContainer';
const _not_found = {title: "Unknown", jsx: <><h2 id="spelldef-not_found-error">Error</h2>
<p>Unable to find the requested spell definition.</p>
</>};
const _abjuration = {title: "Abjuration", jsx: <><h2 id="spelldef-abjuration-abjuration-school-of-magic">Abjuration (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 209</Link></p>
<p>Abjurations are protective spells. They create physical or magical barriers, negate magical or physical abilities, harm trespassers, or even banish the subject of the spell to another plane of existence.</p>
<p>If one abjuration spell is active within 10 feet of another for 24 hours or more, the magical fields interfere with each other and create barely visible energy fluctuations. The DC to find such spells with the Perception skill drops by 4.</p>
<p>If an abjuration creates a barrier that keeps certain types of creatures at bay, that barrier cannot be used to push away those creatures. If you force the barrier against such a creature, you feel a discernible pressure against the barrier. If you continue to apply pressure, you end the spell.</p>
<p>Find all Abjuration spells <Link to="/main/spells_abjuration">here</Link> (315 spells).</p>
</>};
const _conjuration = {title: "Conjuration", jsx: <><h2 id="spelldef-conjuration-conjuration-school-of-magic">Conjuration (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 209</Link></p>
<p>Each conjuration spell belongs to one of five subschools. Conjurations transport creatures from another plane of existence to your plane <Link to="/spelldef/calling">(calling)</Link>; create objects or effects on the spot <Link to="/spelldef/creation">(creation)</Link>; heal <Link to="/spelldef/healing">(healing)</Link>; bring manifestations of objects, creatures, or forms of energy to you <Link to="/spelldef/summoning">(summoning)</Link>; or transport creatures or objects over great distances <Link to="/spelldef/teleportation">(teleportation)</Link>. Creatures you conjure usually - but not always - obey your commands.</p>
<p>A creature or object brought into being or transported to your location by a conjuration spell cannot appear inside another creature or object, nor can it appear floating in an empty space. It must arrive in an open location on a surface capable of supporting it.</p>
<p>The creature or object must appear within the spell's range, but it does not have to remain within the range.</p>
<p>Find all Conjuration spells <Link to="/main/spells_conjuration">here</Link> (453 spells).</p>
</>};
const _divination = {title: "Divination", jsx: <><h2 id="spelldef-divination-divination-school-of-magic">Divination (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>Divination spells enable you to learn secrets long forgotten, predict the future, find hidden things, and foil deceptive spells.</p>
<p>Many divination spells have <Link to="/rule/aiming_a_spell">cone-shaped</Link> areas. These move with you and extend in the direction you choose. The cone defines the area that you can sweep each round. If you study the same area for multiple rounds, you can often gain additional information, as noted in the descriptive text for the spell.</p>
<p><Link to="/spelldef/scrying">Scrying</Link> is a subschool of Divination.</p>
<p>Find all Divination spells <Link to="/main/spells_divination">here</Link> (264 spells).</p>
</>};
const _enchantment = {title: "Enchantment", jsx: <><h2 id="spelldef-enchantment-enchantment-school-of-magic">Enchantment (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>Enchantment spells affect the minds of others, influencing or controlling their behavior. All enchantments are <Link to="/spelldef/mind_affecting">mind-affecting</Link> spells. Two subschools of enchantment spells grant you influence over a subject creature: <Link to="/spelldef/charm">Charm</Link> and <Link to="/spelldef/compulsion">Compulsion</Link>.</p>
<p>Find all Enchantment spells <Link to="/main/spells_enchantment">here</Link> (326 spells).</p>
</>};
const _evocation = {title: "Evocation", jsx: <><h2 id="spelldef-evocation-evocation-school-of-magic">Evocation (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>Evocation spells manipulate magical energy or tap an unseen source of power to produce a desired end. In effect, an evocation draws upon magic to create something out of nothing. Many of these spells produce spectacular effects, and evocation spells can deal large amounts of damage.</p>
<p>Find all Evocation spells <Link to="/main/spells_evocation">here</Link> (345 spells).</p>
</>};
const _illusion = {title: "Illusion", jsx: <><h2 id="spelldef-illusion-illusion-school-of-magic">Illusion (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>Illusion spells deceive the senses or minds of others. They cause people to see things that are not there, not see things that are there, hear phantom noises, or remember things that never happened.</p>
<p>Illusion has five subschools: <Link to="/spelldef/figment">Figment</Link>, <Link to="/spelldef/glamer">Glamer</Link>, <Link to="/spelldef/pattern">Pattern</Link>, <Link to="/spelldef/phantasm">Phantasm</Link>, and <Link to="/spelldef/shadow_subschool">Shadow</Link>.</p>
<p>Find all Illusion spells <Link to="/main/spells_illusion">here</Link> (222 spells).</p>
<p><strong className="hl">Saving Throws and Illusions (Disbelief):</strong> Creatures encountering an illusion usually do not receive saving throws to recognize it as illusory until they study it carefully or interact with it in some fashion.</p>
<p>A successful saving throw against an illusion reveals it to be false, but a figment or phantasm remains as a translucent outline.</p>
<p>A failed saving throw indicates that a character fails to notice something is amiss. A character faced with proof that an illusion isn't real needs no saving throw. If any viewer successfully disbelieves an illusion and communicates this fact to others, each such viewer gains a saving throw with a +4 bonus.</p>
</>};
const _necromancy = {title: "Necromancy", jsx: <><h2 id="spelldef-necromancy-necromancy-school-of-magic">Necromancy (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 211</Link></p>
<p>Necromancy spells manipulate the power of death, unlife, and the life force. Spells involving <Link to="/type/undead">undead</Link> creatures make up a large part of this school. <Link to="/spelldef/haunted">Haunted</Link> is a subschool of necromancy.</p>
<p>Find all Necromancy spells <Link to="/main/spells_necromancy">here</Link> (317 spells).</p>
</>};
const _transmutation = {title: "Transmutation", jsx: <><h2 id="spelldef-transmutation-transmutation-school-of-magic">Transmutation (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 211</Link></p>
<p>Transmutation spells change the properties of some creature, thing, or condition. <Link to="/spelldef/polymorph">Polymorph</Link> is a subschool of Transmutation.</p>
<p>Find all Transmutation spells <Link to="/main/spells_transmutation">here</Link> (785 spells).</p>
</>};
const _universal = {title: "Universal", jsx: <><h2 id="spelldef-universal-universal-school-of-magic">Universal (school of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 209</Link></p>
<p>A small number of spells (<Link to="/spell/arcane_mark">arcane mark</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/permanency">permanency</Link>, <Link to="/spell/prestidigitation">prestidigitation</Link>, and <Link to="/spell/wish">wish</Link>) are universal, belonging to no school.</p>
</>};
const _calling = {title: "Calling", jsx: <><h2 id="spelldef-calling-calling-subschool-of-magic">Calling (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 209</Link></p>
<p>A calling spell transports a creature from another plane to the plane you are on. The spell grants the creature the one-time ability to return to its plane of origin, although the spell may limit the circumstances under which this is possible. Creatures who are called actually die when they are killed; they do not disappear and reform, as do those brought by a <Link to="/spelldef/summoning">summoning</Link> spell. The duration of a calling spell is instantaneous, which means that the called creature can't be dispelled.</p>
<p>Calling is a subschool of <Link to="/spelldef/conjuration">Conjuration</Link>.</p>
</>};
const _charm = {title: "Charm", jsx: <><h2 id="spelldef-charm-charm-subschool-of-magic">Charm (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A charm spell changes how the subject views you, typically making it see you as a good friend.</p>
<p>Charm is a subschool of <Link to="/spelldef/enchantment">Enchantment</Link>.</p>
</>};
const _compulsion = {title: "Compulsion", jsx: <><h2 id="spelldef-compulsion-compulsion-subschool-of-magic">Compulsion (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A compulsion spell forces the subject to act in some manner or changes the way its mind works. Some compulsion spells determine the subject's actions or the effects on the subject, others allow you to determine the subject's actions when you cast the spell, and still others give you ongoing control over the subject.</p>
<p>Compulsion is a subschool of <Link to="/spelldef/enchantment">Enchantment</Link>.</p>
</>};
const _creation = {title: "Creation", jsx: <><h2 id="spelldef-creation-creation-subschool-of-magic">Creation (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 209</Link></p>
<p>A creation spell manipulates matter to create an object or creature in the place the spellcaster designates. If the spell has a duration other than instantaneous, magic holds the creation together, and when the spell ends, the conjured creature or object vanishes without a trace. If the spell has an instantaneous duration, the created object or creature is merely assembled through magic. It lasts indefinitely and does not depend on magic for its existence.</p>
<p>Creation is a subschool of <Link to="/spelldef/conjuration">Conjuration</Link>.</p>
</>};
const _figment = {title: "Figment", jsx: <><h2 id="spelldef-figment-figment-subschool-of-magic">Figment (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A figment spell creates a false sensation. Those who perceive the figment perceive the same thing, not their own slightly different versions of the figment. It is not a personalized mental impression. Figments cannot make something seem to be something else. A figment that includes audible effects cannot duplicate intelligible speech unless the spell description specifically says it can. If intelligible speech is possible, it must be in a language you can speak. If you try to duplicate a language you cannot speak, the figment produces gibberish. Likewise, you cannot make a visual copy of something unless you know what it looks like (or copy another sense exactly unless you have experienced it).</p>
<p>Because figments and glamers are unreal, they cannot produce real effects the way that other types of illusions can. Figments and glamers cannot cause damage to objects or creatures, support weight, provide nutrition, or provide protection from the elements. Consequently, these spells are useful for confounding foes, but useless for attacking them directly.</p>
<p>A figment's AC is equal to 10 + its size modifier.</p>
<p>Figment is a subschool of <Link to="/spelldef/illusion">Illusion</Link>.</p>
</>};
const _glamer = {title: "Glamer", jsx: <><h2 id="spelldef-glamer-glamer-subschool-of-magic">Glamer (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A glamer spell changes a subject's sensory qualities, making it look, feel, taste, smell, or sound like something else, or even seem to disappear.</p>
<p>Glamer is a subschool of <Link to="/spelldef/illusion">Illusion</Link>.</p>
</>};
const _haunted = {title: "Haunted", jsx: <><h2 id="spelldef-haunted-haunted-subschool-of-magic">Haunted (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/haunted_heroes_handbook">Haunted Heroes Handbook pg. 26</Link></p>
<p>These spells manipulate the lingering spiritual energy suffusing an area or surrounding an object into semi-autonomous magical effects. Haunted spells function like regular spells, but those with ongoing durations can be neutralized as though they were <Link to="/rule/haunts">haunts</Link> as they take effect. The statistics for each spell's haunt-like manifestation are listed at the end of the spell's other statistics.</p>
<p>Events during a haunted spell's duration may cause its haunt-like manifestation to reoccur during that round, causing a surprise round if combat has not yet begun. These manifestations grant victims and their allies additional chances to notice and neutralize the haunted spell before it takes effect. These additional manifestations do not allow new saving throws to negate the spell.</p>
<p>Since haunted spells derive their power from ambient emotional energy, a given area or object can host only one haunted spell at a time. Most haunted spells have shapeable areas of effect, which can be molded to fit the areas where they are cast, and their effects target all creatures in the area when the haunted spell manifests. Once a haunted spell is cast on an area or object, it remains in place for 1 week or until it is activated, triggering its haunt-like manifestation. Once an area or object hosts a haunted spell, it cannot host another haunted spell for at least 7 days after the first one activates. A single area or object cannot host a haunted spell and a regular haunt at the same time. As long as a haunted spell remains latent in an area, its caster can't prepare a new spell in that slot or regain that spell slot. When the haunted spell triggers, the caster can sense it but gains no insight or information about what triggered the haunt beyond what he can directly observe. A caster can dismiss a haunted spell as a swift action in order to prepare a new spell in that slot or to regain a spell slot; doing so causes the haunted spell to dissipate.</p>
<p>Haunted spells don't have histories like regular haunts do, so effects that reveal such information merely expose that the haunted spell is a magical effect. Efforts to communicate with haunted spells using <Link to="/eq-misc/talking_board">talking boards</Link>, the spells <Link to="/spell/call_spirit">call spirit</Link> and <Link to="/spell/speak_with_haunt">speak with haunt</Link>, or similar methods automatically fail.</p>
<p>Haunted is a subschool of <Link to="/spelldef/necromancy">Necromancy</Link>.</p>
</>};
const _healing = {title: "Healing", jsx: <><h2 id="spelldef-healing-healing-subschool-of-magic">Healing (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 209</Link></p>
<p>Certain divine conjurations heal creatures or even bring them back to life.</p>
<p>Healing is a subschool of <Link to="/spelldef/conjuration">Conjuration</Link>.</p>
</>};
const _pattern = {title: "Pattern", jsx: <><h2 id="spelldef-pattern-pattern-subschool-of-magic">Pattern (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>Like a <Link to="/spelldef/figment">figment</Link>, a pattern spell creates an image that others can see, but a pattern also affects the minds of those who see it or are caught in it. All patterns are <Link to="/spelldef/mind_affecting">mind-affecting</Link> spells.</p>
<p>Pattern is a subschool of <Link to="/spelldef/illusion">Illusion</Link>.</p>
</>};
const _phantasm = {title: "Phantasm", jsx: <><h2 id="spelldef-phantasm-phantasm-subschool-of-magic">Phantasm (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A phantasm spell creates a mental image that usually only the caster and the subject (or subjects) of the spell can perceive. This impression is totally in the minds of the subjects. It is a personalized mental impression, all in their heads and not a fake picture or something that they actually see. Third parties viewing or studying the scene don't notice the phantasm. All phantasms are <Link to="/spelldef/mind_affecting">mind-affecting</Link> spells.</p>
<p>Phantasm is a subschool of <Link to="/spelldef/illusion">Illusion</Link>.</p>
</>};
const _polymorph = {title: "Polymorph", jsx: <><h2 id="spelldef-polymorph-polymorph-subschool-of-magic">Polymorph (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 211</Link></p>
<p>A polymorph spell transforms your physical body to take on the shape of another creature. While these spells make you appear to be the creature, granting you a +10 bonus on Disguise skill checks, they do not grant you all of the abilities and powers of the creature. Each polymorph spell allows you to assume the form of a creature of a specific type, granting you a number of bonuses to your ability scores and a bonus to your natural armor. In addition, each polymorph spell can grant you a number of other benefits, including movement types, resistances, and senses. If the form you choose grants these benefits, or a greater ability of the same type, you gain the listed benefit. If the form grants a lesser ability of the same type, you gain the lesser ability instead. Your base speed changes to match that of the form you assume. If the form grants a swim or burrow speed, you maintain the ability to breathe if you are swimming or burrowing. The DC for any of these abilities equals your DC for the polymorph spell used to change you into that form.</p>
<p>In addition to these benefits, you gain any of the natural attacks of the base creature, including proficiency in those attacks. These attacks are based on your base attack bonus, modified by your Strength or Dexterity as appropriate, and use your Strength modifier for determining damage bonuses.</p>
<p>If a polymorph spell causes you to change size, apply the size modifiers appropriately, changing your armor class, attack bonus, Combat Maneuver Bonus, and Stealth skill modifiers. Your ability scores are not modified by this change unless noted by the spell.</p>
<p>Unless otherwise noted, polymorph spells cannot be used to change into specific individuals. Although many of the fine details can be controlled, your appearance is always that of a generic member of that creature's type. Polymorph spells cannot be used to assume the form of a creature with a template or an advanced version of a creature.</p>
<p>When you cast a polymorph spell that changes you into a creature of the animal, dragon, elemental, magical beast, plant, or vermin type, all of your gear melds into your body. Items that provide constant bonuses and do not need to be activated continue to function while melded in this way (with the exception of armor and shield bonuses, which cease to function). Items that require activation cannot be used while you maintain that form. While in such a form, you cannot cast any spells that require material components (unless you have the <Link to="/feat/eschew_materials">Eschew Materials</Link> or <Link to="/feat/natural_spell">Natural Spell</Link> feat), and can only cast spells with somatic or verbal components if the form you choose has the capability to make such movements or speak, such as a dragon. Other polymorph spells might be subject to this restriction as well, if they change you into a form that is unlike your original form (subject to GM discretion). If your new form does not cause your equipment to meld into your form, the equipment resizes to match your new size.</p>
<p>While under the effects of a polymorph spell, you lose all extraordinary and supernatural abilities that depend on your original form (such as keen senses, scent, and darkvision), as well as any natural attacks and movement types possessed by your original form. You also lose any class features that depend upon form, but those that allow you to add features (such as sorcerers that can grow claws) still function. While most of these should be obvious, the GM is the final arbiter of what abilities depend on form and are lost when a new form is assumed. Your new form might restore a number of these abilities if they are possessed by the new form.</p>
<p>You can only be affected by one polymorph spell at a time. If a new polymorph spell is cast on you (or you activate a polymorph effect, such as wild shape), you can decide whether or not to allow it to affect you, taking the place of the old spell. In addition, other spells that change your size have no effect on you while you are under the effects of a polymorph spell.</p>
<p>If a polymorph spell is cast on a creature that is smaller than Small or larger than Medium, first adjust its ability scores to one of these two sizes using the following table before applying the bonuses granted by the polymorph spell.</p>
<ScrollContainer id="spelldef-polymorph--table-0"><table>
<thead>
<tr>
<th>Creature's Original Size</th>
<th>Str</th>
<th>Dex</th>
<th>Con</th>
<th>Adjusted Size</th>
</tr>
</thead>
<tbody><tr>
<td>Fine</td>
<td>+6</td>
<td>-6</td>
<td>-</td>
<td>Small</td>
</tr>
<tr>
<td>Diminutive</td>
<td>+6</td>
<td>-4</td>
<td>-</td>
<td>Small</td>
</tr>
<tr>
<td>Tiny</td>
<td>+4</td>
<td>-2</td>
<td>-</td>
<td>Small</td>
</tr>
<tr>
<td>Large</td>
<td>-4</td>
<td>+2</td>
<td>-2</td>
<td>Medium</td>
</tr>
<tr>
<td>Huge</td>
<td>-8</td>
<td>+4</td>
<td>-4</td>
<td>Medium</td>
</tr>
<tr>
<td>Gargantuan</td>
<td>-12</td>
<td>+4</td>
<td>-6</td>
<td>Medium</td>
</tr>
<tr>
<td>Colossal</td>
<td>-16</td>
<td>+4</td>
<td>-8</td>
<td>Medium</td>
</tr>
</tbody></table></ScrollContainer>
<p>Polymorph is a subschool of <Link to="/spelldef/transmutation">Transmutation</Link>.</p>
</>};
const _scrying = {title: "Scrying", jsx: <><h2 id="spelldef-scrying-scrying-subschool-of-magic">Scrying (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A scrying spell creates an invisible magical sensor that sends you information. Unless noted otherwise, the sensor has the same powers of sensory acuity that you possess. This level of acuity includes any spells or effects that target you, but not spells or effects that emanate from you. The sensor, however, is treated as a separate, independent sensory organ of yours, and thus functions normally even if you have been blinded or deafened, or otherwise suffered sensory impairment.</p>
<p>A creature can notice the sensor by making a Perception check with a DC 20 + the spell level. The sensor can be dispelled as if it were an active spell.</p>
<p>Lead sheeting or magical protection blocks a scrying spell, and you sense that the spell is blocked.</p>
<p>Scrying is a subschool of <Link to="/spelldef/divination">Divination</Link>.</p>
</>};
const _shadow_subschool = {title: "Shadow (subschoool)", jsx: <><h2 id="spelldef-shadow_subschool-shadow-subschool-of-magic">Shadow (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 211</Link></p>
<p>A shadow spell creates something that is partially real from extradimensional energy. Such illusions can have real effects. Damage dealt by a shadow illusion is real.</p>
<p>Shadow is a subschool of <Link to="/spelldef/illusion">Illusion</Link>.</p>
</>};
const _summoning = {title: "Summoning", jsx: <><h2 id="spelldef-summoning-summoning-subschool-of-magic">Summoning (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A summoning spell instantly brings a creature or object to a place you designate. When the spell ends or is dispelled, a summoned creature is instantly sent back to where it came from, but a summoned object is not sent back unless the spell description specifically indicates this. A summoned creature also goes away if it is killed or if its hit points drop to 0 or lower, but it is not really dead. It takes 24 hours for the creature to reform, during which time it can't be summoned again.</p>
<p>When the spell that summoned a creature ends and the creature disappears, all the spells it has cast expire. A summoned creature cannot use any innate summoning abilities it may have.</p>
<p>Summoning is a subschool of <Link to="/spelldef/conjuration">Conjuration</Link>.</p>
</>};
const _teleportation = {title: "Teleportation", jsx: <><h2 id="spelldef-teleportation-teleportation-subschool-of-magic">Teleportation (subschool of magic)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 210</Link></p>
<p>A teleportation spell transports one or more creatures or objects a great distance. The most powerful of these spells can cross planar boundaries. Unlike <Link to="/spelldef/summoning">summoning</Link> spells, the transportation is (unless otherwise noted) one-way and not dispellable.</p>
<p>Teleportation is instantaneous travel through the <Link to="/rule/astral_plane">Astral Plane</Link>. Anything that blocks astral travel also blocks teleportation.</p>
<p>Teleportation is a subschool of <Link to="/spelldef/conjuration">Conjuration</Link>.</p>
</>};
const _acid = {title: "Acid", jsx: <><h2 id="spelldef-acid-acid-spell-discriptor">Acid (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Acid effects deal damage with chemical reactions rather than cold, electricity, heat, or vibration. This descriptor includes both actual acids and their chemical opposites, called bases or alkalines (such as ammonia and lye).</p>
</>};
const _air = {title: "Air", jsx: <><h2 id="spelldef-air-air-spell-discriptor">Air (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Spells that create air, manipulate air, or conjure creatures from air-dominant planes or with the air subtype should have the air descriptor.</p>
</>};
const _chaotic = {title: "Chaotic", jsx: <><h2 id="spelldef-chaotic-chaotic-spell-discriptor">Chaotic (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Spells that draw upon the power of true chaos or conjure creatures from chaos-aligned planes or with the chaotic subtype should have the chaos descriptor.</p>
</>};
const _cold = {title: "Cold", jsx: <><h2 id="spelldef-cold-cold-spell-discriptor">Cold (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Cold effects deal damage by making the target colder, typically by blasting it with supernaturally cooled matter or energy. Cold effects also include those that create ice, sleet, or snow out of nothing. They can cause frostbite, numbness, coordination problems, slowed movement and reactions, stupor, and death.</p>
</>};
const _curse = {title: "Curse", jsx: <><h2 id="spelldef-curse-curse-spell-discriptor">Curse (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Curses are often permanent effects, and usually cannot be dispelled, but can be removed with a <Link to="/spell/break_enchantment">break enchantment</Link>, <Link to="/spell/limited_wish">limited wish</Link>, <Link to="/spell/miracle">miracle</Link>, <Link to="/spell/remove_curse">remove curse</Link>, or <Link to="/spell/wish">wish</Link>.</p>
<p>Curse spells are gathered <Link to="/main/spells_curse">here</Link>.</p>
</>};
const _darkness = {title: "Darkness", jsx: <><h2 id="spelldef-darkness-darkness-spell-discriptor">Darkness (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Spells that create darkness or reduce the amount of light should have the darkness descriptor. Giving a spell the darkness descriptor indicates whether a spell like <Link to="/spell/daylight">daylight</Link> is high enough level to counter or dispel it.</p>
</>};
const _death = {title: "Death", jsx: <><h2 id="spelldef-death-death-spell-discriptor">Death (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Spells with the death descriptor directly attack a creature's life force to cause immediate death, or to draw on the power of a dead or dying creature. The <Link to="/spell/death_ward">death ward</Link> spell protects against death effects, and some creature types are immune to death effects.</p>
</>};
const _disease = {title: "Disease", jsx: <><h2 id="spelldef-disease-disease-spell-discriptor">Disease (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Disease effects give the target a <Link to="/rule/diseases">disease</Link>, which may be an invading organism such as a bacteria or virus, an abnormal internal condition (such as a cancer or mental disorder), or a recurring magical effect that acts like one of the former. Creatures with resistance or immunity to disease apply that resistance to their saving throw and the effects of disease spells.</p>
<h3 id="spelldef-disease-disease-spells">Disease Spells</h3>
<p>There are only two published spells with this descriptor:</p>
<ul>
<li><Link to="/spell/sickening_strikes">Sickening Strikes</Link></li>
<li><Link to="/spell/touch_of_slime">Touch of Slime</Link></li>
</ul>
</>};
const _draconic = {title: "Draconic", jsx: <><h2 id="spelldef-draconic-draconic-spell-discriptor">Draconic (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_dragons">Legacy of Dragons pg. 28</Link></p>
<p>Spells with the draconic descriptor were created by <Link to="/family/dragon">dragons</Link> in ages long past, and still resonate within the blood of true dragons to this day. Creatures of the <Link to="/type/dragon">dragon type</Link> with 5 or more racial hit dice can select a draconic spell as a spell known regardless of the class spell list it's on. Each time such a creature gains an additional racial hit die, it can select a draconic spell in place of an existing spell known of the same or higher spell level.</p>
<h3 id="spelldef-draconic-draconic-spells">Draconic Spells</h3>
<p>There are only four published spells with this descriptor:</p>
<ul>
<li><Link to="/spell/draconic_ally">Draconic Ally</Link></li>
<li><Link to="/spell/draconic_malice">Draconic Malice</Link></li>
<li><Link to="/spell/scales_of_deflection">Scales of Deflection</Link></li>
<li><Link to="/spell/tail_strike">Tail Strike</Link></li>
</ul>
</>};
const _earth = {title: "Earth", jsx: <><h2 id="spelldef-earth-earth-spell-discriptor">Earth (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Spells that manipulate earth or conjure creatures from earth-dominant planes or with the earth subtype should have the earth descriptor.</p>
</>};
const _electricity = {title: "Electricity", jsx: <><h2 id="spelldef-electricity-electricity-spell-discriptor">Electricity (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Electricity effects involve the presence and flow of electrical charge, whether expressed in amperes or volts. Electricity deals damage to creatures by disrupting their biological systems. It deals damage to objects (as well as creatures) by heating the material it passes through, and thus technically many electricity spells could also be treated as fire spells, but for sake of game simplicity, it is better to just let electricity-based spells deal electricity damage. Electricity effects may stun, paralyze, or even kill.</p>
</>};
const _emotion = {title: "Emotion", jsx: <><h2 id="spelldef-emotion-emotion-spell-discriptor">Emotion (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Spells with this descriptor create emotions or manipulate the target's existing emotions. Most emotion spells are <Link to="/spelldef/enchantment">enchantments</Link>, except for <Link to="/spelldef/fear">fear</Link> spells, which are usually <Link to="/spelldef/necromancy">necromancy</Link>.</p>
<h3 id="spelldef-emotion-emotion-spells">Emotion Spells</h3>
<p>There are only seven published spells with this descriptor:</p>
<ul>
<li><Link to="/spell/aura_of_greater_courage">Aura of Greater Courage</Link></li>
<li><Link to="/spell/blessing_of_courage_and_life">Blessing of Courage and Life</Link></li>
<li><Link to="/spell/delay_pain">Delay Pain</Link></li>
<li><Link to="/spell/foster_hatred">Foster Hatred</Link></li>
<li><Link to="/spell/joyful_rapture">Joyful Rapture</Link></li>
<li><Link to="/spell/utter_contempt">Utter Contempt</Link></li>
<li><Link to="/spell/weapon_of_awe">Weapon of Awe</Link></li>
</ul>
</>};
const _evil = {title: "Evil", jsx: <><h2 id="spelldef-evil-evil-spell-discriptor">Evil (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 137</Link></p>
<p>Spells that draw upon evil powers or conjure creatures from evil-aligned planes or with the evil subtype should have the evil descriptor.</p>
</>};
const _fear = {title: "Fear", jsx: <><h2 id="spelldef-fear-fear-spell-discriptor">Fear (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Spells with the fear descriptor create, enhance, or manipulate fear. Most fear spells are <Link to="/spelldef/necromancy">necromancy</Link> spells, though some are <Link to="/spelldef/enchantment">enchantment</Link> spells.</p>
</>};
const _fire = {title: "Fire", jsx: <><h2 id="spelldef-fire-fire-spell-discriptor">Fire (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Fire effects make the target hotter by creating fire, directly heating the target with magic or friction. Lava, steam, and boiling water all deal fire damage. Fire effects can also cause confusion, dizziness, exhaustion, fatigue, nausea, unconsciousness, and death. Spells that manipulate fire or conjure creatures from fire-dominant planes or with the fire subtype should have the fire descriptor.</p>
</>};
const _force = {title: "Force", jsx: <><h2 id="spelldef-force-force-spell-discriptor">Force (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Spells with the force descriptor create or manipulate magical force. Force spells affect incorporeal creatures normally (as if they were corporeal creatures).</p>
<p>Force spells are gathered <Link to="/main/spells_force">here</Link>.</p>
</>};
const _good = {title: "Good", jsx: <><h2 id="spelldef-good-good-spell-discriptor">Good (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Spells that draw upon the power of true goodness or conjure creatures from good-aligned planes or with the good subtype should have the good descriptor.</p>
</>};
const _language_dependent = {title: "Language-Dependent", jsx: <><h2 id="spelldef-language_dependent-language-dependent-spell-discriptor">Language-Dependent (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>A language-dependent spell uses intelligible language as a medium for communication. If the target cannot understand or hear what the caster of a language-dependent spell says, the spell has no effect, even if the target fails its saving throw.</p>
</>};
const _lawful = {title: "Lawful", jsx: <><h2 id="spelldef-lawful-lawful-spell-discriptor">Lawful (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Spells that draw upon the power of true law or conjure creatures from law-aligned planes or with the lawful subtype should have the law descriptor.</p>
</>};
const _light = {title: "Light", jsx: <><h2 id="spelldef-light-light-spell-discriptor">Light (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Spells that create significant amounts of light or attack darkness effects should have the light descriptor. Giving a spell the light descriptor indicates whether a spell like <Link to="/spell/darkness">darkness</Link> is high enough level counter or dispel it.</p>
</>};
const _meditative = {title: "Meditative", jsx: <><h2 id="spelldef-meditative-meditative-spell-discriptor">Meditative (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/divine_anthology">Divine Anthology pg. 12</Link></p>
<p>Meditative spells are not cast like other spells - they are cast during the period of the day when a spellcaster prepares her spells. A meditative spell must already be prepared at the time when you start your 1-hour spell preparation ritual, and at the end of that time, the meditative spell of your choosing is cast, leaving you with that one spell slot used for the remainder of the day. You can have only one meditative spell in effect on you at any one time.</p>
<p>All meditative spells have a range of personal and a target of you, and they can't be brewed into potions or part of similar one-use items like elixirs. A meditative spell can be placed on a scroll or in a wand, but the act of casting the spell must always be incorporated into the user's spell-preparation time; it also takes 1 hour for a character who succeeds at an appropriate Use Magic Device check to operate such an item.</p>
<p>Though some of these spells are on the cleric spell list, they can't be part of an oracle's list of spells known. Spontaneous casters such as oracles or sorcerers cannot benefit from the effects of a meditative spell, nor can characters who use such magic without preparation via Use Magic Device and a magic item, since part of the process of casting and maintaining the effects of a meditative spell involves tying the act of weaving the magic into the very process of meditation and study that a prepared spellcaster (such as a cleric or wizard) undergoes at the start of every day.</p>
<h3 id="spelldef-meditative-meditative-spells">Meditative Spells</h3>
<p>There are only four published spells with this descriptor:</p>
<ul>
<li><Link to="/spell/firewalkers_meditation">Firewalker's Meditation</Link></li>
<li><Link to="/spell/rite_of_bodily_purity">Rite of Bodily Purity</Link></li>
<li><Link to="/spell/rite_of_centered_mind">Rite of Centered Mind</Link></li>
<li><Link to="/spell/visualization_of_the_body">Visualization of the Body</Link></li>
</ul>
</>};
const _mind_affecting = {title: "Mind-Affecting", jsx: <><h2 id="spelldef-mind_affecting-mind-affecting-spell-discriptor">Mind-Affecting (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>A mind-affecting spell works only against creatures with an Intelligence score of 1 or higher. Mindless creatures (those with an Intelligence score of ---) and undead are immune to mind-affecting effects.</p>
</>};
const _pain = {title: "Pain", jsx: <><h2 id="spelldef-pain-pain-spell-discriptor">Pain (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Pain effects cause unpleasant sensations without any permanent physical damage (though a sensitive target may suffer mental repercussions from lengthy exposure to pain). Creatures that are immune to effects that require a Fortitude save (such as constructs and undead) are immune to pain effects.</p>
<h3 id="spelldef-pain-draconic-spells">Draconic Spells</h3>
<p>There are only five published spells with this descriptor:</p>
<ul>
<li><Link to="/spell/awaken_the_devoured">Awaken the Devoured</Link></li>
<li><Link to="/spell/persuasive_goad">Persuasive Goad</Link></li>
<li><Link to="/spell/repel_vermin">Repel Vermin</Link></li>
<li><Link to="/spell/rigor_mortis">Rigor Mortis</Link></li>
<li><Link to="/spell/sadomasochism">Sadomasochism</Link></li>
</ul>
</>};
const _poison = {title: "Poison", jsx: <><h2 id="spelldef-poison-poison-spell-discriptor">Poison (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Poison effects use <Link to="/main/equipment_poisons">poison</Link>, venom, <Link to="/rule/drugs">drugs</Link>, or similar toxic substances to disrupt and damage living creatures through chemical reactions. Technically, acids and poisons are both chemical reactions, but for the purpose of the Pathfinder Roleplaying Game, they are categorized as different effects, with acids dealing hit point damage and poisons causing ability damage, ability drain, bleeding, confusion, convulsions, nausea, paralysis, reduced healing, suffocation, unconsciousness, or death. Creatures with resistance to poison (such as dwarves) apply that resistance to their saving throws and the effects of poison spells. Creatures with immunity are immune to poisonous aspects of poison spells, but not necessarily all effects of the spell (for example, a spell that creates a pit full of liquid poison could still trap or drown a poison-immune creature).</p>
<p>Poison spells are gathered <Link to="/main/spells_poison">here</Link>.</p>
</>};
const _ruse = {title: "Ruse", jsx: <><h2 id="spelldef-ruse-ruse-spell-discriptor">Ruse (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 192</Link></p>
<p>Spells with the ruse descriptor are easily mistaken for other spells and are intended to confuse even onlookers trained in Spellcraft or Knowledge (arcana). Attempts to identify a ruse spell by its effects, its aura, its components, or other attributes with a skill check treat the spell as though it were a different spell, as indicated in the spell's description. The one attempting the check can correctly identify the spell only by exceeding the DC by 10. The false spell is typically a level lower than the ruse spell, so skill checks use the DC for the lower-level spell. Even <Link to="/spell/detect_magic">detect magic</Link> and most similar spells don't prevent the caster from being fooled by a ruse spell. <Link to="/spell/analyze_dweomer">Analyze dweomer</Link>, <Link to="/spell/greater_arcane_sight">greater arcane sight</Link>, and similar spells of the same or higher spell level that automatically identify spells reveal a ruse spell for what it is. Ruse spells that mimic harmless spells still list harmless on their saving throw or spell resistance lines; a creature that knows or suspects the true nature of the spell typically chooses to attempt the save.</p>
<h3 id="spelldef-ruse-ruse-spells">Ruse Spells</h3>
<p>Only one ruse spell has been published:</p>
<ul>
<li><Link to="/spell/treacherous_teleport">Treacherous Teleport</Link></li>
</ul>
</>};
const _shadow_descriptor = {title: "Shadow (descriptor)", jsx: <><h2 id="spelldef-shadow_descriptor-shadow-spell-discriptor">Shadow (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Shadow spells manipulate matter or energy from the <Link to="/rule/shadow_plane">Shadow Plane</Link>, or allow transport to or from that plane.</p>
</>};
const _sonic = {title: "Sonic", jsx: <><h2 id="spelldef-sonic-sonic-spell-discriptor">Sonic (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Sonic effects transmit energy to the target through frequent oscillations of pressure through the air, water, or ground. Sounds that are too high or too low for the humanoid ear to detect can still transmit enough energy to cause harm, which means that these effects can even affect deafened creatures. Sound effects can cause hit point damage, deafness, dizziness, nausea, pain, shortness of breath, and temporary blindness, and can detect creatures using bat-like echolocation.</p>
</>};
const _water = {title: "Water", jsx: <><h2 id="spelldef-water-water-spell-discriptor">Water (spell discriptor)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 138</Link></p>
<p>Spells that manipulate water or conjure creatures from water-dominant planes or with the water subtype should have the water descriptor.</p>
</>};
export default {not_found:_not_found,abjuration:_abjuration,conjuration:_conjuration,divination:_divination,enchantment:_enchantment,evocation:_evocation,illusion:_illusion,necromancy:_necromancy,transmutation:_transmutation,universal:_universal,calling:_calling,charm:_charm,compulsion:_compulsion,creation:_creation,figment:_figment,glamer:_glamer,haunted:_haunted,healing:_healing,pattern:_pattern,phantasm:_phantasm,polymorph:_polymorph,scrying:_scrying,shadow_subschool:_shadow_subschool,summoning:_summoning,teleportation:_teleportation,acid:_acid,air:_air,chaotic:_chaotic,cold:_cold,curse:_curse,darkness:_darkness,death:_death,disease:_disease,draconic:_draconic,earth:_earth,electricity:_electricity,emotion:_emotion,evil:_evil,fear:_fear,fire:_fire,force:_force,good:_good,language_dependent:_language_dependent,lawful:_lawful,light:_light,meditative:_meditative,mind_affecting:_mind_affecting,pain:_pain,poison:_poison,ruse:_ruse,shadow_descriptor:_shadow_descriptor,sonic:_sonic,water:_water}