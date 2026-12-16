import {IonRippleEffect} from '@ionic/react';
import Link from '../../components/Link';
import {Block,Row,Cell} from '../../components/Block';
import ScrollContainer from '../../components/ScrollContainer';
import InnerLink from '../../components/InnerLink';
import Tabular from '../../components/Tabular';
import AffInfo from '../../components/AfflictionInfo';
import TrapInfo from '../../components/TrapInfo';
import Message from '../../components/Message';
import Icons from '../../components/Icons';
const _aquatic_animals = {title: "Aquatic Animals", jsx: <><h2 id="eq-misc-aquatic_animals-aquatic-animals">Aquatic Animals</h2>
<p><strong>Sources</strong> <Link to="/source/animal_archive">Animal Archive pg. 14</Link>  </p>
<Tabular format="misc" a="Varies" b="x" d="pet" />
<p>Many of the following aquatic animals can be bought at seaside markets or from fisherfolk merchants out at sea. Pirates often make use of sharks, eels, and other nasty sea denizens when interrogating captured prisoners, searching for underwater traps, or retrieving sunken treasure. Some of the larger or rarer creatures, such as whales, are obviously much more difficult to find on the open market, and may only be available in seedy underground bazaars. Most aquatic animals can be trained as normal, though they are rarely sold already trained.</p>
<ScrollContainer id="eq-misc-aquatic_animals--table-0"><table>
<thead>
<tr>
<th>Animal</th>
<th>Price</th>
</tr>
</thead>
<tbody><tr>
<td className="ion-activatable"><Link to="/monster/crocodile">Crocodile<IonRippleEffect /></Link></td>
<td>55 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dolphin">Dolphin<IonRippleEffect /></Link></td>
<td>105 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dwarf_caiman">Dwarf Caiman<IonRippleEffect /></Link></td>
<td>7 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/electric_eel">Electric Eel<IonRippleEffect /></Link></td>
<td>125 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/frog_giant">Frog, Giant<IonRippleEffect /></Link></td>
<td>75 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/gar">Gar<IonRippleEffect /></Link></td>
<td>90 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/gar_giant">Gar, Giant<IonRippleEffect /></Link></td>
<td>1,200 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/manta_ray">Manta Ray<IonRippleEffect /></Link></td>
<td>25 gp</td>
</tr>
<tr>
<td>Marine Iguana (use dwarf caiman stats)</td>
<td>6 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/moray_eel_giant">Moray Eel, Giant<IonRippleEffect /></Link></td>
<td>1,000 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/narwhal">Narwhal<IonRippleEffect /></Link></td>
<td>350 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/octopus_giant">Octopus, Giant<IonRippleEffect /></Link></td>
<td>1,800 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/orca">Orca<IonRippleEffect /></Link></td>
<td>1,350 gp</td>
</tr>
<tr>
<td>Sea Krait (use <Link to="/monster/viper">viper</Link> stats)</td>
<td>5 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/seal">Seal<IonRippleEffect /></Link></td>
<td>45 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/shark">Shark<IonRippleEffect /></Link></td>
<td>325 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/squid">Squid<IonRippleEffect /></Link></td>
<td>25 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/squid_giant">Squid, Giant<IonRippleEffect /></Link></td>
<td>2,500 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/stingray">Stingray<IonRippleEffect /></Link></td>
<td>18 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/toad_giant">Toad, Giant<IonRippleEffect /></Link></td>
<td>150 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/whale">Whale<IonRippleEffect /></Link></td>
<td>10,000 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/whale_blue">Whale, Blue<IonRippleEffect /></Link></td>
<td>12,500 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/whale_crimson">Whale, Crimson<IonRippleEffect /></Link></td>
<td>8,000 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/whale_great_white">Whale, Great White<IonRippleEffect /></Link></td>
<td>12,600 gp</td>
</tr>
</tbody></table></ScrollContainer>
</>};
const _decorative_trim = {title: "Decorative trim", jsx: <><h2 id="eq-misc-decorative_trim-decorative-trim">Decorative trim</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>  </p>
<Tabular format="misc" a="1 sp-50 gp" b="&mdash;" c="x" d="cloth" />
<p>This decorative set of collars, cuffs, and trim pieces attaches to otherwise plain clothes. Frequent travelers, such as merchants or entertainers, use trim to blend in with the local styles without buying a new wardrobe. A traveling noble keeps extra sets for use by temporary staff and loaned guards.</p>
</>};
const _decoy_trigger_decoy_pressure_switch = {title: "Decoy trigger (decoy pressure switch)", jsx: <><h2 id="eq-misc-decoy_trigger_decoy_pressure_switch-decoy-trigger">Decoy trigger</h2>
<p><strong>Sources</strong> <Link to="/source/kobolds_of_golarion">Kobolds of Golarion pg. 28</Link>  </p>
<Tabular format="misc" a="60 gp (decoy pressure switch), 120 gp (decoy trap door), 25 gp (decoy tripwire)" b="&mdash; (decoy pressure switch), &mdash; (decoy trap door), &mdash; (decoy tripwire)" c="x" d="tools" />
<p>Decoy triggers are misleading mechanisms intended to divert a victim's attention from a real trap by presenting an easily found decoy. Ideally, the victim spots the fake mechanism and, in attempting to disarm or evade it, triggers the real trap.</p>
<p><Icons id="eq-misc-decoy_trigger_decoy_pressure_switch-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A decoy trigger grants a bonus to the Perception DC of any trap it accessorizes - the decoy itself has an intentionally low Perception DC. Though a decoy trigger increases the CR of the trap it augments, as a standalone accessory it doesn't increase the trap's Craft DC.</p>
<p><Icons id="eq-misc-decoy_trigger_decoy_pressure_switch-info-icons" wrapper="prefixIcon" list={["info"]} /> Instead of a Disable Device DC, decoy triggers have a <Link to="/skill/sense_motive">Sense Motive</Link> DC. If a creature succeeds at the decoy's Sense Motive check, it immediately recognizes the decoy trigger as a fake, and the real trap loses the bonus to its Perception DC. All decoy triggers are single-use only.</p>
<TrapInfo start id="decoy-pressure-switch-trap" cr="&mdash;" pdc="12" dddc="24" fake trigger="None" eff="Increases associated trap's Perception DC by +6 and its CR by +2.">Decoy Pressure Switch</TrapInfo>
<TrapInfo start id="decoy-trap-door-trap" cr="&mdash;" pdc="10" dddc="28" fake trigger="None" eff="Increases associated trap's Perception DC by +9 and its CR by +3.">Decoy Trap Door</TrapInfo>
<TrapInfo start id="decoy-tripwire-trap" cr="&mdash;" pdc="15" dddc="20" fake trigger="None" eff="Increases associated trap's Perception DC by +3 and its CR by +1.">Decoy Tripwire</TrapInfo>
</>};
const _deep_breath = {title: "Deep breath", jsx: <><h2 id="eq-misc-deep_breath-deep-breath">Deep breath</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_darklands">Heroes of the Darklands pg. 28</Link>  </p>
<Tabular format="misc" a="100" b="1" d="atool" />
<p>Darklands explorers who frequently run afoul of <Link to="/monster/troglodyte">troglodytes</Link>, pockets of natural gas, and toxic fumes from magma flows use this dense flask to ease their breathing.</p>
<p><Icons id="eq-misc-deep_breath-def-icons" wrapper="prefixIcon" list={["def"]} /> You can open the flask as a <strong className="hl">standard action</strong> or throw it as a <Link to="/rule/splash_weapon">splash weapon</Link>. When opened or broken, the flask releases a burst of cleansing, breathable air in a 10-foot-radius <Link to="/misc/burst">burst</Link>, providing a +4 alchemical bonus on saving throws against gases, inhaled poisons, or other breathable hazards. The cloud of fresh air lasts for 1d4 rounds.</p>
<p><Icons id="eq-misc-deep_breath-lower-icons" wrapper="prefixIcon" list={["lower"]} /> If you hit a creature that has the <Link to="/umr/stench">stench</Link> ability with a thrown flask of <em>deep breath,</em> the DC of its <em>stench</em> is reduced by 4 for the duration of the cloud.</p>
</>};
const _defoliant = {title: "Defoliant", jsx: <><h2 id="eq-misc-defoliant-defoliant">Defoliant</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 103</Link>  </p>
<Tabular format="misc" a="30" b="x" d="atool" />
<p>This milky fluid can be mixed with water to quickly kill light and medium vegetation. One flask of <em>defoliant</em> kills light brush and small trees in 50 5-foot squares. Light vegetation (anything but trees) dies within 1 hour and can be cleared at a rate of 10 minutes per 5-foot square (representing uprooting dead plants and breaking stumps into gravel-sized pieces), leaving barren ground. Medium vegetation (anything but massive trees) dies in 2 hours and can be cleared at a rate of 1 hour per 5-foot square. Massive trees can usually survive a single dose of <em>defoliant,</em> and using <em>defoliant</em> doesn't make clearing them any easier.</p>
<p><Icons id="eq-misc-defoliant-lower-icons" wrapper="prefixIcon" list={["lower"]} /> Defoliant can be used as a <Link to="/rule/splash_weapon">splash weapon</Link> against plant creatures. A direct hit with the undiluted fluid deals 1d6 hit points of damage, 1 point of <Link to="/rule/strength_damage">Strength damage</Link>, and 1 point of Constitution damage (Fortitude DC 20 negates the Strength and Constitution damage); plant creatures within 5 feet of the target take 1 hit point of damage.</p>
<Tabular format="craftalch" a="25" />
</>};
const _deodorizing_agent_vial = {title: "Deodorizing agent (vial)", jsx: <><h2 id="eq-misc-deodorizing_agent_vial-deodorizing-agent-vial">Deodorizing agent (vial)</h2>
<p><strong>Sources</strong> <Link to="/source/animal_archive">Animal Archive pg. 13</Link>  </p>
<Tabular format="misc" a="30" b="x" d="atool" />
<p><Icons id="eq-misc-deodorizing_agent_vial-def-icons" wrapper="prefixIcon" list={["def"]} /> Coating a creature in a vial of this milky, odorless substance takes 1 minute and renders it scentless for 1d3 hours. Creatures that rely on <Link to="/umr/scent">scent</Link> for locating creatures do not gain the benefit of this ability against a creature affected by a dose of <em>deodorizing agent.</em></p>
<Tabular format="craftalch" a="25" />
</>};
const _desert_kit = {title: "Desert kit", jsx: <><h2 id="eq-misc-desert_kit-desert-kit">Desert kit</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 9</Link>  </p>
<Tabular format="misc" a="30" b="20" d="kits" />
<p>This kit contains tools necessary for staying cool and hydrated in hot, dry terrain. It includes a 10-foot-by-10-foot piece of <Link to="/eq-misc/canvas">canvas</Link>, 3 doses of <Link to="/eq-misc/blain_bane">blain bane</Link>, a <Link to="/eq-misc/hot_weather_outfit">hot weather outfit</Link>, a <Link to="/eq-misc/signal_whistle">signal whistle</Link>, a <Link to="/eq-misc/scarf">scarf</Link>, and four <Link to="/eq-misc/waterskin">waterskins</Link>.</p>
</>};
const _desnas_star = {title: "Desna's star", jsx: <><h2 id="eq-misc-desnas_star-desnas-star">Desna's star</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 10</Link>  </p>
<Tabular format="misc" a="5" b="x" d="herb" e="13" g="forests or plains" />
<p>Clerics of <Link to="/faith/desna">Desna</Link> claim that the Great Dreamer planted the first seed of this flower with her own hand.</p>
<p><Icons id="eq-misc-desnas_star-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When the orange petals are cured and left to steep in hot water, the leaves of <em>Desna's star</em> make a mild, aromatic tea that facilitates restful sleep. When taken before sleeping, this tea grants the drinker the benefits of a full 8 hours of uninterrupted sleep in only 6 hours.</p>
<p>One dose of <em>Desna's star</em> makes enough tea to serve six.</p>
</>};
const _dice = {title: "Dice", jsx: <><h2 id="eq-misc-dice-dice">Dice</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 92</Link>  </p>
<Tabular format="misc" a="0.1" b="x" d="ent" />
<p>Dice can come in many shapes, but the most common are cubes.</p>
</>};
const _dilettantes_outfit = {title: "Dilettante's outfit", jsx: <><h2 id="eq-misc-dilettantes_outfit-dilettantes-outfit">Dilettante's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 36</Link>  </p>
<Tabular format="misc" a="20" b="8" d="cloth" />
<p>These clothes are favored by gnome inventors and wanderers, and consist of sturdy boots, a pair of stout linen pants or skirt, a cloth shirt, leather gloves, a hat and cloak, and numerous belts, straps, and accessories (such as scarves, a vest, bits of rope or twine, and bandoleers). These items are generally mismatched, each having been selected as "superior" from some other set of clothing, and are rife with pockets and small hidey-holes.</p>
<p><Icons id="eq-misc-dilettantes_outfit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> It gives the wearer a +2 circumstance bonus on <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> checks made to conceal a small object on her body.</p>
<Message tearaway />
</>};
const _dire_animal = {title: "Dire animal", jsx: <><h2 id="eq-misc-dire_animal-dire-animal">Dire animal</h2>
<p><strong>Sources</strong> <Link to="/source/animal_archive">Animal Archive pg. 15</Link>  </p>
<Tabular format="misc" a="Varies" b="x" d="pet" />
<p>Dire animals are all but untamable, and are typically only sought out by violent brawlers or cruel lords, either for brutish protection or to pit against equally vicious creatures in violent animal fights. At the GM's discretion, PCs who acquire dire animals may be required to attempt <Link to="/ability/wild_empathy">wild empathy</Link> or <Link to="/skill/handle_animal">Handle Animal</Link> checks every day to keep their pets from running away or attacking them and their allies. Dire animals are not generally suitable as mounts (with the notable exception of the <Link to="/eq-misc/dire_bat">dire bat</Link>), though the GM may make exceptions at her discretion.</p>
<ScrollContainer id="eq-misc-dire_animal--table-0"><table>
<thead>
<tr>
<th>Dire Animal</th>
<th>Price</th>
</tr>
</thead>
<tbody><tr>
<td className="ion-activatable"><Link to="/monster/dire_ape">Dire ape<IonRippleEffect /></Link></td>
<td>450 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_badger">Dire badger<IonRippleEffect /></Link></td>
<td>125 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_bear">Dire bear<IonRippleEffect /></Link></td>
<td>1,750 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_boar">Dire boar<IonRippleEffect /></Link></td>
<td>370 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_crocodile">Dire crocodile<IonRippleEffect /></Link></td>
<td>2,700 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_hyena">Dire hyena<IonRippleEffect /></Link></td>
<td>250 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_lion">Dire lion<IonRippleEffect /></Link></td>
<td>1,000 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_shark">Dire shark<IonRippleEffect /></Link></td>
<td>3,375 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_tiger">Dire tiger<IonRippleEffect /></Link></td>
<td>1,055 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_wolf">Dire wolf<IonRippleEffect /></Link></td>
<td>380 gp</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/monster/dire_wolverine">Dire wolverine<IonRippleEffect /></Link></td>
<td>500 gp</td>
</tr>
</tbody></table></ScrollContainer>
</>};
const _dire_bat = {title: "Dire bat", jsx: <><h2 id="eq-misc-dire_bat-dire-bat">Dire bat</h2>
<p><strong>Sources</strong> <Link to="/source/animal_archive">Animal Archive pg. 15</Link>  </p>
<Tabular format="misc" a="220 gp (common), 300 gp (riding), 450 gp (riding, combat trained)" b="&mdash; (common), 400 lbs. (riding), 450 lbs. (riding, combat trained)" c="x" d="pet" />
<p>Dire animals are all but untamable, and are typically only sought out by violent brawlers or cruel lords, either for brutish protection or to pit against equally vicious creatures in violent animal fights. At the GM's discretion, PCs who acquire dire animals may be required to attempt <Link to="/ability/wild_empathy">wild empathy</Link> or <Link to="/skill/handle_animal">Handle Animal</Link> checks every day to keep their pets from running away or attacking them and their allies. Dire animals are not generally suitable as mounts, though the GM may make exceptions at her discretion.</p>
<p>Considered to be the fastest nonmagical transport in cavernous underground realms, <Link to="/monster/dire_bat">dire bats</Link> are domesticated in captivity to serve as riding animals. Stables that accommodate these massive creatures are only commonly found in cities built in larger underground caverns, owing to the greater space required for training and exercise, though the outriders of some subterranean races fly them almost to the surface. These creatures require <Link to="/eq-misc/exotic_saddle">exotic saddles</Link> to ride.</p>
</>};
const _disguise_kit = {title: "Disguise kit", jsx: <><h2 id="eq-misc-disguise_kit-disguise-kit">Disguise kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 77</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="50" b="8" d="tools" />
<p><Icons id="eq-misc-disguise_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This kit contains tools like makeup and fake facial hair, and provides a +2 circumstance bonus on Disguise checks. A disguise kit is exhausted after 10 uses.</p>
</>};
const _disguised_holy_text = {title: "Disguised holy text", jsx: <><h2 id="eq-misc-disguised_holy_text-disguised-holy-text">Disguised holy text</h2>
<p><strong>Sources</strong> <Link to="/source/disciples_doctrine">Disciple's Doctrine pg. 28</Link>  </p>
<Tabular format="misc" a="1-100 gp" b="1-20 lbs." c="x" d="gear" />
<p>This book appears to be the <Link to="/eq-misc/holy_text">holy text</Link> of a particular religion, but it is actually a subtly encoded version of the text of an entirely different faith. Such tomes allow the faithful to keep copies of their holy texts hidden in plain sight - especially when those tomes are outlawed or stigmatized.</p>
<p><Icons id="eq-misc-disguised_holy_text-info-boost-icons" wrapper="prefixIcon" list={["info","boost"]} /> A creature reading a disguised holy text can notice the irregularities of the text with a successful DC 18 <Link to="/skill/linguistics">Linguistics</Link> check; if the result of this check is 25 or higher, the creature cracks the text's cipher and understands its true meaning. A follower of a disguised holy text's true faith gains a +5 bonus on her Linguistics check to decipher the tome.</p>
<p>The typical disguised holy text is of average quality, costs 25 gp, and weighs 2 pounds; cheaper or more extravagant versions are available with varying costs and weights.</p>
</>};
const _display_stand = {title: "Display stand", jsx: <><h2 id="eq-misc-display_stand-display-stand">Display stand</h2>
<p><strong>Sources</strong> <Link to="/source/monster_hunters_handbook">Monster Hunter's Handbook pg. 26</Link>  </p>
<Tabular format="misc" a="40" b="16" d="gear" />
<p>This is a freestanding rack with several hooks for holding decoratively arranged hunting trophies.</p>
<p><Icons id="eq-misc-display_stand-aura-lower-icons" wrapper="prefixIcon" list={["aura","lower"]} /> A creature with the <Link to="/feat/grisly_ornament">Grisly Ornament</Link> feat can hang one ornament from a display stand, causing it to emanate a fear effect that affects all creatures of that creature's specific variety within 30 feet (DC 15 Will negates). This imposes a -1 penalty (-2 if the trophy creature's CR was 8 or higher) to the same statistic the ornament would otherwise enhance, but the ornament lasts for only 24 hours before decaying.</p>
<p>Setting up a stand is a <strong className="hl">full-round action</strong>, while hanging an ornament from one is a <strong className="hl">move action</strong>.</p>
</>};
const _dissipating_fan = {title: "Dissipating fan", jsx: <><h2 id="eq-misc-dissipating_fan-dissipating-fan">Dissipating fan</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 16</Link>  </p>
<Tabular format="misc" a="150" b="6" d="tools" />
<p>This large wood-and-canvas fan is 2 feet wide and ideal for quickly dispersing smoke or other harmful gases.</p>
<p><Icons id="eq-misc-dissipating_fan-def-icons" wrapper="prefixIcon" list={["def"]} /> While waving a dissipating fan, you gain a +2 circumstance bonus on Fortitude saving throws to avoid taking nonlethal damage from <Link to="/rule/heat">heat exposure</Link> and to avoid the effects of <Link to="/rule/forest_fires">smoke inhalation</Link>.</p>
<p><Icons id="eq-misc-dissipating_fan-power-icons" wrapper="prefixIcon" list={["power"]} /> You can use a dissipating fan to clear nonmagical smoke, fog, or similar vapors from your square or an adjacent square as a <strong className="hl">full-round action</strong> - although dense smoke or fog in the surrounding area eventually refills the space (how long this takes depends on the source and the size of the area, at the GM's discretion).</p>
<p>When folded and closed, a dissipating fan is the size of a thick walking stick. Some dissipating fans are decorated with paint or elaborate embroidery, and have a higher price to reflect their adornment.</p>
</>};
const _distilled_terrap_sap = {title: "Distilled terrap sap", jsx: <><h2 id="eq-misc-distilled_terrap_sap-distilled-terrap-sap">Distilled terrap sap</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="30" b="0.5" d="rem" />
<p><Icons id="eq-misc-distilled_terrap_sap-aura-def-down-icons" wrapper="prefixIcon" list={["aura","def","down"]} /> When first opened, this sealed jar releases such an overwhelmingly antiseptic odor that it covers other smells until it disperses (1d6 rounds after opening). Creatures within 20 feet of the jar get a +5 alchemical bonus on all saves against scent-based attacks while the sap's odor remains, but they automatically fail any scent-based <Link to="/skill/perception">Perception</Link> checks during that time.</p>
<Tabular format="craftalch" a="15" />
</>};
const _divers_kit = {title: "Diver's kit", jsx: <><h2 id="eq-misc-divers_kit-divers-kit">Diver's kit</h2>
<p><strong>Sources</strong> <Link to="/source/dungeoneers_handbook">Dungeoneer's Handbook pg. 7</Link>  </p>
<Tabular format="misc" a="121" b="38" d="kits" />
<p>This kit is ideal for adventurers who venture into sunken ruins or half-flooded temples, and includes an <Link to="/eq-misc/air_bladder">air bladder</Link>, a common <Link to="/eq-misc/buoy">buoy</Link>, 30 feet of <Link to="/eq-misc/chain">chain</Link>, a <Link to="/eq-misc/fishing_net">fishing net</Link>, a <Link to="/eq-misc/glass_bottle">glass bottle</Link>, a pound of <Link to="/eq-misc/soap">soap</Link>, three <Link to="/eq-misc/sunrod">sunrods</Link>, a <Link to="/eq-misc/waterproof_bag">waterproof bag</Link>, and a <Link to="/eq-misc/waterproof_hooded_lantern">waterproof hooded lantern</Link> with 3 flasks of <Link to="/eq-misc/oil">oil</Link>.</p>
</>};
const _diving_suit = {title: "Diving suit", jsx: <><h2 id="eq-misc-diving_suit-diving-suit">Diving suit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>  </p>
<Tabular format="misc" a="10" b="2" d="cloth" />
<p>This one-piece suit of clothing reduces one's drag in the water, making swimming easier.</p>
<p><Icons id="eq-misc-diving_suit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> It provides a +1 circumstance bonus on <Link to="/skill/swim">Swim</Link> checks. The suit only grants this bonus if it is the outermost garment, and has no effect if worn over bulky clothes or armor or with cumbersome gear (such as a backpack, large weapons, and so on). Damage to the suit (such as from several rounds of combat against slashing and piercing attacks) negates the suit's bonus until it is repaired.</p>
</>};
const _doctor = {title: "Doctor", jsx: <><h2 id="eq-misc-doctor-doctor">Doctor</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 99</Link>  </p>
<Tabular format="misc" a="1" b="x" d="lodgserv" />
<p>A doctor is a person skilled in nonmagical healing and medicine. A typical doctor is a 3rd-level <Link to="/npcclass/expert">expert</Link> with 3 ranks in <Link to="/skill/heal">Heal</Link>, the <Link to="/feat/skill_focus">Skill Focus</Link> (Heal) feat, and ranks in other valuable skills such as <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> and <Link to="/skill/knowledge_religion">Knowledge (religion)</Link>. An experienced doctor is up to 5th level, has additional ranks in appropriate skills, and is paid five to 10 times as much; however, these doctors are in high demand and are usually employed full-time by royalty. A doctor generally knows a little bit about what local magical healing can do and where to find it. The listed price is per day.</p>
</>};
const _doctors_mask = {title: "Doctor's mask", jsx: <><h2 id="eq-misc-doctors_mask-doctors-mask">Doctor's mask</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>, <Link to="/source/pathfinder_8_seven_days_to_the_grave">Pathfinder #8: Seven Days to the Grave pg. 61</Link>, <Link to="/source/curse_of_the_crimson_throne_players_guide">Curse of the Crimson Throne Player's Guide pg. 12</Link>  </p>
<Tabular format="misc" a="50" b="2" d="tools" />
<p><Icons id="eq-misc-doctors_mask-def-icons" wrapper="prefixIcon" list={["def"]} /> This protective mask gives you a +1 circumstance bonus on Fortitude saves made against airborne toxins and scent-based effects. In Korvosa, it is a minor crime to wear a doctor's mask in public if you are not a healer or physician.</p>
</>};
const _doctors_outfit = {title: "Doctor's outfit", jsx: <><h2 id="eq-misc-doctors_outfit-doctors-outfit">Doctor's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>, <Link to="/source/pathfinder_8_seven_days_to_the_grave">Pathfinder #8: Seven Days to the Grave pg. 61</Link>  </p>
<Tabular format="misc" a="150" b="6" d="cloth" />
<p><Icons id="eq-misc-doctors_outfit-def-icons" wrapper="prefixIcon" list={["def"]} /> Any creature wearing this outfit gains a +2 circumstance bonus on Fortitude saves made to resist contact diseases.</p>
<Message tearaway />
</>};
const _dodgers_draught = {title: "Dodger's draught", jsx: <><h2 id="eq-misc-dodgers_draught-dodgers-draught">Dodger's draught</h2>
<p><strong>Sources</strong> <Link to="/source/potions_and_poisons">Potions and Poisons pg. 22</Link>  </p>
<Tabular format="misc" a="300" b="x" d="tinc" />
<p><Icons id="eq-misc-dodgers_draught-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> This dark green liquid has a pungent odor. For 1 hour after you drink this tincture, your muscles instinctively react to danger and you gain a +2 dodge bonus to AC. Your involuntary muscle movement causes you to take a -2 penalty on attack rolls for the same duration.</p>
<Tabular format="craftalch" a="25" />
</>};
const _dog_guard = {hasJL:true,title: "Dog (guard)", jsx: <><div className="jumpList" id="eq-misc-dog_guard-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="eq-misc-dog_guard-guard-dog">Guard Dog</InnerLink></li><li><InnerLink toTop to="eq-misc-dog_guard-lap-dog">Lap Dog</InnerLink></li><li><InnerLink toTop to="eq-misc-dog_guard-riding-dog">Riding Dog</InnerLink></li><li><InnerLink toTop to="eq-misc-dog_guard-specific-mounts">Specific Mounts</InnerLink></li></ul></div><h2 id="eq-misc-dog_guard-dog">Dog</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<p>Most dogs fall into one of the following categories.</p>
<h3 id="eq-misc-dog_guard-guard-dog" data-hash-target>Guard Dog</h3>
<Tabular format="misc" id="guard" a="25" b="25" d="pet" />
<p>This Small, combat-trained dog is bred for battle; breeders favor strength, a thick body, and a low center of gravity. Guard dogs are sold in most large cities and some cultures use them for sport fighting or in some armies' special infantry.</p>
<h3 id="eq-misc-dog_guard-lap-dog" data-hash-target>Lap Dog</h3>
<Tabular format="misc" id="lap" a="15" b="5" d="pet" />
<p>These tiny dogs are commonly kept as pets. They cannot be combat trained, but can serve as noisy-but-skittish watch creatures. Lap dogs have the same statistics as <Link to="/monster/fox">foxes</Link>.</p>
<h3 id="eq-misc-dog_guard-riding-dog" data-hash-target>Riding Dog</h3>
<Tabular format="misc" id="riding" a="150" b="50" d="pet" />
<p>This Medium dog is bred for carrying Small riders, and is combat trained. Breeders select dogs with strong backs, endurance, and loyal dispositions and train them for riding and combat before sale. Reputable breeders can be found in major cities.</p>
<h3 id="eq-misc-dog_guard-specific-mounts" data-hash-target>Specific Mounts</h3>
<p><strong>Sources</strong> <Link to="/source/knights_of_the_inner_sea">Knights of the Inner Sea pg. 33</Link>, <Link to="/source/wilderness_origins">Wilderness Origins pg. 23</Link><br/>Each of the following listings details a specific breed of riding animal and provides a trait that grants an additional boon to the mount or its rider. The trait granted to a mount counts against a character's total maximum number of traits. If a knight replaces his mount, he effectively loses the old trait and gains the new mount's trait.</p>
<aside><p>These specific breeds do not have published prices. Consult your GM if you wish to buy one.</p>
</aside><p><strong className="hl">Erutaki Husky:</strong> Typically used by natives of the Crown of the World to pull dog sleds across the arctic tundra, Erutaki huskies can also serve as mounts for smaller riders. <strong className="hl">Associated Trait:</strong> <Link to="/trait/weather_beaten">Weather-Beaten</Link>.</p>
<p><strong className="hl">Lucky Hound:</strong> Dogs are sacred to <Link to="/faith/cayden_cailean">Cayden Cailean</Link>, and as a result some of his temples take an interest in rescuing and caring for dogs. While many of these fortunate animals remain at the temple, others are given as gifts to those who have earned the Accidental God's favor. Despite the name, most lucky hounds are not hounds but mutts of unclear heritage. <strong className="hl">Associated Trait:</strong> <Link to="/trait/blessed_mutt">Blessed Mutt</Link>.</p>
</>};
const _dog_sled = {title: "Dog sled", jsx: <><h2 id="eq-misc-dog_sled-dog-sled">Dog sled</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 87</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 185</Link>, <Link to="/source/pathfinder_51_the_hungry_storm">Pathfinder #51: The Hungry Storm pg. 67</Link>  </p>
<Tabular format="misc" a="20" f="0.03" d="trans" e="Land" />
<p>This <Link to="/eq-misc/sled">sled</Link> is designed to be pulled over snow and ice by a team of trained <Link to="/eq-misc/riding_dog">riding dogs</Link>. Most sleds have runners at the back for a musher to stand on. A dog sled can carry up to the capacity of all the dogs that pull it.</p>
</>};
const _dominos = {title: "Dominos", jsx: <><h2 id="eq-misc-dominos-dominos">Dominos</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 92</Link>  </p>
<Tabular format="misc" a="1 sp-25 gp" b="1 lb." c="x" d="ent" />
<p>This wooden box contains 28 tiles with numbers or pips on each end. A common set is made of wood or bone, but more expensive ones may be made of ivory, stone, or metal.</p>
</>};
const _donkey_or_mule = {title: "Donkey or mule", jsx: <><h2 id="eq-misc-donkey_or_mule-donkey-or-mule">Donkey or mule</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>  </p>
<Tabular format="misc" a="8 gp" b="600-800 lbs." c="x" d="pet" />
<p>Donkeys and mules are stolid in the face of danger, hardy, surefooted, and capable of carrying heavy loads over vast distances. Unlike a <Link to="/eq-misc/horse">horse</Link>, a donkey or mule is willing (though not eager) to enter dungeons and other strange or threatening places. <Link to="/monster/pony">Donkeys and mules</Link> have the same statistics as ponies.</p>
</>};
const _donkey_rat = {title: "Donkey rat", jsx: <><h2 id="eq-misc-donkey_rat-donkey-rat">Donkey rat</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 80</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="1 gp" b="50 lbs" c="x" d="pet" />
<p>These Tiny capybara-like white rodents are native to temperate swamps and coasts. They are common pets and livestock in some lands.</p>
</>};
const _dowsing_rod = {title: "Dowsing rod", jsx: <><h2 id="eq-misc-dowsing_rod-dowsing-rod">Dowsing rod</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 248</Link>  </p>
<Tabular format="misc" a="10" b="1" d="gear" />
<p>Made from specially crafted materials, a dowsing rod is used by the psychically attuned to locate water, find graves, or uncover minerals. Most commonly manufactured from forked branches cut from hazel, peach, or willow trees, dowsing rods can also come in other forms, such as bent, L-shaped rods of charged cold iron.</p>
<p><Icons id="eq-misc-dowsing_rod-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Though a dowser can use any forked twig found in nature for dowsing, these specially prepared rods provide a +2 circumstance bonus on <Link to="/skill/survival">Survival</Link> checks for the <Link to="/skill/dowsing">dowsing</Link> occult skill unlock.</p>
</>};
const _draconic_perfume = {title: "Draconic perfume", jsx: <><h2 id="eq-misc-draconic_perfume-draconic-perfume">Draconic perfume</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 18</Link>  </p>
<Tabular format="misc" a="75" b="0.5" d="dragon" />
<p>This exclusive perfume is produced using dragon musk, which is integral to draconic mating rituals. Dragon musk is secreted in dragons' oil glands, and harvesting it is a very delicate procedure. Though only mildly fragrant, dragon musk can elicit a variety of effects when added to perfume. The effect depends largely on the other ingredients in the perfume, but a single application of <em>draconic perfume</em> lasts only 1 hour, regardless of its specific properties. Some of the more common additives are listed below.</p>
<p><Icons id="eq-misc-draconic_perfume-boost-icons" wrapper="prefixIcon" list={["boost"]} /> <strong className="hl">Rosewood and myrrh:</strong> This concoction is an aphrodisiac, and any creature wearing this perfume gains a +2 circumstance bonus on <Link to="/skill/diplomacy">Diplomacy</Link> checks and increases the DCs of any charm subschool spells cast during this time by 2.</p>
<p><Icons id="eq-misc-draconic_perfume-boost-icons" wrapper="prefixIcon" list={["boost"]} /> <strong className="hl">Sage, bergamot, and cedar ash:</strong> his pungent aroma has an imposing effect. Any creature wearing this perfume gains a +2 circumstance bonus on <Link to="/skill/intimidate">Intimidate</Link> checks and does not take any penalties for attempting to Intimidate a larger opponent.</p>
<p><Icons id="eq-misc-draconic_perfume-boost-icons" wrapper="prefixIcon" list={["boost"]} /> <strong className="hl">Sulfur and honeycomb:</strong> This aroma is sometimes called "Hell's Smell." Any creature wearing this scent gains a +2 circumstance bonus on <Link to="/skill/bluff">Bluff</Link> checks and increases the DC of any compulsion subschool spells cast during this time by 2.</p>
<p>Each vial of <em>draconic perfume</em> contains 1 application of the scent. Producing <em>draconic perfume</em> requires 1 vial of musk, the <Link to="/feat/dragoncrafting">Dragoncrafting</Link> feat, and a successful DC 20 <Link to="/skill/craft">Craft</Link> (alchemy) check.</p>
</>};
const _dragon_punch_whiskey_cup = {title: "Dragon Punch Whiskey (cup)", jsx: <><h2 id="eq-misc-dragon_punch_whiskey_cup-dragon-punch-whiskey">Dragon Punch Whiskey</h2>
<p><strong>Sources</strong> <Link to="/source/halflings_of_golarion">Halflings of Golarion pg. 10</Link>  </p>
<Tabular format="misc" a="10 gp/cup" b="&mdash;" c="x" d="food" />
<p>Non-halflings do not receive any bonus from this drink. According to legend, the inventor of this dark and harsh liquor actually did attack a dragon bare handed (and presumably lived to pass on the recipe).</p>
<p><Icons id="eq-misc-dragon_punch_whiskey_cup-down-boost-icons" wrapper="prefixIcon" list={["down","boost"]} /> <Link to="/race/halfling">Halflings</Link> who drink four cups of Dragon Punch Whiskey in the space of an hour take a -4 penalty to Dexterity but gain a +4 alchemical bonus on saves against fear for the next 10 minutes.</p>
</>};
const _dragon_rose = {title: "Dragon Rose", jsx: <><h2 id="eq-misc-dragon_rose-dragon-rose">Dragon Rose</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 153</Link>  </p>
<Tabular format="misc" a="25" b="x" d="herb" e="18" f="1 dose" g="any forests or mountains" h={<>The petals of a dragon rose must be delicately removed from the stem and then soaked in a mixture brewed from the flower stalk's sap for 2 hours; this requires a successful DC 15 <Link to="/skill/craft">Craft</Link> (alchemy) check.</>} i={<><Icons id="eq-misc-dragon_rose-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A dose of prepared dragon rose petals crushed in the hand and then smeared on a weapon (this is a <strong className="hl">standard action</strong>) infuses the weapon with a magic aura. For 1 hour, the weapon can bypass DR/magic, although it doesn't gain any bonus on attack or damage rolls.</>} />
<p>The vivid and thorny <em>dragon rose</em> is admired for its hardiness but is difficult to cultivate.</p>
</>};
const _dragon_muzzle = {title: "Dragon muzzle", jsx: <><h2 id="eq-misc-dragon_muzzle-dragon-muzzle">Dragon muzzle</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 26</Link>  </p>
<Tabular format="misc" a="20" b="2" d="animgear" />
<p>This large leather muzzle is reinforced with steel chains, and is specifically shaped for a dragon's snout. The muzzle is also treated with one type of <Link to="/eq-misc/elemental_proofing">elemental proofing</Link> to prevent it from being destroyed by the dragon's breath weapon. The muzzle has <Link to="/rule/hardness">hardness</Link> 10, 40 hp, and a break DC of 30.</p>
<p>A dragon muzzle can be fitted on a dragon using the rules to tie up a <Link to="/rule/pin">pinned</Link> creature. A standard dragon muzzle can be resized to fit dragons from size Tiny to Large. For larger versions, the weight increases by a factor of 4 and the price doubles for each size increase.</p>
</>};
const _dragons_blend = {title: "Dragon's blend", jsx: <><h2 id="eq-misc-dragons_blend-dragons-blend">Dragon's blend</h2>
<p><strong>Sources</strong> <Link to="/source/merchants_manifest">Merchant's Manifest pg. 27</Link>  </p>
<Tabular format="misc" a="1" b="x" d="food" />
<p><Icons id="eq-misc-dragons_blend-def-icons" wrapper="prefixIcon" list={["def"]} /> This aromatic blend fills the belly with the sensation of fire, warming the drinker's body. By drinking two cups of dragon's blend coffee, you gain cold <Link to="/umr/resistance">resistance</Link> 5 for 1 hour. Once the coffee has prevented 5 points of cold damage, the effect ends. You can benefit from dragon's blend coffee only once per day.</p>
</>};
const _dragons_blood = {title: "Dragon's blood", jsx: <><h2 id="eq-misc-dragons_blood-dragons-blood">Dragon's blood</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 19</Link>  </p>
<Tabular format="misc" a="60" b="1" d="dragon" />
<p>Renowned for its energizing and defensive properties, dragon's blood has a variety of effects, depending on how it's used. In addition to use in its raw form, it's also valuable as an alchemical ingredient. Below are two common uses for dragon's blood, but clever dragoncrafters may invent new uses as well.</p>
<p><Icons id="eq-misc-dragons_blood-aid-def-icons" wrapper="prefixIcon" list={["aid","def"]} /> <strong className="hl">Drinking:</strong> When imbibed, a vial of dragon's blood heals 1d4 points of damage. It also grants a +1 alchemical bonus on Will and Fortitude saving throws for 1 minute.</p>
<p><Icons id="eq-misc-dragons_blood-aid-icons" wrapper="prefixIcon" list={["aid"]} /> <strong className="hl">Bathing:</strong> Covering oneself in dragon's blood removes 1 permanent negative level. No more than 1 permanent negative level can be removed from a single creature per week using this method. Bathing in dragon's blood requires 3 vials of dragon's blood. Blood used in such a manner is expended, and may not be reused.</p>
<p>The <Link to="/feat/dragoncrafting">Dragoncrafting</Link> feat can be used to harvest blood from a slain dragon.</p>
</>};
const _dragons_gut = {title: "Dragon's gut", jsx: <><h2 id="eq-misc-dragons_gut-dragons-gut">Dragon's gut</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 19</Link>  </p>
<Tabular format="misc" a="50" b="1" d="dragon" />
<p>A dragon's stomach contains highly corrosive acid that can be crafted into an alchemical item called <em>dragon's gut.</em></p>
<p><Icons id="eq-misc-dragons_gut-splash-icons" wrapper="prefixIcon" list={["splash"]} /> When used as a <Link to="/rule/throw_splash_weapon">thrown splash weapon</Link>, <em>dragon's gut</em> deals 2d4 points of acid damage plus, on a direct hit, an additional 1d4 points of acid damage the following round, and it deals 1 point of acid damage to all creatures within 5 feet of the impact point as normal splash damage.</p>
<p>The <Link to="/feat/dragoncrafting">Dragoncrafting</Link> feat and a successful DC 20 <Link to="/skill/craft">Craft</Link> (alchemy) check are required to convert 1 vial of stomach acid into 1 vial of <em>dragon's gut.</em></p>
</>};
const _dragoncrafting_kit = {title: "Dragoncrafting kit", jsx: <><h2 id="eq-misc-dragoncrafting_kit-dragoncrafting-kit">Dragoncrafting kit</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 26</Link>  </p>
<Tabular format="misc" a="40" b="4" d="tools" />
<p><Icons id="eq-misc-dragoncrafting_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This kit contains all the butchers' tools, preservatives, and desiccants necessary to turn a dragon corpse into usable items. It provides the user with a +2 circumstance bonus on all <Link to="/skill/heal">Heal</Link> and <Link to="/skill/craft">Craft</Link> skill checks made to harvest dragoncraft materials and create dragoncraft items.</p>
</>};
const _dragonskin_grip = {title: "Dragonskin grip", jsx: <><h2 id="eq-misc-dragonskin_grip-dragonskin-grip">Dragonskin grip</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 19</Link>  </p>
<Tabular format="misc" a="250" b="x" d="dragon" />
<p>Made using the choicest, most malleable skin from a dragon's underbelly, this specialized weapon grip can be added to any weapon with a hilt or handle. Dragonskin grips may be added to an existing weapon, or incorporated into a new weapon during crafting.</p>
<p><Icons id="eq-misc-dragonskin_grip-def-icons" wrapper="prefixIcon" list={["def"]} /> The skin provides extra grip, granting the wielder a +2 bonus to CMD against <Link to="/rule/disarm">disarm</Link> attempts.</p>
<p>Producing a dragonskin grip requires the <Link to="/feat/dragoncrafting">Dragoncrafting</Link> feat and a successful DC 15 <Link to="/skill/craft">Craft</Link> (bows or weapons) check.</p>
</>};
const _dragonslayers_kit = {title: "Dragonslayer's Kit", jsx: <><h2 id="eq-misc-dragonslayers_kit-dragonslayers-kit">Dragonslayer's Kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/pathfinder_society_field_guide">Pathfinder Society Field Guide pg. 47</Link>  </p>
<Tabular format="misc" a="485" b="64" d="kits" />
<p>Aimed more at hired blades than seasoned adventurers, this kit provides supplemental equipment for outfitting hirelings to hunt dragons. It includes a potion of <Link to="/spell/cure_moderate_wounds">cure moderate wounds</Link>, oil of <Link to="/spell/bless_weapon">bless weapon</Link> (1 application), a <Link to="/eq-weapon/longspear">longspear</Link>, a <Link to="/eq-misc/backpack">backpack</Link>, three large <Link to="/eq-misc/sack">sacks</Link>, a <Link to="/eq-misc/sunrod">sunrod</Link>, a <Link to="/eq-armor/tower_shield">tower shield</Link>, and 5 vials of <Link to="/eq-weapon/alchemists_fire">alchemist's fire</Link>. For hunting dragons that are immune to fire, the alchemist's fire can be replaced with <Link to="/eq-weapon/acid">acid</Link> at the time of purchase, for a savings of 50 gp.</p>
</>};
const _dream_lichen = {title: "Dream Lichen", jsx: <><h2 id="eq-misc-dream_lichen-dream-lichen">Dream Lichen</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 153</Link>  </p>
<Tabular format="misc" a="2000" b="x" d="herb" e="30" f="1 dose" g="anywhere the boundaries between the Material Plane and the Dimension of Dreams grow thin" h={<>The fibrous outer layer of the lichen must be gently scrubbed away, exposing the soft interior, which must then be allowed to dry after being sprinkled with various alchemical powders. This requires a successful DC 25 <Link to="/skill/craft">Craft</Link> (alchemy) check and 8 hours of work.</>} i={<><Icons id="eq-misc-dream_lichen-def-aid-icons" wrapper="prefixIcon" list={["def","aid"]} /> A creature that sleeps for at least 8 hours with a dose of dream lichen in contact with its body has vivid dreams in which it endures and recovers from a supernatural affliction. Upon waking, the creature can attempt a new saving throw against a single curse or mind-affecting effect from which it is currently suffering. Alternatively, the user automatically succeeds at a saving throw to remove a temporary negative level.</>} />
<p>This multicolored, shimmering lichen grows in places where powerful magical creatures have slept and dreamt.</p>
</>};
const _driftwood_icon_gozreh = {title: "Driftwood icon", jsx: <><h2 id="eq-misc-driftwood_icon_gozreh-driftwood-icon">Driftwood icon</h2>
<p><strong>Sources</strong> <Link to="/source/faiths_of_balance">Faiths of Balance pg. 25</Link>  </p>
<Tabular format="misc" a="25" b="x" d="foci" e="Gozreh" />
<p>This is a hand-carved icon of a human figure.</p>
<p><Icons id="eq-misc-driftwood_icon_gozreh-def-icons" wrapper="prefixIcon" list={["def"]} /> When the icon is activated and a flower is placed in the niche, the icon grants the bearer a +1 luck bonus to Armor Class for 1 hour, but only against ranged attacks.</p>
</>};
const _drill = {title: "Drill", jsx: <><h2 id="eq-misc-drill-drill">Drill</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 184</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.5" b="1" d="gear" />
<p>A drill can create a 1-inch-diameter hole in stone, wood, or metal as a <strong className="hl">standard action</strong>. Harder materials wear down or break the drill more quickly. Hearing the sound of drilling requires a DC 15 <Link to="/skill/perception">Perception</Link> check.</p>
</>};
const _drought_powder = {title: "Drought powder", jsx: <><h2 id="eq-misc-drought_powder-drought-powder">Drought powder</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_darklands">Heroes of the Darklands pg. 28</Link>  </p>
<Tabular format="misc" a="5" b="x" d="atool" />
<p><Icons id="eq-misc-drought_powder-def-icons" wrapper="prefixIcon" list={["def"]} /> This unique, salty alchemical powder is crafted in Darklands communities where fresh water is either scarce or guarded by dangerous predators. Consuming 1 dose allows you to go without water for 3 days instead of 1, in growing discomfort but without any negative effects. After this time, you must attempt a Constitution check once every 6 hours instead of once per hour to avoid taking nonlethal damage. One dose of <em>drought powder</em> functions for 1 week, after which penalties for <Link to="/rule/thirst">thirst</Link> accrue at their normal pace.</p>
</>};
const _drowners_helm = {title: "Drowner's helm", jsx: <><h2 id="eq-misc-drowners_helm-drowners-helm">Drowner's helm</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 14</Link>  </p>
<Tabular format="misc" a="35" b="10" d="tools" />
<p>This metal helmet sports an open top and a tightly sealed collar that closes securely around the neck. Water is poured into the open top, filling the helmet and forcing you to <Link to="/misc/hold_your_breath">hold your breath</Link>. A safety lever allows you to release the water at any time.</p>
<p><Icons id="eq-misc-drowners_helm-def-icons" wrapper="prefixIcon" list={["def"]} /> Training with the <em>drowner's helm</em> requires 1 hour of practice and a DC 15 Constitution check. If you succeed at the check, you treat your Constitution score as 5 higher when determining how long you can hold your breath. This bonus lasts for 24 hours.</p>
</>};
const _druids_kit = {title: "Druid's kit", jsx: <><h2 id="eq-misc-druids_kit-druids-kit">Druid's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>  </p>
<Tabular format="misc" a="14" b="44" d="kits" />
<p>This includes <Link to="/eq-misc/animal_feed">animal feed</Link> (5 days), a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, a <Link to="/eq-misc/blanket">blanket</Link>, a <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, <Link to="/eq-misc/holly_and_mistletoe">holly and mistletoe</Link>, an <Link to="/eq-misc/iron_pot">iron pot</Link>, a <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/soap">soap</Link>, a <Link to="/eq-misc/spell_component_pouch">spell component pouch</Link>, <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), and a <Link to="/eq-misc/waterskin">waterskin</Link>.</p>
</>};
const _duck = {title: "Duck", jsx: <><h2 id="eq-misc-duck-duck">Duck</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>  </p>
<Tabular format="misc" a="2" b="3" d="pet" />
<p>Farm ducks are used for eggs, meat, and down, while wild ducks are hunted for meat. Ducks have the same statistics as <Link to="/monster/raven">ravens</Link>.</p>
</>};
const _dungeoneering_kit_common = {title: "Dungeoneering kit (common)", jsx: <><h2 id="eq-misc-dungeoneering_kit_common-dungeoneering-kit">Dungeoneering kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/pathfinder_society_field_guide">Pathfinder Society Field Guide pg. 47</Link>  </p>
<Tabular format="misc" a="15 gp (common), 130 gp (deluxe)" b="25 lbs. (common), 15 lbs. (deluxe)" c="x" d="kits" />
<p>This bundle of essential supplies for exploring ruins and abandoned cities includes two <Link to="/eq-misc/candles">candles</Link>, <Link to="/eq-misc/chalk">chalk</Link>, a <Link to="/eq-misc/hammer">hammer</Link> and four <Link to="/eq-misc/piton">pitons</Link>, 50 feet of hemp <Link to="/eq-misc/rope">rope</Link>, a <Link to="/eq-misc/hooded_lantern">hooded lantern</Link> with 5 flasks of <Link to="/eq-misc/oil">oil</Link>, two <Link to="/eq-misc/sack">sacks</Link>, two <Link to="/eq-misc/torches">torches</Link>, and four <Link to="/eq-misc/tindertwig">tindertwigs</Link>.</p>
<p>A deluxe dungeoneering kit contains two candles, chalk, a hammer and four pitons, 50 feet of silk rope, two sacks, three <Link to="/eq-misc/sunrod">sunrods</Link>, four tindertwigs, and an <Link to="/eq-misc/everburning_torch">everburning torch</Link>.</p>
</>};
const _duo_saw = {title: "Duo saw", jsx: <><h2 id="eq-misc-duo_saw-duo-saw">Duo saw</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 243</Link>  </p>
<Tabular format="misc" a="100" b="20" d="gear" />
<p>Sometimes referred to as a "misery whip," this long blade (between 4 and 12 feet) is lined with numerous metal teeth. Thick handholds at each end of the blade allow a Medium or larger creature to grip one end with both hands. When a creature pulls on a handle (a <strong className="hl">move action</strong>) with another creature on the opposite side ready to pull after, those wielders can use the duo saw to cut through an object at exceptional speeds. This maneuver deals 10 points of damage per round of sawing to an object, ignoring up to 5 points of hardness on any nonmetallic substance. These saws are typically employed in the felling of large trees.</p>
</>};
const _dusk_lantern = {hasJL:true,title: "Dusk lantern", jsx: <><div className="jumpList" id="eq-misc-dusk_lantern-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="eq-misc-dusk_lantern-waterproof-lantern">Waterproof Lantern</InnerLink></li></ul></div><h2 id="eq-misc-dusk_lantern-dusk-lantern">Dusk lantern</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 12</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" id="dusk" a="35" b="4" d="gear" />
<p>This specialized <Link to="/eq-misc/bullseye_lantern">bullseye lantern</Link> has a ruby lens that covers the original lens, providing a deep crimson hue to the lantern's light, allowing for more stealth when used in areas of darkness. This special lens can be set in place or removed as a <strong className="hl">swift action</strong>. While the ruby lens is in place, the lantern only provides <Link to="/rule/dim_light">dim light</Link> in a 60-foot cone.</p>
<p><Icons id="eq-misc-dusk_lantern-info-icons" wrapper="prefixIcon" list={["info"]} /> A dusk lantern's red light is imperceptible to creatures relying on darkvision as their sole form of sight.</p>
<h3 id="eq-misc-dusk_lantern-waterproof-lantern" data-hash-target>Waterproof Lantern</h3>
<Tabular format="misc" id="waterproof" a="40" b="4" d="gear" />
<p>Meant to shelter its flame from both water and wind, this lantern treats severe winds as strong winds, windstorms as severe winds, and hurricanes as windstorms for the purpose of determining whether they extinguish its flame. It holds enough air to burn underwater for 5 rounds before going dark.</p>
</>};
const _duskeye = {title: "Duskeye", jsx: <><h2 id="eq-misc-duskeye-duskeye">Duskeye</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 9</Link>  </p>
<Tabular format="misc" a="50" b="x" d="atool" />
<p><Icons id="eq-misc-duskeye-power-down-icons" wrapper="prefixIcon" list={["power","down"]} /> This liquid makes the eyes more receptive to light for 4 hours. The user gains low-light vision, but also suffers from <Link to="/umr/light_sensitivity">light sensitivity</Link> for the duration.</p>
<Tabular format="craftalch" a="16" />
</>};
const _dwarven_stout_mug = {title: "Dwarven stout (mug)", jsx: <><h2 id="eq-misc-dwarven_stout_mug-dwarven-stout-mug">Dwarven stout (mug)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.04" b="0.5" d="food" />
<p>More a family of beers than one single drink, dwarven stout is known by different names in human lands. Dwarven stouts are dark beers characterized by a slightly burnt flavor and a foamy head; they are said to be as filling as a meal. Most dwarven clans use a recipe unique to that clan, and family rivalries over the best brew may date back for hundreds of years.</p>
</>};
const _dwarven_trail_rations = {title: "Dwarven trail rations", jsx: <><h2 id="eq-misc-dwarven_trail_rations-dwarven-trail-rations">Dwarven trail rations</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>  </p>
<Tabular format="misc" a="2" b="1.5" d="food" />
<p>Dwarven trail rations consist of smoked sausages and salted meat, rounded out with hard biscuits and dried vegetables.</p>
<p><Icons id="eq-misc-dwarven_trail_rations-boost-icons" wrapper="prefixIcon" list={["boost"]} /> If you are a <Link to="/race/dwarf">dwarf</Link> who subsists on nothing but these rations for at least 1 week, you can hustle or make a forced march for an additional hour without ill effects, but cannot do both in the same day. This benefit lasts until you eat a meal other than the rations or go for a full day without eating a day's worth.</p>
</>};
const _ear_trumpet_common = {title: "Ear trumpet (common)", jsx: <><h2 id="eq-misc-ear_trumpet_common-ear-trumpet">Ear trumpet</h2>
<p><strong>Sources</strong> <Link to="/source/ranged_tactics_toolbox">Ranged Tactics Toolbox pg. 20</Link>  </p>
<Tabular format="misc" id="ear" a="25 gp (common), 100 gp (masterwork)" b="2 lbs. (common), 2 lbs. (masterwork)" c="x" d="gear" />
<p><Icons id="eq-misc-ear_trumpet_common-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This foot-long brass funnel amplifies sounds entering through the broad end for anyone listening at the narrow end. The listener gains a +2 circumstance bonus on sound-based <Link to="/skill/perception">Perception</Link> checks but must use one hand to hold the trumpet to the ear in order to gain the benefit. A masterwork ear trumpet's exquisite acoustic properties grant the listener a +4 circumstance bonus instead.</p>
<h2 id="eq-misc-ear_trumpet_common-ear-trumpet">Ear trumpet</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>  </p>
<Tabular format="misc" id="trumpet" a="5" b="2" d="gear" />
<p><Icons id="eq-misc-ear_trumpet_common-boost-icons" wrapper="prefixIcon" list={["boost"]} /> By holding this specially crafted ear trumpet to your ear and placing the other end against a door or wall, you reduce the DC penalty for listening through a door or wall by 5.</p>
</>};
const _earplugs = {title: "Earplugs", jsx: <><h2 id="eq-misc-earplugs-earplugs">Earplugs</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 181</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.03" b="x" d="gear" />
<p><Icons id="eq-misc-earplugs-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> Made of waxed cotton or cork, earplugs give you a +2 circumstance bonus on saves against effects that require hearing, but also cause a -5 penalty on hearing-based <Link to="/skill/perception">Perception</Link> checks.</p>
</>};
const _ectoplasmic_tracer = {title: "Ectoplasmic tracer", jsx: <><h2 id="eq-misc-ectoplasmic_tracer-ectoplasmic-tracer">Ectoplasmic tracer</h2>
<p><strong>Sources</strong> <Link to="/source/undead_slayers_handbook">Undead Slayer's Handbook pg. 13</Link>  </p>
<Tabular format="misc" a="100" b="7" d="atool" />
<p>This small canister has a hand pump, allowing it to forcefully eject the semi-ethereal green concoction held within.</p>
<p><Icons id="eq-misc-ectoplasmic_tracer-zap-icons" wrapper="prefixIcon" list={["zap"]} /> Spraying a creature with <em>ectoplasmic tracer</em> is a ranged touch attack with a range increment of 10 feet. A single canister holds enough <em>ectoplasmic tracer</em> to coat one Medium or smaller incorporeal creature.</p>
<p><Icons id="eq-misc-ectoplasmic_tracer-lower-icons" wrapper="prefixIcon" list={["lower"]} /> When coated with <em>ectoplasmic tracer,</em> an incorporeal creature leaves behind a trail of vibrant mucus that allows it to be tracked by mundane means. Calculate the <Link to="/skill/survival">Survival</Link> DC to track an incorporeal creature covered in <em>ectoplasmic tracer</em> as though you were following tracks left on soft ground.</p>
<p>Once discharged, <em>ectoplasmic tracer</em> dissolves after 1d4 days. <em>Ectoplasmic tracer</em> has no effect when sprayed on a corporeal creature.</p>
<Tabular format="craftalch" a="20" />
</>};
const _efficient_tent = {title: "Efficient tent", jsx: <><h2 id="eq-misc-efficient_tent-efficient-tent">Efficient tent</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 243</Link>  </p>
<Tabular format="misc" a="150" b="15" d="gear" />
<p>Made of specially treated animal hides and lightweight metal supports, this costly <Link to="/eq-misc/tent">tent</Link> is far lighter than its common cousins. An efficient tent holds two Medium creatures and takes 20 minutes to assemble.</p>
</>};
const _efreeti_cord = {title: "Efreeti cord", jsx: <><h2 id="eq-misc-efreeti_cord-efreeti-cord">Efreeti cord</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 236</Link>  </p>
<Tabular format="misc" id="cord" a="50" b="x" d="atool" />
<p>Originally discovered by dwarven alchemists working with adamantine dust, <em>efreeti cord</em> is a viscid length of string approximately 18 inches long and blue-gray in color. It can be purchased in greater lengths by multiplying the price for every 18 inches or fraction thereof.</p>
<p>Flexible and sticky, a length of <em>efreeti cord</em> can be carefully shaped into almost any pattern, draped upon an object, or wrapped around a fixture, and will stay in place until activated. Once activated (using an <em>efreeti switch</em>), <em>efreeti cord</em> rapidly heats up, and after 1 round becomes a white-hot <em>cord</em> of fire. In the first round, the <em>cord</em> deals 3d6 points of fire damage to an object. This damage ignores any <Link to="/rule/hardness">hardness</Link> less than 10, and is not halved for an object. The <em>cord</em> continues to burn for 2 additional rounds, dealing 2d6 points of fire damage the first additional round and 1d6 points the second.</p>
<Tabular format="craftalch" a="10" />
<h2 id="eq-misc-efreeti_cord-efreeti-switch">Efreeti switch</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 236</Link>  </p>
<Tabular format="misc" id="switch" a="25" b="x" d="atool" />
<p>An <em>efreeti switch</em> is the activation device for <em>efreeti cord;</em> it measures approximately 6 inches in length and is made of a supple, red-brown alchemical compound. It is not consumed when activating a length of <em>cord,</em> and it can be used with any length of <em>efreeti cord.</em> It's possible to key lengths of <em>efreeti cord</em> to a specific <em>switch;</em> however, this doubles the price of both the <em>efreeti cord</em> and the <em>switch.</em></p>
<Tabular format="craftalch" a="10" />
</>};
const _elemental_breath = {title: "Elemental breath", jsx: <><h2 id="eq-misc-elemental_breath-elemental-breath">Elemental breath</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 159</Link>  </p>
<Tabular format="misc" a="80" b="0.5" d="atool" />
<p><Icons id="eq-misc-elemental_breath-def-icons" wrapper="prefixIcon" list={["def"]} /> This vial at first seems to be empty, but when it's opened, a rush of wind issues forth from within. When <em>elemental breath</em> is inhaled (as drinking a potion) by an air-breathing creature, that creature does not need to breathe air for 10 rounds. A vial of <em>elemental breath</em> must be inhaled on the round it was opened to gain this effect. If it is not, the item is wasted.</p>
<Tabular format="craftalch" a="20" />
</>};
const _elemental_explorers_kit = {title: "Elemental explorer's kit", jsx: <><h2 id="eq-misc-elemental_explorers_kit-elemental-explorers-kit">Elemental explorer's kit</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 17</Link>  </p>
<Tabular format="misc" a="2700" b="8" d="kits" />
<p>This waterproof and flame-resistant case contains items useful to a spellcaster traveling the Elemental Planes, either intentionally or due to some mishap. The kit includes durable guides to each of the four Elemental Planes, describing a few common creatures and hazards found on each plane and pointing out major landmarks.</p>
<p><Icons id="eq-misc-elemental_explorers_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Each guide grants a +2 circumstance bonus on <Link to="/skill/knowledge_planes">Knowledge (planes)</Link> checks and <Link to="/skill/survival">Survival</Link> checks for its plane. This kit also contains 3 scrolls of <Link to="/spell/comprehend_languages">comprehend languages</Link>, 2 scrolls of <Link to="/spell/planar_adaptation">planar adaptation</Link>, and a scroll of <Link to="/spell/plane_shift">plane shift</Link> attuned to the Material Plane so the kit's owner can return home.</p>
<p>The price reflects a kit with divine scrolls; a kit containing arcane scrolls instead costs an additional 2,000 gp</p>
</>};
const _elemental_proofing = {title: "Elemental proofing", jsx: <><h2 id="eq-misc-elemental_proofing-elemental-proofing">Elemental proofing</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 26</Link>  </p>
<Tabular format="misc" a="100" b="1" d="atool" />
<p>This alchemical gel comes in a large vial with a brush built into the stopper. It's used to coat the surface of objects, protecting them from a specific type of energy damage.</p>
<p><Icons id="eq-misc-elemental_proofing-warning-icons" wrapper="prefixIcon" list={["warning"]} /> Though <em>elemental proofing</em> is not harmful to the objects it coats, it acts as a contact poison to living creatures. Touching <em>elemental proofing</em> directly causes 1d4 points of damage and 1d4 rounds of <Link to="/misc/sickness">sickness</Link> (a DC 14 Fortitude save negates the latter effect). Creatures immune to poison are likewise immune to the effects of contacting <em>elemental proofing</em> but gain no benefits from its application.</p>
<p>When applied to weapons or armor, <em>elemental proofing</em> confers <Link to="/umr/resistance">resistances</Link> to the coated object, but none to the wearer.</p>
<p><Icons id="eq-misc-elemental_proofing-def-icons" wrapper="prefixIcon" list={["def"]} /> Each vial of <em>elemental proofing</em> contains enough gel to coat one Large object, or two Medium or smaller objects. Once the applied gel dries, it absorbs 10 points of the specified type of elemental damage each round. <em>Elemental proofing</em> wears off after 24 hours, and multiple applications of the gel do not stack.</p>
<p>There are four different types of <em>elemental proofing: acid proofing</em> provides acid resistance 10, <em>flame proofing</em> provides fire resistance 10, <em>frost proofing</em> provides cold resistance 10, and <em>lightning proofing</em> provides electricity resistance 10.</p>
</>};
const _elephant = {title: "Elephant", jsx: <><h2 id="eq-misc-elephant-elephant">Elephant</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="1,000 gp" b="5 tons" c="x" d="pet" />
<p>These Huge animals are exceptionally strong and are quick learners. Some cultures train them for battle or labor. Most known <Link to="/monster/elephant">elephants</Link> come from savannas or vast rainforest regions. They eat so much that housing them outside of their native environment is expensive.</p>
</>};
const _elven_prosthetics = {title: "Elven Prosthetics", jsx: <><h2 id="eq-misc-elven_prosthetics-elven-prosthetics">Elven Prosthetics</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_from_the_fringe">Heroes from the Fringe pg. 22</Link>  </p>
<Tabular format="misc" a="250" b="1" d="cloth" />
<p>The canny <Link to="/race/half_elf">half-elf</Link> sometimes needs a little something extra to look like a full elf. Ear extensions make somewhat elongated half-elf ears look like sharp elf ears, and colored lenses make a half-elf's human-like eyes look like elven eyes.</p>
<p><Icons id="eq-misc-elven_prosthetics-boost-icons" wrapper="prefixIcon" list={["boost"]} /> These accessories give a half-elf a +6 circumstance bonus on <Link to="/skill/disguise">Disguise</Link> checks to resemble an elf and can be used only by a half-elf.</p>
</>};
const _elven_trail_rations = {title: "Elven trail rations", jsx: <><h2 id="eq-misc-elven_trail_rations-elven-trail-rations">Elven trail rations</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>  </p>
<Tabular format="misc" a="2" b="1" d="food" />
<p>Elves favor soft trail bread made of oats mixed with other grains, berries, and nuts and sweetened with honey. They supplement this trail bread with dried fruits and nuts.</p>
<p><Icons id="eq-misc-elven_trail_rations-boost-def-icons" wrapper="prefixIcon" list={["boost","def"]} /> If you are an <Link to="/race/elf">elf</Link> who subsists on nothing but these rations for at least 1 week, you receive a +2 bonus on checks and saves that benefit from the <Link to="/feat/endurance">Endurance</Link> feat. This benefit lasts until you eat a meal other than the rations or go for a full day without eating a day's worth.</p>
</>};
const _embalming_fluid = {title: "Embalming fluid", jsx: <><h2 id="eq-misc-embalming_fluid-embalming-fluid">Embalming fluid</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 103</Link>  </p>
<Tabular format="misc" a="50" b="10" d="atool" />
<p>This fluid is used to preserve corpses, whether for later dissection, taxidermy, necromancy, or magic such as <Link to="/spell/raise_dead">raise dead</Link>. <em>Embalming fluid</em> is technically a poison, and using it makes a corpse unpalatable to most animals and vermin, though corpse-eating undead don't mind the taste. Treating a corpse with <em>embalming fluid</em> takes 1 hour and a successful DC 25 <Link to="/skill/heal">Heal</Link> check. The embalmed corpse decays at half the normal rate (each day dead counts as half a day for the purpose of raise dead).</p>
<Tabular format="craftalch" a="25" />
</>};
const _ember_pot = {title: "Ember pot", jsx: <><h2 id="eq-misc-ember_pot-ember-pot">Ember pot</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_north">People of the North pg. 28</Link>  </p>
<Tabular format="misc" a="0.5" b="1" d="gear" />
<p>Roughly carved from porous stone that litters the base of the Tusk Mountains, these pots allow Kellid nomads to carry burning coals from one day's campsite to the next, so they can quickly start cook fires wherever they find themselves. Coals placed within an ember pot stay hot for 24 hours, and allow anyone to light a fire in normal conditions without needing to make a <Link to="/skill/survival">Survival</Link> check.</p>
</>};
const _emergency_interrogation_kit = {title: "Emergency interrogation kit", jsx: <><h2 id="eq-misc-emergency_interrogation_kit-emergency-interrogation-kit">Emergency interrogation kit</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 17</Link>  </p>
<Tabular format="misc" a="1665" b="3" d="tools" />
<p>This wooden box contains the tools to interrogate a captive with ease. The kit includes <Link to="/eq-misc/masterwork_manacles">masterwork manacles</Link> with an <Link to="/eq-misc/average_lock">average lock</Link>, a vial of <Link to="/eq-misc/gravelly_tonic">gravelly tonic</Link>, 2 <Link to="/magic-wondrous/elixir_of_truth">elixirs of truth</Link>, and a scroll of <Link to="/spell/detect_thoughts">detect thoughts</Link>. In case other methods fail, the kit also includes a scroll of <Link to="/spell/speak_with_dead">speak with dead</Link>.</p>
</>};
const _emissarys_sash = {title: "Emissary's sash", jsx: <><h2 id="eq-misc-emissarys_sash-emissarys-sash">Emissary's sash</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_elements">Blood of the Elements pg. 27</Link>  </p>
<Tabular format="misc" a="500" b="3" d="cloth" />
<p>Embroidered with sapphires, this blue sash stands out in stark contrast to the fiery tones of the City of Brass. Emissary's sashes mark contacts whose business necessitates visiting the Noble and Slave Quarters, but who cannot be trusted to roam the city unsupervised. Noble families assign slaves to follow sash-bearers through restricted areas and report on their activities.</p>
</>};
const _entertainers_kit = {title: "Entertainer's kit", jsx: <><h2 id="eq-misc-entertainers_kit-entertainers-kit">Entertainer's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>  </p>
<Tabular format="misc" a="0.5" b="3" d="kits" />
<p>This kit includes juggling balls, colored handkerchiefs, <Link to="/eq-misc/playing_cards">playing cards</Link>, clownish makeup, and other simple props for stage magicians and other street entertainers.</p>
</>};
const _entertainers_outfit = {title: "Entertainer's outfit", jsx: <><h2 id="eq-misc-entertainers_outfit-entertainers-outfit">Entertainer's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="3" b="4" d="cloth" />
<p>This set of flashy, perhaps even gaudy, clothes is meant for entertaining. Entertainer's outfits come in a wide range of styles, from scandalous to flattering to absurd. While the outfit looks whimsical, its practical design does nothing to inhibit your ability to tumble, dance, walk a tightrope, or run (if the audience turns ugly).</p>
<Message tearaway />
</>};
const _esquire_attache_case = {title: "Esquire attach&eacute; case", jsx: <><h2 id="eq-misc-esquire_attache_case-esquire-attach-case">Esquire attach&eacute; case</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 233</Link>  </p>
<Tabular format="misc" a="100" b="8" d="gear" />
<p>An esquire attach&eacute; case contains the materials and references for drafting agreements and treaties. Carried by ambassadors and diplomats, these kits hold masterwork writing implements, fine parchments, special inks, and references on the legal languages of specific nations or regions.</p>
<p><Icons id="eq-misc-esquire_attache_case-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When purchasing a kit, you must select a nation or region. An esquire attach&eacute; case grants you a +2 circumstance bonus when used to draft diplomatic and legal documents in the chosen nation or region. These are typically <Link to="/skill/profession">Profession</Link> (barrister) checks, but may include other checks related to creating documents, such as <Link to="/skill/knowledge_local">Knowledge (local)</Link>, <Link to="/skill/knowledge_nobility">Knowledge (nobility)</Link>, or <Link to="/skill/linguistics">Linguistics</Link>.</p>
</>};
const _essence_of_independence = {title: "Essence of independence", jsx: <><h2 id="eq-misc-essence_of_independence-essence-of-independence">Essence of independence</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 15</Link>  </p>
<Tabular format="misc" a="80" b="x" d="rem" />
<p>When ingested, this thin serum awakens your potential for independent action.</p>
<p><Icons id="eq-misc-essence_of_independence-def-icons" wrapper="prefixIcon" list={["def"]} /> If you are under the influence of a mind-affecting effect, you receive a new saving throw with a +4 alchemical bonus to break the effect (you can gain this benefit only once per day).</p>
<p><Icons id="eq-misc-essence_of_independence-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> If the serum is ingested by a bonded creature such as a familiar, animal companion, bonded mount, or homunculus, the creature ceases to be bound to its master's will for 10 minutes. It gains a +2 morale bonus on attack rolls, saving throws, skill checks, and ability checks, and becomes interested in finding its own way of doing things. Its attitude toward its master might change drastically during this time, depending on how the master has treated it in the past. As soon as the duration of this effect ends, the creature becomes bound to its master's will again.</p>
<Tabular format="spontalch" a="lunary8/gold10/wine22" b="sublimation" c="25" d="1 day" f="retort" g="remedy" />
</>};
const _everburning_torch = {title: "Everburning torch", jsx: <><h2 id="eq-misc-everburning_torch-everburning-torch">Everburning torch</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="110" b="1" d="gear" />
<p>This otherwise normal torch has a <Link to="/spell/continual_flame">continual flame</Link> spell cast on it. This causes it to shed light like an ordinary <Link to="/eq-misc/torch">torch</Link>, but it does not emit heat or deal fire damage if used as a weapon.</p>
</>};
const _executioners_outfit = {title: "Executioner's outfit", jsx: <><h2 id="eq-misc-executioners_outfit-executioners-outfit">Executioner's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 20</Link>  </p>
<Tabular format="misc" a="5" b="8" d="cloth" />
<p>Typically worn by jailers or executioners, this outfit includes a black woolen shirt, a tunic, pants, a belt, sturdy boots, a balaclava or hood, and a great cloak. This outfit is generally too intimidating and macabre to be worn in polite company. Some executioner's outfits prominently bear the symbol of the government or lawenforcing institution the wearer serves, while others are left ragged and stained to appear all the more threatening.</p>
<Message tearaway />
</>};
const _exemplar_weapon_salve = {title: "Exemplar weapon salve", jsx: <><h2 id="eq-misc-exemplar_weapon_salve-exemplar-weapon-salve">Exemplar weapon salve</h2>
<p><strong>Sources</strong> <Link to="/source/melee_tactics_toolbox">Melee Tactics Toolbox pg. 20</Link>  </p>
<Tabular format="misc" a="350" b="1" d="atool" />
<p>This alchemical salve strengthens the material of a weapon, improves its balance, gives it greater flexibility without sacrificing resilience, and enhances its ability to hold an edge or point and survive an impact.</p>
<p><Icons id="eq-misc-exemplar_weapon_salve-boost-icons" wrapper="prefixIcon" list={["boost"]} /> An application turns a typical nonmagical melee weapon into a <Link to="/rule/masterwork_weapons">masterwork weapon</Link>. A double weapon requires 2 doses of <em>exemplar weapon salve,</em> and 50 arrows, bolts, or similar ammunition can be enhanced by a single application.</p>
</>};
const _exorcism_kit = {title: "Exorcism kit", jsx: <><h2 id="eq-misc-exorcism_kit-exorcism-kit">Exorcism kit</h2>
<p><strong>Sources</strong> <Link to="/source/demon_hunters_handbook">Demon Hunter's Handbook pg. 7</Link>  </p>
<Tabular format="misc" a="950" b="44" d="kits" />
<p>This reinforced wooden box bears the <Link to="/eq-misc/holy_symbol">symbol</Link> of a specific good-aligned deity, which the buyer may stipulate at the time of purchase. The kit contains 1 dose of <Link to="/magic-wondrous/abjurant_salt">abjurant salt</Link>, which is used to create good-aligned barriers; 3 vials of <Link to="/eq-weapon/holy_water">holy water</Link>, which can be used against undead creatures or evil outsiders; and a pouch of silver dust worth 25 gp, which is a material component of the spell <Link to="/spell/consecrate">consecrate</Link>. An exorcism kit also counts as an altar for the purposes of determining bonuses and penalties for the spell <em>consecrate.</em></p>
</>};
const _explorers_emulsion = {title: "Explorer's emulsion", jsx: <><h2 id="eq-misc-explorers_emulsion-explorers-emulsion">Explorer's emulsion</h2>
<p><strong>Sources</strong> <Link to="/source/potions_and_poisons">Potions and Poisons pg. 22</Link>  </p>
<Tabular format="misc" a="150" b="x" d="tinc" />
<p>This tincture contains powdered plant roots and comes in <Link to="/rule/cold">cold-weather</Link> and <Link to="/rule/hot">hot-weather</Link> varieties.</p>
<p><Icons id="eq-misc-explorers_emulsion-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> For 6 hours after drinking the tincture, you gain a +5 alchemical bonus on Fortitude saving throws to resist the effects of the chosen temperature. The tincture interferes with blood flow, causing you to take a -2 penalty on all other Fortitude saving throws for the same duration.</p>
<Tabular format="craftalch" a="20" />
</>};
const _explorers_outfit = {title: "Explorer's outfit", jsx: <><h2 id="eq-misc-explorers_outfit-explorers-outfit">Explorer's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="10" b="8" d="cloth" />
<p>This set of clothes is for someone who never knows what to expect. It includes sturdy boots, leather breeches or a skirt, a belt, a shirt (perhaps with a vest or jacket), gloves, and a cloak. Rather than a leather skirt, a leather overtunic may be worn over a cloth skirt. The clothes have plenty of pockets (especially the cloak). The outfit also includes any extra accessories you might need, such as a scarf or a wide-brimmed hat.</p>
<Message tearaway />
</>};
const _eye_drops_of_the_unseen_master = {title: "Eye drops of the unseen master", jsx: <><h2 id="eq-misc-eye_drops_of_the_unseen_master-eye-drops-of-the-unseen-master">Eye drops of the unseen master</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 15</Link>  </p>
<Tabular format="misc" a="150" b="x" d="rem" />
<p>This bright pink liquid can be added to the eyes of a willing <Link to="/monster/homunculus">homunculus</Link> as a <strong className="hl">standard action</strong>.</p>
<p><Icons id="eq-misc-eye_drops_of_the_unseen_master-power-boost-icons" wrapper="prefixIcon" list={["power","boost"]} /> If you are the homunculus's master, you gain the ability to see through the homunculus's eyes by closing yours and concentrating, and the homunculus can see through yours in the same fashion. The eye drops also extend the range of the homunculus's telepathic link to 1 mile. The effects of the eye drops fade after 1 day.</p>
<Tabular format="spontalch" a="lunary20/sp20/wine80" b="distillation" c="25" d="1 day" f="retort" g="remedy" />
</>};
const _eye_patch = {title: "Eye patch", jsx: <><h2 id="eq-misc-eye_patch-eye-patch">Eye patch</h2>
<p><strong>Sources</strong> <Link to="/source/pirates_of_the_inner_sea">Pirates of the Inner Sea pg. 21</Link>  </p>
<Tabular format="misc" a="0.1" b="x" d="gear" />
<p>An eye patch covers one eye and ties around the head. Pirates usually wear eye patches to cover injured or blind eyes, but some wear eye patches to look more intimidating, or to keep one eye covered and thus retain their night vision when transitioning from the relative darkness belowdecks to the sunlight above.</p>
</>};
const _eyeglasses = {title: "Eyeglasses", jsx: <><h2 id="eq-misc-eyeglasses-eyeglasses">Eyeglasses</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="5" b="x" d="tools" />
<p>Also known as spectacles, eyeglasses compensate for poor vision or magnify small details.</p>
</>};
const _fairy_cap = {title: "Fairy Cap", jsx: <><h2 id="eq-misc-fairy_cap-fairy-cap">Fairy Cap</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 153</Link>  </p>
<Tabular format="misc" a="250" b="x" d="herb" e="20" f="1 dose" g="anywhere near ley lines" h={<>A <em>fairy cap</em> must be gently simmered (not boiled) in a mixture of water and other natural ingredients for 1 hour; this requires a successful DC 20 <Link to="/skill/craft">Craft</Link> (alchemy) check. At the end of this preparation time, the yellow spots' color changes to bright orange or dark brown - there's a 50% chance of either development.</>} i={<><Icons id="eq-misc-fairy_cap-warning-magic-icons" wrapper="prefixIcon" list={["warning","magic"]} /> When eaten without proper preparation, a <em>fairy cap</em> is mildly poisonous (see below), but when properly prepared, it takes on a notunpleasant tangy flavor. The final color of a properly prepared <em>fairy cap's</em> spots determines its effect when consumed. A <em>cap</em> with orange spots causes a Large or smaller creature to grow one size category, while one with brown spots causes the eater to shrink one size category. These effects function as per <Link to="/spell/enlarge_person">enlarge person</Link> or <Link to="/spell/reduce_person">reduce person</Link>, except they can affect any Large or smaller living creature; the effects persist for 10 minutes in either case. Whether or not it is prepared, a <em>fairy cap</em> is quite chewy, and eating it is a <strong className="hl">full-round action</strong>.</>} />
<AffInfo type="Ingested" save="Fort 13" freq="1/minute for 6 minutes" onset="1 minute" eff={<><Link to="/misc/nauseated">nauseated</Link> for 1 minute</>} cure1 icon="p">Fairy Cap</AffInfo>
<p>This toadstool's pale-gray cap is stippled with yellow spots. Its presence often indicates ley lines or fey bowers nearby.</p>
</>};
const _fake_footprint_shoes = {title: "Fake footprint shoes", jsx: <><h2 id="eq-misc-fake_footprint_shoes-fake-footprint-shoes">Fake footprint shoes</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>  </p>
<Tabular format="misc" a="5" b="2" d="gear" />
<p>These oversized shoes are worn over normal footwear. They create footprints or bootprints that look like those left by another creature. Each pair creates a specific type of footprint, such as tiger, orc, goblin, or ogre.</p>
<p><Icons id="eq-misc-fake_footprint_shoes-def-icons" wrapper="prefixIcon" list={["def"]} /> When walking with these shoes, you may make a <Link to="/skill/survival">Survival</Link> check; the check result is the Survival DC for anyone trying to determine whether the tracks are what they appear to be.</p>
</>};
const _falcon = {title: "Falcon", jsx: <><h2 id="eq-misc-falcon-falcon">Falcon</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="40" b="2" d="pet" />
<p>This Tiny, long-winged hawk is a popular hunting bird among many aristocracies. Falcons are technically a subset of hawks but are considered more "noble" in many cultures. Ownership of these birds is denied to commoners in many nations with hierarchical monarchies.</p>
</>};
const _falconry_gauntlet = {title: "Falconry gauntlet", jsx: <><h2 id="eq-misc-falconry_gauntlet-falconry-gauntlet">Falconry gauntlet</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="10" b="1" d="animgear" />
<p>This gauntlet, made from layers of thick leather, is worn on a falconer's off hand to give a falcon a place to stand before and after the hunt. The gauntlet also has a tassel and a ring to attach to a falcon's tether.</p>
</>};
const _false_ectoplasm = {title: "False ectoplasm", jsx: <><h2 id="eq-misc-false_ectoplasm-false-ectoplasm">False ectoplasm</h2>
<p><strong>Sources</strong> <Link to="/source/haunted_heroes_handbook">Haunted Heroes Handbook pg. 11</Link>  </p>
<Tabular format="misc" a="2" b="2" d="bm" />
<p><Icons id="eq-misc-false_ectoplasm-power-icons" wrapper="prefixIcon" list={["power"]} /> Once exposed to air, this greenish alchemical sludge quickly takes on a faint glow. This glow provides dim <Link to="/rule/illumination">illumination</Link> in the area immediately surrounding the fist-sized lump of <em>false ectoplasm.</em> This glow-in-the-dark effect lasts for 1 hour before the substance begins to decompose into a brownish goo.</p>
<p>A successful DC 20 <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> check allows a user to open a vial of <em>false ectoplasm</em> and deposit it on an adjacent surface as a <strong className="hl">move action</strong>; a successful opposed <Link to="/skill/perception">Perception</Link> check is enough to notice this trickery.</p>
</>};
const _false_manacles = {title: "False manacles", jsx: <><h2 id="eq-misc-false_manacles-false-manacles">False manacles</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="65" b="2" d="gear" />
<p>These manacles are nearly indistinguishable from standard <Link to="/eq-misc/manacles">manacles</Link> upon inspection (<Link to="/skill/perception">Perception</Link> DC 25). A wearer who knows the location of the secret catch can open them as a <strong className="hl">standard action</strong>; otherwise they act like masterwork manacles. Some appear to be of common quality, though false manacles are always masterwork.</p>
</>};
const _false_teeth_clockwork = {title: "False teeth (clockwork)", jsx: <><h2 id="eq-misc-false_teeth_clockwork-false-teeth">False teeth</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 13</Link>  </p>
<Tabular format="misc" a="100 gp (clockwork), 5 gp (common), 50 gp (masterwork)" b="&frac12; lb. (clockwork), &mdash; (common), &mdash; (masterwork)" c="x" d="gear" />
<p>These prosthetics are used as a replacement for lost or missing teeth. False teeth fashioned from wood or animal teeth are more common, while masterwork varieties are sculpted from bone or porcelain.</p>
<p>Clockwork false teeth are novelties with mechanisms allowing the teeth to clatter and move on their own. Winding the clockworks is a <strong className="hl">move action</strong>, and the teeth move forward over flat surfaces at a rate of 5 feet per round for 10 rounds after one winding.</p>
</>};
const _false_bottomed_chest = {title: "False-bottomed chest", jsx: <><h2 id="eq-misc-false_bottomed_chest-false-bottomed-chest">False-bottomed chest</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="52" b="25" d="gear" />
<p>These chests are typically used by smugglers transporting contraband or those with treasures they would prefer to keep hidden. The secret compartment in this chest is approximately 1 inch deep. Different styles open from the inside, from the underside, or through the back. Detecting the compartment requires a DC 20 <Link to="/skill/perception">Perception</Link> check.</p>
</>};
const _false_bottomed_cup = {title: "False-bottomed cup", jsx: <><h2 id="eq-misc-false_bottomed_cup-false-bottomed-cup">False-bottomed cup</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="1" b="x" d="gear" />
<p>The tiny compartment in the thick bottom of this cup is an excellent place to store a small item or substance. The most insidious are designed with a weighted catch that opens when the cup is tilted back, releasing the hidden substance into the contents of the cup. Spotting the secret compartment in an empty cup requires a DC 15 <Link to="/skill/perception">Perception</Link> check.</p>
</>};
const _false_bottomed_scabbard = {title: "False-bottomed scabbard", jsx: <><h2 id="eq-misc-false_bottomed_scabbard-false-bottomed-scabbard">False-bottomed scabbard</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="45" b="1" d="gear" />
<p>The space at the bottom of this sword scabbard is just large enough to hold a potion flask. Some are accessed from the outside; others open on the inside with a secret catch at the top end. Finding the secret compartment requires a DC 25 <Link to="/skill/perception">Perception</Link> check, or DC 20 if you can compare the sword's length to that of the scabbard.</p>
</>};
const _false_bottomed_wagon = {title: "False-bottomed wagon", jsx: <><h2 id="eq-misc-false_bottomed_wagon-false-bottomed-wagon">False-bottomed wagon</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_streets">Heroes of the Streets pg. 12</Link>  </p>
<Tabular format="misc" a="375" b="400" d="gear" />
<p>This <Link to="/eq-misc/wagon">wagon</Link> has a hollow below its apparent bottom. The hollow is 6 inches deep and has a capacity of 75 cubic feet. The hollow can be noticed during a search of the wagon with a successful DC 20 <Link to="/skill/perception">Perception</Link> check. The wagon otherwise resembles a normal medium wagon.</p>
</>};
const _falsehood_fizz = {title: "Falsehood fizz", jsx: <><h2 id="eq-misc-falsehood_fizz-falsehood-fizz">Falsehood fizz</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 236</Link>  </p>
<Tabular format="misc" a="190" b="x" d="atool" />
<p><Icons id="eq-misc-falsehood_fizz-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When imbibed, this cloudy, pink liquid grants you 1d4 uses of <Link to="/misc/alchemical_inspiration">alchemical inspiration</Link> that can be used only on <Link to="/skill/bluff">Bluff</Link> checks to lie or to deliver secret messages. Additionally, you can spend two uses of <em>alchemical inspiration</em> to gain inspiration on a saving throw against truth-detecting or truth-forcing magic (such as <Link to="/spell/discern_lies">discern lies</Link> or <Link to="/spell/zone_of_truth">zone of truth</Link>).</p>
<p><Icons id="eq-misc-falsehood_fizz-down-icons" wrapper="prefixIcon" list={["down"]} /> The benefits of <em>falsehood fizz</em> last for 1 hour. During this time, you must roll <Link to="/skill/sense_motive">Sense Motive</Link> checks twice and take the worse result.</p>
<Tabular format="craftalch" a="15" />
</>};
const _familiar_satchel = {title: "Familiar satchel", jsx: <><h2 id="eq-misc-familiar_satchel-familiar-satchel">Familiar satchel</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 56</Link>  </p>
<Tabular format="misc" a="25" b="6" d="gear" />
<p>This armored case provides total <Link to="/rule/cover">cover</Link> to any Tiny or smaller creature contained within it. It includes air holes (which can be plugged with cork stoppers if you need to go underwater) and two receptacles for food and water.</p>
</>};
const _fangfile = {title: "Fangfile", jsx: <><h2 id="eq-misc-fangfile-fangfile">Fangfile</h2>
<p><strong>Sources</strong> <Link to="/source/goblins_of_golarion">Goblins of Golarion pg. 12</Link>  </p>
<Tabular format="misc" a="3" b="2" d="gear" />
<p>This narrow metal file is used by goblins to sharpen their teeth. The file ends in a pointed spike in case tooth-sharpening is interrupted by combat - a <em>fangfile</em> can function as a <Link to="/eq-weapon/punching_dagger">punching dagger</Link> when used in combat.</p>
</>};
const _fashionable_accessories = {title: "Fashionable accessories", jsx: <><h2 id="eq-misc-fashionable_accessories-fashionable-accessories">Fashionable accessories</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_streets">Heroes of the Streets pg. 13</Link>  </p>
<Tabular format="misc" a="20" b="5" d="cloth" />
<p>These accessories allow a courtier's, entertainer's, or noble's outfit to match the height of style in a particular city for 2d4 months.</p>
<p><Icons id="eq-misc-fashionable_accessories-boost-icons" wrapper="prefixIcon" list={["boost"]} /> You gain a +2 circumstance bonus on <Link to="/skill/diplomacy">Diplomacy</Link> checks to make requests of denizens of that city while wearing the accessories and an appropriate outfit. The bonus also applies on <Link to="/skill/bluff">Bluff</Link> and <Link to="/skill/disguise">Disguise</Link> checks to convince others that you hail from that city.</p>
</>};
const _fear_killer_concoction = {title: "Fear-killer concoction", jsx: <><h2 id="eq-misc-fear_killer_concoction-fear-killer-concoction">Fear-killer concoction</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 27</Link>  </p>
<Tabular format="misc" a="50" b="x" d="conc" />
<p><Icons id="eq-misc-fear_killer_concoction-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> A favorite of Ustalavic alchemists, this pale sludge hampers your fear response, granting a +2 alchemical bonus on your saves against fear effects. The concoction's necrotic components dull healing, however, causing you to regain 2 fewer hit points from healing effects (to a minimum of 1 point of healing per effect).</p>
</>};
const _feed_per_day = {title: "Feed (per day)", jsx: <><h2 id="eq-misc-feed_per_day-feed-per-day">Feed (per day)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="0.05" b="10" d="animgear" />
<p>Horses, donkeys, mules, and ponies can graze in some regions to sustain themselves, but feed provides more reliable nourishment. Riding dogs and other carnivores can be fed meat for the same cost. Except for horses, other Large creatures need to eat twice the feed of other animals each day. Huge creatures need four times the feed.</p>
</>};
const _fellowship_film = {title: "Fellowship film", jsx: <><h2 id="eq-misc-fellowship_film-fellowship-film">Fellowship film</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 236</Link>  </p>
<Tabular format="misc" a="190" b="x" d="atool" />
<p><Icons id="eq-misc-fellowship_film-boost-down-icons" wrapper="prefixIcon" list={["boost","down"]} /> By eating this thin sheet of glossy gelatin, you gain 1d4 uses of <Link to="/misc/alchemical_inspiration">alchemical inspiration</Link> that can be used only on <Link to="/skill/diplomacy">Diplomacy</Link> checks. The benefits of fellowship film last for 1 hour, during which you must roll all <Link to="/skill/intimidate">Intimidate</Link> checks twice and take the worse result.</p>
<Tabular format="craftalch" a="15" />
</>};
const _fervor_juice = {title: "Fervor juice", jsx: <><h2 id="eq-misc-fervor_juice-fervor-juice">Fervor juice</h2>
<p><strong>Sources</strong> <Link to="/source/monster_codex">Monster Codex pg. 117</Link>  </p>
<Tabular format="misc" a="50" b="x" d="atool" />
<p><Icons id="eq-misc-fervor_juice-power-icons" wrapper="prefixIcon" list={["power"]} /> This foul-tasting alchemical concoction grants those that imbibe it ferocity for a short period of time. This functions as the <Link to="/umr/ferocity">universal monster rule of the same name</Link>, and lasts for 1 hour from the time you ingest the solution.</p>
<Tabular format="craftalch" a="20" />
</>};
const _monster_mask = {title: "Monster mask", jsx: <><h2 id="eq-misc-monster_mask-monster-mask">Monster mask</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>  </p>
<Tabular format="misc" a="5-10 gp" b="1 lb." c="x" d="cloth" />
<p>This articulated mask resembles a specific type of humanoid monster, such as a bugbear, goblin, orc, or hobgoblin. The mouth opens and closes when you move your jaw and its skin is actually carefully-painted cloth. Though such masks are usually intended for theater performances where an actor plays the role of a monster, adventurers have been known to use them to help blend in with monsters of the appropriate type.</p>
<p><Icons id="eq-misc-monster_mask-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The mask negates the -2 <Link to="/skill/disguise">Disguise</Link> DC for disguising yourself as a different race, but only at a distance of at least 20 feet or when you have <Link to="/rule/concealment">concealment</Link>; closer than this distance or in clearer circumstances, the mask is obviously a false representation. It only covers your face and is normally worn with a wig or helmet to disguise or cover the rest of your head.</p>
<p>Each mask is most suitable for a wearer of a particular size, though some size and monster combinations are less believable than others (a Small creature in an orc mask may be able to pass as an orc child, but a Medium creature in a goblin mask at best looks like a deformed hobgoblin).</p>
</>};
const _moonrod = {title: "Moonrod", jsx: <><h2 id="eq-misc-moonrod-moonrod">Moonrod</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 37</Link>  </p>
<Tabular format="misc" a="10" b="1" d="atool" />
<p><Icons id="eq-misc-moonrod-power-icons" wrapper="prefixIcon" list={["power"]} /> This 1-foot-long, silver-tipped tin rod glows dimly when struck as a <strong className="hl">standard action</strong>. It sheds dim light in a 30-foot radius. However, the light given off by a moonrod is particularly easily to perceive for creatures with low-light vision. For such creatures, a moonrod increases the <Link to="/rule/light_level">light level</Link> by one step (to a maximum of normal) for a 60-foot radius. It glows for 6 hours, after which the silver tip is burned out and worthless.</p>
<Tabular format="craftalch" a="25" />
</>};
const _mug_tankard = {title: "Mug/tankard", jsx: <><h2 id="eq-misc-mug_tankard-mugtankard">Mug/tankard</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="0.02" b="1" d="gear" />
<p>Whether it is a simple pottery cup or an elaborate drinking stein with a handle and decorative lid that flips up, this cup may be used to hold any sort of beverage. Tankards are commonly made out of clay or tin.</p>
</>};
const _muscle_grout = {title: "Muscle grout", jsx: <><h2 id="eq-misc-muscle_grout-muscle-grout">Muscle grout</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_darklands">Heroes of the Darklands pg. 28</Link>  </p>
<Tabular format="misc" a="100" b="1" d="rem" />
<p>A gritty salve with an earthy odor, <em>muscle grout</em> is frequently sold in areas where <Link to="/monster/giant_spider">giant spiders</Link> or <Link to="/monster/roper">ropers</Link> haunt local trade routes.</p>
<p><Icons id="eq-misc-muscle_grout-def-icons" wrapper="prefixIcon" list={["def"]} /> When massaged into the muscles as a <strong className="hl">full-round action</strong>, this ointment provides a +2 alchemical bonus on saving throws to resist nonmagical effects that cause <Link to="/rule/strength_damage">Strength damage</Link>. Any Strength damage you take manifests gradually as the salve slows muscle decay; anytime you take Strength damage, you take only 1 point per round until the full amount of damage is dealt. Additional Strength damage adds to the total, but is dealt only at a maximum rate of 1 point per round, as long as the <em>grout</em> is active.</p>
<p>A dose of <em>muscle grout</em> lasts for 10 minutes. One dose of <em>muscle grout</em> is sufficient for a Medium or smaller creature; Large creatures require 2 doses, Huge creatures require 4 doses, and so on.</p>
</>};
const _musical_instrument_common = {hasJL:true,title: "Musical instrument (common)", jsx: <><div className="jumpList" id="eq-misc-musical_instrument_common-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="eq-misc-musical_instrument_common-masterwork-musical-instrument">Masterwork Musical Instrument</InnerLink></li></ul></div><h2 id="eq-misc-musical_instrument_common-musical-instrument">Musical instrument</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 77</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" id="music" a="5" b="3" d="tools" />
<p>If you want to perform using a <Link to="/skill/perform">Perform</Link> skill associated with a musical instrument (keyboard, percussion, string, or wind), you must have an appropriate musical instrument; otherwise you can't use the skill. The listed cost and weight is for a typical small instrument you could carry by hand, such as a drum, lyre, bell, harp, or flute; larger instruments such as a cello or piano are of course larger and more expensive.</p>
<h3 id="eq-misc-musical_instrument_common-masterwork-musical-instrument" data-hash-target>Masterwork Musical Instrument</h3>
<Tabular format="misc" id="masterwork" a="100" b="3" d="tools" />
<p><Icons id="eq-misc-musical_instrument_common-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This high-quality instrument grants a +2 circumstance bonus on Perform checks made to perform with the instrument.</p>
</>};
const _musk_kit = {title: "Musk kit", jsx: <><h2 id="eq-misc-musk_kit-musk-kit">Musk kit</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 205</Link>  </p>
<Tabular format="misc" a="25" b="1" d="tools" />
<p>A musk kit consists of a dozen vials of concentrated fluids, prepared animal glands, and plant compounds. You can use the distinctly scented musks to mark possessions, locations, and trails which can then be identified or followed by <Link to="/umr/scent">scent</Link>. Some hunters dip their arrows or other weapons in the musk in order to use them to mark and track injured prey.</p>
<p>Alternatively, you can use up four vials from the musk kit at once to attract 2d6 Tiny animals to the location you marked with musk. The animals arrive in approximately 1 hour, and the group consists of those animals most common to the immediate area.</p>
</>};
const _mwangi_coffee_cup = {title: "Mwangi coffee (cup)", jsx: <><h2 id="eq-misc-mwangi_coffee_cup-mwangi-coffee">Mwangi coffee</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="3 cp/cup" b="&frac12; lb." c="x" d="food" />
<p>Coffee brewed "Mwangi style" has a wine-like acid taste that is too strong for a novice palate.</p>
</>};
const _mystic_guide_package = {title: "Mystic guide package", jsx: <><h2 id="eq-misc-mystic_guide_package-mystic-guide-package">Mystic guide package</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 5</Link>  </p>
<Tabular format="misc" a="1000" b="67" d="kits" />
<p>This equipment package is designed to provide the most aid to divine casters, such as clerics, druids, oracles, and inquisitors, who prefer to help their companions from behind the front lines of a fight.</p>
<Block size="simple" hl>
<Row><Cell>Armor</Cell><Cell><Link to="/eq-armor/leather_armor">Leather armor</Link>, <Link to="/eq-armor/light_wooden_shield">light wooden shield</Link>.</Cell></Row>
<Row><Cell>Weapons</Cell><Cell><Link to="/eq-weapon/shortspear">Shortspear</Link>, <Link to="/eq-weapon/sling">sling</Link> with 10 <Link to="/eq-weapon/sling_bullets">bullets</Link>.</Cell></Row>
<Row><Cell>Combat Gear</Cell><Cell><Link to="/eq-misc/antitoxin">Antitoxin</Link>, bead of blessing (as a <Link to="/magic-wondrous/lesser_strand_of_prayer_beads">lesser strand of prayer beads</Link> without the bead of healing), <Link to="/eq-weapon/holy_water">holy water</Link> (2), scrolls of <Link to="/spell/cure_light_wounds">cure light wounds</Link> (2), scroll of <Link to="/spell/endure_elements">endure elements</Link>.</Cell></Row>
<Row><Cell>Other Gear</Cell><Cell><Link to="/eq-misc/backpack">Backpack</Link>, <Link to="/eq-misc/bedroll">bedroll</Link>, <Link to="/eq-misc/belt_pouch">belt pouch</Link>, <Link to="/eq-misc/candles">candles</Link> (5), <Link to="/eq-misc/chalk">chalk</Link> (5 pieces), <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, <Link to="/eq-misc/healers_kit">healer's kit</Link>, <Link to="/eq-misc/holy_symbol_silver">holy symbol (silver)</Link>, <Link to="/magic-wondrous/ioun_torch">ioun torch</Link>, <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/mirror">mirror</Link>, <Link to="/eq-misc/sack">sack</Link>, <Link to="/eq-misc/shovel">shovel</Link>, <Link to="/eq-misc/silk_rope">silk rope</Link> (50 ft.), <Link to="/eq-misc/smelling_salts">smelling salts</Link>, <Link to="/eq-misc/soap">soap</Link>, <Link to="/eq-misc/spell_component_pouch">spell component pouch</Link>, <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), <Link to="/eq-misc/waterskin">waterskin</Link>, 4 sp.</Cell></Row>
<Row><Cell>Total Weight</Cell><Cell>67 lbs. (39.25 lbs. for a Small character).</Cell></Row></Block>
</>};
const _nature_climbing_harness = {title: "Nature climbing harness", jsx: <><h2 id="eq-misc-nature_climbing_harness-nature-climbing-harness">Nature climbing harness</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 244</Link>  </p>
<Tabular format="misc" a="60" b="4" d="tools" />
<p>A <em>nature climbing harness</em> is a series of buckles, straps, and trusses that can be worn over clothing or light armor.</p>
<p><Icons id="eq-misc-nature_climbing_harness-power-def-down-icons" wrapper="prefixIcon" list={["power","def","down"]} /> As a <strong className="hl">standard action</strong>, you can secure yourself in place on a vertical surface so that both your hands are free. You can remain in this position without needing to attempt additional <Link to="/skill/climb">Climb</Link> checks, and you don't lose your Dexterity bonus to your AC as long as you remain anchored. As long as you are anchored in this way, you cannot move, but you gain a +5 circumstance bonus on Climb checks to avoid falling whenever you take damage. You can release yourself to start moving again as a <strong className="hl">move action</strong>.</p>
</>};
const _nautical_chart = {title: "Nautical chart", jsx: <><h2 id="eq-misc-nautical_chart-nautical-chart">Nautical chart</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 13</Link>, <Link to="/source/pirates_of_the_inner_sea">Pirates of the Inner Sea pg. 21</Link>  </p>
<Tabular format="misc" a="25" b="x" d="gear" />
<p><Icons id="eq-misc-nautical_chart-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Nautical charts map waterways, showing the depth of water and height of coastlines, as well as currents, harbors, navigational hazards, reefs, and tides. A nautical chart grants a +4 circumstance bonus on <Link to="/skill/profession">Profession</Link> (sailor) checks to navigate in the area detailed by the chart.</p>
</>};
const _neck_guard = {title: "Neck guard", jsx: <><h2 id="eq-misc-neck_guard-neck-guard">Neck guard</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 99</Link>  </p>
<Tabular format="misc" a="10" b="0.25" d="cloth" />
<p>Made from hardened leather reinforced with a band of metal, this collar protects the wearer against <Link to="/template/vampire">vampire</Link> bites when worn around the throat.</p>
<p><Icons id="eq-misc-neck_guard-def-icons" wrapper="prefixIcon" list={["def"]} /> It provides a +1 armor bonus to AC against vampire bites or similar attacks that specifically target the wearer's throat. Unlike most armor bonuses, the neck guard's +1 bonus stacks with the armor bonus of light or medium armor, but it provides no additional bonus when worn with heavy armor.</p>
</>};
const _necrobane_formaldehyde = {title: "Necrobane formaldehyde", jsx: <><h2 id="eq-misc-necrobane_formaldehyde-necrobane-formaldehyde">Necrobane formaldehyde</h2>
<p><strong>Sources</strong> <Link to="/source/undead_slayers_handbook">Undead Slayer's Handbook pg. 11</Link>  </p>
<Tabular format="misc" a="60" b="3" d="atool" />
<p>This form of the common embalming agent comes in a glass beaker with a thick rubber stopper, and is employed in regions such as Ustalav, where alchemy is prized as a viable defense against the depredations of necromancers. When introduced into a dead body, <em>necrobane formaldehyde</em> slows the process of decay, keeping the corpse from stinking and rotting for 1d6 days after death. Treating a body with <em>necrobane formaldehyde</em> takes 1 hour and requires a successful DC 25 <Link to="/skill/heal">Heal</Link> check.</p>
<p><Icons id="eq-misc-necrobane_formaldehyde-lower-icons" wrapper="prefixIcon" list={["lower"]} /> A corpse injected with <em>necrobane formaldehyde</em> is more difficult to resurrect as an undead creature for 1d6 days after injection. Anyone attempting to seed unlife in a corpse treated in this substance must succeed at a DC 14 caster level check to complete the process or the spell fails and its components are wasted. This is also the case for creatures that ingest <em>necrobane formaldehyde</em> and subsequently die before the effect's duration has expired.</p>
<p><Icons id="eq-misc-necrobane_formaldehyde-lower-icons" wrapper="prefixIcon" list={["lower"]} /> If an undead creature ingests <em>necrobane formaldehyde</em> (perhaps by eating part of an embalmed corpse), the undead creature becomes <Link to="/misc/fatigued">fatigued</Link> for 2d6 rounds.</p>
<p><Icons id="eq-misc-necrobane_formaldehyde-down-icons" wrapper="prefixIcon" list={["down"]} /> When ingested by a living creature, <em>necrobane formaldehyde</em> <Link to="/misc/nauseated">nauseates</Link> the imbiber for 1d6 rounds and deals 1d4 points of <Link to="/rule/constitution_damage">Constitution damage</Link>. A successful DC 14 Fortitude save reduces the nauseated effect to <Link to="/misc/sickened">sickened</Link> and halves the Constitution damage (minimum 1). This is a poison effect, though the pungent aroma and unmistakably toxic taste of <em>necrobane formaldehyde</em> makes it difficult to use as a surreptitious weapon.</p>
<Tabular format="craftalch" a="23" />
</>};
const _necrosalt = {title: "Necrosalt", jsx: <><h2 id="eq-misc-necrosalt-necrosalt">Necrosalt</h2>
<p><strong>Sources</strong> <Link to="/source/undead_slayers_handbook">Undead Slayer's Handbook pg. 15</Link>  </p>
<Tabular format="misc" a="150" b="0.5" d="atool" />
<p>The powder in this minute glass vial is made of caustic soda treated with consecrated ashes, and is harmless to living flesh but dangerous to the deceased.</p>
<p><Icons id="eq-misc-necrosalt-splash-lower-icons" wrapper="prefixIcon" list={["splash","lower"]} /> <em>Necrosalt</em> can be <Link to="/rule/throw_splash_weapon">thrown as a splash weapon</Link> with a range increment of 5 feet. On a successful ranged touch attack, 1 dose of <em>necrosalt</em> deals 1d4 points of damage to a struck corporeal undead creature. For 3 rounds afterward, it deals an additional 1d4 points of damage to its victim at the beginning of the victim's turn. Intelligent undead creatures can brush <em>necrosalt</em> off their bodies and end its effect as a <strong className="hl">move action</strong>.</p>
<Tabular format="craftalch" a="30" />
</>};
const _nepenthe = {title: "Nepenthe", jsx: <><h2 id="eq-misc-nepenthe-nepenthe">Nepenthe</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 155</Link>  </p>
<Tabular format="misc" a="400" b="x" d="herb" e="20" f="1 dose" g="warm forests or swamps" h={<>A dose of pollen must be mixed with alchemical reagents with a successful DC 16 <Link to="/skill/craft">Craft</Link> (alchemy) check and then left to sit for 1 hour before it can be used.</>} i={<><Icons id="eq-misc-nepenthe-def-touch-icons" wrapper="prefixIcon" list={["def","touch"]} /> A dose of nepenthe pollen must be inhaled as a <strong className="hl">standard action</strong>, whereupon the potent vapors act upon unpleasant or unknown thoughts and memories. This grants the creature a new saving throw to immediately end a single mind-affecting effect currently affecting the creature (effects that allow no saving throw cannot be removed in this way). An unwilling creature can be dosed with the pollen as a touch attack that provokes an attack of opportunity. A creature can be affected by a dose of nepenthe only once in a single 24-hour period. This is a poison effect.</>} />
<p>This foot-tall blue-green pitcher plant produces a pollen that smells faintly of mint and lures insects and even small vertebrates toward its dangerous mouth.</p>
</>};
const _net_rigging = {title: "Net rigging", jsx: <><h2 id="eq-misc-net_rigging-net-rigging">Net rigging</h2>
<p><strong>Sources</strong> <Link to="/source/black_markets">Black Markets pg. 20</Link>  </p>
<Tabular format="misc" a="250" b="40" d="gear" />
<p>This large bundle of ropes, pulleys, netting, and latches can be assembled to form two different traps: one to drop a net from above, and another to snag trespassers from below and hoist them into the air. Either configuration requires an overhead structure such as a ceiling, a crossbeam, or a sturdy tree branch to support the trap's mechanisms and counterweights. Net rigging has an effective Strength score of 19 for the purpose of determining how much weight it can lift.</p>
<TrapInfo start id="falling-net-trap-trap" cr="&mdash;" pdc="10" dddc="15" manual trigger="touch" eff="net (entangled and tethered by 10-ft. rope); Reflex DC 15 avoids; multiple targets (all targets in a 10-ft.-square area)">Falling Net Trap</TrapInfo>
<TrapInfo start id="hoisting-net-trap-trap" cr="&mdash;" pdc="10" dddc="15" manual trigger="touch" eff="net (entangled and lifted 10 ft. into the air); Reflex DC 15 avoids; multiple targets (all targets in a 10-ft.-square area)">Hoisting Net Trap</TrapInfo>
<Tabular format="craft" a="25" b="Traps" />
</>};
const _nethyss_dagger = {title: "Nethys's dagger", jsx: <><h2 id="eq-misc-nethyss_dagger-nethyss-dagger">Nethys's dagger</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 10</Link>  </p>
<Tabular format="misc" a="50" b="x" d="herb" e="18" g="deserts" />
<p>Found most often in lands heavily modified by magic, this bulbous cactus is topped with twilight-blue flowers.</p>
<p><Icons id="eq-misc-nethyss_dagger-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The sap from the cactus can be used as an additive when crafting potions, causing all variable numeric effects of the potion to be determined as if the potion's caster level were 1 higher.</p>
<p><Icons id="eq-misc-nethyss_dagger-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When processed into a powder with a successful DC 15 <Link to="/skill/craft">Craft</Link> (alchemy) check, <em>Nethys's dagger</em> can be used as an additional material component when casting spells, granting the user a +1 alchemical bonus on caster level checks to overcome spell resistance.</p>
</>};
const _night_stalkers_tonic = {title: "Night stalker's tonic", jsx: <><h2 id="eq-misc-night_stalkers_tonic-night-stalkers-tonic">Night stalker's tonic</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 236</Link>  </p>
<Tabular format="misc" a="200" b="x" d="atool" />
<p><Icons id="eq-misc-night_stalkers_tonic-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Once you imbibe this metallic-tasting liquid, its effects last for 1 hour. During this time, you can accept <Link to="/misc/alchemical_burn">alchemical burn</Link> to increase your <Link to="/ability/sneak_attack">sneak attack</Link> damage by 1d6 points or your <Link to="/class/vigilante">hidden strike</Link> damage by 1d4 or 1d8 points (as appropriate) for 1 round. If you don't possess the <em>sneak attack</em> or <em>hidden strike</em> abilities, imbibing this tonic has no effect.</p>
<Tabular format="craftalch" a="20" />
</>};
const _night_tea = {title: "Night tea", jsx: <><h2 id="eq-misc-night_tea-night-tea">Night tea</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.1" b="x" d="bm" />
<p><Icons id="eq-misc-night_tea-aid-icons" wrapper="prefixIcon" list={["aid"]} /> This frothy tea made from the bone-white, triangular leaves of the <em>night tea</em> plant renders a humanoid female sterile if drunk every day. In high doses, it may be able to end a pregnancy.</p>
</>};
const _nightsage = {title: "Nightsage", jsx: <><h2 id="eq-misc-nightsage-nightsage">Nightsage</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 155</Link>, <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 10</Link>  </p>
<Tabular format="misc" a="100" b="x" d="herb" e="14" f="1 dose" g="any jungles" h={<>A dose of nightsage must be sprinkled with holy water periodically over an 8-hour drying process in natural sunlight; this process requires a successful DC 12 <Link to="/skill/craft">Craft</Link> (alchemy) check and one flask of <Link to="/eq-weapon/holy_water">holy water</Link>.</>} i={<>When dried nightsage is lit on fire (a <strong className="hl">standard action</strong>), it produces a thin but pleasant-smelling smoke almost like that produced by a stick of incense. A dose of nightsage burns for 10 minutes and can be extinguished and reignited for multiple uses (but it is always used in 1 minute increments, regardless of the actual time spent burning). A moderate or stronger wind extinguishes a burning stick of nightsage.</>} j={<><Icons id="eq-misc-nightsage-def-icons" wrapper="prefixIcon" list={["def"]} /> While nightsage burns, each corporeal undead creature within a 5-foot radius gains a +2 profane bonus on saving throws against positive energy effects (including <Link to="/ability/channel_energy">channel energy</Link> effects). Necromancers are fond of supplying their undead minions with small thuribles containing a burning stick of nightsage that can be worn while carrying out their commands.</>} />
<p>The fragrant purple blossoms of this night-blooming wildflower are so deep in hue that they appear almost black.</p>
</>};
const _nimble_nectar = {title: "Nimble nectar", jsx: <><h2 id="eq-misc-nimble_nectar-nimble-nectar">Nimble nectar</h2>
<p><strong>Sources</strong> <Link to="/source/potions_and_poisons">Potions and Poisons pg. 23</Link>  </p>
<Tabular format="misc" a="200" b="x" d="tinc" />
<p><Icons id="eq-misc-nimble_nectar-boost-def-down-icons" wrapper="prefixIcon" list={["boost","def","down"]} /> This runny green liquid increases your heart rate. For 1 hour after drinking this tincture, you gain a +2 alchemical bonus on initiative checks and Reflex saves. This causes trembling, and you take a -2 penalty on Dexterity-based skill checks for the same duration.</p>
<Tabular format="craftalch" a="25" />
</>};
const _nobles_outfit = {title: "Noble's outfit", jsx: <><h2 id="eq-misc-nobles_outfit-nobles-outfit">Noble's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="75" b="10" d="cloth" />
<p>These clothes are designed specifically to be expensive and gaudy, letting everyone know exactly how expensive they are. Precious metals and gems are worked into the clothing, along with elaborate embroidery, and some outfits may contain impractical concessions to high fashion. A would-be noble also needs a <Link to="/eq-misc/signet_ring">signet ring</Link> and <Link to="/eq-misc/jewelry">jewelry</Link> (worth at least 100 gp) to accessorize this outfit.</p>
<Message tearaway />
</>};
const _nostalgia_oil = {title: "Nostalgia oil", jsx: <><h2 id="eq-misc-nostalgia_oil-nostalgia-oil">Nostalgia oil</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 147</Link>  </p>
<Tabular format="misc" a="80" b="x" d="rem" />
<p><Link to="/rule/pathfinders">Pathfinders</Link> pride themselves on their camaraderie, and among the worst threats are those that can magically compel agents to fight among themselves. <em>Nostalgia oil</em> is a vial of concentrated aromatics that evoke positive memories of the Grand Lodge and common trials overcome during a Pathfinder's training.</p>
<p><Icons id="eq-misc-nostalgia_oil-def-icons" wrapper="prefixIcon" list={["def"]} /> By dabbing this oil on her face, neck, or arms as a <strong className="hl">standard action</strong>, a Pathfinder gains a +2 alchemical bonus on saving throws against effects with the emotion descriptor and on secondary saving throws made to resist <Link to="/spell/dominate_person">dominate person</Link> and similar compulsion effects that would force her to harm her allies or betray her mission. Applied in this way, a vial of <em>nostalgia oil</em> remains potent for 8 hours or until washed off with soap and water.</p>
<p><Icons id="eq-misc-nostalgia_oil-splash-icons" wrapper="prefixIcon" list={["splash"]} /> <em>Nostalgia oil</em> can also be <Link to="/rule/throw_splash_weapon">thrown as a splash weapon</Link>, extending its benefits for 1 hour to any Pathfinder struck with a direct hit.</p>
<p><Icons id="eq-misc-nostalgia_oil-aura-icons" wrapper="prefixIcon" list={["aura"]} /> Alternatively, a creature can mix it with a pint of lantern <Link to="/eq-misc/oil">oil</Link> or piece of <Link to="/eq-misc/incense">incense</Link>, which grants half the <em>nostalgia oil's</em> benefits to all Pathfinders within 20 feet of the lantern or censor for 1 hour; any strong wind (21+ mph) dissipates the aroma for 1 minute.</p>
<p><Icons id="eq-misc-nostalgia_oil-info-icons" wrapper="prefixIcon" list={["info"]} /> Although most <em>nostalgia oil</em> is mixed to benefit only Pathfinder agents, other mixtures might be created to benefit only members of another clan, neighborhood, or organization.</p>
<Tabular format="craftalch" a="25" />
</>};
const _nurse = {title: "Nurse", jsx: <><h2 id="eq-misc-nurse-nurse">Nurse</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 99</Link>  </p>
<Tabular format="misc" a="0.7" b="x" d="lodgserv" />
<p>A nurse is a person familiar with healing and medicine. A typical nurse is a 1st-level <Link to="/npcclass/expert">expert</Link> with 1 rank in <Link to="/skill/heal">Heal</Link> and the <Link to="/feat/skill_focus">Skill Focus</Link> (Heal) feat. An experienced nurse is 3rd or 4th level, has additional ranks in Heal, and is paid two to three times as much; however, these nurses are in high demand and are normally employed full-time by wealthy merchants or nobles to look after children and elderly family members. A nurse generally knows a little bit about what local magical healing can do and where to find it. The listed price is per day.</p>
</>};
const _nushadir = {title: "Nushadir", jsx: <><h2 id="eq-misc-nushadir-nushadir">Nushadir</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 103</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 184</Link>  </p>
<Tabular format="misc" a="10" b="1" d="atool" />
<p><Icons id="eq-misc-nushadir-lower-icons" wrapper="prefixIcon" list={["lower"]} /> This reagent is often stored in the form of small, salty pellets in a dry container, though it can also be mixed with a flask of water and carried that way. <em>Nushadir</em> neutralizes <Link to="/eq-weapon/acid">acid</Link>; a vial of pellets or a flask of <em>nushadir-water</em> is enough to render a cubic foot of acid safe to touch in 1 minute, though this is usually too slow to prevent damage from a thrown vial of acid or the contents of a large monster's gullet.</p>
<p><Icons id="eq-misc-nushadir-down-icons" wrapper="prefixIcon" list={["down"]} /> <em>Nushadir</em> vapors are slightly irritating to the eyes, nose, and mouth, causing nausea for 1d4 rounds after close exposure (Fortitude DC 10 negates).</p>
<Tabular format="craftalch" a="20" />
</>};
const _oar = {title: "Oar", jsx: <><h2 id="eq-misc-oar-oar">Oar</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="2" b="10" d="gear" />
<p>No official description exists this item. Oars are generally used for <Link to="/eq-misc/rowboat">rowboats</Link>, <Link to="/eq-misc/galley">galleys</Link>, and similar watercraft. In a pinch, they may serve as an <Link to="/misc/improvised">improvised</Link> <Link to="/eq-weapon/club">club</Link>.</p>
</>};
const _obals = {title: "Obals", jsx: <><h2 id="eq-misc-obals-obals">Obals</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 205</Link>  </p>
<Tabular format="misc" a="12" b="0.5" d="gear" />
<p>Obals are small silver or gold coins that are embossed with a <Link to="/eq-misc/holy_symbol">holy symbol</Link> and blessed by a priest of a god of war or death. Inquisitors and warpriests traditionally place the coins on the corpses of those slain in battle, usually one over each eye or one in the mouth. The cost is for a batch of 12 obals.</p>
</>};
const _observations_of_oagon = {title: "Observations of Oagon", jsx: <><h2 id="eq-misc-observations_of_oagon-observations-of-oagon">Observations of Oagon</h2>
<p><strong>Sources</strong> <Link to="/source/dungeoneers_handbook">Dungeoneer's Handbook pg. 15</Link>  </p>
<Tabular format="misc" a="3500" b="x" d="guide" e="5" f="kg" g="25" />
<p>Compiled from the recovered diaries of a clerk in Oagon, this waterproof volume is a useful guide to those exploring the drowned city. Most of the information is dated, but the sketched maps and descriptions of major buildings remain useful.</p>
<h3 id="eq-misc-observations_of_oagon-skill-bonuses">Skill Bonuses</h3>
<ul>
<li>Balance on slippery surface (<Link to="/skill/acrobatics">Acrobatics</Link> +4)</li>
<li>Identify Lirgeni magic item (<Link to="/skill/spellcraft">Spellcraft</Link> +2)</li>
</ul>
</>};
const _obsession_log = {title: "Obsession log", jsx: <><h2 id="eq-misc-obsession_log-obsession-log">Obsession log</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 37</Link>  </p>
<Tabular format="misc" a="25" b="1" d="tools" />
<p><Icons id="eq-misc-obsession_log-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Gnomes use these small books to record information about their obsessions. When a <Link to="/race/gnome">gnome</Link> consults her obsession log (taking 1 minute), she gains a +2 circumstance bonus on the next <Link to="/skill/craft">Craft</Link> or <Link to="/skill/profession">Profession</Link> check she makes, as long as that skill was the one chosen for her <em>obsessive</em> racial trait.</p>
</>};
const _occult_reference_material = {title: "Occult reference material", jsx: <><h2 id="eq-misc-occult_reference_material-occult-reference-material">Occult reference material</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 249</Link>  </p>
<Tabular format="misc" a="80" b="1" d="tools" />
<p><Icons id="eq-misc-occult_reference_material-boost-icons" wrapper="prefixIcon" list={["boost"]} /> These books come in all manner of shapes and sizes, from hardbound, illustrated manuscripts to collections of journals, notes, and scrolls from multiple authors. When used as a reference (an action that typically requires 1d4 minutes of searching the text), occult reference material grants a +2 circumstance bonus on <Link to="/skill/knowledge">Knowledge</Link> checks related to the occult topic covered by that manual.</p>
<p>Some common topics for occult reference materials include astral projection, auras, dreams, ley lines, medium spirits, and rituals. Occult reference materials devoted to general subjects - such as spirits as a whole - provide an overview but don't give enough detail to grant a skill bonus.</p>
</>};
const _occultists_implement = {title: "Occultist's implement", jsx: <><h2 id="eq-misc-occultists_implement-occultists-implement">Occultist's implement</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 249</Link>  </p>
<Tabular format="misc" a="10" b="0.5" d="tools" />
<p>This bauble, bit of clothing, or relic has some minor historical significance. Though not especially valuable, it's useful to an <Link to="/class/occultist">occultist</Link>, who can use it as an <em>implement.</em> Any such item is nonmagical, even if it appears to be a rod or wand.</p>
<p><Icons id="eq-misc-occultists_implement-info-icons" wrapper="prefixIcon" list={["info"]} /> Implements that already have a mundane version with a price higher than 10 gp (such as armor, shields, weapons, and <Link to="/eq-misc/harrow_deck">harrow decks</Link>) use their normal item entries instead of this catch-all.</p>
</>};
const _occultists_kit = {title: "Occultist's kit", jsx: <><h2 id="eq-misc-occultists_kit-occultists-kit">Occultist's kit</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 249</Link>  </p>
<Tabular format="misc" a="45" b="32.5" d="kits" />
<p>This kit includes a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/bedroll">bedroll</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, <Link to="/eq-misc/chalk">chalk</Link> (10 pieces), <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, <Link to="/eq-misc/ink">ink</Link> (1 ounce), an <Link to="/eq-misc/inkpen">inkpen</Link>, an <Link to="/eq-misc/iron_pot">iron pot</Link>, a <Link to="/eq-misc/journal">journal</Link>, <Link to="/eq-misc/occultists_implement">occultist's implements</Link> (2), <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), and a <Link to="/eq-misc/waterskin">waterskin</Link>.</p>
</>};
const _octopus = {title: "Octopus", jsx: <><h2 id="eq-misc-octopus-octopus">Octopus</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 80</Link>  </p>
<Tabular format="misc" a="25" b="2" d="pet" />
<p>These cunning animals (especially the <Link to="/monster/blue_ringed_octopus">blue-ringed</Link> variety) can be employed as <Link to="/ability/familiar">familiars</Link> by aquatic spellcasters. If they are kept is pets, they must be kept in water, as they cannot survive out of it.</p>
</>};
const _odor_stalk = {title: "Odor stalk", jsx: <><h2 id="eq-misc-odor_stalk-odor-stalk">Odor stalk</h2>
<p><strong>Sources</strong> <Link to="/source/monster_hunters_handbook">Monster Hunter's Handbook pg. 27</Link>  </p>
<Tabular format="misc" a="70" b="0.1" d="atool" />
<p>These alchemically treated <Link to="/eq-misc/incense">incense</Link> sticks contain pheromones that certain creatures find repellent. Each <em>odor stalk</em> is created to irritate a specific creature type.</p>
<p><Icons id="eq-misc-odor_stalk-aura-lower-icons" wrapper="prefixIcon" list={["aura","lower"]} /> After burning for 1 round, an <em>odor stalk</em> fills a 10-foot square with a clear gas that causes any living creature of the prescribed type to become <Link to="/misc/nauseated">nauseated</Link> for 1 round, then <Link to="/misc/sickened">sickened</Link> for as long as it remains in the area. On a successful DC 12 Fortitude save, the creature negates the nauseated condition but not the sickened condition. This is a poison effect.</p>
<p>The cloud lasts for 10 minutes, but can be dispersed like <Link to="/spell/obscuring_mist">obscuring mist</Link>.</p>
</>};
const _oil_of_the_masters = {title: "Oil of the masters", jsx: <><h2 id="eq-misc-oil_of_the_masters-oil-of-the-masters">Oil of the masters</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 207</Link>  </p>
<Tabular format="misc" a="50" b="0.5" d="atool" />
<p><Icons id="eq-misc-oil_of_the_masters-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This gold-tinted oil smells of wood shavings. When you apply it to the strings of a stringed instrument or the body of a woodwind, it improves the quality of the instrument's sound. For 1 hour, anyone playing the instrument gains a +2 alchemical bonus on the appropriate <Link to="/skill/perform">Perform</Link> check.</p>
<Tabular format="craftalch" a="25" />
</>};
const _oil = {title: "Oil", jsx: <><h2 id="eq-misc-oil-oil">Oil</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="0.1" b="1" d="gear" />
<p>A 1-pint flask of oil burns for 6 hours in a <Link to="/eq-misc/lantern">lantern</Link> or <Link to="/eq-misc/lamp">lamp</Link>. You can also use a flask of oil as a splash weapon. Use the rules for <Link to="/eq-weapon/alchemists_fire">alchemist's fire</Link>, except that it takes a <strong className="hl">full-round action</strong> to prepare a flask with a fuse. Once it is thrown, there is a 50% chance of the flask igniting successfully.</p>
<p>You can pour a pint of oil on the ground to cover an area 5 feet square, provided that the surface is smooth. If lit, the oil burns for 2 rounds and deals 1d3 points of fire damage to each creature in the area.</p>
</>};
const _oldlaw_whiskey_bottle = {title: "Oldlaw whiskey (bottle)", jsx: <><h2 id="eq-misc-oldlaw_whiskey_bottle-oldlaw-whiskey-bottle">Oldlaw whiskey (bottle)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="20" b="1" d="food" />
<p>This single-malt whiskey is made with a recipe that's nearly 200 years old, and is a favorite alcoholic beverage of old soldiers everywhere.</p>
</>};
const _ooze_attractant = {title: "Ooze attractant", jsx: <><h2 id="eq-misc-ooze_attractant-ooze-attractant">Ooze attractant</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_darklands">Heroes of the Darklands pg. 29</Link>  </p>
<Tabular format="misc" a="100" b="1" d="atool" />
<p>Drow alchemists of House Tracinoa developed this mixture to function as a lure for mindless oozes.</p>
<p><Icons id="eq-misc-ooze_attractant-splash-icons" wrapper="prefixIcon" list={["splash"]} /> You can throw a flask of <em>ooze attractant</em> as a <Link to="/rule/splash_weapon">splash weapon</Link>. On a direct hit, each mindless ooze within 60 feet must succeed at a DC 12 Will save or be compelled to approach the target for the next 1d4+1 rounds. On a miss, an ooze still attempts a Will save, but on a failure it instead approaches the square in which the flask landed.</p>
<p>Once an ooze moves adjacent to the targeted creature or into the targeted square, it resumes its normal behavior. An ooze can be affected by <em>ooze attractant</em> only once in a 24-hour period.</p>
</>};
const _ooze_grease = {title: "Ooze grease", jsx: <><h2 id="eq-misc-ooze_grease-ooze-grease">Ooze grease</h2>
<p><strong>Sources</strong> <Link to="/source/dungeon_denizens_revisited">Dungeon Denizens Revisited pg. 19</Link>  </p>
<Tabular format="misc" a="50" b="1" d="atool" />
<p><Icons id="eq-misc-ooze_grease-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> This alchemical concoction can be spread over a Medium or Small creature's body as a <strong className="hl">full-round action</strong>. It provides a +5 alchemical bonus on <strong className="hl">Escape Artist</strong> checks, grapple checks to avoid a grapple, and Reflex saves to avoid an ooze's improved <Link to="/umr/grab">grab</Link> or <Link to="/umr/engulf">engulf</Link> abilities, but gives a -5 penalty to <Link to="/rule/disarm">disarm</Link> checks, grapple checks to start or maintain a grapple or pin, and other checks that may be hindered by a loose grip (such as <Link to="/skill/climb">Climb</Link>). One application lasts for up to 1 hour and can be removed with soap and water.</p>
<Tabular format="craftalch" a="25" />
</>};
const _oozing_vat_gargantuan = {title: "Oozing vat (gargantuan)", jsx: <><h2 id="eq-misc-oozing_vat_gargantuan-oozing-vat">Oozing vat</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 23</Link>  </p>
<Tabular format="misc" a="500 gp (gargantuan), 200 gp (huge), 50 gp (large), 10 gp (medium), 1 gp (small)" b="10,000 lbs. (gargantuan), 2,000 lbs. (huge), 200 lbs. (large), 20 lbs. (medium), 2 lbs. (small)" c="x" d="atool" />
<p>These earthenware vats are made from a special clay sludge dredged from Oenopion's central lake and infused with ooze distillates. After being fired in a massive kiln, an <em>oozing vat</em> is typically embedded with glass-fiber tubing designed to carry electrical charges to growing oozes.</p>
<p>In order to craft an ooze creature using the <Link to="/feat/craft_ooze">Craft Ooze</Link> feat, a creator must have access to an <em>oozing vat</em> large enough to contain the created ooze.</p>
</>};
const _oracles_kit = {title: "Oracle's kit", jsx: <><h2 id="eq-misc-oracles_kit-oracles-kit">Oracle's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>  </p>
<Tabular format="misc" a="9" b="29" d="kits" />
<p>This kit includes a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/bedroll">bedroll</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, <Link to="/eq-misc/candles">candles</Link> (10), a <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, an <Link to="/eq-misc/iron_pot">iron pot</Link>, <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/rope">rope</Link>, <Link to="/eq-misc/soap">soap</Link>, <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), and a <Link to="/eq-misc/waterskin">waterskin</Link>.</p>
</>};
const _orc_trail_rations = {title: "Orc trail rations", jsx: <><h2 id="eq-misc-orc_trail_rations-orc-trail-rations">Orc trail rations</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>  </p>
<Tabular format="misc" a="1" b="1" d="food" />
<p>A typical orc trail ration consists of coarse black bread, thin sausages as hard as leather that must be chewed slowly to soften them, dried meat of uncertain origin, and pungent peppers.</p>
<p><Icons id="eq-misc-orc_trail_rations-boost-icons" wrapper="prefixIcon" list={["boost"]} /> If you are an <Link to="/race/orc">orc</Link> or <Link to="/race/half_orc">half-orc</Link> who subsists on nothing but these rations for at least 1 week, you add +2 to the DC to resist any <Link to="/skill/intimidate">Intimidate</Link> checks you make. This bonus lasts until you eat a meal other than the rations or go for a full day without eating a day's worth.</p>
</>};
const _orrery = {title: "Orrery", jsx: <><h2 id="eq-misc-orrery-orrery">Orrery</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_stars">People of the Stars pg. 26</Link>  </p>
<Tabular format="misc" a="2,000 gp (calculating grand), 1,500 gp (calculating standard), 200 gp (calculating tellurium), 1,000 gp (grand), 750 gp (standard), 100 gp (tellurium)" b="12 lbs. (calculating grand), 5 lbs. (calculating standard), 2 lbs. (calculating tellurium), 12 lbs. (grand), 5 lbs. (standard), 2 lbs. (tellurium)" c="x" d="tools" />
<p>This complex mechanism simulates the angles and relative distances between one or more bodies in a solar system in relation to the system's star with marks or spheres on moving gears or arms.</p>
<p><Icons id="eq-misc-orrery-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Anyone consulting an orrery gains a +2 circumstance bonus on <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> checks involving bodies it models and on <Link to="/skill/survival">Survival</Link> checks to navigate the void of space.</p>
<p><Icons id="eq-misc-orrery-power-icons" wrapper="prefixIcon" list={["power"]} /> An orrery can be used in combination with a <Link to="/eq-misc/sextant">sextant</Link> on a clear night to determine the time on any of the stellar bodies it models. Any orrery can be used as a focus component for the <Link to="/spell/augury">augury</Link> spell in place of that spell's normal focus.</p>
<p>Orreries come in many shapes and sizes and with a variety of functions in mind.</p>
<ul>
<li>A <strong className="hl">tellurion</strong> models a single planet and any moons it may have.</li>
<li>A <strong className="hl">standard orrery</strong> tracks the inner planets of a system (<Link to="/rule/aballon">Aballon</Link>, <Link to="/rule/castrovel">Castrovel</Link>, Golarion, <Link to="/rule/verces">Verces</Link>, <Link to="/rule/eox">Eox</Link>, and <Link to="/rule/triaxus">Triaxus</Link>) and their moons.</li>
<li>A <strong className="hl">grand orrery</strong> tracks all the known planets of a system (including the outer planets: <Link to="/rule/liavara">Liavara</Link>, <Link to="/rule/bretheda">Bretheda</Link>, <Link to="/rule/apostae">Apostae</Link>, and <Link to="/rule/aucturn">Aucturn</Link>) and their moons.</li>
<li><Icons id="eq-misc-orrery-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A <strong className="hl">calculating orrery</strong> is an orrery that indicates with rotating numerals on each arm the current distance between each body and its star (or its planet, in the case of moons), increasing the circumstance bonus on relevant skill checks to +4.</li>
</ul>
</>};
const _ostentatious_garment = {title: "Ostentatious garment", jsx: <><h2 id="eq-misc-ostentatious_garment-ostentatious-garment">Ostentatious garment</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_high_court">Heroes of the High Court pg. 28</Link>  </p>
<Tabular format="misc" a="10" b="1" d="cloth" />
<p>This term covers items not listed elsewhere, such as elaborate wigs, silk-lined cloaks, and ruffled blouses. While such garments usually offers no benefit beyond fashion, a <Link to="/arc-occultist/silksworn">silksworn</Link> occultist must wear several such garments of suitable quality to access her magic.</p>
</>};
const _otter = {title: "Otter", jsx: <><h2 id="eq-misc-otter-otter">Otter</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 80</Link>  </p>
<Tabular format="misc" a="20" b="10" d="pet" />
<p>These playful <Link to="/monster/otter">water mammals</Link> are either used as <Link to="/ability/familiar">familiars</Link> or trained to perform tricks as pets. They are surprisingly intelligent, and have been known to use rocks as simple tools, such as for opening the shells of mollusks.</p>
</>};
const _out_of_towners_kit = {title: "Out-of-towner's kit", jsx: <><h2 id="eq-misc-out_of_towners_kit-out-of-towners-kit">Out-of-towner's kit</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_streets">Heroes of the Streets pg. 13</Link>  </p>
<Tabular format="misc" a="55" b="1" d="kits" />
<p>This bundle is often given to operatives sent to new cities to help them operate as easily as locals. This kit includes a <Link to="/eq-misc/blue_book">blue book</Link>, a <Link to="/eq-misc/city_map">city map</Link>, and <Link to="/eq-misc/fashionable_accessories">fashionable accessories</Link>.</p>
</>};
const _owl_verduran = {title: "Owl (verduran)", jsx: <><h2 id="eq-misc-owl_verduran-owl">Owl</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="20 gp (common), 20 gp (Verduran)" b="1-3 lbs. (common), 3 lbs. (Verduran)" c="x" d="pet" />
<p>These Tiny birds of prey are mainly nocturnal and are known for their keen eyes and near-silent flight. <Link to="/monster/owl">Owls</Link> eat small animals and insects, and can be found in nearly any environment. Some farmers create owl homes near fields and barns to control rodent populations. The smartest owls make excellent <Link to="/ability/familiar">familiars</Link>.</p>
</>};
const _pack_animal_musk_ox = {title: "Pack animal (musk ox)", jsx: <><h2 id="eq-misc-pack_animal_musk_ox-pack-animal-musk-ox">Pack animal (musk ox)</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_51_the_hungry_storm">Pathfinder #51: The Hungry Storm pg. 67</Link>  </p>
<Tabular format="misc" a="24" b="x" d="pet" />
<p>These husky, shaggy beasts are sometimes domesticated as pack animals in the Crown of the World. Their statistics are identical to <Link to="/monster/aurochs">aurochs</Link>, but they are immune to cold weather effects (though not severe cold and extreme cold effects). Domesticated musk oxen have the <em>docile</em> special quality (see <Link to="/monster/horse">horse</Link>), and treat their gore attack as a secondary natural weapon. In the polar rim mountains of Tian Xia, yaks are used as pack animals and have identical statistics.</p>
</>};
const _pack_animal_ox = {title: "Pack animal (ox)", jsx: <><h2 id="eq-misc-pack_animal_ox-pack-animal">Pack Animal</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="8 gp Pack animal (donkey/mule), 15 gp Pack animal (ox), 24 gp Pack animal (yak)" b="600 lbs. Pack animal (donkey/mule), 1 ton Pack animal (ox), 2 tons Pack animal (yak)" c="x" d="pet" />
<p>Working animals are universal, but the animal type varies according to local availability. <Link to="/eq-misc/elephant">Elephants</Link> carry goods in much of the Mwangi Expanse. <Link to="/monster/yak">Yaks</Link> pull loads in mountainous regions. In many other parts of the Inner Sea, donkeys, mules, and <Link to="/monster/oxen">oxen</Link> pull carts or plows. The donkey market in Katapesh is particularly brisk.</p>
</>};
const _padzahr = {title: "Padzahr", jsx: <><h2 id="eq-misc-padzahr-padzahr">Padzahr</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 101</Link>  </p>
<Tabular format="misc" a="80" b="x" d="rem" />
<p>Drinking this crystal-clear liquid accelerates the natural process of healing Constitution damage.</p>
<p><Icons id="eq-misc-padzahr-aid-icons" wrapper="prefixIcon" list={["aid"]} /> Resting for 1 hour after drinking a vial heals you of 1 point of <Link to="/rule/constitution_damage">Constitution damage</Link> as if you had benefited from a full night's rest. Taking multiple doses in an hour does not increase the rate of healing; you must take each individually, followed by an hour of rest, for it to have any effect. Using more than 4 doses of <em>padzahr</em> in 1 day has no effect.</p>
<Tabular format="craftalch" a="25" />
</>};
const _pain_wheel = {title: "Pain wheel", jsx: <><h2 id="eq-misc-pain_wheel-pain-wheel">Pain wheel</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 6</Link>  </p>
<Tabular format="misc" a="50" b="0.5" d="tools" />
<p>Pain wheels are used by <Link to="/monster/orc">orc</Link> marauders to blight the lands of their foes and despoil the earth for generations to come.</p>
<p><Icons id="eq-misc-pain_wheel-power-aura-lower-down-icons" wrapper="prefixIcon" list={["power","aura","lower","down"]} /> When you whirl this cruel weapon above your head as a <strong className="hl">standard action</strong>, it scatters salt in a 5-foot radius centered on your space. Creatures in the affected area (including you) that have fewer than their maximum number of hit points must succeed at a DC 11 Fortitude save or be <Link to="/misc/sickened">sickened</Link> by pain for 1d6 rounds. Creatures affected by <Link to="/rule/bleed">bleed</Link> effects take a -5 penalty on their saves.</p>
<p>A successful DC 11 <Link to="/skill/heal">Heal</Link> check ends the sickened condition, as does the application of any effect that heals hit point damage. A pain wheel must be loaded with a pound of salt (a <strong className="hl">move action</strong>) before it can be used.</p>
<p><Icons id="eq-misc-pain_wheel-info-icons" wrapper="prefixIcon" list={["info"]} /> You can also load a dose of <Link to="/eq-weapon/itching_powder">itching powder</Link> or another alchemical powder normally used as a <Link to="/rule/splash_weapon">splash weapons</Link> into a pain wheel; when a pain wheel is used this way, the affected area (including your square) is treated as the splash radius for the purpose of determining the powder's effects, and there is no way to deal a direct hit with the powder.</p>
</>};
const _paladins_kit = {title: "Paladin's kit", jsx: <><h2 id="eq-misc-paladins_kit-paladins-kit">Paladin's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>  </p>
<Tabular format="misc" a="11" b="30" d="kits" />
<p>This kit includes a backpack, a <Link to="/eq-misc/bedroll">bedroll</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, a cheap <Link to="/eq-misc/holy_text">holy text</Link>, a <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, an <Link to="/eq-misc/iron_pot">iron pot</Link>, a <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/rope">rope</Link>, <Link to="/eq-misc/soap">soap</Link>, <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), a <Link to="/eq-misc/waterskin">waterskin</Link>, and a <Link to="/eq-misc/wooden_holy_symbol">wooden holy symbol</Link>.</p>
</>};
const _pallid_suspension = {title: "Pallid suspension", jsx: <><h2 id="eq-misc-pallid_suspension-pallid-suspension">Pallid suspension</h2>
<p><strong>Sources</strong> <Link to="/source/villain_codex">Villain Codex pg. 69</Link>  </p>
<Tabular format="misc" a="324" b="x" d="atool" />
<p>This small vial contains an alchemical suspension that preserves a sample of <em>pallid gift.</em> This functions like <Link to="/eq-weapon/plague_powder">plague powder</Link> for <Link to="/disease/pallid_gift">pallid gift</Link> (DC 20), allowing the user to apply <em>pallid gift</em> to a weapon (a <strong className="hl">standard action</strong>, or whatever action the character normally takes to apply poison to a weapon if that is better) and deliver it as with an injury poison. Just as for <em>plague powder,</em> the creation of a pallid suspension exposes the crafter to the disease on each day of crafting.</p>
</>};
const _palm_paws = {title: "Palm paws", jsx: <><h2 id="eq-misc-palm_paws-palm-paws">Palm paws</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_moon">Blood of the Moon pg. 30</Link>  </p>
<Tabular format="misc" a="80" b="2" d="tools" />
<p><Icons id="eq-misc-palm_paws-protect-icons" wrapper="prefixIcon" list={["protect"]} /> These pouch-like boots come in sets of four, and can be placed on an animal's paws and fastened with a drawstring. The soles are sewn with treated leather shaped like human footprints that allow the wearer to leave human tracks. A successful DC 20 <Link to="/skill/survival">Survival</Link> or <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> check allows an individual to recognize the tracks as fake but gives no clue as to the identity of the real perpetrator.</p>
</>};
const _pantograph = {title: "Pantograph", jsx: <><h2 id="eq-misc-pantograph-pantograph">Pantograph</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 13</Link>, <Link to="/source/seekers_of_secrets">Seekers of Secrets pg. 42</Link>  </p>
<Tabular format="misc" a="50" b="2" d="gear" />
<p>This framework of interlocking metal arms is used to duplicate drawings, allowing enlarging (up to twice the original size) or shrinking (down to half the original size) of the copy in the process. The pantograph is anchored at one end, then fitted with a stylus and a writing implement such as chalk, an ink pen, or a pencil. As the stylus is traced over the drawing or other item to be duplicated, the pantograph reproduces the motions, creating a copy.</p>
<p>While handy for making quick, accurate copies of ancient carvings, runes, and drawings, a pantograph is unable to produce a convincing forgery or duplicate magical writings such as scrolls. More elaborate and expensive pantographs allow even larger or smaller copies to be made, or multiple copies to be made at the same time.</p>
</>};
const _paper_sheet = {title: "Paper (sheet)", jsx: <><h2 id="eq-misc-paper_sheet-paper-sheet">Paper (sheet)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 181</Link>  </p>
<Tabular format="misc" a="0.4" b="x" d="gear" />
<p>A sheet of ordinary paper typically measures 9 inches by 6 inches and is unsuitable for making magical scrolls. It has <Link to="/rule/hardness">hardness</Link> 0, 1 hit point, and a break DC of 5.</p>
</>};
const _paper_wall_paste = {title: "Paper wall paste", jsx: <><h2 id="eq-misc-paper_wall_paste-paper-wall-paste">Paper wall paste</h2>
<p><strong>Sources</strong> <Link to="/source/kobolds_of_golarion">Kobolds of Golarion pg. 29</Link>  </p>
<Tabular format="misc" a="10" b="2" d="atool" />
<p>This jar of thick, gritty paste is made from coarsely ground plant matter, weak epoxy, and bat guano. When exposed to air, the moldable substance quickly creates a thin, paper-like surface, which is ideal for creating false earthen walls. Creating a 5-foot-by-5-foot section of paper wall requires a <strong className="hl">full-round action</strong>. Though this false wall is easy to punch through, it requires a successful DC 13 <Link to="/skill/perception">Perception</Link> check to identify the wall as a fake. If the creator of the paper wall spends an additional full-round action disguising the wall with dirt and pebbles, the DC increases by 2.</p>
<Tabular format="craftalch" a="15" />
</>};
const _paper_underwater_sheet = {title: "Paper, underwater (sheet)", jsx: <><h2 id="eq-misc-paper_underwater_sheet-paper-underwater-sheet">Paper, underwater (sheet)</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_sea">Blood of the Sea pg. 19</Link>  </p>
<Tabular format="misc" a="0.6" b="x" d="gear" />
<p>Not all underwater creatures use sight as their primary means of reading text, so underwater paper is significantly thicker than surface <Link to="/eq-misc/paper">paper</Link>, allowing the writer to carve the letters into the sheet. This lets creatures with <Link to="/umr/blindsight">blindsight</Link> see the textured writing from afar as well as allowing others to read it by touch, or sometimes from a short distance if they have unusually precise <Link to="/umr/tremorsense">tremorsense</Link>.</p>
<p>For underwater societies where vision is more prominent, the writer can fill the carved grooves with colorful ink (and potentially <Link to="/eq-misc/bioluminescent_ink">bioluminescent ink</Link>) and then adhere a transparent waterproof sheet on top to prevent the ink from washing away. This transparent sheet costs an additional 4 sp.</p>
</>};
const _parasol_common = {hasJL:true,title: "Parasol (common)", jsx: <><div className="jumpList" id="eq-misc-parasol_common-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="eq-misc-parasol_common-umbrella">Umbrella</InnerLink></li></ul></div><h2 id="eq-misc-parasol_common-parasol">Parasol</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 77</Link>  </p>
<Tabular format="misc" id="parasol" a="1" b="2" d="gear" />
<p>This folding umbrella is translucent and not waterproof. It cuts down on the heat from direct sunlight.</p>
<p><Icons id="eq-misc-parasol_common-def-icons" wrapper="prefixIcon" list={["def"]} /> In very hot conditions where the sun is a factor (such as a desert), it gives you a +1 circumstance bonus on your hourly Fortitude saves against <Link to="/rule/heat">heat</Link>, and reduces the damage from a failed save by 1 hit point (minimum 1). It provides insufficient protection in conditions of severe or extreme heat.</p>
<p>You must hold a parasol in one hand and use it to shade yourself from the sun. Alternatively, you can hold the parasol and use it to shade another creature of your size or smaller. The listed price is for a simple, functional parasol made of fabric or lacquered paper. A parasol used as a fashion accessory can be far more expensive, depending on the materials used, and can cost from 1 gp to 10 gp.</p>
<h3 id="eq-misc-parasol_common-umbrella" data-hash-target>Umbrella</h3>
<Tabular format="misc" id="umbrella" a="2" b="3" d="gear" />
<p>An umbrella is a heavier, waterproof parasol made of oiled or waxed cloth. It is intended to keep you dry in the rain or snow, but can still protect against sunlight just like a standard parasol.</p>
</>};
const _parchment_sheet = {title: "Parchment (sheet)", jsx: <><h2 id="eq-misc-parchment_sheet-parchment-sheet">Parchment (sheet)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="0.2" b="x" d="gear" />
<p>This sheet of thin, treated animal skin is a durable writing surface and is suitable for making magic scrolls. It has <Link to="/rule/hardness">hardness</Link> 0, 2 hit points, and a break DC of 5.</p>
</>};
const _parrot = {title: "Parrot", jsx: <><h2 id="eq-misc-parrot-parrot">Parrot</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 80</Link>  </p>
<Tabular format="misc" a="50" b="4" d="pet" />
<p>These colorful and intelligent birds can be trained to mimic humanoid voices. They are often kept as pets by the wealthy and those who live in the tropical climates they favor. Parrots have the same statistics as <Link to="/monster/raven">ravens</Link>.</p>
</>};
const _patchwork_cloak = {title: "Patchwork cloak", jsx: <><h2 id="eq-misc-patchwork_cloak-patchwork-cloak">Patchwork cloak</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>  </p>
<Tabular format="misc" a="5" b="0.5" d="cloth" />
<p>These cloaks are popular among traveling bards, and each patchwork cloak is unique. The patches represent where the traveler has been, and often the performer uses them to recall specific stories from his repertoire. When a bard retires or dies, he often bequeaths his cloak to a young entertainer he mentored or admired.</p>
</>};
const _pathfinder_chronicle = {title: "Pathfinder Chronicle (Generic)", jsx: <><h2 id="eq-misc-pathfinder_chronicle-generic-pathfinder-chronicle">Generic Pathfinder Chronicle</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 147</Link>, <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 293</Link>  </p>
<Tabular format="misc" a="50" b="1" d="pc" />
<p>Numerous volumes and editions of the <em>Pathfinder Chronicles</em> exist.</p>
<p><Icons id="eq-misc-pathfinder_chronicle-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When used as a reference (an action that takes 1d4 full rounds of searching the text), a <em>Pathfinder Chronicle</em> grants a +2 circumstance bonus on a specific <Link to="/skill/knowledge">Knowledge</Link> check. Each <em>Pathfinder Chronicle</em> grants this bonus to a different type of Knowledge. Regardless of which type that particular chronicle is focused on, the cost of the book remains the same.</p>
<h3 id="eq-misc-pathfinder_chronicle-specific-volumes">Specific Volumes</h3>
<ul>
<li><Link to="/eq-misc/pathfinder_chronicles___volume_1">Volume 1</Link></li>
<li><Link to="/eq-misc/pathfinder_chronicles___volume_2">Volume 2</Link></li>
<li><Link to="/eq-misc/pathfinder_chronicles___volume_11">Volume 11</Link></li>
<li><Link to="/eq-misc/pathfinder_chronicles___volume_14">Volume 14</Link></li>
<li><Link to="/eq-misc/pathfinder_chronicles___volume_27">Volume 27</Link></li>
<li><Link to="/eq-misc/pathfinder_chronicles___volume_44">Volume 44</Link></li>
</ul>
</>};
const _pathfinder_chronicles___volume_1 = {title: "Pathfinder Chronicles - Volume 1", jsx: <><h2 id="eq-misc-pathfinder_chronicles___volume_1-pathfinder-chronicles---volume-1">Pathfinder Chronicles - Volume 1</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 26</Link>  </p>
<Tabular format="misc" a="200" b="1" d="pc" />
<p>The premier Pathfinder Chronicles volume (first published in 4317 AR) features an account of Durvin Gest's exploration of the ruins of Azlant, details of Selmius Foster's race against a <Link to="/monster/marid">marid</Link> and an <Link to="/monster/efreeti">efreeti</Link>, and Gregaro Voth's adventures in the Mwangi Expanse.</p>
<h3 id="eq-misc-pathfinder_chronicles___volume_1-skill-bonuses">Skill Bonuses</h3>
<ul>
<li>Deal with geniekind more effectively (<Link to="/skill/diplomacy">Diplomacy</Link> and <Link to="/skill/knowledge_planes">Knowledge (planes)</Link> +2)</li>
<li>Gain insight into Azlanti sentence construction and idioms (<Link to="/skill/linguistics">Linguistics</Link> +2)</li>
<li>Navigate the dense jungles of the Mwangi Expanse (<Link to="/skill/survival">Survival</Link> +2)</li>
<li>Understand the history of Azlant (<Link to="/skill/knowledge_history">Knowledge (history)</Link> +2)</li>
</ul>
</>};
const _pathfinder_chronicles___volume_11 = {title: "Pathfinder Chronicles - Volume 11", jsx: <><h2 id="eq-misc-pathfinder_chronicles___volume_11-pathfinder-chronicles---volume-11">Pathfinder Chronicles - Volume 11</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 27</Link>  </p>
<Tabular format="misc" a="100" b="1" d="pc" />
<p>This volume, when originally published, contained a trove of misinformation on dragons, penned by Pathfinder Dalania Pontius. After these errors precipitated numerous deaths and countless injuries among Pathfinders confronting dragons of all types, the Decemvirate investigated Pontius's sources (namely the brass dragon who had provided her with much of the false info) and found them suspect. The volume was eventually corrected, though some unaltered copies could still remain in obscure collections.</p>
<h3 id="eq-misc-pathfinder_chronicles___volume_11-skill-bonuses">Skill Bonuses</h3>
<ul>
<li>Better understand the nature and ways of dragons (<Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> +2)</li>
<li>Distinguish between true statements and exaggeration regarding esoteric topics (<Link to="/skill/sense_motive">Sense Motive</Link> +2)</li>
</ul>
</>};
const _pathfinder_chronicles___volume_14 = {title: "Pathfinder Chronicles - Volume 14", jsx: <><h2 id="eq-misc-pathfinder_chronicles___volume_14-pathfinder-chronicles---volume-14">Pathfinder Chronicles - Volume 14</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 27</Link>  </p>
<Tabular format="misc" a="150" b="1" d="pc" />
<p>The first volume of the Pathfinder Chronicles to contain only accounts of Pathfinders' exploits on other planes, the fourteenth volume features a record of Gilray Jandivan's journey to 23 Abyssal realms and the cataloguing of the demonic hordes there, a detailed map of the City of Brass and surrounding areas on the Plane of Fire by famed cartographer Insitha Avari, and a full 70 baudy songs and limericks gathered over the course of the decade Rarick Dell spent in the court of a powerful satyr on the First World.</p>
<h3 id="eq-misc-pathfinder_chronicles___volume_14-skill-bonuses">Skill Bonuses</h3>
<ul>
<li>Deliver dirty jokes (<Link to="/skill/perform">Perform</Link> [comedy] +2)</li>
<li>Identify demons and other outsiders native to the Abyss (<Link to="/skill/knowledge_planes">Knowledge (planes)</Link> +2)</li>
<li>Navigate the immense City of Brass and surrounding areas (<Link to="/skill/knowledge_geography">Knowledge (geography)</Link> +2)</li>
</ul>
</>};
const _pathfinder_chronicles___volume_2 = {title: "Pathfinder Chronicles - Volume 2", jsx: <><h2 id="eq-misc-pathfinder_chronicles___volume_2-pathfinder-chronicles---volume-2">Pathfinder Chronicles - Volume 2</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 26</Link>  </p>
<Tabular format="misc" a="100" b="1" d="pc" />
<p>The second entry into the Pathfinder Chronicles includes Durvin Gest's thorough cataloging of 31 siege castles in the Cairnlands surrounding Absalom and notes from Borden Thalian on his journey up the Vanji River in the Mwangi Expanse to a fantastic city of jade he reportedly discovered at its headwaters.</p>
<h3 id="eq-misc-pathfinder_chronicles___volume_2-skill-bonuses">Skill Bonuses</h3>
<ul>
<li>Navigate the many treacherous dungeons beneath and within the Cairnlands' siege castles (<Link to="/skill/knowledge_dungeoneering">Knowledge (dungeoneering)</Link> +2)</li>
<li>Travel on a river with more efficiency and safety (<Link to="/skill/profession">Profession</Link> [sailor] +2)</li>
</ul>
</>};
const _pathfinder_chronicles___volume_27 = {title: "Pathfinder Chronicles - Volume 27", jsx: <><h2 id="eq-misc-pathfinder_chronicles___volume_27-pathfinder-chronicles---volume-27">Pathfinder Chronicles - Volume 27</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 27</Link>  </p>
<Tabular format="misc" a="150" b="1" d="pc" />
<p>This volume made quite a stir upon its release because it includes a good hundred pages of collected notes by famed Pathfinder Durvin Gest - who had disappeared over a century earlier. Many of these scraps recount only partial tales of danger and battle with little context, though one surprisingly complete chapter describes Gest's journey to the Crown of the World and his discoveries there. The portion of the book not consisting of Gest's notes features a treatise on negating the effects of magical traps by contemporary Mistress of Scrolls Andirissa Belathax.</p>
<h3 id="eq-misc-pathfinder_chronicles___volume_27-skill-bonuses">Skill Bonuses</h3>
<ul>
<li>Navigate and follow tracks in arctic environments (<Link to="/skill/survival">Survival</Link> +2)</li>
<li>Notice and disable magic traps with surprising alacrity (<Link to="/skill/disable_device">Disable Device</Link> +2 and <Link to="/skill/perception">Perception</Link> +2)</li>
</ul>
</>};
const _pathfinder_chronicles___volume_44 = {title: "Pathfinder Chronicles - Volume 44", jsx: <><h2 id="eq-misc-pathfinder_chronicles___volume_44-pathfinder-chronicles---volume-44">Pathfinder Chronicles - Volume 44</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 27</Link>  </p>
<Tabular format="misc" a="200" b="1" d="pc" />
<p>Published in 4707 AR, this volume is notable for the detailed account by Koriah Azmeren of her exploration of the Darklands. Her confirmation that the legendary drow were in fact real drove the elves of Kyonin - who had maintained the secret of the drow's existence for millennia - to attempt to bribe the Decemvirate into recalling and altering the book. The Society didn't relent, however, making the existence of dark elves a widely accepted fact within only a few years' time. Other reports in this volume include a brief essay by current venture-captain Sheila Heidmarch regarding ancient relics of the old empire of Thassilon.</p>
<h3 id="eq-misc-pathfinder_chronicles___volume_44-skill-bonuses">Skill Bonuses</h3>
<ul>
<li>Identify drow and their customs, weaknesses, and tactics (<Link to="/skill/knowledge_local">Knowledge (local)</Link> +2)</li>
<li>Learn about Thassilonian artifacts (<Link to="/skill/knowledge_history">Knowledge (history)</Link> +2)</li>
<li>Navigate the tunnels of the Darklands and identify Darklands natives (<Link to="/skill/knowledge_dungeoneering">Knowledge (dungeoneering)</Link> +2 and <Link to="/skill/knowledge_geography">Knowledge (geography)</Link> +2)</li>
</ul>
</>};
const _pathfinders_kit = {title: "Pathfinder's kit", jsx: <><h2 id="eq-misc-pathfinders_kit-pathfinders-kit">Pathfinder's kit</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 7</Link>, <Link to="/source/pathfinder_society_field_guide">Pathfinder Society Field Guide pg. 47</Link>, <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>  </p>
<Tabular format="misc" a="12" b="22" d="kits" />
<p>This kit consists of a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/bedroll">bedroll</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, a clay <Link to="/eq-misc/mug">mug</Link>, a <Link to="/eq-weapon/dagger">dagger</Link>, two <Link to="/eq-misc/fishhook">fishhooks</Link>, a <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, a <Link to="/eq-misc/sewing_needle">sewing needle</Link>, a <Link to="/eq-misc/signal_whistle">signal whistle</Link>, 50 feet of <Link to="/eq-misc/string">string</Link>, 50 feet of thread, a week's worth of <Link to="/eq-misc/trail_rations">trail rations</Link>, a <Link to="/eq-misc/waterskin">waterskin</Link>, and a <Link to="/eq-misc/whetstone">whetstone</Link>.</p>
<p>For Small creatures, the weight of a Pathfinder's kit is 7&frac12; pounds. Leaving the bedroll and rations at camp or on a mount reduces the weight by 12 pounds for Medium creatures and by 3 pounds for Small creatures.</p>
</>};
const _pathstones = {title: "Pathstones", jsx: <><h2 id="eq-misc-pathstones-pathstones">Pathstones</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 208</Link>  </p>
<Tabular format="misc" a="50" b="1" d="atool" />
<p>Similar to <Link to="/eq-misc/sunrod">sunrods</Link>, these small white pebbles are alchemically treated so that they shed a soft light once activated by striking them together. The glow is faint - just barely enough to illuminate the stone. Though not bright enough to serve as an effective light source, they can be placed in patterns to create messages or laid out in a path, marking it for others to follow.</p>
<Tabular format="craftalch" a="25" />
</>};
const _peasants_outfit = {title: "Peasant's outfit", jsx: <><h2 id="eq-misc-peasants_outfit-peasants-outfit">Peasant's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="0.1" b="2" d="cloth" />
<p>These clothes are of poor quality, the fabric little more than sack cloth, often patched and mended many times over. A peasant's outfit consists of a loose shirt and baggy breeches, or a loose shirt and skirt or overdress. Cloth wrappings are used for shoes, causing significantly more wear on the feet.</p>
<Message tearaway />
</>};
const _peg_leg = {title: "Peg leg", jsx: <><h2 id="eq-misc-peg_leg-peg-leg">Peg leg</h2>
<p><strong>Sources</strong> <Link to="/source/pirates_of_the_inner_sea">Pirates of the Inner Sea pg. 21</Link>  </p>
<Tabular format="misc" a="10" b="5" d="gear" />
<p>A peg leg is a wooden stump with a socket built on one end to fit over an individual's knee. Pirates who lose legs at sea often wear peg legs.</p>
<p><Icons id="eq-misc-peg_leg-down-def-icons" wrapper="prefixIcon" list={["down","def"]} /> A peg leg reduces your base speed by 5 feet and imposes a -4 penalty on <Link to="/skill/acrobatics">Acrobatics</Link>, <Link to="/skill/climb">Climb</Link>, and <Link to="/skill/swim">Swim</Link> checks. You take half damage from <Link to="/eq-misc/caltrops">caltrops</Link>.</p>
<p>Pirates often carve hidden compartments into their peg legs - these compartments can hold small items weighing up to 1 or 2 pounds (or a few swigs of grog).</p>
<p><Icons id="eq-misc-peg_leg-down-def-icons" wrapper="prefixIcon" list={["down","def"]} /> If you have two peg legs, your base speed is reduced to half and you take a -10 penalty on Acrobatics, Climb, and Swim checks. You are immune to damage from caltrops.</p>
<p>Peg legs presume that the knee joint is intact. If the knee joint is not intact, use the <Link to="/eq-misc/prosthetic_leg">prosthesis</Link> statistics instead.</p>
</>};
const _pen_underwater = {title: "Pen, underwater", jsx: <><h2 id="eq-misc-pen_underwater-pen-underwater">Pen, underwater</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_sea">Blood of the Sea pg. 19</Link>  </p>
<Tabular format="misc" a="0.6" b="x" d="gear" />
<p>Underwater pens fill the grooves carved into <Link to="/eq-misc/underwater_paper">underwater paper</Link> with <Link to="/eq-misc/ink">ink</Link>; as such, they work somewhat like a syringe, drawing ink from a waterproof bladder and then gently releasing it into the grooves as the writer traces them with the pen. These pens function equally well at depositing ink into tablets, underwater paper, walls, or anything with carved writing.</p>
</>};
const _performers_token = {title: "Performer's token", jsx: <><h2 id="eq-misc-performers_token-performers-token">Performer's token</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 249</Link>  </p>
<Tabular format="misc" a="0.2" b="x" d="gear" />
<p>Most commonly shaped like a coin, a performer's token is a small keepsake given out by stage performers prior to their presentations or used as a token of admission to closed-door performances. Similar tokens are also issued by mediums as calling cards prior to performing a seance.</p>
</>};
const _perfume_common_per_dose = {title: "Perfume (common, per dose)", jsx: <><h2 id="eq-misc-perfume_common_per_dose-perfumecologne">Perfume/Cologne</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 293</Link>, <Link to="/source/pathfinder_campaign_setting">Pathfinder Campaign Setting pg. 213</Link>, <Link to="/source/curse_of_the_crimson_throne_players_guide">Curse of the Crimson Throne Player's Guide pg. 12</Link>  </p>
<Tabular format="misc" id="crimson" a="1 gp/dose Perfume (common), 100 gp/dose Perfume (exotic), 10 gp/dose Perfume (rare)" b="&mdash; Perfume (common), &mdash; Perfume (exotic), &mdash; Perfume (rare)" c="x" d="gear" />
<p>Perfume and cologne are common accessories for those who hope to avoid offending through scent.</p>
<p><Icons id="eq-misc-perfume_common_per_dose-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Exotic scents are sold in vials containing 10 applications, with a single dose lasting for 24 hours during which its wearer gains a +2 circumstance bonus on all <Link to="/skill/diplomacy">Diplomacy</Link> checks (save for those against creatures who, at the GM's discretion, would not be swayed by scent).</p>
<h2 id="eq-misc-perfume_common_per_dose-perfumecologne">Perfume/Cologne</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" id="armory" a="5" b="x" d="gear" />
<p><Icons id="eq-misc-perfume_common_per_dose-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Most perfumes and colognes are derived from the essential oils of flowers. Perfume or cologne may (at the GM's discretion) provide a +1 circumstance bonus on several Charisma-based skill checks.</p>
</>};
const _perfume_kit = {title: "Perfume kit", jsx: <><h2 id="eq-misc-perfume_kit-perfume-kit">Perfume kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 233</Link>  </p>
<Tabular format="misc" a="40" b="10" d="gear" />
<p>A perfume kit consists of an atomizer and a diverse array of <Link to="/eq-misc/perfume">perfumes</Link>, scented oils, wild flowers, and herbs.</p>
<p><Icons id="eq-misc-perfume_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Applying scents from a perfume kit takes 1 minute, and grants you a +1 circumstance bonus on <Link to="/skill/bluff">Bluff</Link>, <Link to="/skill/diplomacy">Diplomacy</Link>, <Link to="/skill/disguise">Disguise</Link>, <Link to="/skill/handle_animal">Handle Animal</Link>, <Link to="/skill/intimidate">Intimidate</Link>, or <Link to="/skill/perform">Perform</Link> checks, subject to GM discretion. You must choose the type of check when you apply the fragrances. This bonus typically doesn't apply in combat or against hostile creatures, and might not work on creatures without olfactory senses or who would be more offended than entranced by your scent.</p>
<p>The bonus lasts for 4 hours. You can gain only one bonus from a perfume kit at a time, and the bonus from perfume does not stack with bonuses from any masterwork tools you possess for the same skill.</p>
<p>A perfume kit is exhausted after 10 uses.</p>
</>};
const _periscope = {title: "Periscope", jsx: <><h2 id="eq-misc-periscope-periscope">Periscope</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 181</Link>  </p>
<Tabular format="misc" a="20" b="4" d="gear" />
<p>This 2-foot-long metal tube has right angles at each end with mirrors inside; if you look in one end, you can see out the other end, allowing you safely peer over obstacles, around corners, or into small spaces your head where wouldn't fit.</p>
<p><Icons id="eq-misc-periscope-def-icons" wrapper="prefixIcon" list={["def"]} /> When using a periscope, the end of the tube counts as a Diminutive object, making it much less likely that an observed creature notices you; if you have <Link to="/rule/concealment">total concealment</Link> from the creature except for the end of the periscope, use the tube's Diminutive size modifier on your <Link to="/skill/stealth">Stealth</Link> check instead of your own size modifier.</p>
<p><Icons id="eq-misc-periscope-down-icons" wrapper="prefixIcon" list={["down"]} /> Distortion from the mirrors gives you a -4 penalty on <Link to="/skill/perception">Perception</Link> checks while looking through the periscope. Though the tube is fairly sturdy (<Link to="/rule/hardness">hardness</Link> 5, 2 hit points), the mirrors inside are fragile (<Link to="/rule/hardness">hardness</Link> 1, 1 hit point), and any damage that gets through the tube's hardness applies to the tube and the mirrors.</p>
</>};
const _pesh = {title: "Pesh", jsx: <><h2 id="eq-misc-pesh-pesh">Pesh</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="20" b="x" d="bm" />
<p><Icons id="eq-misc-pesh-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> The milk of this vibrantly green cactus, when mixed with resins and other ingredients, congeals into sticky, black chunks with an exceedingly sour taste. Though pesh comes in several different varieties, refined pesh is both the most potent and expensive type. Taking refined pesh gives a person 15 temporary hit points for 1 hour, a +2 morale bonus on saves versus fear effects for 1 day, and a -4 penalty to Dexterity and Wisdom for 1 day. <Link to="/drug/pesh">Pesh</Link> is addictive (Fortitude DC 10 to resist), and long-term users suffer <Link to="/rule/wisdom_damage">Dexterity and Wisdom damage</Link>.</p>
<h3 id="eq-misc-pesh-false-pesh">False Pesh</h3>
<p><strong>Sources</strong> <Link to="/source/dark_markets___a_guide_to_katapesh">Dark Markets - A Guide to Katapesh pg. 14</Link></p>
<p>False pesh looks much the same as real pesh, but the genuine plant is a spined cactus that grows in desert areas, while the imposter is a sticky, more bulbous plant that requires extra moisture to flourish. A character can make a DC 15 <Link to="/skill/knowledge_nature">Knowledge (nature)</Link> check to tell the real plant from the fake.</p>
<p>Imitation raw pesh formed from the false pesh plant is much harder to differentiate from the real drug. Both appear as milky white, cheese-like blocks; the false pesh has a milder odor and a stickier gloss to its surface, but the differences are minor. A DC 25 <Link to="/skill/craft">Craft</Link> (alchemy) check discerns true raw pesh from false.</p>
<p>Anyone ingesting false raw pesh must make a DC 25 Fortitude save or become <Link to="/misc/nauseated">nauseated</Link> for 10 minutes. After 1 minute they must make another DC 25 Fortitude save or suffer the secondary effect of 1d4 points of Constitution damage. For refined false pesh, the save DC is 30 and the secondary effect is 1d6 points of Constitution damage. The Craft (alchemy) check to distinguish it from true refined pesh is DC 30.</p>
</>};
const _petrified_ooze = {title: "Petrified ooze", jsx: <><h2 id="eq-misc-petrified_ooze-petrified-ooze">Petrified ooze</h2>
<p><strong>Sources</strong> <Link to="/source/dungeoneers_handbook">Dungeoneer's Handbook pg. 27</Link>  </p>
<Tabular format="misc" a="80" b="0.5" d="atool" />
<p>This tiny blob of <Link to="/type/ooze">ooze</Link> looks like a small disc of green stone when inactive, and is stored in a circular dish with an airtight cover. When the cover is removed and the ooze is exposed to air, the user has 1 minute to handle the rapidly softening ooze before it regains its former viscosity (as well as toxicity) and springs back to life.</p>
<p>Although much smaller than an actual ooze creature, this coin-sized blob still deals 1d6 points of acid damage to anything it comes in contact with. Due to its unpredictable nature, petrified ooze is typically only good for breaking or melting whatever object or device on which the user originally sets the ooze, after which the blob quickly scurries into the nearest corner or crevice so it can feed on particles of dust and diminutive prey.</p>
<p>Once restored to its viscous form, a petrified ooze moves at a rate of 60 feet per round, and any creature that comes in contact with the ooze must succeed at a DC 12 Reflex save to avoid taking acid damage from it.</p>
<Tabular format="craftalch" a="25" />
</>};
const _phantom_ash = {title: "Phantom ash", jsx: <><h2 id="eq-misc-phantom_ash-phantom-ash">Phantom ash</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 168</Link>  </p>
<Tabular format="misc" a="10" b="x" d="rem" />
<p><Icons id="eq-misc-phantom_ash-aid-def-icons" wrapper="prefixIcon" list={["aid","def"]} /> Many <Link to="/rule/rivethun">Rivethun</Link> who study the old ways to better manage a traumatic injury use this concoction. Despite its evocative name, <em>phantom ash</em> has little to do with spectral spirits. Instead, when applied dry or moistened into a salve, this black dust causes a sensation of warmth when smeared on skin, and it removes any lingering pain or distracting sensations associated with a chronic injury, such as a lost or paralyzed limb. For 1 hour after each application, the user gains a +1 alchemical bonus on all saving throws against phantasm effects and effects that inflict pain.</p>
</>};
const _phosphorescent_gel = {title: "Phosphorescent gel", jsx: <><h2 id="eq-misc-phosphorescent_gel-phosphorescent-gel">Phosphorescent gel</h2>
<p><strong>Sources</strong> <Link to="/source/dungeoneers_handbook">Dungeoneer's Handbook pg. 27</Link>  </p>
<Tabular format="misc" a="45" b="0.5" d="atool" />
<p>This sealed vial contains 1 ounce of milky white gel. Once the vial's seal is broken, the liquid reacts with the surrounding air and begins to rapidly heat up, glowing like a <Link to="/eq-misc/candle">candle</Link> for 1 hour. After that hour, the oxidization of the chemical agent is complete, and the gel dissolves in a white-hot flash, dealing 3d6 points of fire damage to anything directly in contact with it.</p>
<p>A single dose of <em>phosphorescent gel</em> can coat 6 square inches of a surface. Multiple doses of <em>phosphorescent gel</em> can be used to coat larger surfaces, but the amount of damage dealt does not stack. The conflagration occurs in an instant, and the fire generated doesn't spread, though it can be used to ignite a larger explosive such as a <Link to="/eq-weapon/fuse_grenade">fuse grenade</Link> or pot of <Link to="/eq-misc/oil">oil</Link>.</p>
<Tabular format="craftalch" a="20" />
</>};
const _phrenologists_kit = {title: "Phrenologist's kit", jsx: <><h2 id="eq-misc-phrenologists_kit-phrenologists-kit">Phrenologist's kit</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 249</Link>  </p>
<Tabular format="misc" a="50" b="5" d="kits" />
<p>This leather doctor's bag contains all the accoutrements a phrenologist needs to measure skulls. This kit contains several metal skull calipers of various sizes, a labeled chalkware bust of a humanoid head, and numbered charts of skulls of various species.</p>
<p><Icons id="eq-misc-phrenologists_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The kit provides a +2 circumstance bonus on <Link to="/skill/knowledge_arcana">Knowledge (arcana)</Link> checks for the <em>phrenology</em> occult skill unlock.</p>
</>};
const _pickle_extractor = {title: "Pickle extractor", jsx: <><h2 id="eq-misc-pickle_extractor-pickle-extractor">Pickle extractor</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.02" b="2" d="gear" />
<p>A pickle extractor is little more than a spike stuck through the end of a stick, used mainly by goblins to grab things at the bottom of a barrel.</p>
</>};
const _pickles_goblin_1_jar = {title: "Pickles, goblin (1 jar)", jsx: <><h2 id="eq-misc-pickles_goblin_1_jar-pickles-goblin-1-jar">Pickles, Goblin (1 jar)</h2>
<p><strong>Sources</strong> <Link to="/source/goblins_of_golarion">Goblins of Golarion pg. 12</Link>  </p>
<Tabular format="misc" a="0.4" b="1" d="food" />
<p>Goblins pickle everything, and thus goblin pickles can be composed of almost anything. Their only shared characteristic is that they're mostly edible.</p>
<p><Icons id="eq-misc-pickles_goblin_1_jar-down-icons" wrapper="prefixIcon" list={["down"]} /> At the GM's discretion, a non-goblin who eats a goblin pickle must make a DC 10 Fortitude save to avoid being <Link to="/misc/sickened">sickened</Link> for 1 hour.</p>
<p>A single jar of goblin pickles provides a goblin enough nourishment for a day.</p>
</>};
const _pickpockets_outfit = {title: "Pickpocket's outfit", jsx: <><h2 id="eq-misc-pickpockets_outfit-pickpockets-outfit">Pickpocket's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="5" b="3" d="cloth" />
<p><Icons id="eq-misc-pickpockets_outfit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Outfitted with concealed pockets, this clothing gives you a +2 bonus when hiding small objects on your person.</p>
<Message tearaway />
</>};
const _piecemeal_weapon = {title: "Piecemeal weapon", jsx: <><h2 id="eq-misc-piecemeal_weapon-piecemeal-weapon">Piecemeal weapon</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_intrigue">Inner Sea Intrigue pg. 50</Link>  </p>
<Tabular format="misc" a="50" b="10" d="gear" />
<p>This set of belts, buttons, straps, and metal pieces can be disassembled and reassembled with 1 minute of effort to create any light or one-handed melee or martial weapon with which the assembler is proficient (no further <Link to="/skill/craft">Craft</Link> check is required). It can be used this way repeatedly.</p>
<p><Icons id="eq-misc-piecemeal_weapon-warning-icons" wrapper="prefixIcon" list={["warning"]} /> All weapons created with a piecemeal weapon have and cannot lose the <Link to="/misc/broken">broken</Link> condition. A piecemeal weapon can be used to create only a single weapon at a time, and it can't be enhanced to create magical weapons.</p>
<p><Icons id="eq-misc-piecemeal_weapon-def-icons" wrapper="prefixIcon" list={["def"]} /> A light weapon created with a piecemeal weapon grants a +4 bonus on <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> checks to hide it on one's person.</p>
</>};
const _pig_grease = {title: "Pig grease", jsx: <><h2 id="eq-misc-pig_grease-pig-grease">Pig grease</h2>
<p><strong>Sources</strong> <Link to="/source/goblins_of_golarion">Goblins of Golarion pg. 12</Link>  </p>
<Tabular format="misc" a="0.1" b="1" d="tools" />
<p>Maybe it's the wide heads, but more likely it's the lack of common sense that causes goblins to so often get stuck in narrow spaces. In such cases, a dose of pig grease is really helpful.</p>
<p><Icons id="eq-misc-pig_grease-def-icons" wrapper="prefixIcon" list={["def"]} /> An application of pig grease applied to the body grants a +2 circumstance bonus on all <Link to="/skill/escape_artist">Escape Artist</Link> checks for 1 hour.</p>
</>};
const _pig = {hasJL:true,title: "Pig", jsx: <><div className="jumpList" id="eq-misc-pig-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="eq-misc-pig-specific-mounts">Specific Mounts</InnerLink></li></ul></div><h2 id="eq-misc-pig-pig">Pig</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 80</Link>, <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 93</Link>  </p>
<Tabular format="misc" a="3-10 gp" b="100-300 lbs." c="x" d="pet" />
<p>Domesticated <Link to="/monster/pig">pigs</Link> are the descendents of wild boars, and are raised for their meat and hide, being among the most versatile and common farm animals.</p>
<h3 id="eq-misc-pig-specific-mounts" data-hash-target>Specific Mounts</h3>
<p><strong>Sources</strong> <Link to="/source/wilderness_origins">Wilderness Origins pg. 23</Link><br/>Each of the following listings details a specific breed of riding animal and provides a trait that grants an additional boon to the mount or its rider. The trait granted to a mount counts against a character's total maximum number of traits. If a knight replaces his mount, he effectively loses the old trait and gains the new mount's trait.</p>
<p><strong className="hl">Warthog:</strong> Hailing from the Mwangi Expanse, these broad-faced boars are considered unusually ugly, with enormous tusks and large "warts" (in truth, these fleshy facial protrusions are protective ridges). Despite that, those who have worked with them find warthogs easier to deal with than the wild boars of more northerly climes, as warthogs are more prone to flight than aggression. <strong className="hl">Associated Trait:</strong> <Link to="/trait/running_pig">Running Pig</Link>.</p>
<aside><p>Warthogs use the stats of <Link to="/monster/boar">boars</Link> and do not have published prices. They have been placed in the "pig" entry because of their similar nature. Consult your GM if you wish to buy one.</p>
</aside></>};
const _pirate_clothes_basic = {title: "Pirate clothes (basic)", jsx: <><h2 id="eq-misc-pirate_clothes_basic-pirate-clothes">Pirate clothes</h2>
<p><strong>Sources</strong> <Link to="/source/pirates_of_the_inner_sea">Pirates of the Inner Sea pg. 21</Link>  </p>
<Tabular format="misc" a="1 sp (basic), 30 gp (fancy)" b="2 lbs. (basic), 6 lbs. (fancy)" c="x" d="cloth" />
<p>Pirates can appear in a variety of clothing styles, but most wear a basic outfit consisting of a linen shirt, canvas knee-breeches, cotton stockings, and leather shoes (though some pirates prefer to go barefoot at sea). In addition, well-to-do pirates, particularly pirate captains, often add fancy touches to their outfits, such as colorful jackets of velvet or silk done up with brass buttons, tall leather boots, ruffled collars, and plumed hats. Sailors in warmer climates may instead go shirtless and wear nothing but loose pantaloons.</p>
</>};
const _pitcher = {title: "Pitcher", jsx: <><h2 id="eq-misc-pitcher-pitcher">Pitcher</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="0.02" b="5" d="gear" />
<p>This basic clay pitcher has a handle and an open top with a groove for easy pouring. It holds &frac12; gallon of liquid. The listed weight is for a pitcher filled with water, wine, or ale; empty, it weighs about &frac12; pound.</p>
</>};
const _piton = {title: "Piton", jsx: <><h2 id="eq-misc-piton-piton">Piton</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="0.1" b="0.5" d="gear" />
<p>A piton is an iron spike with a loop or ring on the end so you can tie a rope to it.</p>
</>};
const _planar_alchemical_catalyst = {title: "Planar alchemical catalyst", jsx: <><h2 id="eq-misc-planar_alchemical_catalyst-planar-alchemical-catalyst">Planar alchemical catalyst</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_elements">Blood of the Elements pg. 21</Link>  </p>
<Tabular format="misc" a="200" b="2" d="atool" />
<p>This vibrant, variegated gemstone is found naturally on the Elemental Plane of Earth but can also be artificially reproduced, albeit with a fair amount of difficulty. The <em>catalyst</em> is highly sought for its remarkable ability to enhance and alter alchemical tools and weapons.</p>
<p>As a <strong className="hl">move action</strong>, you can apply the <em>catalyst</em> to one of the following items to enhance or alter the alchemical item's effects. If the item is not used within 3 rounds, the benefit of the enhanced alchemical item is lost and the item reverts to normal. Once applied to an item, a <em>planar alchemical catalyst</em> is expended.</p>
<Block hl>
<Row><Cell link="/eq-weapon/alchemists_fire">Alchemist's Fire</Cell><Cell>The type of energy damage changes to acid, cold, or electricity (user's choice).</Cell></Row>
<Row><Cell link="/eq-weapon/flash_powder">Flash Powder</Cell><Cell>The DC of the Fortitude save increases to 15, and targets are <Link to="/misc/dazzled">dazzled</Link> for 1d4+1 rounds whether or not they succeed at their saving throw.</Cell></Row>
<Row><Cell link="/eq-weapon/holy_water">Holy Water</Cell><Cell>The splash area becomes <Link to="/rule/difficult_terrain">difficult terrain</Link> for undead and evil outsiders, and undead or evil outsiders that end their turn in the affected area take 2 points of damage. Both of these effects last 3 rounds.</Cell></Row>
<Row><Cell link="/eq-misc/impact_foam">Impact Foam</Cell><Cell>The foam does not dissolve when exposed to acid or water, and instead becomes a pliable-yet-rigid platform that can be dragged onto water and used as a makeshift raft for up to 5 Medium creatures. The 10-minute duration still applies.</Cell></Row>
<Row><Cell link="/eq-weapon/liquid_blade">Liquid Blade</Cell><Cell>The blade deals 2 points of <Link to="/rule/bleed">bleed</Link> damage on a hit (this does not stack with bleed damage from other sources).</Cell></Row>
<Row><Cell link="/eq-weapon/liquid_ice">Liquid Ice</Cell><Cell>In addition to its normal effects, the liquid ice acts as a <Link to="/eq-misc/smokestick">smokestick</Link>, except it emits dense white fog rather than smoke.</Cell></Row>
<Row><Cell link="/eq-weapon/shard_gel">Shard Gel</Cell><Cell>The shard gel remains embedded in the target on a direct hit, continuing to deal 1d3 points of damage each round after until the gel dissolves (5 rounds) or the target takes a full round action to remove it.</Cell></Row>
<Row><Cell link="/eq-weapon/tanglefoot_bag">Tanglefoot Bag</Cell><Cell>The DC of the Reflex saving throw increases to 17, the penalty on attack rolls is -3, and the tanglefoot bag can affect targets up to size category Huge.</Cell></Row>
<Row><Cell link="/eq-weapon/thunderstone">Thunderstone</Cell><Cell>In addition to being <Link to="/misc/deafened">deafened</Link>, targets that fail their Fortitude saves are <Link to="/misc/staggered">staggered</Link> for 1 round. Affected targets are deafened for 1d4 rounds whether or not they succeed at their saving throw.</Cell></Row></Block>
</>};
const _trappers_kit = {title: "Trapper's kit", jsx: <><h2 id="eq-misc-trappers_kit-trappers-kit">Trapper's kit</h2>
<p><strong>Sources</strong> <Link to="/source/dungeoneers_handbook">Dungeoneer's Handbook pg. 7</Link>  </p>
<Tabular format="misc" a="263" b="90" d="kits" />
<p>This kit is particularly useful for dungeon explorers who specialize in trapping or taming whatever vile quarry they find. A trapper's kit contains an <Link to="/eq-misc/average_lock">average lock</Link>, a <Link to="/eq-misc/bear_trap">bear trap</Link>, a container of <Link to="/eq-misc/bone_paste">bone paste</Link>, a <Link to="/eq-misc/cage">Small cage</Link>, a set of <Link to="/eq-misc/manacles">manacles</Link>, a <Link to="/eq-misc/marbles">bag of marbles</Link>, 50 feet of <Link to="/eq-misc/silk_rope">silk rope</Link>, two <Link to="/eq-weapon/tanglefoot_bag">tanglefoot bags</Link>, 50 feet of <Link to="/eq-misc/twine">twine</Link>, and a <Link to="/eq-misc/wire">wire</Link>.</p>
</>};
const _travel_cake_mix = {title: "Travel cake mix", jsx: <><h2 id="eq-misc-travel_cake_mix-travel-cake-mix">Travel cake mix</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>  </p>
<Tabular format="misc" a="0.1" b="1" d="food" />
<p>This mixture of flour, powdered milk, natron, sugar, and salt lasts for months in a sealed container. When mixed with water (eggs are optional), it creates a batter you can use to make biscuits (or other quickbreads such as pancakes, waffles, scones, or muffins) or a cake. One pound of travel cake mix makes a dozen biscuits.</p>
</>};
const _travelers_dictionary = {title: "Traveler's dictionary", jsx: <><h2 id="eq-misc-travelers_dictionary-travelers-dictionary">Traveler's dictionary</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" a="50" b="2" d="gear" />
<p>Each of these books references a specific language and has two sections. The first presents a wide variety of useful phrases and words in Common (arranged by category) followed by a phonetic representation of the same in the language that the book deals with. The second section provides an alphabetical (by phonetic spelling) collection of words and phrases in the second language and their approximate Common translation.</p>
<p><Icons id="eq-misc-travelers_dictionary-info-icons" wrapper="prefixIcon" list={["info"]} /> Using this book does not grant a bonus on rolls to communicate, but at the GM's discretion it can negate or reduce a penalty if the other creature is patient enough to wait for the translation.</p>
</>};
const _travelers_hookah = {title: "Traveler's hookah", jsx: <><h2 id="eq-misc-travelers_hookah-travelers-hookah">Traveler's hookah</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 18</Link>  </p>
<Tabular format="misc" a="1500" b="4" d="bm" />
<p>This portable <Link to="/eq-misc/hookah">hookah</Link> can be worn as a backpack, obviating the need to set the hookah down before filling it with water. Up to four creatures (including the wearer and any adjacent creatures) can use a traveler's hookah during the same round. While wearing a traveler's hookah, you can stopper the hookah's bowl valve as an <strong className="hl">immediate action</strong> to prevent unwanted individuals from using it until the valve is reopened as a <strong className="hl">free action</strong>. If you are knocked unconscious or otherwise fall prone while wearing a traveler's hookah, you must succeed at a DC 13 Reflex save or the hookah is smashed during the fall. A traveler's hookah can hold up to 5 doses of a single substance, and has four hoses.</p>
</>};
const _travelers_outfit = {title: "Traveler's outfit", jsx: <><h2 id="eq-misc-travelers_outfit-travelers-outfit">Traveler's outfit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="1" b="5" d="cloth" />
<p>This set of clothes consists of boots, a wool skirt or breeches, a sturdy belt, a shirt (perhaps with a vest or jacket), and an ample cloak with a hood.</p>
<Message tearaway />
</>};
const _travelers_pocket_watch = {title: "Traveler's pocket watch", jsx: <><h2 id="eq-misc-travelers_pocket_watch-travelers-pocket-watch">Traveler's pocket watch</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_stars">People of the Stars pg. 19</Link>  </p>
<Tabular format="misc" a="1000" b="1" d="tools" />
<p>This bulky, key-wound, pocket-sized clock has three faces, each with its own hour hand. Each face can be wound and calibrated separately to account for up to three different time zones (for local use) or even different day lengths (for interstellar use). It is accurate to within half an hour per day and must be wound daily.</p>
</>};
const _traveling_bee_hive = {title: "Traveling bee hive", jsx: <><h2 id="eq-misc-traveling_bee_hive-traveling-bee-hive">Traveling bee hive</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 206</Link>  </p>
<Tabular format="misc" a="10" b="10" d="animgear" />
<p>These straw baskets provide a portable home for bees. They are dome shaped, with a hole in the top that a smaller woven basket covers as a cap. This hole allows for the harvesting of small amounts of honey without destroying the entire hive. Believing that certain bees provide for a superior crop yield, some farmers pay beekeepers to travel to their farms with the bees.</p>
<p><Icons id="eq-misc-traveling_bee_hive-warning-icons" wrapper="prefixIcon" list={["warning"]} /> Destroying a traveling bee hive causes the bees to swarm, creating a 5-foot-radius cloud. A creature is <Link to="/misc/blinded">blinded</Link> and for as long as it remains in the cloud, and must succeed at a DC 12 Fortitude saving throw or become <Link to="/misc/sickened">sickened</Link> for 1 minute. The sickened condition is a poison effect.</p>
</>};
const _traveling_formula_book = {title: "Traveling formula book", jsx: <><h2 id="eq-misc-traveling_formula_book-traveling-formula-book">Traveling formula book</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 77</Link>  </p>
<Tabular format="misc" a="10" b="1" d="tools" />
<p>This is the alchemist equivalent of a <Link to="/eq-misc/traveling_spellbook">traveling spellbook</Link> for wizards (a traveling <Link to="/eq-misc/formula_book">formula book</Link> and a traveling spellbook are essentially the same item).</p>
</>};
const _traveling_garden = {title: "Traveling garden", jsx: <><h2 id="eq-misc-traveling_garden-traveling-garden">Traveling garden</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 206</Link>  </p>
<Tabular format="misc" a="200" b="500" d="kits" />
<p>This kit for a <Link to="/eq-misc/heavy_wagon">heavy wagon</Link> includes specialized boxes and pots for growing a wide range of plants, in addition to space for a couple of animals, such as goats, and their feed.</p>
<p><Icons id="eq-misc-traveling_garden-def-icons" wrapper="prefixIcon" list={["def"]} /> A traveling garden provides food and healing herbs. It functions similar to a <Link to="/eq-misc/healers_kit">healer's kit</Link>, providing up to five uses per day, and is never exhausted. In addition, those who ingest a daily variety of fresh herbs and vegetables from the garden gain a +1 bonus on saving throws against disease.</p>
</>};
const _traveling_spellbook = {title: "Traveling spellbook", jsx: <><h2 id="eq-misc-traveling_spellbook-traveling-spellbook">Traveling spellbook</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 77</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 185</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="10" b="1" d="tools" />
<p>A traveling <Link to="/eq-misc/spellbook">spellbook</Link> is less cumbersome than a normal one, but holds fewer spells. It has 50 pages. Some wizards prefer to travel with a smaller spellbook, omitting specialized spells that are rarely used on adventures. Others hide a traveling spellbook containing their most important spells, just in case.</p>
</>};
const _treasure_chest_small = {title: "Treasure chest (small)", jsx: <><h2 id="eq-misc-treasure_chest_small-treasure-chest">Treasure chest</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 12</Link>  </p>
<Tabular format="misc" a="7 gp (medium), 37 gp (huge), 15 gp (large), 3 gp (small)" b="50 lbs. (medium), 250 lbs. (huge), 100 lbs. (large), 25 lbs. (small)" c="x" d="gear" />
<p>A treasure chest is a common wooden <Link to="/eq-misc/chest">chest</Link> treated with resin to make the wood water-resistant. Metal bands, usually bronze to prevent rusting, are strapped around the treasure chest for extra reinforcement, and the <Link to="/eq-misc/lock">lock</Link> is also typically made of bronze.</p>
<p>A treasure chest uses the statistics of an ordinary wooden chest, but its hit points increase by 25% and its break DC increases by 2. Treasure chests are waterproof and withstand being buried better than ordinary chests</p>
</>};
const _trekking_pole = {title: "Trekking pole", jsx: <><h2 id="eq-misc-trekking_pole-trekking-pole">Trekking pole</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 244</Link>  </p>
<Tabular format="misc" a="15" b="2" d="gear" />
<p>This 5-foot-long pole is fitted with a metal spike at its base. A trekking pole is meant to assist with overland movement, particularly long hikes and travel through difficult terrain.</p>
<p><Icons id="eq-misc-trekking_pole-boost-icons" wrapper="prefixIcon" list={["boost"]} /> If you use a trekking pole as part of overland movement, you increase your distance traveled by 10% (so a creature with a 30-foot base speed travels 3&#8531; miles in 1 hour of walking, instead of just 3 miles). While traveling in areas of impaired movement - such as a trackless desert or a swamp trail - the increase to distance traveled while using a trekking pole increases to 25%.</p>
</>};
const _trephine = {title: "Trephine", jsx: <><h2 id="eq-misc-trephine-trephine">Trephine</h2>
<p><strong>Sources</strong> <Link to="/source/horror_adventures">Horror Adventures pg. 212</Link>  </p>
<Tabular format="misc" a="20" b="1" d="torture" />
<p>This surgical instrument has a serrated, circular blade that is used to bore holes into the skulls of patients to relieve cranial swelling from head trauma or, as some chirurgeons believe, release evil spirits. Use of a trephine takes 10 minutes, and deals 5 points of piercing damage to the subject creature. With a successful DC 25 <Link to="/skill/heal">Heal</Link> check, the user can heal up to 1d4 points of <Link to="/rule/ability_damage">ability damage</Link> to any one mental ability score caused by physical trauma to the head, such as the <em>critical</em> <Link to="/rule/called_shots">called shot</Link> or <em>debilitating blow</em> called shot, or it can cure the severe brain trauma inflicted by the <em>debilitating blow</em> called shot. If the user fails the check, the subject still takes 5 points of piercing damage. If the user fails the check by 5 or more, the subject instead takes 10 points of piercing damage and 1 point of damage each to its Intelligence, Wisdom, and Charisma scores.</p>
</>};
const _trespassers_boot = {title: "Trespasser's boot", jsx: <><h2 id="eq-misc-trespassers_boot-trespassers-boot">Trespasser's boot</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.8" b="2" d="tools" />
<p><Icons id="eq-misc-trespassers_boot-lower-icons" wrapper="prefixIcon" list={["lower"]} /> Consisting of a small wooden frame with inward-pointing barbed spikes, this trap is placed in a shallow pit just deep enough for a Medium-sized character's lower leg. When someone steps in the square, the boot catches and holds her leg. The target takes damage if she tries to move or if a <Link to="/skill/disable_device">Disable Device</Link> attempt to free her fails by 5 or more.</p>
<TrapInfo start id="trespassers-boot-trap" cr="&frac12;" pdc="20" dddc="20" manual trigger="location" eff="pit spikes (Atk +10 melee, 2d4); spikes hold the target in place; the trap can be escaped with a DC 20 Disable Device check, DC 20 Escape Artist check, or DC 24 Strength check">Trespasser's Boot</TrapInfo>
</>};
const _tribal_standard = {title: "Tribal standard", jsx: <><h2 id="eq-misc-tribal_standard-tribal-standard">Tribal standard</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 141</Link>  </p>
<Tabular format="misc" a="50" b="20" d="tools" />
<p>Mounted on a sturdy 15-foot pole, this flag inspires all orcs belonging to the tribe it represents.</p>
<p><Icons id="eq-misc-tribal_standard-aura-protect-icons" wrapper="prefixIcon" list={["aura","protect"]} /> As long as they are within 60 feet and can see the standard, they gain a +1 morale bonus on saving throws against fear effects. The standard must be carried in one hand by a member of the tribe to have any effect (it provides no bonus if hung on a wall, draped over a throne, and so on).</p>
<p><Icons id="eq-misc-tribal_standard-warning-icons" wrapper="prefixIcon" list={["warning"]} /> If the standard is brought low (such as by its bearer dropping it in the mud), defiled, destroyed, or captured, the tribe's members take a -1 penalty on attack rolls and saving throws versus fear effects for the next hour. If the orcs reclaim a captured standard, the penalties end and the bonus is restored.</p>
</>};
const _tricksters_kit = {title: "Trickster's kit", jsx: <><h2 id="eq-misc-tricksters_kit-tricksters-kit">Trickster's kit</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 7</Link>  </p>
<Tabular format="misc" a="474" b="23" d="kits" />
<p>For those brave enough to match wits with draconic intellects, this kit can help a dragonslayer sneak into or out of a dragon's lair or trick a dragon should the interloper be discovered. It includes a pot of <Link to="/eq-misc/alchemical_grease">alchemical grease</Link>, a <Link to="/eq-misc/board_game">board game</Link>, five <Link to="/eq-misc/candles">candles</Link>, a <Link to="/eq-misc/candle_lamp">candle lamp</Link>, a common <Link to="/eq-misc/snorkel">snorkel</Link>, <Link to="/eq-misc/fake_footprint_shoes">fake footprint shoes</Link>, a <Link to="/eq-misc/grappling_hook">grappling hook</Link>, a <Link to="/eq-misc/mirror">mirror</Link>, a <Link to="/eq-misc/periscope">periscope</Link>, a potion of <Link to="/spell/eagles_splendor">eagle's splendor</Link>, two <Link to="/eq-misc/sack">sacks</Link>, a <Link to="/eq-misc/scent_cloak">scent cloak</Link>, 50 feet of <Link to="/eq-misc/silk_rope">silk rope</Link>, a <Link to="/eq-misc/smokestick">smokestick</Link>, a dose of <Link to="/eq-weapon/sneezing_powder">sneezing powder</Link>, five <Link to="/eq-misc/tindertwig">tindertwigs</Link>, and 50 feet of <Link to="/eq-misc/twine">twine</Link>.</p>
</>};
const _troll_oil = {title: "Troll oil", jsx: <><h2 id="eq-misc-troll_oil-troll-oil">Troll oil</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 101</Link>  </p>
<Tabular format="misc" a="50" b="1" d="rem" />
<p><Icons id="eq-misc-troll_oil-def-aid-icons" wrapper="prefixIcon" list={["def","aid"]} /> This crimson liquid is viscous and tastes foul. If you drink it, for the next hour you automatically <Link to="/misc/stabilize">stabilize</Link> when reduced to negative hit points (unless the damage is sufficient to instantly kill you) and have a 50% chance each round to end any <Link to="/rule/bleed">bleed</Link> effect on you. If you take fire or acid damage, the benefits of troll oil are suspended for 1 round.</p>
<Tabular format="craftalch" a="30" />
</>};
const _troll_slayers_kit = {title: "Troll slayer's kit", jsx: <><h2 id="eq-misc-troll_slayers_kit-troll-slayers-kit">Troll slayer's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" a="30" b="17" d="kits" />
<p>This kit includes 1 vial of <Link to="/eq-weapon/alchemists_fire">alchemist's fire</Link>, 1 flask of <Link to="/eq-weapon/acid">acid</Link>, 10 <Link to="/eq-misc/torches">torches</Link>, one <Link to="/eq-misc/tindertwig">tindertwig</Link>, and 5 flasks of <Link to="/eq-misc/oil">oil</Link>.</p>
</>};
const _troll_styptic = {title: "Troll styptic", jsx: <><h2 id="eq-misc-troll_styptic-troll-styptic">Troll styptic</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 24</Link>, <Link to="/source/seekers_of_secrets">Seekers of Secrets pg. 43</Link>  </p>
<Tabular format="misc" a="100" b="x" d="rem" />
<p><em>Troll styptic</em> is used as a field treatment for wounds and bleeding, particularly where magical healing is not available.</p>
<p><Icons id="eq-misc-troll_styptic-aid-down-icons" wrapper="prefixIcon" list={["aid","down"]} /> When applied directly to wounds, this jar of paste grants a living creature <Link to="/umr/fast_healing">fast healing</Link> 2 for 2d4 rounds. While active, the <em>styptic</em> also closes any open wounds the subject receives, negating any <Link to="/rule/bleed">bleed</Link> effects that would affect the target. This is a painful cure, and the target must succeed at a DC 15 Fortitude save or be <Link to="/misc/sickened">sickened</Link> for the <em>styptic's</em> duration.</p>
<Tabular format="craftalch" a="25" />
</>};
const _tropical_kit = {title: "Tropical kit", jsx: <><h2 id="eq-misc-tropical_kit-tropical-kit">Tropical kit</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 9</Link>  </p>
<Tabular format="misc" a="120" b="6" d="kits" />
<p>This kit is intended for hot and moist environments such as jungles and warm marshes. It includes 1 dose each of <Link to="/eq-misc/antiplague">antiplague</Link> and <Link to="/eq-misc/antitoxin">antitoxin</Link>, five <Link to="/eq-misc/fishhook">fishhooks</Link>, a <Link to="/eq-misc/hammock">hammock</Link>, a <Link to="/eq-weapon/kukri">kukri</Link>, 1 dose of <Link to="/eq-misc/vermin_repellent">vermin repellent</Link>, and a <Link to="/eq-misc/water_purification_sponge">water purification sponge</Link>.</p>
</>};
const _tunnel_creeper = {title: "Tunnel creeper", jsx: <><h2 id="eq-misc-tunnel_creeper-tunnel-creeper">Tunnel creeper</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 11</Link>  </p>
<Tabular format="misc" a="280" b="1" d="atool" />
<p>This fist-sized cluster of aggressive fungus grows rapidly when placed against a solid surface and exposed to water, and can quietly bore a 5-foot-tall, 10-foot-deep tunnel in a straight line. The tunnel is supported by sturdy fungal tubes. A <em>tunnel creeper</em> cannot eat through metal or any material denser than common stone. A <em>tunnel creeper</em> takes 10 minutes to carve a tunnel through stone, or 5 minutes to carve through wood, after which the fungus withers and falls to the ground.</p>
<Tabular format="spontalch" a="brim100/mag90/cs35" b="fermentation" c="25" d="1 day" e="heat source" g="tool" />
</>};
const _turtle = {title: "Turtle", jsx: <><h2 id="eq-misc-turtle-turtle">Turtle</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 80</Link>  </p>
<Tabular format="misc" a="3" b="4" d="pet" />
<p>These <Link to="/monster/turtle">reptiles</Link> have bony shells that they can retreat into. They are sometimes kept as pets and used as <Link to="/ability/familiar">familiars</Link>, and in some places their flesh is eaten or used as an ingredient in medicines.</p>
</>};
const _tusk_blades = {title: "Tusk blades", jsx: <><h2 id="eq-misc-tusk_blades-tusk-blades">Tusk blades</h2>
<p><strong>Sources</strong> <Link to="/source/belkzen_hold_of_the_orc_hordes">Belkzen, Hold of the Orc Hordes pg. 39</Link>  </p>
<Tabular format="misc" a="50" b="10" d="animgear" />
<p>These metal caps must be specially fitted to a creature's horns or tusks; a blade reminiscent of a sword or axe head projects from each cap. If the creature makes a gore attack (including as part of a <Link to="/umr/powerful_charge">powerful charge</Link>), the attack deals both piercing and slashing damage, and has a critical threat range of 19-20 (this range can be increased by other effects). Tusk blades can be enhanced as melee weapons; the enhancement is applied to the creature's gore attack.</p>
</>};
const _twitch_tonic = {title: "Twitch tonic", jsx: <><h2 id="eq-misc-twitch_tonic-twitch-tonic">Twitch tonic</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 101</Link>  </p>
<Tabular format="misc" a="45" b="x" d="rem" />
<p><Icons id="eq-misc-twitch_tonic-def-icons" wrapper="prefixIcon" list={["def"]} /> This thick syrup is extracted from bitter herbs and enhanced by alchemy to ward against sleep, paralysis, and the <Link to="/misc/staggered">staggered</Link> condition. If you drink <em>twitch tonic,</em> you gain a +2 alchemical bonus on saving throws made against these effects for the next hour. If you drink <em>twitch tonic</em> while suffering from any of these effects, you may immediately roll another saving throw against the effect (with the +2 bonus); you may gain this particular benefit only once per day. You can administer <em>twitch tonic</em> to an unconscious or paralyzed creature as a <strong className="hl">full-round action</strong>, similar to administering a potion.</p>
<Tabular format="craftalch" a="25" />
</>};
const _undead_slayers_kit = {title: "Undead slayer's kit", jsx: <><h2 id="eq-misc-undead_slayers_kit-undead-slayers-kit">Undead slayer's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" a="402" b="7" d="kits" />
<p>This kit includes a <Link to="/eq-misc/wooden_holy_symbol">wooden holy symbol</Link>, a necklace of <Link to="/eq-misc/garlic">garlic</Link> bulbs, a <Link to="/eq-misc/hammer">hammer</Link>, a <Link to="/eq-weapon/wooden_stake">wooden stake</Link>, 2 flasks of <Link to="/eq-weapon/holy_water">holy water</Link>, one <Link to="/eq-misc/sunrod">sunrod</Link>, a potion of <Link to="/spell/lesser_restoration">lesser restoration</Link>, and a potion of <Link to="/spell/protection_from_evil">protection from evil</Link>.</p>
</>};
const _undead_survivors_kit = {title: "Undead survivor's kit", jsx: <><h2 id="eq-misc-undead_survivors_kit-undead-survivors-kit">Undead survivor's kit</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 17</Link>  </p>
<Tabular format="misc" a="900" b="3" d="kits" />
<p>Although this sturdy leather bandolier contains a few items to help combat undead foes, its primary purpose is to supply the right tools to recover from an undead attack and escape. This kit includes 4 potions of <Link to="/spell/hide_from_undead">hide from undead</Link>, a potion of <Link to="/spell/lesser_restoration">lesser restoration</Link>, 2 flasks of <Link to="/eq-weapon/holy_water">holy water</Link>, 2 doses of <Link to="/eq-weapon/holy_weapon_balm">holy weapon balm</Link>, a vial of <Link to="/eq-misc/soul_stimulant">soul stimulant</Link>, and 2 vials of <Link to="/eq-misc/twitch_tonic">twitch tonic</Link>.</p>
</>};
const _undeath_aid_kit = {title: "Undeath aid kit", jsx: <><h2 id="eq-misc-undeath_aid_kit-undeath-aid-kit">Undeath aid kit</h2>
<p><strong>Sources</strong> <Link to="/source/undead_slayers_handbook">Undead Slayer's Handbook pg. 9</Link>  </p>
<Tabular format="misc" a="500" b="0.5" d="kits" />
<p>This small leather satchel contains various alchemical remedies that treat common maladies caused by exposure to undead. An undeath aid kit contains 1 dose of each of the following alchemical remedies: <Link to="/eq-misc/antiplague">antiplague</Link>, <Link to="/eq-misc/antitoxin">antitoxin</Link>, <Link to="/eq-misc/padzahr">padzahr</Link>, <Link to="/eq-misc/soul_stimulant">soul stimulant</Link>, and <Link to="/eq-misc/twitch_tonic">twitch tonic</Link>.</p>
</>};
const _underground_survival_kit = {title: "Underground survival kit", jsx: <><h2 id="eq-misc-underground_survival_kit-underground-survival-kit">Underground survival kit</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 17</Link>  </p>
<Tabular format="misc" a="644" b="30" d="kits" />
<p>Pits, fissures, and errant magic might unexpectedly drop a traveler into underground tunnels. This backpack contains a variety of tools to survive an accidental subterranean expedition, including <Link to="/eq-misc/chalk">chalk</Link>, a <Link to="/eq-misc/climbers_kit">climber's kit</Link>, a <Link to="/eq-misc/compass">compass</Link>, a <Link to="/eq-misc/grappling_hook">grappling hook</Link>, a <Link to="/eq-misc/hammer">hammer</Link>, 5 <Link to="/eq-misc/piton">pitons</Link>, 100 feet of <Link to="/eq-misc/silk_rope">silk rope</Link>, and an <Link to="/eq-misc/everburning_torch">everburning torch</Link>. The kit also contains a potion of <Link to="/spell/darkvision">darkvision</Link> in the event light would draw unwanted attention. Since oozes are a common underground hazard, the kit also includes 2 <Link to="/eq-weapon/alkali_flask">alkali flasks</Link> and a dose of <Link to="/eq-misc/bladeguard">bladeguard</Link>.</p>
<p><Icons id="eq-misc-underground_survival_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Finally, a guidebook provides helpful information about underground flora and fauna, granting a +2 circumstance bonus on <Link to="/skill/knowledge_dungeoneering">Knowledge (dungeoneering)</Link> checks to identify the abilities and weaknesses of creatures encountered in that terrain.</p>
</>};
const _underwater_compass = {title: "Underwater compass", jsx: <><h2 id="eq-misc-underwater_compass-underwater-compass">Underwater compass</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_sea">Blood of the Sea pg. 19</Link>  </p>
<Tabular format="misc" a="20" b="0.5" d="gear" />
<p>This otherwise ordinary <Link to="/eq-misc/compass">compass</Link> is sealed inside a glass case amid a quantity of clear oil. The oil keeps the glass from cracking at high pressures, allowing the compass to function at any depth up to 1,000 feet.</p>
<p><Icons id="eq-misc-underwater_compass-boost-icons" wrapper="prefixIcon" list={["boost"]} /> An underwater compass grants you a +2 circumstance bonus on Survival checks to avoid becoming lost and also indicates your depth below the surface to the nearest increment of 20 feet.</p>
<p>Underwater compasses are not particularly durable and cannot be roughly handled. An underwater compass has a <Link to="/rule/hardness">hardness</Link> of 1, 2 hit points, and a break DC of 15.</p>
</>};
const _underwater_goggles = {title: "Underwater goggles", jsx: <><h2 id="eq-misc-underwater_goggles-underwater-goggles">Underwater goggles</h2>
<p><strong>Sources</strong> <Link to="/source/aquatic_adventures">Aquatic Adventures pg. 57</Link>  </p>
<Tabular format="misc" a="5" b="x" d="gear" />
<p><Icons id="eq-misc-underwater_goggles-boost-icons" wrapper="prefixIcon" list={["boost"]} /> These inexpensive, watertight goggles are essential protection for land-dwellers' eyes, particularly in salt water or water high in particulates. Any land-dweller wearing goggles can use visual <Link to="/skill/perception">Perception</Link> like an aquatic native.</p>
</>};
const _unstable_accelerant = {title: "Unstable accelerant", jsx: <><h2 id="eq-misc-unstable_accelerant-unstable-accelerant">Unstable accelerant</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 123</Link>  </p>
<Tabular format="misc" a="50" b="0.5" d="atool" />
<p><Icons id="eq-misc-unstable_accelerant-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A volatile mix of incendiary reagents, <em>unstable accelerant</em> can be thrown just like <Link to="/eq-weapon/alchemists_fire">alchemist's fire</Link>. In the hands of an <Link to="/class/alchemist">alchemist</Link>, a flask of <em>unstable accelerant</em> can be used as part of creating a bomb, increasing its fire damage by +1d6 points. It has no effect on bombs that do not deal fire damage. If the bomb lasts for more than an instant, the extra damage only applies to the first round's damage.</p>
<Tabular format="craftalch" a="25" />
</>};
const _valet = {title: "Valet", jsx: <><h2 id="eq-misc-valet-valet">Valet</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 99</Link>  </p>
<Tabular format="misc" a="1" b="x" d="lodgserv" />
<p>This title includes valets, butlers, lady's maids, ladies-in-waiting, secretaries, stewards, concierges, majordomos, manservants, bodyservants, and other skilled, trusted servants and employees who work closely with an employer or run a household or business, sometimes without direct supervision. The listed price is per day.</p>
</>};
const _vampire_slayers_kit = {title: "Vampire slayer's kit", jsx: <><h2 id="eq-misc-vampire_slayers_kit-vampire-slayers-kit">Vampire slayer's kit</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 99</Link>  </p>
<Tabular format="misc" a="500" b="8" d="kits" />
<p>This small, latched wooden case contains numerous tools and devices used in hunting and slaying vampires. It contains 10 cloves of <Link to="/eq-misc/garlic">garlic</Link>, four <Link to="/rule/masterwork_w">masterwork</Link> <Link to="/eq-weapon/wooden_stake">wooden stakes</Link>, a <Link to="/eq-misc/hammer">hammer</Link>, a silvered <Link to="/eq-misc/mirror">mirror</Link>, 4 vials of <Link to="/eq-weapon/holy_water">holy water</Link>, 1 application of <Link to="/magic-wondrous/silversheen">silversheen</Link>, and a <Link to="/eq-misc/holy_symbol">masterwork holy symbol</Link>. It also contains numerous regents and powders used for treating wounds and making wards, salves, and other concoctions.</p>
<p><Icons id="eq-misc-vampire_slayers_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> In addition to its general usefulness, when displayed, a vampire slayer's kit grants its owner a +2 bonus on all Charisma-based skill checks made to investigate or seek out vampires.</p>
</>};
const _vapors_of_easy_breath = {title: "Vapors of easy breath", jsx: <><h2 id="eq-misc-vapors_of_easy_breath-vapors-of-easy-breath">Vapors of easy breath</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 25</Link>  </p>
<Tabular format="misc" a="75" b="3" d="rem" />
<p>This waxy ball of resin and herbs is stored in a large glass jar or other airtight container.</p>
<p><Icons id="eq-misc-vapors_of_easy_breath-aura-def-icons" wrapper="prefixIcon" list={["aura","def"]} /> When the jar is opened, it instantly evaporates into a soothing vapor that renders the lungs of any adjacent creatures resistant to inhaled poisons, diseases, and irritants such as choking smoke. Each creature within 5 feet of the jar when it is opened gains a +5 alchemical bonus on saving throws against such effects for the next 10 minutes. If already affected by an airborne affliction, an affected creature can immediately attempt another saving throw against the effect (with the +5 bonus); a creature can attempt only one such additional saving throw in a 24-hour period.</p>
<Tabular format="spontalch" a="myrrh60/salt50/ge60" b="congelation" c="25" d="10 minutes" f="alchemist's lab" g="remedy" />
</>};
const _varisian_idol = {title: "Varisian idol", jsx: <><h2 id="eq-misc-varisian_idol-varisian-idol">Varisian idol</h2>
<p><strong>Sources</strong> <Link to="/source/varisia_birthplace_of_legends">Varisia, Birthplace of Legends pg. 15</Link>, <Link to="/source/rise_of_the_runelords_players_guide">Rise of the Runelords Player's Guide pg. 11</Link>, <Link to="/source/curse_of_the_crimson_throne_players_guide">Curse of the Crimson Throne Player's Guide pg. 12</Link>  </p>
<Tabular format="misc" a="75" b="1" d="gear" />
<p>Scavenged from mysterious monuments, these depictions of forgotten figures and nameless spirits are often sold as good luck charms, but most commoners don't know that they can also be used to augment magic. Seven types of Varisian idols exist; those that affect evocation, transmutation, and illusion are the most common. Varisians associate each type of idol with their peoples' names for the various schools of magic.</p>
<p><Icons id="eq-misc-varisian_idol-boost-icons" wrapper="prefixIcon" list={["boost"]} /> If used as an additional material component when casting a spell the idol affects, a Varisian idol increases the effect of that spell. Using multiple idols to cast a spell has no additional effect. A Varisian idol is destroyed after one use.</p>
<Block size="simple" hl>
<Row><Cell>Avaria</Cell><Cell>When used to cast <Link to="/spell/bears_endurance">bear's endurance</Link>, <Link to="/spell/bulls_strength">bull's strength</Link>, <Link to="/spell/cats_grace">cat's grace</Link>, <Link to="/spell/eagles_splendor">eagle's splendor</Link>, <Link to="/spell/foxs_cunning">fox's cunning</Link>, or <Link to="/spell/owls_wisdom">owl's wisdom</Link>, the spell grants a +5 enhancement bonus to the affected ability score.</Cell></Row>
<Row><Cell>Avidais</Cell><Cell>When used to cast a spell that allows you to make a dispel check (such as <Link to="/spell/dispel_magic">dispel magic</Link> or <Link to="/spell/mages_disjunction">mage's disjunction</Link>), you gain a +2 bonus on that check.</Cell></Row>
<Row><Cell>Carnasia</Cell><Cell>When used to cast any spell of the charm subschool, a threatened target does not gain the usual +5 bonus on its saving throw to resist the effect.</Cell></Row>
<Row><Cell>Idolis</Cell><Cell>When used to cast <Link to="/spell/summon_monster">summon monster</Link> or <Link to="/spell/summon_natures_ally">summon nature's ally</Link>, the summoned creature's maximum hit points increase by +2 for every Hit Die it possesses.</Cell></Row>
<Row><Cell>Ragario</Cell><Cell>When used to cast a spell that deals energy damage, you gain a +2 bonus on caster level checks made to overcome spell resistance.</Cell></Row>
<Row><Cell>Vangloris</Cell><Cell>When used to cast a spell of the glamer subschool with a duration measured in minutes or less (such as <Link to="/spell/displacement">displacement</Link> or <Link to="/spell/invisibility">invisibility</Link>), the effects of that spell persist for 1 round longer than normal.</Cell></Row>
<Row><Cell>Voratalo</Cell><Cell>When used to cast a spell of the necromancy school that deals hit point damage, you also deal a number of points of <Link to="/rule/bleed">bleed</Link> damage equal to the spell level. This bleed effect lasts for 5 rounds.</Cell></Row></Block>
</>};
const _vault_altimeter = {title: "Vault altimeter", jsx: <><h2 id="eq-misc-vault_altimeter-vault-altimeter">Vault altimeter</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_darklands">Heroes of the Darklands pg. 20</Link>  </p>
<Tabular format="misc" a="10" b="0.5" d="gear" />
<p><Icons id="eq-misc-vault_altimeter-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This altimeter has been specially calibrated for the Darklands and can be used to measure how deep you are beneath the surface. It grants a +2 circumstance bonus on <Link to="/skill/survival">Survival</Link> checks to navigate underground.</p>
</>};
const _vector_ink = {title: "Vector ink", jsx: <><h2 id="eq-misc-vector_ink-vector-ink">Vector ink</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 9</Link>  </p>
<Tabular format="misc" a="60" b="x" d="atool" />
<p>This specialized <Link to="/eq-misc/ink">ink</Link> can be mixed with a contact poison to make the poison last longer on paper. Once applied to a sheet of paper, the ink remains slightly tacky and keeps the poison effective for up to 1 week. Any creature that touches the writing (such as while opening a closed book or unraveling a scroll) must save against the contact poison. Once a creature has come in contact with the <em>vector ink,</em> the ink is expended. A single vial of <em>vector ink</em> is enough to write a single page of text on standard-sized parchment.</p>
<Tabular format="spontalch" a="lunary7/gold7/urea6" b="digestion" c="20" d="1 day" e="heat source" g="tool" />
</>};
const _veil = {title: "Veil", jsx: <><h2 id="eq-misc-veil-veil">Veil</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_high_court">Heroes of the High Court pg. 28</Link>, <Link to="/source/people_of_the_sands">People of the Sands pg. 29</Link>  </p>
<Tabular format="misc" a="40" b="x" d="cloth" />
<p>Whether made of sheer gauze or thicker material, a veil is useful for hiding one's facial expressions.</p>
<p><Icons id="eq-misc-veil-boost-down-def-icons" wrapper="prefixIcon" list={["boost","down","def"]} /> While worn, a veil grants a +2 circumstance bonus on <Link to="/skill/bluff">Bluff</Link> checks; however, the wearer treats all other creatures as having <Link to="/rule/concealment">concealment</Link>. The wearer has a 50% chance to avoid <Link to="/umr/gaze">gaze</Link> attacks, as if averting his eyes.</p>
</>};
const _venom_trap = {title: "Venom trap", jsx: <><h2 id="eq-misc-venom_trap-venom-trap">Venom trap</h2>
<p><strong>Sources</strong> <Link to="/source/dirty_tactics_toolbox">Dirty Tactics Toolbox pg. 21</Link>  </p>
<Tabular format="misc" a="300" b="10" d="gear" />
<p>A venom trap is a special <Link to="/eq-misc/bear_trap">bear trap</Link> that includes a reservoir that can hold up to 3 doses of injury poison, and a pump system designed to recoat the trap as a trapped target struggles to escape it. The spring-loaded, hinged jaws of the trap are attached to a chain, which in turn is secured to a spike driven into the ground to ensure that the victim cannot simply crawl away.</p>
<p>Prying open the jaws or pulling the spike from the ground requires a successful DC 21 Strength check. On a failed check, the jaws are coated in a dose of poison from the reservoir and clamp back shut, making another attack against the trapped target.</p>
<p>The venom trap can make only one attack each round. The base CR of a venom trap is 2, but the CR varies depending on the poison used.</p>
<TrapInfo start id="venom-trap-trap" cr="Varies" pdc="15" dddc="21" manual trigger="location" eff="Atk +11 melee (2d6+4 plus poison); sharp jaws spring shut around the creature's ankle and halve the creature's base speed (or hold the creature immobile if the trap is attached to a solid object); the creature can escape with a successful DC 20 Disable Device check, DC 22 Escape Artist check, or DC 26 Strength check">Venom Trap</TrapInfo>
</>};
const _venombane_lozenges = {title: "Venombane lozenges", jsx: <><h2 id="eq-misc-venombane_lozenges-venombane-lozenges">Venombane lozenges</h2>
<p><strong>Sources</strong> <Link to="/source/potions_and_poisons">Potions and Poisons pg. 31</Link>  </p>
<Tabular format="misc" a="35" b="x" d="rem" />
<p>These faintly glowing lozenges often come in a discrete brown pouch.</p>
<p><Icons id="eq-misc-venombane_lozenges-def-icons" wrapper="prefixIcon" list={["def"]} /> A single <em>venombane lozenge</em> lasts for 5 minutes after being placed in a creature's mouth. During this time, the user gains a cumulative +1 alchemical bonus on saving throws against poisons every minute for 5 minutes. At the end of the 5 minutes, the <em>lozenge</em> dissolves and its effects end. If at any time the user becomes poisoned while under the effects of a <em>lozenge</em> that has not dissolved, she can crush the <em>lozenge</em> to immediately gain the benefits for 1 round as if it had lasted its full duration. Using a <em>lozenge</em> in this way immediately ends the effect.</p>
</>};
const _ventriloquists_dummy = {title: "Ventriloquist's dummy", jsx: <><h2 id="eq-misc-ventriloquists_dummy-ventriloquists-dummy">Ventriloquist's dummy</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 251</Link>  </p>
<Tabular format="misc" a="100" b="7" d="gear" />
<p>A ventriloquist's dummy is made of finely sculpted and painted wood, shaped and dressed like a typical humanoid, and sized at roughly 2 feet. An insert in the back of the dummy allows a Small or Medium creature to manipulate it with one arm.</p>
<p><Icons id="eq-misc-ventriloquists_dummy-boot-icons" wrapper="prefixIcon" list={["boot"]} /> When used as part of a routine, a ventriloquist's dummy adds a +2 circumstance bonus on <Link to="/skill/perform">Perform</Link> (comedy) checks.</p>
</>};
const _vermin_repellent = {title: "Vermin repellent", jsx: <><h2 id="eq-misc-vermin_repellent-vermin-repellent">Vermin repellent</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 101</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="5" b="x" d="rem" />
<p>This vile-smelling white paste keeps vermin at bay if spread on your skin.</p>
<p><Icons id="eq-misc-vermin_repellent-def-icons" wrapper="prefixIcon" list={["def"]} /> Normal-sized (Fine) vermin avoid you. Swarms of vermin must make a successful DC 15 Fortitude saving throw in order to enter your square. <em>Vermin repellent</em> has no adverse effect on vermin of Small size or larger, though if an attacking vermin has a choice of targets that are respectively covered and not covered in <em>repellent,</em> it usually chooses the creatures without <em>repellent.</em> Once applied, <em>vermin repellent</em> remains effective for 4 hours or until you spend 1 round washing it off.</p>
<p><Icons id="eq-misc-vermin_repellent-down-icons" wrapper="prefixIcon" list={["down"]} /> <em>Vermin repellent</em> counts as a strong scent, allowing creatures with the <Link to="/umr/scent">scent</Link> ability to detect it at a greater range.</p>
<Tabular format="craftalch" a="20" />
</>};
const _vest = {title: "Vest", jsx: <><h2 id="eq-misc-vest-vest">Vest</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="1 sp-50 gp" b="&frac12; lb." c="x" d="cloth" />
<p>Much like hats, vests appear in almost all cultures. Though the basic design remains the same, they vary wildly in cut, color, and function. The difference between the court vests of Taldor and the dancing vests of Varisia is quite striking.</p>
</>};
const _veterinarians_kit = {title: "Veterinarian's kit", jsx: <><h2 id="eq-misc-veterinarians_kit-veterinarians-kit">Veterinarian's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 77</Link>  </p>
<Tabular format="misc" a="25" b="1" d="tools" />
<p><Icons id="eq-misc-veterinarians_kit-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This item is the equivalent of a <Link to="/eq-misc/healers_kit">healer's kit</Link>, except its materials are especially suitable for treating common animals (cats, dogs, goats, oxen, sheep, and so on). It provides a +3 circumstance bonus on <Link to="/skill/heal">Heal</Link> checks to treat animals, but only a +1 circumstance bonus on Heal checks on other creatures. A veterinarian's kit is exhausted after 10 uses.</p>
</>};
const _vial = {title: "Vial", jsx: <><h2 id="eq-misc-vial-vial">Vial</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="1" b="x" d="gear" />
<p>A vial is made out of glass or steel and holds 1 ounce of liquid.</p>
</>};
const _vigil_cap = {title: "Vigil cap", jsx: <><h2 id="eq-misc-vigil_cap-vigil-cap">Vigil cap</h2>
<p><strong>Sources</strong> <Link to="/source/dungeoneers_handbook">Dungeoneer's Handbook pg. 25</Link>  </p>
<Tabular format="misc" a="400" b="4" d="tools" />
<p>A vigil cap is built like a <Link to="/eq-misc/tinkers_cap">tinker's cap</Link>, but with shades and wideview mirrors instead of magnifying lenses. The helmet's arms can be adjusted (as a <strong className="hl">full-round action</strong> that provokes attacks of opportunity) into one of the following modes at a given time:</p>
<blockquote>
<p><Icons id="eq-misc-vigil_cap-boost-icons" wrapper="prefixIcon" list={["boost"]} /> <strong className="hl">All-Around Perspective:</strong> When properly angled, the mirrors grant the wearer a better view of his surroundings and attacking foes. In this mode, the helmet grants a +2 circumstance bonus on reactive sight-based <Link to="/skill/perception">Perception</Link> checks.</p>
<p><Icons id="eq-misc-vigil_cap-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> <strong className="hl">Indirect Observation:</strong> Intended to protect against <Link to="/umr/gaze">gaze</Link> attacks, this mode combines shades positioned to block forward vision with mirrors angled to let the wearer see around him. Any time he would normally have to attempt a saving throw against a gaze attack, there is a 75% chance he doesn't need to attempt the save. Because of the wearer's obscured vision, however, all foes gain partial <Link to="/rule/concealment">concealment</Link> (10% miss chance) against him.</p>
<p><Icons id="eq-misc-vigil_cap-def-icons" wrapper="prefixIcon" list={["def"]} /> <strong className="hl">Shades:</strong> With the mirrors tucked aside, the shades provide a +2 circumstance bonus on saving throws against effects that blind or dazzle.</p>
</blockquote>
</>};
const _vigilantes_kit = {title: "Vigilante's kit", jsx: <><h2 id="eq-misc-vigilantes_kit-vigilantes-kit">Vigilante's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 234</Link>  </p>
<Tabular format="misc" a="8" b="22" d="kits" />
<p>This kit includes a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, a <Link to="/eq-misc/blanket">blanket</Link>, <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), and a <Link to="/eq-misc/waterskin">waterskin</Link>.</p>
</>};
const _vine_tube = {title: "Vine tube", jsx: <><h2 id="eq-misc-vine_tube-vine-tube">Vine tube</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_the_first_world">Legacy of the First World pg. 7</Link>  </p>
<Tabular format="misc" a="40" b="x" d="atool" />
<p>This sealed copper tube contains a packet of alchemical fertilizer and several sprouted seedlings from the First World. Once shaken and opened as a <strong className="hl">standard action</strong>, the tube exudes a multitude of vines that spill into an adjacent square for 3 rounds. Left alone, these vines create an area of <Link to="/rule/difficult_terrain">difficult terrain</Link> in the square, but a creature holding the tube can shape the vines as they emerge into a crude tool, piece of furniture, or other object of wood or rope weighing 20 pounds or less with a successful DC 10 <Link to="/skill/craft">Craft</Link> (baskets or carpentry) check. The vine construct lasts for 10 minutes before crumbling to pieces.</p>
<Tabular format="craftalch" a="25" />
</>};
const _vivifying_moxibustion_needles = {title: "Vivifying moxibustion needles", jsx: <><h2 id="eq-misc-vivifying_moxibustion_needles-vivifying-moxibustion-needles">Vivifying moxibustion needles</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 25</Link>  </p>
<Tabular format="misc" a="85" b="x" d="rem" />
<p><Icons id="eq-misc-vivifying_moxibustion_needles-power-icons" wrapper="prefixIcon" list={["power"]} /> These needles of dried and augmented mugwort ignite at one end when removed from the alcohol in which they are stored. A set of <em>vivifying moxibustion needles</em> can be used to perform a healing procedure on a willing or helpless creature with a successful DC 15 <Link to="/skill/heal">Heal</Link> check and 1 hour of effort. Failing the check by 4 or less indicates that nothing happens, while failure by 5 or more deals 1d4 points of damage to the subject.</p>
<p><Icons id="eq-misc-vivifying_moxibustion_needles-def-icons" wrapper="prefixIcon" list={["def"]} /> If the procedure is performed successfully, the subject gains a +2 alchemical bonus on Fortitude saves against diseases, cold effects, and effects that deal Dexterity or Strength damage for the next 24 hours. If the patient is affected by an ongoing effect that can be resisted with a successful Fortitude save, he can attempt an immediate saving throw to end the effect (using the +2 alchemical bonus if applicable); this final benefit can be gained only once per day.</p>
<Tabular format="spontalch" a="phos20/ge60/mw30" b="filtration" c="25" d="10 minutes" f="filter" g="remedy" />
</>};
const _vomit_capsule = {title: "Vomit capsule", jsx: <><h2 id="eq-misc-vomit_capsule-vomit-capsule">Vomit capsule</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 208</Link>  </p>
<Tabular format="misc" a="12" b="x" d="atool" />
<p>These small capsules consist of a concentrated mix of nausea-inducing herbs. To use a capsule, you bite down and ingest its contents, which almost immediately cause you to projectile vomit. The vomiting lasts 1 full round, during which you can take no other actions. The following round you recover fully, and suffer no other ill effects.</p>
<p>These capsules are most often used by rogues working in teams to create distractions and spectacles in order to draw people's attention away from their activities, as well as by those interested in faking illness, such as pugilists trying to throw fights or criminals seeking to create chaos during an arrest.</p>
<Tabular format="craftalch" a="15" />
</>};
const _wading_boots = {title: "Wading boots", jsx: <><h2 id="eq-misc-wading_boots-wading-boots">Wading boots</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 245</Link>  </p>
<Tabular format="misc" a="50" b="2" d="cloth" />
<p>These waterproof boots are felt lined and have a thin layer of metal around the soles. The top of each boot ends just before the knee, with a cord for tying the top shut over clothing or exposed skin.</p>
<p><Icons id="eq-misc-wading_boots-boost-icons" wrapper="prefixIcon" list={["boost"]} /> These boots assist in prolonged hikes through deep mud or shallow pools, granting the wearer a +1 circumstance bonus on <Link to="/skill/profession">Profession</Link> (fisher) checks while fishing in shallow water.</p>
</>};
const _waffle_iron_common = {title: "Waffle iron (common)", jsx: <><h2 id="eq-misc-waffle_iron_common-waffle-iron">Waffle iron</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" a="1 gp (common), 2,501 gp (mithral)" b="5 lbs. (common), 2&frac12; lbs. (mithral)" c="x" d="gear" />
<p>This pair of hinged metal plates is decorated with studs to add texture to the pastry cakes you cook with it. You pour batter on it, close it, and place it on a fire or stove to cook. Some waffle irons have plates that imprint the waffle with a noble's coat of arms, a religious symbol, or a country's flag.</p>
<p>A mithral waffle iron almost always bears a specific insignia rather than the generic waffle pattern. As with other mithral cookware, food rarely sticks to a mithral waffle iron.</p>
</>};
const _wagon = {hasJL:true,title: "Wagon", jsx: <><div className="jumpList" id="eq-misc-wagon-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="eq-misc-wagon-light-wagon">Light Wagon</InnerLink></li><li><InnerLink toTop to="eq-misc-wagon-medium-wagon">Medium Wagon</InnerLink></li><li><InnerLink toTop to="eq-misc-wagon-heavy-wagon">Heavy Wagon</InnerLink></li><li><InnerLink toTop to="eq-misc-wagon-wagon">Wagon</InnerLink></li></ul></div><h2 id="eq-misc-wagon-wagon">Wagon</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 87</Link>  </p>
<p>This four-wheeled open vehicle is used for transporting heavy loads. It includes the <Link to="/eq-misc/harness">harness</Link> needed to pull it. There are three common varieties of wagon.</p>
<h3 id="eq-misc-wagon-light-wagon" data-hash-target>Light Wagon</h3>
<Tabular format="misc" id="light" a="50" f="0.02" d="trans" e="Land" />
<p>Wagons of this type are most commonly employed by farmers and craftsmen transporting their goods short distances or by venders in and around cities. A light wagon carries up to 1,000 pounds of cargo and requires two Medium creatures or one Large creature to pull it.</p>
<h3 id="eq-misc-wagon-medium-wagon" data-hash-target>Medium Wagon</h3>
<Tabular format="misc" id="medium" a="75" f="0.02" d="trans" e="Land" />
<p>Wagons of this type are typically employed for heavy duty work, often in agricultural, mining, or construction settings. A medium wagon can carry up to 2,000 pounds of cargo and requires four Medium or two Large creatures to pull it.</p>
<h3 id="eq-misc-wagon-heavy-wagon" data-hash-target>Heavy Wagon</h3>
<Tabular format="misc" id="heavy" a="100" f="0.03" d="trans" e="Land" />
<p>Wagons of this type are large, four-wheeled vehicles primarily used in caravans to transport goods over long stretches of territory. A heavy wagon carries up to 4,000 pounds of cargo, and is pulled by either eight Medium creatures or four Large creatures.</p>
<h3 id="eq-misc-wagon-wagon" data-hash-target>Wagon</h3>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159, 163</Link>  </p>
<Tabular format="misc" id="basic" a="35" b="400" d="gear" />
<p>A four-wheeled, open vehicle for transporting heavy loads. Two <Link to="/eq-misc/horse">horses</Link> (or other beasts of burden) must draw it. A wagon comes with the harness needed to pull it.</p>
</>};
const _wall_hook = {title: "Wall hook", jsx: <><h2 id="eq-misc-wall_hook-wall-hook">Wall hook</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_sea">Blood of the Sea pg. 19</Link>  </p>
<Tabular format="misc" a="0.2" b="0.5" d="gear" />
<p>While surface dwellers sometimes use all manner of wall hooks to hang items for decoration or convenience, wall hooks are essential underwater to prevent loose objects from simply drifting away with the currents and tides. These hooks are found throughout underwater settlements and buildings to help the aquatic inhabitants keep track of their belongings.</p>
</>};
const _wandermeal_per_day = {title: "Wandermeal (per day)", jsx: <><h2 id="eq-misc-wandermeal_per_day-wandermeal-per-day">Wandermeal (per day)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.01" b="0.5" d="food" />
<p><Icons id="eq-misc-wandermeal_per_day-warning-icons" wrapper="prefixIcon" list={["warning"]} /> This tough, dried cake is a halfling invention made from flour, water, and spices. Wandermeal keeps for months without spoiling, travels well, and fills the belly. However, eating it for over a week without other nutrients requires the eater to make a daily Fortitude saving throw (DC 15 + 1 for each additional day) or be <Link to="/misc/sickened">sickened</Link>. The effect ends 1 day after more nutritious food is eaten. The listed price is for a day's worth of food.</p>
</>};
const _war_spirit_pouch = {title: "War spirit pouch", jsx: <><h2 id="eq-misc-war_spirit_pouch-war-spirit-pouch">War spirit pouch</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 141</Link>  </p>
<Tabular format="misc" a="50" b="x" d="rem" />
<p>This tiny bundle of sacred herbs and bones supposedly attracts the attention of helpful battle-spirits.</p>
<p><Icons id="eq-misc-war_spirit_pouch-def-icons" wrapper="prefixIcon" list={["def"]} /> By crushing the <em>pouch</em> as a <strong className="hl">standard action</strong>, an <Link to="/race/orc">orc</Link> (or a creature from a suitably warlike culture) gains 1d4+1 temporary hit points. These temporary hit points go away after 10 minutes. A creature can only benefit from 1 <em>spirit pouch</em> at a time. Once used, the <em>spirit pouch</em> is destroyed.</p>
<Tabular format="craftalch" a="20" />
</>};
const _warding_ash = {title: "Warding ash", jsx: <><h2 id="eq-misc-warding_ash-warding-ash">Warding ash</h2>
<p><strong>Sources</strong> <Link to="/source/undead_slayers_handbook">Undead Slayer's Handbook pg. 15</Link>  </p>
<Tabular format="misc" a="100" b="0.5" d="atool" />
<p>This flaky compound of blessed ashes is steeped in juniper berries, giving it a warm, chestnut color.</p>
<p><Icons id="eq-misc-warding_ash-lower-icons" wrapper="prefixIcon" list={["lower"]} /> Unintelligent undead instinctively recoil upon touching <em>warding ash.</em> If an unintelligent undead creature moves into a space covered in <em>warding ash,</em> it must immediately end its movement in that space (Reflex DC 14 negates).</p>
<p>A singe dose of <em>warding ash</em> is enough to cover a 5-foot-square space. Applying <em>warding ash</em> is a <strong className="hl">move action</strong> that provokes attacks of opportunity. The <em>warding ash</em> becomes inert 1 minute after being laid, or after the <em>ash</em> is disturbed in any way (such as being stepped on by a creature).</p>
<Tabular format="craftalch" a="25" />
</>};
const _warka_jar = {title: "Warka jar", jsx: <><h2 id="eq-misc-warka_jar-warka-jar">Warka jar</h2>
<p><strong>Sources</strong> <Link to="/source/merchants_manifest">Merchant's Manifest pg. 26</Link>  </p>
<Tabular format="misc" a="2" b="0.5" d="gear" />
<p>This 2-foot-tall, vase-shaped object is inspired by the huge warka towers found in inland areas of Senghor and other parts of the Mwangi Expanse. The warka jar is made of lightweight and elastic juncus stalks woven into a crisscross pattern. A fine mesh hangs inside and collects water condensation.</p>
<p><Icons id="eq-misc-warka_jar-info-icons" wrapper="prefixIcon" list={["info"]} /> Placing a warka jar outside overnight collects enough fresh water for a single creature to survive for one day. When not in use, the warka jar can be collapsed into a pocket-sized cube for easy transportation.</p>
</>};
const _warpriests_kit = {title: "Warpriest's kit", jsx: <><h2 id="eq-misc-warpriests_kit-warpriests-kit">Warpriest's kit</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 206</Link>  </p>
<Tabular format="misc" a="16" b="31" d="kits" />
<p>This kit includes a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/bedroll">bedroll</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, a cheap <Link to="/eq-misc/holy_text">holy text</Link>, a <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, an <Link to="/eq-misc/iron_pot">iron pot</Link>, a <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/rope">rope</Link>, <Link to="/eq-misc/soap">soap</Link>, a <Link to="/eq-misc/spell_component_pouch">spell component pouch</Link>, <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), a <Link to="/eq-misc/waterskin">waterskin</Link>, and a <Link to="/eq-misc/wooden_holy_symbol">wooden holy symbol</Link>.</p>
</>};
const _warship = {title: "Warship", jsx: <><h2 id="eq-misc-warship-warship">Warship</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 87</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="25000" f="0.2" d="trans" e="Sea" />
<p>This 100-foot-long ship has a single mast, although oars can also propel it. It has a crew of 60 to 80 rowers. This <Link to="/rule/wv_warship">ship</Link> can carry 160 soldiers, but not for long distances, since there isn't room for supplies to support that many people. A warship cannot make sea voyages and sticks to the coast. It is not used for cargo. It moves about 2&frac12; miles per hour when being rowed or under sail.</p>
</>};
const _wasp_metheglin = {title: "Wasp metheglin", jsx: <><h2 id="eq-misc-wasp_metheglin-wasp-metheglin">Wasp metheglin</h2>
<p><strong>Sources</strong> <Link to="/source/merchants_manifest">Merchant's Manifest pg. 4</Link>  </p>
<Tabular format="misc" a="400" b="2" d="food" />
<p>A rare breed of wasp produces the honey used to make this spiced, mead-like drink.</p>
<p><Icons id="eq-misc-wasp_metheglin-boost-icons" wrapper="prefixIcon" list={["boost"]} /> For 1 hour after consuming a glass of wasp metheglin (this takes 1 round), the drinker is quick to respond to harm, gaining a +1 alchemical bonus on attack rolls against any creature that has damaged her with an attack within the previous round. This bonus does not stack with itself.</p>
<p>A typical bottle holds four glasses' worth of metheglin.</p>
</>};
const _waspguts = {title: "Waspguts", jsx: <><h2 id="eq-misc-waspguts-waspguts">Waspguts</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_intrigue">Inner Sea Intrigue pg. 50</Link>  </p>
<Tabular format="misc" a="100" b="2" d="atool" />
<p><Icons id="eq-misc-waspguts-touch-icons" wrapper="prefixIcon" list={["touch"]} /> This golden, oily alchemical reagent can be applied to any surface or delivered as a touch attack (the wielder exposes herself unless she uses a glove and disposes of it afterward).</p>
<p><Icons id="eq-misc-waspguts-lower-icons" wrapper="prefixIcon" list={["lower"]} /> A creature or object marked with <em>waspguts</em> attracts angry insects. Vermin within 30 feet attack the target over other available creatures. Wasps are affected at a range of up to 1 mile; in most environments where wasps live, the target is stung by at least one wild wasp per hour. The effect lasts 8 hours or until washed or scraped off (a <strong className="hl">full-round action</strong>).</p>
<p><Icons id="eq-misc-waspguts-splash-icons" wrapper="prefixIcon" list={["splash"]} /> Waspguts can also be thrown as a <Link to="/rule/splash_weapon">splash weapon</Link>. A direct hit deals no damage, but exposes the target to the <em>waspguts'</em> effects.</p>
<Tabular format="craftalch" a="20" />
</>};
const _waster = {title: "Waster", jsx: <><h2 id="eq-misc-waster-waster">Waster</h2>
<p><strong>Sources</strong> <Link to="/source/melee_tactics_toolbox">Melee Tactics Toolbox pg. 21</Link>  </p>
<Tabular format="misc" a="1 gp" b="varies" c="x" d="tools" />
<p>A <em>waster</em> is a heavily weighted wooden practice weapon, used as a way to build endurance and expertise with a specific weapon. All wasters are designed to emulate a specific melee weapon (such as a <Link to="/eq-weapon/kukri">kukri</Link> <em>waster</em> or a <Link to="/eq-weapon/greatsword">greatsword</Link> <em>waster</em>), and weigh twice as much as the weapons they emulate.</p>
<p><Icons id="eq-misc-waster-def-icons" wrapper="prefixIcon" list={["def"]} /> Using a <em>waster</em> to hone your combat techniques requires 1 hour of practice and a DC 15 combat maneuver check. If you succeed at the check, you gain a +2 circumstance bonus to your CMD against combat maneuvers targeting weapons you wield that match the <em>waster</em> your practiced with. This bonus lasts for 24 hours.</p>
</>};
const _watchmans_kit = {title: "Watchman's kit", jsx: <><h2 id="eq-misc-watchmans_kit-watchmans-kit">Watchman's kit</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_streets">Heroes of the Streets pg. 13</Link>  </p>
<Tabular format="misc" a="3" b="10" d="kits" />
<p>This kit includes a badge (tin <Link to="/eq-misc/brooch">brooch</Link> worth 5 sp), <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, a <Link to="/eq-misc/shield_sconce">shield sconce</Link>, a <Link to="/eq-misc/signal_whistle">signal whistle</Link>, and <Link to="/eq-misc/torches">torches</Link> (10).</p>
</>};
const _water_clock = {title: "Water clock", jsx: <><h2 id="eq-misc-water_clock-water-clock">Water clock</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="1000" b="200" d="gear" />
<p>This large, bulky contrivance gives the time accurately to within half an hour per day since it was last set. It requires a source of water, and it must be kept still because it marks time by the regulated flow of droplets of water.</p>
</>};
const _water_purification_sponge = {title: "Water purification sponge", jsx: <><h2 id="eq-misc-water_purification_sponge-water-purification-sponge">Water purification sponge</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 103</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="25" b="1" d="atool" />
<p>This fist-sized blue sponge absorbs up to 1 pint of water; squeezing the water out of the <em>sponge</em> filters and purifies it, making it safe for drinking, washing, and similar activities. Filling and emptying the <em>sponge</em> is a <strong className="hl">full-round action</strong>. The filtration is enough to remove mundane impurities and common diseases, but does nothing to protect against poisons, magic, and other exotic threats. Each <em>sponge</em> can cleanse 25 pints of water before deteriorating and becoming useless.</p>
<Tabular format="craftalch" a="15" />
</>};
const _waterproof_bag = {title: "Waterproof bag", jsx: <><h2 id="eq-misc-waterproof_bag-waterproof-bag">Waterproof bag</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.5" b="0.5" d="gear" />
<p>This leather <Link to="/eq-misc/sack">sack</Link> sealed with tar or pitch keeps delicate items from being ruined by water. Items kept inside remain relatively dry, making the bag ideal for carrying maps, scrolls, spellbooks, and the like, although the bag is not impervious and can only be completely immersed for 10 rounds before enough water seeps in to ruin such items.</p>
</>};
const _waterskin = {title: "Waterskin", jsx: <><h2 id="eq-misc-waterskin-waterskin-or-wineskin">Waterskin (or wineskin)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 75</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="1" b="4" d="gear" />
<p>This bag is made of an animal bladder or treated leather. It is watertight and holds about &frac12; gallon of liquid. The listed weight is for a waterskin full of water; empty, it weighs about 2 pounds.</p>
</>};
const _wax_key_blank = {title: "Wax key blank", jsx: <><h2 id="eq-misc-wax_key_blank-wax-key-blank">Wax key blank</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="15" b="0.5" d="gear" />
<p>This two-sided case contains a soft wax that readily takes and keeps an impression of an object pressed between the two halves, creating an excellent mold of the item. A skilled artisan may then make a copy of the item from the mold (destroying the mold in the process).</p>
<p>Making an impression surreptitiously requires a DC 25 <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> check.</p>
</>};
const _weapon_blanch_adamantine = {title: "Weapon blanch (adamantine)", jsx: <><h2 id="eq-misc-weapon_blanch_adamantine-weapon-blanch">Weapon blanch</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 103</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 184</Link>  </p>
<Tabular format="misc" a="100 gp (adamantine), 20 gp (cold iron), 5 gp (silver)" b="&frac12; lb." c="x" d="atool" />
<p>These silver, alchemical powders have a gritty consistency, appearing at first glance to be simple metal shavings. When poured on a weapon and placed over a hot flame for a full round, however, they melt and form a temporary coating on the weapon. The blanching gives the weapon the ability to bypass one kind of material-based damage reduction, such as adamantine, cold iron, or silver.</p>
<p>The blanching remains effective until you make a successful attack with the weapon. Each dose of blanching can coat one weapon or up to 10 pieces of ammunition. Only one kind of weapon blanch can be on a weapon at one time, though a weapon made of one special material (such as adamantine) can have a different material blanch (such as silver), and counts as both materials for the first successful hit.</p>
<Tabular format="craftalch" a="25 (adamantine), DC 20 (cold iron or silver)" />
</>};
const _weapon_blanch_ghost_salt = {title: "Weapon blanch (ghost salt)", jsx: <><h2 id="eq-misc-weapon_blanch_ghost_salt-weapon-blanch-ghost-salt">Weapon blanch (ghost salt)</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_field_guide">Pathfinder Society Field Guide pg. 48</Link>  </p>
<Tabular format="misc" a="200" b="0.5" d="atool" />
<p>This gritty alchemical powder is made from exotic minerals mixed with an infusion crafted from the ectoplasmic remains of destroyed incorporeal undead. When rubbed onto a weapon that is then placed over a hot flame for a full round, <em>ghost salt</em> melts and forms a temporary coating on the weapon.</p>
<p>The blanching gives the weapon the ability to do full damage to incorporeal creatures, even if the weapon itself is nonmagical. An application of <em>ghost salt</em> remains effective until the weapon makes a successful attack. Each dose of weapon blanch can coat one weapon or up to 10 pieces of ammunition. Only one kind of <Link to="/eq-misc/weapon_blanch_adamantine">weapon blanch</Link> can be on a weapon at one time.</p>
</>};
const _weapon_cord = {title: "Weapon cord", jsx: <><h2 id="eq-misc-weapon_cord-weapon-cord">Weapon cord</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 183</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.1" b="x" d="gear" />
<p>Weapon cords are 2-foot-long leather straps that attach your weapon to your wrist.</p>
<p><Icons id="eq-misc-weapon_cord-info-icons" wrapper="prefixIcon" list={["info"]} /> If you drop your weapon or are disarmed, you can recover it as a <strong className="hl">move action</strong>, and it never moves any farther away from you than an adjacent square. However, you cannot switch to a different weapon without first untying the cord (a <strong className="hl">full-round action</strong>) or cutting it (a <strong className="hl">move action</strong> or an attack, <Link to="/rule/hardness">hardness</Link> 0, 1 hit point).</p>
<p>Unlike with a <Link to="/eq-armorenh/locked_gauntlet">locked gauntlet</Link>, you can still use a hand with a weapon cord, though a dangling weapon may interfere with finer actions.</p>
</>};
const _weasel = {title: "Weasel", jsx: <><h2 id="eq-misc-weasel-weasel">Weasel</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 80</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="2 gp" b="8 oz." c="x" d="pet" />
<p>These Tiny animals eat smaller animals and can be found in nearly any environment. They are clever and curious, traits that are magnified when they are kept as <Link to="/ability/familiar">familiars</Link>. Many varieties of <Link to="/monster/weasel">weasel</Link> exude a strong musky odor. This description also applies to similar animals, such as ferrets, minks, polecats, and stoats.</p>
</>};
const _wet_suit = {title: "Wet suit", jsx: <><h2 id="eq-misc-wet_suit-wet-suit">Wet suit</h2>
<p><strong>Sources</strong> <Link to="/source/aquatic_adventures">Aquatic Adventures pg. 57</Link>  </p>
<Tabular format="misc" a="8" b="4" d="cloth" />
<p>This relatively aquadynamic wet suit is designed for surface-dwellers exploring the deeps, with waterproof pockets to help keep important items dry.</p>
</>};
const _whale_oil = {title: "Whale oil", jsx: <><h2 id="eq-misc-whale_oil-whale-oil">Whale oil</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_north">People of the North pg. 28</Link>  </p>
<Tabular format="misc" a="0.2" b="1" d="gear" />
<p>A common source of illumination in the Lands of the Linnorm Kings, 1 pint of whale oil burns for 10 hours in a <Link to="/eq-misc/lantern">lantern</Link> or <Link to="/eq-misc/lamp">lamp</Link>. It otherwise functions as normal <Link to="/eq-misc/oil">oil</Link>.</p>
</>};
const _wheelchair = {title: "Wheelchair", jsx: <><h2 id="eq-misc-wheelchair-wheelchair">Wheelchair</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 13</Link>  </p>
<Tabular format="misc" a="20" b="25" d="gear" />
<p>This device is a chair, typically made from wood, with large wheels attached on either side. A wheelchair can seat a single Medium or Small creature. When seated in a wheelchair, you can propel yourself along a reasonably flat surface at your base speed as a <strong className="hl">move action</strong>, so long as you have at least one hand free. Moving twice in a round or taking the <Link to="/rule/run">run</Link> action requires you to have both hands free. Moving uphill or over rough terrain halves the speed you move in a wheelchair, and certain terrain (such as fallen logs) may be entirely impassable. A wheelchair has <Link to="/rule/hardness">hardness</Link> 5 and 30 hit points.</p>
</>};
const _whet_bone = {title: "Whet bone", jsx: <><h2 id="eq-misc-whet_bone-whet-bone">Whet bone</h2>
<p><strong>Sources</strong> <Link to="/source/animal_archive">Animal Archive pg. 12</Link>  </p>
<Tabular format="misc" a="0.1" b="2" d="animgear" />
<p>This hardened mixture of animal marrow and minerals is shaped into a long bone.</p>
<p><Icons id="eq-misc-whet_bone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When chewed upon by a creature for no fewer than 15 minutes, a whet bone grants the creature a +1 bonus on its next damage roll the first time it hits with a bite attack. This only works on nonmagical bite attacks.</p>
</>};
const _whetstone = {title: "Whetstone", jsx: <><h2 id="eq-misc-whetstone-whetstone">Whetstone</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>  </p>
<Tabular format="misc" a="0.02" b="1" d="gear" />
<p>A whetstone allows you to sharpen a blade by sliding it against the stone at a precise angle.</p>
<p><Icons id="eq-misc-whetstone-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Honing a blade with a whetstone requires about 15 minutes of work and grants the weapon a +1 bonus on your damage roll the first time you hit with it. This only works on nonmagical blades.</p>
</>};
const _whip_training = {title: "Whip, training", jsx: <><h2 id="eq-misc-whip_training-whip-training">Whip, training</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 76</Link>  </p>
<Tabular format="misc" a="5" b="2" d="animgear" />
<p>This short lash has a reach of only 10 feet, but is otherwise identical to a normal <Link to="/eq-weapon/whip">whip</Link>.</p>
<p><Icons id="eq-misc-whip_training-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The wielder gains a +2 circumstance bonus on <Link to="/skill/handle_animal">Handle Animal</Link> checks to <em>push</em> a trained animal and on <Link to="/skill/intimidate">Intimidate</Link> checks made to demoralize any animal as long as the animal is within the whip's reach. When using the whip to demoralize a trained animal, the wielder may choose to <Link to="/misc/fascinated">fascinate</Link> the animal rather than causing it to become shaken for the same duration as the shaken condition, but the fascinate effect ends if line of sight between the wielder and the animal is broken.</p>
</>};
const _whiskey_cup = {title: "Whiskey (cup)", jsx: <><h2 id="eq-misc-whiskey_cup-whiskey-cup">Whiskey (cup)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>  </p>
<Tabular format="misc" a="0.1" b="0.5" d="food" />
<p>Whiskey is a distilled beverage made from fermented grain mash (typically barley, corn, malt, rye, or wheat) aged in a wooden cask. The longer the drink ages in the cask, the smoother the final product.</p>
</>};
const _whistle_signal = {title: "Whistle (signal)", jsx: <><h2 id="eq-misc-whistle_signal-whistle">Whistle</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 57</Link>, <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 183</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 158</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="8 sp (signal), 9 sp (silent)" b="&mdash; (signal), &mdash; (silent)" c="x" d="gear" />
<p>With a DC 5 <Link to="/skill/perform">Perform</Link> (wind) check, you can use a whistle to signal the same sorts of situations as signal horns. A whistle's piercing report can be clearly heard (<Link to="/skill/perception">Perception</Link> DC 0) up to a quarter-mile away. For each quarter-mile beyond, Perception checks to hear a whistle take a -2 penalty.</p>
<p>Silent whistles that only animals and other creatures with keen hearing can hear also exist.</p>
<p><strong className="hl">Also see:</strong> <Link to="/eq-misc/beast_whistle">Beast whistle</Link>, <Link to="/eq-misc/beast_hunter_whistle">beast-hunter whistle</Link>, <Link to="/eq-misc/cave_whistle">cave whistle</Link>, and <Link to="/eq-misc/sherrifs_whistle">sherrif's whistle</Link>.</p>
</>};
const _wig = {title: "Wig", jsx: <><h2 id="eq-misc-wig-wig">Wig</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 89</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="5 gp-500 gp" b="&frac12; lb.-4 lbs." c="x" d="cloth" />
<p>False hair comes in many forms, from the severe coif of a judge to the towering confection adorning a noble to the simple curls worn by a housewife whose hair is thinning. Wigs can be found for sale in any major city and can be special-ordered in most towns. As they are usually made of hair, the available colors are likely limited by the locally predominant hair color, but others can be obtained by applying dye.</p>
</>};
const _wild_blood_concoction = {title: "Wild-blood concoction", jsx: <><h2 id="eq-misc-wild_blood_concoction-wild-blood-concoction">Wild-blood concoction</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 27</Link>  </p>
<Tabular format="misc" a="100" b="x" d="conc" />
<p><Icons id="eq-misc-wild_blood_concoction-boost-down-icons" wrapper="prefixIcon" list={["boost","down"]} /> This coppery-tasting substance causes your adrenaline production to spike, granting you a +2 alchemical bonus on melee damage rolls with natural and manufactured weapons. The concoction weakens your self-preservation urges and imparts a -2 penalty to your AC.</p>
</>};
const _wilderness_wanderer_package = {title: "Wilderness wanderer package", jsx: <><h2 id="eq-misc-wilderness_wanderer_package-wilderness-wanderer-package">Wilderness wanderer package</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 5</Link>  </p>
<Tabular format="misc" a="1000" b="108.5" d="kits" />
<p>This equipment package is appropriate for any lightly-armored combatant in the wild, such as a barbarian, hunter, or ranger. If the PC can cast spells, add a <Link to="/eq-misc/spell_component_pouch">spell component pouch</Link> and <Link to="/eq-misc/holly_and_mistletoe">holly and mistletoe</Link>. The GM might consider altering which weapon is masterwork, based on the PC's specialization. For example, an archery-focused ranger might prefer a masterwork composite longbow over a masterwork greataxe.</p>
<Block size="simple" hl>
<Row><Cell>Armor</Cell><Cell><Link to="/eq-armor/light_wooden_quickdraw_shield">Light wooden quickdraw shield</Link>, <Link to="/rule/masterwork_a">masterwork</Link> <Link to="/eq-armor/studded_leather_armor">studded leather armor</Link>.</Cell></Row>
<Row><Cell>Weapons</Cell><Cell><Link to="/eq-material/cold_iron">Cold iron</Link> <Link to="/eq-weapon/flail">flail</Link>, <Link to="/eq-weapon/composite_longbow">composite longbow</Link> with 20 arrows, <Link to="/rule/masterwork_w">masterwork</Link> <Link to="/eq-weapon/greataxe">greataxe</Link>, <Link to="/eq-weapon/short_sword">short sword</Link>.</Cell></Row>
<Row><Cell>Combat Gear</Cell><Cell><Link to="/eq-weapon/alchemists_fire">Alchemist's fire</Link> (2), <Link to="/eq-misc/antitoxin">antitoxin</Link>, potion of <Link to="/spell/keen_senses">keen senses</Link>, <Link to="/eq-misc/sunrod">sunrods</Link> (3).</Cell></Row>
<Row><Cell>Other Gear</Cell><Cell><Link to="/eq-misc/backpack">Backpack</Link>, <Link to="/eq-misc/bedroll">bedroll</Link>, <Link to="/eq-misc/belt_pouch">belt pouch</Link>, <Link to="/eq-misc/chalk">chalk</Link> (5 pieces), <Link to="/eq-misc/climbers_kit">climber's kit</Link>, <Link to="/eq-misc/cold_weather_outfit">cold-weather outfit</Link>, <Link to="/eq-misc/fishhook">fishhook</Link>, <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/pole">pole</Link> (10 ft.), <Link to="/eq-misc/shovel">shovel</Link>, <Link to="/eq-misc/signal_whistle">signal whistle</Link>, <Link to="/eq-misc/silk_rope">silk rope</Link> (50 ft.), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), <Link to="/eq-misc/waterskin">waterskin</Link>, 2 sp.</Cell></Row>
<Row><Cell>Total Weight</Cell><Cell>108.5 lbs. (63.25 lbs. for a Small character).</Cell></Row></Block>
</>};
const _wind_chime = {title: "Wind chime", jsx: <><h2 id="eq-misc-wind_chime-wind-chime">Wind chime</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 251</Link>  </p>
<Tabular format="misc" a="1" b="1" d="gear" />
<p>Made up of a series of suspended bells, tubes, or rods, a wind chime is constructed out of metal or wood. Often hung outside buildings by the superstitious to deter spirits, a wind chime can also act as a makeshift alarm.</p>
</>};
const _wind_platform = {title: "Wind platform", jsx: <><h2 id="eq-misc-wind_platform-wind-platform">Wind platform</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 27</Link>  </p>
<Tabular format="misc" a="5000" b="1600" d="trans" e="Air" />
<p>A rare and dangerous marvel from the strange nation of Alkenstar, this light, airborne device is held aloft by a huge buoyant balloon which is attached by chains to an open-air wicker basket.</p>
<p>A wind platform is so-called because it remains at the mercy of the winds, as it has no propulsion system of its own and can therefore not be used as much more than an airborne watchtower or platform for the deployment of siege engines.</p>
<p>The basket of a wind platform can hold as many as six Medium creatures and two Large direct-fire <Link to="/main/equipment_siege_engines">siege engines</Link>, or any combination of smaller creatures and siege engines occupying the same space. The platform cannot withstand a carried weight of more than 3,000 lbs.</p>
<p>A wind platform has AC 4, <Link to="/umr/hardness">hardness</Link> 5, and 250 hp, and takes double damage from acid and fire attacks. When reduced to half its total hit points (125 hp) the platform begins to descend at a rate of 20 ft. per round. When reduced to one-quarter its total hit points (62 hp), the rate of descent increases to 60 ft. per round. When destroyed, all creatures and items on the wind platform simply <Link to="/rule/fall">fall</Link> as normal.</p>
</>};
const _windup_music_box = {title: "Windup music box", jsx: <><h2 id="eq-misc-windup_music_box-windup-music-box">Windup music box</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 245</Link>  </p>
<Tabular format="misc" a="25" b="0.5" d="gear" />
<p>A tiny crank protrudes from this small wooden box. After its crank is turned for 1 round, the box produces a pleasing melody for 4 rounds, as the pins on a revolving cylinder inside the box pluck the tuned teeth of a steel comb.</p>
</>};
const _wine_common_pitcher = {title: "Wine (common, pitcher)", jsx: <><h2 id="eq-misc-wine_common_pitcher-wine">Wine</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 159</Link>  </p>
<Tabular format="misc" a="2 sp (common, pitcher), 10 gp (fine, bottle)" b="6 lbs. (common, pitcher), 1&frac12; lbs. (fine, bottle)" c="x" d="food" />
<p>Wine is made from fermented fruit juice, usually grapes, but also sometimes berries, apples, or even rice (sake). The lower listed price is for unremarkable common wine and the higher is for significantly finer wine, though wine from certain vintners (and specific years) may fetch much higher prices.</p>
<p>In colder climates, wine is often mulled with fruit, spices, honey, and almonds and served as a warming beverage during the winter.</p>
</>};
const _wing_cloak = {title: "Wing cloak", jsx: <><h2 id="eq-misc-wing_cloak-wing-cloak">Wing cloak</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 159</Link>  </p>
<Tabular format="misc" a="1200" b="1" d="cloth" />
<p>This strange piece of equipment only works for <Link to="/race/sylph">sylphs</Link> and similar creatures, whose light, airy bodies can be borne upon the winds. Looking like a fine silk traveler's cloak, a wing cloak is secretly reinforced with a series of wooden struts that, when locked into place, stretch the cloak's fabric into a rudimentary wing.</p>
<p><Icons id="eq-misc-wing_cloak-power-def-icons" wrapper="prefixIcon" list={["power","def"]} /> Arranging the struts into a wing or reversing the change is a <strong className="hl">move action</strong>. When the cloak is shaped into a wing, the wearer can make a DC 15 <Link to="/skill/fly">Fly</Link> check to <Link to="/rule/fall">fall</Link> safely from any height without taking falling damage, as if using <Link to="/spell/feather_fall">feather fall</Link>.</p>
<p><Icons id="eq-misc-wing_cloak-power-icons" wrapper="prefixIcon" list={["power"]} /> When falling, the wearer may make an additional DC 15 Fly check to glide, moving 5 feet laterally for every 20 feet she falls.</p>
<p>Readying and using a wing cloak requires two hands and provokes an attack of opportunity. A wing cloak has <Link to="/rule/hardness">hardness</Link> 0 and 5 hit points. If the wing cloak is broken, the Fly DCs to use it increase by +10.</p>
</>};
const _wing_hobble = {title: "Wing hobble", jsx: <><h2 id="eq-misc-wing_hobble-wing-hobble">Wing hobble</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 27</Link>  </p>
<Tabular format="misc" a="75 gp" b="1-20 lbs." c="x" d="gear" />
<p>This large weight is attached to a sharp steel hook which doubles as a carabiner. Once the steel hook is punched through the skin of a flying creature's wing, the carabiner locks shut. The weight then acts as an anchor, unbalancing the creature's wings, which prevents the creature from flying.</p>
<p><Icons id="eq-misc-wing_hobble-lower-icons" wrapper="prefixIcon" list={["lower"]} /> The application of wing hobbles causes 1d4 points of piercing damage, and does not permanently disable the creature should the hobble be removed. A wing hobble can be attached to a <Link to="/rule/pinned">pinned</Link> creature's wing with a successful <Link to="/rule/grapple">grapple</Link> check. Removing a wing hobble from a creature's wing is a <strong className="hl">full-round action</strong> that provokes attacks of opportunity and requires the use of two hands.</p>
</>};
const _wing_hooks = {title: "Wing hooks", jsx: <><h2 id="eq-misc-wing_hooks-wing-hooks">Wing hooks</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 13</Link>  </p>
<Tabular format="misc" a="150" b="2" d="tools" />
<p>These wooden braces hook on to a <Link to="/race/gathlain">gathlain's</Link> wings to help in clinging to ivy, tree limbs, or other surfaces with significant handholds. Many wing hooks are decorated with intricate carvings.</p>
<p><Icons id="eq-misc-wing_hooks-power-icons" wrapper="prefixIcon" list={["power"]} /> A gathlain wearing wing hooks can cling to a surface with a Climb DC of 10 or lower without effort, and can safely sleep there. The wing hooks leave the gathlain's arms free while attempting <Link to="/skill/climb">Climb</Link> checks on such surfaces.</p>
</>};
const _wing_oil = {title: "Wing oil", jsx: <><h2 id="eq-misc-wing_oil-wing-oil">Wing oil</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 165</Link>  </p>
<Tabular format="misc" a="1" b="x" d="rem" />
<p><Icons id="eq-misc-wing_oil-def-icons" wrapper="prefixIcon" list={["def"]} /> <Link to="/race/tengu">Tengus</Link> mix special salves to protect their feathers from the elements. A one-ounce vial of <em>wing oil</em> gives a feathered creature a +1 bonus on all saving throws to resist the effects of <Link to="/rule/cold">cold weather</Link>. Its effects last 24 hours.</p>
<Tabular format="craftalch" a="20" />
</>};
const _wing_sheaths = {title: "Wing sheaths", jsx: <><h2 id="eq-misc-wing_sheaths-wing-sheaths">Wing sheaths</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory_2">Adventurer's Armory 2 pg. 13</Link>  </p>
<Tabular format="misc" a="10" b="10" d="gear" />
<p>Wing sheaths are protective coverings created from thick fabric or canvas. The sheaths are designed to tightly cover a pair of wings to keep them hidden beneath a cloak or loose-fitting clothing.</p>
<p>Noticing hidden wings bound within wing sheaths requires a successful DC 20 <Link to="/skill/perception">Perception</Link> check. Donning or removing wing sheaths requires 1 minute, or a <strong className="hl">full-round action</strong> with assistance. Wing sheaths can be burst with a successful DC 22 Strength check.</p>
</>};
const _wing_staff = {title: "Wing staff", jsx: <><h2 id="eq-misc-wing_staff-wing-staff">Wing staff</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_intrigue">Inner Sea Intrigue pg. 50</Link>  </p>
<Tabular format="misc" a="1000" b="6" d="gear" />
<p>This <Link to="/eq-weapon/quarterstaff">quarterstaff</Link> can unfold two sails on each side to become a simple glider that takes up no more space than its wielder.</p>
<p><Icons id="eq-misc-wing_staff-power-icons" wrapper="prefixIcon" list={["power"]} /> With a successful DC 10 <Link to="/skill/fly">Fly</Link> check as a <strong className="hl">full-round action</strong>, any Small or Medium creature holding the unfurled glider can glide downward at a 45-degree angle in a straight or diagonal line at a speed of 60 feet per round. Unfolding the wings is a <strong className="hl">full-round action</strong>.</p>
<p><Icons id="eq-misc-wing_staff-down-icons" wrapper="prefixIcon" list={["down"]} /> The wing staff imposes a -4 penalty on Fly checks because of its poor maneuverability and cannot be used to fly at other angles.</p>
<p><Icons id="eq-misc-wing_staff-info-icons" wrapper="prefixIcon" list={["info"]} /> A character may gain an advantage in an appropriate terrain tile during a <Link to="/rule/pursuit">pursuit</Link>, such as taking a shortcut by gliding over a forest. A wing staff's sails have AC 9 and <Link to="/rule/hardness">hardness</Link> 0, and take double damage from acid and fire attacks. The sails have 20 hit points; if they take 9 points of damage, the sails and the staff gain the <Link to="/misc/broken">broken</Link> condition, and the sails don't function until repaired.</p>
<p>When the sails are furled, a wing staff functions as a normal quarterstaff and can be enhanced as normal (this doesn't affect the sails), though if the staff gains the broken condition, the sails are also broken.</p>
</>};
const _winged_fetish_pharasma = {title: "Winged fetish", jsx: <><h2 id="eq-misc-winged_fetish_pharasma-winged-fetish">Winged fetish</h2>
<p><strong>Sources</strong> <Link to="/source/faiths_of_balance">Faiths of Balance pg. 25</Link>  </p>
<Tabular format="misc" a="50" b="x" d="foci" e="Pharasma" />
<p>This amulet is made of a dulled dagger wrapped with feathers. When activated, it protects the wearer against undead creatures.</p>
<p><Icons id="eq-misc-winged_fetish_pharasma-def-icons" wrapper="prefixIcon" list={["def"]} /> The first time the wearer is subject to an attack from an undead creature that requires a saving throw (such as disease, paralysis, or energy drain), the amulet gives the wearer a sacred (if activated with positive energy) or profane (if activated with negative energy) bonus on her saving throw against that attack. This bonus is equal to the number of dice of the activating cleric's <Link to="/ability/channel_energy">channel energy</Link> ability. The amulet remains charged until its magic is used or 1 hour has passed.</p>
</>};
const _winterbite = {title: "Winterbite", jsx: <><h2 id="eq-misc-winterbite-winterbite">Winterbite</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 155</Link>, <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 10</Link>  </p>
<Tabular format="misc" a="20" b="x" d="herb" e="11" f="1d4 doses" g="any cold" h={<>A dose of winterbite must be dried near an open flame in which certain alchemically treated sawdust and wood chips are burned. This requires a successful DC 12 <Link to="/skill/craft">Craft</Link> (alchemy) check and 1 hour.</>} i={<><Icons id="eq-misc-winterbite-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When held under the nose and crushed (which takes a <strong className="hl">standard action</strong>), a dose of prepared winterbite releases a pungent, sweet odor that clears the sinuses and sharpens the senses. For the next hour, the user of a dose of prepared winterbite gains a +2 alchemical bonus on scent-based <Link to="/skill/perception">Perception</Link> checks.</>} />
<p>The white-veined leaves of this minty sprig carry a pleasant and soothing scent.</p>
</>};
const _wire_saw_adamantine = {hasJL:true,title: "Wire saw (adamantine)", jsx: <><div className="jumpList" id="eq-misc-wire_saw_adamantine-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="eq-misc-wire_saw_adamantine-adamantine-wire-saw">Adamantine Wire Saw</InnerLink></li></ul></div><h2 id="eq-misc-wire_saw_adamantine-wire-saw">Wire saw</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" id="saw" a="30" b="x" d="gear" />
<p>This flexible saw consists of an abrasive wire hooked to two metal rings. By feeding the wire around a deadbolt or small door bar, you can use the rings to quietly saw through the obstruction. The saw takes 10 minutes to cut through a 2-inch piece of wood or a 1-inch iron bar. A wire saw can cut through items with <Link to="/rule/hardness">hardness</Link> 10 or less. After five uses, the abrasive wire is worn smooth and must be replaced (costing 25 gp).</p>
<h3 id="eq-misc-wire_saw_adamantine-adamantine-wire-saw" data-hash-target>Adamantine Wire Saw</h3>
<Tabular format="misc" id="adamant" a="150" b="x" d="gear" />
<p>This works twice as fast as a normal saw when cutting materials with <Link to="/rule/hardness">hardness</Link> 10 or less, or at normal speed when cutting materials with hardness 11-20. Replacing an adamantine wire saw's wire costs 145 gp.</p>
</>};
const _wire = {title: "Wire", jsx: <><h2 id="eq-misc-wire-wire">Wire</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" a="5" b="0.5" d="gear" />
<p>This 6-foot length of copper wire is strong and flexible. By attaching it to two <Link to="/eq-misc/piton">pitons</Link> or <Link to="/eq-misc/iron_spike">iron spikes</Link> across an area, you can create a simple tripwire trap.</p>
<TrapInfo start id="tripwire-trap-trap" cr="&#8531;" pdc="15" dddc="10" automatic trigger="location" eff="trip combat maneuver +5 (+10 if the target is running)">Tripwire Trap</TrapInfo>
</>};
const _wismuth_salix = {title: "Wismuth salix", jsx: <><h2 id="eq-misc-wismuth_salix-wismuth-salix">Wismuth salix</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 101</Link>  </p>
<Tabular format="misc" a="30" b="x" d="rem" />
<p>This pink liquid has a horrible chalky taste, but is quite effective at counteracting nausea, indigestion, and diarrhea. A vial of <em>wismuth salix,</em> taken in small doses during the day, alleviates these symptoms.</p>
<p><Icons id="eq-misc-wismuth_salix-def-icons" wrapper="prefixIcon" list={["def"]} /> If you drink an entire vial of <em>wismuth salix,</em> for 1 hour you get a +2 alchemical bonus on Fortitude saving throws against effects that inflict the <Link to="/misc/nauseated">nauseated</Link> or <Link to="/misc/sickened">sickened</Link> condition.</p>
<p><Icons id="eq-misc-wismuth_salix-aid-icons" wrapper="prefixIcon" list={["aid"]} /> If you drink a vial of it while suffering from the nauseated or sickened condition, you may immediately roll another saving throw (with the +2 bonus) against the effect; you may gain this particular benefit only once per day.</p>
<p>Drinking a vial of <em>wismuth salix</em> (whether over the course of a day or all at once) usually turns your tongue black for about a day, though this is a harmless side effect.</p>
<Tabular format="craftalch" a="20" />
</>};
const _witchs_kit = {title: "Witch's kit", jsx: <><h2 id="eq-misc-witchs_kit-witchs-kit">Witch's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" a="21" b="21" d="kits" />
<p>This kit includes a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/bedroll">bedroll</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, <Link to="/eq-misc/candles">candles</Link> (10), <Link to="/eq-misc/chalk">chalk</Link> (10), a <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, <Link to="/eq-misc/ink">ink</Link>, an <Link to="/eq-misc/inkpen">inkpen</Link>, an <Link to="/eq-misc/iron_pot">iron pot</Link>, a <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/soap">soap</Link>, a <Link to="/eq-misc/spell_component_pouch">spell component pouch</Link>, <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), and a <Link to="/eq-misc/waterskin">waterskin</Link>.</p>
</>};
const _wizards_kit = {title: "Wizard's kit", jsx: <><h2 id="eq-misc-wizards_kit-wizards-kit">Wizard's kit</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>  </p>
<Tabular format="misc" a="21" b="21" d="kits" />
<p>This kit includes a <Link to="/eq-misc/backpack">backpack</Link>, a <Link to="/eq-misc/bedroll">bedroll</Link>, a <Link to="/eq-misc/belt_pouch">belt pouch</Link>, a <Link to="/eq-misc/flint_and_steel">flint and steel</Link>, <Link to="/eq-misc/ink">ink</Link>, an <Link to="/eq-misc/inkpen">inkpen</Link>, an <Link to="/eq-misc/iron_pot">iron pot</Link>, a <Link to="/eq-misc/mess_kit">mess kit</Link>, <Link to="/eq-misc/soap">soap</Link>, a <Link to="/eq-misc/spell_component_pouch">spell component pouch</Link>, <Link to="/eq-misc/torches">torches</Link> (10), <Link to="/eq-misc/trail_rations">trail rations</Link> (5 days), and a <Link to="/eq-misc/waterskin">waterskin</Link>. The kit does not contain a <Link to="/eq-misc/spellbook">spellbook</Link> because a wizard begins play with a spellbook and does not need to purchase one.</p>
</>};
const _woad_painting_kit = {title: "Woad painting (kit)", jsx: <><h2 id="eq-misc-woad_painting_kit-woad-painting">Woad painting</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 208</Link>  </p>
<Tabular format="misc" a="300 gp (kit), 60 gp (paint, 1 block)" b="1 lb. (kit), &mdash; (paint, 1 block)" c="x" d="atool" />
<p>Though associated with the woad plant, the alchemical ingredients of this blue paste can vary considerably.</p>
<p><Icons id="eq-misc-woad_painting_kit-power-icons" wrapper="prefixIcon" list={["power"]} /> When preparing a spell, you can grind the spell's material components and mix them into this paste to paint the components directly onto your flesh, allowing you to cast that spell as if you had applied <Link to="/feat/eschew_materials">Eschew Materials</Link>.</p>
<p><Icons id="eq-misc-woad_painting_kit-power-icons" wrapper="prefixIcon" list={["power"]} /> Additionally, by painting complex woad designs that symbolize gestures for 10 minutes and succeeding at a <Link to="/skill/spellcraft">Spellcraft</Link> check with a DC equal to 15 + the spell level, you can also cast the spell as if you had applied <Link to="/feat/still_spell">Still Spell</Link>.</p>
<p>You can have only one spell painted on you in this way at a time, and if you cast the prepared spell or the paint is removed for any reason, the effects of the woad paint are spent.</p>
<p>Woad paint is sold in small, concentrated blocks (costing 60 gp each) that must be ground into paste on a wooden or stone pallet with a small amount of water and material spell components. A typical kit contains a pallet and 5 small blocks of paint. One block produces enough paint for 10 component designs or one stilled spell design. Woad paint has no benefit for a non-spellcaster.</p>
<Tabular format="craftalch" a="30" />
</>};
const _wolfsbane = {title: "Wolfsbane", jsx: <><h2 id="eq-misc-wolfsbane-wolfsbane">Wolfsbane</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="0.5" b="x" d="bm" />
<p>The root of this tall plant with blue flowers is <Link to="/eq-poison/wolfsbane">toxic</Link>, but herbalists use it in low doses to reduce pain and regulate the heart. Folklore says it can help a victim of <Link to="/rule/lycanthropy">lycanthropy</Link> throw off the curse.</p>
</>};
const _woolly_mammoth_combat_trained = {title: "Woolly mammoth (combat-trained)", jsx: <><h2 id="eq-misc-woolly_mammoth_combat_trained-woolly-mammoth">Woolly mammoth</h2>
<p><strong>Sources</strong> <Link to="/source/belkzen_hold_of_the_orc_hordes">Belkzen, Hold of the Orc Hordes pg. 39</Link>  </p>
<Tabular format="misc" a="4,500 gp (combat-trained), 3,000 gp (normal)" b="6 tons (combat-trained), 6 tons (normal)" c="x" d="pet" />
<p>Poached from the Realm of the Mammoth Lords, these <Link to="/monster/mammoth">hairy pachyderms</Link> are used by the orcs of Belkzen as mounts and living siege engines. As if these mounts weren't intimidating enough, the orcs outfit them with spiked metal barding and tusk blades.</p>
</>};
const _wranglers_gloves = {title: "Wrangler's gloves", jsx: <><h2 id="eq-misc-wranglers_gloves-wranglers-gloves">Wrangler's gloves</h2>
<p><strong>Sources</strong> <Link to="/source/monster_hunters_handbook">Monster Hunter's Handbook pg. 27</Link>  </p>
<Tabular format="misc" a="20" b="6" d="cloth" />
<p>Fine plates of articulated steel reinforce these elbow-length leather gloves, which are designed to allow animal handlers and animal hunters alike to confront beasts with natural defenses like spines and quills.</p>
<p><Icons id="eq-misc-wranglers_gloves-def-icons" wrapper="prefixIcon" list={["def"]} /> While wearing the gloves, you gain DR 2/magic against attacks of opportunity provoked when you attempt a combat maneuver check to <Link to="/rule/grapple">grapple</Link> a creature. You also gain this damage reduction and a +1 circumstance bonus on Reflex saves against defensive abilities that deal damage when you strike a creature with a non-reach weapon, unarmed strike, or natural attack.</p>
<p><Icons id="eq-misc-wranglers_gloves-down-icons" wrapper="prefixIcon" list={["down"]} /> The thick gloves restrict your movement, imposing a -2 penalty on precision-based skill checks that involve your hands (such as using <Link to="/skill/disable_device">Disable Device</Link> to pick a lock)</p>
</>};
const _wrist_sheath_spring_loaded = {title: "Wrist sheath (spring loaded)", jsx: <><h2 id="eq-misc-wrist_sheath_spring_loaded-wrist-sheath-spring-loaded">Wrist sheath (spring loaded)</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="5" b="1" d="gear" />
<p>This item works like a standard <Link to="/eq-misc/wrist_sheath">wrist sheath</Link>, but releasing an item from it is a <strong className="hl">swift action</strong>. Preparing the sheath for this use requires cranking the sheath's tiny gears and springs into place (a <strong className="hl">full-round action</strong> that provokes an attack of opportunity).</p>
</>};
const _wrist_sheath = {title: "Wrist sheath", jsx: <><h2 id="eq-misc-wrist_sheath-wrist-sheath">Wrist sheath</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 58</Link>, <Link to="/source/adventurers_armory">Adventurer's Armory pg. 19</Link>  </p>
<Tabular format="misc" a="1" b="1" d="gear" />
<p>This is a sheath designed to be strapped to your forearm and hidden under a long sleeve. The sheath can hold one forearm-length item, such as a <Link to="/eq-weapon/dagger">dagger</Link>, <Link to="/eq-weapon/dart">dart</Link>, or wand, or up to five arrows or crossbow bolts.</p>
<p><Icons id="eq-misc-wrist_sheath-power-icons" wrapper="prefixIcon" list={["power"]} /> As a <strong className="hl">move action</strong>, you can bend your wrist to cause some or all of these items to drop into your hand (provoking attacks of opportunity as normal).</p>
<p><Icons id="eq-misc-wrist_sheath-def-icons" wrapper="prefixIcon" list={["def"]} /> You have a +2 bonus on <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> checks made to oppose the <Link to="/skill/perception">Perception</Link> check of someone observing or frisking you to determine items in the sheath. You can only wear one wrist sheath per arm.</p>
</>};
const _wyrm_pesh = {title: "Wyrm pesh", jsx: <><h2 id="eq-misc-wyrm_pesh-wyrm-pesh">Wyrm pesh</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 19</Link>  </p>
<Tabular format="misc" a="500" b="x" d="dragon" />
<p>This rare and expensive variant of standard Garundi <Link to="/drug/pesh">pesh</Link> is produced by introducing a vial of <Link to="/eq-misc/dragons_blood">dragon's blood</Link> into a dose of pesh during the refining process, and has a noticeable reddish tint. While the drug provides a more potent high and fewer immediate penalties, it is <Link to="/drug/wyrm_pesh">highly addictive</Link>, and unless a user has a steady supply of dragon's blood, the cost to her well-being can be severe.</p>
</>};
const _wyrms_breath_bitter = {title: "Wyrm's breath bitter", jsx: <><h2 id="eq-misc-wyrms_breath_bitter-wyrms-breath-bitter">Wyrm's breath bitter</h2>
<p><strong>Sources</strong> <Link to="/source/alchemy_manual">Alchemy Manual pg. 13</Link>  </p>
<Tabular format="misc" a="30" b="1" d="rem" />
<p>This green-tinged brew has a pungent, bitter bite. It's flavored with a variety of foul-smelling herbs and is intensely carbonated through a unique fermentation process.</p>
<p><Icons id="eq-misc-wyrms_breath_bitter-down-aura-cone-lower-icons" wrapper="prefixIcon" list={["down","aura","cone","lower"]} /> Sometimes given to visitors as a prank, <em>wyrm's breath bitter</em> causes the drinker to become <Link to="/misc/sickened">sickened</Link> for 1d6 minutes (Fortitude DC 12 negates); dwarves gain a +5 racial bonus on this saving throw. After drinking a dose of <em>wyrm's breath bitter,</em> the drinker can, as a <strong className="hl">move action</strong>, unleash a thunderous and noxious belch in either a 5-foot-radius <Link to="/misc/spread">spread</Link> or a 10-foot cone. Creatures in the area are <Link to="/misc/deafened">deafened</Link> and sickened for 1 round (Fortitude DC 12 negates).</p>
<p>The drinker must wait 1d4 rounds before belching again, but can belch as often as desired for up to 10 minutes after drinking a <em>wyrm's breath bitter.</em></p>
<Tabular format="spontalch" a="bp2/brim10/wine20" b="digestion" c="21" d="1 week" f="brewer's kit" g="alcohol" />
</>};
const _yak = {title: "Yak", jsx: <><h2 id="eq-misc-yak-yak">Yak</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 81</Link>  </p>
<Tabular format="misc" a="24" b="1000" d="pet" />
<p>These shaggy-haired <Link to="/monster/yak">relatives to cows</Link> are more at home in mountainous terrain where they are frequently used as pack animals and to pull plows.</p>
</>};
const _yenchaburian_hybrid = {title: "Yenchaburian hybrid", jsx: <><h2 id="eq-misc-yenchaburian_hybrid-yenchaburian-hybrid">Yenchaburian hybrid</h2>
<p><strong>Sources</strong> <Link to="/source/merchants_manifest">Merchant's Manifest pg. 27</Link>  </p>
<Tabular format="misc" a="1" b="x" d="food" />
<p>This bitter coffee cultivar increases the drinker's alertness to nearby threats.</p>
<p><Icons id="eq-misc-yenchaburian_hybrid-boost-icons" wrapper="prefixIcon" list={["boost"]} /> For 1 hour after drinking two cups of Yenchaburian hybrid coffee, you gain a +2 competence bonus on <Link to="/skill/perception">Perception</Link> checks to notice a creature that is using Stealth. You can benefit from yenchaburian hybrid coffee only once per day.</p>
</>};
const _yogurt = {title: "Yogurt", jsx: <><h2 id="eq-misc-yogurt-yogurt">Yogurt</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_equipment">Ultimate Equipment pg. 95</Link>  </p>
<Tabular format="misc" a="0.1" b="0.5" d="food" />
<p>This thick, fermented milk has a tangier taste than unprocessed milk. It may be sweetened with fruit, honey, or jam; blended with chopped herbs and oil to create a sauce; or mixed with water and salt, sugar, fruit, or mint as a drink.</p>
</>};
const _zip_line_hook_masterwork = {title: "Zip-line hook (masterwork)", jsx: <><h2 id="eq-misc-zip_line_hook_masterwork-zip-line-hook">Zip-line hook</h2>
<p><strong>Sources</strong> <Link to="/source/villain_codex">Villain Codex pg. 128</Link>  </p>
<Tabular format="misc" a="55 gp (masterwork), 5 gp (normal)" b="1 lb. (masterwork), 1 lb. (normal)" c="x" d="gear" />
<p>This blunt iron hook secures to the user's forearm with a sturdy strap.</p>
<p><Icons id="eq-misc-zip_line_hook_masterwork-power-icons" wrapper="prefixIcon" list={["power"]} /> When this item is hooked onto a <Link to="/eq-misc/rope">rope</Link> or a similar object that has been fastened at a downward angle, the owner can use it to climb down the rope at a speed of 30 feet as a <strong className="hl">move action</strong> instead of climbing at her normal speed, but the user must take at least one <strong className="hl">move action</strong> doing so each round or she falls. Using a zip-line hook in this way requires a successful DC 5 <Link to="/skill/climb">Climb</Link> check for declinations of 90 degrees (straight down), increasing by 5 for every 15 degrees off that baseline in either direction, to a maximum DC of 30 at a 15- or 165-degree declination. It is impossible to utilize a zip-line hook on a rope without a slope, or to ascend an upward-sloping one.</p>
<p><Icons id="eq-misc-zip_line_hook_masterwork-warning-icons" wrapper="prefixIcon" list={["warning"]} /> Zip-line hooks are designed for use with two hands. A character can use a zip-line hook one-handed, but if she does so, she takes a -8 penalty on her Climb checks. Moving via a zip line is considered rigorous motion for the purpose of casting spells. If a zip line or its rope becomes broken while in use, the character using the zip line falls.</p>
<p>A zip-line hook can be improvised from cloth, leather, or any flexible hook-shaped object. Each time the character uses a <strong className="hl">move action</strong> to move with an improvised zip-line hook, the hook takes 1d6 points of damage from friction.</p>
<p><Icons id="eq-misc-zip_line_hook_masterwork-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A masterwork zip-line hook grants a +2 circumstance bonus on Climb checks to descend a rope.</p>
</>};
const _zombie_slayers_kit = {title: "Zombie slayer's kit", jsx: <><h2 id="eq-misc-zombie_slayers_kit-zombie-slayers-kit">Zombie slayer's kit</h2>
<p><strong>Sources</strong> <Link to="/source/undead_slayers_handbook">Undead Slayer's Handbook pg. 15</Link>  </p>
<Tabular format="misc" a="170" b="31" d="kits" />
<p>This large satchel contains the tools needed to put down potential zombie uprisings. The kit includes a <Link to="/eq-misc/shovel">shovel</Link>, two flasks of <Link to="/eq-misc/oil">oil</Link>, a <Link to="/eq-misc/bullseye_lantern">bullseye lantern</Link>, a flask of <Link to="/eq-weapon/alchemists_fire">alchemist's fire</Link>, two flasks of <Link to="/eq-weapon/holy_water">holy water</Link>, 50 feet of hemp <Link to="/eq-misc/rope">rope</Link>, a <Link to="/eq-misc/crowbar">crowbar</Link>, a <Link to="/eq-misc/hammer">hammer</Link> and 10 nails, two vials of <Link to="/eq-misc/antiplague">antiplague</Link>, and a <Link to="/eq-misc/wooden_holy_symbol">wooden holy symbol</Link>.</p>
</>};
const _gas_mask = {title: "Gas mask", jsx: <><h2 id="eq-misc-gas_mask-gas-mask-modern">Gas mask (modern)</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_71_rasputin_must_die">Pathfinder #71: Rasputin Must Die! pg. 67</Link>  </p>
<Tabular format="misc" id="areyou" a="25" b="1" d="gear" />
<p>Gas masks are rubberized-cloth masks fitted with thick glass eyepieces and a charcoal-dust filter in a rectangular canister that screws in near the mouthpiece. A gas mask is worn tightly around the head and face, allowing the user to breathe in hazardous environments.</p>
<p><Icons id="eq-misc-gas_mask-def-down-icons" wrapper="prefixIcon" list={["def","down"]} /> A gas mask grants immunity to inhaled poisons and other nonmagical airborne attacks that require you to breathe them, and a +2 bonus on saving throws against magical cloud or magical gas attacks. Using a gas mask imposes a -2 penalty on hearing- and sight-based <Link to="/skill/perception">Perception</Link> checks. A gas mask's filter canister can be used for 8 hours before needing to be replaced.</p>
<h3 id="eq-misc-gas_mask-gas-mask-cannister">Gas mask cannister</h3>
<Tabular format="misc" id="mymummy" a="5" b="1" d="gear" />
</>};
const _curewort = {title: "Curewort", jsx: <><h2 id="eq-misc-curewort-curewort">Curewort</h2>
<p><strong>Sources</strong> <Link to="/source/elves_of_golarion">Elves of Golarion pg. 6</Link>  </p>
<Tabular format="misc" a="25" b="x" d="elfherb" />
<p><Icons id="eq-misc-curewort-aid-icons" wrapper="prefixIcon" list={["aid"]} /> Chewing a dose of dried <em>curewort</em> root heals 1d8 points of damage. Retrieving a dose from a container is a <strong className="hl">standard action</strong> that provokes an attack of opportunity; chewing a dose is a <strong className="hl">standard action</strong> that does not provoke an attack of opportunity. A character may combine these two actions into a <strong className="hl">full-round action</strong> that provokes an attack of opportunity; interrupting the action stops the retrieval part of the action.</p>
<p>Typical price per dose is 25 gp; a single plant's root is enough for 2-3 doses.</p>
<h3 id="eq-misc-curewort-fireani-flora">Fireani Flora</h3>
<p>Poachers and opportunists often risk elven wrath just to partake of the wild flora found within Kyonin. With proper equipment and space, a successful DC 20 <Link to="/skill/profession">Profession</Link> (herbalist) check allows cultivation of any of these plants from seeds or sprouts. Herbalists charge varied but expensive prices for their wares.</p>
</>};
const _seerbloom = {title: "Seerbloom", jsx: <><h2 id="eq-misc-seerbloom-seerbloom">Seerbloom</h2>
<p><strong>Sources</strong> <Link to="/source/elves_of_golarion">Elves of Golarion pg. 6</Link>  </p>
<Tabular format="misc" a="20" b="x" d="elfherb" />
<p>Though the flowers on <em>seerbloom</em> are beautiful and wondrous, the roots of this plant are even more valuable.</p>
<p><Icons id="eq-misc-seerbloom-boost-icons" wrapper="prefixIcon" list={["boost"]} /> When ingested, the psychotropic root doubles the duration of any 1st, 2nd, or 3rd-level divination magic (up to 1 hour extra) used by the taker.</p>
<p>Typical price per dose is 20 gp; a single plant's branching root is enough for 1-3 doses.</p>
<h3 id="eq-misc-seerbloom-fireani-flora">Fireani Flora</h3>
<p>Poachers and opportunists often risk elven wrath just to partake of the wild flora found within Kyonin. With proper equipment and space, a successful DC 20 <Link to="/skill/profession">Profession</Link> (herbalist) check allows cultivation of any of these plants from seeds or sprouts. Herbalists charge varied but expensive prices for their wares.</p>
</>};
const _sootheweed = {title: "Sootheweed", jsx: <><h2 id="eq-misc-sootheweed-sootheweed">Sootheweed</h2>
<p><strong>Sources</strong> <Link to="/source/elves_of_golarion">Elves of Golarion pg. 6</Link>  </p>
<Tabular format="misc" a="35" b="x" d="elfherb" />
<p><Icons id="eq-misc-sootheweed-lower-icons" wrapper="prefixIcon" list={["lower"]} /> The scent of freshly crushed <em>sootheweed</em> leaves makes animals and some magical beasts become docile after 1 full round of exposure to the plant's fragrance. When used within 30 feet of an animal or magical beast with Intelligence 1 or 2, the DC of <Link to="/skill/handle_animal">Handle Animal</Link> and <Link to="/ability/wild_empathy">wild empathy</Link> checks to influence that animal decreases by 5.</p>
<p><Icons id="eq-misc-sootheweed-protect-icons" wrapper="prefixIcon" list={["protect"]} /> If such a creature is under the influence of an enchantment or confusion effect, exposure to <em>sootheweed's</em> scent gives these creatures one new saving throw to overcome the effect; failure means additional exposure to the plant has no effect.</p>
<p>Once crushed, <em>sootheweed's</em> scent lasts 10 minutes. One dose (a handful of leaves) typically sells for 35 gp. An herbalist can gather one dose's worth of leaves per month per square yard of a <em>sootheweed</em> garden; leaves require a month of growth to have the proper medicinal effect, and stripping too many leaves kills the plants (but yields up to double a normal harvest).</p>
<h3 id="eq-misc-sootheweed-fireani-flora">Fireani Flora</h3>
<p>Poachers and opportunists often risk elven wrath just to partake of the wild flora found within Kyonin. With proper equipment and space, a successful DC 20 <Link to="/skill/profession">Profession</Link> (herbalist) check allows cultivation of any of these plants from seeds or sprouts. Herbalists charge varied but expensive prices for their wares.</p>
</>};
const _tintalviel = {title: "Tintalviel", jsx: <><h2 id="eq-misc-tintalviel-tintalviel">Tintalviel</h2>
<p><strong>Sources</strong> <Link to="/source/elves_of_golarion">Elves of Golarion pg. 6</Link>  </p>
<Tabular format="misc" a="50" b="x" d="elfherb" />
<p>This seed casing reacts to its user's physical condition.</p>
<p><Icons id="eq-misc-tintalviel-aid-icons" wrapper="prefixIcon" list={["aid"]} /> When crushed in a <Link to="/misc/nauseated">nauseated</Link> target's face, the sickly-sweet smell of <em>tintalviel</em> seeds cures the target's nausea.</p>
<p><Icons id="eq-misc-tintalviel-lower-icons" wrapper="prefixIcon" list={["lower"]} /> If used on a non-nauseated target, the creature must succeed at a DC 15 Fortitude save or be nauseated for 1d4 rounds. If the target is hostile, the user must succeed at a touch attack, which provokes an attack of opportunity from the target.</p>
<p><Icons id="eq-misc-tintalviel-aid-icons" wrapper="prefixIcon" list={["aid"]} /> The seed casing can also be brewed into a tea to combat nausea (and is a favorite of wealthy pregnant women because of this), though if the brewer is not nauseated he must take care to not inhale too strongly when making it.</p>
<p>A casing usually sells for 50 gp. The seeds from a broken casing are enough to fill a small spoon and sell for 10 gp per spoonful; a spoonful is enough to brew 1-3 cups of tea depending on the severity of symptoms. A <em>tintalviel</em> plant blooms once or twice a year, with 1d4+1 seed casings produced per blooming cycle.</p>
<h3 id="eq-misc-tintalviel-fireani-flora">Fireani Flora</h3>
<p>Poachers and opportunists often risk elven wrath just to partake of the wild flora found within Kyonin. With proper equipment and space, a successful DC 20 <Link to="/skill/profession">Profession</Link> (herbalist) check allows cultivation of any of these plants from seeds or sprouts. Herbalists charge varied but expensive prices for their wares.</p>
</>};
const _blue_whale = {..._aquatic_animals, title: "Blue whale"};
const _crimson_whale = {..._aquatic_animals, title: "Crimson whale"};
const _crocodile = {..._aquatic_animals, title: "Crocodile"};
const _dolphin = {..._aquatic_animals, title: "Dolphin"};
const _dwarf_caiman = {..._aquatic_animals, title: "Dwarf caiman"};
const _electric_eel = {..._aquatic_animals, title: "Electric eel"};
const _gar = {..._aquatic_animals, title: "Gar"};
const _giant_frog = {..._aquatic_animals, title: "Giant frog"};
const _giant_gar = {..._aquatic_animals, title: "Giant gar"};
const _giant_moray_eel = {..._aquatic_animals, title: "Giant moray eel"};
const _giant_octopus = {..._aquatic_animals, title: "Giant octopus"};
const _giant_squid = {..._aquatic_animals, title: "Giant squid"};
const _giant_toad = {..._aquatic_animals, title: "Giant toad"};
const _great_white_whale = {..._aquatic_animals, title: "Great white whale"};
const _manta_ray = {..._aquatic_animals, title: "Manta ray"};
const _marine_iguana = {..._aquatic_animals, title: "Marine iguana"};
const _narwhal = {..._aquatic_animals, title: "Narwhal"};
const _orca = {..._aquatic_animals, title: "Orca"};
const _sea_krait = {..._aquatic_animals, title: "Sea krait"};
const _seal = {..._aquatic_animals, title: "Seal"};
const _shark = {..._aquatic_animals, title: "Shark"};
const _squid = {..._aquatic_animals, title: "Squid"};
const _stingray = {..._aquatic_animals, title: "Stingray"};
const _whale = {..._aquatic_animals, title: "Whale"};
const _decoy_trigger_decoy_trap_door = {..._decoy_trigger_decoy_pressure_switch, title: "Decoy trigger (decoy trap door)"};
const _decoy_trigger_decoy_tripwire = {..._decoy_trigger_decoy_pressure_switch, title: "Decoy trigger (decoy tripwire)"};
const _tear_away_dilettantes_outfit = {..._dilettantes_outfit, title: "Tear-away dilettante's outfit"};
const _dire_ape = {..._dire_animal, title: "Dire ape"};
const _dire_badger = {..._dire_animal, title: "Dire badger"};
const _dire_bear = {..._dire_animal, title: "Dire bear"};
const _dire_boar = {..._dire_animal, title: "Dire boar"};
const _dire_crocodile = {..._dire_animal, title: "Dire crocodile"};
const _dire_hyena = {..._dire_animal, title: "Dire hyena"};
const _dire_lion = {..._dire_animal, title: "Dire lion"};
const _dire_shark = {..._dire_animal, title: "Dire shark"};
const _dire_tiger = {..._dire_animal, title: "Dire tiger"};
const _dire_wolf = {..._dire_animal, title: "Dire wolf"};
const _dire_wolverine = {..._dire_animal, title: "Dire wolverine"};
const _dire_bat_common = {..._dire_bat, title: "Dire bat (common)"};
const _dire_bat_riding = {..._dire_bat, title: "Dire bat (riding)"};
const _dire_bat_riding_combat_trained = {..._dire_bat, title: "Dire bat (riding, combat trained)"};
const _tear_away_doctors_outfit = {..._doctors_outfit, title: "Tear-away doctor's outfit"};
const _dog_lap = {..._dog_guard, title: "Dog (lap)"};
const _dog_riding = {..._dog_guard, title: "Dog (riding)"};
const _dog_sled_travel_per_mile = {..._dog_sled, title: "Dog sled (travel, per mile)"};
const _dungeoneering_kit_deluxe = {..._dungeoneering_kit_common, title: "Dungeoneering kit (deluxe)"};
const _waterproof_lantern_dusk = {..._dusk_lantern, title: "Waterproof lantern (dusk)"};
const _ear_trumpet_masterwork = {..._ear_trumpet_common, title: "Ear trumpet (masterwork)"};
const _ear_trumpet = {..._ear_trumpet_common, title: "Ear trumpet"};
const _tear_away_entertainers_outfit = {..._entertainers_outfit, title: "Tear-away entertainer's outfit"};
const _tear_away_executioners_outfit = {..._executioners_outfit, title: "Tear-away executioner's outfit"};
const _tear_away_explorers_outfit = {..._explorers_outfit, title: "Tear-away explorer's outfit"};
const _false_teeth_common = {..._false_teeth_clockwork, title: "False teeth (common)"};
const _false_teeth_masterwork = {..._false_teeth_clockwork, title: "False teeth (masterwork)"};
const _musical_instrument_masterwork = {..._musical_instrument_common, title: "Musical instrument (masterwork)"};
const _tear_away_nobles_outfit = {..._nobles_outfit, title: "Tear-away noble's outfit"};
const _oozing_vat_huge = {..._oozing_vat_gargantuan, title: "Oozing vat (huge)"};
const _oozing_vat_large = {..._oozing_vat_gargantuan, title: "Oozing vat (large)"};
const _oozing_vat_medium = {..._oozing_vat_gargantuan, title: "Oozing vat (medium)"};
const _oozing_vat_small = {..._oozing_vat_gargantuan, title: "Oozing vat (small)"};
const _orrery_calculating_grand = {..._orrery, title: "Orrery (calculating grand)"};
const _orrery_calculating_standard = {..._orrery, title: "Orrery (calculating standard)"};
const _orrery_calculating_tellurium = {..._orrery, title: "Orrery (calculating tellurium)"};
const _orrery_grand = {..._orrery, title: "Orrery (grand)"};
const _orrery_standard = {..._orrery, title: "Orrery (standard)"};
const _orrery_tellurium = {..._orrery, title: "Orrery (tellurium)"};
const _owl_common = {..._owl_verduran, title: "Owl (common)"};
const _pack_animal_donkey_mule = {..._pack_animal_ox, title: "Pack animal (donkey/mule)"};
const _pack_animal_yak = {..._pack_animal_ox, title: "Pack animal (yak)"};
const _parasol_umbrella = {..._parasol_common, title: "Parasol (umbrella)"};
const _tear_away_peasants_outfit = {..._peasants_outfit, title: "Tear-away peasant's outfit"};
const _perfume_exotic_per_dose = {..._perfume_common_per_dose, title: "Perfume (exotic, per dose)"};
const _perfume_cologne = {..._perfume_common_per_dose, title: "Perfume/Cologne"};
const _tear_away_pickpockets_outfit = {..._pickpockets_outfit, title: "Tear-away pickpocket's outfit"};
const _pirate_clothes_fancy = {..._pirate_clothes_basic, title: "Pirate clothes (fancy)"};
const _tear_away_travelers_outfit = {..._travelers_outfit, title: "Tear-away traveler's outfit"};
const _treasure_chest_medium = {..._treasure_chest_small, title: "Treasure chest (medium)"};
const _treasure_chest_huge = {..._treasure_chest_small, title: "Treasure chest (huge)"};
const _treasure_chest_large = {..._treasure_chest_small, title: "Treasure chest (large)"};
const _waffle_iron_mithral = {..._waffle_iron_common, title: "Waffle iron (mithral)"};
const _wagon_heavy_travel_per_mile = {..._wagon, title: "Wagon (heavy) (travel, per mile)"};
const _wagon_light_or_medium_travel_per_mile = {..._wagon, title: "Wagon (light or medium) (travel, per mile)"};
const _wagon_light = {..._wagon, title: "Wagon (light)"};
const _wagon_medium = {..._wagon, title: "Wagon (medium)"};
const _wagon_heavy = {..._wagon, title: "Wagon (heavy)"};
const _warship_travel_per_mile = {..._warship, title: "Warship (travel, per mile)"};
const _wineskin = {..._waterskin, title: "Wineskin"};
const _weapon_blanch_cold_iron = {..._weapon_blanch_adamantine, title: "Weapon blanch (cold iron)"};
const _weapon_blanch_silver = {..._weapon_blanch_adamantine, title: "Weapon blanch (silver)"};
const _silent_whistle = {..._whistle_signal, title: "Whistle (silent)"};
const _wine_fine_bottle = {..._wine_common_pitcher, title: "Wine (fine, bottle)"};
const _wire_saw_common = {..._wire_saw_adamantine, title: "Wire saw (common)"};
const _woad_painting_paint_1_block = {..._woad_painting_kit, title: "Woad painting (paint, 1 block)"};
const _woolly_mammoth_normal = {..._woolly_mammoth_combat_trained, title: "Woolly mammoth (normal)"};
const _zip_line_hook_normal = {..._zip_line_hook_masterwork, title: "Zip-line hook (normal)"};
export default {aquatic_animals:_aquatic_animals,decorative_trim:_decorative_trim,decoy_trigger_decoy_pressure_switch:_decoy_trigger_decoy_pressure_switch,deep_breath:_deep_breath,defoliant:_defoliant,deodorizing_agent_vial:_deodorizing_agent_vial,desert_kit:_desert_kit,desnas_star:_desnas_star,dice:_dice,dilettantes_outfit:_dilettantes_outfit,dire_animal:_dire_animal,dire_bat:_dire_bat,disguise_kit:_disguise_kit,disguised_holy_text:_disguised_holy_text,display_stand:_display_stand,dissipating_fan:_dissipating_fan,distilled_terrap_sap:_distilled_terrap_sap,divers_kit:_divers_kit,diving_suit:_diving_suit,doctor:_doctor,doctors_mask:_doctors_mask,doctors_outfit:_doctors_outfit,dodgers_draught:_dodgers_draught,dog_guard:_dog_guard,dog_sled:_dog_sled,dominos:_dominos,donkey_or_mule:_donkey_or_mule,donkey_rat:_donkey_rat,dowsing_rod:_dowsing_rod,draconic_perfume:_draconic_perfume,dragon_punch_whiskey_cup:_dragon_punch_whiskey_cup,dragon_rose:_dragon_rose,dragon_muzzle:_dragon_muzzle,dragons_blend:_dragons_blend,dragons_blood:_dragons_blood,dragons_gut:_dragons_gut,dragoncrafting_kit:_dragoncrafting_kit,dragonskin_grip:_dragonskin_grip,dragonslayers_kit:_dragonslayers_kit,dream_lichen:_dream_lichen,driftwood_icon_gozreh:_driftwood_icon_gozreh,drill:_drill,drought_powder:_drought_powder,drowners_helm:_drowners_helm,druids_kit:_druids_kit,duck:_duck,dungeoneering_kit_common:_dungeoneering_kit_common,duo_saw:_duo_saw,dusk_lantern:_dusk_lantern,duskeye:_duskeye,dwarven_stout_mug:_dwarven_stout_mug,dwarven_trail_rations:_dwarven_trail_rations,ear_trumpet_common:_ear_trumpet_common,earplugs:_earplugs,ectoplasmic_tracer:_ectoplasmic_tracer,efficient_tent:_efficient_tent,efreeti_cord:_efreeti_cord,elemental_breath:_elemental_breath,elemental_explorers_kit:_elemental_explorers_kit,elemental_proofing:_elemental_proofing,elephant:_elephant,elven_prosthetics:_elven_prosthetics,elven_trail_rations:_elven_trail_rations,embalming_fluid:_embalming_fluid,ember_pot:_ember_pot,emergency_interrogation_kit:_emergency_interrogation_kit,emissarys_sash:_emissarys_sash,entertainers_kit:_entertainers_kit,entertainers_outfit:_entertainers_outfit,esquire_attache_case:_esquire_attache_case,essence_of_independence:_essence_of_independence,everburning_torch:_everburning_torch,executioners_outfit:_executioners_outfit,exemplar_weapon_salve:_exemplar_weapon_salve,exorcism_kit:_exorcism_kit,explorers_emulsion:_explorers_emulsion,explorers_outfit:_explorers_outfit,eye_drops_of_the_unseen_master:_eye_drops_of_the_unseen_master,eye_patch:_eye_patch,eyeglasses:_eyeglasses,fairy_cap:_fairy_cap,fake_footprint_shoes:_fake_footprint_shoes,falcon:_falcon,falconry_gauntlet:_falconry_gauntlet,false_ectoplasm:_false_ectoplasm,false_manacles:_false_manacles,false_teeth_clockwork:_false_teeth_clockwork,false_bottomed_chest:_false_bottomed_chest,false_bottomed_cup:_false_bottomed_cup,false_bottomed_scabbard:_false_bottomed_scabbard,false_bottomed_wagon:_false_bottomed_wagon,falsehood_fizz:_falsehood_fizz,familiar_satchel:_familiar_satchel,fangfile:_fangfile,fashionable_accessories:_fashionable_accessories,fear_killer_concoction:_fear_killer_concoction,feed_per_day:_feed_per_day,fellowship_film:_fellowship_film,fervor_juice:_fervor_juice,monster_mask:_monster_mask,moonrod:_moonrod,mug_tankard:_mug_tankard,muscle_grout:_muscle_grout,musical_instrument_common:_musical_instrument_common,musk_kit:_musk_kit,mwangi_coffee_cup:_mwangi_coffee_cup,mystic_guide_package:_mystic_guide_package,nature_climbing_harness:_nature_climbing_harness,nautical_chart:_nautical_chart,neck_guard:_neck_guard,necrobane_formaldehyde:_necrobane_formaldehyde,necrosalt:_necrosalt,nepenthe:_nepenthe,net_rigging:_net_rigging,nethyss_dagger:_nethyss_dagger,night_stalkers_tonic:_night_stalkers_tonic,night_tea:_night_tea,nightsage:_nightsage,nimble_nectar:_nimble_nectar,nobles_outfit:_nobles_outfit,nostalgia_oil:_nostalgia_oil,nurse:_nurse,nushadir:_nushadir,oar:_oar,obals:_obals,observations_of_oagon:_observations_of_oagon,obsession_log:_obsession_log,occult_reference_material:_occult_reference_material,occultists_implement:_occultists_implement,occultists_kit:_occultists_kit,octopus:_octopus,odor_stalk:_odor_stalk,oil_of_the_masters:_oil_of_the_masters,oil:_oil,oldlaw_whiskey_bottle:_oldlaw_whiskey_bottle,ooze_attractant:_ooze_attractant,ooze_grease:_ooze_grease,oozing_vat_gargantuan:_oozing_vat_gargantuan,oracles_kit:_oracles_kit,orc_trail_rations:_orc_trail_rations,orrery:_orrery,ostentatious_garment:_ostentatious_garment,otter:_otter,out_of_towners_kit:_out_of_towners_kit,owl_verduran:_owl_verduran,pack_animal_musk_ox:_pack_animal_musk_ox,pack_animal_ox:_pack_animal_ox,padzahr:_padzahr,pain_wheel:_pain_wheel,paladins_kit:_paladins_kit,pallid_suspension:_pallid_suspension,palm_paws:_palm_paws,pantograph:_pantograph,paper_sheet:_paper_sheet,paper_wall_paste:_paper_wall_paste,paper_underwater_sheet:_paper_underwater_sheet,parasol_common:_parasol_common,parchment_sheet:_parchment_sheet,parrot:_parrot,patchwork_cloak:_patchwork_cloak,pathfinder_chronicle:_pathfinder_chronicle,pathfinder_chronicles___volume_1:_pathfinder_chronicles___volume_1,pathfinder_chronicles___volume_11:_pathfinder_chronicles___volume_11,pathfinder_chronicles___volume_14:_pathfinder_chronicles___volume_14,pathfinder_chronicles___volume_2:_pathfinder_chronicles___volume_2,pathfinder_chronicles___volume_27:_pathfinder_chronicles___volume_27,pathfinder_chronicles___volume_44:_pathfinder_chronicles___volume_44,pathfinders_kit:_pathfinders_kit,pathstones:_pathstones,peasants_outfit:_peasants_outfit,peg_leg:_peg_leg,pen_underwater:_pen_underwater,performers_token:_performers_token,perfume_common_per_dose:_perfume_common_per_dose,perfume_kit:_perfume_kit,periscope:_periscope,pesh:_pesh,petrified_ooze:_petrified_ooze,phantom_ash:_phantom_ash,phosphorescent_gel:_phosphorescent_gel,phrenologists_kit:_phrenologists_kit,pickle_extractor:_pickle_extractor,pickles_goblin_1_jar:_pickles_goblin_1_jar,pickpockets_outfit:_pickpockets_outfit,piecemeal_weapon:_piecemeal_weapon,pig_grease:_pig_grease,pig:_pig,pirate_clothes_basic:_pirate_clothes_basic,pitcher:_pitcher,piton:_piton,planar_alchemical_catalyst:_planar_alchemical_catalyst,trappers_kit:_trappers_kit,travel_cake_mix:_travel_cake_mix,travelers_dictionary:_travelers_dictionary,travelers_hookah:_travelers_hookah,travelers_outfit:_travelers_outfit,travelers_pocket_watch:_travelers_pocket_watch,traveling_bee_hive:_traveling_bee_hive,traveling_formula_book:_traveling_formula_book,traveling_garden:_traveling_garden,traveling_spellbook:_traveling_spellbook,treasure_chest_small:_treasure_chest_small,trekking_pole:_trekking_pole,trephine:_trephine,trespassers_boot:_trespassers_boot,tribal_standard:_tribal_standard,tricksters_kit:_tricksters_kit,troll_oil:_troll_oil,troll_slayers_kit:_troll_slayers_kit,troll_styptic:_troll_styptic,tropical_kit:_tropical_kit,tunnel_creeper:_tunnel_creeper,turtle:_turtle,tusk_blades:_tusk_blades,twitch_tonic:_twitch_tonic,undead_slayers_kit:_undead_slayers_kit,undead_survivors_kit:_undead_survivors_kit,undeath_aid_kit:_undeath_aid_kit,underground_survival_kit:_underground_survival_kit,underwater_compass:_underwater_compass,underwater_goggles:_underwater_goggles,unstable_accelerant:_unstable_accelerant,valet:_valet,vampire_slayers_kit:_vampire_slayers_kit,vapors_of_easy_breath:_vapors_of_easy_breath,varisian_idol:_varisian_idol,vault_altimeter:_vault_altimeter,vector_ink:_vector_ink,veil:_veil,venom_trap:_venom_trap,venombane_lozenges:_venombane_lozenges,ventriloquists_dummy:_ventriloquists_dummy,vermin_repellent:_vermin_repellent,vest:_vest,veterinarians_kit:_veterinarians_kit,vial:_vial,vigil_cap:_vigil_cap,vigilantes_kit:_vigilantes_kit,vine_tube:_vine_tube,vivifying_moxibustion_needles:_vivifying_moxibustion_needles,vomit_capsule:_vomit_capsule,wading_boots:_wading_boots,waffle_iron_common:_waffle_iron_common,wagon:_wagon,wall_hook:_wall_hook,wandermeal_per_day:_wandermeal_per_day,war_spirit_pouch:_war_spirit_pouch,warding_ash:_warding_ash,warka_jar:_warka_jar,warpriests_kit:_warpriests_kit,warship:_warship,wasp_metheglin:_wasp_metheglin,waspguts:_waspguts,waster:_waster,watchmans_kit:_watchmans_kit,water_clock:_water_clock,water_purification_sponge:_water_purification_sponge,waterproof_bag:_waterproof_bag,waterskin:_waterskin,wax_key_blank:_wax_key_blank,weapon_blanch_adamantine:_weapon_blanch_adamantine,weapon_blanch_ghost_salt:_weapon_blanch_ghost_salt,weapon_cord:_weapon_cord,weasel:_weasel,wet_suit:_wet_suit,whale_oil:_whale_oil,wheelchair:_wheelchair,whet_bone:_whet_bone,whetstone:_whetstone,whip_training:_whip_training,whiskey_cup:_whiskey_cup,whistle_signal:_whistle_signal,wig:_wig,wild_blood_concoction:_wild_blood_concoction,wilderness_wanderer_package:_wilderness_wanderer_package,wind_chime:_wind_chime,wind_platform:_wind_platform,windup_music_box:_windup_music_box,wine_common_pitcher:_wine_common_pitcher,wing_cloak:_wing_cloak,wing_hobble:_wing_hobble,wing_hooks:_wing_hooks,wing_oil:_wing_oil,wing_sheaths:_wing_sheaths,wing_staff:_wing_staff,winged_fetish_pharasma:_winged_fetish_pharasma,winterbite:_winterbite,wire_saw_adamantine:_wire_saw_adamantine,wire:_wire,wismuth_salix:_wismuth_salix,witchs_kit:_witchs_kit,wizards_kit:_wizards_kit,woad_painting_kit:_woad_painting_kit,wolfsbane:_wolfsbane,woolly_mammoth_combat_trained:_woolly_mammoth_combat_trained,wranglers_gloves:_wranglers_gloves,wrist_sheath_spring_loaded:_wrist_sheath_spring_loaded,wrist_sheath:_wrist_sheath,wyrm_pesh:_wyrm_pesh,wyrms_breath_bitter:_wyrms_breath_bitter,yak:_yak,yenchaburian_hybrid:_yenchaburian_hybrid,yogurt:_yogurt,zip_line_hook_masterwork:_zip_line_hook_masterwork,zombie_slayers_kit:_zombie_slayers_kit,gas_mask:_gas_mask,curewort:_curewort,seerbloom:_seerbloom,sootheweed:_sootheweed,tintalviel:_tintalviel,blue_whale:_blue_whale,crimson_whale:_crimson_whale,crocodile:_crocodile,dolphin:_dolphin,dwarf_caiman:_dwarf_caiman,electric_eel:_electric_eel,gar:_gar,giant_frog:_giant_frog,giant_gar:_giant_gar,giant_moray_eel:_giant_moray_eel,giant_octopus:_giant_octopus,giant_squid:_giant_squid,giant_toad:_giant_toad,great_white_whale:_great_white_whale,manta_ray:_manta_ray,marine_iguana:_marine_iguana,narwhal:_narwhal,orca:_orca,sea_krait:_sea_krait,seal:_seal,shark:_shark,squid:_squid,stingray:_stingray,whale:_whale,decoy_trigger_decoy_trap_door:_decoy_trigger_decoy_trap_door,decoy_trigger_decoy_tripwire:_decoy_trigger_decoy_tripwire,tear_away_dilettantes_outfit:_tear_away_dilettantes_outfit,dire_ape:_dire_ape,dire_badger:_dire_badger,dire_bear:_dire_bear,dire_boar:_dire_boar,dire_crocodile:_dire_crocodile,dire_hyena:_dire_hyena,dire_lion:_dire_lion,dire_shark:_dire_shark,dire_tiger:_dire_tiger,dire_wolf:_dire_wolf,dire_wolverine:_dire_wolverine,dire_bat_common:_dire_bat_common,dire_bat_riding:_dire_bat_riding,dire_bat_riding_combat_trained:_dire_bat_riding_combat_trained,tear_away_doctors_outfit:_tear_away_doctors_outfit,dog_lap:_dog_lap,dog_riding:_dog_riding,dog_sled_travel_per_mile:_dog_sled_travel_per_mile,dungeoneering_kit_deluxe:_dungeoneering_kit_deluxe,waterproof_lantern_dusk:_waterproof_lantern_dusk,ear_trumpet_masterwork:_ear_trumpet_masterwork,ear_trumpet:_ear_trumpet,tear_away_entertainers_outfit:_tear_away_entertainers_outfit,tear_away_executioners_outfit:_tear_away_executioners_outfit,tear_away_explorers_outfit:_tear_away_explorers_outfit,false_teeth_common:_false_teeth_common,false_teeth_masterwork:_false_teeth_masterwork,musical_instrument_masterwork:_musical_instrument_masterwork,tear_away_nobles_outfit:_tear_away_nobles_outfit,oozing_vat_huge:_oozing_vat_huge,oozing_vat_large:_oozing_vat_large,oozing_vat_medium:_oozing_vat_medium,oozing_vat_small:_oozing_vat_small,orrery_calculating_grand:_orrery_calculating_grand,orrery_calculating_standard:_orrery_calculating_standard,orrery_calculating_tellurium:_orrery_calculating_tellurium,orrery_grand:_orrery_grand,orrery_standard:_orrery_standard,orrery_tellurium:_orrery_tellurium,owl_common:_owl_common,pack_animal_donkey_mule:_pack_animal_donkey_mule,pack_animal_yak:_pack_animal_yak,parasol_umbrella:_parasol_umbrella,tear_away_peasants_outfit:_tear_away_peasants_outfit,perfume_exotic_per_dose:_perfume_exotic_per_dose,perfume_cologne:_perfume_cologne,tear_away_pickpockets_outfit:_tear_away_pickpockets_outfit,pirate_clothes_fancy:_pirate_clothes_fancy,tear_away_travelers_outfit:_tear_away_travelers_outfit,treasure_chest_medium:_treasure_chest_medium,treasure_chest_huge:_treasure_chest_huge,treasure_chest_large:_treasure_chest_large,waffle_iron_mithral:_waffle_iron_mithral,wagon_heavy_travel_per_mile:_wagon_heavy_travel_per_mile,wagon_light_or_medium_travel_per_mile:_wagon_light_or_medium_travel_per_mile,wagon_light:_wagon_light,wagon_medium:_wagon_medium,wagon_heavy:_wagon_heavy,warship_travel_per_mile:_warship_travel_per_mile,wineskin:_wineskin,weapon_blanch_cold_iron:_weapon_blanch_cold_iron,weapon_blanch_silver:_weapon_blanch_silver,silent_whistle:_silent_whistle,wine_fine_bottle:_wine_fine_bottle,wire_saw_common:_wire_saw_common,woad_painting_paint_1_block:_woad_painting_paint_1_block,woolly_mammoth_normal:_woolly_mammoth_normal,zip_line_hook_normal:_zip_line_hook_normal}