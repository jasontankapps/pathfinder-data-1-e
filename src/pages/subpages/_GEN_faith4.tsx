import {IonAccordionGroup,IonAccordion,IonItem,IonLabel} from '@ionic/react';
import Link from '../../components/Link';
import InnerLink from '../../components/InnerLink';
import Tabular from '../../components/Tabular';
import Floater from '../../components/Floater';
import FaithInfo from '../../components/FaithInfo';
import Obedience_gozreh from '../../components/obediences/gozreh';
import Obedience_graffiacane from '../../components/obediences/graffiacane';
import Obedience_grandmother_spider from '../../components/obediences/grandmother_spider';
import Obedience_groetus from '../../components/obediences/groetus';
import Obedience_gruhastha from '../../components/obediences/gruhastha';
import Obedience_guyuku from '../../components/obediences/guyuku';
import Obedience_gyronna from '../../components/obediences/gyronna';
import Obedience_haagenti from '../../components/obediences/haagenti';
import Obedience_haborym from '../../components/obediences/haborym';
import Obedience_hadregash from '../../components/obediences/hadregash';
import Obedience_halcamora from '../../components/obediences/halcamora';
import Obedience_hanspur from '../../components/obediences/hanspur';
import Obedience_hastrikhal from '../../components/obediences/hastrikhal';
import Obedience_hastur from '../../components/obediences/hastur';
import Obedience_hataam from '../../components/obediences/hataam';
import Obedience_hei_feng from '../../components/obediences/hei_feng';
import Obedience_hudima from '../../components/obediences/hudima';
import Obedience_hydim from '../../components/obediences/hydim';
import Obedience_iaozrael from '../../components/obediences/iaozrael';
import Obedience_iggeret from '../../components/obediences/iggeret';
import Obedience_ilsurrish from '../../components/obediences/ilsurrish';
import Obedience_imbrex from '../../components/obediences/imbrex';
import Obedience_immonhiel from '../../components/obediences/immonhiel';
import Obedience_imot from '../../components/obediences/imot';
import Obedience_inkariax from '../../components/obediences/inkariax';
import Obedience_inma from '../../components/obediences/inma';
import Obedience_iomedae from '../../components/obediences/iomedae';
import Obedience_ioramvol from '../../components/obediences/ioramvol';
import Obedience_irez from '../../components/obediences/irez';
import Obedience_irori from '../../components/obediences/irori';
import Obedience_isph_aun_vuln from '../../components/obediences/isph_aun_vuln';
import Obedience_izyagna from '../../components/obediences/izyagna';
import Obedience_jacarkas from '../../components/obediences/jacarkas';
import Obedience_jaidz from '../../components/obediences/jaidz';
import Obedience_jalaijatali from '../../components/obediences/jalaijatali';
import Obedience_jerishall from '../../components/obediences/jerishall';
const _gozreh = {hasJL:true,title: "Gozreh", jsx: <><div className="jumpList" id="faith-gozreh-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-gozreh-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-gozreh-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-gozreh-associated-with-gozreh">Associated with Gozreh</InnerLink></li><li><InnerLink toTop to="faith-gozreh-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Gozreh</div><div className="sub">The Wind and the Waves</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 68</Link></p>
<Floater format="faithhead" w="Gozreh" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Air,Animal,Plant,Water,Weather" s="Cloud,Decay,Flowing,Growth,Leshy,Lightning&#42;,Monsoon&#42;,Oceans,Seasons,Wind" i="Fervor,Heresy" w="Trident" />
<FaithInfo pan="core" otherPan={["gnome","sandpoint"]} aoc="Nature, the sea, weather" realm="nomadic, Material Plane" ally={["Desna","Erastil"]} enemy={["Rovagug","Urgathoa"]} minions="animals, elementals, plant creatures" herald={<><Link to="/monster/personification_of_fury">Personification of Fury</Link> (an amalgamation of all four types of elemental)</>} temple="areas of great natural beauty, lighthouses, mills, standing stones, windmills" days="Currentseve (a daylong fast in anticipation of the new year and prayer for safe passage on the water, April 7th), Firstbloom (celebration of the coming spring with dances and fertility rites, vernal equinox)" symbol="Dripping leaf" animal="All" color="Blue, green" cow="Mwangi Expanse, Sargava, The Shackles, Sodden Lands, Thuvia, Varisia" nat="Mwangi" />
<h2 id="faith-gozreh-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_gozreh deity="Gozreh" />
<h2 id="faith-gozreh-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 77</Link><br/>The recipient gains the ability to call down nature's wrath by casting one of the following spells as a spell-like ability (CL 20th): <Link to="/spell/earthquake">earthquake</Link>, <Link to="/spell/storm_of_vengeance">storm of vengeance</Link>, <Link to="/spell/tsunami">tsunami</Link>, or <Link to="/spell/whirlwind">whirlwind</Link>.</p>
</blockquote>
<h2 id="faith-gozreh-associated-with-gozreh" data-hash-target>Associated with Gozreh</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Bard<ul>
<li><Link to="/arc-bard/sea_singer">Sea Singer</Link></li>
</ul>
</li>
<li>Cleric<ul>
<li><Link to="/arc-cleric/crashing_wave">Crashing Wave</Link></li>
</ul>
</li>
<li>Druid<ul>
<li><Link to="/arc-druid/aquatic_druid">Aquatic Druid</Link></li>
<li><Link to="/arc-druid/storm_druid">Storm Druid</Link></li>
</ul>
</li>
</ul>
</li>
<li>Prestige Class<ul>
<li><Link to="/pclass/storm_kindler">Storm Kindler</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/child_of_nature">Child of Nature</Link></li>
<li><Link to="/trait/gozrehs_sight">Gozreh's Sight</Link></li>
<li><Link to="/trait/natural_philosopher">Natural Philosopher</Link></li>
<li><Link to="/trait/strong_swimmer">Strong Swimmer</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/channel_endurance">Channel Endurance</Link></li>
<li><Link to="/feat/riptide_attack">Riptide Attack</Link></li>
<li><Link to="/feat/wave_master">Wave Master</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/call_animal">Call Animal</Link></li>
<li><Link to="/spell/control_weather">Control Weather</Link></li>
<li><Link to="/spell/gozrehs_trident">Gozreh's Trident</Link></li>
<li><Link to="/spell/hydraulic_torrent">Hydraulic Torrent</Link></li>
<li><Link to="/spell/ice_armor">Ice Armor</Link></li>
<li><Link to="/spell/read_weather">Read Weather</Link></li>
<li><Link to="/spell/sky_swim">Sky Swim</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Altar<ul>
<li><Link to="/magic-altar/altar_of_gozreh">Altar of Gozreh</Link></li>
</ul>
</li>
<li>Armor<ul>
<li><Link to="/magic-armor/driftwood_shield">Driftwood Shield</Link></li>
<li><Link to="/magic-armor/kimle_coat">Kiml&eacute; Coat</Link></li>
</ul>
</li>
<li>Ring<ul>
<li><Link to="/magic-ring/ring_of_animal_friendship">Ring of Animal Friendship</Link></li>
</ul>
</li>
<li>Rod<ul>
<li><Link to="/magic-rod/rod_of_thunder_and_lightning">Rod of Thunder and Lightning</Link></li>
</ul>
</li>
<li>Weapon<ul>
<li><Link to="/magic-weapon/stormstrike">Stormstrike</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/featherscale_cloak">Featherscale Cloak</Link></li>
<li><Link to="/magic-wondrous/orb_of_storms">Orb of Storms</Link></li>
<li><Link to="/magic-wondrous/wayfinder_of_zephyrs">Wayfinder of Zephyrs</Link></li>
<li><Link to="/magic-wondrous/windwave_kilt">Windwave Kilt</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/personification_of_fury">Personification of Fury</Link> (Herald)›</li>
<li><Link to="/monster/xocothian">Xocothian</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_38_racing_to_ruin">Pathfinder #38: Racing to Ruin pg. 71</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_ii">Summon Monster II</Link></strong><ul>
<li><Link to="/monster/merfolk">Merfolk</Link> [^T]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vii">Summon Monster VII</Link></strong><ul>
<li><Link to="/template/young">Young</Link> <Link to="/monster/frost_giant">Frost Giant</Link> [^T]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_viii">Summon Monster VIII</Link></strong><ul>
<li>Frost Giant [^T]</li>
<li>Young <Link to="/monster/cloud_giant">Cloud Giant</Link> [^T]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_ix">Summon Monster IX</Link></strong><ul>
<li>Cloud Giant [^T]</li>
<li>Young <Link to="/monster/storm_giant">Storm Giant</Link> [^T]</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-gozreh-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 75</Link></p>
<h4 id="faith-gozreh-cleric-oracle-warpriest">Cleric, Oracle, Warpriest</h4>
</blockquote>
<ul>
<li><Link to="/spell/whispering_wind">Whispering Wind</Link> can be prepared as a 2nd-level spell <sup><InnerLink showBacklink="backlink-faith-gozreh-ref-W-1" id="faith-gozreh-ref-W-1" data-hash-target to="faith-gozreh-W">2</InnerLink></sup></li>
</ul>
<blockquote>
<h4 id="faith-gozreh-druid">Druid</h4>
<ul>
<li><em>Whispering Wind</em> can be prepared as a 2nd-level spell <sup><InnerLink showBacklink="backlink-faith-gozreh-ref-W-2" id="faith-gozreh-ref-W-2" data-hash-target to="faith-gozreh-W">2</InnerLink></sup></li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/water_walk">Water Walk</Link> can be prepared as a 3rd-level spell</li>
</ul>
<blockquote>
<h4 id="faith-gozreh-ranger">Ranger</h4>
<ul>
<li><em>Whispering Wind</em> can be prepared as a 2nd-level spell <sup><InnerLink showBacklink="backlink-faith-gozreh-ref-W-3" id="faith-gozreh-ref-W-3" data-hash-target to="faith-gozreh-W">2</InnerLink></sup></li>
<li><Link to="/spell/create_water">Create Water</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/purify_food_and_drink">Purify Food and Drink</Link> can be prepared as a 1st-level spell</li>
</ul>
<h2 id="faith-gozreh-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 69</Link><br/>Gozreh is timeless. Born when the first breeze caressed the ocean, she is ever changing, tempestuous, and unpredictable, yet also prone to periods of constancy, stillness, and routine. He is the storm cloud chased by clear skies, the spring warmth that follows winter, and the fair winds that carry seagoing ships. She is the great wave that capsizes those ships, the gentle current that deposits sailors on safe shores, and the rising and falling tides. Those who ply the waters or rely upon the rains know this better than most, and are sure to placate Gozreh and honor him when the wind and waves are favorable.</p>
<p>Gozreh has two aspects, equally depicted in art and sculpture. When at sea or over water, Gozreh is a woman with wild, flowing green hair, whose body transforms into endless waves. In the sky and over land, Gozreh appears as an aged man with a long white beard, emerging from a mighty storm cloud. Gozreh is moody and brooding, able to spend weeks in a glowering quiet only to explode in a fury of water, wind, and lightning. He is an elemental force, not fettered by the work of mortals; he may turn aside his wrath when appeased with gifts and flattering words, or he may ignore mortal cries entirely. Many cargo ships throw a crate or two overboard in the deep ocean to satisfy her, so that she does not take more by force. He is the amoral side of nature, that which brings life and takes it unexpectedly. Gozreh represents both female and male facets of life, unconstrained by civilization's notions of masculinity and femininity. Grandmother, grandfather, brother, sister, eternal and ever changing, the Wind and the Waves echo and shape the countless living things on Golarion.</p>
<p>Gozreh refers to himself or herself as "I" or "We" interchangeably. He loves to race the wind, tearing clouds in two with his passing, or sculpting them into islands and palaces for his pleasure. She hides under the waves and plummets to the crushing depths of the ocean, chasing whales and building grottoes visible only by the light of the glowing creatures that live there. He hates those who defile the sky with smoke, taint the waters with mortal filth, or abuse the bounties of land and sea. Her official church is small, but her lay worshipers are countless. He particularly likes seabirds, flying fish, and frogs, both as living specimens and as sacrificial offerings. He is known to watch the world through the eyes of beasts, whether on the wing or under the sea, flitting from the body of a solitary bear to the countless beating hearts of a flock of starlings. He senses the day and night through green plants and pale fungi, drinking deeply through the roots of the mighty oak or clinging to a stone as the tiniest moss or lichen.</p>
<p>Gozreh is usually depicted as a colossal humanoid whose lower half trails away into a mass of roiling elemental matter. In male form, he appears as a storm cloud and always remains flying - according to one old legend, he can stretch from one horizon to the other, darkening the entire sky with his fury. In female form, Gozreh's body is usually shown blending with the water of a lake or sea. She has been known to rise from a waterspout, but sometimes gathers all the nearby water into a great wave, emerging from the top as a nymph-like shape, a crone, or a vaguely humanoid construct of pure water.</p>
<section data-footnotes>
<h3 id="faith-gozreh-label">Footnotes</h3>
<ol>
<li id="faith-gozreh-T">
<p>This creature is summoned with the <Link to="/template/celestial">celestial</Link> template if you are good, or with the <Link to="/template/fiendish">fiendish</Link> template if you are evil; you may choose either if you are neutral. <InnerLink id="backlink-faith-gozreh-ref-T-1" data-hash-target to="faith-gozreh-ref-T-1" aria-label="Back to reference T-1">↩</InnerLink> <InnerLink id="backlink-faith-gozreh-ref-T-2" data-hash-target to="faith-gozreh-ref-T-2" aria-label="Back to reference T-2">↩<sup>2</sup></InnerLink> <InnerLink id="backlink-faith-gozreh-ref-T-3" data-hash-target to="faith-gozreh-ref-T-3" aria-label="Back to reference T-3">↩<sup>3</sup></InnerLink> <InnerLink id="backlink-faith-gozreh-ref-T-4" data-hash-target to="faith-gozreh-ref-T-4" aria-label="Back to reference T-4">↩<sup>4</sup></InnerLink> <InnerLink id="backlink-faith-gozreh-ref-T-5" data-hash-target to="faith-gozreh-ref-T-5" aria-label="Back to reference T-5">↩<sup>5</sup></InnerLink> <InnerLink id="backlink-faith-gozreh-ref-T-6" data-hash-target to="faith-gozreh-ref-T-6" aria-label="Back to reference T-6">↩<sup>6</sup></InnerLink></p>
</li>
<li id="faith-gozreh-W">
<p>This is an aquatic variant that may also be used to communicate with underwater creatures in addition to land. <InnerLink id="backlink-faith-gozreh-ref-W-1" data-hash-target to="faith-gozreh-ref-W-1" aria-label="Back to reference W-1">↩</InnerLink> <InnerLink id="backlink-faith-gozreh-ref-W-2" data-hash-target to="faith-gozreh-ref-W-2" aria-label="Back to reference W-2">↩<sup>2</sup></InnerLink> <InnerLink id="backlink-faith-gozreh-ref-W-3" data-hash-target to="faith-gozreh-ref-W-3" aria-label="Back to reference W-3">↩<sup>3</sup></InnerLink></p>
</li>
</ol>
</section>
</>};
const _graffiacane = {hasJL:true,title: "Graffiacane", jsx: <><div className="jumpList" id="faith-graffiacane-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-graffiacane-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-graffiacane-associated-with-graffiacane">Associated with Graffiacane</InnerLink></li><li><InnerLink toTop to="faith-graffiacane-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Graffiacane</div><div className="sub">The Swarm Lord</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Graffiacane" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Luck" s="Curse,Devil (Evil),Devil (Law),Fear,Fur" w="Shuriken" />
<FaithInfo pan="malebranche" aoc="Corruption, elusiveness, vermin" symbol="Red and black wasp" animal="Wasp" color="Black, red" />
<h2 id="faith-graffiacane-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_graffiacane deity="Graffiacane" />
<h2 id="faith-graffiacane-associated-with-graffiacane" data-hash-target>Associated with Graffiacane</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-graffiacane-description" data-hash-target>Description</h2>
<p>The Swarm Lord is said to be able to possess vermin and vermin swarms on the Material Plane, seeing through their eyes and enacting his will through their claws and teeth.</p>
</>};
const _grandmother_spider = {hasJL:true,title: "Grandmother Spider", jsx: <><div className="jumpList" id="faith-grandmother_spider-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-grandmother_spider-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-grandmother_spider-associated-with-grandmother-spider">Associated with Grandmother Spider</InnerLink></li><li><InnerLink toTop to="faith-grandmother_spider-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Grandmother Spider</div><div className="sub">The Weaver</div></div>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 11</Link></p>
<Floater format="faithhead" w="Grandmother Spider~Grandmother%20Spider" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Charm,Community,Darkness,Luck,Trickery" w="Net" />
<FaithInfo pan="other" aoc="Twilight, weaving, illusion, and family" symbol="Diamond made of eight interwoven threads" cow="Droon, Nurvatchta, the Shackles, The Sodden Lands" nat="Anadi" />
<h2 id="faith-grandmother_spider-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_grandmother_spider deity="Grandmother Spider" />
<h2 id="faith-grandmother_spider-associated-with-grandmother-spider" data-hash-target>Associated with Grandmother Spider</h2>
<blockquote>
<h3 id="faith-grandmother_spider-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 13</Link></p>
<h4 id="faith-grandmother_spider-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/silent_image">Silent Image</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/ventriloquism">Ventriloquism</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/spider_climb">Spider Climb</Link> can be prepared as a 2nd-level spell</li>
<li><Link to="/spell/web">Web</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<h2 id="faith-grandmother_spider-description" data-hash-target>Description</h2>
<p>Also known as Nana Anadi, Grandmother Spider began her life as a divine servant. She antagonized many other gods when the world was young, nipping at heels, stealing ambrosia, and making deities look like fools: she stole and copied Asmodeus's keys, leading to chaos, and swiped a portion of Sarenrae's fire to lead travelers astray. Eventually, she wove her own freedom and left behind divine control. Time tempered her antics; by the time she reached the Material Plane, she saw more value in teaching lessons and evening the odds than in spreading confusion.</p>
<p>Grandmother Spider delights in games, schemes, and misfortunes that upset expectations, insisting life is not a dance to be rehearsed, but a spiraling tumble down a hill, trying desperately to right oneself before hitting the bottom: thrilling, messy, and dangerous. The Weaver embraces this philosophy fully, sometimes taking advantage of others and sometimes being tricked herself, considering her failures to be just as important as her successes. She encourages pranks to teach valuable life lessons and loves laying the mighty low, though cruelty and predation draw her outrage.</p>
<p>Because life is so dangerous, Grandmother Spider is also a goddess of family, encouraging faith in friends and community. She is a protector of the downtrodden, and she is credited with guiding her children, the anadi&amp;#42&amp; and all spiders, out of darkness and into freedom.</p>
<p>&amp;#42&amp;: Anadi are spider-people fully introduced in Pathfinder 2nd Edition. There are no 1st-edition statistics or descriptions of them beyond "spiderlike humanoids" that hide behind illusions. They may have some roots in the <Link to="/monster/aranea">aranea</Link>.</p>
</>};
const _green_faith = {hasJL:true,title: "Green Faith", jsx: <><div className="jumpList" id="faith-green_faith-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-green_faith-associated-with-green-faith">Associated with Green Faith</InnerLink></li><li><InnerLink toTop to="faith-green_faith-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Green Faith</div><div className="sub">The Old Faith</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_75_demons_heresy">Pathfinder #75: Demon's Heresy pg. 64</Link></p>
<Floater format="faithhead" w="Green Faith~Green%20Faith" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="None" d="Air,Animal,Earth,Fire,Plant" s="Leshy" v="v" w={<><Link to="/class/druid">Druidic weapons</Link></>} o="The Green Faith is not headed by a deity, but is an order that worships and gains power from nature. There are no clerics of the Green Faith; domains given are for Druids." />
<FaithInfo pan="core" aoc="Air, beast, earth, fire, water" />
<h2 id="faith-green_faith-associated-with-green-faith" data-hash-target>Associated with Green Faith</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Bard<ul>
<li><Link to="/arc-bard/cultivator">Cultivator</Link></li>
</ul>
</li>
<li>Druid<ul>
<li><Link to="/arc-druid/green_faith_initiate">Green Faith Initiate</Link></li>
</ul>
</li>
<li>Inquisitor<ul>
<li><Link to="/arc-inquisitor/green_faith_marshal">Green Faith Marshal</Link></li>
</ul>
</li>
</ul>
</li>
<li>Prestige Class<ul>
<li><Link to="/pclass/green_faith_acolyte">Green Faith Acolyte</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/eyes_of_the_wild">Eyes of the Wild</Link></li>
<li><Link to="/trait/know_the_land">Know the Land</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/green_faith_acolyte">Green Faith Acolyte</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/hibernate">Hibernate</Link></li>
<li><Link to="/spell/summon_elemental_steed">Summon Elemental Steed</Link></li>
<li><Link to="/spell/tripvine">Tripvine</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Weapon<ul>
<li><Link to="/magic-weapon/midsummer_sickle">Midsummer Sickle</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/evergreen_seed_pouch">Evergreen Seed Pouch</Link></li>
<li><Link to="/magic-wondrous/wardens_cudgel">Warden's Cudgel</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_75_demons_heresy">Pathfinder #75: Demon's Heresy pg. 64</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_natures_ally_ii">Summon Nature's Ally II</Link></strong><ul>
<li><Link to="/monster/axe_beak">Axe Beak</Link> [Order of Wing]</li>
<li><Link to="/monster/dire_badger">Dire Badger</Link> [Order of Earth]</li>
<li><Link to="/monster/giant_porcupine">Giant Porcupine</Link> [Order of Earth]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_natures_ally_iv">Summon Nature's Ally IV</Link></strong><ul>
<li><Link to="/monster/giant_chameleon">Giant Chameleon Lizard</Link> [Order of Fang]</li>
<li><Link to="/monster/giant_skunk">Giant Skunk</Link> [Order of Earth]</li>
<li><Link to="/monster/seaweed_leshy">Seaweed Leshy</Link> [Order of Leaf or Wave]</li>
<li><Link to="/monster/giant_vulture">Giant Vulture</Link> [Order of Wing]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_natures_ally_v">Summon Nature's Ally V</Link></strong><ul>
<li><Link to="/monster/emperor_cobra">Emperor Cobra</Link> [Order of Fang]</li>
<li><Link to="/monster/giant_owl">Giant Owl</Link> [Order of Wing]</li>
<li><Link to="/monster/giant_gar">Giant Gar</Link> [Order of Wave]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_natures_ally_vi">Summon Nature's Ally VI</Link></strong><ul>
<li><Link to="/monster/shambling_mound">Shambling Mound</Link> [Order of Leaf]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_natures_ally_vii">Summon Nature's Ally VII</Link></strong><ul>
<li><Link to="/monster/giant_snapping_turtle">Giant Snapping Turtle</Link> [Order of Wave]</li>
<li><Link to="/monster/giant_anaconda">Giant Anaconda</Link> [Order of Fang]</li>
<li><Link to="/monster/giant_flytrap">Giant Flytrap</Link> [Order of Leaf]</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-green_faith-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/faiths_and_philosophies">Faiths and Philosophies pg. 10</Link><br/>The Green Faith is a multifaceted set of beliefs centered on the natural world which grew out of an ancient conflict between <Link to="/class/druid">druids</Link> that worshiped different elemental aspects of the world. As a druidic belief system, it is shamanistic, but also has elements of the ecclesiastical in its strong hierarchy and an underlying current of worship of <Link to="/faith/gozreh">Gozreh</Link>. It teaches that all things are connected and that the natural changes of the weather, the world, and individuals over time are to be respected and celebrated rather than feared. Even death is just another change. The Green Faith is most prominent in Andoran, Nirmathas, Taldor, and Sevenarches in the River Kingdoms, but was once strongest in Sarkoris before that nation fell to the Worldwound. Though Sarkoris is believed by many to be the birthplace of the Green Faith, much of the Sarkorian druid's knowledge now lies hidden in the Worldwound or in isolated troves across the Inner Sea region.</p>
<p>Members of the Green Faith typically recognize and accept that all things change in time, show impartiality among people, and try to protect the natural world from exploitation by humanoids as well as from defilement by the presence of undead, aberrations, and other unnatural forces. In addition to druids, barbarians and rangers are common followers of the Green Faith.</p>
</>};
const _groetus = {hasJL:true,title: "Groetus", jsx: <><div className="jumpList" id="faith-groetus-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-groetus-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-groetus-associated-with-groetus">Associated with Groetus</InnerLink></li><li><InnerLink toTop to="faith-groetus-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Groetus</div><div className="sub">God of the End Times</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 47</Link></p>
<Floater format="faithhead" w="Groetus" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Chaos,Darkness,Destruction,Madness,Void" s="Catastrophe,Entropy,Insanity,Loss,Night,Stars,Truth›&#42;" w="Heavy flail" />
<FaithInfo pan="other" aoc="Empty places, oblivion, ruins" symbol="Skull-faced moon" animal="None" color="None" cow="Geb, Nidal, Sodden Lands, Ustalav" nat="none" />
<h2 id="faith-groetus-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_groetus deity="Groetus" />
<h2 id="faith-groetus-associated-with-groetus" data-hash-target>Associated with Groetus</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/broken_mind">Broken Mind</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/curse_item">Curse Item</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Weapon<ul>
<li><Link to="/magic-weapon/obliviating_flail">Obliviating Flail</Link></li>
</ul>
</li>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/deathlurkers_cloak">Deathlurker's Cloak</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/ends_voice">End's Voice</Link> (Herald)›</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_64_beyond_the_doomsday_door">Pathfinder #64: Beyond the Doomsday Door pg. 73</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_ii">Summon Monster II</Link></strong><ul>
<li><Link to="/monster/akata">Akata</Link> (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li><Link to="/monster/chaos_beast">Chaos Beast</Link></li>
<li><Link to="/monster/mothman">Mothman</Link> (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-groetus-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 50</Link></p>
<h4 id="faith-groetus-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/fear">Fear</Link> can be prepared as a 4th-level spell</li>
<li><Link to="/spell/confusion_lesser">Confusion, Lesser</Link> can be prepared as a 2nd-level spell <sup><InnerLink showBacklink="backlink-faith-groetus-ref-M-1" id="faith-groetus-ref-M-1" data-hash-target to="faith-groetus-M">1</InnerLink></sup></li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/confusion">Confusion</Link> can be prepared as a 4th-level spell <sup><InnerLink showBacklink="backlink-faith-groetus-ref-M-2" id="faith-groetus-ref-M-2" data-hash-target to="faith-groetus-M">1</InnerLink></sup></li>
</ul>
<h2 id="faith-groetus-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 48</Link><br/>Groetus presides over the end times - the demise of the world, or perhaps the destruction of the multiverse itself. Having silently witnessed billions of souls from countless worlds filter through the Boneyard, he is unconcerned with the fates of individual heroes, villages, or even civilizations. Despite his chaotic alignment, he is an agent of inevitable fate, ensuring that all things pass. He chose this role for himself, the dispassionate observer in balance against the dispassionate judge.</p>
<p>Groetus's role is to close the book on this reality when the final page of its story is told. He knows only how the story ends, and uses that knowledge to piece together what is yet to come - a conflict occurs, this entity survives until the end of the story, this other entity does not, and so on - and what to do next once the tale is finished. His attention is on the final goal and the cosmic dynamics that may enable or delay that goal: the subtle movement of planes against each other, the brooding thoughts of rising gods, and the births and deaths of stars in the remote expanse of space.</p>
<p>Groetus rarely appears in human form, but a few records from ancient Azlant describe him as a tall, slender man wearing a gray, cowled robe that hangs heavily to the floor. He is slightly bent at the neck, as if bearing a great weight on his head, with ashen skin, hollow eyes, and long, smooth hands. His voice is the dry whisper of old paper, his laughter low and breathy, and his inflection archaic or foreign. His feet are bare and covered in soot, as if he had walked through an extinguished fire.</p>
<p>Most of Groetus's priests bear some kind of <Link to="/rule/sanity_and_madness">insanity</Link> (e.g. amnesia, mania, and paranoia). They can still function in society, but their broken minds hear whispers of the god's will, and they hold beliefs that no sane being would embrace. Note that Groetus's priests are insane even though none of their mental ability scores have been reduced to 0. Also, followers of the god do not see this insanity as an affliction; rather, they see this connection to Groetus as a gift worth celebrating. A priest's insanity can be cured, but unless she immediately rejects Groetus as a patron deity, she relapses in a matter of hours or days.</p>
<section data-footnotes>
<h3 id="faith-groetus-label">Footnotes</h3>
<ol>
<li id="faith-groetus-M">
<p>Only clerics with the Madness or Void domain can do this. <InnerLink id="backlink-faith-groetus-ref-M-1" data-hash-target to="faith-groetus-ref-M-1" aria-label="Back to reference M-1">↩</InnerLink> <InnerLink id="backlink-faith-groetus-ref-M-2" data-hash-target to="faith-groetus-ref-M-2" aria-label="Back to reference M-2">↩<sup>2</sup></InnerLink></p>
</li>
</ol>
</section>
</>};
const _gruhastha = {hasJL:true,title: "Gruhastha", jsx: <><div className="jumpList" id="faith-gruhastha-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-gruhastha-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-gruhastha-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-gruhastha-associated-with-gruhastha">Associated with Gruhastha</InnerLink></li><li><InnerLink toTop to="faith-gruhastha-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Gruhastha</div><div className="sub">The Keeper</div></div>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 17</Link></p>
<Floater format="faithhead" w="Gruhastha" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Animal,Good,Knowledge,Law,Travel" w="Shortbow" />
<FaithInfo pan="other" aoc="The Vudrani holy book" symbol="A mandala with four open books set as the gates of the compass points" cow="Absalom, Jalmeray, Katapesh, Mana Wastes, Qadira, Nex, Osirion, Vudra" nat="Vudrani" />
<h2 id="faith-gruhastha-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_gruhastha deity="Gruhastha" />
<h2 id="faith-gruhastha-paladin-code" data-hash-target>Paladin Code</h2>
<p>Paladins of Gruhastha are rare, for the Keeper's is not a martial faith. Those who champion his faith through arms typically do so out of need to travel to secluded villages or because they are sworn to protect specific holy sites or teachers. The code of Gruhastha's paladins contains the following adages.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>Transcendence requires tranquility. No one can learn who is hungry or afraid. My first goal must be to ensure peace and stability for the greatest number of people possible.</li>
<li>Enlightenment requires truth. I will not deny knowledge to those who seek answers without ill will, even if it seems to be harmful in the short term, as those who have false information will follow a false path.</li>
<li>All can find their way to enlightenment. Whenever possible, intelligent creatures should be reasoned with and their grievances understood. Even if no negotiated resolution is possible, the use of force is always to be regretted, for it represents a failure.</li>
<li>Ignorance is not malice. The misguided deserve mercy. They should be shown the error of their ways and given a fair chance to make amends.</li>
<li>Malice creates ignorance. Those who deliberately blind themselves to the concerns of others, the consequences of their actions, or the obligations of empathy spread and encourage these behaviors to those around them. Those who mislead others or argue in bad faith for the sake of their own selfishness must be opposed, and the truth of their actions revealed.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-gruhastha-associated-with-gruhastha" data-hash-target>Associated with Gruhastha</h2>
<blockquote>
<h3 id="faith-gruhastha-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 19</Link></p>
<h4 id="faith-gruhastha-cleric-inquisitor-paladin-warpriest">Cleric, Inquisitor, Paladin, Warpriest</h4>
<ul>
<li><Link to="/spell/burst_of_insight">Burst of Insight</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/object_reading">Object Reading</Link> can be prepared as a 2nd-level spell</li>
<li><Link to="/spell/clairaudience_clairvoyance">Clairaudience/Clairvoyance</Link> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<h2 id="faith-gruhastha-description" data-hash-target>Description</h2>
<p>The Keeper was born a mortal human, and in fact was <Link to="/faith/irori">Irori's</Link> nephew. He followed his uncle's teachings toward divinity, but broke away from Irori's path in the search for transcendent knowledge. Legend claims that Gruhastha created such a profound sacrament when he wrote the <em>Azvadeva Pujila</em> - not only in its divine wisdom, but in the understanding that a book is the truest vessel of knowledge - that he became one with the text, and the perfection of his feat elevated him to godhood.</p>
<p>Gruhastha's faith seeks to spread enlightenment, which is defined as knowledge guided by wisdom and tempered by empathy. Ignorance and small-minded cruelty are anathema to Gruhasthans, who attempt to respond first with education and teaching by example, but will, if necessary, use force to defend against threats that cannot be reasoned with. The Keeper teaches that those who fail to achieve transcendence in this life will have another opportunity in the next, and sometimes the greatest mercy is to hasten the cycle by a turn.</p>
<p>In his human guise, Gruhastha is depicted as a beautiful young man with dark, burnished skin and wavy black hair that falls just past his shoulders. His wings are plumed in red and green, and a mandala of countless deities haloes his head. The mandala represents all the collected wisdom of the gods recorded in the <em>Azvadeva Pujila.</em> Gruhasthans do not attempt to artistically depict their god in the form of the text itself, for any such depiction would be incomplete and therefore imperfect, and no greater insult to the Keeper exists than to associate him with imperfect understanding.</p>
</>};
const _grundinnar = {hasJL:true,title: "Grundinnar", jsx: <><div className="jumpList" id="faith-grundinnar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-grundinnar-associated-with-grundinnar">Associated with Grundinnar</InnerLink></li><li><InnerLink toTop to="faith-grundinnar-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Grundinnar</div><div className="sub">The Peacemaker</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Grundinnar" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Community,Good,Law,Protection" s="Archon (Good),Archon (Law),Defense,Friendship,Loyalty" w="light_&gt;Hammer" />
<FaithInfo pan="dwarf" aoc="Friendship, loyalty, peace" symbol="Glowing golden hammer" animal="Horse" color="Gold, white" />
<h2 id="faith-grundinnar-associated-with-grundinnar" data-hash-target>Associated with Grundinnar</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/honeyed_words">Honeyed Words</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/peacemakers_parley">Peacemaker's Parley</Link></li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-grundinnar-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 182</Link><br/><Link to="/faith/bolka">Bolka's</Link> brother encourages hard work and harmony, and brings together friends separated by distance or misunderstanding. Dwarves who form bonds of friendship with members of other races sometimes present them with gifts of small ornamental hammers in Grundinnar's honor.</p>
<p><strong>Sources</strong> <Link to="/source/dwarves_of_golarion">Dwarves of Golarion pg. 29</Link><br/>This glib deity is well practiced in breaking up fights over his sister Bolka. He mends fences, encourages dwarves to be neighborly, and makes sure that dwarves do not forget friends they haven't seen in decades.</p>
</>};
const _guyuku = {hasJL:true,title: "Guyuku", jsx: <><div className="jumpList" id="faith-guyuku-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-guyuku-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-guyuku-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Guyuku</div><div className="sub">Sea Devil</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 126</Link></p>
<Floater format="faithhead" w="Guyuku" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Strength,Water" s="Entropy,Fear,Ferocity,Oceans" w="Nine-ring broadsword" />
<FaithInfo pan="oni" aoc="Piracy, tea, tsunamis" />
<h2 id="faith-guyuku-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_guyuku deity="Guyuku" />
<h2 id="faith-guyuku-description" data-hash-target>Description</h2>
<p>The Sea Devil dwells in an underwater grotto amid the deadly isles of southern Minata and appears as a blue-skinned, one-eyed woman with the lower body of an eel.</p>
</>};
const _gyronna = {hasJL:true,title: "Gyronna", jsx: <><div className="jumpList" id="faith-gyronna-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-gyronna-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-gyronna-associated-with-gyronna">Associated with Gyronna</InnerLink></li><li><InnerLink toTop to="faith-gyronna-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Gyronna</div><div className="sub">The Angry Hag</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 53</Link></p>
<Floater format="faithhead" w="Gyronna" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Destruction,Evil,Madness" s="Corruption,Demon (Chaos),Demon (Evil),Hatred,Insanity,Nightmare,Rage" w="Dagger" />
<FaithInfo pan="other" aoc="Extortion, hatred, spite" symbol="Bloodshot eye" animal="Black cat" color="Pink, white" cow="River Kingdoms" nat="Kellid" />
<h2 id="faith-gyronna-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_gyronna deity="Gyronna" />
<h2 id="faith-gyronna-associated-with-gyronna" data-hash-target>Associated with Gyronna</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/vindictive_strike">Vindictive Strike</Link></li>
<li><Link to="/trait/wronged">Wronged</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/channel_hate">Channel Hate</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/hags_shabble">Hag's Shabble</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-gyronna-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 56</Link></p>
<h4 id="faith-gyronna-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/eyebite">Eyebite</Link> can be prepared as a 6th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-gyronna-description" data-hash-target>Description</h2>
<p>Few sources agree on Gyronna's origin, and her cults quietly hunt anyone who investigates it. Many place her origins in the First World, as a malicious fey princess who delighted in manipulation for her own amusement. After crossing a powerful rival - <Link to="/monster/baba_yaga">Baba Yaga</Link> or <Link to="/faith/magdh">Magdh</Link>, by most accounts - the immortal dilettante was punished with deformities and cast into the mortal realm. Other stories describe her as a trio of bickering sisters who befell the same fate, and were so mutilated that they were forced to lean on one another to even stand, eventually growing together into one loathsome, hateful whole. In the wake of such exile, kindness and civility are, to her, dribbles of poisoned honey, and Gyronna would burn all the world to ash to eradicate such mockery and deception.</p>
<p>Gyronna's complete figure is rarely depicted; she is more often represented as the same bloodshot eye her followers use as their unholy symbol. Her rare manifestations are chaotic, shifting form mid-conversation - sometimes decrepit, other times vibrantly young, beautiful, withered and dead, jubilant, weeping, or raging. According to ancient tales, the Angry Hag has no true form beyond the singular bulging eye through which she sees the shadows cast by even the brightest lights. Only her gender remains constant - though she presents vastly differing images of womanhood - as do the ragged vestments in which she wraps herself.</p>
</>};
const _haagenti = {hasJL:true,title: "Haagenti", jsx: <><div className="jumpList" id="faith-haagenti-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-haagenti-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-haagenti-associated-with-haagenti">Associated with Haagenti</InnerLink></li><li><InnerLink toTop to="faith-haagenti-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Haagenti</div><div className="sub">The Whispers Within</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Haagenti" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Artifice,Chaos,Evil,Strength" s="Alchemy (Artifice)&#42;,Construct,Demon (Chaos),Demon (Evil),Resolve,Self-Realization (Strength)&#42;,Toil" w="Battleaxe" />
<FaithInfo pan="demon" aoc="Alchemy, invention, transformation" symbol="Philosopher's stone" animal="Bull" color="Gold, lead gray" />
<h2 id="faith-haagenti-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_haagenti deity="Haagenti" />
<h2 id="faith-haagenti-associated-with-haagenti" data-hash-target>Associated with Haagenti</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/demonic_persuasion">Demonic Persuasion</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/channel_discord">Channel Discord</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/dagons_eye">Dagon's Eye</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-haagenti-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 56</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 16</Link><br/>Many believe that Haagenti, known in some circles as the Whispers Within (a conceit some inventors and alchemists liken to a form of external but mysterious muse that manifests as soft voices in the back of the mind) is among the least destructive and most reasonable of the demon lords. Of course, this impression is largely smoke and mirrors, for Haagenti is as cruel and sadistic as any demon lord. He simply masks his evil through alchemical creations and wondrous inventions that, while seeming beneficial, subtly influence the development of a society toward destruction. Transmuting lead to gold may seem like a financial miracle, but applied too often, it can destroy a nation's or even a world's economy. The power to bring back the dead may seem like the ultimate mercy, but most beings restored to life via Haagenti's gifts end up as sadists or demon-worshiping villains. The greatest secret he has revealed to mortals is the method of transmuting lead into gold using a <Link to="/magic-artifact/philosophers_stone">philosopher's stone</Link> (a revelation he granted the wizardly rulers of ancient Thassilon - that these rulers went on to become cruel and sadistic tyrants can be no mere coincidence), but he is the author of other secrets as well, such as the method of creating <Link to="/monster/retriever">retrievers</Link> and the principles underlying drow fleshwarping. Scholars believe Haagenti has been responsible for guiding many of humanity's greatest minds to discover new methods of inflicting destruction and pain on each other.</p>
<p>Haagenti has myriad forms and can change his appearance at will. He often appears as an especially attractive member of whatever race he interacts with, particularly in a shape that others will find seductive or pleasing to be around. Regardless of his form, he maintains a dark sense of humor and irony, incorporating some unsettling feature to reflect his demonic nature and mock the form he took. This could be obvious: horns, a hoofed foot, or demonic wings; it could instead be something more subtle, such as eyelids that blink sideways, fingernails on the undersides of his fingers, or a navel in the small of his back. In such cases, he might take pains to hide his "defect," only to reveal the truth after a victim has profited from the nefarious secrets Haagenti revealed.</p>
</>};
const _haborym = {hasJL:true,title: "Haborym", jsx: <><div className="jumpList" id="faith-haborym-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-haborym-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-haborym-associated-with-haborym">Associated with Haborym</InnerLink></li><li><InnerLink toTop to="faith-haborym-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Haborym</div><div className="sub">The Burning Hearth</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Haborym" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Fire,Law,Protection" s="Arson,Ash,Defense,Devil (Evil),Devil (Law)" w="Longspear" />
<FaithInfo pan="dukes" aoc="Immolation, renewal, shackles" symbol="Burning spider web" animal="Spider" color="Black, orange" />
<h2 id="faith-haborym-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_haborym deity="Haborym" />
<h2 id="faith-haborym-associated-with-haborym" data-hash-target>Associated with Haborym</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-haborym-description" data-hash-target>Description</h2>
<p>Three-headed Haborym resides in his 8-mile-long prison-fortress along with the imprisoned souls of some of the most dangerous beings to have ever lived.</p>
</>};
const _hadregash = {hasJL:true,title: "Hadregash", jsx: <><div className="jumpList" id="faith-hadregash-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hadregash-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hadregash-associated-with-hadregash">Associated with Hadregash</InnerLink></li><li><InnerLink toTop to="faith-hadregash-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hadregash</div><div className="sub">Greatest Supreme Chieftain Boss</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_117_assault_on_longshadow">Pathfinder #117: Assault on Longshadow pg. 77</Link></p>
<Floater format="faithhead" w="Hadregash" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Law,Strength,War" s="Blood,Devil (Evil),Devil (Law),Ferocity,Slavery" w="light_&gt;Flail" />
<FaithInfo pan="goblin" aoc="Goblin supremacy, slavery, territory" symbol="Chain and manacle" animal="Cougar" color="Green, red" />
<h2 id="faith-hadregash-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hadregash deity="Hadregash" />
<h2 id="faith-hadregash-associated-with-hadregash" data-hash-target>Associated with Hadregash</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/strength_of_the_barghest">Strength of the Barghest</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/barghest_feast">Barghest Feast</Link></li>
<li><Link to="/spell/hobbling_bomb_admixture">Hobbling Bomb Admixture</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/great_barghest_hero_cloak">Great Barghest Hero Cloak</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_117_assault_on_longshadow">Pathfinder #117: Assault on Longshadow pg. 77</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_ii">Summon Monster II</Link></strong><ul>
<li><Link to="/monster/goblin_snake">Goblin Snake</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/barghest">Barghest</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li><Link to="/monster/greater_barghest">Greater Barghest</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-hadregash-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_117_assault_on_longshadow">Pathfinder #117: Assault on Longshadow pg. 76</Link></p>
<h4 id="faith-hadregash-cleric-inquisitor-warpriest">Cleric, Inquisitor, Warpriest</h4>
<ul>
<li><Link to="/spell/blood_armor">Blood Armor</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/lead_blades">Lead Blades</Link> can be prepared as a 3rd-level spell</li>
</ul>
<h2 id="faith-hadregash-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_117_assault_on_longshadow">Pathfinder #117: Assault on Longshadow pg. 73</Link><br/>The Greatest Supreme Chieftain Boss is the strongest of the barghest hero-gods, with muscles rippling under his smoke-colored fur. His face is often twisted into a foul sneer and his eyes glint with cruel guile. While Hadregash's worshipers depict him as this powerful barghest, hobgoblin sects often depict him as one of their own kind, though with a similar expression. The hobgoblin version of Hadregash wears dark iron armor, wields a flail stained with blood, and often holds a chain lead attached to a human or elven slave or prisoner of war.</p>
</>};
const _haggakal = {hasJL:true,title: "Haggakal", jsx: <><div className="jumpList" id="faith-haggakal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-haggakal-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Haggakal</div><div className="sub">Father Moon</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 324</Link></p>
<Floater format="faithhead" w="Haggakal" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Madness,Strength" s="Demon (Chaos),Demon (Evil),Ferocity,Moon,Nightmare" w="Greatclub" />
<FaithInfo pan="giant" aoc="Darkness, inbreeding, ogres" symbol="Leering ogre face" animal="Boar" color="Tan, white" />
<h2 id="faith-haggakal-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/gods_and_magic">Gods and Magic pg. 49</Link><br/>This disgusting ogre god is a horrible round-faced thing, the offspring of some evil deity and a debased giant. Few ogres are intelligent enough to recognize things such as gods, but those who do believe him to be a great ogre's face in the sky. When the moon wanes, they believe he has turned away from the world to mate with his twin sister (who shares his name, looks, and temperament), which the ogres celebrate by raiding, looting, and raping. The waxing moon is his sister's belly growing large with another child or Haggakal turning to look upon the world again (or both, as ogres keep no records and have trouble remembering how they told the story the last time).</p>
</>};
const _halcamora = {hasJL:true,title: "Halcamora", jsx: <><div className="jumpList" id="faith-halcamora-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-halcamora-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-halcamora-associated-with-halcamora">Associated with Halcamora</InnerLink></li><li><InnerLink toTop to="faith-halcamora-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Halcamora</div><div className="sub">Lady of Ripe Bounty</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Halcamora" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Good,Luck,Plant,Weather" s="Agathion,Growth,Revelry,Seasons" w="Club" />
<FaithInfo pan="empyreal" aoc="Gardens, orchards, wine" symbol="Jug of grapes" animal="Ladybug" color="Red, white" />
<h2 id="faith-halcamora-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_halcamora deity="Halcamora" />
<h2 id="faith-halcamora-associated-with-halcamora" data-hash-target>Associated with Halcamora</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-halcamora-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 14</Link><br/>Halcamora appears as a young woman with sun-darkened skin, eyes of green so pale they're almost white, and a friendly, knowing smile. She wears brown robes kilted up to her knees, and her feet are always smudged with dirt and wine stains. From her shoulders sweep shell-like red wings marked with the distinctive black spots of a ladybug. Two slender black antennae curve up from her temples, and sleek black hair falls to her shoulders.</p>
<p>Halcamora can be found where sunlight shines on cultivated garden plots, where workers rest after a day in the fields, and anywhere where wine flows and grapes ripen. The Lady of Ripe Bounty leaves wilder areas to others and contents herself with small gardens, parks, and wineries. Peaceful farming communities that build temples to more powerful nature gods often raise a small shrine to Halcamora as well. Gardeners and vintners pay particular homage to the Lady of Ripe Bounty and her celestial agents, particularly in times of drought or harsh weather. The gentle <Link to="/family/agathion">agathion</Link> has little room for hatred in her heart, but she despises insect-bodied fiends who blight crops and carry plague.</p>
<p>Halcamora is a social empyreal lord and can often been found visiting the palaces of others, relaxing with a jug of wine at her elbow. At other times she resides in a leafy bower in the depths of the Forest of Whispered Longing in Nirvana.</p>
</>};
const _hanspur = {hasJL:true,title: "Hanspur", jsx: <><div className="jumpList" id="faith-hanspur-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hanspur-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hanspur-antipaladin-code">Antipaladin Code</InnerLink></li><li><InnerLink toTop to="faith-hanspur-associated-with-hanspur">Associated with Hanspur</InnerLink></li><li><InnerLink toTop to="faith-hanspur-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hanspur</div><div className="sub">The Water Rat</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 59</Link></p>
<Floater format="faithhead" w="Hanspur" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Chaos,Death,Travel,Water" s="Exploration,Murder,Rivers,Trade" w="Trident" />
<FaithInfo pan="other" aoc="River travel, rivers, smugglers" symbol="Rat walking on water" animal="Rat" color="Blue, gold" cow="River Kingdoms" nat="Kellid" />
<h2 id="faith-hanspur-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hanspur deity="Hanspur" />
<h2 id="faith-hanspur-antipaladin-code" data-hash-target>Antipaladin Code</h2>
<p>While antipaladins of Hanspur are exceedingly rare, a handful have emerged over the centuries to cause untold damage across the River Kingdoms. These cruel and vengeful followers focus their violence against adherents and suspected allies of the harbinger Corosbel, leading to violent and bloody inquisitions that, on the surface, are done in Hanspur's name. More likely, however, these vendettas serve only to consolidate the antipaladins' personal power or serve their own agendas. Their code is one of persecution under the guise of protection. Its tenets include the following adages.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Antipaladin Creed"><IonItem color="light" slot="header"><IonLabel>Antipaladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>Make them suffer as he did - drown your enemies alive so they may understand.</li>
<li>The river is free, but the land is our reward.</li>
<li>To kill death is to master it. We shall crush the daemons under our heel.</li>
<li>Respect is blood or gold; let none ply our rivers without giving respect.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-hanspur-associated-with-hanspur" data-hash-target>Associated with Hanspur</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/light_sleeper">Light Sleeper</Link></li>
<li><Link to="/trait/river_freedom">River Freedom</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<blockquote>
<h3 id="faith-hanspur-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 62</Link></p>
<h4 id="faith-hanspur-druid">Druid</h4>
</blockquote>
<ul>
<li><Link to="/spell/water_walk">Water Walk</Link> can be prepared as a 3rd-level spell</li>
</ul>
<blockquote>
<h4 id="faith-hanspur-ranger">Ranger</h4>
<ul>
<li><Link to="/spell/water_breathing">Water Breathing</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<h2 id="faith-hanspur-description" data-hash-target>Description</h2>
<p>Clerics of Hanspur, who are indoctrinated in the deeper mysteries of his faith, know that their god was not merely murdered by a traveling companion. The companion was a priest of the daemonic harbinger <Link to="/faith/corosbel">Corosbel</Link>, and the murder was a sacrificial ritual intended to consign Hanspur's soul to the Horseman of Death, <Link to="/faith/charon">Charon</Link>, with whom Corosbel wished to gain favor. However, the ritual sacrifice did not proceed as planned. Though the details of what went awry are unclear, Hanspur's clerics believe <Link to="/faith/gozreh">Gozreh</Link> subtly interceded, preventing Corosbel from claiming the entirety of Hanspur's soul for Abaddon. The remainder was bound within Hanspur's dire rat companion, Ashkaelae. Hanspur returned from death a week after the attempted sacrifice, rising from the Sellen River as a demigod with his latent mortal soul fractured. This transformation left him callous and cold. It is unclear whether Gozreh intended for Hanspur to emerge from the waters as a divine being or merely as a divine servitor; the inscrutable nature deity's lukewarm support of Hanspur suggests either that she did not intend for the Water Rat to ascend or that she is not entirely pleased with Hanspur's subsequent actions and attitudes.</p>
<p>Hanspur's mortal identity is a matter of contention among his priests, with different sects of his faithful claiming he was born to their people. Most notably, among Hanspur's Kellid followers, he is depicted as a legendary and ancient Kellid king whose death and attempted sacrifice signaled the fall of the Kellid people and the coming encroachment of southerners. Such followers of Hanspur believe that he ruled the region of the world now known as the River Kingdoms, and that by conquering the rivers in his name, they can reclaim their lost lands for themselves.</p>
<p>Whatever his true origin, Hanspur and his faithful haunt the Sellen River as vengeful guardians, hunting down followers of Corosbel and protecting river travelers from hazards of the waterways.</p>
</>};
const _hastrikhal = {hasJL:true,title: "Hastrikhal", jsx: <><div className="jumpList" id="faith-hastrikhal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hastrikhal-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hastrikhal-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hastrikhal</div><div className="sub">The Fires Within</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Hastrikhal" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Destruction,Fire,Evil,Madness" s="Ash,Catastrophe,Daemon,Smoke" w="Spear" />
<FaithInfo pan="daemon" aoc="Explosions, immolation, pyromaniacs" symbol="Spiral of fire and smoke" animal="None" color="Gray, orange" />
<h2 id="faith-hastrikhal-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hastrikhal deity="Hastrikhal" />
<h2 id="faith-hastrikhal-description" data-hash-target>Description</h2>
<p>Hastrikhal, the Fires Within, appears as a young woman with a billowing cloud of greasy smoke as hair.</p>
</>};
const _hastur = {hasJL:true,title: "Hastur", jsx: <><div className="jumpList" id="faith-hastur-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hastur-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hastur-associated-with-hastur">Associated with Hastur</InnerLink></li><li><InnerLink toTop to="faith-hastur-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hastur</div><div className="sub">The King in Yellow</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_110_the_thrushmoor_terror">Pathfinder #110: The Thrushmoor Terror pg. 73</Link></p>
<Floater format="faithhead" w="Hastur" m="Hastur" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Rune,Void" s="Dark Tapestry,Language,Stars,Wards" w="Rapier" />
<FaithInfo pan="old" aoc="Decadence, disorder, nihilism" symbol="The yellow sign" animal="None" color="Yellow" />
<h2 id="faith-hastur-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hastur deity="Hastur" />
<h2 id="faith-hastur-associated-with-hastur" data-hash-target>Associated with Hastur</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/unspeakable_bond">Unspeakable Bond</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/dreamed_secrets">Dreamed Secrets</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/yellow_sign">Yellow Sign</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/preklikins_book_of_cults">Preklikin's Book of Cults</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_110_the_thrushmoor_terror">Pathfinder #110: The Thrushmoor Terror pg. 71</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/monster/byakhee">Byakhee</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/keeper_of_the_yellow_sign">Keeper of the Yellow Sign</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-hastur-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_110_the_thrushmoor_terror">Pathfinder #110: The Thrushmoor Terror pg. 72</Link></p>
<h4 id="faith-hastur-cleric-warpriest">Cleric, Warpriest</h4>
</blockquote>
<ul>
<li><Link to="/spell/confusion">Confusion</Link> can be prepared as a 4th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-hastur-cleric">Cleric</h4>
</blockquote>
<ul>
<li><Link to="/spell/insanity">Insanity</Link> can be prepared as a 7th-level spell</li>
</ul>
<h2 id="faith-hastur-description" data-hash-target>Description</h2>
<p>As with many of the Great Old Ones, Hastur is imprisoned on a distant world. Yet unlike most of the imprisoned Great Old Ones, Hastur can manifest an avatar on other worlds as long as the light from the strange star in the sky of his prison world shines upon the targeted portion of the second world. He requires the assistance of powerful magic in order to manifest this avatar, known as the King in Yellow, but such magic need not be consciously wrought.</p>
<p>His cultists are masters of subtle magics that can trick unsuspecting victims into opening the way for the King in Yellow. Hastur's symbol, the Yellow Sign, is often used in conjunction with such magic, and often those who find the Yellow Sign become doomed to host the King in Yellow in their own minds, slowly transforming into his agents. Some of his followers regard him as a patron of shepherds, believing that the bulk of humanity are but sheep to be gathered for an unknown future use.</p>
<p>None know what Hastur looks like, for he has been imprisoned far longer than mortal life has existed. Those he takes as avatars when manifesting as the King in Yellow appear as entities clad in what seem to be frayed and tattered yellow robes. Only upon closer inspection are the "robes" revealed to be the creatures' flesh, and what lies hidden under the darkened hoods is horror incarnate.</p>
</>};
const _hataam = {hasJL:true,title: "Hataam", jsx: <><div className="jumpList" id="faith-hataam-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hataam-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hataam-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hataam</div><div className="sub">The River Eater</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 132</Link></p>
<Floater format="faithhead" w="Hataam" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Evil,Travel,Water,Weather" s="Fear,Rivers,Sahkil,Seasons,Storms" w="Net" />
<FaithInfo pan="sahkil" aoc="Drought, drowning, stagnation" />
<h2 id="faith-hataam-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hataam deity="Hataam" />
<h2 id="faith-hataam-description" data-hash-target>Description</h2>
<p>Monstrous creatures who prey on the weak and humanoid cultists who dwell in dreadful mires and fetid swamps venerate Hataam. They ritually drown or dehydrate those they sacrifice to the River Eater. Hataam appears as a tangle of flotsam and decayed limbs.</p>
</>};
const _hathor = {hasJL:true,title: "Hathor", jsx: <><div className="jumpList" id="faith-hathor-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hathor-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hathor</div><div className="sub">Mistress of Jubilation</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 68</Link></p>
<Floater format="faithhead" w="Hathor" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Air,Chaos,Charm,Good,Travel" s="Azata (Chaos),Azata (Good),Cloud,Exploration,Love,Revelry,Trade" w="Short sword" />
<FaithInfo pan="osirion" aoc="Dance, joy, love, music, the sky" symbol="Solar disk with horns" animal="Cow" />
<h2 id="faith-hathor-description" data-hash-target>Description</h2>
<p>The cow-headed goddess Hathor was worshiped from the earliest days of Ancient Osirion, and remained a popular deity throughout its history. A divinity of air and sky, Hathor is also a goddess of beauty and love, happiness and merriment. She is the queen of the dance, the mistress of music, and the sovereign of song. Hathor is a wife, a mother, and a lover, a goddess of fertility, sexuality, and motherhood. She is also a goddess of trade and goods that bring wealth from foreign lands.</p>
<p>Hathor is the daughter of <Link to="/faith/ra">Ra</Link>, and sister to <Link to="/faith/bastet">Bastet</Link>, <Link to="/faith/maat">Maat</Link>, and <Link to="/faith/sekhmet">Sekhmet</Link>. She is the consort of <Link to="/faith/horus">Horus</Link>, and as he is a god of kings, so is she a goddess of queens, though she is venerated by royalty and commoners alike. Hathor appears as a voluptuous cow-headed woman with the solar disk of her father Ra between her horns and carrying a sistrum. Sometimes she is depicted as a human woman with a horned headdress. More rarely, she is depicted as a great wild cow whose milk nourishes the living.</p>
<p>Hathor is a patron and protector of women, and is worshiped by mothers, wives, and lovers of all ages. She also serves as a patron of bards, dancers, musicians, and performers, which makes her a popular deity in thriving cities and their playhouses. In her role as a goddess of trade, Hathor is also a patron of miners, particularly those who mine for precious stones. Hathor's priesthood is predominantly female, and her temples hold great festivals full of music and dance where worshipers consume large amounts of beer and wine and revel for days on end.</p>
</>};
const _hei_feng = {hasJL:true,title: "Hei Feng", jsx: <><div className="jumpList" id="faith-hei_feng-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hei_feng-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hei_feng-antipaladin-code">Antipaladin Code</InnerLink></li><li><InnerLink toTop to="faith-hei_feng-associated-with-hei-feng">Associated with Hei Feng</InnerLink></li><li><InnerLink toTop to="faith-hei_feng-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hei Feng</div><div className="sub">Duke of Thunder</div></div>
<p><strong>Sources</strong> <Link to="/source/dragon_empires_gazetteer">Dragon Empires Gazetteer pg. 58</Link></p>
<Floater format="faithhead" w="Hei Feng~Hei%20Feng" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Air,Chaos,Destruction,Water,Weather" s="Catastrophe,Cloud,Lightning&#42;,Monsoon&#42;,Oceans,Protean,Storms,Wind" w="Nine-ring broadsword" />
<FaithInfo pan="tian" aoc="Sea, storms, thunder, wind" symbol="Lightning bolt issuing from a black storm cloud" animal="Raven" cow="Dtang Ma, Goka, Hwanggot, Kwanlai, Lingshen, Minata, Minkai, Wanshou, Xidao" nat="Tengu" />
<h2 id="faith-hei_feng-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hei_feng deity="Hei Feng" />
<h2 id="faith-hei_feng-antipaladin-code" data-hash-target>Antipaladin Code</h2>
<p>Antipaladins of Hei Feng are self-sufficient wanderers who roam the land, offering great aid or - more commonly - great destruction at their own whims. They are rarely deceptive about their intentions, and desperate people can ask them for help, knowing that these antipaladins will keep their word if they agree to offer assistance. Any slight, however, will be met with overwhelming retribution. The code of Hei Feng's antipaladins contains the following adages.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Antipaladin Creed"><IonItem color="light" slot="header"><IonLabel>Antipaladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>The blessing of the storm comes in lightning. I am permitted to offer sincerely altruistic aid, so long as that aid comes in the form of violence visited upon others.</li>
<li>The clouds warn of coming rain. My wrath may be sudden, but it is honest. I may trick a foe with boasts or cunning, but I do not pretend to be a friend to those I intend to harm. Such sycophancy is cowardice.</li>
<li>The wind cannot be chained. I stay nowhere for long, and I do not abide oaths that try to restrain me for longer than a month. If I make such promises, they have no weight, and those who trust them are fools.</li>
<li>My last word is a thunderclap. None shall insult me, or my god, without paying a terrible price. My revenge will be unstoppable and absolute.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-hei_feng-associated-with-hei-feng" data-hash-target>Associated with Hei Feng</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/crackling_tassel">Crackling Tassel</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<blockquote>
<h3 id="faith-hei_feng-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 25</Link></p>
<h4 id="faith-hei_feng-antipaladin-cleric-warpriest">Antipaladin, Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/gust_of_wind">Gust of Wind</Link> can be prepared as a 2nd-level spell</li>
<li><Link to="/spell/lightning_bolt">Lightning Bolt</Link> can be prepared as a 3rd-level spell</li>
<li><Link to="/spell/hydraulic_push">Hydraulic Push</Link> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<h2 id="faith-hei_feng-description" data-hash-target>Description</h2>
<p>Hei Feng is the patron deity of the <Link to="/race/tengu">tengu</Link> race, commonly depicted as a tengu with smoldering black feathers, glowing eyes, and a nine-ring broadsword that crackles with lightning. His manners are rude and his speech uncouth, and although he is capable of conducting himself with a courtier's polish when required, Hei Feng views such pretensions as ridiculous. When summoned to the Heavenly Court for official functions, he frequently interrupts his own flowery speeches with a belch or eruption of laughter. Yet the Duke of Thunder is no mere buffoon. He is a terrifying adversary, capable of unleashing massive destruction through the wind and waves. Whether his answer comes swiftly or slowly, Hei Feng answers provocations with overwhelming retaliation, and for this he is widely feared.</p>
<p>On occasion, Hei Feng regrets his excesses, particularly when they catch unintended victims. Sometimes the morning tide carries a lustrous pearl to the foundation stones of a home torn down by the past night's storms, or a child who loses her parents to the sea finds her nets filled with fish for the rest of her life. In such instances, people say, the Duke of Thunder is making amends.</p>
<p>Hei Feng is also known to be overcome with emotion when listening to music, gazing upon a painting or fireworks display, or watching the whirl and spectacle of costumed dancers. His taste in arts runs toward popular, less refined forms; he likes lion and dragon dancers, acrobats, and bawdy theater, but he has little patience for contemplating calligraphy scrolls or composing meditative poems. The one exception is that Hei Feng can be moved to tears by flower arrangements, particularly if they incorporate white lotuses or mirrors. These remind him of his much-adored wife, Lady Jingxi, the Poet of Dawn and Dusk, who left him centuries ago. Hei Feng misses his wife greatly and often weeps over her when deep in his cups, but in truth he was a neglectful husband, and his drunken protestations of love are directed more toward an idealized image than the real lady.</p>
</>};
const _hembad = {hasJL:true,title: "Hembad", jsx: <><div className="jumpList" id="faith-hembad-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hembad-associated-with-hembad">Associated with Hembad</InnerLink></li><li><InnerLink toTop to="faith-hembad-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hembad</div><div className="sub">Wise Grandfather</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Hembad" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Charm,Good,Luck" s="Azata (Chaos),Azata (Good),Cooperation,Fate,Love" w="Spiked chain" />
<FaithInfo pan="empyreal" aoc="Connections, matchmaking, synergy" symbol="Rings bound by ribbon" animal="Lovebird" color="Gold, silver" />
<h2 id="faith-hembad-associated-with-hembad" data-hash-target>Associated with Hembad</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-hembad-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>Hembad is the wise grandfather who sees connections between individuals and families. His followers teach that the right match can create a whole greater than the sum of its parts.</p>
</>};
const _horus = {hasJL:true,title: "Horus", jsx: <><div className="jumpList" id="faith-horus-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-horus-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Horus</div><div className="sub">The Distant Falcon</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 68</Link></p>
<Floater format="faithhead" w="Horus" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Air,Animal,Law,Nobility,Sun" s="Day,Feather,Inevitable,Leadership,Light,Wind" w="Khopesh" />
<FaithInfo pan="osirion" aoc="Rulership, the sky, the sun" symbol="Eye of Horus" animal="Falcon" />
<h2 id="faith-horus-description" data-hash-target>Description</h2>
<p>Horus is the god of the sky, the celestial falcon whose eyes are the sun and moon, whose speckled feathers are the stars, and whose wings are the sky. He is also a sun god, and in the form of Horakhty, or "Horus of the Two Horizons," he is a deity of both the rising and setting suns. The posthumous son of <Link to="/faith/osiris">Osiris</Link> and <Link to="/faith/isis">Isis</Link>, Horus faced off against the usurper <Link to="/faith/set">Set</Link>, and with his victory over the Lord of the Dark Desert, Horus became the rightful heir of Osiris. Horus took his father's place as king and ruled Osirion with his consort <Link to="/faith/hathor">Hathor</Link> during the Age of Anguish, becoming also a god of kings and pharaonic rule.</p>
<p>Horus appears as a man with the head of a falcon wearing the traditional double crown of pharaohs called the pschent. He is also sometimes represented as a great celestial falcon. His symbol, the eye of Horus, is used to ward off evil, and the symbol commonly appears on protective amulets and trinkets. As a sun deity and god of kings, Horus lends his support to <Link to="/faith/ra">Ra</Link>, and aids him in his continuous battles against <Link to="/faith/apep">Apep</Link>. An ally of Osiris and Isis, Horus is a steadfast enemy of Set, and the two have fought countless battles over the ages.</p>
<p>Horus is worshiped by kings and pharaohs, as well as by hunters, paladins, rangers, and warriors. He is sometimes venerated as part of a triad with Osiris and Isis, or as one-half of a royal couple with his consort Hathor, but there are temples dedicated solely to Horus as well. Though rare in this age, Horus' clergy gets along well with the faithful of <Link to="/faith/abadar">Abadar</Link>, as both churches value leadership and law. Temples to Horus are still found in the larger cities of Osirion.</p>
</>};
const _hshurha = {hasJL:true,title: "Hshurha", jsx: <><div className="jumpList" id="faith-hshurha-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hshurha-associated-with-hshurha">Associated with Hshurha</InnerLink></li><li><InnerLink toTop to="faith-hshurha-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hshurha</div><div className="sub">Duchess of All Winds</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Hshurha" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Air,Destruction,Evil,Weather" s="Fear,Storms,Wind" w="Longbow" />
<FaithInfo pan="elemental" aoc="Air, last breaths, windstorms" symbol="Lightning vortex around eye" animal="Roc" color="White, yellow" />
<h2 id="faith-hshurha-associated-with-hshurha" data-hash-target>Associated with Hshurha</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/affinity_for_the_elements">Affinity for the Elements</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/elemental_vigor">Elemental Vigor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-hshurha-description" data-hash-target>Description</h2>
<p>A cruel and capricious demigoddess, she builds monuments of dust and ice and destroys settlements as befits her whim. Due to her natural invisibility, few can speak to her true form. Hshurha's schemes are often so convoluted that they seem senseless, but she is, after all, an ancient entity whose very nature is as mercurial as the wind.</p>
</>};
const _hudima = {hasJL:true,title: "Hudima", jsx: <><div className="jumpList" id="faith-hudima-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hudima-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hudima-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hudima</div><div className="sub">Kinslayer</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 130</Link></p>
<Floater format="faithhead" w="Hudima" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Trickery" s="Deception,Fear,Fur,Tyranny" w="Kukri" />
<FaithInfo pan="rakshasa" aoc="N/A" />
<h2 id="faith-hudima-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hudima deity="Hudima" />
<h2 id="faith-hudima-description" data-hash-target>Description</h2>
<p>The Kinslayer was once conjoined to her twin. After making a deal with an infernal duke, she lured her sister into a torpid sleep and murdered her, which enabled her to step out of her old body and into a new immortal form.</p>
</>};
const _hydim = {hasJL:true,title: "Hydim", jsx: <><div className="jumpList" id="faith-hydim-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-hydim-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-hydim-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Hydim</div><div className="sub">of the Eternal Fast</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 110</Link></p>
<Floater format="faithhead" w="Hydim" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Knowledge,Law,Madness" s="Insanity,Memory,Nightmare,Thought" w="Kukri" />
<FaithInfo pan="asura" aoc="Eternity, hunger, madness" />
<h2 id="faith-hydim-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_hydim deity="Hydim" />
<h2 id="faith-hydim-description" data-hash-target>Description</h2>
<p>Hydim appears as an emaciated man with a face on the front and the back of his head. Each of his arms ends in a pair of hands with separate wrists that bend in opposite directions. He was born from the ravenous hunger of a nation where a fickle god accidentally created a devastating famine.</p>
</>};
const _iaozrael = {hasJL:true,title: "Iaozrael", jsx: <><div className="jumpList" id="faith-iaozrael-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-iaozrael-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-iaozrael-associated-with-iaozrael">Associated with Iaozrael</InnerLink></li><li><InnerLink toTop to="faith-iaozrael-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Iaozrael</div><div className="sub">The Untarnished Angel</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Iaozrael" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Destruction,Evil,Law,Sun" s="Day,Devil (Evil),Devil (Law),Light,Rage" w="Scythe" />
<FaithInfo pan="dukes" aoc="Authority, hubris, liars" symbol="Burning wings" animal="Chicken" color="Black, red" />
<h2 id="faith-iaozrael-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_iaozrael deity="Iaozrael" />
<h2 id="faith-iaozrael-associated-with-iaozrael" data-hash-target>Associated with Iaozrael</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-iaozrael-description" data-hash-target>Description</h2>
<p>Once a beautiful angel, Iaozrael fell completely to the evil the harbored deep in his heart when he reached out to touch <Link to="/faith/sarenrae">Sarenrae's</Link> brilliant wings and found his own soul wanting.</p>
</>};
const _iapholi = {hasJL:true,title: "Iapholi", jsx: <><div className="jumpList" id="faith-iapholi-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-iapholi-associated-with-iapholi">Associated with Iapholi</InnerLink></li><li><InnerLink toTop to="faith-iapholi-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Iapholi</div><div className="sub">Child of Bloodstone</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_144_midwives_to_death">Pathfinder #144: Midwives to Death pg. 74-75</Link></p>
<Floater format="faithhead" w="Iapholi" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Community,Glory,Strength" s="Family,Resolve" v="v" w={<>tail slap or <Link to="/eq-weapon/heavy_flail">heavy flail</Link></>} o="Iapholi can grant 9th-level spells." />
<FaithInfo pan="iblydan" aoc="Monstrous heritage, acceptance" cow="Dhuraxilis" nat="monster" />
<h2 id="faith-iapholi-associated-with-iapholi" data-hash-target>Associated with Iapholi</h2>
<blockquote>
<h3 id="faith-iapholi-unique-spell-rules">Unique Spell Rules</h3>
<h4 id="faith-iapholi-cleric-oracle-warpriest">Cleric, Oracle, Warpriest</h4>
<ul>
<li><Link to="/spell/beast_shape_iii">Beast Shape III</Link> can be prepared as a 5th-level spell <sup><InnerLink showBacklink="backlink-faith-iapholi-ref-M-1" id="faith-iapholi-ref-M-1" data-hash-target to="faith-iapholi-M">1</InnerLink></sup></li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/beast_shape_iv">Beast Shape IV</Link> can be prepared as a 6th-level spell <sup><InnerLink showBacklink="backlink-faith-iapholi-ref-M-2" id="faith-iapholi-ref-M-2" data-hash-target to="faith-iapholi-M">1</InnerLink></sup></li>
</ul>
<blockquote>
<h4 id="faith-iapholi-cleric-oracle">Cleric, Oracle</h4>
<ul>
<li><Link to="/spell/magical_beast_shape">Magical Beast Shape</Link> can be prepared as a 7th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-iapholi-description" data-hash-target>Description</h2>
<p>Many of the first myth-speaking prophecies demanded daring acts of beast slaying, pitting would-be hero-gods against the likes of hydras, minotaurs, and wyverns. As these godlings increasingly sought out Iblydan monsters, the harpy Ekriathae sought some means of defending her inhuman kin. Using her songs, she wooed a trio of cyclopes from their acropolis and coaxed them into granting her a prophecy of her own. Upon fulfilling its terms and attaining mythic power, she became a force of vengeance, tracking and slaying those who purposefully hunted monsters. She perished of old age in -422 AR, surrounded by followers from dozens of species whom she entreated to consume her body that she might be reborn again in a time of need.</p>
<p>Since then, the mysterious cult of Ekrian Revival has revered Ekriathae's deceased spirit, always watching for signs of her return. Six different monsters over the ages have received the cult's endorsement as her reincarnated successors, each born with mythic potential far exceeding their mortal form. The monsters of Iblydos rejoiced in 4702 when the bestial infant Iapholi received the cult's blessing.</p>
<p>Raised almost entirely in Dhuraxilis, the young Iapholi (female half-fiend human oracle 4/hierophant 9) has embraced a philosophy of exalting and empowering monstrous creatures that matches the city-state's cosmopolitan ideals. As a result, the archipelago boasts a growing number of piously pensive and proud magical beasts less eager to provoke their humanoid neighbors. However, a strong contingent of traditionalist monsters chafes under the outwardly pacifist doctrine and urges Iapholi to drown the Iblydan city-states, which they see as invaders, in a wave of bloodshed once and for all. Numerous factions have sent assassins to snuff out Iapholi, hoping to either prevent a monstrous demigod from unifying the many beasts or use her death to rally a terrifying army.</p>
<section data-footnotes>
<h3 id="faith-iapholi-label">Footnotes</h3>
<ol>
<li id="faith-iapholi-M">
<p>Can only be used to assume the form of a magical beast. <InnerLink id="backlink-faith-iapholi-ref-M-1" data-hash-target to="faith-iapholi-ref-M-1" aria-label="Back to reference M-1">↩</InnerLink> <InnerLink id="backlink-faith-iapholi-ref-M-2" data-hash-target to="faith-iapholi-ref-M-2" aria-label="Back to reference M-2">↩<sup>2</sup></InnerLink></p>
</li>
</ol>
</section>
</>};
const _iggeret = {hasJL:true,title: "Iggeret", jsx: <><div className="jumpList" id="faith-iggeret-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-iggeret-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-iggeret-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Iggeret</div><div className="sub">She Who Was Lost</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 132</Link></p>
<Floater format="faithhead" w="Iggeret" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Darkness,Evil,Protection,Void" s="Fear,Isolation,Loss,Night,Sahkil" w="Shortbow" />
<FaithInfo pan="sahkil" aoc="Darkness, empty places, pits" />
<h2 id="faith-iggeret-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_iggeret deity="Iggeret" />
<h2 id="faith-iggeret-description" data-hash-target>Description</h2>
<p>Iggeret claims she was once a mortal who faked her own kidnapping just to see how it would affect her family and village. After her parents killed themselves out of despair, She Who Was Lost entombed herself with their bodies to join them in death. Iggeret appears as a young, drowned girl with a skeletal face.</p>
</>};
const _ilsurrish = {hasJL:true,title: "Il'surrish", jsx: <><div className="jumpList" id="faith-ilsurrish-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ilsurrish-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ilsurrish-associated-with-ilsurrish">Associated with Il'surrish</InnerLink></li><li><InnerLink toTop to="faith-ilsurrish-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Il'surrish</div><div className="sub">The Wanderer</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 8</Link></p>
<Floater format="faithhead" w="Il'surrish" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Animal,Artifice,Chaos,Plant" v="v" w={<><Link to="/rule/unarmed_strike">Unarmed strike</Link></>} />
<FaithInfo pan="protean" aoc="Formlessness, loss of control, and potential" symbol="Cerulean sphere dotted with stars" />
<h2 id="faith-ilsurrish-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ilsurrish deity="Il'surrish" />
<h2 id="faith-ilsurrish-associated-with-ilsurrish" data-hash-target>Associated with Il'surrish</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Class<ul>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-ilsurrish-description" data-hash-target>Description</h2>
<p>Il'surrish the Wanderer seldom manifests physically, but when it does, it usually appears as a lesser <Link to="/family/protean">protean</Link> wrought of furious cerulean light. More commonly the Wanderer possesses a <Link to="/family/demon">demon</Link>, <Link to="/family/devil">devil</Link>, or <Link to="/family/archon">archon</Link> who, overwhelmed, burns like a metaphysical candle from the inside out, consumed by the experience. Those few who survive recall only a beautiful and horrific sensory avalanche - an experience on par with a <Link to="/monster/keketar">keketar's</Link> description of its first shallow communion with the <Link to="/faith/speakers_of_the_depths">Speakers of the Depths</Link>. Il'surrish's largely protean clergy are collectively known as the Asomatous Clutch, and many of them are gifted with insubstantiality as well.</p>
<p>Il'surrish's mobile realm, the Labyrinth of Light and Loss, is an ever-shifting amalgamation of hundreds of castles, a serpentine mating ball of architecture orbited by shattered, petrified <Link to="/family/qlippoth">qlippoth</Link> and the broken remnants of the primal inevitable Argreth the Burning Monolith. The realm only rarely ventures beyond the deep Maelstrom, usually during rare conclaves of gods and protean lords.</p>
</>};
const _imbrex = {hasJL:true,title: "Imbrex", jsx: <><div className="jumpList" id="faith-imbrex-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-imbrex-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-imbrex-associated-with-imbrex">Associated with Imbrex</InnerLink></li><li><InnerLink toTop to="faith-imbrex-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Imbrex</div><div className="sub">The Twins</div></div>
<p><strong>Sources</strong> <Link to="/source/the_first_world_realm_of_the_fey">The First World, Realm of the Fey pg. 22</Link></p>
<Floater format="faithhead" w="Imbrex" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Community,Earth,Law,Strength" s="Family,Home,Metal,Resolve" w="Dire flail" />
<FaithInfo pan="eldest" aoc="Endings, statues, twins" symbol="Clasped hands whose forearms bend and merge together, creating a loop" animal="animals that hibernate or go into stasis" color="Gray, silver" />
<h2 id="faith-imbrex-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_imbrex deity="Imbrex" />
<h2 id="faith-imbrex-associated-with-imbrex" data-hash-target>Associated with Imbrex</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Summoner<ul>
<li><Link to="/arc-summoner/twinned_summoner">Twinned Summoner</Link></li>
</ul>
</li>
<li>Unchained Summoner<ul>
<li><Link to="/arc-unchained_summoner/twinned_summoner">Twinned Summoner</Link></li>
</ul>
</li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/shaper_of_reality">Shaper of Reality</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/fey_friend">Fey Friend</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-imbrex-description" data-hash-target>Description</h2>
<p>Standing hundreds of feet high, the twin statues known collectively as Imbrex are simultaneously the most and least accessible of the Eldest. True, the Statue Lords can be found and approached easily enough, yet even those who live in the city sprawling over and around the Eldest's feet have no idea when or how the unmoving demigod might answer their prayers and questions.</p>
<p>The entity called Imbrex takes the form of two immense statues of identical androgynous humanoids, their abbreviated features and smooth skin suggesting a vaguely reptilian nature. Whether these statues are in fact the Eldest's bodies or simply monuments in which their consciousness resides remains an enigma, as does the question of whether the Twins are siblings sharing some sort of hive mind or a single creature split into two bodies. Regardless, for as long as the Twins have stood, they have never been seen to move or change expression. To most observers, the only signs of their sentience are the booming telepathic commands capable of shattering minds or elevating them, as well as the strange, addictive dreams that leak out into the area around the statues, sometimes taking on physical substance. Though Imbrex has remained silent on the subject, many First World residents - including other Eldest - believe that when the Statue Lords finally deign to walk, it will be to bring about the end of both the First World and the Material Plane, unmaking them both in order to usher in the next phase of creation.</p>
<p>Despite the teeming city of Anophaeus at the statues' feet, Imbrex appears to care little for their worshipers, often rewarding or punishing seemingly random actions with equally mysterious magical effects. On those occasions when invaders or revolutionaries have sought to take the city, the statues have alternated between doing nothing and savaging the attackers with reality-altering dreams or bursts of psychic energy. Many seek or claim to interpret the dreams of the Twins, yet even those few adherents consistently granted magical boons are rarely given tasks outright, and Imbrex seems content to let their disciples pursue their own ends. Of the other Eldest, Imbrex confers most frequently with <Link to="/faith/ragadahn">Ragadahn</Link> and <Link to="/faith/magdh">Magdh</Link>, as their attention to prophecy and lost cultures ties in well with the Statue Lords' only apparent interest: the endings of things both great and small. If there's any truth to the rumor that Imbrex once wore a different shape and was trapped in its current motionless form by another Eldest or an outside god, the Twins either do not seek vengeance, or else already took it long ago.</p>
</>};
const _immonhiel = {hasJL:true,title: "Immonhiel", jsx: <><div className="jumpList" id="faith-immonhiel-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-immonhiel-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-immonhiel-associated-with-immonhiel">Associated with Immonhiel</InnerLink></li><li><InnerLink toTop to="faith-immonhiel-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Immonhiel</div><div className="sub">Balm-Bringer</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Immonhiel" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Good,Healing,Plant" s="Azata (Chaos),Azata (Good),Growth,Medicine&#42;,Restoration,Resurrection" w="Handaxe" />
<FaithInfo pan="empyreal" aoc="Herbs, medicine, toads" symbol="Herb-covered wooden toad" animal="Toad" color="Brown, green" />
<h2 id="faith-immonhiel-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_immonhiel deity="Immonhiel" />
<h2 id="faith-immonhiel-associated-with-immonhiel" data-hash-target>Associated with Immonhiel</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-immonhiel-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 14</Link><br/>Immonhiel appears as a regal woman of advanced age. Her moss-green hair hangs in two thick braids on either side of her lined face, and she has brown skin and dark, flashing eyes that hold great wisdom. She wears a soft leather vest fringed with emerald green silk and a leather skirt. The innumerable tiny pouches and glass vials that hang from a sash around her waist are rumored to contain cures to every malady known to mortals. The soothing empyreal lord's right arm is not flesh, but a knotty length of pine carved in the shape of an arm with long, capable-looking fingers at its end.</p>
<p>Balm-Bringer is a healer on the eternal battlefields of the planes, where she nurses injured angels back to health and soothes the wounds of empyreal lords who clashed with the armies of evil and destruction. Her favored servants travel the mortal world, passing on herbal remedies and advice on how best to tend potent marsh plants, all the while teaching combat medics and battlefield healers the best techniques to ensure their warriors live to fight another day. Balm-Bringer also understands that some cannot be healed. For them, she provides ointments that take away the pain and grant peace until life's final moments.</p>
<p>Many have need of Balm-Bringer, and she finds a home wherever she wanders. Nearly all the empyreal lords have hosted Immonhiel at some point, and many mortals have housed her without even knowing the nature of the stranger who slept under their roof.</p>
</>};
const _imot = {hasJL:true,title: "Imot", jsx: <><div className="jumpList" id="faith-imot-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-imot-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-imot-associated-with-imot">Associated with Imot</InnerLink></li><li><InnerLink toTop to="faith-imot-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Imot</div><div className="sub">The Symbol of Doom</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 9</Link></p>
<Floater format="faithhead" w="Imot" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Luck,Repose,Rune,Weather" v="v" w={<><Link to="/eq-armor/light_wooden_shield">Light shield</Link></>} />
<FaithInfo pan="psychopomp" aoc="Inevitably, mathematics, and portents" symbol="Three adjacent circles arranged above, bisected by, and below a horizontal line" />
<h2 id="faith-imot-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_imot deity="Imot" />
<h2 id="faith-imot-associated-with-imot" data-hash-target>Associated with Imot</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Classes<ul>
<li><Link to="/pclass/mortal_usher">Mortal Usher</Link></li>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-imot-description" data-hash-target>Description</h2>
<p>While most commonly associated with mass deaths, Imot was born from mortal guilt and the desire for hindsight in the wake of tragedy. Rather than cause loss of life directly, their machinations precede large disasters, though as the penultimate usher of order, they also arrange for disasters when mortal cultures are too slow in dying. A compulsion buried deep within Imot compels them to hide clues to every disaster in the natural world before the event transpires, wrapped in confounding symbolism and boggling equations. These vague hints and hidden meanings inspire anxiety in most mortal minds. To those unaware of the true nature of these premonitions, this takes the form of subconscious unease; to those aware of the usher's omens, these clues provide a means of averting disaster that is often found far too late. Because of this, Imot is also the usher of dread, paranoia, self-blame for unavoidable disasters, and the omnipresent fear of personal failing.</p>
<p>Imot's nature makes them the natural patron of mathematicians - especially those who press the boundaries of mortal understanding - and the bearer of souls that perished due to seemingly inevitable ends or that died en masse. People plagued with uneasy premonitions, be they true glimpses of impending tragedy or simply figments of the mind, are sometimes drawn toward the worship of Imot. Prophets who seek accurate omens in an age of lost prophecy are drawn to Imot's complex and hidden portents, seeking to painstakingly unravel the usher's hidden clues to look into the future. The Symbol of Doom's own predictions aren't divine in nature, however, and are simply the result of their own infinitely complex calculations.</p>
<p>Imot manifests as a golden, four-sided pyramid with a wing sprouting from each of their facets. They have great difficulty expressing themselves verbally and instead conjure images and symbols to communicate. Those who serve the Symbol of Doom for many years eventually learn this unique language, but mortal parishioners and young psychopomps find this unique communication frustrating. Because even fellow ushers find Imot challenging, Imot rarely leaves their domain in the Tetravia, a mass of crossroads and towers situated between the Eight Courts, from which the Symbol of Doom observes the mortal world and Outer Planes, ever in search of new patterns and secrets.</p>
</>};
const _inkariax = {hasJL:true,title: "Inkariax", jsx: <><div className="jumpList" id="faith-inkariax-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-inkariax-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-inkariax-associated-with-inkariax">Associated with Inkariax</InnerLink></li><li><InnerLink toTop to="faith-inkariax-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Inkariax</div><div className="sub">The White Death</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 120</Link></p>
<Floater format="faithhead" w="Inkariax" m="Inkariax" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Law,Void,Water" s="Fear,Ice,Isolation,Slavery" w="Spiked Gauntlet" />
<FaithInfo pan="kyton" aoc="Absolute cold, preservation, solitude" />
<h2 id="faith-inkariax-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_inkariax deity="Inkariax" />
<h2 id="faith-inkariax-associated-with-inkariax" data-hash-target>Associated with Inkariax</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/libitinarii">Libitinarii</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-inkariax-description" data-hash-target>Description</h2>
<p>Stillness, solitude, and stasis: these are the true perfections. The White Death knows the fleetingness of perfection and seeks to preserve it. Whether in lands gripped by ice, ornate vaults, or deepest space, frozen-fingered Inkariax hoards and protects all manner of beautiful treasures, singular notes, and perfect souls against the ravages of entropy.</p>
</>};
const _inma = {hasJL:true,title: "Inma", jsx: <><div className="jumpList" id="faith-inma-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-inma-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-inma-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Inma</div><div className="sub">The Empress of the World</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 126</Link></p>
<Floater format="faithhead" w="Inma" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Community,Evil,Law,Nobility" s="Family,Home,Leadership,Tyranny" w="Katana" />
<FaithInfo pan="oni" aoc="Lavish wealth, origami, servitude" />
<h2 id="faith-inma-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_inma deity="Inma" />
<h2 id="faith-inma-description" data-hash-target>Description</h2>
<p>The most powerful of the oni daimyo of Tian Xia is Inma, the Empress of the World. She dwells in a fortress nestled in a hidden valley under the highest peak in the oni-ruled nation of Chu Ye. She appears as dark-skinned, three-eyed, four-armed <Link to="/monster/void_yai">void yai</Link>.</p>
</>};
const _iomedae = {hasJL:true,title: "Iomedae", jsx: <><div className="jumpList" id="faith-iomedae-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-iomedae-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-iomedae-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-iomedae-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-iomedae-divine-fighting-technique">Divine Fighting Technique</InnerLink></li><li><InnerLink toTop to="faith-iomedae-associated-with-iomedae">Associated with Iomedae</InnerLink></li><li><InnerLink toTop to="faith-iomedae-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Iomedae</div><div className="sub">The Inheritor</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 76</Link></p>
<Floater format="faithhead" w="Iomedae" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Glory,Good,Law,Sun,War" s="Archon (Good),Archon (Law),Chivalry,Day,Duels,Heroism,Honor,Hubris (Glory)&#42;,Light,Redemption,Revelation,Sovereignty,Tactics" i="Banishment,Chivalry,Clandestine,Final Rest,Heresy,Justice,Order,Persistence,Sedition,Truth,Valor" w="Longsword" />
<FaithInfo pan="core" otherPan={["ascended","halfling","godclaw"]} aoc="Honor, justice, rulership, valor" realm="Swordhome, Heaven" ally={["Abadar","Sarenrae","Torag"]} rel={<><Link to="/faith/cayden_cailean">Cayden Cailean</Link> (ascended brother), Norgorber (ascended brother)</>} enemy={["Asmodeus","Norgorber","Lamashtu"]} minions={<><Link to="/subtype/angel">angels</Link>, <Link to="/subtype/archon">archons</Link>, <Link to="/monster/lammasu">lammasus</Link></>} herald={<><Link to="/monster/hand_of_the_inheritor">Hand of the Inheritor</Link> (a golden-skinned angel)</>} temple="castles, cathedrals, churches" days="Armasse (a day devoted to the training of new soldiers and studying history, August 16th), Ascendance Day (a day of singing and forgiving old grievances in honor of Iomedae's divine ascension, October 6th), Remembrance Moon (somber celebration of those who fought in past crusades, first full moon of May)" symbol="Sword and sun" animal="Lion" color="Red, white" cow="Absalom, Andoran, Cheliax, Galt, Lastwall, Mendev, Molthune, Nirmathas, Sargava" nat="Chelaxian" />
<h2 id="faith-iomedae-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_iomedae deity="Iomedae" />
<h2 id="faith-iomedae-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 77</Link><br/>By spending 10 minutes in prayer to Iomedae (this may take place during daily preparation of spells), a character can activate a <Link to="/spell/holy_aura">holy aura</Link> or <Link to="/spell/shield_of_law">shield of law</Link> effect on himself (CL 20th) that lasts for the next 12 hours.</p>
</blockquote>
<h2 id="faith-iomedae-paladin-code" data-hash-target>Paladin Code</h2>
<p>The paladins of Iomedae are just and strong, crusaders who live for the joy of righteous battle. Their mission is to right wrongs and eliminate evil at its root. They serve as examples to others, and their code demands they protect the weak and innocent by eliminating sources of oppression, rather than merely the symptoms. They may back down or withdraw from a fight if they are overmatched, but if their lives will buy time for others to escape, they must give them. Their tenets include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>I will learn the weight of my sword. Without my heart to guide it, it is worthless - my strength is not in my sword, but in my heart. If I lose my sword, I have lost a tool. If I betray my heart, I have died.</li>
<li>I will have faith in the Inheritor. I will channel her strength through my body. I will shine in her legion, and I will not tarnish her glory through base actions.</li>
<li>I am the first into battle, and the last to leave it.</li>
<li>I will not be taken prisoner by my free will. I will not surrender those under my command.</li>
<li>I will never abandon a companion, though I will honor sacrifice freely given.</li>
<li>I will guard the honor of my fellows, both in thought and deed, and I will have faith in them.</li>
<li>When in doubt, I may force my enemies to surrender, but I am responsible for their lives.</li>
<li>I will never refuse a challenge from an equal. I will give honor to worthy enemies, and contempt to the rest.</li>
<li>I will suffer death before dishonor.</li>
<li>I will be temperate in my actions and moderate in my behavior. I will strive to emulate Iomedae's perfection.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-iomedae-divine-fighting-technique" data-hash-target><Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link></h2>
<blockquote>
<h3 id="faith-iomedae-iomedaes-inspiring-sword">Iomedae's Inspiring Sword</h3>
<p><strong>Sources</strong> <Link to="/source/weapon_masters_handbook">Weapon Master's Handbook</Link></p>
<p>Iomedae demonstrates how to turn a longsword into a shining beacon of hope.</p>
<p><strong>Optional Replacement:</strong> A paladin who worships Iomedae can replace a mercy with this initial benefit, even if she doesn't meets its prerequisites.</p>
<p><strong>Initial Benefit:</strong> While wielding a longsword, you can perform an impressive display of prowess as a full-round action. All allies within 30 feet who can see your display gain a +2 sacred bonus on attack rolls, saving throws, and skill checks for 1 round + 1 round per 5 points of base attack bonus you have.</p>
<p><strong>Advanced Prerequisite:</strong> <Link to="/feat/dazzling_display">Dazzling Display</Link>, <Link to="/feat/weapon_focus">Weapon Focus</Link> (longsword), Base Attack Bonus +10.</p>
<p><strong>Optional Advanced Replacement:</strong> A paladin of at least 9th level who worships Iomedae can replace a mercy with the following advanced benefit, even if she doesn't meet the benefit's prerequisites.</p>
<p><strong>Advanced Benefit:</strong> As a standard action or at the end of a charge, you can make an attack against a foe with a longsword. If you succeed, you grant all allies who can see your attack a +2 sacred bonus on attack rolls, saving throws, and skill checks for 1 minute.</p>
</blockquote>
<h2 id="faith-iomedae-associated-with-iomedae" data-hash-target>Associated with Iomedae</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Cavalier<ul>
<li><Link to="/arc-cavalier/standard_bearer">Standard Bearer</Link></li>
</ul>
</li>
<li>Cleric<ul>
<li><Link to="/arc-cleric/crusader">Crusader</Link></li>
</ul>
</li>
<li>Paladin<ul>
<li><Link to="/arc-paladin/iomedaen_enforcer">Iomedaen Enforcer</Link></li>
<li><Link to="/arc-paladin/shining_knight">Shining Knight</Link></li>
</ul>
</li>
<li>Ranger<ul>
<li><Link to="/arc-ranger/battle_scout">Battle Scout</Link></li>
</ul>
</li>
</ul>
</li>
<li>Prestige Classes<ul>
<li><Link to="/pclass/heritor_knight">Heritor Knight</Link></li>
<li><Link to="/pclass/inheritors_crusader">Inheritor's Crusader</Link></li>
<li><Link to="/pclass/knight_of_ozem">Knight of Ozem</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/a_shining_beacon">A Shining Beacon</Link></li>
<li><Link to="/trait/divine_warrior">Divine Warrior</Link></li>
<li><Link to="/trait/inheritors_immunity">Inheritor's Immunity</Link></li>
<li><Link to="/trait/purity_of_faith">Purity of Faith</Link></li>
<li><Link to="/trait/regal_presence">Regal Presence</Link></li>
<li><Link to="/trait/searing_beacon">Searing Beacon</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/disciple_of_the_sword">Disciple of the Sword</Link></li>
<li><Link to="/feat/hands_of_valor">Hands of Valor</Link></li>
<li><Link to="/feat/protective_channel">Protective Channel</Link></li>
<li><Link to="/feat/strike_true">Strike True</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/bestow_grace_of_the_champion">Bestow Grace of the Champion</Link></li>
<li><Link to="/spell/burst_of_glory">Burst of Glory</Link></li>
<li><Link to="/spell/inheritors_smite">Inheritor's Smite</Link></li>
<li><Link to="/spell/light_prison">Light Prison</Link></li>
<li><Link to="/spell/litany_of_righteousness">Litany of Righteousness</Link></li>
<li><Link to="/spell/spear_of_purity">Spear of Purity</Link></li>
<li><Link to="/spell/weapons_against_evil">Weapons Against Evil</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Altar<ul>
<li><Link to="/magic-altar/altar_of_iomedae">Altar of Iomedae</Link></li>
</ul>
</li>
<li>Armor<ul>
<li><Link to="/magic-armor/icon_of_order">Icon of Order</Link></li>
<li><Link to="/magic-armor/inheritors_breastplate">Inheritor's Breastplate</Link></li>
<li><Link to="/magic-armor/war_commanders_field_plate">War Commander's Field Plate</Link></li>
</ul>
</li>
<li>Ring<ul>
<li><Link to="/magic-ring/knight_inheritors_ring">Knight-Inheritor's Ring</Link></li>
</ul>
</li>
<li>Weapons<ul>
<li><Link to="/magic-weapon/crusaders_longsword">Crusader's Longsword</Link></li>
<li><Link to="/magic-weapon/inheritors_light">Inheritor's Light</Link></li>
<li><Link to="/magic-weapon/iomedaes_needle">Iomedae's Needle</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/knights_pennon_battle">Knight's Pennon (Battle)</Link></li>
<li><Link to="/magic-wondrous/cloak_of_the_crusader">Cloak of the Crusader</Link></li>
<li><Link to="/magic-wondrous/lords_banner_crusades">Lord's Banner (Crusades)</Link></li>
<li><Link to="/magic-wondrous/glorious_tabard_greater">Glorious Tabard (Greater)</Link></li>
<li><Link to="/magic-wondrous/knights_pennon_honor">Knight's Pennon (Honor)</Link></li>
<li><Link to="/magic-wondrous/inheritors_gauntlet">Inheritor's Gauntlet</Link></li>
<li><Link to="/magic-wondrous/glorious_tabard_lesser">Glorious Tabard (Lesser)</Link></li>
<li><Link to="/magic-wondrous/medal_of_the_heros_heart">Medal of the Hero's Heart</Link></li>
<li><Link to="/magic-wondrous/knights_pennon_parley">Knight's Pennon (Parley)</Link></li>
<li><Link to="/magic-wondrous/lords_banner_swiftness">Lord's Banner (Swiftness)</Link></li>
<li><Link to="/magic-wondrous/lords_banner_terror">Lord's Banner (Terror)</Link></li>
<li><Link to="/magic-wondrous/lords_banner_victory">Lord's Banner (Victory)</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/hand_of_the_inheritor">Hand of the Inheritor</Link> (Herald)›</li>
<li><Link to="/monster/iophanite">Iophanite</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_26_the_sixfold_trial">Pathfinder #26: The Sixfold Trial pg. 71</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/template/celestial">Celestial</Link> <Link to="/monster/lion">Lion</Link> - LG</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li>Celestial <Link to="/monster/griffon">Griffon</Link> - NG</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_natures_ally_vi">Summon Nature's Ally VI</Link></strong><ul>
<li>Celestial Griffon - NG</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-iomedae-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 83</Link></p>
<h4 id="faith-iomedae-cleric">Cleric</h4>
</blockquote>
<ul>
<li><Link to="/spell/holy_sword">Holy Sword</Link> can be prepared as a 8th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-iomedae-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/good_hope">Good Hope</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/mark_of_justice">Mark of Justice</Link> can be prepared as a 4th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-iomedae-inquisitor">Inquisitor</h4>
<ul>
<li><em>Holy Sword</em> can be prepared as a 6th-level spell</li>
</ul>
<h4 id="faith-iomedae-paladin">Paladin</h4>
<ul>
<li><em>Good Hope</em> can be prepared as a 3rd-level spell</li>
<li><em>Mark of Justice</em> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<h2 id="faith-iomedae-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 77</Link><br/>At just over 900 years old, Iomedae is the youngest of the major deities of Golarion, and has only begun to reach her full potential as an independent deity in the last century. She is a righteous knight, fearless in fighting for her beliefs, and a missionary and crusader on behalf of the benign sovereignty of good and merciful justice for evil. She would rather convince evildoers to lay down their arms in honorable surrender than cut them down, but she will wield her mighty sword against those who persist in serving evil. She loathes incorrigible evil, fiend-spawn, traitors, and those who abuse good in the name of "greater" good. Now out from under the shadow of her patron, the slain human culture deity <Link to="/faith/aroden">Aroden</Link>, she has proven she needs no mentor to guide her - she is valor, glory, honor, justice, and strength, and is unafraid to point her sword at the greatest evils facing the world.</p>
<p>Despite her youth and comparative late start, she has been instrumental in fighting evil in the world, even during her mortal lifetime as a paladin of <Link to="/monster/arazni">Arazni</Link> (and, after that demigod's death, Aroden himself). Born a mortal in Cheliax, she led the Knights of Ozem in a series of victories over the Whispering Tyrant, and participated in his imprisonment. Success in the Test of the Starstone a short time later granted the valiant swordswoman a spark of divinity and brought her to the attention of Aroden, who elevated her to the position of his herald, vacated by the fallen Arazni. When the Last Azlanti died, Iomedae inherited most of his remaining followers. Though born in Cheliax, she is worshiped by many people outside that land, and most recently has taken up patronage of the Mendevian Crusades. Once the crusaders have succeeded in ending the expanding threat of the Worldwound, she plans to inspire them to wipe her homeland free of its diabolical taint.</p>
<p>Iomedae's avatar appears as a fierce Chelish swordswoman, resplendent in gleaming battle armor with heraldic markings, and brandishing a longsword and shield. When she is roused to battle, her white cloak turns red and her white-and-gold armor turns the silver-gray of <Link to="/eq-material/adamantine">adamantine</Link>. The light from her shield blinds all evil, the force of her aura causing the corrupt to weaken and collapse.</p>
</>};
const _ioramvol = {hasJL:true,title: "Ioramvol", jsx: <><div className="jumpList" id="faith-ioramvol-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ioramvol-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ioramvol-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ioramvol</div><div className="sub">With the Mouth Full of Boulders</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 110</Link></p>
<Floater format="faithhead" w="Ioramvol" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Death,Earth,Evil,Law" s="Caves,Fear,Murder,Undead" w="Heavy pick" />
<FaithInfo pan="asura" aoc="Caverns, Cliffs, Premature Burials" />
<h2 id="faith-ioramvol-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ioramvol deity="Ioramvol" />
<h2 id="faith-ioramvol-description" data-hash-target>Description</h2>
<p>Ioramvol suffered countless deaths via falls, premature burial, and rockslides before finally being reborn as Ioramvol with the Mouth Full of Boulders. He appears as a lumbering, tattooed colossus pierced with shards of rock, and he is capable of spitting jagged rocks from his toothless maw.</p>
</>};
const _irez = {hasJL:true,title: "Irez", jsx: <><div className="jumpList" id="faith-irez-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-irez-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-irez-associated-with-irez">Associated with Irez</InnerLink></li><li><InnerLink toTop to="faith-irez-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Irez</div><div className="sub">Lady of Inscribed Wonder</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Irez" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Good,Luck,Magic,Rune" s="Agathion,Fate,Language,Wards" w="Dart" />
<FaithInfo pan="empyreal" aoc="Cards, scribes, spells" symbol="Fan of parchment strips" animal="Roc" color="Red, white" />
<h2 id="faith-irez-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_irez deity="Irez" />
<h2 id="faith-irez-associated-with-irez" data-hash-target>Associated with Irez</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-irez-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 15</Link><br/>Irez emerged from the reeds along the coast of the Sea of No Shadows in Nirvana. She understands the mystical symbolism behind runes, particularly how runes can empower arcane magic. Harrow readers and gamblers pay homage to the Lady of Inscribed Wonder, and her agents teach the exacting art of calligraphy to favored mortals.</p>
<p>Irez still makes her home among the reeds where she first appeared. Her palace is a fantastical amalgamation of woven reed floors, paper walls, and bamboo roofs, and while it looks fragile enough to blow away in a stiff breeze, it has stood undamaged for thousands of years.</p>
</>};
const _irori = {hasJL:true,title: "Irori", jsx: <><div className="jumpList" id="faith-irori-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-irori-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-irori-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-irori-divine-fighting-technique">Divine Fighting Technique</InnerLink></li><li><InnerLink toTop to="faith-irori-associated-with-irori">Associated with Irori</InnerLink></li><li><InnerLink toTop to="faith-irori-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Irori</div><div className="sub">Master of Masters</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 84</Link></p>
<Floater format="faithhead" w="Irori" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Healing,Knowledge,Law,Rune,Strength" s="Competition,Education (Knowledge),Fist,Inevitable,Language,Medicine&#42;,Memory,Resolve,Restoration,Self-Realization (Strength)&#42;,Thought" i="Illumination,Restoration,Revelation,Tactics" v="v" w={<><Link to="/rule/unarmed_strike">Unarmed strike</Link></>} />
<FaithInfo pan="core" otherPan={["ascended","tian","godclaw","vudrani"]} aoc="History, knowledge, self-perfection" realm="Serene Circle, Axis" ally={["Abadar"]} enemy={["Asmodeus","Norgorber"]} minions={<><Link to="/family/aeon">aeons</Link>, <Link to="/monster/guardian_naga">guardian nagas</Link>, <Link to="/subtype/inevitable">inevitables</Link></>} herald={<><Link to="/monster/the_old_man">the Old Man</Link> (an elderly but spry human)</>} temple="dojos, fighting academies, libraries, monasteries" days="various regional holidays" symbol="Blue hand" animal="Snail" color="Blue, white" cow="Absalom, Jalmeray, Katapesh, Mana Wastes, Nex, Osirion, Qadira" nat="Vudrani" />
<h2 id="faith-irori-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_irori deity="Irori" />
<h2 id="faith-irori-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 78</Link><br/>Irori grants a permanent +1 untyped bonus to Constitution.</p>
</blockquote>
<h2 id="faith-irori-divine-fighting-technique" data-hash-target><Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link></h2>
<blockquote>
<h3 id="faith-irori-iroris-perfected-fist">Irori's Perfected Fist</h3>
<p><strong>Sources</strong> <Link to="/source/divine_anthology">Divine Anthology</Link></p>
<p>Practically synonymous with Irori and his faith, The Woven Fist is among the best known of all diving fighting manuals. Many learned monks were taught their first martial techniques using drills and regiments from this manual, which some claim was written by Irori's own hand before his ascension to divinity. Although most commonly found in temples to Irori and secluded monasteries, copies of The Woven Fist often make their way into less scrupulous hands because of their effectiveness.</p>
<p><strong>Optional Replacement:</strong> A lawful neutral brawler or monk can replace a bonus feat with the following initial benefit.</p>
<p><strong>Initial Benefit:</strong> You can take a -2 penalty on all attack rolls made with your unarmed strikes in order to deal the average amount of damage with each successful attack instead of rolling your weapon damage. For instance, if your unarmed strike would normally deal 1d4 points of weapon damage, you instead deal 2 points of weapon damage. Apply bonuses and modifiers to this result as if you had rolled your damage normally. You must choose to use this benefit before making an attack roll, and its effects last until your next turn. You do not average additional damage dice (such as those granted by a sneak attack) when using this ability.</p>
<p><strong>Advanced Prerequisite:</strong> <Link to="/feat/critical_focus">Critical Focus</Link>, <Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link>, <Link to="/feat/weapon_focus">Weapon Focus</Link> (unarmed strike), either Base Attack Bonus +10 or 10 levels in the <Link to="/class/monk">monk</Link> class.</p>
<p><strong>Optional Advanced Replacement:</strong> A lawful neutral brawler or monk of at least 10th level who worships Irori and has the Divine Fighting Technique feat can replace a bonus feat with the following advanced benefit without meeting its prerequisites.</p>
<p><strong>Advanced Benefit:</strong> You no longer take a -2 penalty on attack rolls with your unarmed strikes when you choose to deal the average amount of damage. If you critically hit a creature when using this ability, you automatically inflict maximum weapon damage for that critical hit (although you must still roll sneak attack dice or any other dice-based additional damage).</p>
</blockquote>
<h2 id="faith-irori-associated-with-irori" data-hash-target>Associated with Irori</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Fighter<ul>
<li><Link to="/arc-fighter/unarmed_fighter">Unarmed Fighter</Link></li>
</ul>
</li>
<li>Monk<ul>
<li><Link to="/arc-monk/disciple_of_wholeness">Disciple of Wholeness</Link></li>
<li><Link to="/arc-monk/ki_mystic">Ki Mystic</Link></li>
</ul>
</li>
<li>Unchained Monk<ul>
<li><Link to="/arc-monk/disciple_of_wholeness">Disciple of Wholeness</Link></li>
</ul>
</li>
<li>Paladin<ul>
<li><Link to="/arc-paladin/iroran_paladin">Iroran Paladin</Link></li>
</ul>
</li>
<li>Wizard<ul>
<li><Link to="/arc-wizard/scrollmaster">Scrollmaster</Link></li>
</ul>
</li>
</ul>
</li>
<li>Prestige Class<ul>
<li><Link to="/pclass/champion_of_irori">Champion of Irori</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/centered">Centered</Link></li>
<li><Link to="/trait/eternal_understanding">Eternal Understanding</Link></li>
<li><Link to="/trait/seer_of_reality">Seer of Reality</Link></li>
<li><Link to="/trait/sensing_imperfection">Sensing Imperfection</Link></li>
<li><Link to="/trait/wisdom_in_the_flesh">Wisdom in the Flesh</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link></li>
<li><Link to="/feat/ki_channel">Ki Channel</Link></li>
<li><Link to="/feat/master_of_knowledge">Master of Knowledge</Link></li>
<li><Link to="/feat/scholar">Scholar</Link></li>
<li><Link to="/feat/steady_engagement">Steady Engagement</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/abstemiousness">Abstemiousness</Link></li>
<li><Link to="/spell/blood_crow_strike">Blood Crow Strike</Link></li>
<li><Link to="/spell/channel_vigor">Channel Vigor</Link></li>
<li><Link to="/spell/replenish_ki">Replenish Ki</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Altar<ul>
<li><Link to="/magic-altar/altar_of_irori">Altar of Irori</Link></li>
</ul>
</li>
<li>Armor<ul>
<li><Link to="/magic-armor/perfection_leather">Perfection Leather</Link></li>
</ul>
</li>
<li>Ring<ul>
<li><Link to="/magic-ring/ring_of_serene_contortions">Ring of Serene Contortions</Link></li>
</ul>
</li>
<li>Set<ul>
<li><Link to="/magic-set/iroris_meditation">Irori's Meditation</Link></li>
</ul>
</li>
<li>Weapons<ul>
<li><Link to="/magic-weapon/perfectionist_shavtoosh">Perfectionist Shavtoosh</Link></li>
<li><Link to="/magic-weapon/quarterstaff_of_contemplation">Quarterstaff of Contemplation</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/amulet_of_mighty_fists_1">Amulet of Mighty Fists (+1)</Link></li>
<li><Link to="/magic-wondrous/amulet_of_mighty_fists_2">Amulet of Mighty Fists (+2)</Link></li>
<li><Link to="/magic-wondrous/amulet_of_mighty_fists_3">Amulet of Mighty Fists (+3)</Link></li>
<li><Link to="/magic-wondrous/amulet_of_mighty_fists_4">Amulet of Mighty Fists (+4)</Link></li>
<li><Link to="/magic-wondrous/amulet_of_mighty_fists_5">Amulet of Mighty Fists (+5)</Link></li>
<li><Link to="/magic-wondrous/incense_of_meditation">Incense of Meditation</Link></li>
<li><Link to="/magic-wondrous/monks_robe">Monk's Robe</Link></li>
<li><Link to="/magic-wondrous/purification_talisman">Purification Talisman</Link></li>
<li><Link to="/magic-wondrous/robe_of_the_master_of_masters">Robe of the Master of Masters</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/old_man_the">Old Man, The</Link> (Herald)›</li>
<li><Link to="/monster/pavbagha">Pavbagha</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_53_tide_of_honor">Pathfinder #53: Tide of Honor pg. 73</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/monster/giant_mantis">Giant Mantis</Link> (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
<li><Link to="/monster/tiger">Tiger</Link> (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-irori-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 91</Link></p>
<h4 id="faith-irori-cleric">Cleric</h4>
<ul>
<li><Link to="/spell/astral_projection">Astral Projection</Link> can be prepared as a 8th-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/moment_of_prescience">Moment of Prescience</Link> can be prepared as a 8th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-irori-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/transformation">Transformation</Link> can be prepared as a 6th-level spell</li>
<li><Link to="/spell/haste">Haste</Link> can be prepared as a 4th-level spell</li>
<li><Link to="/spell/legend_lore">Legend Lore</Link> can be prepared as a 6th-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/stone_fist">Stone Fist</Link> can be prepared as a 1st-level spell</li>
</ul>
<blockquote>
<h4 id="faith-irori-inquisitor">Inquisitor</h4>
<ul>
<li><Link to="/spell/astral_projection">Astral Projection</Link> can be prepared as a 6th-level spell</li>
<li><Link to="/spell/moment_of_prescience">Moment of Prescience</Link> can be prepared as a 6th-level spell</li>
<li><em>Transformation</em> can be prepared as a 5th-level spell</li>
<li><em>Haste</em> can be prepared as a 4th-level spell</li>
<li><em>Legend Lore</em> can be prepared as a 4th-level spell</li>
<li><em>Stone Fist</em> can be prepared as a 1st-level spell</li>
</ul>
<h3 id="faith-irori-other-rules">Other Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_53_tide_of_honor">Pathfinder #53: Tide of Honor pg. 73</Link></p>
<ul>
<li><Link to="/class/monk">Monks</Link> with access to the <em>quivering palm</em> ability may use it to render a target comatose for an extended period (lasting until the target receives a <Link to="/spell/heal">heal</Link>, <Link to="/spell/restoration">restoration</Link>, or <Link to="/spell/greater_restoration">greater restoration</Link> spell) rather than kill, chosen at the time the <em>quivering palm</em> is activated.</li>
<li>Monks may use their <em>wholeness of body</em> ability on a willing creature as a <strong className="hl">standard action</strong>. The monk must touch the target, and the target becomes <Link to="/misc/fatigued">fatigued</Link> from this aid.</li>
</ul>
</blockquote>
<h2 id="faith-irori-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 85</Link><br/>Irori was once a mortal man whose intense discipline allowed him to attain enlightenment and divinity through physical, mental, and spiritual perfection. He teaches that mastery of the self allows one to master the world, but paradoxically also purges one of desire to master the world. Countless others seek to follow his path, and he encourages them to challenge their minds, bodies, and souls in order to transcend their self-imposed limits. He is also a god of knowledge; his followers are keen students of history, for experience is key to understanding and there is much to be learned from the experiences of others.</p>
<p>Irori knows that there's no single technique that works for everyone, and that every student must experiment and practice to find the best method for her. He is patient, forgiving, and serene, welcoming all who seek perfection as brothers and sisters. He is a teacher who leads by example rather than issuing reprimands and corrections. Meanwhile, he constantly tests his own limits as a deity, expanding his awareness and control without impinging upon the interests of others. Originating from distant Vudra, Irori has gained a diverse following across the Inner Sea region as those who seek discipline and self-perfection look to him for inspiration.</p>
<p>Irori's followers rarely depict him in art because they believe that no icon can hope to live up to his perfect image. They describe him in poetry and prose as a flawless man, clothed in simple robes and wooden sandals, hairless save for a long braid. Beyond the Inner Sea region, his race often changes to reflect that of the artist; artists of the Inner Sea tend to depict him in ways that emphasize his exoticism. Irori sees no need to cloak himself in mystery or augment himself with divine power, so on the rare occasions when he manifests to mortals, he appears as a physically fit man matching his followers' descriptions, often sitting, kneeling patiently, or resting in a meditative pose. He's also been known to project a portion of his awareness into a statue, animating its face and speaking through it.</p>
</>};
const _isis = {hasJL:true,title: "Isis", jsx: <><div className="jumpList" id="faith-isis-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-isis-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Isis</div><div className="sub">Queen of Miracles</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 69</Link></p>
<Floater format="faithhead" w="Isis" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Charm,Community,Good,Healing,Magic" s="Agathion,Arcane,Divine,Family,Love,Resurrection" w="Quarterstaff" />
<FaithInfo pan="osirion" aoc="Fertility, magic, motherhood, rebirth" symbol="Knot of Isis" animal="Kite" />
<h2 id="faith-isis-description" data-hash-target>Description</h2>
<p>When <Link to="/faith/set">Set</Link> killed his brother <Link to="/faith/osiris">Osiris</Link>, it was their sister Isis who recovered Osiris's body, and using her magic, conceived a son, <Link to="/faith/horus">Horus</Link>, with her dead husband. Enraged, Set then dismembered Osiris's corpse and scattered the remains, but Isis gathered up all of the pieces of her husband's body and with a magic spell resurrected Osiris.</p>
<p>Isis ruled as queen alongside Osiris during the Age of Legend, and like him, she is a fertility and nature goddess, viewed as the ideal mother and wife. She is a goddess of rebirth and resurrection, and the protector of the canopic jar that holds the deceased's liver. She is also a deity of magic, both arcane and divine. Isis appears as a beautiful human woman with winged arms, wearing a crown shaped like a throne. She is the loyal wife and partner of Osiris, and is fiercely protective of her son Horus. Isis is close to her sister Nephthys, but is a sworn enemy of her brother Set.</p>
<p>Isis is worshiped by sorcerers, wizards, and witches as a patron of magic, but also by mothers, wives, and druids in her role as a goddess of fertility. The vast majority of her clerics are women, but men and women both are initiated into her mystery cults to learn her secret and sacred rites.</p>
</>};
const _isph_aun_vuln = {hasJL:true,title: "Isph-Aun-Vuln", jsx: <><div className="jumpList" id="faith-isph_aun_vuln-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-isph_aun_vuln-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-isph_aun_vuln-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Isph-Aun-Vuln</div><div className="sub">The Feaster Within</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Isph-Aun-Vuln" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Air,Chaos,Evil,Trickery" s="Deception,Fear,Venom,Wind" w="Longbow" />
<FaithInfo pan="qlip" aoc="Infestation of the flesh, poisonous wind" symbol="Cloudy tentacled rune" animal="None" color="Gray" />
<h2 id="faith-isph_aun_vuln-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_isph_aun_vuln deity="Isph-Aun-Vuln" />
<h2 id="faith-isph_aun_vuln-description" data-hash-target>Description</h2>
<p>One of the most intelligent and subversive of the qlippoth lords, Isph-Aun-Vuln is a monstrous parasite of the soul who, on the rare occasions she manifests outside of a hideously mutated host body, appears as a twisting mass of mist-shrouded, dripping tendrils tangled around a fanged anemone's maw. Isph-Aun-Vuln is particularly fond of using humanoid hosts to lead nations to suicidal ends through either war or decadence.</p>
</>};
const _ithaqua = {hasJL:true,title: "Ithaqua", jsx: <><div className="jumpList" id="faith-ithaqua-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ithaqua-associated-with-ithaqua">Associated with Ithaqua</InnerLink></li><li><InnerLink toTop to="faith-ithaqua-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ithaqua</div><div className="sub">The Wind-Walker</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 68</Link></p>
<Floater format="faithhead" w="Ithaqua" m="Ithaqua" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Air,Chaos,Evil,Weather" s="Cloud,Ice,Storms,Wind" w="Handaxe" />
<FaithInfo pan="old" aoc="Cannibalism, cold, the wind" symbol="Antlered wooden humanoid effigy" />
<h2 id="faith-ithaqua-associated-with-ithaqua" data-hash-target>Associated with Ithaqua</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/unspeakable_bond">Unspeakable Bond</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/dreamed_secrets">Dreamed Secrets</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/preklikins_book_of_cults">Preklikin's Book of Cults</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-ithaqua-description" data-hash-target>Description</h2>
<p>The frozen lands at all the worlds' northern poles are the domains of Ithaqua, the Wind-Walker. He is capable of striding the gulfs between planets on icy winds to visit any world that might catch his interest, yet his explorations and influence over the worlds he treads upon seem to be curiously limited in scope to those regions above each world's arctic circle. He can, for short periods of time, venture south, but never for long, and his touch is unknown in the southern reaches of these worlds.</p>
<p>Yet in his realm, he is greatly feared, for cannibalism and the monstrous creatures known as wendigos are rampant in the times before and after his visits. Ithaqua often takes a personal interest in certain souls, be they worshipers or unbelievers. He takes these folk into the skies and may even bring them to other worlds, yet his purpose in these abductions is unclear, for those who walk with Ithaqua always meet the same fate &mdash; a devastating fall from a great height resulting in either death in some frozen wilderness or transformation into a wendigo and the loss of all memories of a previous life.</p>
<p>Ithaqua is known by many names in icy regions. He appears humanoid in form, yet his limbs are long and gaunt, and his feet are often concealed in gusts and blasts of blizzard winds. When he visits, despite these winds that surround him, he leaves monstrous tracks in the snow that show webbing between the toes. Those who gaze upon the Wind-Walker often don't remember his shape at all, only the two points of light &mdash; so like strange sparkling stars in the night sky &mdash; that are in fact his eyes.</p>
<p>Note that while Ithaqua does not grant the domain of Water, his clerics can take the subdomain of Ice.</p>
</>};
const _izyagna = {hasJL:true,title: "Izyagna", jsx: <><div className="jumpList" id="faith-izyagna-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-izyagna-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-izyagna-nascent-demon-lords">Nascent Demon Lords</InnerLink></li><li><InnerLink toTop to="faith-izyagna-associated-with-izyagna">Associated with Izyagna</InnerLink></li><li><InnerLink toTop to="faith-izyagna-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Izyagna</div><div className="sub">She of the Sevenfold Swarm</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Izyagna" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Fire,War" s="Ash,Blood,Demon (Chaos),Demon (Evil),Tactics" w="Trident" />
<FaithInfo pan="nDemon" aoc="Angry mobs, ants" symbol="Ouroboros of seven ants" animal="Ant" color="Black, red" />
<h2 id="faith-izyagna-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_izyagna deity="Izyagna" />
<h2 id="faith-izyagna-nascent-demon-lords" data-hash-target>Nascent Demon Lords</h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 124</Link></p>
<p>With very few exceptions, a demon lord is never born fully formed. Instead, each must build power and resources during an extended period of transformation. Demons in this transitional stage are known as nascent demon lords.</p>
<p>At any one time, there exist hundreds - if not thousands - of nascent demon lords in the Abyss. All nascent demon lords are chaotic evil and range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by demon lords, manifesting as spell-like abilities usable twice per day each.</p>
</blockquote>
<h2 id="faith-izyagna-associated-with-izyagna" data-hash-target>Associated with Izyagna</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetype<ul>
<li>Antipaladin<ul>
<li><Link to="/arc-antipaladin/iron_tyrant">Iron Tyrant</Link></li>
</ul>
</li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-izyagna-description" data-hash-target>Description</h2>
<p>Known as She of the Sevenfold Swarm, Izyagna has not just one body but seven. These bodies all share one mind, and each looks similar: a horrific, ant-like creature. Yet each body is also capable of transforming into one of seven different humanoid forms (human, dwarven, elven, gnome, halfling, half-elven, and half-orc). Izyagna can command swarms with a thought.</p>
</>};
const _jacarkas = {hasJL:true,title: "Jacarkas", jsx: <><div className="jumpList" id="faith-jacarkas-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jacarkas-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jacarkas-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jacarkas</div><div className="sub">The Collector</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Jacarkas" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Death,Destruction,Evil,Nobility" s="Daemon,Fear,Leadership,Slavery" w="Bolas" />
<FaithInfo pan="daemon" aoc="Hobbling, lobotomizing, slavery" symbol="Broken ankle in chains" animal="Grub" color="Gray, red" />
<h2 id="faith-jacarkas-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jacarkas deity="Jacarkas" />
<h2 id="faith-jacarkas-description" data-hash-target>Description</h2>
<p>Jacarkas, the Collector, rules the slave city of Awaiting Consumption, the grand marketplace of planar soul trade.</p>
</>};
const _jaidi = {hasJL:true,title: "Jaidi", jsx: <><div className="jumpList" id="faith-jaidi-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jaidi-associated-with-jaidi">Associated with Jaidi</InnerLink></li><li><InnerLink toTop to="faith-jaidi-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jaidi</div><div className="sub">The Blessing and Bounty</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_123_the_flooded_cathedral">Pathfinder #123: The Flooded Cathedral pg. 70</Link></p>
<Floater format="faithhead" w="Jaidi" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Animal,Glory,Good,Plant,Sun" s="Agathion,Day,Fur,Growth,Honor,Light" w="Scythe" />
<FaithInfo pan="azlanti" aoc="Agriculture, hard work, and self-sufficiency" symbol="Shepherd's crook bearing a sun" />
<h2 id="faith-jaidi-associated-with-jaidi" data-hash-target>Associated with Jaidi</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/fruits_of_your_labor">Fruits of Your Labor</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-jaidi-description" data-hash-target>Description</h2>
<p>Jaidi is an ancient god, even for Azlant. At the height of the empire, Azlanti archaeologists uncovered ancient shrines filled with crude carvings of the sun and crook dating back thousands of years. Jaidi taught the Azlanti to develop farming and agriculture sufficient to sustain millions of citizens. Jaidi represents the satisfaction one feels when providing for a community. Those who dedicate themselves to the faith of Jaidi enjoy hard work and find pleasure in contributing their sweat and toil to help others in their communities. People in ancient Azlant prayed to Jaidi for strength and endurance. Traders and residents of agricultural settlements made up a large proportion of Jaidi's faithful. Cooks throughout the Azlanti empire often maintained small shrines to Jaidi in their kitchens.</p>
<p>It is said that some of the survivors of Earthfall who spread into the world brought techniques they learned from their faith to try to help restore the land. Due to the aftereffects of Earthfall, they saw only limited success, but their dedication to hard work on behalf of the community gave the survivors the strength they needed to survive in the early years of the Age of Darkness. Some dedicated to agriculture for the sake of serving a community still worship Jaidi to this day, though most such are found in small, isolated communities scattered on other continents in Golarion.</p>
<p>Jaidi didn't get along with <Link to="/faith/lissala">Lissala</Link> and felt that she placed too much emphasis on the negative aspects of hard work. Jaidi taught that people should be proud of their work rather than treat it as toil born of obligation or greed.</p>
</>};
const _jaidz = {hasJL:true,title: "Jaidz", jsx: <><div className="jumpList" id="faith-jaidz-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jaidz-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jaidz-associated-with-jaidz">Associated with Jaidz</InnerLink></li><li><InnerLink toTop to="faith-jaidz-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jaidz</div><div className="sub">Fearless Claw</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Jaidz" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Glory,Good,Protection,Travel" s="Agathion,Defense,Exploration,Hubris (Glory)&#42;,Purity" w="Short sword" />
<FaithInfo pan="empyreal" aoc="Cowards, the untested, youths" symbol="Path between two trees" animal="Black tiger" color="Brown, green" />
<h2 id="faith-jaidz-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jaidz deity="Jaidz" />
<h2 id="faith-jaidz-associated-with-jaidz" data-hash-target>Associated with Jaidz</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-jaidz-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 16</Link><br/>Jaidz believes cowards can be turned to a life of bravery with compassion and firm guidance. He steps softly so as not to frighten those who need to hear his wisdom, and helps those he visits to find the strength within themselves.</p>
<p>Jaidz appears as a giant black tiger with ghostly white spots. While in the mortal realm, he often takes the shape of a dark-skinned man with thick black hair streaked with white. His catlike golden eyes gleam in the shadows, and curved golden claws sprout from his hands. Even in his human form he boasts a long black tail tipped with white.</p>
<p>The cowardly, the anxious, and the untested pay homage to Jaidz. Youths are especially drawn to Fearless Claw, hoping that when adulthood comes, it will find them brave enough to face the challenges of maturity. Jaidz teaches that the cowardly are not to be scorned, but to be helped, and his agents often provide tests of courage to those who underestimate their own potential.</p>
<p>Jaidz dwells in a pavilion of black walnut with gold lattice walls and floor-length faille curtains of emerald green, magenta, and indigo. His pavilion stands on the topmost of three stone tiers cut into one of the Dragonmane Mountains on Nirvana.</p>
</>};
const _jalaijatali = {hasJL:true,title: "Jalaijatali", jsx: <><div className="jumpList" id="faith-jalaijatali-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jalaijatali-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jalaijatali-associated-with-jalaijatali">Associated with Jalaijatali</InnerLink></li><li><InnerLink toTop to="faith-jalaijatali-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jalaijatali</div><div className="sub">Rillsong</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Jalaijatali" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Good,Scalykind,Water" s="Azata (Chaos),Azata (Good),Flotsam,Revelry,Rivers" w="Whip" />
<FaithInfo pan="empyreal" aoc="Natural music, rapids, waterfalls" symbol="Water from wood pipe" animal="Water lizard" color="Blue, green" />
<h2 id="faith-jalaijatali-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jalaijatali deity="Jalaijatali" />
<h2 id="faith-jalaijatali-associated-with-jalaijatali" data-hash-target>Associated with Jalaijatali</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-jalaijatali-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 16</Link><br/>Jalaijatali is a free-spirited empyreal lord who sings with the voice of a rushing creek. Her presence can be felt in the rapids of a flowing river or beneath the misty cascade of a waterfall.</p>
<p>Jalaijatali appears as a beautiful Mwangi woman with skin formed of tiny, iridescent scales. Her pointed ears peek through short black hair, and her body is garbed in a robe of living water that continually splashes and rushes over her form. At a moment's notice, the empyreal lord can pluck a stream of water from her robe to wield as a whip.</p>
<p>Rillsong loves to teach mortals the beauty of natural music, from the patter of a summer rain to the sawing of katydids. While Jalaijatali much prefers making music to making war, she can be roused to anger by fiends and evil creatures that corrupt her waters, particularly <Link to="/monster/river_drake">river drakes</Link> or water <Link to="/family/oni">oni</Link>.</p>
<p>On Elysium, Jalaijatali lives in a pool fed by a waterfall that falls continually from the sky with no apparent source. Around the pool stands a gazebo of acacia wood and crystal, with raised wooden platforms covered in soft mats of greenery where guests can recline.</p>
</>};
const _jerishall = {hasJL:true,title: "Jerishall", jsx: <><div className="jumpList" id="faith-jerishall-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jerishall-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jerishall-associated-with-jerishall">Associated with Jerishall</InnerLink></li><li><InnerLink toTop to="faith-jerishall-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jerishall</div><div className="sub">The Turning Sphere</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 10</Link></p>
<Floater format="faithhead" w="Jerishall" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Earth,Knowledge,Law,Sun" w="Longspear" />
<FaithInfo pan="inevitable" aoc="Planes, planetary orbits, and separation" symbol="Linked pair of ringed planets" />
<h2 id="faith-jerishall-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jerishall deity="Jerishall" />
<h2 id="faith-jerishall-associated-with-jerishall" data-hash-target>Associated with Jerishall</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Class<ul>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-jerishall-description" data-hash-target>Description</h2>
<p>The conquest of nature and advent of cities is ultimately a late step in the rise of civilization. For millions of years before that, the planets on which they form must maintain predictable orbits and respect the laws of cosmic physics. Jerishall monitors the multiverse from their powerful observatory floating above Axis to ensure that its stars, solar systems, and even galaxies flow in an orderly fashion, not deviating beyond predictable models.</p>
<p>Jerishall recognizes that asteroids, meteors, and other planets can crash into a species' home world, yet they do not condone the utter destruction of such threats. Instead, Jerishall encourages the development of astronomy, astrophysics, and technology to redirect such missiles or allow large populations to escape their planet entirely. As a result, the Turning Sphere is an indirect patron of space travel, earning them the respect of spacefaring creatures such as witchwyrds and even elder things.</p>
<p>Jerishall is especially wary of the ways in which the Outer Planes and Inner Planes interact, preferring each plane's isolated physics to prevail rather than for an encroaching realm's influence to alter the other's orbits and processes. Jerishall's faithful often frequent planar portals and breaches to ensure they do not unduly expand or impede upon other regions.</p>
</>};
export default {gozreh:_gozreh,graffiacane:_graffiacane,grandmother_spider:_grandmother_spider,green_faith:_green_faith,groetus:_groetus,gruhastha:_gruhastha,grundinnar:_grundinnar,guyuku:_guyuku,gyronna:_gyronna,haagenti:_haagenti,haborym:_haborym,hadregash:_hadregash,haggakal:_haggakal,halcamora:_halcamora,hanspur:_hanspur,hastrikhal:_hastrikhal,hastur:_hastur,hataam:_hataam,hathor:_hathor,hei_feng:_hei_feng,hembad:_hembad,horus:_horus,hshurha:_hshurha,hudima:_hudima,hydim:_hydim,iaozrael:_iaozrael,iapholi:_iapholi,iggeret:_iggeret,ilsurrish:_ilsurrish,imbrex:_imbrex,immonhiel:_immonhiel,imot:_imot,inkariax:_inkariax,inma:_inma,iomedae:_iomedae,ioramvol:_ioramvol,irez:_irez,irori:_irori,isis:_isis,isph_aun_vuln:_isph_aun_vuln,ithaqua:_ithaqua,izyagna:_izyagna,jacarkas:_jacarkas,jaidi:_jaidi,jaidz:_jaidz,jalaijatali:_jalaijatali,jerishall:_jerishall}