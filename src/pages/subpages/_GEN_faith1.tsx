import {IonAccordionGroup,IonAccordion,IonItem,IonLabel} from '@ionic/react';
import Link from '../../components/Link';
import InnerLink from '../../components/InnerLink';
import Tabular from '../../components/Tabular';
import Floater from '../../components/Floater';
import FaithInfo from '../../components/FaithInfo';
import Obedience_abadar from '../../components/obediences/abadar';
import Obedience_abraxas from '../../components/obediences/abraxas';
import Obedience_achaekek from '../../components/obediences/achaekek';
import Obedience_aesdurath from '../../components/obediences/aesdurath';
import Obedience_ahriman from '../../components/obediences/ahriman';
import Obedience_ajids from '../../components/obediences/ajids';
import Obedience_aksha from '../../components/obediences/aksha';
import Obedience_akuma from '../../components/obediences/akuma';
import Obedience_aldinach from '../../components/obediences/aldinach';
import Obedience_alichino from '../../components/obediences/alichino';
import Obedience_alocer from '../../components/obediences/alocer';
import Obedience_alseta from '../../components/obediences/alseta';
import Obedience_ananshea from '../../components/obediences/ananshea';
import Obedience_andak from '../../components/obediences/andak';
import Obedience_andirifkhu from '../../components/obediences/andirifkhu';
import Obedience_andoletta from '../../components/obediences/andoletta';
import Obedience_angazhan from '../../components/obediences/angazhan';
import Obedience_angradd from '../../components/obediences/angradd';
import Obedience_anogetz from '../../components/obediences/anogetz';
import Obedience_apollyon from '../../components/obediences/apollyon';
import Obedience_apsu from '../../components/obediences/apsu';
import Obedience_arazni from '../../components/obediences/arazni';
import Obedience_ardad_lili from '../../components/obediences/ardad_lili';
import Obedience_areshkagal from '../../components/obediences/areshkagal';
import Obedience_arlachramas from '../../components/obediences/arlachramas';
import Obedience_aroggus from '../../components/obediences/aroggus';
import Obedience_arqueros from '../../components/obediences/arqueros';
import Obedience_arshea from '../../components/obediences/arshea';
import Obedience_ashava from '../../components/obediences/ashava';
import Obedience_asmodeus from '../../components/obediences/asmodeus';
const _not_found = {title: "Unknown", jsx: <><h2 id="faith-not_found-error">Error</h2>
<p>Unable to find the requested faith.</p>
</>};
const _abadar = {hasJL:true,title: "Abadar", jsx: <><div className="jumpList" id="faith-abadar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-abadar-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-abadar-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-abadar-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-abadar-divine-fighting-technique">Divine Fighting Technique</InnerLink></li><li><InnerLink toTop to="faith-abadar-associated-with-abadar">Associated with Abadar</InnerLink></li><li><InnerLink toTop to="faith-abadar-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Abadar</div><div className="sub">Master of the First Vault</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 12</Link></p>
<Floater format="faithhead" w="Abadar" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Male" d="Earth,Law,Nobility,Protection,Travel" s="Aristocracy,Defense,Fortifications,Inevitable,Leadership,Legislation (Law),Martyr,Metal,Portal&#42;,Trade" i="Execution,Heresy,Imprisonment,Order,Politics,Recovery,True Death" w="Light crossbow" />
<FaithInfo pan="core" otherPan={["tian","halfling","godclaw","sandpoint","taldan"]} aoc="Cities, laws, merchants, wealth" realm="Aktun, Axis" ally={["Asmodeus","Erastil","Iomedae","Irori","Shelyn","Torag"]} enemy={["Lamashtu","Norgorber","Rovagug"]} minions={<><Link to="/subtype/archon">archons</Link>, <Link to="/monster/axiomite">axiomites</Link>, <Link to="/subtype/inevitable">inevitables</Link></>} herald={<><Link to="/monster/lawgiver">Lawgiver</Link> (a massive golden golem-like creature)</>} temple="banks, cathedrals, courthouses" days="Market's Door (blessing of the fall marketplace and the year's harvest trade, first day markets receive goods from the fall harvest), Taxfest (annual collection of city taxes followed by public feast with civic leaders, date varies by city)" symbol="Golden key" animal="Monkey" color="Gold, silver" cow="Absalom, Andoran, Brevoy, Cheliax, Katapesh, Mana Wastes, Molthune, Nex, Osirion, Sargava, Taldor, Varisia" nat="Taldan" />
<h2 id="faith-abadar-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_abadar deity="Abadar" />
<h2 id="faith-abadar-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 74</Link><br/>The character gains the ability to cast <Link to="/spell/word_of_recall">word of recall</Link> as a spell-like ability (CL 20th). This version of <em>word of recall</em> can transport the caster across planar boundaries, but it still doesn't function in areas that bar teleportation effects. When a character gains this gift, the GM designates as the spell's sanctuary: a specific temple of Abadar located in a city of at least 1,000 inhabitants.</p>
</blockquote>
<h2 id="faith-abadar-paladin-code" data-hash-target>Paladin Code</h2>
<p>Of all the neutral gods, only Abadar supports and promotes a holy order of paladins. As the god of civilization and order, Abadar recognizes the value of holy warriors in advancing society's aims. His paladins follow the standard paladin code of protecting the innocent, acting with honor and honesty, and respecting lawful authority. In addition, an Abadaran paladin upholds the following creed.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>I am a protector of the roadways and keep travelers from harm. No matter their destinations or goals, if they are peaceable and legitimate travelers who harm no others on the road, I will ensure that they pass safely.</li>
<li>Bandits are a plague. Under my will they come to justice. If they will not come willingly before the law, where they can protest for justice in the courts, they will come under the power of my sword.</li>
<li>Corruption in the courts is the greatest corruption of civilization. Without confidence in justice, citizens cannot believe in their countries, and civilization begins to disappear. I will root out corruption wherever I find it, and if a system is fundamentally flawed, I will work to aid citizens by reforming or replacing it.</li>
<li>I am an aid to the markets. I ensure equitable trade between merchants and citizens. Theft and deceit on either side are intolerable.</li>
<li>I make opportunities, and teach others to recognize them. When I aid others, I open the way for them, but will not carry them - they must take responsibility.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-abadar-divine-fighting-technique" data-hash-target><Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link></h2>
<blockquote>
<h3 id="faith-abadar-abadars-crossbow">Abadar's Crossbow</h3>
<p><strong>Sources</strong> <Link to="/source/weapon_masters_handbook">Weapon Master's Handbook</Link></p>
<p>Abadar teaches complex crossbow techniques.</p>
<p><strong>Initial Benefit:</strong> You can attempt a ranged <Link to="/rule/steal">steal</Link> combat maneuver check with a crossbow, using your Dexterity modifier in place of your Strength modifier to calculate your Combat Maneuver Bonus. If you succeed, the stolen item is knocked away by the bolt; if the bolt can pierce any part of the item and the item weighs 2 pounds or less, the bolt continues past the creature and carries the item up to one range increment away, pinning it to whatever surface it lands on.</p>
<p><strong>Advanced Prerequisite:</strong> <Link to="/feat/rapid_reload">Rapid Reload</Link>, Base Attack Bonus +10.</p>
<p><strong>Advanced Benefit:</strong> When fighting a foe adjacent to a firm surface, you can attempt a ranged <Link to="/rule/dirty_trick">dirty trick</Link> combat maneuver check with a crossbow, using your Dexterity modifier in place of your Strength modifier to calculate your Combat Maneuver Bonus. If you succeed, your bolt pins the target's clothing (or feathers, hide, or the like) to the surface, preventing the target from leaving that space until it breaks free by destroying the bolt or removing it with a successful Strength check (DC = the result of your combat maneuver check to pin it).</p>
</blockquote>
<h2 id="faith-abadar-associated-with-abadar" data-hash-target>Associated with Abadar</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Druid<ul>
<li><Link to="/arc-druid/urban_druid">Urban Druid</Link></li>
</ul>
</li>
<li>Fighter<ul>
<li><Link to="/arc-fighter/crossbowman">Crossbowman</Link></li>
</ul>
</li>
<li>Paladin<ul>
<li><Link to="/arc-paladin/knight_of_coins">Knight of Coins</Link></li>
</ul>
</li>
<li>Ranger<ul>
<li><Link to="/arc-ranger/urban_ranger">Urban Ranger</Link></li>
</ul>
</li>
</ul>
</li>
<li>Prestige Class<ul>
<li><Link to="/pclass/justicar">Justicar</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/eye_for_quality">Eye for Quality</Link></li>
<li><Link to="/trait/eyes_and_ears_of_the_city">Eyes and Ears of the City</Link></li>
<li><Link to="/trait/honey_tongued">Honey-Tongued</Link></li>
<li><Link to="/trait/lover_of_the_law">Lover of the Law</Link></li>
<li><Link to="/trait/sense_of_order">Sense of Order</Link></li>
<li><Link to="/trait/the_city_protects">The City Protects</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/crossbow_mastery">Crossbow Mastery</Link></li>
<li><Link to="/feat/divine_dignity">Divine Dignity</Link></li>
<li><Link to="/feat/measured_response">Measured Response</Link></li>
<li><Link to="/feat/perfect_casting">Perfect Casting</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/abadars_truthtelling">Abadar's Truthtelling</Link></li>
<li><Link to="/spell/blessing_of_the_watch">Blessing of the Watch</Link></li>
<li><Link to="/spell/dictum">Dictum</Link></li>
<li><Link to="/spell/fairness">Fairness</Link></li>
<li><Link to="/spell/orders_wrath">Order's Wrath</Link></li>
<li><Link to="/spell/soul_vault">Soul Vault</Link></li>
<li><Link to="/spell/true_appraisal">True Appraisal</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Altar<ul>
<li><Link to="/magic-altar/altar_of_abadar">Altar of Abadar</Link></li>
</ul>
</li>
<li>Armor<ul>
<li><Link to="/magic-armor/golden_judges_breastplate">Golden Judge's Breastplate</Link></li>
</ul>
</li>
<li>Rod<ul>
<li><Link to="/magic-rod/rod_of_metal_and_mineral_detection">Rod of Metal and Mineral Detection</Link></li>
</ul>
</li>
<li>Weapons<ul>
<li><Link to="/magic-weapon/fugitive_finder">Fugitive Finder</Link></li>
<li><Link to="/magic-weapon/mace_of_keys">Mace of Keys</Link></li>
<li><Link to="/magic-weapon/vaultbow">Vaultbow</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/elixir_of_truth">Elixir of Truth</Link></li>
<li><Link to="/magic-wondrous/key_cloak">Key Cloak</Link></li>
<li><Link to="/magic-wondrous/key_of_the_second_vault">Key of the Second Vault</Link></li>
<li><Link to="/magic-wondrous/lyre_of_building">Lyre of Building</Link></li>
<li><Link to="/magic-wondrous/meltdown_safe">Meltdown Safe</Link></li>
<li><Link to="/magic-wondrous/safecamp_wagon">Safecamp Wagon</Link></li>
<li><Link to="/magic-wondrous/secure_paypack">Secure Paypack</Link></li>
<li><Link to="/magic-wondrous/universal_lock">Universal Lock</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/lawgiver">Lawgiver</Link> (Herald)›</li>
<li><Link to="/monster/orsheval">Orsheval</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_8_seven_days_to_the_grave">Pathfinder #8: Seven Days to the Grave pg. 67</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_ii">Summon Monster II</Link></strong><ul>
<li><Link to="/template/celestial">Celestial</Link> <Link to="/monster/eagle">Two-Headed Eagle</Link> - LN<ul>
<li>(This creature has two heads; it gains a +2 racial bonus on <Link to="/skill/perception">Perception</Link> checks, but does not gain an extra bite attack.)</li>
</ul>
</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li>Celestial <Link to="/monster/hippogriff">Hippogriff</Link> - LN</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/monster/giant_eagle">Two-Headed Giant Eagle</Link> - LN<ul>
<li>(This creature has two heads; it gains a +2 racial bonus on Perception checks, but does not gain an extra bite attack.)</li>
</ul>
</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li>Celestial <Link to="/monster/griffon">Griffon</Link> - LN</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_ix">Summon Monster IX</Link></strong><ul>
<li><Link to="/monster/kolyarut">Kolyarut</Link> - LN</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-abadar-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_temples">Inner Sea Temples pg. 33</Link></p>
<h4 id="faith-abadar-all-classes">All Classes</h4>
</blockquote>
<ul>
<li><Link to="/spell/soul_vault">Soul Vault</Link> can be prepared as a 4th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-abadar-cleric-warpriest">Cleric, Warpriest</h4>
</blockquote>
<ul>
<li><Link to="/spell/word_of_recall">Word of Recall</Link> can be prepared as a 5th-level spell <sup><InnerLink showBacklink="backlink-faith-abadar-ref-S-1" id="faith-abadar-ref-S-1" data-hash-target to="faith-abadar-S">1</InnerLink></sup></li>
</ul>
<blockquote>
<h4 id="faith-abadar-paladin">Paladin</h4>
<ul>
<li><em>Word of Recall</em> can be prepared as a 4th-level spell <sup><InnerLink showBacklink="backlink-faith-abadar-ref-S-2" id="faith-abadar-ref-S-2" data-hash-target to="faith-abadar-S">1</InnerLink></sup></li>
</ul>
</blockquote>
<h2 id="faith-abadar-description" data-hash-target>Description</h2>
<p>Abadar is a patient, calculating, and far-seeing deity who wishes to bring civilization to the frontiers, order to the wilds, and wealth to all who support the rule oflaw. His primary desire is to see the purifying spread of civilization, enlightening the dark corners of the world and revealing the clockwork perfection of the cosmos. His nature is not hasty, for the pace of society's reach is slow but relentless. He strikes a careful balance between good and evil, seeing benefits on both sides and refusing to endorse one or the other. His followers believe he is responsible for elevating the various humanoid races from simple tribes to beings capable of creating huge cities. He puts words of diplomacy in the mouths ofleaders, guides the pens of those who write laws, and steers coins into the hands of those who practice fair commerce.</p>
<p>Abadar is the master and guardian of the First Vault, a magical trove in his realm where a perfect version of every type of creature and object exists - a perfect sword, a perfect deer, a perfect wheel, and even a perfect law.</p>
<section data-footnotes>
<h3 id="faith-abadar-label">Footnotes</h3>
<ol>
<li id="faith-abadar-S">
<p>Only usable if their designated sanctuaries are the temples of their home cities. <InnerLink id="backlink-faith-abadar-ref-S-1" data-hash-target to="faith-abadar-ref-S-1" aria-label="Back to reference S-1">↩</InnerLink> <InnerLink id="backlink-faith-abadar-ref-S-2" data-hash-target to="faith-abadar-ref-S-2" aria-label="Back to reference S-2">↩<sup>2</sup></InnerLink></p>
</li>
</ol>
</section>
</>};
const _abhoth = {hasJL:true,title: "Abhoth", jsx: <><div className="jumpList" id="faith-abhoth-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-abhoth-associated-with-abhoth">Associated with Abhoth</InnerLink></li><li><InnerLink toTop to="faith-abhoth-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Abhoth</div><div className="sub">Source of Uncleanness</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 64</Link></p>
<Floater format="faithhead" w="Abhoth" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="None" d="Chaos,Darkness,Earth,Madness,Strength" s="Caves,Ferocity,Insanity,Night,Nightmare,Resolve" w="Whip" />
<FaithInfo pan="outer" aoc="Disease, fercundity, oozes" symbol="Tentacle coiled around a disemboided eye" />
<h2 id="faith-abhoth-associated-with-abhoth" data-hash-target>Associated with Abhoth</h2>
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
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-abhoth-description" data-hash-target>Description</h2>
<p>In the deepest reaches of every world lie vast caverns that, in most cases, have been long forgotten or simply never discovered by that world's inhabitants in the first place. On Golarion, these deep pathways and hidden realms are known as the Darklands, but similar extensive networks exist on countless other worlds. It is in these forgotten midnight grottoes that Abhoth, the Source of Uncleanness, the Primal Clay of Life's First Lurch, seeps and clots and spews forth its aberrant spawn.</p>
<p>Abhoth has an otherworldly wisdom and a staggering intellect, yet it does not devote its mind to matters that mortals could comprehend. It's not so much trapped as it is cradled in a cavern lair connected to many worlds. The creatures it constantly spawns that manage to escape its ravenous gluttony and eternal hunger stagger upward through the nighted ways, growing stronger and larger the longer they survive. The greatest find paths through ancient portals in those caves to other worlds, where they may spawn entire societies and races of their own. Abhoth's cultists maintain that all life in the universe was spawned by the Unclean God, and that in our flesh and bones lie traces of its divine excretions.</p>
<p>Abhoth appears as a vast lake of seething, surging, protoplasmic ooze in which eyes and mouths and limbs and organs constantly form and are consumed. Those creations that drip from its bulk gain sentience of their own, and through them Abhoth can see and explore and infect any world they touch.</p>
</>};
const _abraxas = {hasJL:true,title: "Abraxas", jsx: <><div className="jumpList" id="faith-abraxas-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-abraxas-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-abraxas-associated-with-abraxas">Associated with Abraxas</InnerLink></li><li><InnerLink toTop to="faith-abraxas-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Abraxas</div><div className="sub">Master of the Final Incantation</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Abraxas" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Male" d="Chaos,Evil,Knowledge,Magic" s="Arcane,Demon (Chaos),Demon (Evil),Education (Knowledge),Memory,Rites&#42;,Thought" w="Whip" />
<FaithInfo pan="demon" aoc="Forbidden lore, magic, snakes" symbol="Demonic face and snakes" animal="Snake" color="Green, orange" />
<h2 id="faith-abraxas-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_abraxas deity="Abraxas" />
<h2 id="faith-abraxas-associated-with-abraxas" data-hash-target>Associated with Abraxas</h2>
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
<h2 id="faith-abraxas-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 11</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 9</Link><br/>Abraxas is a hideous creature with the head of a deformed and fanged bird and two writhing vipers in the place of legs. His torso is humanoid, and he wields a flail and shield, both of which have eerie and deadly powers: the flail can steal portions of a thinking creature's mind or its prepared spells and give them to Abraxas for his use, while the shield can animate and attack foes as it continues to defend Abraxas. Abraxas knows countless destructive secrets and eldritch magical formulas, particularly those that cause great devastation and pain. His greatest weapon is the dreaded "Final Incantation," a single potent word that can unmake magic.</p>
<p>Although Abraxas's following is quite strong among the <Link to="/monster/drow">drow</Link> of Golarion, one can expect to find small cults of Abraxas in most large cities on the surface. His cult is particularly strong in Nex's capital city of Quantium, where it maintains a notorious library called Scrivenbough, a fortified stone structure with countless rare books in its holdings, and cultists who tattoo their greatest secrets on hidden parts of their bodies.</p>
<p>Abraxas dwells in the realm of Pleroma, a deceptive world of false paradise maintained by complex illusions and clever construction. A visitor to Pleroma may not even realize she wanders an Abyssal realm, as the nefarious region reshapes itself between blinks and around every corner into places the traveler might view as serene and beautiful. Abraxas himself rules Pleroma from the spiral city of Diovengia. Hypnotic in its beauty, Diovengia consists of thousands of library towers and fortified repositories of hidden knowledge. Populated by serpents, enslaved souls, and plenty of demons, Diovengia's libraries are sometimes visited by brave and curious seekers of knowledge - although one must be wary when bargaining with the custodians therein. The city itself is protected by a cabal of powerful <Link to="/monster/marilith">marilith</Link> demons, who are themselves ruled by one of Abraxas's favorite consorts and minions, the marilith Alistraxia (female marilith rogue 12).</p>
</>};
const _acavna = {hasJL:true,title: "Acavna", jsx: <><div className="jumpList" id="faith-acavna-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-acavna-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Acavna</div><div className="sub">The Shield</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_123_the_flooded_cathedral">Pathfinder #123: The Flooded Cathedral pg. 66</Link></p>
<Floater format="faithhead" w="Acavna" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Female" d="Chaos,Darkness,Protection,Repose,War" s="Ancestors,Defense,Moon,Night,Tactics,Wards" w="Spear" />
<FaithInfo pan="azlanti" aoc="Companionship, defensive battle, and the moon" symbol="Crossed spears over a full moon" />
<h2 id="faith-acavna-description" data-hash-target>Description</h2>
<p>Kind and compassionate, Acavna regarded humanity, especially the Azlanti, as something to be protected and cherished. From rural militias to elite city guards, many in Azlant praised Acavna and prayed to her for protection in times of peace as well as in times of war. Acavna looked most favorably upon those who were besieged or outnumbered. An important story in her holy text tells of the siege of the city-state of Bilith-Vel. The invading army was approaching the city under cover of night, and while the besieged awaited attack, a lone guard prayed to Acavna for a revelation that she could use to save her city. As the army neared, the sliver of the crescent moon suddenly shone as bright as a full moon, revealing the attackers and giving the defending forces enough time to reposition and repel the invaders.</p>
<p>As Acavna was the goddess of the moon, some of her most powerful priests were among the first people from Golarion to explore its moon's surface. Later, toward the end of Azlant, a faction within the empire gained access to the moon and constructed a prison on its surface to house the empire's worst criminals. This outraged Acavna's worshipers, but although they fought against the plan as best they could, they ended up losing in the end.</p>
<p>Acavna fell for the studious <Link to="/faith/amaznen">Amaznen</Link>, with whom she partnered until the two sacrificed themselves to save Golarion - she moved the moon to take the brunt of the alghollthus' cosmic assault while Amaznen siphoned their dangerous magic from the debris. Acavna's actions led to her death but greatly lessened the blow to the planet, allowing many creatures to survive the assault.</p>
</>};
const _achaekek = {hasJL:true,title: "Achaekek", jsx: <><div className="jumpList" id="faith-achaekek-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-achaekek-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-achaekek-associated-with-achaekek">Associated with Achaekek</InnerLink></li><li><InnerLink toTop to="faith-achaekek-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Achaekek</div><div className="sub">He Who Walks in Blood</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 5</Link></p>
<Floater format="faithhead" w="Achaekek" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Death,Evil,Law,Trickery,War" s="Blood,Deception,Devil (Evil),Devil (Law),Insect&#42;,Murder,Tactics,Thievery" i="Clandestine,Execution" w="Sawtooth sabre" />
<FaithInfo pan="other" aoc="Assassinations, divine punishment, the red mantis" symbol="Crossed mantis claws" animal="Crimson mantis" color="Red" cow="Ilizmagorti" nat="monster" />
<h2 id="faith-achaekek-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_achaekek deity="Achaekek" />
<h2 id="faith-achaekek-associated-with-achaekek" data-hash-target>Associated with Achaekek</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Alchemist<ul>
<li><Link to="/arc-alchemist/crimson_chymist">Crimson Chymist</Link></li>
</ul>
</li>
<li>Warpriest<ul>
<li><Link to="/arc-warpriest/mantis_zealot">Mantis Zealot</Link></li>
</ul>
</li>
</ul>
</li>
<li>Prestige Classes<ul>
<li><Link to="/pclass/death_slayer">Death Slayer</Link></li>
<li><Link to="/pclass/red_mantis_assassin">Red Mantis Assassin</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/deep_wounding">Deep Wounding</Link></li>
<li><Link to="/trait/frightening_speed">Frightening Speed</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/bloody_sabres">Bloody Sabres</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Armor<ul>
<li><Link to="/magic-armor/red_stalker_armor">Red Stalker Armor</Link></li>
</ul>
</li>
<li>Weapons<ul>
<li><Link to="/magic-weapon/crimson_bluff">Crimson Bluff</Link></li>
<li><Link to="/magic-weapon/fuming_blood_sabre">Fuming Blood Sabre</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/eye_of_the_mantis">Eye of the Mantis</Link></li>
<li><Link to="/magic-wondrous/mantis_embrace">Mantis Embrace</Link></li>
<li><Link to="/magic-wondrous/mask_of_the_mantis">Mask of the Mantis</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/kaicharek">Kaicharek</Link></li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-achaekek-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 175</Link>, <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 7</Link></p>
<h4 id="faith-achaekek-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/keen_senses">Keen Senses</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/negate_aroma">Negate Aroma</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/spider_climb">Spider Climb</Link> can be prepared as a 2nd-level spell</li>
</ul>
<blockquote>
<h4 id="faith-achaekek-druid">Druid</h4>
<ul>
<li><Link to="/spell/murderous_command">Murderous Command</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<h2 id="faith-achaekek-description" data-hash-target>Description</h2>
<p>Many theologians, including those who worship the Mantis God, agree that another god, or perhaps a group of them, created Achaekek - yet who exactly is responsible for his genesis is unclear. Certainly, the churches of Asmodeus, Calistria, Lamashtu, Pharasma, Rovagug, and Zon-Kuthon have compelling arguments that point to their patrons as the source of the Mantis God. Even the faiths of Norgorber and Gorum have legends that He Who Walks in Blood was born of their deities, despite legends of Achaekek originating far before either of them came to be. The most cogent belief may well be the one that the church of Achaekek espouses: that the creator of their god is long dead, murdered by the Mantis God for daring to create something so monstrous as himself.</p>
<p>Although known to his worshipers as He Who Walks in Blood, and commonly attributed by the faithful to be a masculine entity, Achaekek exists beyond conceits of gender, race, or politics. This means his followers come from enormously diverse backgrounds - united only in their common exaltation of the act of murder.</p>
<p>In art, Achaekek is universally depicted as a towering crimson mantis with four killing arms and a savage spike at the end of his long, slender abdomen. His eyes are endless pools of night, and he leaves a trail of blood wherever he walks, said to be from those countless victims the god and his cult have slaughtered over the eons. Achaekek is said to possess the power to rend reality itself in order to instantly travel to any time or plane to carry out missions of murder.</p>
</>};
const _aegirran = {hasJL:true,title: "Aegirran", jsx: <><div className="jumpList" id="faith-aegirran-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aegirran-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Aegirran</div><div className="sub">The Sea Dreamer</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 324</Link></p>
<Floater format="faithhead" w="Aegirran" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Good,Travel,Water,Weather" s="Exploration,Oceans,Seasons,Storms" w="Trident" />
<FaithInfo pan="giant" aoc="Dreams, sailing, voyages" symbol="Spouting whale" animal="Whale" color="Blue, gray" />
<h2 id="faith-aegirran-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/giants_revisited">Giants Revisited pg. 54</Link><br/>The storm giant demigods Aegirran and <Link to="/faith/skode">Skode</Link> are said to be forever wed but forever apart, separated by land and sea. Skode the huntress stalks the land with their three sons, seeking trophies but also the destruction of sinister forces that stalk the night. Aegirran is sailmaster and seadreamer, leading their nine daughters on endless voyages across and below the sea with their shell-encrusted fleet. Only at the turnings of the season may Aegirran and Skode reunite upon the shore as their children mark the changing weather. The three sons are the deadly fangs of the north wind that bite most keenly the forces of evil, and their daughters the alternately gentle and wild east, west, and south winds, bringing sun and rain to nourish the coasts and inland fields alike.</p>
</>};
const _aerekostes = {hasJL:true,title: "Aerekostes", jsx: <><div className="jumpList" id="faith-aerekostes-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aerekostes-description">Description</InnerLink></li></ul></div><div className="headerLike">Aerekostes</div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_144_midwives_to_death">Pathfinder #144: Midwives to Death pg. 74</Link></p>
<Floater format="faithhead" w="Aerekostes" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="None" d="Artifice,Healing,Knowledge,Magic" s="Arcane,Construct,Memory,Resurrection" v="v" w="none" o="Aerekostes can grant 9th-level spells." />
<FaithInfo pan="iblydan" aoc="Contingencies, intelligent items" nat="Iblydan" />
<h2 id="faith-aerekostes-description" data-hash-target>Description</h2>
<p>Believed to be either the hero-god Ximakter trapped in his own weapon or a blade that spontaneously manifested sapience and mythic power, this agender <Link to="/eq-weapon/falcata">falcata</Link> and hero-god of contingencies and intelligent items resides in its own temple and occasionally lends itself to aspiring heroes.</p>
</>};
const _aesdurath = {hasJL:true,title: "Aesdurath", jsx: <><div className="jumpList" id="faith-aesdurath-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aesdurath-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-aesdurath-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Aesdurath</div><div className="sub">The Pale Dowager</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Aesdurath" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Death,Evil,Magic,Trickery" s="Arcane,Daemon,Divine,Undead" w="Dagger" />
<FaithInfo pan="daemon" aoc="Immortality, liches, magical catastrophes" symbol="Crystal skull" animal="Crow" color="Crystal, white" />
<h2 id="faith-aesdurath-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_aesdurath deity="Aesdurath" />
<h2 id="faith-aesdurath-description" data-hash-target>Description</h2>
<p>Aesdurath, the Pale Dowager, is a gaunt, almost skeletal figure covered in spontaneously manifesting bite marks.</p>
</>};
const _aesocar = {hasJL:true,title: "Aesocar", jsx: <><div className="jumpList" id="faith-aesocar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aesocar-associated-with-aesocar">Associated with Aesocar</InnerLink></li><li><InnerLink toTop to="faith-aesocar-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Aesocar</div><div className="sub">The Healing Touch</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_123_the_flooded_cathedral">Pathfinder #123: The Flooded Cathedral pg. 67</Link></p>
<Floater format="faithhead" w="Aesocar" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Artifice,Good,Healing,Law,Protection" s="Archon (Good),Archon (Law),Construct,Loyalty,Purity,Restoration,Resurrection" w="Mancatcher" />
<FaithInfo pan="azlanti" aoc="Creation of life, health, and medicine" symbol="Enclosed six-pointed star" />
<h2 id="faith-aesocar-associated-with-aesocar" data-hash-target>Associated with Aesocar</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/clockwork_surgeon">Clockwork Surgeon</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-aesocar-description" data-hash-target>Description</h2>
<p>Aesocar is the god of healing and human health. Even though Aesocar has a focused interest in humanity, his clergy provides healing to all in need, and during Azlanti times his clerics made great strides in curing and eradicating some of humankind's most troublesome maladies. They worked most of their wonders with divine magic, but the church was also a scholarly institution that trained lay priests how to diagnose illnesses, create medicines, and perform surgeries. The church of Aesocar was the first to perfect the use of prosthetics, and after working in sync with engineers from <Link to="/faith/amaznen">Amaznen's</Link> faithful, the two groups created clockwork prosthetics that changed the quality of life for thousands of Azlanti.</p>
<p>One sect of Aesocar's religion focused on the creation of life. Its members' work was considered controversial by some in the empire, but the sect gained more respect toward Azlant's final days. Not only did they create life-forms through magic alone, but they also learned how to create specific limbs and organs to help heal those broken in battle or ravaged by disease.</p>
<p>Temples to Aesocar existed throughout Azlant. The most grandiose temples were in the empire's great cities, but villages often had small chapels with attending priests. Some of these priests were part of an outreach program wherein, completing seminary, they would be assigned to some settlement in the empire to serve the local population. Aesocar got along with Amaznen, but while he appreciated his colleague's scientific acumen, Aesocar greatly wished for him to act with a greater sense of morality. With an interest in health, Aesocar is friendly with Jaidi for providing a bounty to all within the empire. Though not typically prone to anger or hatred, Aesocar despises Sicva and her vile penchant for spreading disease.</p>
</>};
const _ah_pook = {hasJL:true,title: "Ah Pook", jsx: <><div className="jumpList" id="faith-ah_pook-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ah_pook-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ah Pook</div><div className="sub">The Destroyer</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_143_borne_by_the_suns_grace">Pathfinder #143: Borne by the Sun's Grace pg. 72</Link></p>
<Floater format="faithhead" w="Ah Pook~Ah%20Pook" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Darkness,Death,Destruction,Evil,Void" s="Catastrophe,Fear,Isolation,Loss,Moon,Sahkil" w="Terbutje" />
<FaithInfo pan="other" aoc="Death, destruction, and the moon" symbol="a skull with a crescent eclipse" animal="maggot" />
<h2 id="faith-ah_pook-description" data-hash-target>Description</h2>
<p>Ah Pook is a vile god who preys on the fears of mortals, twisting their doubt and insecurity until they ultimately self-destruct. This self-destruction can be physical, psychological, or social, with many victims ruining the lives of others around them alongside their own. This process usually results in victims losing their loved ones, leaving them even more isolated and miserable, a result Ah Pook revels in. Ah Pook has many followers throughout Arcadia, each committed to corrupting the thoughts of others on their god's behalf. Many <Link to="/family/sahkil">sahkils</Link> also serve the Destroyer, as it allows them greater opportunities to further the fears of mortals. Arcadians are well aware of Ah Pook's machinations, and even less destructive fears are seen as the god's work. Common anxieties and worries are usually countered by small prayers to ward off Ah Pook, in hopes of relieving these thoughts. The commonality of such fears has earned Ah Pook several names throughout Arcadia, with those living near Xopatl and Innazpa referring to him as Ohachtsik.</p>
</>};
const _ahriman = {hasJL:true,title: "Ahriman", jsx: <><div className="jumpList" id="faith-ahriman-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ahriman-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ahriman-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ahriman</div><div className="sub">Lord of All Divs</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 316</Link></p>
<Floater format="faithhead" w="Ahriman" m="Ahriman" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Darkness,Death,Destruction,Evil" s="Catastrophe,Fear,Loss,Rage" w="Whip" />
<FaithInfo pan="other" aoc="Destruction, div, nihilism" symbol="Black and silver eclipse" animal="Snake" color="Black, silver" />
<h2 id="faith-ahriman-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ahriman deity="Ahriman" />
<h2 id="faith-ahriman-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 12</Link><br/>Scholars say that when genies were brought to life, a shadow of destruction followed. This shadow cast itself across the world, countering light and creation where it fell. Over countless millennia, this spirit came to be known as Ahriman.</p>
<p>Ahriman is a ruinous fiend who seeks to corrupt mortals' minds and works by spreading "wrong thought." He is a being of destruction, but that destruction does not need to be catastrophe or physical devastation alone. He delights in wrecking mortal governments, sowing schisms in religions, and breaking the bonds of family or clan by encouraging poor choices and self-destructive behavior.</p>
<p>Ahriman rules the <Link to="/family/div">divs</Link> from his throne in the realm of Ahermanabad, atop Mount Kaf on the edge of Abaddon. At least one permanent extraplanar portal connects this realm to the House of Oblivion in central Thuvia on Golarion; other portals may well link to additional monuments to Ahriman on other worlds. While Ahermanabad is a small realm, the <Link to="/family/daemon">daemons</Link> of Abaddon leave the divs and their lord to their own devices. However, clashes still sometimes occur between daemons and divs, often resulting in the divs' retreat so as not to anger any of the Four Horsemen.</p>
<p>Ahriman appears as a bestial fiend, his hands clawed like those of a tiger and feet taloned like those of a vulture. Oily snakes worm through his scarred black flesh, riddling their host and all near him with deadly venoms. Horns etched with ancient curses crown Ahriman's tigerlike face, and beyond a great maw filled with soul-rending fangs lies a gate to a realm of darkness rivaled only by oblivion.</p>
<p>Ahriman's ultimate goal is to spread such oblivion. To further his immortal plots, he has spawned innumerable blasphemies, but the corrupted genie spirits known as divs are his most numerous slaves. Ahriman and his minions delight in influencing mortals to abandon wisdom in favor of destructive decisions. As ageless and patient as he is vicious, this force of ancient evil seeks to ease the world toward dissolution, one failure at a time.</p>
</>};
const _ajids = {hasJL:true,title: "Ajids", jsx: <><div className="jumpList" id="faith-ajids-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ajids-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ajids-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ajids</div><div className="sub">Father Flense</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Ajids" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Death,Evil,Madness,War" s="Blood,Daemon,Insanity,Murder" w="War razor" />
<FaithInfo pan="daemon" aoc="Mutilation, skinning, trophy taking" symbol="Detached human face" animal="Ape" color="Brown, red" />
<h2 id="faith-ajids-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ajids deity="Ajids" />
<h2 id="faith-ajids-description" data-hash-target>Description</h2>
<p>Ajids, or Father Flense, resembles a fleshless giant impaled by dozens of razor-edged blades.</p>
</>};
const _aksha = {hasJL:true,title: "Aksha", jsx: <><div className="jumpList" id="faith-aksha-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aksha-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-aksha-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Aksha</div><div className="sub">Second Breath</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 130</Link></p>
<Floater format="faithhead" w="Aksha" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Trickery" s="Deception,Fear,Fur,Tyranny" w="Kukri" />
<FaithInfo pan="rakshasa" aoc="N/A" />
<h2 id="faith-aksha-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_aksha deity="Aksha" />
<h2 id="faith-aksha-description" data-hash-target>Description</h2>
<p>Tales tell that the tiger-headed rakshasa immortal Aksha of the Second Breath was originally a reincarnation of a sorceress who traded her soul to <Link to="/faith/mephistopheles">Mephistopheles</Link> for the ability to breathe hellfire upon her enemies at will. Aksha has two mouths - one through which she can speak in sibilant, silken tones, and another through which she can breathe terrible cones of caustic fire.</p>
</>};
const _akuma = {hasJL:true,title: "Akuma", jsx: <><div className="jumpList" id="faith-akuma-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-akuma-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-akuma-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Akuma</div><div className="sub">Horned King</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 126</Link></p>
<Floater format="faithhead" w="Akuma" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Glory,Law,War" s="Blood,Fear,Honor,Tactics" v="v" w={<><Link to="/rule/unarmed_strike">Unarmed strike</Link></>} />
<FaithInfo pan="oni" aoc="Battle, honor, martial arts" />
<h2 id="faith-akuma-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_akuma deity="Akuma" />
<h2 id="faith-akuma-description" data-hash-target>Description</h2>
<p>The so-called Horned King dwells within the deep forests of northwestern Lingshen in a hidden pagoda. He appears as a wiry, three-eyed <Link to="/monster/ogre_mage">ogre mage</Link> with seven horns.</p>
</>};
const _alazhra = {hasJL:true,title: "Alazhra", jsx: <><div className="jumpList" id="faith-alazhra-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-alazhra-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Alazhra</div><div className="sub">The Dream Eater</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 316</Link></p>
<Floater format="faithhead" w="Alazhra" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Darkness,Evil,Repose,Travel" s="Daemon,Loss,Night,Souls" w="Dagger" />
<FaithInfo pan="other" aoc="Dreams, night hags, planar travel" symbol="Jar containing a ghost" animal="Black stallion" color="Black, blue" />
<h2 id="faith-alazhra-description" data-hash-target>Description</h2>
<p>Not much is known of Alazhra save that she is the patron deity of <Link to="/monster/night_hag">night hags</Link>. She appears to her followers in terrifying nightmares, and those who displease her run the risk of dying of fright in their sleep. Because of a foul, ancient bargain brokered between Alazhra and the Four Horsemen, night hags are allowed to trade stolen souls to <Link to="/family/daemon">daemons</Link> throughout Abaddon.</p>
</>};
const _aldinach = {hasJL:true,title: "Aldinach", jsx: <><div className="jumpList" id="faith-aldinach-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aldinach-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-aldinach-associated-with-aldinach">Associated with Aldinach</InnerLink></li><li><InnerLink toTop to="faith-aldinach-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Aldinach</div><div className="sub">She of the Six Venoms</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Aldinach" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Animal,Chaos,Evil,Sun" s="Demon (Chaos),Demon (Evil),Feather,Fur,Insect&#42;,Light,Thirst›&#42;" w="Kukri" />
<FaithInfo pan="demon" aoc="Sand, scorpions, thirst" symbol="Sandy gold scorpion" animal="Scorpion" color="Gold, orange" />
<h2 id="faith-aldinach-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_aldinach deity="Aldinach" />
<h2 id="faith-aldinach-associated-with-aldinach" data-hash-target>Associated with Aldinach</h2>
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
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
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
<h2 id="faith-aldinach-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 15</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 10</Link><br/>Aldinach appears as a Colossal golden scorpion. Her claws are made of living crimson crystal and have razor-sharp edges, and her face is hideously human, if unwholesomely colored. On her back swarm countless smaller scorpions, members of her endless brood that she can send out to do her bidding with but a thought. Her sting is particularly dangerous, for it injects six different horrific supernatural toxins with each attack and has been said to be able to envenom even those who normally count themselves as being immune to the effects of poison.</p>
<p>Aldinach's cults are strongest in deserts, particularly in Osirion's wastelands and the remote reaches of Rahadoum, where her cultists work to seduce and corrupt that realm's godless citizens. Certain tribes of particularly violent <Link to="/monster/girtablilu">girtablilus</Link> venerate her in hive-cities in eastern Osirion, where their strange traditions mix worship of Aldinach and <Link to="/faith/rovagug">Rovagug</Link> into an unusual pantheon of arachnoid horror. In these cults, the leaders of her faithful are often <Link to="/template/half_fiend">half-fiend</Link> girtablilu clerics. Those who fall prey to one of these desert-dwelling cults can look forward to an agonizing and lingering death, for a favored method of living sacrifice involves a painful combination of death by long exposure to the elements and periodic torments where the lingering demise is lengthened by tantalizing sips of life-giving water. By extending a victim's periods of thirst to agonizing length, the suffering soul is made to taste all the sweeter in death. Her worship is relatively unknown outside of Garund's desert regions; when she is worshiped elsewhere, it is typically by a lone cultist or fanatic.</p>
<p>Just as the demon lord herself carries countless offspring atop her back, Aldinach is in turn one of <Link to="/faith/lamashtu">Lamashtu's</Link> countless daughters, although since Lamashtu's ascension to divinity, the two have not associated overmuch. The same cannot be said of her and her sister <Link to="/faith/areshkagal">Areshkagal</Link>, with whom Aldinach is locked in an eternal war. Ever since Aldinach stole the Abyssal realm known as the Sea of Whispering Sands from her sister, forcing Areshkagal into exile in the desolate Blood Clefts, Aldinach has been forced to defend her desert realm from her sister's constant, increasingly desperate attempts to reclaim her lost territory.</p>
</>};
const _alichino = {hasJL:true,title: "Alichino", jsx: <><div className="jumpList" id="faith-alichino-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-alichino-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-alichino-associated-with-alichino">Associated with Alichino</InnerLink></li><li><InnerLink toTop to="faith-alichino-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Alichino</div><div className="sub">Jester Prince of the Cage</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Alichino" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Law,Madness,Trickery" s="Deception,Devil (Evil),Devil (Law),Insanity,Thievery" w="Dagger" />
<FaithInfo pan="malebranche" aoc="Deception, madness, royalty" symbol="Skull with jester cap" animal="Magpie" color="Black, white" />
<h2 id="faith-alichino-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_alichino deity="Alichino" />
<h2 id="faith-alichino-associated-with-alichino" data-hash-target>Associated with Alichino</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-alichino-description" data-hash-target>Description</h2>
<p>The infamous Jester Prince of the Cage tempts mortals using masterful trickery and disguises. It's said that Alichino has a dozen different voices and a hundred different faces.</p>
</>};
const _alocer = {hasJL:true,title: "Alocer", jsx: <><div className="jumpList" id="faith-alocer-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-alocer-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-alocer-associated-with-alocer">Associated with Alocer</InnerLink></li><li><InnerLink toTop to="faith-alocer-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Alocer</div><div className="sub">The Pack Lord</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Alocer" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Strength" s="Devil (Evil),Devil (Law),Ferocity,Fur,Resolve" w="Shortbow" />
<FaithInfo pan="dukes" aoc="Beasts, hunters, tradition" symbol="Dragon-legged horse" animal="Lion" color="Black, red" />
<h2 id="faith-alocer-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_alocer deity="Alocer" />
<h2 id="faith-alocer-associated-with-alocer" data-hash-target>Associated with Alocer</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-alocer-description" data-hash-target>Description</h2>
<p>Alocer spent centuries in the forges of Malebolge, where he eventually became Hell's most obedient hunter.</p>
</>};
const _alseta = {hasJL:true,title: "Alseta", jsx: <><div className="jumpList" id="faith-alseta-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-alseta-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-alseta-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-alseta-associated-with-alseta">Associated with Alseta</InnerLink></li><li><InnerLink toTop to="faith-alseta-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Alseta</div><div className="sub">The Welcomer</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 11</Link></p>
<Floater format="faithhead" w="Alseta" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Community,Law,Magic,Protection" s="Arcane,Defense,Home,Inevitable,Portal›&#42;" w="Dagger" />
<FaithInfo pan="other" aoc="Doors, transitions, years" symbol="Two faces in profile" animal="Tortoise" color="Brown, gray" cow="Absalom, Brevoy, Lastwall, Taldor" nat="Taldan" />
<h2 id="faith-alseta-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_alseta deity="Alseta" />
<h2 id="faith-alseta-paladin-code" data-hash-target>Paladin Code</h2>
<p>As the intermediary between and servitor to the other civilized gods, Alseta prefers to remain neutral in conflicts among the gods. This impartiality naturally extends to her faithful, and thus followers of Alseta rarely become paladins.</p>
<p>The elves of Kyonin are a noteworthy exception to this trend. Elves who revere Alseta as the patron goddess of the <Link to="/magic-artifact/aiudara">aiudara</Link> (or "elf gates") swear oaths in her name to defend these sacred elven relics from those who would visit destruction upon them, including the fiendish Treerazer and his demonic forces. In addition to the normal paladin code, the tenets of these elven paladins of Alseta include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>Doorways are sacred boundaries and should be respected. I will not transgress across the threshold of an occupied structure uninvited unless doing so serves the glory of Alseta or is necessary to prevent a great evil from taking place.</li>
<li>The Sovyrian Stone is a blessing from the goddess and is the beating heart of the elven people. I will defend it with my life.</li>
<li>The aiudara are sacred relics and should never be used lightly. It is my responsibility to preserve the knowledge of the keys to these gates, and ensure they do not fall into the wrong hands.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-alseta-associated-with-alseta" data-hash-target>Associated with Alseta</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/opener_of_doors">Opener of Doors</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/stewards_iron_key">Steward's Iron Key</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-alseta-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 175</Link></p>
<h4 id="faith-alseta-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/open_close">Open/Close</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/arcane_lock">Arcane Lock</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/knock">Knock</Link> can be prepared as a 2nd-level spell</li>
</ul>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 14</Link></p>
<h4 id="faith-alseta-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><em>Open/Close</em> can be prepared as a 0-level spell</li>
<li><em>Arcane Lock</em> can be prepared as a 2nd-level spell</li>
<li><em>Knock</em> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<h2 id="faith-alseta-description" data-hash-target>Description</h2>
<p>Alseta acts as a guardian of boundaries. She strengthens city gates, shields guards from invaders' arrows, and turns away unwelcome visitors. Alseta is also a guardian of metaphorical boundaries, particularly those related to time and life. Those celebrating birthdays or marriages or embarking on new ventures often invoke Alseta's name. Expectant mothers and mourners of the dead alike often pray to Alseta in the same breath as <Link to="/faith/pharasma">Pharasma</Link>, and indeed, some consider the Welcomer and the Lady of Graves' faiths intrinsically linked.</p>
<p>Alseta appears as a kindly human woman dressed in simple gray clothing, and she wears a smiling mask on the back of her head. She is even-tempered and considers her words carefully; when she speaks, she does so with an authority and poise that soaks into the very bones of listeners. Alseta is, above all, courteous and treats all beings, from the humblest peasant to the mightiest of the gods, with respect and civility. In return, she expects the same from any who deal with her, and has little patience for those who do not practice such courtesies.</p>
</>};
const _amaznen = {hasJL:true,title: "Amaznen", jsx: <><div className="jumpList" id="faith-amaznen-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-amaznen-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Amaznen</div><div className="sub">The Father of Invention</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_123_the_flooded_cathedral">Pathfinder #123: The Flooded Cathedral pg. 68</Link></p>
<Floater format="faithhead" w="Amaznen" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Artifice,Knowledge,Law,Magic,Protection" s="Arcane,Construct,Defense,Divine,Inevitable,Thought" w="light hammer" />
<FaithInfo pan="azlanti" aoc="Invention, magic, and secret knowledge" symbol="Gears that resemble an eye" />
<h2 id="faith-amaznen-description" data-hash-target>Description</h2>
<p>Amaznen was the god of invention, magic, and secret knowledge. The latter aspect wasn't emphasized in public, so most knew of Amaznen's faith through the work that his priests did in developing wondrous devices that blended magic and technology. He counted several of his peers as friends and allies, the greatest of which was his lover, <Link to="/faith/acavna">Acavna</Link>. Many were puzzled at their relationship, feeling that the two were mismatched in their outlook and approach to life, but seemingly the secret of compatibility was just one piece of the hidden knowledge Amaznen had at his command. Amaznen also greatly appreciated <Link to="/faith/aesocar">Aesocar</Link> for his inventiveness and the wonders of medicine and technology he promoted. Amaznen saw <Link to="/faith/jaidi">Jaidi</Link> as a friend, and the two worked together to determine the best methods to guide humanity to improve their lot. Amaznen disliked <Link to="/faith/lissala">Lissala</Link>, however, for Amaznen taught that some knowledge should be kept secret, while Lissala championed that all knowledge should be freely shared.</p>
<p>Knowing that his lover was utterly determined to make a stand to defend her worshipers and Golarion as a whole from annihilation during Earthfall, Amaznen grudgingly contributed to the effort after it was clear nothing he could say would convince Acavna to stand down from her sacrifice. He siphoned the powerful alghollthu glyph magic from the interstellar debris, stepping over the edge of reality in the process and taking it all into himself before vanishing from existence.</p>
</>};
const _ananshea = {hasJL:true,title: "Ananshea", jsx: <><div className="jumpList" id="faith-ananshea-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ananshea-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ananshea-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ananshea</div><div className="sub">The Skin That Walks on Teeth</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 132</Link></p>
<Floater format="faithhead" w="Ananshea" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Animal,Destruction,Evil,Strength" s="Fear,Ferocity,Rage,Sahkil,Torture" w="Kukri" />
<FaithInfo pan="sahkil" aoc="Brutality, torture, wild animals" />
<h2 id="faith-ananshea-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ananshea deity="Ananshea" />
<h2 id="faith-ananshea-description" data-hash-target>Description</h2>
<p>Ananshea is rash when initially provoked, but calculated when it comes to planning the demise of a foe. Ananshea rules a walled portion of Xibalba filled with obscene traps and violent creatures utterly dedicated to The Skin That Walks on Teeth.</p>
</>};
const _andak = {hasJL:true,title: "Andak", jsx: <><div className="jumpList" id="faith-andak-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-andak-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-andak-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Andak</div><div className="sub">The Dismembered</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 110</Link></p>
<Floater format="faithhead" w="Andak" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Death,Destruction,Evil,Law" s="Fear,Murder,Rage,Torture" w="Battleaxe" />
<FaithInfo pan="asura" aoc="Axes, dismemberment, torture" />
<h2 id="faith-andak-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_andak deity="Andak" />
<h2 id="faith-andak-description" data-hash-target>Description</h2>
<p>Andak the Dismembered is a grisly sight - a tortured soul whose limbs have been hewn into multiple pieces and reattached awkwardly and randomly. His priests practice self-mutilation and seek to improve upon the physical form via surgery and magical but hideous regeneration.</p>
</>};
const _andirifkhu = {hasJL:true,title: "Andirifkhu", jsx: <><div className="jumpList" id="faith-andirifkhu-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-andirifkhu-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-andirifkhu-associated-with-andirifkhu">Associated with Andirifkhu</InnerLink></li><li><InnerLink toTop to="faith-andirifkhu-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Andirifkhu</div><div className="sub">The Razor Princess</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Andirifkhu" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Luck,Trickery" s="Curse,Deception,Demon (Chaos),Demon (Evil),Thievery" w="Kukri" />
<FaithInfo pan="demon" otherPan={["kobold"]} aoc="Knives, illusions, traps" symbol="Skull pierced by six blades" animal="Spider" color="Green, red" />
<h2 id="faith-andirifkhu-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_andirifkhu deity="Andirifkhu" />
<h2 id="faith-andirifkhu-associated-with-andirifkhu" data-hash-target>Associated with Andirifkhu</h2>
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
<h2 id="faith-andirifkhu-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 16</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 10</Link><br/>Andirifkhu is the favored patron of debased illusionists, cruel torturers, and sadistic inventors. Her cultists are fond of building trap-ridden dungeons and sending sacrifices inside to die on spikes, swinging blades, and spear tips within. In most cases, solving one of these trap-filled gauntlets only results in the victim being hobbled or otherwise crippled before being returned to the start of the maze and forced through again, so that death is often the only way to escape the ordeal. Typically, these dungeons include well-hidden networks of secret passages that allow the cultist or visiting allies to navigate the death trap-filled dungeon in relative safety so they may observe the effects of the traps and watch the progress of those placed within the murderous labyrinth.</p>
<p>Andirifkhu herself appears as a towering, beautiful woman with green, scaled skin and long, crimson hair. She has ophidian eyes and six arms that all wield different blades, although her favorite weapons are kukris. She strikes in battle with astonishing speed, and is capable of making multiple attacks with all her weapons in a whirlwind of slashing fury that leaves all around her bleeding and staggered from the onslaught. Even her hair can flense flesh when she makes such whirling assaults. It is said that she can pluck strands of her hair to swiftly craft complex traps, often utilizing bladed weapons in the surrounding area (including those wielded by friend and foe alike). Some believe that in her temples, she can whisper and influence through the traps that fill those places of worship, and that those who fall prey to such fates have their souls cursed to wander her realm for an eternity.</p>
</>};
const _andoletta = {hasJL:true,title: "Andoletta", jsx: <><div className="jumpList" id="faith-andoletta-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-andoletta-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-andoletta-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-andoletta-associated-with-andoletta">Associated with Andoletta</InnerLink></li><li><InnerLink toTop to="faith-andoletta-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Andoletta</div><div className="sub">Grandmother Crow</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Andoletta" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Good,Knowledge,Law,Protection" s="Archon (Good),Archon (Law),Defense,Education (Knowledge),Memory,Purity" w="Quarterstaff" />
<FaithInfo pan="empyreal" aoc="Consolation, respect, security" symbol="Hand with willow staff" animal="Crow" color="Black, green" />
<h2 id="faith-andoletta-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_andoletta deity="Andoletta" />
<h2 id="faith-andoletta-paladin-code" data-hash-target>Paladin Code</h2>
<p>Andoletta's paladins serve courts and other authorities. They seek to protect innocence and dispel foolishness. Their tenets include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>Children must be nurtured lest their innocence become callousness or ignorance. I will never be cold or negligent to a child.</li>
<li>Virtue relies upon wisdom, and wisdom relies upon true awareness. I will never leave a falsehood unchallenged.</li>
<li>I will be firm with the ignorant, but not cruel. Ignorance can be corrected.</li>
<li>I will respect my elders' knowledge and wisdom, but won't abide the spreading of complacency or ignorance.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-andoletta-associated-with-andoletta" data-hash-target>Associated with Andoletta</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/andolettas_consolation">Andoletta's Consolation</Link></li>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
<li><Link to="/trait/enemy_of_delusion">Enemy of Delusion</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-andoletta-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 6</Link><br/>In her mortal form, Andoletta stands 5 feet tall and has a stern, wrinkled face and kindly - but sharp - hazel eyes. Her gray hair is tucked into a sleek bun at the back of her head. She leans on a willow walking stick and wears a cape of glossy black crow feathers.</p>
<p>Innocence and guilt are always clear in Grandmother Crow's eyes. She offers not a drop of mercy to the irredeemably wicked, but at the slightest hint of doubt in an evildoer's soul, Andoletta is there to light the hard but worthy path back to virtue. Her image can be found in courts, where her stern gaze pierces the souls of even the most hardened criminals, and in morgues, where her kindly countenance offers solace to the bereaved. Of all those she watches over, Grandmother Crow particularly favors children, seeing in them an unadulterated potential for goodness.</p>
<p>Andoletta's cottage stands in the verdant Field of Opsimathy, near the summit of Heaven; feathers protrude from the plaster covering its walls, and it smells of fresh-baked bread. Visitors who show proper respect may see a garden of happy families and lost loved ones secreted behind the tidy cottage.</p>
</>};
const _angazhan = {hasJL:true,title: "Angazhan", jsx: <><div className="jumpList" id="faith-angazhan-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-angazhan-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-angazhan-associated-with-angazhan">Associated with Angazhan</InnerLink></li><li><InnerLink toTop to="faith-angazhan-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Angazhan</div><div className="sub">The Ravenous King</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Angazhan" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Animal,Chaos,Evil,Plant" s="Decay,Demon (Chaos),Demon (Evil),Fur,Growth" w="Spear" />
<FaithInfo pan="demon" aoc="Apes, jungles, tyrants" symbol="Demonic ape face" animal="Ape" color="Black, red" />
<h2 id="faith-angazhan-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_angazhan deity="Angazhan" />
<h2 id="faith-angazhan-associated-with-angazhan" data-hash-target>Associated with Angazhan</h2>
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
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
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
<h2 id="faith-angazhan-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 18</Link><br/>Angazhan appears as a towering, blood-red ape with six long fingers on each hand, sharp fangs, twisted horns, and relatively small, bloodshot eyes. His worship is strongest in the jungles of the Mwangi Expanse, where his chattering brood, the simian <Link to="/monster/charau_ka">charau-ka</Link>, hold court in jungle-choked ruins and feast on the flesh of human chattel. Angazhan is also served by <Link to="/monster/nalfeshnee">nalfeshnee</Link> demons, and although most nalfeshnees are too proud and self-absorbed to admit that Angazhan is their lord, he is nonetheless served in his jungle realm of Ahvoth-Kor by hundreds, if not thousands, of their kind.</p>
<p>The Ravenous King's domain of Ahvoth-Kor is an expansive Abyssal realm, a seemingly endless jungle that stretches along opposing faces of a vast Abyssal rift. Gravity in Ahvoth-Kor pulls toward the walls of this rift, so that someone standing in the jungle realm in an area where the canopy doesn't block the view above can "look up" to the opposite rift's jungle, although thick mists and clouds usually obscure the view. In places, immense trees and thick vines bridge the gulf between the twin jungles, allowing clambering denizens of one jungle to climb across to the opposing one. Both jungles are rife with dreadful simian life, <Link to="/template/fiendish">fiendish</Link> dinosaurs, and megalithic nalfeshnee-ruled cities populated by demons and other fiends. The point where the jungles meet lies tens of thousands of miles below at the bottom of the rift, and it is here that Angazhan's palace squats: an immense ziggurat of black stone straddling deeper rifts that lead into uncharted horrors of the Abyss, which often belch forth qlippoth monstrosities or other alien horrors.</p>
</>};
const _angradd = {hasJL:true,title: "Angradd", jsx: <><div className="jumpList" id="faith-angradd-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-angradd-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-angradd-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-angradd-associated-with-angradd">Associated with Angradd</InnerLink></li><li><InnerLink toTop to="faith-angradd-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Angradd</div><div className="sub">The Forge-Fire</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Angradd" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Fire,Good,Law,War" s="Archon (Good),Archon (Law),Ash,Smoke,Tactics" w="Greataxe" />
<FaithInfo pan="dwarf" aoc="Fire, tradition, war" symbol="Smoking forge" animal="Boar" color="Gray, red" />
<h2 id="faith-angradd-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_angradd deity="Angradd" />
<h2 id="faith-angradd-paladin-code" data-hash-target>Paladin Code</h2>
<p>Paladins of Angradd see themselves as frontline soldiers in the war against evil. They seek to form coalitions not just to take down evils in the present, but to leave the world better prepared to oppose such evils in the future. Their tenets include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>I oppose evil in all its forms. I do not accept a weak evil just because I must also oppose a mighty evil. To defeat evil, I must understand it and know its strengths and weaknesses. Any evil I cannot defeat now, or that by opposing I would allow greater evil to escape or develop, I must study and work against so that I may more fully defeat it when I am ready. I must share what I learn with others who will fight alongside me.</li>
<li>I am more than a warrior against the darkness-I am a symbol of all that is just and fair. I must serve as an example and as an inspiration, by being righteous in all my actions and showing others how benevolence and order can be used to create a more just, stable, and sustainable society.</li>
<li>It is not enough to stop evil actions - the source of evil must be found and decisively defeated. I am not satisfied to passively wait for wrongs to come to my sight; rather, I seek them out. I will be a torch in the darkness and expose evil to the sight of others who are also willing to oppose it.</li>
<li>I am open in my dealings. I do not lie or look away from actions I cannot support. My opinions and goals are open for all to see. I may use stealth and deceit as needed for tactical purposes, but will not promote untruths or fraud.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-angradd-associated-with-angradd" data-hash-target>Associated with Angradd</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/angradds_flame">Angradd's Flame</Link></li>
<li><Link to="/trait/angradds_valor">Angradd's Valor</Link></li>
<li><Link to="/trait/battlefield_caster">Battlefield Caster</Link></li>
<li><Link to="/trait/well_prepared">Well-Prepared</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/planned_assault">Planned Assault</Link></li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-angradd-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_144_midwives_to_death">Pathfinder #144: Midwives to Death pg. 66</Link><br/>Angradd is the Forge-Fire, the righteous crusader of the dwarven deities and the dwarven god most likely to proactively seek out threats in order to neutralize them. The younger brother of <Link to="/faith/torag">Torag</Link> and <Link to="/faith/magrim">Magrim</Link>, Angradd is seen as rash by his elder brothers but as needlessly prudent by his aunt <Link to="/faith/dranngvit">Dranngvit</Link> the Debt Minder. All the dwarven gods agree, however, that Angradd is an effective and dedicated general in the fight against the pantheon's foes. In popular art, Angradd is depicted as a powerfully built dwarf with radiant blond hair and beard, armor trimmed in crimson and gold, and a mighty, often flaming greataxe.</p>
<p>Angradd's followers are encouraged to seek out and oppose evil wherever they can, and they often compare themselves to a purifying flame that moves from foe to foe, gaining strength as it consumes evil and serving as an illuminating torch in the night. Whenever a foe would overpower them in standard combat, Angradd's faithful study and plan tirelessly to form a strategy to defeat it, patiently building strength and alliances until victory is possible. Once a worshipper of Angradd can no longer endure the rigors of frontline combat, she turns to training and preparing others to carry on the good fight.</p>
</>};
const _anogetz = {hasJL:true,title: "Anogetz", jsx: <><div className="jumpList" id="faith-anogetz-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-anogetz-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-anogetz-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Anogetz</div><div className="sub">The Fated Fangs</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Anogetz" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Animal,Destruction,Evil,Liberation" s="Daemon,Fur,Rage,Revolution" w="Spiked gauntlet" />
<FaithInfo pan="daemon" aoc="Animal attacks, coups, revolution" symbol="Animal fangs on a crown" animal="All" color="Gold, red" />
<h2 id="faith-anogetz-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_anogetz deity="Anogetz" />
<h2 id="faith-anogetz-description" data-hash-target>Description</h2>
<p>Anogetz, the Fated Fangs, rules over a scarlet jungle atop an isolated plateau in <Link to="/faith/szuriel">Szuriel's</Link> domain.</p>
</>};
const _anubis = {hasJL:true,title: "Anubis", jsx: <><div className="jumpList" id="faith-anubis-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-anubis-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Anubis</div><div className="sub">Guardian of the Tomb</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 66</Link></p>
<Floater format="faithhead" w="Anubis" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Death,Earth,Law,Protection,Repose" s="Ancestors,Defense,Inevitable,Metal,Purity,Souls" w="light_&gt;Flail" />
<FaithInfo pan="osirion" aoc="Burial, the dead, funeral rites, mummification, tombs" symbol="Black jackal head" animal="Jackal" />
<h2 id="faith-anubis-description" data-hash-target>Description</h2>
<p>Virtually every Osirian tomb contains images of the jackal-headed god Anubis, the god of mummification and protector of tombs. He presides over funerals and embalming, and guides souls to <Link to="/faith/pharasma">Pharasma</Link> to await their judgment in the afterlife, punishing tomb robbers and defending the dead on their journeys to the Boneyard.</p>
<p>Anubis is the son of <Link to="/faith/osiris">Osiris</Link> and <Link to="/faith/nephthys">Nephthys</Link>, and assisted <Link to="/faith/isis">Isis</Link> with Osiris's mummification. Like his father, Anubis frequently comes into conflict with <Link to="/faith/set">Set</Link>, particularly regarding that god's association with undeath. As a guardian of the dead and their tombs, Anubis frequently works with Isis, <Link to="/faith/neith">Neith</Link>, Nephthys, and <Link to="/faith/selket">Selket</Link>, who protect the canopic jars containing the organs of the deceased. Anubis usually appears as a man with jet-black skin and the head of a jackal, though he sometimes takes the entire form of a jackal. Clerics and paladins of Anubis are dedicated to destroying undead creatures wherever they find them. Anubis is the patron of embalmers, and priests and embalmers typically wear jackal masks that cover their entire heads in honor of their god.</p>
</>};
const _apep = {hasJL:true,title: "Apep", jsx: <><div className="jumpList" id="faith-apep-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-apep-associated-with-apep">Associated with Apep</InnerLink></li><li><InnerLink toTop to="faith-apep-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Apep</div><div className="sub">Devourer of the Dawn</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 66</Link></p>
<Floater format="faithhead" w="Apep" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Darkness,Destruction,Evil,Scalykind" s="Catastrophe,Demon (Chaos),Demon (Evil),Dragon,Entropy,Fear,Night" w="Dagger" />
<FaithInfo pan="osirion" aoc="Chaos, darkness, destruction, snakes" symbol="Coiled serpent" animal="Snake" />
<h2 id="faith-apep-associated-with-apep" data-hash-target>Associated with Apep</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/snake_handler">Snake Handler</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-apep-description" data-hash-target>Description</h2>
<p>Born in the waters of primeval chaos before creation, the malevolent serpent Apep stands in sharp contrast to the more benevolent serpent goddess Wadjet. Apep is the personification of chaos and darkness, the hidden dangers that lurk just beneath the surface, the deadly whorls and eddies that drown and swallow, and the hungry river snakes that prey on those who venture too near the water's edge. Apep is the raging rapids, the boundless flood that inundates and sweeps away all that mortals seek to build. He is the darkness in the water's depths that swallows light and life, devouring the sun and plunging the world into eternal night.</p>
<p>Said to dwell in the Tenth Region of Night, Apep is the great enemy of the sun god <Link to="/faith/ra">Ra</Link>, and ancient Osirians believed each sunrise was but a temporary victory, for the Devourer of the Dawn always waits to seize and consume the sun again and again, until one day the sun shall rise no more and all shall be ended. Apep is a great golden serpent miles long, and his crushing coils encircle the world. He also appears as a fearsome dragon with night-black scales, and evil dragons of Osirion venerate him in this form.</p>
</>};
const _apollyon = {hasJL:true,title: "Apollyon", jsx: <><div className="jumpList" id="faith-apollyon-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-apollyon-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-apollyon-associated-with-apollyon">Associated with Apollyon</InnerLink></li><li><InnerLink toTop to="faith-apollyon-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Apollyon</div><div className="sub">Prince of Locusts</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Apollyon" m="Apollyon" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Air,Darkness,Destruction,Evil" s="Catastrophe,Daemon,Loss,Night,Plague (Evil)" w="Scythe" />
<FaithInfo pan="horsemen" aoc="Pestilence" symbol="Diseased yellow scythe" animal="Horse, rat" color="White" />
<h2 id="faith-apollyon-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_apollyon deity="Apollyon" />
<h2 id="faith-apollyon-associated-with-apollyon" data-hash-target>Associated with Apollyon</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetype<ul>
<li>Spiritualist<ul>
<li><Link to="/arc-spiritualist/grim_apostle">Grim Apostle</Link></li>
</ul>
</li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/covenant_of_abaddon">Covenant of Abaddon</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/aura_of_succumbing">Aura of Succumbing</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/apollyon_clasp">Apollyon Clasp</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-apollyon-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 20</Link><br/>Apollyon, the Prince of Plagues, takes the form of a pockmarked man with the head of a diseased, snarling ram. The Horseman of Pestilence wears a cloak tailored from the tanned, stitched-together skins of a dozen angels, each flayed alive after failed attempts to slay the Horseman and recover the souls imprisoned within his domain. Each angelic soul was half devoured by Apollyon, and he used the other portions to empower a series of bows - the Ushers of the Black Rain - granted to his greatest servitors as badges of their position, with the original Usher of the Black Rain kept by the Horseman himself.</p>
<p>The <Link to="/monster/apocalypse_horse">apocalypse horse</Link> Septisaeus serves as Apollyon's mount, bearing a golden crown marked with its master's symbol and a neck punctured by a dozen barbed arrows. With a gleaming white coat, Septisaeus seems healthy at first glance but upon closer inspection bears the signs of horrific infection: sclera black with ocular bleeding, cracked gums and teeth, a frothing mouth, and purpuric blemishes marring its extremities.</p>
</>};
const _apsu = {hasJL:true,title: "Apsu", jsx: <><div className="jumpList" id="faith-apsu-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-apsu-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-apsu-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-apsu-associated-with-apsu">Associated with Apsu</InnerLink></li><li><InnerLink toTop to="faith-apsu-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Apsu</div><div className="sub">The Waybringer</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 17</Link></p>
<Floater format="faithhead" w="Apsu" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Artifice,Good,Law,Scalykind,Travel" s="Archon (Good),Archon (Law),Construct,Dragon,Exploration,Toil,Trade" v="v" w={<>Bite or <Link to="/eq-weapon/quarterstaff">quarterstaff</Link></>} o="Apsu has no oracles, for he believes inflicting a curse on a living creature is a terrible crime against that being, even in exchange for divine power." t="No Oracles" />
<FaithInfo pan="other" otherPan={["scale"]} aoc="Good dragons, leadership, peace" symbol="Silver dragon above pool" animal="None" color="Metallic colors" cow="Absalom, Taldor, Triaxus" nat="dragon" />
<h2 id="faith-apsu-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_apsu deity="Apsu" />
<h2 id="faith-apsu-paladin-code" data-hash-target>Paladin Code</h2>
<p>Paladins of Apsu valiantly follow the dragon god's tenets of holy vigilance against evil. Those following the rigid code of a paladin must sacrifice the sedentary lifestyle of living in a single place in exchange for continuous travel and hardship. The tenets of such paladins include the following maxims.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>I am the talon of Apsu's wrath. I strike where I am needed, but only when evil has been unmasked and there can be no doubt of my enemy's malice.</li>
<li>When my purpose is unclear, I will walk the roads of the world to find a fresh focus. Every road leads to a new beginning.</li>
<li>Nothing is worth sacrificing my life for, except protecting the lives of others. I will retreat when needed, and come back to vex my foes once again.</li>
<li>Mercy is offered, but only once. Should I be betrayed in my moment of kindness, I will not stop until I have put my enemy down.</li>
<li>It is not enough to slay evil and carry on. I will spend the time necessary to help those I've protected to fend for themselves.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-apsu-associated-with-apsu" data-hash-target>Associated with Apsu</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/inspiring_leader">Inspiring Leader</Link></li>
<li><Link to="/trait/scaly_ally">Scaly Ally</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/divine_barrier">Divine Barrier</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/orb_of_the_waybringer">Orb of the Waybringer</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-apsu-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/legacy_of_dragons">Legacy of Dragons pg. 28</Link></p>
<h4 id="faith-apsu-cleric-inquisitor-oracle-warpriest">Cleric, Inquisitor, Oracle, Warpriest</h4>
<ul>
<li><Link to="/spell/apsus_shining_scales">Apsu's Shining Scales</Link> can be prepared as a 3rd-level spell</li>
<li><Link to="/spell/draconic_ally">Draconic Ally</Link> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/tail_strike">Tail Strike</Link> can be prepared as a 4th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-apsu-paladin">Paladin</h4>
<ul>
<li><em>Apsu's Shining Scales</em> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<h2 id="faith-apsu-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 18</Link><br/>According to draconic lore, in the beginning of time there flowed two waters, fresh and salt, which became Apsu and his mate. The couple spawned the dragon-gods who created all the mortal world, but their first child, the destructive <Link to="/faith/dahak">Dahak</Link>, traveled to Hell to revel and rampage, turning it into a place of darkness and ever-burning fire. Dahak then struck out at his siblings, destroying each in turn; the shattered remains of these draconic gods formed the first metallic dragons, who were cast onto the Material Plane as mortals. This enraged the fresh water, who realized that he must take a name so he could descend upon the Material Plane to confront his son. The fresh water then declared the immortal words: "I shall then be Apsu, for I am the first."</p>
<p>Aiding Apsu in his quest against Dahak were the god's metallic dragon children. The ensuing battle eventually saw Dahak laid low, but at a terrible price, for many of the dragons had sustained dire injuries. Just as Apsu prepared to strike the killing blow against his son, Dahak called out to his mother, the great salt sea. Unwilling to see her first son perish, the still-nameless sea offered to heal the battle's brutalized survivors in exchange for their efforts to save Dahak's life. Weakened and suffering, some accepted, exchanging goodness for evil, and battle raged between the metallic and chromatic dragons.</p>
<p>Dahak escaped his father's claws, and though the metallic dragons were poised to pursue, Apsu bade them to save their rage for another day. He then asked his mate why she aided their treacherous son, but she merely named herself [redacted]<sup><InnerLink showBacklink="backlink-faith-apsu-ref-R-1" id="faith-apsu-ref-R-1" data-hash-target to="faith-apsu-R">1</InnerLink></sup>, mother of all - a name that still brings pain to all dragons - and held Apsu responsible for the deaths of her children. She then expelled him from their primordial realm, and Apsu vowed that, one day, he would make his stand against Dahak.</p>
<p>Apsu and Dahak's bitter enmity has since been the source of discord among the dragons of the cosmos. Apsu has accepted the inevitability of a final conflict with his son, choosing, for unknown reasons, the world of Golarion on which to make his last stand. Apsu's avatar is a dragon dwarfing the largest of the great wyrms, a regal and magnificent sight to behold. His silver scales sparkle with a pearlescent glow. When in this form, Apsu guides dragons and mortals alike, preparing all for the day his final battle with Dahak will commence.</p>
<section data-footnotes>
<h3 id="faith-apsu-label">Footnotes</h3>
<ol>
<li id="faith-apsu-R">
<p>All dragons on live in fear of her and refuse to even speak her name. <InnerLink id="backlink-faith-apsu-ref-R-1" data-hash-target to="faith-apsu-ref-R-1" aria-label="Back to reference R-1">↩</InnerLink></p>
</li>
</ol>
</section>
</>};
const _arazni = {hasJL:true,title: "Arazni", jsx: <><div className="jumpList" id="faith-arazni-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-arazni-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-arazni-associated-with-arazni">Associated with Arazni</InnerLink></li><li><InnerLink toTop to="faith-arazni-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Arazni</div><div className="sub">The Harlot Queen</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 316</Link></p>
<Floater format="faithhead" w="Arazni" m="Arazni" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Evil,Nobility,Protection" s="Defense,Leadership" w="Rapier" />
<FaithInfo pan="other" aoc="Command of undeath, lichdom" symbol="Rapier and lotus" animal="Scarab beetle" color="Gray, red" />
<h2 id="faith-arazni-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_arazni deity="Arazni" />
<h2 id="faith-arazni-associated-with-arazni" data-hash-target>Associated with Arazni</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/bloodstone_mirror">Bloodstone Mirror</Link></li>
<li><Link to="/spell/litany_of_the_red_crusader">Litany of the Red Crusader</Link></li>
<li><Link to="/spell/unspoken_name">Unspoken Name</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Weapon<ul>
<li><Link to="/magic-weapon/red_crusaders_quill">Red Crusader's Quill</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_140_eulogy_for_roslars_coffer">Pathfinder #140: Eulogy for Roslar's Coffer pg. 73</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li>Augur Kyton</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li><Link to="/template/fiendish">Fiendish</Link> <Link to="/monster/giant_scarab">Giant Scarab</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_viii">Summon Monster VIII</Link></strong><ul>
<li>Interlocutor Kyton</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-arazni-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_140_eulogy_for_roslars_coffer">Pathfinder #140: Eulogy for Roslar's Coffer pg. 72</Link></p>
<h4 id="faith-arazni-antipaladin">Antipaladin</h4>
<ul>
<li><Link to="/spell/blood_armor">Blood Armor</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/detect_scrying">Detect Scrying</Link> can be prepared as a 3rd-level spell</li>
</ul>
<blockquote>
<h4 id="faith-arazni-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/anticipate_peril">Anticipate Peril</Link> can be prepared as a 1st-level spell</li>
<li><em>Detect Scrying</em> can be prepared as a 4th-level spell</li>
</ul>
<h4 id="faith-arazni-cleric">Cleric</h4>
</blockquote>
<ul>
<li><Link to="/spell/mind_blank">Mind Blank</Link> can be prepared as a 8th-level spell</li>
</ul>
<h2 id="faith-arazni-description" data-hash-target>Description</h2>
<p>Unlike many divinities, Arazni has a single, fixed form and a finite realm on the Material Plane. Due to the transformations Geb wrought upon her corpse, she is bound into the form of a <Link to="/template/lich">lich</Link>. She has become a gaunt and emaciated figure due to the torments she endured from <Link to="/monster/tar_baphon">Tar-Baphon</Link>, the theft of her organs - now the powerful but lost artifacts known as the <Link to="/magic-artifact/bloodstones_of_arazni">bloodstones of Arazni</Link> - and the decay of her flesh. Unlike most liches, she remains ignorant of the nature and location of her phylactery, an intentional strategy to keep her trapped under Geb's control. Despite it all, she maintains a formidable force of will, and few find themselves able to stand their ground when her wrath is kindled. Common rumor tells that Arazni has embraced her role as Geb's Harlot Queen, taking the <Link to="/template/graveknight">graveknights</Link> who stole her body as champions and making an undead harem of the reanimated knights sent to liberate her remains. Interestingly enough, those rumors are spoken most boldly not in Geb, but in Lastwall and in the remnants of the Taldan empire where she was first known as a crusader.</p>
<p>Arazni's realm is the nation of Geb, which she rules as the head of state from the Cinerarium, her great obsidian pyramid-palace in Mechitar. She serves as the face of Geb to the outside world and manages the political administration of the realm with a steady, dispassionate hand; most in the region credit the stability of the nation over the past 800 years to her leadership.</p>
<p>Arazni holds little regard for her worshippers, as she maintains a bitter resentment toward anyone who venerates what she has become. At the same time, she finds a spark of vicarious fulfillment in having followers, and so she tolerates them. She values her privacy above all, however, and any cleric who would use his powers to divine her or her secrets will find himself swiftly and utterly cut off from her power. Likewise, she detests the epithet "Harlot Queen," and use of the appellation is an equally swift path to excommunication; her worshippers instead refer to her as the Red Queen or, especially among those outside of Geb, the Unyielding.</p>
</>};
const _ardad_lili = {hasJL:true,title: "Ardad Lili", jsx: <><div className="jumpList" id="faith-ardad_lili-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ardad_lili-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ardad_lili-associated-with-ardad-lili">Associated with Ardad Lili</InnerLink></li><li><InnerLink toTop to="faith-ardad_lili-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ardad Lili</div><div className="sub">The End of Innocence</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Ardad Lili~Ardad%20Lili" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Charm,Evil,Law,Scalykind" s="Devil (Evil),Devil (Law),Dragon,Love,Lust" w="Dagger" />
<FaithInfo pan="queens" aoc="Seduction, snakes, women" symbol="Wings made of snake tails" animal="Snake" color="Black, green" />
<h2 id="faith-ardad_lili-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ardad_lili deity="Ardad Lili" />
<h2 id="faith-ardad_lili-associated-with-ardad-lili" data-hash-target>Associated with Ardad Lili</h2>
<blockquote>
<h3 id="faith-ardad_lili-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/legacy_of_dragons">Legacy of Dragons pg. 31</Link></p>
<h4 id="faith-ardad_lili-cleric-inquisitor-oracle-warpriest">Cleric, Inquisitor, Oracle, Warpriest</h4>
<ul>
<li><Link to="/spell/tail_strike">Tail Strike</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-ardad_lili-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 22</Link><br/>A being who engenders deliberately coaxed fear and misunderstanding among mortals and mixed admiration and loathing among celestials, Ardad Lili is a plotter, an unparalleled manipulator, and a dark queen of unique ambition. Most mortals think of her as a seducer: a figure of feminine predation who can corrupt victims by her very touch. However, the specter of a lustful serpent-queen is a carefully cultivated, millennia-old campaign of Ardad Lili's aimed at bringing down her former celestial brethren. They never believed that she could become as powerful as she has, and now she shoves their noses in her glorious infamy.</p>
<p>In the time when mortals were young, Ardad Lili was an angel from Nirvana tasked with visiting the Material Plane and inspiring nascent poets, sculptors, and songwriters on behalf of <Link to="/faith/shelyn">Shelyn</Link>, a then-minor deity. As time wore on, Ardad Lili became distinctly aware that many of her earthly assignments harbored feelings of lust toward her angelic form - particularly foolish youths, who clearly thought themselves worthy of her despite the fact that she was immortal and they were not. Ardad Lili grew to hate these smug mortals and soon burned with disgust for all mortals with their pathetic and shallow egos.</p>
<p>Over time, the jaded angel formulated a plan. She continued her work as a muse, but she began coaxing mortals into swearing fealty and their undying souls to her in exchange for what she called a "stainless caress." Usually, the pledge of allegiance came with Ardad Lili giving absolutely nothing in return, as she made long-term promises she never intended to keep, while prayers to her rose into Nirvana in droves. Those mortals who proved too virtuous to make the pledge or who bored her, she simply killed. As Ardad Lili grew in power, she shared her manipulative ways with other disgruntled angels of inspiration, and she plotted to overthrow Nirvana's lords and carve out her own place of absolute rulership in the realm.</p>
<p>Of the four Queens of the Night, Ardad Lili is the least monstrous and most human in appearance. She appears as a beautiful, dark-skinned woman, and she favors the colors green and white. Her only diabolic feature is her wings, which feature long, slithering snake tails instead of feathers. Despite this unsettling cosmetic feature, her wings allow her swift and graceful flight. She prefers to leave the grisly details of battle to her minions (of which she has countless), but if she's forced to fight, her slender ivory-bladed dagger is capable of inflicting unusually painful and deadly wounds. Of course, Ardad Lili prefers to turn would-be enemies into loyal allies via magic or her silver tongue.</p>
</>};
const _areshkagal = {hasJL:true,title: "Areshkagal", jsx: <><div className="jumpList" id="faith-areshkagal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-areshkagal-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-areshkagal-associated-with-areshkagal">Associated with Areshkagal</InnerLink></li><li><InnerLink toTop to="faith-areshkagal-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Areshkagal</div><div className="sub">The Faceless Sphinx</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Areshkagal" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Air,Chaos,Evil,Trickery" s="Deception,Demon (Chaos),Demon (Evil),Thievery,Wind" w="Sickle" />
<FaithInfo pan="demon" aoc="Greed, portals, riddles" symbol="Faceless female pharaoh" animal="Viper" color="Blue, gold" />
<h2 id="faith-areshkagal-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_areshkagal deity="Areshkagal" />
<h2 id="faith-areshkagal-associated-with-areshkagal" data-hash-target>Associated with Areshkagal</h2>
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
<h2 id="faith-areshkagal-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 25</Link><br/>Areshkagal appears as a faceless female sphinx with six legs, blue fur, and pale flesh the color of old ashes. Her wings are draconic and her tail is a hissing viper, from whose mouth she whispers her unfair riddles to those she captures. Rumors hold that her actual face is too hideous for even the Abyss to bear, but that for brief moments she can reveal its true appearance to drive viewers insane, strike them dead, or worse.</p>
<p>Similarities between Areshkagal's form of a faceless sphinx and the appearance of one of the avatars of the Outer God <Link to="/faith/nyarlathotep_faceless_sphinx">Nyarlathotep</Link> have long intrigued scholars, and many have tried to discover whether an actual link exists between the demon lord and the Outer God. To date, no such connection has been discovered, yet scholars have not been dissuaded. The fact that both entities revel in trickery and deception cannot be ignored, and it may well be that Areshkagal, in her former mortal life, knew of or even worshiped Nyarlathotep and chose her form as a demon lord in a deliberate attempt to sow confusion or as an unusual display (for a demon lord) of admiration and reverence to the Outer God. Certainly, the cults of Areshkagal and Nyarlathotep seem to get along well when they meet, and trades of secret magical rites or strange rituals between the two are not unheard of. Their cults have always taken care to avoid claiming territory known to belong to the other - though whether this is out of mutual respect or unwillingness to tolerate each other's presence and influence is unclear.</p>
</>};
const _arlachramas = {hasJL:true,title: "Arlachramas", jsx: <><div className="jumpList" id="faith-arlachramas-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-arlachramas-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-arlachramas-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Arlachramas</div><div className="sub">The Silent Breath</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Arlachramas" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Community,Death,Evil,Strength" s="Daemon,Murder,Resolve,Undead" w="Warhammer" />
<FaithInfo pan="daemon" aoc="Dehumanization, disposal, euthanasia" symbol="Bloody empty cradle" animal="None" color="Blue, pink" />
<h2 id="faith-arlachramas-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_arlachramas deity="Arlachramas" />
<h2 id="faith-arlachramas-description" data-hash-target>Description</h2>
<p>Arlachramas, the Silent Breath, rules a domain surrounded by the River Styx. She takes the form of a humanoid composed of slowly condensing and evaporating blood and acid.</p>
</>};
const _aroden = {hasJL:true,title: "Aroden", jsx: <><div className="jumpList" id="faith-aroden-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aroden-associated-with-aroden">Associated with Aroden</InnerLink></li><li><InnerLink toTop to="faith-aroden-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Aroden</div><div className="sub">The Last Azlanti</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_100_a_song_of_silver">Pathfinder #100: A Song of Silver pg. 70</Link></p>
<Floater format="faithhead" w="Aroden" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Male" d="Community,Glory,Knowledge,Law,Protection" w="Longsword" />
<FaithInfo pan="dead" aoc="Humanity, innovation, history, culture, and fulfillment of destiny" symbol="An unblinking divine eye balanced between earth and the heavens" cow="Absalom, Cheliax, Taldor, Sargava, Molthune, Nirmathas, Lastwall, Varisia" nat="Azlanti" />
<h2 id="faith-aroden-associated-with-aroden" data-hash-target>Associated with Aroden</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/devotee_of_a_dead_god">Devotee of a Dead God</Link></li>
<li><Link to="/trait/faithful_arodenite">Faithful Arodenite</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Set<ul>
<li><Link to="/magic-set/arodens_array">Aroden's Array</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-aroden-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_100_a_song_of_silver">Pathfinder #100: A Song of Silver pg. 69</Link><br/>Twelve centuries after helping to create the nation of Taldor as a symbol of human ambition, Aroden achieved realization as the prophesied Last Azlanti by raising the Starstone from the depths of the Inner Sea. A single touch pulled Aroden into the alien artifact, wherein he experienced a series of phantasmagoric scenes that presented lethal martial trials and exhausting moral quandaries that challenged Aroden's physical, mental, and spiritual limits more than any of the arduous experiences he had survived thus far. Aroden emerged from this experience a living god, and upon the enormous island he had dredged up with the Starstone he founded the city of Absalom: a shining beacon to attract the greatest artists, poets, architects, and mystics from all of humanity's young kingdoms. At long last, Aroden's devoted followers were rewarded with fantastic abilities derived from the god's newfound divinity, and his cause became a full-fledged religion.</p>
<p>Some two thousand years later, Aroden was so far removed from the day-to-day events of the world that he chose not to intervene when Tar-Baphon returned as the undead <Link to="/monster/the_whispering_tyrant">Whispering Tyrant</Link>. Instead, he left the matter to his divine herald <Link to="/faith/arazni">Arazni</Link>, patroness of the Knights of Ozem, with disastrous results. By the time the mortal leader of the knights, <Link to="/faith/iomedae">Iomedae</Link>, took the Test of the Starstone and replaced Arazni as Aroden's herald, many of Aroden's faithful began to doubt that he would ever again walk upon Golarion in person. If the Whispering Tyrant could not draw Aroden back from his seclusion in the Great Beyond, what could?</p>
<p>Early in the Age of Enthronement's fifth millennium, Cheliax broke free from the increasingly decadent Taldor, taking the center of Aroden's faith with it. Chelish fanatics turned with increasing zeal to the ancient Starfall Doctrine, identifying the capital city of Westcrown as the likeliest place for Aroden's return to usher in the prophesied Age of Glory, which was to begin in 4606 AR. When Aroden returned to personally drive the demon lord Deskari into the Lake of Mists and Veils in 4433 AR, the zealots' conviction took on an air of inevitability, and Aroden's faith spread throughout the new empire, eclipsing every other human religion. When the appointed hour arrived, the Chelish emperor stood beside Aroden's patriarch at the heart of Westcrown, eager to greet their patron and celebrate his return and the birth of a new Age of Glory.</p>
<p>Instead, the skies darkened with violent storms that lasted weeks, plunging the whole world into tumult and throwing Cheliax into open revolution. By the time devil-worshipers finally quelled the fighting and took control of the empire, Aroden was well and truly slain, his clergy left powerless and confused. Even prophecy itself - the force that had defined Aroden's life and spurred his personal accomplishments and ambitions - no longer functioned as once it had. The future of humanity was again completely unknown, and the world found itself thrown into the uncertainty of the Age of Lost Omens.</p>
</>};
const _aroggus = {hasJL:true,title: "Aroggus", jsx: <><div className="jumpList" id="faith-aroggus-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-aroggus-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-aroggus-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Aroggus</div><div className="sub">The Abbey Maker</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 120</Link></p>
<Floater format="faithhead" w="Aroggus" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Law,Protection,Trickery" s="Deception,Defense,Fear,Tyranny" w="Warhammer" />
<FaithInfo pan="kyton" aoc="Possibility, revenge, sanctuary" />
<h2 id="faith-aroggus-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_aroggus deity="Aroggus" />
<h2 id="faith-aroggus-description" data-hash-target>Description</h2>
<p>Following <Link to="/faith/geryon">Geryon's</Link> betrayal, Aroggus was one of the elder kytons who led his people from Hell into the darkness of the Plane of Shadow. There he raised the Abbey of Nevers, a half-physical kaleidoscope of impossibilities where the kytons could hide forever if necessary. In the ages since, the Abbey Maker has become one with his refuge, indulging his victims, his followers, and himself in inescapable delusions of retribution, ever perfecting the one true revenge.</p>
</>};
const _arqueros = {hasJL:true,title: "Arqueros", jsx: <><div className="jumpList" id="faith-arqueros-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-arqueros-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-arqueros-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-arqueros-associated-with-arqueros">Associated with Arqueros</InnerLink></li><li><InnerLink toTop to="faith-arqueros-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Arqueros</div><div className="sub">The Golden Bulwark</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Arqueros" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Good,Law,Protection,War" s="Archon (Good),Archon (Law),Cooperation,Defense,Fortifications,Tactics" w="Longspear" />
<FaithInfo pan="empyreal" aoc="Bodyguards, protection, watchfulness" symbol="Gauntlet and briars" animal="Golden eagle" color="Gold, purple" />
<h2 id="faith-arqueros-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_arqueros deity="Arqueros" />
<h2 id="faith-arqueros-paladin-code" data-hash-target>Paladin Code</h2>
<p>The paladins of Arqueros are defense-oriented generals and bodyguards of virtuous public figures and honorable clients. Their tenets include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>I will never abandon an innocent in need of protection.</li>
<li>The role of guardian is a sacred one. I will never neglect my duties when I agree to guard or protect others, even if they seem unworthy of my protection.</li>
<li>A guardian is only as effective as his weapons and armor. I will maintain mine in peak condition at all times, repairing and cleaning them as consistently as possible without neglecting my charge.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-arqueros-associated-with-arqueros" data-hash-target>Associated with Arqueros</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
<li><Link to="/trait/eye_of_arqueros">Eye of Arqueros</Link></li>
<li><Link to="/trait/living_bulwark">Living Bulwark</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-arqueros-description" data-hash-target>Description</h2>
<p>Arqueros protects his charges against corruption and evil, providing a testament to what the stalwart can accomplish. He stands 12 feet tall, and even while completely stationary (as he often is while at rest) he is a spectacle to behold; clad in gleaming golden armor, one gauntleted hand always gripping a diamond-bladed longspear, the Golden Bulwark is a continual inspiration to the shield archons who serve him. The ground trembles where Arqueros treads and legend tells that not even <Link to="/faith/baphomet">Baphomet's</Link> charge could move the mighty empyreal lord.</p>
<p>Many seek the protection of the Golden Bulwark, but only a chosen few earn his measured attention. It's not always clear why the Golden Bulwark takes on a particular charge, but when he does, he protects this chosen individual with all the power at his disposal, sending legions of his celestial minions to the aid of those who cannot stand for themselves. Only rarely does Arqueros himself appear to protect these chosen devotees; his sacred duty prevents him from leaving the Prime Vallation among the lowest slopes of Heaven except under the direst of circumstances. Bodyguards, guards, and children's guardians - as well as soldiers and civic leaders during a time of war - frequently pay homage to Arqueros.</p>
</>};
const _arshea = {hasJL:true,title: "Arshea", jsx: <><div className="jumpList" id="faith-arshea-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-arshea-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-arshea-associated-with-arshea">Associated with Arshea</InnerLink></li><li><InnerLink toTop to="faith-arshea-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Arshea</div><div className="sub">Spirit of Abandon</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Arshea" m="Arshea" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Charm,Good,Liberation,Strength" s="Agathion,Freedom,Love,Lust,Self-Realization (Liberation)&#42;,Self-Realization (Strength)›&#42;" i="Seduction" w="light_&gt;Flail" />
<FaithInfo pan="empyreal" aoc="Freedom, physical beauty, sexuality" symbol="Figure with colorful sashes" animal="Swan" color="Purple, white" />
<h2 id="faith-arshea-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_arshea deity="Arshea" />
<h2 id="faith-arshea-associated-with-arshea" data-hash-target>Associated with Arshea</h2>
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
<h2 id="faith-arshea-description" data-hash-target>Description</h2>
<p>Arshea inspires passion and comforts the repressed, and perhaps no empyreal lord is rendered in art as often as the Spirit of Abandon.</p>
<p>Arshea's form suggests the best traits of both the masculine and the feminine. The empyreal lord's lithe body is physically ideal with a flawless combination of lean muscles and soft curves. The Spirit of Abandon's face is a study in perfection, and some claim that those who look directly on the being's countenance can never be satisfied with mortal beauty again. Gossamer clothes constantly swirl around Arshea's form, alternately hiding and revealing the empyreal lord's androgynous form, and Arshea's gray and blue wings flutter gracefully as though part of an eternal dance.</p>
</>};
const _ashava = {hasJL:true,title: "Ashava", jsx: <><div className="jumpList" id="faith-ashava-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ashava-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ashava-associated-with-ashava">Associated with Ashava</InnerLink></li><li><InnerLink toTop to="faith-ashava-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ashava</div><div className="sub">True Spark</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Ashava" m="Ashava" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Darkness,Good,Repose" s="Ancestors,Azata (Chaos),Azata (Good),Moon,Revelry" w="Bladed scarf" />
<FaithInfo pan="empyreal" aoc="Dancers, lonely spirits, moonlight" symbol="Dancing woman and moon" animal="Wolf" color="Midnight blue, silver" />
<h2 id="faith-ashava-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ashava deity="Ashava" />
<h2 id="faith-ashava-associated-with-ashava" data-hash-target>Associated with Ashava</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Class<ul>
<li><Link to="/pclass/ashavic_dancer">Ashavic Dancer</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/empyreal_focus">Empyreal Focus</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/ghost_whisperer">Ghost Whisperer</Link></li>
<li><Link to="/feat/heroic_interposition">Heroic Interposition</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/alluring_light">Alluring Light</Link></li>
<li><Link to="/spell/moonrise_arrow">Moonrise Arrow</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Weapon<ul>
<li><Link to="/magic-weapon/channelers_scarf">Channeler's Scarf</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_134_it_came_from_hollow_mountain">Pathfinder #134: It Came from Hollow Mountain pg. 73</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/template/celestial">Celestial</Link> <Link to="/monster/pegasus">Pegasus</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/lunar_naga">Lunar Naga</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-ashava-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_134_it_came_from_hollow_mountain">Pathfinder #134: It Came from Hollow Mountain pg. 72</Link></p>
<h4 id="faith-ashava-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/dancing_lights">Dancing Lights</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/flare_burst">Flare Burst</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/wandering_star_motes">Wandering Star Motes</Link> can be prepared as a 4th-level spell</li>
</ul>
<h2 id="faith-ashava-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 8</Link><br/>Legend tells that benevolent marsh lights, used for guiding lost travelers to safety, danced in Elysium for countless millennia before one night coalescing into the graceful form of Ashava. Now the empyreal lord known as the True Spark dances in dangerous wilderness and lonely graveyards alike, leading lost spirits home.</p>
<p>Ashava's every motion is light and unfettered; she moves like the wild wind across the plains. She stands 7 feet tall, and her olive skin holds a perpetual flush, as if she has been dancing outdoors for some time. Ashava's form is always obscured by shadows in the light; her features only shine clearly beneath the luminous moon. She wears a gown woven of starlight, and a wreath of colorful moss encircles her dark brow.</p>
<p>When individuals die violently or unexpectedly, their spirits can become lost. Lonely ghosts and confused spectres become hypnotized by Ashava's dance and follow her as she leads them to their peaceful graves. Those who watch over dangerous areas where travelers can lose their way pray to Ashava for the safety of their guests.</p>
<p>Ashava despises <Link to="/monster/will_o_wisp">will-o'-wisps</Link> and goes out of her way to destroy the foul creatures. When not guiding spirits, Ashava lives in the moonlight of the Sparkling Fens on Elysium, at the base of the Mountain of Lingering Soulsong.</p>
</>};
const _ashukharma = {hasJL:true,title: "Ashukharma", jsx: <><div className="jumpList" id="faith-ashukharma-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ashukharma-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ashukharma</div><div className="sub">The Divine Divide</div></div>
<p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 42</Link></p>
<Floater format="faithhead" w="Ashukharma" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Chaos,Earth,Protection,Strength" s="Caves,Defense,Entropy,Resolve" w="Greatsword" />
<FaithInfo pan="other" aoc="Canyons, cliffs, gorges, and ravines" symbol="A deep, jagged gorge in dry earth" animal="Goat" cow="Radripal" nat="Vudra" />
<h2 id="faith-ashukharma-description" data-hash-target>Description</h2>
<p>Ashukharma is the goddess of canyons, gorges, and ravines, and is often seen as a divisive force - her canyons hinder travel, form boundaries between nations, and pose serious threats to those who attempt to navigate their steep sides. At the same time, she's also a protector, for those same ravines can be used as natural defenses against enemies and dangerous beasts. Ashukharma's worshipers venerate both of the goddess's aspects, recognizing that they are not opposed, nor even two sides of the same coin, but simply the same principle used in different ways.</p>
<p>The Azvadeva Pujila tells of Ashukharma's battles with her former lover Dinehdal, god of mountain peaks. Spurned when he chose the trio of goddesses known as the Cloud Sisters over her, Ashukharma vowed to travel as far from Dinehdal as possible. Thus she walked the earth as a mortal, leaving a trail of crevasses in her wake, marring the very mountains atop which Dinehdal found his solace. When Ashukharma reached the bank of the mighty Matra River, she found the waterway's patron, <Link to="/faith/matravash">Matravash</Link>, beset by <Link to="/faith/gavidya">Gavidya</Link> the Numberless, an asura rana who took the form of a seemingly endless host of foul creatures. Overwhelmed by Gavidya's power, Matravash pled for aid from Ashukharma. The Divine Divide assented and formed steep walls around Matravash to protect her. Together the goddesses drove the asura rana back into Hell. In so doing, Ashukharma found the wounds on her heart healed, and she took the river as her new lover, thanking Matravash for showing her that Dinehdal's betrayal did not mean the end of love.</p>
<p>Scorned lovers, or those who feel a rift forming between themselves and friends or family, also commonly pray to the Divine Divide, in the hopes that they can safely weather the dangerous emotional terrain through which their life path leads them. Members of Matravash's cult also hold Ashukharma in particular reverence, even along the long stretches of the river that do not flow through a canyon. Prayers to Ashukharma often involve contemplation on the palms of the hand, as followers believe that the creases and lines therein hold signs from the goddess - miniature canyons formed through the toil of daily life yet capable of serving those who know how to read their meaning.</p>
</>};
const _asmodeus = {hasJL:true,title: "Asmodeus", jsx: <><div className="jumpList" id="faith-asmodeus-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-asmodeus-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-asmodeus-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-asmodeus-divine-fighting-technique">Divine Fighting Technique</InnerLink></li><li><InnerLink toTop to="faith-asmodeus-associated-with-asmodeus">Associated with Asmodeus</InnerLink></li><li><InnerLink toTop to="faith-asmodeus-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Asmodeus</div><div className="sub">Prince of Darkness</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 20</Link></p>
<Floater format="faithhead" w="Asmodeus" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Fire,Law,Magic,Trickery" s="Arcane,Ash,Corruption,Deception,Devil (Evil),Devil (Law),Divine,Greed,Legislation (Law),Rites&#42;,Smoke,Sovereignty" i="Damnation,Heresy,Imprisonment,Persistence,Politics,Sin,Torture" w="light_&gt;Mace" />
<FaithInfo pan="core" otherPan={["devil","kobold","godclaw"]} aoc="Contracts, pride, slavery, tyranny" realm="Nessus, Hell" ally={["Abadar"]} enemy={["Cayden Cailean","Iomedae","Irori","Lamashtu","Rovagug","Sarenrae","Shelyn"]} minions={<><Link to="/monster/cerberi">cerberi</Link>, <Link to="/subtype/devil">devils</Link> (including <Link to="/family/archdevil">archdevils</Link>), <Link to="/monster/hell_hound">hell hounds</Link></>} herald={<><Link to="/monster/basileus">Basileus</Link> (a corrupted, angel-like creature)</>} temple="cathedrals, libraries" days="none (but many worshipers celebrate on holidays sacred to good deities in ways intended to blaspheme)" symbol="Red pentagram" animal="Serpent" color="Black, red" cow="Cheliax, Isger, Nidal" nat="devil" />
<h2 id="faith-asmodeus-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_asmodeus deity="Asmodeus" />
<h2 id="faith-asmodeus-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 74</Link><br/>Asmodeus grants the service of a <Link to="/family/devil">devil</Link> to aid in a specific task (which can last no longer than 9 nights). The type of devil is generally one whose CR is equal to the character's level (or in the case of an NPC, the character's CR).</p>
</blockquote>
<h2 id="faith-asmodeus-divine-fighting-technique" data-hash-target><Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link></h2>
<blockquote>
<h3 id="faith-asmodeus-asmodeuss-mandate">Asmodeus's Mandate</h3>
<p><strong>Sources</strong> <Link to="/source/divine_anthology">Divine Anthology</Link></p>
<p>Although soldiers and mercenaries alike in Cheliax claim that the martial techniques detailed within Wrath and Punishment, the most well-known fighting manual of the Church of Asmodeus, are as old as time itself, martial experts across the Inner Sea region note that Wrath and Punishment is less than 3 decades old. Of course, few in Cheliax dare to publicly make such claims. Outside of Cheliax, copies of Wrath and Punishment tend to be found in <Link to="/rule/hellknights">Hellknight</Link> enclaves.</p>
<p><strong>Initial Benefit:</strong> Whenever you threaten a critical hit with a light mace or heavy mace on a foe, that foe becomes <Link to="/misc/sickened">sickened</Link> for 1 round. If you confirm the critical hit, the sickened effect lasts for 2 rounds. The duration of the sickened effect doesn't stack with multiple critical threats.</p>
<p><strong>Advanced Prerequisite:</strong> Intelligence 13, <Link to="/feat/combat_expertise">Combat Expertise</Link>, <Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link>, <Link to="/feat/improved_feint">Improved Feint</Link>, either Base Attack Bonus +10 or 10 ranks in <Link to="/skill/bluff">Bluff</Link>.</p>
<p><strong>Advanced Benefit:</strong> An opponent that you hit with a light mace or heavy mace who is denied his Dexterity bonus to AC is also hindered by the attack. You can attempt a <Link to="/rule/dirty_trick">dirty trick</Link> combat maneuver check as a swift action that doesn't provoke an attack of opportunity immediately after damage from the attack is resolved.</p>
</blockquote>
<h2 id="faith-asmodeus-associated-with-asmodeus" data-hash-target>Associated with Asmodeus</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Bard<ul>
<li><Link to="/arc-bard/demagogue">Demagogue</Link></li>
</ul>
</li>
<li>Inquisitor<ul>
<li><Link to="/arc-inquisitor/infiltrator">Infiltrator</Link></li>
</ul>
</li>
<li>Monk<ul>
<li><Link to="/arc-monk/hamatulatsu_master">Hamatulatsu Master</Link></li>
<li><Link to="/arc-monk/hungry_ghost_monk">Hungry Ghost Monk</Link></li>
</ul>
</li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/contract_master">Contract Master</Link></li>
<li><Link to="/trait/demon_hunter">Demon Hunter</Link></li>
<li><Link to="/trait/fiendish_confidence">Fiendish Confidence</Link></li>
<li><Link to="/trait/liars_tongue">Liar's Tongue</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/conversion_channel">Conversion Channel</Link></li>
<li><Link to="/feat/devilish_pride">Devilish Pride</Link></li>
<li><Link to="/feat/diabolical_negotiator">Diabolical Negotiator</Link></li>
<li><Link to="/feat/hamatulatsu">Hamatulatsu</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/beguiling_gift">Beguiling Gift</Link></li>
<li><Link to="/spell/burning_gaze">Burning Gaze</Link></li>
<li><Link to="/spell/infernal_healing">Infernal Healing</Link></li>
<li><Link to="/spell/infernal_healing_greater">Infernal Healing, Greater</Link></li>
<li><Link to="/spell/planar_binding">Planar Binding</Link></li>
<li><Link to="/spell/shared_sacrifice">Shared Sacrifice</Link></li>
<li><Link to="/spell/spellcasting_contract">Spellcasting Contract</Link></li>
<li><Link to="/spell/spellcasting_contract_greater">Spellcasting Contract, Greater</Link></li>
<li><Link to="/spell/spellcasting_contract_lesser">Spellcasting Contract, Lesser</Link></li>
<li><Link to="/spell/vision_of_hell">Vision of Hell</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Altar<ul>
<li><Link to="/magic-altar/altar_of_asmodeus">Altar of Asmodeus</Link></li>
</ul>
</li>
<li>Armor<ul>
<li><Link to="/magic-armor/half_plate_of_the_dark_prince">Half-Plate of the Dark Prince</Link></li>
</ul>
</li>
<li>Ring<ul>
<li><Link to="/magic-ring/profane_seal_signet">Profane Seal Signet</Link></li>
</ul>
</li>
<li>Weapon<ul>
<li><Link to="/magic-weapon/hells_eye">Hell's Eye</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/barbed_pentacle_of_asmodeus">Barbed Pentacle of Asmodeus</Link></li>
<li><Link to="/magic-wondrous/circlet_of_persuasion">Circlet of Persuasion</Link></li>
<li><Link to="/magic-wondrous/diabolical_masquerade_mask">Diabolical Masquerade Mask</Link></li>
<li><Link to="/magic-wondrous/infernal_cord">Infernal Cord (Greater)</Link></li>
<li><Link to="/magic-wondrous/hamatulatsu_robe">Hamatulatsu Robe</Link></li>
<li><Link to="/magic-wondrous/infernal_cord">Infernal Cord (Normal)</Link></li>
<li><Link to="/magic-wondrous/pentacle_token">Pentacle Token</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/accomplice_devil">Accomplice Devil (Hesperian)</Link></li>
<li><Link to="/monster/basileus">Basileus</Link> (Herald)›</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_29_mother_of_flies">Pathfinder #29: Mother of Flies pg. 67</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_ii">Summon Monster II</Link></strong><ul>
<li><Link to="/monster/hell_hound">Hell Hound</Link> - LE</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/monster/cerberi">Cerberi</Link> - LE</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/bearded_devil">Bearded Devil</Link> - LE</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-asmodeus-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 27</Link></p>
<h4 id="faith-asmodeus-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/geas_lesser">Geas, Lesser</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/geas_quest">Geas/Quest</Link> can be prepared as a 5th-level spell [variant, allows a Will saving throw]</li>
</ul>
<h2 id="faith-asmodeus-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 26</Link><br/>Asmodeus reigns as the unquestioned lord of Hell, the emperor and god of the damned. He is the most powerful entity to reside within the infernal realm, and even the other deities who make their home within the Pit do so at the Prince of Darkness's leave. All of Hell is his fortress, each layer serving as a nefarious rampart between Nessus, his sinister keep, and a multiverse that screams in want of order. He is the most dreaded enemy to the freedom and spirit of the multiverse's mortal inhabitants, yet the surest route to a grim but eternal peace.</p>
<p>Asmodeus can take any form he chooses, yet in the depictions of his faith and visions of his worshipers, he appears as a tall, muscular man with red skin, dark hair, short black horns, arrogant features, and hoofed feet. Whether this is the Archfiend's true form or merely a guise he adopts so his mortal servants can conceive of him, none can say. Some legends tell that he has another form - one that bears a great, endlessly bleeding wound he received during his final battle with his brother Ihys - but if any souls have ever witnessed this shape, they have never been allowed to leave Nessus. He is rarely seen without his symbol of rule, the Archstar, an artifact forged before the diabolic Exodus from Heaven that bears his symbol and often takes the form of a burning ruby mace, rod, or staff.</p>
<p>Asmodeus is beyond arrogant, beyond confident, and beyond patient. He knows that, eventually, the tide of the multiverse will turn, the young deities that hold such appeal to the souls of the mortal world will perish or move on, and moralities will shift, elevating him to a place of righteousness. So it was, and so it will be once more. He is known for his devastating bouts of wrath, yet his ire is but a tool to inspire fear, for few events in the last millennia have truly enraged him. None know the face of the Prince of Darkness's true fury - his disciplined facade being impenetrable - but those who cross him come to know suffering in their lives and beyond like nothing imaginable.</p>
</>};
const _atlach_nacha = {hasJL:true,title: "Atlach-Nacha", jsx: <><div className="jumpList" id="faith-atlach_nacha-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-atlach_nacha-associated-with-atlach-nacha">Associated with Atlach-Nacha</InnerLink></li><li><InnerLink toTop to="faith-atlach_nacha-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Atlach-Nacha</div><div className="sub">The Void Weaver</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 64</Link></p>
<Floater format="faithhead" w="Atlach-Nacha" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Artifice,Evil,Madness,Void" s="Construct,Isolation,Nightmare,Toil" w="Net" />
<FaithInfo pan="old" aoc="Construction, futility, spiders" symbol="Spider perched at the center of a web" />
<h2 id="faith-atlach_nacha-associated-with-atlach-nacha" data-hash-target>Associated with Atlach-Nacha</h2>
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
<h2 id="faith-atlach_nacha-description" data-hash-target>Description</h2>
<p>The Spider God Atlach-Nacha is of an indeterminate gender - in some tales, he is portrayed as male, but in others she is female. In truth, constructs as prosaic as gender are but afterthoughts to Atlach-Nacha. Dwelling in a vast underground cavern large enough to swallow entire nations, Atlach-Nacha weaves an impossibly complex web to span the gulf. Texts claim that on the day its vast bridge finally connects all sides of this complex canyon, a new age of madness will be unleashed, while others purport that Atlach-Nacha's web-bridges are to be used by the Outer God Abhoth to surge out of its deep cavern rather than sending forth only its spawn.</p>
<p>Those who venerate Atlach-Nacha see the divine in the spider's form. Many of its worshipers are arachnid creatures, such as <Link to="/monster/drider">driders</Link>, <Link to="/monster/ettercap">ettercaps</Link>, and <Link to="/monster/jorogumo">jorogumos</Link>. These latter beings have been known to take the name of Atlach-Nacha themselves when they invade human societies, although their goal in appropriating the god's name is unclear.</p>
<p>Atlach-Nacha appears as a huge black-and-red spider with a body the size of an elephant and long, spindly legs. Its face is vaguely humanoid, with hair-rimmed eyes, but in certain obscure sources it has also been depicted as having multiple arms and a woman's head and torso. Many of the spiders of Leng venerate it as their mother, and doubtless the tunnels below Leng eventually connect to Atlach-Nacha's web-strewn canyon lair.</p>
</>};
export default {not_found:_not_found,abadar:_abadar,abhoth:_abhoth,abraxas:_abraxas,acavna:_acavna,achaekek:_achaekek,aegirran:_aegirran,aerekostes:_aerekostes,aesdurath:_aesdurath,aesocar:_aesocar,ah_pook:_ah_pook,ahriman:_ahriman,ajids:_ajids,aksha:_aksha,akuma:_akuma,alazhra:_alazhra,aldinach:_aldinach,alichino:_alichino,alocer:_alocer,alseta:_alseta,amaznen:_amaznen,ananshea:_ananshea,andak:_andak,andirifkhu:_andirifkhu,andoletta:_andoletta,angazhan:_angazhan,angradd:_angradd,anogetz:_anogetz,anubis:_anubis,apep:_apep,apollyon:_apollyon,apsu:_apsu,arazni:_arazni,ardad_lili:_ardad_lili,areshkagal:_areshkagal,arlachramas:_arlachramas,aroden:_aroden,aroggus:_aroggus,arqueros:_arqueros,arshea:_arshea,ashava:_ashava,ashukharma:_ashukharma,asmodeus:_asmodeus,atlach_nacha:_atlach_nacha}