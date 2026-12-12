import {IonAccordionGroup,IonAccordion,IonItem,IonLabel} from '@ionic/react';
import Link from '../../components/Link';
import InnerLink from '../../components/InnerLink';
import Tabular from '../../components/Tabular';
import Floater from '../../components/Floater';
import FaithInfo from '../../components/FaithInfo';
import Obedience_jezelda from '../../components/obediences/jezelda';
import Obedience_jiraviddain from '../../components/obediences/jiraviddain';
import Obedience_jubilex from '../../components/obediences/jubilex';
import Obedience_jyotah from '../../components/obediences/jyotah';
import Obedience_kabriri from '../../components/obediences/kabriri';
import Obedience_kaikyton from '../../components/obediences/kaikyton';
import Obedience_kalma from '../../components/obediences/kalma';
import Obedience_kazutal from '../../components/obediences/kazutal';
import Obedience_kerkamoth from '../../components/obediences/kerkamoth';
import Obedience_ketephys from '../../components/obediences/ketephys';
import Obedience_korada from '../../components/obediences/korada';
import Obedience_kostchtchie from '../../components/obediences/kostchtchie';
import Obedience_kroakoth from '../../components/obediences/kroakoth';
import Obedience_kunkarna from '../../components/obediences/kunkarna';
import Obedience_kurgess from '../../components/obediences/kurgess';
import Obedience_laivatiniel from '../../components/obediences/laivatiniel';
import Obedience_lalaci from '../../components/obediences/lalaci';
import Obedience_lamashtu from '../../components/obediences/lamashtu';
import Obedience_libicocco from '../../components/obediences/libicocco';
import Obedience_llamolaek from '../../components/obediences/llamolaek';
import Obedience_lorcan from '../../components/obediences/lorcan';
import Obedience_lorthact from '../../components/obediences/lorthact';
import Obedience_losarkur from '../../components/obediences/losarkur';
import Obedience_lymnieris from '../../components/obediences/lymnieris';
import Obedience_maeha from '../../components/obediences/maeha';
import Obedience_magdh from '../../components/obediences/magdh';
import Obedience_magrim from '../../components/obediences/magrim';
import Obedience_mahathallah from '../../components/obediences/mahathallah';
import Obedience_malacoda from '../../components/obediences/malacoda';
import Obedience_malthus from '../../components/obediences/malthus';
import Obedience_mammon from '../../components/obediences/mammon';
import Obedience_mazmezz from '../../components/obediences/mazmezz';
import Obedience_menxyr from '../../components/obediences/menxyr';
const _jezelda = {hasJL:true,title: "Jezelda", jsx: <><div className="jumpList" id="faith-jezelda-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jezelda-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jezelda-associated-with-jezelda">Associated with Jezelda</InnerLink></li><li><InnerLink toTop to="faith-jezelda-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jezelda</div><div className="sub">Mistress of the Hungry Moon</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Jezelda" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Animal,Chaos,Evil,Trickery" s="Deception,Demon (Chaos),Demon (Evil),Fur,Moon" w="Scimitar" />
<FaithInfo pan="demon" aoc="Desolation, the moon, werewolves" symbol="Full moon above moor" animal="Wolf" color="Black, silver" />
<h2 id="faith-jezelda-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jezelda deity="Jezelda" />
<h2 id="faith-jezelda-associated-with-jezelda" data-hash-target>Associated with Jezelda</h2>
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
<h2 id="faith-jezelda-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 58</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 14</Link><br/>In certain rural areas, particularly in the region of Darkmoon Vale or within the gloomy woodlands of Lozeri in northern Ustalav, the howls of wolves carry an additional implied threat when they echo across the land on nights of the full moon. Here, stories of werewolves and their bloody predations on rural folk are facts of life.</p>
<p>The original source of lycanthropy has long fascinated scholars and philosophers, for it is an affliction that has plagued civilization from the very beginning. Many religious texts point to a woman named Jezelda as the first to spread lycanthropy among the mortals of the world, but strangely, the texts of Jezelda's own worshipers do not support this claim; instead they remain strangely silent upon her history, as if it held a secret the world is not yet meant to know. That Jezelda was once a mortal woman seems apparent enough, and that she suffered lycanthropy seems logical, but her worshipers are noncommittal when asked about her origins. That she exists to be worshiped is enough for the faithful of the Mistress of the Hungry Moon.</p>
<p>Jezelda is a shapechanger and the patron of werewolves. She can appear as a beautiful and dark-haired Varisian woman, a feral and slavering wolf with huge fangs and yellow eyes, or her favored form - an emaciated amalgamation of the two. Regardless of the form she adopts, she always bears a pair of demonic horns atop her head. Despite her association with werewolves and the moon, Jezelda is not a deity of lycanthropy itself. Indeed, she despises non-werewolf lycanthropes and charges her worshipers with seeking out these "heretics" for particularly grisly sacrifices in which all manner of silvered torture implements worshipers use with horrifying creativity. Good-aligned lycanthropes in particular provoke Jezelda's ire, and sacrificing them almost always curries her favor.</p>
</>};
const _jiraviddain = {hasJL:true,title: "Jiraviddain", jsx: <><div className="jumpList" id="faith-jiraviddain-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jiraviddain-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jiraviddain-associated-with-jiraviddain">Associated with Jiraviddain</InnerLink></li><li><InnerLink toTop to="faith-jiraviddain-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jiraviddain</div><div className="sub">Duke of Fissures</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Jiraviddain" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Community,Evil,Healing,Law" s="Devil (Evil),Devil (Law),Family,Home,Restoration" w="Sap" />
<FaithInfo pan="dukes" aoc="Debility, dependence, frailty" symbol="Crumbling fissure" animal="Mule" color="Black, brown" />
<h2 id="faith-jiraviddain-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jiraviddain deity="Jiraviddain" />
<h2 id="faith-jiraviddain-associated-with-jiraviddain" data-hash-target>Associated with Jiraviddain</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-jiraviddain-description" data-hash-target>Description</h2>
<p>A hideous fiend whose body consists of rotting meat, the Duke of Fissures is an unfailing sycophant of <Link to="/faith/baalzebul">Baalzebul</Link>.</p>
</>};
const _jubilex = {hasJL:true,title: "Jubilex", jsx: <><div className="jumpList" id="faith-jubilex-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jubilex-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jubilex-associated-with-jubilex">Associated with Jubilex</InnerLink></li><li><InnerLink toTop to="faith-jubilex-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jubilex</div><div className="sub">The Faceless Lord</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Jubilex" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Destruction,Evil,Water" s="Catastrophe,Demon (Chaos),Demon (Evil),Flotsam,Rage" w="Heavy mace" />
<FaithInfo pan="demon" aoc="Ooze, poison, sloth" symbol="Melting red eye" animal="None" color="Green, red" />
<h2 id="faith-jubilex-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jubilex deity="Jubilex" />
<h2 id="faith-jubilex-associated-with-jubilex" data-hash-target>Associated with Jubilex</h2>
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
<h2 id="faith-jubilex-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 61</Link><br/>Of the demon lords whose influence can be felt on Golarion, Jubilex may be the one least concerned with maintaining a cult. His favored <Link to="/monster/omox">omox</Link> demon minions do more to spread his cults than he does - in fact, it's debatable whether Jubilex even realizes he has worshipers. Only among the drow is his faith particularly pervasive; they regard him as a patron of poison and toxins and often consider him a competitor to <Link to="/faith/haagenti">Haagenti</Link>. However, even those who worship him tend to think of him not as an entity to be venerated so much as a source of power to be tapped. Yet despite the Faceless Lord's lack of interest in his faithful, he enjoys absorbing the bodies of unwilling mortals from the Material Plane into his protoplasmic bulk, and never turns away any of the sacrifices his worshipers render unto him.</p>
<p>Jubilex appears as a shapeless, green mass of ooze marbled with dark ribbons of tar and hundreds of glaring red eyes the size of a man's head. In combat, he can lash out with several acidic and poisonous tentacles. The nature of these poisons shifts and changes even between strikes, such that it is difficult - if not impossible - to prepare for their ravages ahead of time. The fact that Jubilex's toxins can affect even creatures that usually can't be poisoned only further secures his role as a lord of poison. The acid secreted by his immense body is particularly potent against flesh and bone, and is likewise capable of damaging creatures normally immune to acid. But assaulting his enemies with irresistible poisons and supernaturally potent acids are only the simplest of the horrors Jubilex is said to be able to unleash. Some who have confronted the Faceless Lord and lived to tell the tale speak of Jubilex drawing fluids like blood and tears from a living creature's body and investing the fluid with the malevolent destructive nature of an ooze before returning the stolen fluids to the donor so that it is consumed, painfully, from within. Others speak of the Faceless Lord's ability to turn the very air into a thick, cloying suspension that is as unpleasant as it is difficult to move through. Even when the air surrounding Jubilex isn't thickened, the overwhelming stink of his presence can kill plants and strip flesh from bone. Surely the demon lord has other foul methods of attack as well - atrocities that none have yet survived to warn the world of.</p>
</>};
const _jyotah = {hasJL:true,title: "Jyotah", jsx: <><div className="jumpList" id="faith-jyotah-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-jyotah-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-jyotah-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Jyotah</div><div className="sub">He Who Walks Among the Gods</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 130</Link></p>
<Floater format="faithhead" w="Jyotah" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Trickery" s="Deception,Fear,Fur,Tyranny" w="Kukri" />
<FaithInfo pan="rakshasa" aoc="N/A" />
<h2 id="faith-jyotah-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_jyotah deity="Jyotah" />
<h2 id="faith-jyotah-description" data-hash-target>Description</h2>
<p>He Who Walks Among the Gods supposedly traveled to the realms of all deities in Hell, visiting with them and learning their ways, before he achieved immortality.</p>
</>};
const _kabriri = {hasJL:true,title: "Kabriri", jsx: <><div className="jumpList" id="faith-kabriri-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kabriri-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kabriri-associated-with-kabriri">Associated with Kabriri</InnerLink></li><li><InnerLink toTop to="faith-kabriri-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kabriri</div><div className="sub">Him Who Gnaws</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Kabriri" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Death,Evil,Knowledge" s="Demon (Chaos),Demon (Evil),Memory,Murder,Undead" w="light_&gt;Flail" />
<FaithInfo pan="demon" aoc="Ghouls, graves, secrets kept by the dead" symbol="Skull bowl of maggots" animal="Grave worms" color="Blue, ivory" />
<h2 id="faith-kabriri-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kabriri deity="Kabriri" />
<h2 id="faith-kabriri-associated-with-kabriri" data-hash-target>Associated with Kabriri</h2>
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
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 55</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_i">Summon Monster I</Link></strong><ul>
<li><Link to="/template/fiendish">Fiendish</Link> <Link to="/template/zombie">Human Zombie</Link> [standard or fast zombie]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_ii">Summon Monster II</Link></strong><ul>
<li>Fiendish <Link to="/monster/ghoul">Ghoul</Link></li>
<li>Fiendish <Link to="/template/zombie">Plague Zombie</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li>Fiendish <Link to="/monster/ghast">Ghast</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/template/giant">Giant</Link> Fiendish Ghast</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/ghul">Ghul</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li>Fiendish Ghul</li>
<li><Link to="/monster/great_ghul">Great Ghul</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vii">Summon Monster VII</Link></strong><ul>
<li>Fiendish Great Ghul</li>
<li>Fiendish <Link to="/monster/shaitan">Shaitan</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-kabriri-other-rules">Other Rules</h3>
<p><strong>Sources</strong> <Link to="/source/mythic_realms">Mythic Realms pg. 55</Link></p>
<ul>
<li>When using <Link to="/spell/create_undead">create undead</Link>, a cleric or oracle of Kabriri can create a <Link to="/monster/ghul">ghul or great ghul</Link> from the corpse of a <Link to="/family/genie">genie</Link> rather than creating a mummy (minimum caster level 15th). When creating a ghoul, ghast, ghul, or great ghul with this spell, a cleric or oracle of Kabriri can also apply the fiendish template to that creature. This requires the caster to double the normal material component cost or sacrifice a living humanoid as an additional material component of casting the spell.</li>
</ul>
</blockquote>
<h2 id="faith-kabriri-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 62</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 18</Link><br/>It is said that when the first humanoid (an elf, it so happened) to feed upon the flesh of his brother died, he was reborn in the Abyss in the reeking bowels of a vast necropolis that the plane created in his honor. This first ghoul abandoned his previous life and embraced his new undeath, becoming the demon lord Kabriri. For his first few centuries of existence, he traveled among the worlds of the Material Plane, sampling like a gourmand the contents of graveyards and spreading the infectious "word" of his condition to any who would listen - in effect, infecting the inhabitants of innumerable worlds with the first and strongest strain of ghoul fever. Yet wherever Kabriri traveled, he took pains to avoid the burial grounds of elves, and did not spread his word among their kind. Whether his restraint was due to a fragment of shame over his first act of cannibalism or fear of confronting even a tiny fragment of the life he'd left behind, Kabriri left the elven people alone. Repercussions of his avoidance continue to this very day, as the touch of ghouls cannot paralyze elves. In contrast, other humanoids who succumb to the disease find their ears growing long and pointed, as if in some cosmic mockery of the elven form.</p>
<p>Kabriri appears as a muscular ghoul with pointed ears, sharp teeth, a long tongue, and pale gray flesh. His eyes are beady and red, his hands are talons, and his feet are hooves. (Strangely, the ghouls who revere him generally sport humanoid feet, while it is the ghouls of Leng who walk upon hooves.) His favored weapon is a two-headed flail of iron and bone, its twin heads made from skulls wrapped in strips of spiked iron. This weapon is capable of transforming those it strikes into ghouls, and causes the flesh of the living to rot away. Kabriri's breath can also transform the living into ghouls, and his gaze can instill an unholy cannibalistic hunger that can drive sane folk to go on murderous, gluttonous rampages.</p>
</>};
const _kaikyton = {hasJL:true,title: "Kaikyton", jsx: <><div className="jumpList" id="faith-kaikyton-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kaikyton-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kaikyton-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kaikyton</div><div className="sub">The Stitchweaver</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 120</Link></p>
<Floater format="faithhead" w="Kaikyton" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Community,Earth,Evil,Law" s="Family,Fear,Metal,Tyranny" w="Spiked chain" />
<FaithInfo pan="kyton" aoc="Experimentation, physical merger, stiches" />
<h2 id="faith-kaikyton-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kaikyton deity="Kaikyton" />
<h2 id="faith-kaikyton-description" data-hash-target>Description</h2>
<p>A joiner of souls and unifier of skins, Kaikyton seeks to merge parts into greater wholes. The Stitchweaver left her mark upon Golarion during the Age of Darkness when she created the canyon city of Kagalko. Ever since, the Choir Vales of Southern Garund have been marred by the miles-long march of razor-sharp ridges known as Kyton Lace.</p>
</>};
const _kalma = {hasJL:true,title: "Kalma", jsx: <><div className="jumpList" id="faith-kalma-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kalma-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kalma-associated-with-kalma">Associated with Kalma</InnerLink></li><li><InnerLink toTop to="faith-kalma-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kalma</div><div className="sub">The Rasping Count</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Kalma" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Death,Evil,Law" s="Devil (Evil),Devil (Law),Murder,Slavery,Undead" w="Heavy pick" />
<FaithInfo pan="dukes" aoc="Burial rites, death, insects" symbol="Cricket on tombstone" animal="Cricket" color="Black, brown" />
<h2 id="faith-kalma-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kalma deity="Kalma" />
<h2 id="faith-kalma-associated-with-kalma" data-hash-target>Associated with Kalma</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-kalma-description" data-hash-target>Description</h2>
<p>Refined and beetle-like, the Rasping Count attracts flies from countless worlds that transport the souls of the unburied.</p>
</>};
const _kazutal = {hasJL:true,title: "Kazutal", jsx: <><div className="jumpList" id="faith-kazutal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kazutal-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kazutal-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-kazutal-associated-with-kazutal">Associated with Kazutal</InnerLink></li><li><InnerLink toTop to="faith-kazutal-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kazutal</div><div className="sub">Mother Jaguar</div></div>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 29</Link></p>
<Floater format="faithhead" w="Kazutal" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Community,Good,Liberation,Protection,Strength" w="Machete" />
<FaithInfo pan="other" aoc="Community, liberty, and safety" symbol="A jaguar's head on a circular green background" cow="Razatlan" nat="Razatlani" />
<h2 id="faith-kazutal-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kazutal deity="Kazutal" />
<h2 id="faith-kazutal-paladin-code" data-hash-target>Paladin Code</h2>
<p>Paladins of Kazutal proudly defend their communities and encourage strong relationships among the people they know and with whom they interact. Kazutal's paladins prefer friendship to violence, but they never back down from their responsibility to stand up for those weaker than themselves or those they consider under their protection. Their tenets include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>Bonds are what give our society strength. Though families and communities are complex and ever changing, I will focus to maintain the positive connections with my own family and community, and encourage others to do the same.</li>
<li>No law, price, or justification can legitimize slavery. I will free slaves where I find them and will never enslave another creature to act against its own will.</li>
<li>Conquest is destruction. I will always fight to defend others from violent subjugation, and no tyrant will ever receive my deference.</li>
<li>I understand that failure is expected, and that my life belongs to more than myself. If I give my life for others, I do so fully respecting its worth, and I will do my best to prevent others from committing pointless sacrifices.</li>
<li>Love is the province of the brave. If I value something, I must not hide my feelings. I will show the world my love by protecting that which I cherish. My example lends my strength to those who share my love but fear to act.</li>
<li>I will defend liberty, even when it challenges established community and family standards. Those who are true to themselves forge the strongest relationships with others, and I must protect them so long as they do no harm and do not infringe on others' liberty in turn.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-kazutal-associated-with-kazutal" data-hash-target>Associated with Kazutal</h2>
<blockquote>
<h3 id="faith-kazutal-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 31</Link></p>
<h4 id="faith-kazutal-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/beast_shape_i">Beast Shape I</Link> can be prepared as a 3rd-level spell</li>
<li><Link to="/spell/beast_shape_ii">Beast Shape II</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/beast_shape_iii">Beast Shape III</Link> can be prepared as a 5th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-kazutal-paladin">Paladin</h4>
<ul>
<li><Link to="/spell/blessing_of_fervor">Blessing of Fervor</Link> can be prepared as a 4th-level spell</li>
<li><Link to="/spell/freedom_of_movement">Freedom of Movement</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-kazutal-description" data-hash-target>Description</h2>
<p>Kazutal, also known as Lady Jaguar, Mother Jaguar, and She of Grace and Might, was worshipped differently thousands of years ago. In ancient times, the Razatlani spread across Arcadia, subjugating other peoples and establishing their own rigid and tyrannical empire. The Razatlani prayed to Kazutal for strength in battle and protection from injury, much as people do today, but few considered her a goddess who cared at all for society or freedom. In this age of chaos and warfare, most of Kazutal's worship was focused on military might, until the catastrophe of Earthfall disrupted the grasp of the Razatlani Empire.</p>
<p>After Earthfall, Kazutal's surviving clergy used their forces to help other survivors make it through the first few centuries of darkness. Since people depended upon their neighbors to survive, they called on Kazutal's strength to protect every member of the community, as the loss of one person could spell the death of the rest. Through these efforts, a stronger bond of friendship and family blossomed in Kazutal's church. She became a guardian among the ashes, a patron of defense instead of war. Her church grew during that dark time, as her followers sought to unite Arcadia's survivors in the far reaches where the Razatlani Empire had expanded ages ago.</p>
<p>Kazutal recognizes the importance of improving connections and relationships within a community as the pinnacle of proper protection, for a society with strong community bonds can withstand the worst assaults. Her concept of community revolves around a sense of solidarity and responsibility; actual laws are of less importance, and the restraints of any oppressive dogma must be torn down. Kazutal's priests teach that only a free and open society can truly be strong: cultures that harbor internal hatreds will destroy themselves when placed under pressure.</p>
</>};
const _kelinahat = {hasJL:true,title: "Kelinahat", jsx: <><div className="jumpList" id="faith-kelinahat-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kelinahat-associated-with-kelinahat">Associated with Kelinahat</InnerLink></li><li><InnerLink toTop to="faith-kelinahat-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kelinahat</div><div className="sub">She of Ebon Wings</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Kelinahat" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Darkness,Good,Knowledge,Law" s="Archon (Good),Archon (Law),Espionage (Knowledge),Moon,Night,Thought" w="Short sword" />
<FaithInfo pan="empyreal" aoc="Intelligence, spies, stealth" symbol="Shortsword and moon" animal="Bat" color="Black, light blue" />
<h2 id="faith-kelinahat-associated-with-kelinahat" data-hash-target>Associated with Kelinahat</h2>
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
<h2 id="faith-kelinahat-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>She of Ebon Wings is the empyreal lord of spies and stealth. Her agents use guile and shadow magic to infiltrate bastions of evil and bring back valuable intelligence.</p>
</>};
const _kelizandri = {hasJL:true,title: "Kelizandri", jsx: <><div className="jumpList" id="faith-kelizandri-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kelizandri-associated-with-kelizandri">Associated with Kelizandri</InnerLink></li><li><InnerLink toTop to="faith-kelizandri-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kelizandri</div><div className="sub">Brackish Emperor</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Kelizandri" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Destruction,Evil,Travel,Water" s="Catastrophe,Exploration,Fear,Oceans" w="Trident" />
<FaithInfo pan="elemental" aoc="Drowning, water, waves" symbol="Notched shark's fin" animal="Great white shark" color="Blue, green" />
<h2 id="faith-kelizandri-associated-with-kelizandri" data-hash-target>Associated with Kelizandri</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/affinity_for_the_elements">Affinity for the Elements</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/elemental_vigor">Elemental Vigor</Link></li>
<li><Link to="/feat/touch_of_the_brackish_emperor">Touch of the Brackish Emperor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-kelizandri-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/planes_of_power">Planes of Power pg. 6</Link><br/>The Brackish Emperor spends much of his time in hibernation before waking to claim territory and destroy all he finds. Few stand a chance against this immense draconic demigod composed of metal and crystal.</p>
</>};
const _kelksiomides = {hasJL:true,title: "Kelksiomides", jsx: <><div className="jumpList" id="faith-kelksiomides-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kelksiomides-associated-with-kelksiomides">Associated with Kelksiomides</InnerLink></li><li><InnerLink toTop to="faith-kelksiomides-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kelksiomides</div><div className="sub">The Green Warden</div></div>
<p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 13</Link></p>
<Floater format="faithhead" w="Kelksiomides" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Good,Plant" w="Sickle" />
<FaithInfo pan="iblydan" aoc="Hero-god of gardens, orchards, and terraces" symbol="Image of a tree emerging from a home" cow="Aelyosos" nat="Iblydan" />
<h2 id="faith-kelksiomides-associated-with-kelksiomides" data-hash-target>Associated with Kelksiomides</h2>
<blockquote>
<h3 id="faith-kelksiomides-unique-spell-rules">Unique Spell Rules</h3>
<h4 id="faith-kelksiomides-cleric-oracle-warpriest">Cleric, Oracle, Warpriest</h4>
<ul>
<li><Link to="/spell/plant_growth">Plant Growth</Link> can be prepared as a 2nd-level spell [only for the spell's enrichment effect]</li>
<li><Link to="/spell/goodberry">Goodberry</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<h2 id="faith-kelksiomides-description" data-hash-target>Description</h2>
<p>Kelksiomides was born in a village of vintners and subsistence farmers in the hills of Pol-Ptirmeios, where he learned the arts of horticulture from his parents and the language of the vines from his grandfather. In turn, he developed labor-saving devices for tilling, irrigating, and fertilizing the soil that quickly earned him a glowing reputation across the city-state. When he came of age, it was his privilege to cart his family's wine to the capital for the annual tasting competition, and when their cask won top honors, the council unilaterally decided that he should receive the cyclopes' blessing.</p>
<p>The giants spoke of future tragedy that would grant him both immortality and humility. Kelksiomides was puzzled, for typical myth-speakings told of fearless monster slayers and arcane prodigies, whereas his path seemed mundane and depressing. Fate struck when he returned home to find his village burned and his family slain by Sylirican raiders. The forces of Pol-Ptirmeios rounded up the 17 perpetrators and dragged them back to the ruined village. There he forgave them, proclaiming that new life shall always succeed misfortune, and they too would have their chance to redeem themselves for their crimes. With that, a tree emerged from the shattered homes and bore a single fruit infused with mythic power.</p>
<p>Kelksiomides believes in restoring hope and life when all seems lost, a drive that inspired him to emigrate to Aelyosos following Liachora's destruction. He encourages others to cultivate beauty, reap the harvest, and share its fruits to inspire others to do the same. He is averse to violent retribution, though ruling a vengeful city with a hawkish co-ruler sometimes forces him to act against his teachings.</p>
</>};
const _keltheald = {hasJL:true,title: "Keltheald", jsx: <><div className="jumpList" id="faith-keltheald-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-keltheald-associated-with-keltheald">Associated with Keltheald</InnerLink></li><li><InnerLink toTop to="faith-keltheald-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Keltheald</div><div className="sub">The Sunset Spires</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Keltheald" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Good,Sun,Travel" s="Azata (Chaos),Azata (Good),Day,Exploration,Light" w="Halberd" />
<FaithInfo pan="empyreal" aoc="Natural formations, sunsets, vistas" symbol="Coastal cliff at sunset" animal="Kestrel" color="Orange, red" />
<h2 id="faith-keltheald-associated-with-keltheald" data-hash-target>Associated with Keltheald</h2>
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
<h2 id="faith-keltheald-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>Followers of Keltheald seek out breathtaking vistas and natural wonders, believing that these sights reflect the glory of the celestial planes.</p>
</>};
const _kerkamoth = {hasJL:true,title: "Kerkamoth", jsx: <><div className="jumpList" id="faith-kerkamoth-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kerkamoth-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kerkamoth-associated-with-kerkamoth">Associated with Kerkamoth</InnerLink></li><li><InnerLink toTop to="faith-kerkamoth-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kerkamoth</div><div className="sub">The Waiting Void</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 10</Link></p>
<Floater format="faithhead" w="Kerkamoth" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Darkness,Destruction,Law,Void" w="Warhammer" />
<FaithInfo pan="inevitable" aoc="Emptiness, entropy, and stillness" symbol="Starry circle within an iron ring" />
<h2 id="faith-kerkamoth-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kerkamoth deity="Kerkamoth" />
<h2 id="faith-kerkamoth-associated-with-kerkamoth" data-hash-target>Associated with Kerkamoth</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Class<ul>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-kerkamoth-description" data-hash-target>Description</h2>
<p>Although philosophers often confuse decay for the onslaught of entropy, the faithful of Kerkamoth understand that natural decay on both a visible and atomic level is key to a healthy multiverse. That which is empty has its own order and potential to form great things. Just as a toppling tree leaves space for new growth, so too does the deterioration and controlled demolition of civilization leave fallow realms just waiting to be filled by fresh innovation. For creation to continue, there must be regulated emptiness. Above all, these processes must be silently calculated, predictable, and systematic; the wanton destruction inflicted by the likes of <Link to="/family/daemon">daemons</Link>, <Link to="/family/demon">demons</Link>, and <Link to="/family/protean">proteans</Link> threatens the entire process.</p>
</>};
const _ketephys = {hasJL:true,title: "Ketephys", jsx: <><div className="jumpList" id="faith-ketephys-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ketephys-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ketephys-associated-with-ketephys">Associated with Ketephys</InnerLink></li><li><InnerLink toTop to="faith-ketephys-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ketephys</div><div className="sub">The Hunter</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Ketephys" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Animal,Chaos,Good,Plant,Weather" s="Azata (Chaos),Azata (Good),Feather,Fur,Growth,Moon,Seasons" w="long&gt;Bow" />
<FaithInfo pan="elf" aoc="Forestry, hunting, the moon" symbol="Hawk with moon and sun" animal="Hawk" color="Gold, silver" cow="Kyonin, Sovyrian" nat="Elf" />
<h2 id="faith-ketephys-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ketephys deity="Ketephys" />
<h2 id="faith-ketephys-associated-with-ketephys" data-hash-target>Associated with Ketephys</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/favored_prey">Favored Prey</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<blockquote>
<h3 id="faith-ketephys-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 37</Link></p>
<h4 id="faith-ketephys-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/arcane_mark">Arcane Mark</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/charm_animal">Charm Animal</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/animal_aspect">Animal Aspect</Link> can be prepared as a 2nd-level spell</li>
<li><Link to="/spell/hold_animal">Hold Animal</Link> can be prepared as a 2nd-level spell</li>
<li><Link to="/spell/aspect_of_the_stag">Aspect of the Stag</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-ketephys-description" data-hash-target>Description</h2>
<p>Though commonly worshipped among the elves of Golarion, Ketephys's power is strongest in Sovyrian, the secret ancestral home of elves, where they retreated after the Starstone struck in -5293 AR. The elves returned to Golarion in 2497 AR out of necessity when the demon <Link to="/monster/treerazer">Treerazer</Link>, Lord of the Blasted Tarn, moved into Kyonin after being exiled from the Abyss, threatening the sacred elf gate known as the Sovyrian Stone. The normally restrained Ketephys was livid to see the corruption of Kyonin's forests, as once-lush, green woods turned to poison and decay, and the earth rotted under the demon's influence. Ketephys personally led a team of expert archers as part of the battle to save Iadara, restore the forests, and drive Treerazer into the Fierani swamps. Though now returned to his normal peaceful state, Ketephys still swears to eliminate Treerazer and his influence from Golarion completely.</p>
<p>Ketephys's influence is generally weaker on Golarion than in Sovyrian, but nevertheless many elves in Kyonin worship him. Elven rangers and hunters worship him almost exclusively, as do many smaller communities. Some non-elven hunters worship Ketephys, and the open-minded god accepts these followers so long as they respect nature appropriately.</p>
<p>Ketephys appears as a russet-skinned elf with the eyes of a hawk, with hawk feathers in place of his hair. He wears a cloak of gray feathers, a simple hunting jerkin, and fur wraps around his ankles; his feet are bare. He is never without his two companions: a hawk named Falling Star and a dog named Meycho. He treats these animals as equals, not pets or servants, and when the three hunt together, each has equal say in their quarry.</p>
</>};
const _khepri = {hasJL:true,title: "Khepri", jsx: <><div className="jumpList" id="faith-khepri-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-khepri-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Khepri</div><div className="sub">The Humble Hand</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 65</Link></p>
<Floater format="faithhead" w="Khepri" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Artifice,Good,Liberation,Sun,Trickery" s="Agathion,Day,Deception,Freedom,Revolution,Toil" w="Sling" />
<FaithInfo pan="osirion" aoc="Freedom, the rising sun, work" symbol="Blue scarab" animal="Scarab beetle" />
<h2 id="faith-khepri-description" data-hash-target>Description</h2>
<p>Perhaps the most popular of the old gods among the common folk of Osirion is Khepri, who takes the form of a scarab or dung beetle. Khepri is the god of the rising sun in the eastern horizon, and the scarab rolling a ball of dung across the ground is seen as a symbol of Khepri pushing the sun across the sky. As the sun rises in the morning, so do the peasants who work all day with little reward, and Khepri is their divine embodiment, promising freedom from toil and reward for their labor in the afterlife. He is also a mischievous prankster, breaking up the tedium of the long days with his antics and poking fun at those who consider themselves the commoners' betters.</p>
<p>Khepri is typically represented as a scarab beetle, or as a man with a scarab beetle for a head. As a solar deity, Khepri works closely with <Link to="/faith/ra">Ra</Link> and <Link to="/faith/horus">Horus</Link>, is friendly with <Link to="/faith/hathor">Hathor</Link>, and is opposed to <Link to="/faith/apep">Apep</Link> and <Link to="/faith/set">Set</Link> and their evil machinations. As a trickster, Khepri is close friends with <Link to="/faith/bes">Bes</Link>, and he relishes the distaste that his strange appearance, his pungent aroma, and all that he represents elicit in more refined and civilized gods such as <Link to="/faith/bastet">Bastet</Link>, <Link to="/faith/maat">Maat</Link>, and <Link to="/faith/thoth">Thoth</Link>.</p>
<p>Khepri seldom has dedicated temples, but as the patron of peasants, his priests can be found anywhere the common folk labor. Temporary shrines to the scarab god often spring up next to fields or at building sites, where workers make small offerings of a bite of their food or a sip of their beer, and ask Khepri to grant them an easy and productive day of work.</p>
</>};
const _kitumu = {hasJL:true,title: "Kitumu", jsx: <><div className="jumpList" id="faith-kitumu-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kitumu-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kitumu</div><div className="sub">Mother of Fireflies</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 316</Link></p>
<Floater format="faithhead" w="Kitumu" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Animal,Chaos,Evil,War" s="Blood,Demon (Chaos),Demon (Evil),Fear,Fur,Insect›&#42;" w="Dagger" />
<FaithInfo pan="other" aoc="Fireflies, hibernation, swarms" symbol="Four legged firefly" animal="Firefly" color="Black, yellow" />
<h2 id="faith-kitumu-description" data-hash-target>Description</h2>
<p>Kitumu is shaped like a firefly, its beetle wings spanning hundreds of feet. She sends plagues of carnivorous fireflies as she awakens, and only a human sacrifice will calm her again.</p>
</>};
const _kofusachi = {hasJL:true,title: "Kofusachi", jsx: <><div className="jumpList" id="faith-kofusachi-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kofusachi-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kofusachi</div><div className="sub">The Laughing God</div></div>
<p><strong>Sources</strong> <Link to="/source/dragon_empires_gazetteer">Dragon Empires Gazetteer pg. 58</Link></p>
<Floater format="faithhead" w="Kofusachi" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Charm,Good,Luck,Travel" s="Azata (Chaos),Azata (Good),Captivation&#42;,Exploration,Fate,Love,Lust,Trade" w="Bo staff" />
<FaithInfo pan="tian" aoc="Abundance, discovery, happiness, prosperity" symbol="String of seven coins" animal="Dog" cow="Hongal, Hwanggot, Tianjing" nat="Tian-Hwan" />
<h2 id="faith-kofusachi-description" data-hash-target>Description</h2>
<p>Kofusachi, the Laughing God, is the deity of happiness, prosperity, and abundance. His blessing is invoked when a child is born, at weddings, before business deals, and at the beginning of long journeys. He is depicted as a plump, bald man, always smiling, with bare, calloused feet, a walking stick in hand, and a dog at his heels. An incurable wanderer and inveterate libertine, Kofusachi has taken numerous gods and goddesses as lovers. Though his wanderlust always keeps such relationships from becoming too serious, Kofusachi is fast friends with <Link to="/faith/daikitsu">Daikitsu</Link>, <Link to="/faith/desna">Desna</Link>, and <Link to="/faith/shelyn">Shelyn</Link>.</p>
</>};
const _kols = {hasJL:true,title: "Kols", jsx: <><div className="jumpList" id="faith-kols-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kols-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-kols-associated-with-kols">Associated with Kols</InnerLink></li><li><InnerLink toTop to="faith-kols-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kols</div><div className="sub">Oath-Keeper</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Kols" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Glory,Law,Nobility,Strength" s="Inevitable,Leadership,Loyalty,Resolve" w="light_&gt;Hammer" />
<FaithInfo pan="dwarf" aoc="Duty, honor, promises" symbol="Lizard perched on scroll" animal="Lizard" color="Brown, green" />
<h2 id="faith-kols-paladin-code" data-hash-target>Paladin Code</h2>
<p>The paladins of Kols are skyseekers, honorable servants of rightful dwarven lords, steadfast guardians of dwarven sites, and punishers of deserters and oathbreakers. Their tenets include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>My responsibilities to my people are a sacred duty to my god. I will never willingly shirk my duties.</li>
<li>Oathbreakers and deserters undermine the bonds that hold society together. I will never allow one to go unpunished if it is within my power.</li>
<li>A promise is sacred. I will never willingly break any oath or contract.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-kols-associated-with-kols" data-hash-target>Associated with Kols</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/strict_judgment">Strict Judgment</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/oath_of_justice">Oath of Justice</Link></li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<h2 id="faith-kols-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 182</Link><br/><Link to="/faith/torag">Torag's</Link> son Kols helps dwarves fulfill all their duties and obligations. Dwarven contracts traditionally bear a stamped seal of his holy symbol.</p>
<p><strong>Sources</strong> <Link to="/source/dwarves_of_golarion">Dwarves of Golarion pg. 29</Link><br/>This tight-lipped god splits his time between following his father Torag and keeping his brother <Link to="/faith/grundinnar">Grundinnar</Link> out of danger. He punishes those who shirk their obligations or break oaths.</p>
</>};
const _korada = {hasJL:true,title: "Korada", jsx: <><div className="jumpList" id="faith-korada-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-korada-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-korada-associated-with-korada">Associated with Korada</InnerLink></li><li><InnerLink toTop to="faith-korada-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Korada</div><div className="sub">The Open Hand of Harmony</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Korada" m="Korada" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Good,Healing,Magic,Protection" s="Agathion,Defense,Divine,Medicine&#42;,Restoration" v="v" w={<><Link to="/rule/unarmed_strike">Unarmed strike</Link></>} />
<FaithInfo pan="empyreal" aoc="Foresight, forgiveness, peace" symbol="Lotus above two figures" animal="Monkey" color="Green, purple" />
<h2 id="faith-korada-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_korada deity="Korada" />
<h2 id="faith-korada-associated-with-korada" data-hash-target>Associated with Korada</h2>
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
<h2 id="faith-korada-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 17</Link><br/>Korada is neither young nor old, only present and wise. Sparse light brown fur covers his body, and his three monkey tails constantly writhe behind him like the flickering flames of a fire. He carries no weapons; when spurred to anger, the Open Hand of Harmony uses only his hands and millennia of martial training to defend himself, refusing to cause lethal harm to his attacker. Korada's holy symbol has several incarnations based on the viewer's region and the local ideals of enlightenment and peace, though the most common representation is that of two kneeling figures before a lotus.</p>
<p>Many who are weary from a lifetime of imbalance or violence turn to Korada in search of peace. Retired soldiers, their hands stained with blood, lay down their weapons forever in the name of this empyreal lord. Likewise, diplomats in strange lands, individuals facing difficult moral choices, and champions of evil who long for absolution all find comfort in the teachings of the Open Hand of Harmony. While true repentance is necessary for evil to turn to good, Korada believes that no mortals are beyond redemption.</p>
<p>Korada is said to possess the gift of foresight, but he rarely acts on these strange visions. He believes the struggle to change is always worthwhile, even if such a journey does not always end in success. It is the process, not the result, that matters most to Korada and his followers. When he is not teaching lessons of harmony to his devotees, Korada resides in Nirvana, in the heart of the Dream Lotus - an efflorescent palace whose blossoming violet walls always drip with cool, golden nectar that is said to calm even the wildest of spirits.</p>
</>};
const _kostchtchie = {hasJL:true,title: "Kostchtchie", jsx: <><div className="jumpList" id="faith-kostchtchie-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kostchtchie-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kostchtchie-associated-with-kostchtchie">Associated with Kostchtchie</InnerLink></li><li><InnerLink toTop to="faith-kostchtchie-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kostchtchie</div><div className="sub">The Deathless Frost</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Kostchtchie" m="Kostchtchie" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Strength,War" s="Demon (Chaos),Demon (Evil),Ferocity,Ice,Tactics" w="Warhammer" />
<FaithInfo pan="demon" aoc="Cold, giants, revenge" symbol="Icy rune-carved hammer" animal="Polar bear" color="Blue, white" />
<h2 id="faith-kostchtchie-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kostchtchie deity="Kostchtchie" />
<h2 id="faith-kostchtchie-associated-with-kostchtchie" data-hash-target>Associated with Kostchtchie</h2>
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
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/frosthammer">Frosthammer</Link></li>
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
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_69_maiden_mother_crone">Pathfinder #69: Maiden, Mother, Crone pg. 66</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li><Link to="/template/fiendish">Fiendish</Link> <Link to="/monster/ice_elemental_small">Ice Elemental (Small)</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li>Fiendish <Link to="/monster/ice_elemental_medium">Ice Elemental (Medium)</Link></li>
<li><Link to="/template/half_fiend">Half-Fiend</Link> <Link to="/monster/yeti">Yeti</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li>Fiendish <Link to="/monster/ice_elemental_large">Ice Elemental (Large)</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vii">Summon Monster VII</Link></strong><ul>
<li>Fiendish <Link to="/monster/ice_elemental_huge">Ice Elemental (Huge)</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_viii">Summon Monster VIII</Link></strong><ul>
<li>Fiendish <Link to="/monster/ice_elemental_greater">Ice Elemental (Greater)</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_ix">Summon Monster IX</Link></strong><ul>
<li>Fiendish <Link to="/monster/ice_elemental_elder">Ice Elemental (Elder)</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-kostchtchie-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_69_maiden_mother_crone">Pathfinder #69: Maiden, Mother, Crone pg. 66</Link></p>
<h4 id="faith-kostchtchie-antipaladin">Antipaladin</h4>
<ul>
<li><Link to="/spell/hex_ward">Hex Ward</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/chill_metal">Chill Metal</Link> can be prepared as a 2nd-level spell</li>
</ul>
<blockquote>
<h4 id="faith-kostchtchie-cleric-ranger-warpriest">Cleric, Ranger, Warpriest</h4>
<ul>
<li><em>Hex Ward</em> can be prepared as a 1st-level spell</li>
<li><em>Chill Metal</em> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/litany_of_vengeance">Litany of Vengeance</Link> can be prepared as a 4th-level spell</li>
</ul>
<h2 id="faith-kostchtchie-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 65</Link><br/>Kostchtchie was born of Ulfen parents, and he became a murderer when his father forced him to kill his mother and sisters. Unsatisfied with the fleeting rush of energy and excitement afforded by these slayings, Kostchtchie proceeded to murder his father as well. After this, the man's taste for bloodshed only grew. But with each murder he committed, Kostchtchie grew more and more concerned that some day, he would himself be slain. Later in life, after he had become a ferocious warlord, Kostchtchie confronted the Witch Queen <Link to="/monster/baba_yaga">Baba Yaga</Link> and tried to force her to grant him immortality. The witch agreed, but she twisted his form, turning him into a hideous giant and hiding the last fragment of his mortal soul in a magical torc. Kostchtchie fled to the Abyss to hide his shame and nurture his hatred, eventually finding a new purpose as a patron of those <Link to="/monster/frost_giant">frost giants</Link> who turned away from the god <Link to="/faith/thremyr">Thremyr</Link> in search of an even more warlike deity. His worship is common not only in the Realm of the Mammoth Lords, but also in distant Iobaria and the frozen wastes of the Crown of the World far to the north.</p>
<p>Kostchtchie appears as an immense, deformed frost giant with twisted legs, tiny white eyes, and a thick, matted beard into which he has woven dozens of skulls: trophies of slain kings and priests of rival faiths. He is never seen without his warhammer, an <Link to="/eq-material/adamantine">adamantine</Link> maul of such prodigious size that even the strongest frost giant would have trouble wielding it, but which appears almost weightless in Kostchtchie's grizzled hands. This nefarious weapon can destroy nearly any object it strikes, and it stuns all but the largest creatures to suffer its crushing blows.</p>
</>};
const _kroakoth = {hasJL:true,title: "Kro'akoth", jsx: <><div className="jumpList" id="faith-kroakoth-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kroakoth-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kroakoth-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kro'akoth</div><div className="sub">The Fire Serpent</div></div>
<p><strong>Sources</strong> <Link to="/source/the_emerald_spire_superdungeon">The Emerald Spire Superdungeon pg. 74</Link></p>
<Floater format="faithhead" w="Kro'akoth" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Fire,Trickery" s="Ambush,Deception,Demon (Chaos),Demon (Evil),Smoke" w="Falchion" />
<FaithInfo pan="nDemon" aoc="The forgotten, hidden agendas" symbol="The flaming head of a serpent, usually made of copper or red clay" />
<h2 id="faith-kroakoth-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kroakoth deity="Kro'akoth" />
<h2 id="faith-kroakoth-description" data-hash-target>Description</h2>
<p>Kro'akoth is a relatively obscure nascent demon lord, but a successful DC 20 Knowledge (religion) check reveals the following. For millennia Kro'akoth the Fire Serpent was a general in the armies of the Abyss. He was a fierce leader and won many victories, but when he watched a legion of gnolls charge to certain death screaming Lamashtu's name, he realized true power lies in the worship of lesser beings.</p>
<p>Kro'akoth started with legions of troglodytes already under his command, but he needed to find more followers not claimed by other demons. Over the centuries, he sought out forgotten mortal cults and those who never had gods at all. He now reigns over a network of cults, though few realize they serve the same master. Each cult has a slightly different agenda, but all worship Kro'akoth, even if their lower-level cultists don't realize it.</p>
</>};
const _kroina = {hasJL:true,title: "Kroina", jsx: <><div className="jumpList" id="faith-kroina-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kroina-associated-with-kroina">Associated with Kroina</InnerLink></li><li><InnerLink toTop to="faith-kroina-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kroina</div><div className="sub">Lady All-Sight</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Kroina" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Good,Knowledge,Law,Magic" s="Archon (Good),Archon (Law),Divine,Memory,Thought" w="Longbow" />
<FaithInfo pan="empyreal" aoc="Divination, eyes, instincts" symbol="Two heterochromatic eyes" animal="Woodpecker" color="Green, violet" />
<h2 id="faith-kroina-associated-with-kroina" data-hash-target>Associated with Kroina</h2>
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
<h2 id="faith-kroina-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>Lady All-Sight can read a person's history with but a glance into his eyes, and teaches that instincts are the precursors to truth.</p>
</>};
const _kunkarna = {hasJL:true,title: "Kunkarna", jsx: <><div className="jumpList" id="faith-kunkarna-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kunkarna-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kunkarna-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kunkarna</div><div className="sub">The Dream Warrior</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 130</Link></p>
<Floater format="faithhead" w="Kunkarna" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Trickery" s="Deception,Fear,Fur,Tyranny" w="Kukri" />
<FaithInfo pan="rakshasa" aoc="N/A" />
<h2 id="faith-kunkarna-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kunkarna deity="Kunkarna" />
<h2 id="faith-kunkarna-description" data-hash-target>Description</h2>
<p>Kunkarna the Dream Warrior is a bizarre immortal with incredible powers of mind reading and psychic magic. Oddly, no one has seen his true body in 99 lifetimes; he appears merely as a translucent, multi-headed spirit.</p>
</>};
const _kurgess = {hasJL:true,title: "Kurgess", jsx: <><div className="jumpList" id="faith-kurgess-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-kurgess-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-kurgess-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-kurgess-associated-with-kurgess">Associated with Kurgess</InnerLink></li><li><InnerLink toTop to="faith-kurgess-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Kurgess</div><div className="sub">The Strong Man</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 65</Link></p>
<Floater format="faithhead" w="Kurgess" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Community,Good,Luck,Strength,Travel" s="Agathion,Competition,Family,Fate,Home,Resolve,Self-Realization (Strength)&#42;,Trade" w="Javelin" />
<FaithInfo pan="other" aoc="Bravery, competition, sport" symbol="Flexing arm with chain" animal="Horse" color="Gold, white" cow="Andoran, Druma, Isger, Taldor" nat="Taldan" />
<h2 id="faith-kurgess-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_kurgess deity="Kurgess" />
<h2 id="faith-kurgess-paladin-code" data-hash-target>Paladin Code</h2>
<p>Paladins of Kurgess are jovial in nature but firm in conviction, and brook no cheaters or liars among their ranks. Their tenants include the following affirmations.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>Fairness and good sportsmanship are testaments to one's virtue. I must set the finest example of what it means to be sporting and noble in challenges of strength and honor.</li>
<li>A challenge that is won unfairly is not a challenge won. I am no cheat, and I will lose any contest of brawn, honor, or mettle rather than resort to knavery or trickery.</li>
<li>Frauds have no place among true competitors. In contests of import and high-stakes trials, I will unrelentingly reveal the untruthful and deliver them to their proper justice.</li>
<li>Winning and losing are two sides of the same coin, and both are worthy of acknowledgment. I treat champions with respect, but honor losers for their courage and willingness to challenge themselves.</li>
<li>I respectfully seek tutelage from my betters, give honest guidance to the less accomplished, and cherish most of all my friendships with rivals whose skill matches my own.</li>
<li>Every day is a contest to better oneself, and every deed undertaken is an opportunity to condition my allies and myself for the trials ahead.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-kurgess-associated-with-kurgess" data-hash-target>Associated with Kurgess</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Class<ul>
<li><Link to="/pclass/darechaser">Darechaser</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/strengths_fanfare">Strength's Fanfare</Link></li>
<li><Link to="/trait/the_flexing_arm">The Flexing Arm</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/daring_exploit">Daring Exploit</Link></li>
<li><Link to="/feat/intrepid_rescuer">Intrepid Rescuer</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-kurgess-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 67</Link></p>
<h4 id="faith-kurgess-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/expeditious_retreat">Expeditious Retreat</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/jump">Jump</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<h2 id="faith-kurgess-description" data-hash-target>Description</h2>
<p>About 300 years ago, Kurgess was merely a strapping farm boy from Taldor, and his mortal life is well-documented. Born to unknown parents, Kurgess was abandoned as an infant upon the doorstep of a Taldan couple who took him in. His extraordinary strength manifested before he even reached puberty - by the age of eight, he could pull a sleigh loaded with his brothers and sisters back and forth across a field all afternoon. One day, Kurgess spotted a traveling merchant on the road who had gotten his carriage stuck in a ditch. The selfless youth shook hands with the stranger before disconnecting the carriage from its train and heaving the entire vehicle out of the ditch unaided. Impressed by the boy's wondrous brawn, the merchant extended an offer: Kurgess could join him in his travels, and together they would roam Taldor, with Kurgess competing in contests of strength and speed. By the time Kurgess turned 20, he was packing stadiums with peasants as well as aristocrats eager to see the so-called Strong Man best time-honored champions at their own games. Unfortunately, Kurgess's vast talent and good-natured sportsmanship earned him the jealousy and bitterness of many of his more unscrupulous rivals.</p>
<p>Kurgess's final act as a mortal took place at the third annual Raptor Run in Taldor's capital of Oppara. Before the competition, Kurgess's enemies laid down a vicious trap for the Strong Man and any competitors unfortunate enough to be riding alongside him. Kurgess caught wind of the scheme and sacrificed himself, crashing his chariot onto the trap and saving the other athletes. When the clerics pronounced the gladiator dead, the entire city mourned for the champion, and Kurgess became a martyr.</p>
<p>As legends of his sporting victories and his noble death spread across the Inner Sea region - and even other planes - athletes began looking to Kurgess as a role model, and competitions were often dedicated to him as the embodiment of honor and athleticism. Shortly thereafter, <Link to="/faith/cayden_cailean">Cayden Cailean</Link> and <Link to="/faith/desna">Desna</Link> raised Kurgess to godhood, crowning him with deific powers. Why they did this remains up for debate, but more than a few scholars whisper that Kurgess might actually be the two deities' half-mortal son. He stands as patron of and inspiration for all who engage in physical challenges.</p>
</>};
const _lady_nanbyo = {hasJL:true,title: "Lady Nanbyo", jsx: <><div className="jumpList" id="faith-lady_nanbyo-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lady_nanbyo-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lady Nanbyo</div><div className="sub">The Widow of Suffering</div></div>
<p><strong>Sources</strong> <Link to="/source/dragon_empires_gazetteer">Dragon Empires Gazetteer pg. 58</Link></p>
<Floater format="faithhead" w="Lady Nanbyo~Lady%20Nanbyo" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Destruction,Evil,Fire,Plant" s="Ash,Catastrophe,Decay,Demon (Chaos),Demon (Evil),Hatred,Rage,Smoke" w="Warhammer" />
<FaithInfo pan="tian" aoc="Earthquakes, fire, plague, suffering" symbol="Flaming rift in the earth" animal="Crow" cow="Goka, Minata, Shaguang, Shenmen, Wanshou" nat="Tian-Sing (Dragon)" />
<h2 id="faith-lady_nanbyo-description" data-hash-target>Description</h2>
<p>Lady Nanbyo is the goddess of plague, fire, earthquakes, and other calamities. Even tsunamis and volcanic eruptions (usually the work of <Link to="/faith/hei_feng">Hei Feng</Link> and <Link to="/faith/yamatsumi">Yamatsumi</Link>, respectively) are typically blamed on Lady Nanbyo, for she eagerly adds her own torments to such catastrophes and delights in the pain and suffering that follow in their wake. At the same time, however, people pray to Lady Nanbyo to spare them during such times of upheaval. Called the Widow of Suffering, Lady Nanbyo has been married many times, but all of her husbands have met terrible and tragic ends. While Lady Nanbyo can appear as a seductive woman when she wishes, her true form is said to be that of a ravenous, fire-breathing dragon with a dozen legs.</p>
</>};
const _laivatiniel = {hasJL:true,title: "Laivatiniel", jsx: <><div className="jumpList" id="faith-laivatiniel-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-laivatiniel-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-laivatiniel-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Laivatiniel</div><div className="sub">The Chains and the Cradle</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Laivatiniel" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Charm,Evil,Madness,Trickery" s="Daemon,Deception,Insanity,Love" w="Light crossbow" />
<FaithInfo pan="daemon" aoc="Anxiety, coddling, unhealthy parental love" symbol="Rattle wrapped in chains" animal="Bear" color="Black, brown" />
<h2 id="faith-laivatiniel-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_laivatiniel deity="Laivatiniel" />
<h2 id="faith-laivatiniel-description" data-hash-target>Description</h2>
<p>Laivatiniel, the Chains in the Cradle, appears as a smiling elderly woman with a dozen scorched and skeletal arms.</p>
</>};
const _lalaci = {hasJL:true,title: "Lalaci", jsx: <><div className="jumpList" id="faith-lalaci-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lalaci-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-lalaci-associated-with-lalaci">Associated with Lalaci</InnerLink></li><li><InnerLink toTop to="faith-lalaci-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lalaci</div><div className="sub">He of Motley Repose</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Lalaci" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Good,Luck,Sun" s="Azata (Chaos),Azata (Good),Fate,Light,Thirst&#42;,Whimsy" w="Sling" />
<FaithInfo pan="empyreal" aoc="Rainbows, relaxation, shade" symbol="Rainbow with shadow" animal="Lacewing" color="All" />
<h2 id="faith-lalaci-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_lalaci deity="Lalaci" />
<h2 id="faith-lalaci-associated-with-lalaci" data-hash-target>Associated with Lalaci</h2>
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
<h2 id="faith-lalaci-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 18</Link><br/>Lalaci sees the beauty in conflict. The sun wars with the rain and creates a rainbow, and He of Motley Repose believes that everyone's inner nature should be a similar mix of action and restraint, placid adoration and righteous scorn. He offers rest and relaxation to those who meet each day with excitement and vigor and who may be tired from the chaotic beauty that is their life.</p>
<p>To mortal eyes, Lalaci appears to be fair-skinned with white-blonde hair and yellow-white eyes. He tucks the two prismatic wings that curve from his shoulders down so that he appears to wear a beautiful multicolored cloak, though among his own kind he walks in his true naked form, with crystalline flesh that refracts light as golden rays.</p>
<p>He of Motley Repose provides rest to the hardworking and shade to those exhausted from the sun. Glassblowers and illusionists often find creative inspiration in Lalaci's rainbows; particularly gifted glass artists and light-weavers who lead worthy lives sometimes find small prisms at their workstations - tokens of Lalaci's favor. His devotees claim that the reflections of rainbows in natural bodies of water create portals to his celestial domain: an enormous, warped glass palace that floats on a cloud across the surface of Elysium.</p>
</>};
const _lamashtu = {hasJL:true,title: "Lamashtu", jsx: <><div className="jumpList" id="faith-lamashtu-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lamashtu-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-lamashtu-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-lamashtu-demonicfiendish-obedience">Demonic/Fiendish Obedience</InnerLink></li><li><InnerLink toTop to="faith-lamashtu-antipaladin-code">Antipaladin Code</InnerLink></li><li><InnerLink toTop to="faith-lamashtu-divine-fighting-technique">Divine Fighting Technique</InnerLink></li><li><InnerLink toTop to="faith-lamashtu-associated-with-lamashtu">Associated with Lamashtu</InnerLink></li><li><InnerLink toTop to="faith-lamashtu-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lamashtu</div><div className="sub">Mother of Monsters</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 92</Link></p>
<Floater format="faithhead" w="Lamashtu" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Madness,Strength,Trickery" s="Cannibalism,Corruption,Deception,Demon (Chaos),Demon (Evil),Ferocity,Insanity,Nightmare,Riot,Thievery,Truth›&#42;" i="Heresy,Oblivion,Possession,Vengeance" w="Falchion" />
<FaithInfo pan="core" otherPan={["tian","demon"]} aoc="Madness, monsters, nightmares" realm="Kurnugia, the Abyss" enemy={["Abadar","Asmodeus","Desna","Iomedae","Rovagug","Sarenrae"]} minions={<><Link to="/monster/barghest">barghests</Link>, <Link to="/subtype/demon">demons</Link>, <Link to="/monster/yeth_hound">yeth hounds</Link></>} herald={<><Link to="/monster/yethazmari">Yethazmari</Link> (a snake-tailed jackal-like fiend)</>} temple="abandoned orphanages, caverns, ruined buildings" days="Night of the Pale (night of grim revelry, December 31)" symbol="Three-eyed jackal" animal="Jackal" color="Red, yellow" cow="Belkzen, Irrisen, Katapesh, Nex, Osirion, River Kingdoms, Varisia, Worldwound" nat="demon" />
<h2 id="faith-lamashtu-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_lamashtu deity="Lamashtu" />
<h2 id="faith-lamashtu-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 78</Link><br/>The recipient can disgorge a servitor monster from her body as a full-round action. The monster views the character as its mother and follows her general commands, although it can't be directly controlled. The exact type of monster spawned is chosen by the GM, but is generally one whose CR is equal to the character's level (or in the case of an NPC, the character's own CR). The monster lives for 9 days, after which it dies in a spectacular shower of gore.</p>
</blockquote>
<h2 id="faith-lamashtu-demonicfiendish-obedience" data-hash-target>Demonic/Fiendish Obedience</h2>
<blockquote>
<p><em><Link to="/feat/demonic_obedience">Demonic Obedience</Link> and <Link to="/feat/fiendish_obedience">Fiendish Obedience</Link> have the same obedience:</em><br/>Engage in a tryst with the sincere intention of being impregnated or impregnating your partner, or sacrifice a creature that has been alive for no more than a week. Gain a +4 profane bonus on saves against insanity, confusion, and polymorph effects.</p>
<h3 id="faith-lamashtu-boons-evangelist-or-demonic-obedience">Boons: Evangelist or Demonic Obedience</h3>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 66</Link></p>
<ol>
<li><strong>Lunatic's Gift (Sp)</strong> <Link to="/spell/lesser_confusion">lesser confusion</Link> 3/day, <Link to="/spell/touch_of_idiocy">touch of idiocy</Link> 2/day, or <Link to="/spell/summon_monster_iii">summon monster III</Link> 1/day</li>
<li><strong>Teratoma (Ex)</strong> You gain a beneficial deformity. Generally, this deformity grants you a secondary natural bite, claw, tail, or tentacle attack dealing 1d6 points of damage (1d4 if you are Small). You gain an additional ability with this extra attack, chosen from the following special features: <Link to="/umr/bleed">bleed</Link> 3, <Link to="/umr/grab">grab</Link>, <Link to="/umr/trip">trip</Link>, or a 5-foot increase to reach with the natural attack.</li>
<li><strong>Third Eye (Su)</strong> A third eye opens in your forehead. This eye grants you darkvision to a range of 60 feet (if you already have darkvision, it extends the range of your darkvision by 60 feet) and a +4 profane bonus on Perception checks. Three times per day, as a swift action you can activate a <Link to="/umr/gaze">gaze</Link> attack that lasts for 1 round. This gaze attack has a range of 30 feet, and it drives those who fail to resist its effects with a Will save permanently insane, as per the spell <Link to="/spell/insanity">insanity</Link> (DC = 10 + half your Hit Dice + your Charisma modifier).</li>
</ol>
<h3 id="faith-lamashtu-boons-exalted">Boons: Exalted</h3>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 66</Link></p>
<ol>
<li><strong>Howling Terror (Sp)</strong> <Link to="/spell/cause_fear">cause fear</Link> 3/day, <Link to="/spell/mad_hallucination">mad hallucination</Link> 2/day, or <Link to="/spell/waters_of_lamashtu">waters of Lamashtu</Link> 1/day</li>
<li><strong>Maddening Thoughts (Su)</strong> Your mind constantly swirls with dark whispers and disturbing thoughts. You gain a +4 profane bonus on saving throws against mind-affecting (compulsion) spells and effects and against divination spells and effects that attempt to read your thoughts. Anyone who targets you with such a spell or effect must succeed at a Will saving throw (DC = 10 + half your Hit Dice + your Wisdom modifier) or take 1d4 points of Wisdom damage.</li>
<li><strong>Monstrous Transformation (Sp)</strong> Once per day, you can cast <Link to="/spell/baleful_polymorph">baleful polymorph</Link> as a swift action, except you change the target into a horribly mutated form of the chosen animal. In addition to the other effects of the spell, the subject is in constant pain due to its twisted and disfigured form, and it takes a -2 penalty on ability checks, attack rolls, damage rolls, saving throws, and skill checks.</li>
</ol>
<h3 id="faith-lamashtu-boons-sentinel">Boons: Sentinel</h3>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 66</Link></p>
<ol>
<li><strong>Ferocious Battler (Sp)</strong> <Link to="/spell/stone_fist">stone fist</Link> 3/day, <Link to="/spell/bears_endurance">bear's endurance</Link> 2/day, or <Link to="/spell/greater_magic_fang">greater magic fang</Link> 1/day</li>
<li><strong>Bestial Jaws (Ex)</strong> Your body has reacted to your faith in the Demon Queen, and as a result, your jaw distends slightly and you grow prominent canines. You gain a bite attack that deals 1d4 points of damage if you're Medium or 1d3 points of damage if you're Small, plus half your Strength bonus. When part of a full attack, the bite attack is made at your full base attack bonus - 5. You can also make a bite attack as part of the action to maintain or break free from a grapple. This attack is resolved before the grapple check is attempted. If the bite attack hits, you gain a +2 bonus on your grapple check and any subsequent grapple checks against the same creature this round.</li>
<li><strong>Scarred Form (Su)</strong> An armor-like epidermis of thick scars covers you. You take a -2 penalty on Charisma checks and Charisma-based skill checks. You gain damage reduction 5/-. If you already had damage reduction with no method of bypass (such as from the barbarian's damage reduction class feature), you instead increase that damage reduction by 5.</li>
</ol>
</blockquote>
<h2 id="faith-lamashtu-antipaladin-code" data-hash-target>Antipaladin Code</h2>
<p>The leaders of Lamashtu's children are proud of their deformities and rage against civilization. They seek to tear the blinders from the eyes of the world and show them the nightmare of nature, the writhing and endlessly fecund truth. Their code is one of bloodshed and howling madness. Its tenets include the following adages.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Antipaladin Creed"><IonItem color="light" slot="header"><IonLabel>Antipaladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>All things are monstrous, and only the weak hide their marks. I show the world as it is.</li>
<li>I will bring the outcasts in from the cold and teach them the taste of victory.</li>
<li>I fill the wombs. I birth the children. I teach our enemies why they fear the night.</li>
<li>I bring madness to the cities, that in their blood and fear they may understand the chaos of the world.</li>
<li>I will spread the Mother's seed. If the blind cannot be taught to see, their children can.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-lamashtu-divine-fighting-technique" data-hash-target><Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link></h2>
<blockquote>
<h3 id="faith-lamashtu-lamashtus-carving">Lamashtu's Carving</h3>
<p><strong>Sources</strong> <Link to="/source/divine_anthology">Divine Anthology</Link></p>
<p>One of the grisliest divine fighting manuals is Fecundity of Corpses, a harrowing tome that depicts the fighting styles favored by the followers of Lamashtu, the Mother of Monsters. In addition to detailing many of the more gruesome rites favored by the Demon Queen, Fecundity of Corpses includes hundreds of techniques recorded in blood by cultists of Lamashtu from across the Inner Sea region. Though no standardized edition of this manual exists because of the cult's discordant hierarchy, each tome manages to perfectly capture similar techniques for sowing fear and blood in Lamashtu's name.</p>
<p><strong>Initial Benefit:</strong> As a standard action, you can make a single attack with a falchion or a kukri in order to deal <Link to="/rule/bleed">bleed</Link> damage to the target. When you make this attack, you do not apply your ability modifier (normally Strength, but potentially other modifiers) to the hit point damage dealt by your attack - instead, add an amount of bleed damage equal to this modifier. The bleeding can be stopped by a successful DC 15 Heal check or any amount of magical healing. Bleed damage from this benefit doesn't stack with itself.</p>
<p><strong>Advanced Prerequisite:</strong> Strength 13, <Link to="/feat/dazing_assault">Dazing Assault</Link>, <Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link>, <Link to="/feat/power_attack">Power Attack</Link></p>
<p><strong>Advanced Benefit:</strong> Whenever you hit a bleeding creature with a melee attack using a falchion or a kukri, that creature must succeed at a Fortitude save (DC = 10 + your base attack bonus) or become <Link to="/misc/staggered">staggered</Link> for 1 round. Multiple attacks do not cause this condition to stack, and a creature that successfully saves against this staggering effect is immune to this effect for 1 round.</p>
</blockquote>
<h2 id="faith-lamashtu-associated-with-lamashtu" data-hash-target>Associated with Lamashtu</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Alchemist<ul>
<li><Link to="/arc-alchemist/beastmorph">Beastmorph</Link></li>
</ul>
</li>
<li>Cavalier<ul>
<li><Link to="/arc-cavalier/beast_rider">Beast Rider</Link></li>
</ul>
</li>
<li>Fighter<ul>
<li><Link to="/arc-fighter/savage_warrior">Savage Warrior</Link></li>
</ul>
</li>
<li>Summoner<ul>
<li><Link to="/arc-summoner/evolutionist">Evolutionist</Link></li>
</ul>
</li>
<li>Witch<ul>
<li><Link to="/arc-witch/beast_bonded">Beast-Bonded</Link></li>
</ul>
</li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/deformed">Deformed</Link></li>
<li><Link to="/trait/mothers_rage">Mother's Rage</Link></li>
<li><Link to="/trait/mothers_teeth">Mother's Teeth</Link></li>
<li><Link to="/trait/opportune_slayer">Opportune Slayer</Link></li>
<li><Link to="/trait/unhinged_mentality">Unhinged Mentality</Link></li>
<li><Link to="/trait/voice_of_monsters">Voice of Monsters</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/destroy_identity">Destroy Identity</Link></li>
<li><Link to="/feat/fearsome_finish">Fearsome Finish</Link></li>
<li><Link to="/feat/lamashtus_mark">Lamashtu's Mark</Link></li>
<li><Link to="/feat/nightmare_scars">Nightmare Scars</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/anthropomorphic_animal">Anthropomorphic Animal</Link></li>
<li><Link to="/spell/blade_of_dark_triumph">Blade of Dark Triumph</Link></li>
<li><Link to="/spell/demon_dream">Demon Dream</Link></li>
<li><Link to="/spell/litany_of_madness">Litany of Madness</Link></li>
<li><Link to="/spell/monstrous_extremities">Monstrous Extremities</Link></li>
<li><Link to="/spell/summon_barghest_i">Summon Barghest I</Link></li>
<li><Link to="/spell/summon_barghest_ii">Summon Barghest II</Link></li>
<li><Link to="/spell/teratoid_caress">Teratoid Caress</Link></li>
<li><Link to="/spell/vision_of_lamashtu">Vision of Lamashtu</Link></li>
<li><Link to="/spell/waters_of_lamashtu">Waters of Lamashtu</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Altar<ul>
<li><Link to="/magic-altar/altar_of_lamashtu">Altar of Lamashtu</Link></li>
</ul>
</li>
<li>Armor<ul>
<li><Link to="/magic-armor/pelt_of_the_demon_mother">Pelt of the Demon Mother</Link></li>
</ul>
</li>
<li>Weapons<ul>
<li><Link to="/magic-weapon/bonespur_dagger">Bonespur Dagger</Link></li>
<li><Link to="/magic-weapon/fanged_falchion">Fanged Falchion</Link></li>
<li><Link to="/magic-weapon/jackals_blade">Jackal's Blade</Link></li>
<li><Link to="/magic-weapon/redlusts_daughter">Redlust's Daughter</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/demon_mothers_mask">Demon Mother's Mask</Link></li>
<li><Link to="/magic-wondrous/gutbite_belt">Gutbite Belt</Link></li>
<li><Link to="/magic-wondrous/mortuary_mask">Mortuary Mask</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/swaithe">Swaithe</Link></li>
<li><Link to="/monster/yethazmari">Yethazmari</Link> (Herald)›</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_5_sins_of_the_saviors">Pathfinder #5: Sins of the Saviors pg. 71</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li><Link to="/template/fiendish">Fiendish</Link> <Link to="/monster/worg">Worg</Link> - CE</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/barghest">Barghest</Link> - CE (chaotic subtype instead of lawful)</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_viii">Summon Monster VIII</Link></strong><ul>
<li><Link to="/monster/warped_one">Warped One</Link> - CE</li>
<li><Link to="/monster/nightmare">Nightmare</Link> - NE</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-lamashtu-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 99</Link></p>
<h4 id="faith-lamashtu-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/nightmare">Nightmare</Link> can be prepared as a 6th-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/baleful_polymorph">Baleful Polymorph</Link> can be prepared as a 5th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-lamashtu-druid">Druid</h4>
<ul>
<li><em>Baleful Polymorph</em> can be prepared as a 5th-level spell</li>
</ul>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 99</Link></p>
<ul>
<li>Druids and Rangers can use <Link to="/spell/summon_natures_ally">summon nature's ally</Link> spells to summon fiendish animals from the same level summon monster list.</li>
</ul>
</blockquote>
<h2 id="faith-lamashtu-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 66</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 6</Link><br/>Lamashtu appears as a heavily pregnant human woman with the head of a three-eyed jackal, a raven's wings, a snake's tail, and a vulture's feet. Her distended belly is crisscrossed with ragged scars, and she wields twin blades - Chillheart (a blade made of sentient ice) and Redlust (a blade made of sentient fire). The length of these blades can vary from <Link to="/eq-weapon/kukri">kukri</Link> to <Link to="/eq-weapon/falchion">falchion</Link>; in art, she is often depicted with kukris, but in battle, she prefers to wield both as falchions with horrific skill.</p>
<p>Lamashtu revels in destroying the most innocent, whether by defiling their flesh or tainting their minds. To her, a nursery is a banquet. Although she is a fertility goddess and mothers who pray to her are in fact more likely to survive childbirth, their offspring are inevitably tainted. She is called the Demon Mother, the Demon Queen, and the Mother of Monsters, though despite her titles, she is not the creator of the demon race, merely the first of their kind to achieve true godhood.</p>
</>};
const _lanishra = {hasJL:true,title: "Lanishra", jsx: <><div className="jumpList" id="faith-lanishra-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lanishra-associated-with-lanishra">Associated with Lanishra</InnerLink></li><li><InnerLink toTop to="faith-lanishra-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lanishra</div><div className="sub">The Slavelord</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Lanishra" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Nobility,Strength" s="Demon (Chaos),Demon (Evil),Resolve,Slavery,Tyranny" w="Heavy flail" />
<FaithInfo pan="orc" aoc="Slavery, subjugation, tyranny" symbol="Sabre-tooth tiger skull" animal="Sabre-toothed tiger" color="Green, purple" />
<h2 id="faith-lanishra-associated-with-lanishra" data-hash-target>Associated with Lanishra</h2>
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
<h2 id="faith-lanishra-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/belkzen_hold_of_the_orc_hordes">Belkzen, Hold of the Orc Hordes pg. 28</Link><br/>Lanishra is the orc god of rulership. He assures orcs of their inherent superiority over all other humanoids, and over most other creatures as well. The Slavelord does not believe in peers, teaching that in all relationships one party is superior to the other. An orc must know his place in the pecking order, but he must never be satisfied unless he's at the top. For a follower of Lanishra, it's better to be feared than loved, for only those who can dominate others deserve to lead.</p>
<p>Lanishra is depicted as an orc chieftain, richly attired (for an orc), but armed for a fight. His favored weapon is the war flail: a mockery of the farmer's tool, unsuitable for threshing grain but ideal for flaying those who disobey him or deign to think themselves his better. Lanishra teaches that a warrior's job is to excel at warfare and that manual labor is beneath him. The reward for a warrior's work is the free acquisition of the goods produced by those he conquers - both from their past labors and those carried out under his whip. Lanishra's philosophy is most at odds with those of <Link to="/faith/nulgreth">Nulgreth</Link> and <Link to="/faith/zagresh">Zagresh</Link>, who would rather kill than enslave. Yet his fiercest rival is <Link to="/faith/verex">Verex</Link>, whose desire for slaves equals the Slavelord's; despite their shared goal, the two rarely get along.</p>
</>};
const _lao_shu_po = {hasJL:true,title: "Lao Shu Po", jsx: <><div className="jumpList" id="faith-lao_shu_po-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lao_shu_po-associated-with-lao-shu-po">Associated with Lao Shu Po</InnerLink></li><li><InnerLink toTop to="faith-lao_shu_po-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lao Shu Po</div><div className="sub">Old Rat Woman</div></div>
<p><strong>Sources</strong> <Link to="/source/dragon_empires_gazetteer">Dragon Empires Gazetteer pg. 58</Link></p>
<Floater format="faithhead" w="Lao Shu Po~Lao%20Shu%20Po" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Animal,Darkness,Evil,Luck,Trickery" s="Curse,Daemon,Fur,Greed,Loss,Night,Thievery" w="Dagger" />
<FaithInfo pan="tian" aoc="Night, rats, thieves" symbol="Curled and emaciated rat" animal="Rat" cow="Darklands, Goka, Kwanlai, Minata, Shenmen, Wanshou" nat="Rat" />
<h2 id="faith-lao_shu_po-associated-with-lao-shu-po" data-hash-target>Associated with Lao Shu Po</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Weapon<ul>
<li><Link to="/magic-weapon/feast_of_rats">Feast of Rats</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-lao_shu_po-description" data-hash-target>Description</h2>
<p>Lao Shu Po, or Old Rat Woman, was not always a goddess. Once, long ago, she was simply a rat, skulking in the shadows. When <Link to="/faith/fumeiyoshi">Fumeiyoshi</Link> killed his brother <Link to="/faith/tsukiyo">Tsukiyo</Link>, Lao Shu Po crept into the moon god's grave to feed on Tsukiyo's corpse. She absorbed some of Tsukiyo's divine power, such that when Tsukiyo was returned to life and Fumeiyoshi was banished from heaven, she was able to steal the portfolio of night from Fumeiyoshi, becoming the goddess of night, thieves, and rats. Lao Shu Po is the patron of thieves and of many wayangs, who pray to her to hide their activities in the dark of night. Lao Shu Po appears as an old hag or as an immense, six-legged rat.</p>
</>};
const _libicocco = {hasJL:true,title: "Libicocco", jsx: <><div className="jumpList" id="faith-libicocco-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-libicocco-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-libicocco-associated-with-libicocco">Associated with Libicocco</InnerLink></li><li><InnerLink toTop to="faith-libicocco-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Libicocco</div><div className="sub">Prideful Lady of the Winds</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Libicocco" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Air,Destruction,Evil,Law" s="Catastrophe,Devil (Evil),Devil (Law),Rage,Wind" w="Scimitar" />
<FaithInfo pan="malebranche" aoc="Rage, violence, wind" symbol="Windstorm and clouds" animal="Falcon" color="Blue, white" />
<h2 id="faith-libicocco-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_libicocco deity="Libicocco" />
<h2 id="faith-libicocco-associated-with-libicocco" data-hash-target>Associated with Libicocco</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-libicocco-description" data-hash-target>Description</h2>
<p>It is said that the Prideful Lady of the Winds was once part of an ancient alliance of four malebranche dedicated to conquering entire planets on the Material Plane. She broke with her now-slain allies to pursue the utter destruction of all that's good.</p>
</>};
const _lissala_pre_earthfall = {hasJL:true,title: "Lissala (pre-Earthfall)", jsx: <><div className="jumpList" id="faith-lissala_pre_earthfall-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lissala_pre_earthfall-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lissala (pre-Earthfall)</div><div className="sub">The Order of Virtue</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_123_the_flooded_cathedral">Pathfinder #123: The Flooded Cathedral pg. 71</Link></p>
<Floater format="faithhead" w="Lissala" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Knowledge,Law,Nobility,Rune" s="Language,Leadership,Memory,Thought,Wards" w="Whip" />
<FaithInfo pan="azlanti" aoc="Duty, fate, reward for service, and runes" symbol="Seven-pointed star" />
<h2 id="faith-lissala_pre_earthfall-description" data-hash-target>Description</h2>
<p>In ancient Azlant, Lissala taught the philosophical concept of the seven virtues of rule. She found worshipers among those who dedicated their live and work to law and the revelation of knowledge. Her priests integrated themselves into universities and legislatures, working tirelessly at their personal research projects while attempting to draw other scholarly believers to the faith. Lissala taught the great importance of law and obedience, though in Azlant she hadn't yet embraced the cruelty of sin magic. Lissala's faith wasn't understood by many at first. As the empire grew, so did the number of her faithful, but even during this time, she was still only a minor deity. It wasn't until Xin was exiled and founded Thassilon on the shores of Avistan that her faith saw a renaissance. It was then, over time, that Lissala embraced condescension, evil, and violence, and rose to become a true god.</p>
<p>Toward the end of Azlant, the cults of Lissala that didn't follow Xin to Thassilon and chose to continue worshiping Lissala as they always had greatly dwindled in number. Thassilonian cults of Lissala often sent missionaries back to Azlant to exterminate the cults there that they now regarded as heretical.</p>
<p>Some Lissalan cults found <Link to="/faith/sicva">Sicva's</Link> dominating dogma enticing and would sometimes work with her devotees, as both groups recognized the importance of duty and structure.</p>
</>};
const _lissala = {hasJL:true,title: "Lissala", jsx: <><div className="jumpList" id="faith-lissala-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lissala-associated-with-lissala">Associated with Lissala</InnerLink></li><li><InnerLink toTop to="faith-lissala-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lissala</div><div className="sub">The Sihedron Scion</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 316</Link></p>
<Floater format="faithhead" w="Lissala" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Knowledge,Law,Nobility,Rune" s="Devil (Evil),Devil (Law),Hubris (Nobility)&#42;,Language,Leadership,Legislation (Law),Legislation (Rune),Memory,Sovereignty,Thought,Wards" w="Whip" />
<FaithInfo pan="other" aoc="Obedience, reward of service, runes" symbol="Sihedron" animal="Snake" color="Gold, green" />
<h2 id="faith-lissala-associated-with-lissala" data-hash-target>Associated with Lissala</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/loreseeker">Loreseeker</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/lissalan_snake_sigil">Lissalan Snake Sigil</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_65_into_the_nightmare_rift">Pathfinder #65: Into the Nightmare Rift pg. 75</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li><Link to="/template/advanced">Advanced</Link> <Link to="/monster/kyton">Kyton Evangelist</Link> - LE (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
<li><Link to="/monster/dark_naga">Dark Naga</Link> - LE</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-lissala-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_65_into_the_nightmare_rift">Pathfinder #65: Into the Nightmare Rift pg. 75</Link></p>
<h4 id="faith-lissala-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/sepia_snake_sigil">Sepia Snake Sigil</Link> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/explosive_runes">Explosive Runes</Link> can be prepared as a 3rd-level spell</li>
</ul>
<h2 id="faith-lissala-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 235</Link><br/>Lissala was a goddess of runes, fate, and the reward of service, a being of harsh duty and obedience who rewarded her followers well. Her faith was strongest in the ancient empire of Thassilon, and shrines and temples to her can still be found hidden in remote Thassilonian ruins in Varisia and Belkzen. As Thassilon grew more decadent, so did Lissala's faithful - her cult was known for its flagellations, mortifications of the flesh, and extravagant "Feasts of Sigils" on high holidays.</p>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 174</Link><br/>Lissala is the goddess of harsh duty, fate, obedience, and runes, but her time on Golarion has long since passed. With the fall of the empires of Azlant and Thassilon, her worship all but vanished for thousands of years, and only recently has it been rekindled in the Inner Sea region.</p>
</>};
const _llamolaek = {hasJL:true,title: "Llamolaek", jsx: <><div className="jumpList" id="faith-llamolaek-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-llamolaek-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-llamolaek-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Llamolaek</div><div className="sub">The Ascended</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Llamolaek" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Air,Evil,Liberation,Strength" s="Daemon,Ferocity,Freedom,Wind" w="Whip" />
<FaithInfo pan="daemon" aoc="Rebirth, rites of passage, transformation" symbol="Burning eye and tentacles" animal="Moth" color="Blue, silver" />
<h2 id="faith-llamolaek-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_llamolaek deity="Llamolaek" />
<h2 id="faith-llamolaek-description" data-hash-target>Description</h2>
<p>Llamolaek, the Ascended, appears as a massive golden one-eyed fiend. He wages a lengthy conflict against the divs, and hopes someday to have used resources gained from this war to advance his own power.</p>
</>};
const _lorcan = {hasJL:true,title: "Lorcan", jsx: <><div className="jumpList" id="faith-lorcan-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lorcan-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-lorcan-associated-with-lorcan">Associated with Lorcan</InnerLink></li><li><InnerLink toTop to="faith-lorcan-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lorcan</div><div className="sub">The Red Reply</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Lorcan" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Healing,Law,Repose" s="Devil (Evil),Devil (Law),Resurrection,Souls,Undead" w="Short sword" />
<FaithInfo pan="dukes" aoc="Blood, rebirth, undeath" symbol="Bloody bassinet" animal="Pelican" color="Red, white" />
<h2 id="faith-lorcan-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_lorcan deity="Lorcan" />
<h2 id="faith-lorcan-associated-with-lorcan" data-hash-target>Associated with Lorcan</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-lorcan-description" data-hash-target>Description</h2>
<p>The Red Reply wages war in the shared Revenant Court for the souls of the vampiric worshipers of Malebolge.</p>
</>};
const _lorris = {hasJL:true,title: "Lorris", jsx: <><div className="jumpList" id="faith-lorris-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lorris-associated-with-lorris">Associated with Lorris</InnerLink></li><li><InnerLink toTop to="faith-lorris-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lorris</div><div className="sub">The Savior Hound</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Lorris" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Community,Good,Liberation,Protection" s="Agathion,Defense,Family,Freedom" w="Shortspear" />
<FaithInfo pan="empyreal" aoc="Charity, the disadvantaged, volunteering" symbol="Howling dog on coin" animal="Hound" color="Brown, gold" />
<h2 id="faith-lorris-associated-with-lorris" data-hash-target>Associated with Lorris</h2>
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
<h2 id="faith-lorris-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>Lorris appears as a man with a white dog's head. His agents watch over beggars, the orphaned, and the poor, and encourage those with comfort to give to those less fortunate.</p>
</>};
const _lorthact = {hasJL:true,title: "Lorthact", jsx: <><div className="jumpList" id="faith-lorthact-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lorthact-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-lorthact-associated-with-lorthact">Associated with Lorthact</InnerLink></li><li><InnerLink toTop to="faith-lorthact-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lorthact</div><div className="sub">The Unraveler</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Lorthact" m="Lorthact" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Law,Magic,Trickery" s="Arcane,Deception,Devil (Evil),Devil (Law),Thievery" w="Quarterstaff" />
<FaithInfo pan="dukes" aoc="Exiles, scholars, theories" symbol="Staff wrapped in scrolls" animal="Chameleon" color="Blue, red" />
<h2 id="faith-lorthact-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_lorthact deity="Lorthact" />
<h2 id="faith-lorthact-associated-with-lorthact" data-hash-target>Associated with Lorthact</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-lorthact-description" data-hash-target>Description</h2>
<p>Exiled from Hell to the Material Plane, Lorthact the Unraveler appears as a handsome devil in his true form, but he prefers to hide within the flesh and mind of a mortal host.</p>
</>};
const _losarkur = {hasJL:true,title: "Losarkur", jsx: <><div className="jumpList" id="faith-losarkur-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-losarkur-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-losarkur-associated-with-losarkur">Associated with Losarkur</InnerLink></li><li><InnerLink toTop to="faith-losarkur-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Losarkur</div><div className="sub">Beastlord of Avernus</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Losarkur" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Nobility" s="Devil (Evil),Devil (Law),Feather,Fur,Slavery" w="Club" />
<FaithInfo pan="dukes" aoc="Dominance, hounds, punishment" symbol="Cudgel and leash" animal="Hound" color="Brown, gray" />
<h2 id="faith-losarkur-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_losarkur deity="Losarkur" />
<h2 id="faith-losarkur-associated-with-losarkur" data-hash-target>Associated with Losarkur</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-losarkur-description" data-hash-target>Description</h2>
<p>The Beastlord of Avernus breeds packs of hell hounds and other beasts for Hell's armies and hunts.</p>
</>};
const _lymnieris = {hasJL:true,title: "Lymnieris", jsx: <><div className="jumpList" id="faith-lymnieris-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lymnieris-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-lymnieris-associated-with-lymnieris">Associated with Lymnieris</InnerLink></li><li><InnerLink toTop to="faith-lymnieris-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lymnieris</div><div className="sub">The Auroral Tower</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Lymnieris" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Community,Good,Law,Protection" s="Archon (Good),Archon (Law),Friendship,Lust,Purity" w="Longsword" />
<FaithInfo pan="empyreal" aoc="Prostitution, rites of passage, virginity" symbol="White-hooded profile" animal="Rabbit" color="Red, white" />
<h2 id="faith-lymnieris-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_lymnieris deity="Lymnieris" />
<h2 id="faith-lymnieris-associated-with-lymnieris" data-hash-target>Associated with Lymnieris</h2>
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
<h2 id="faith-lymnieris-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 18</Link><br/>Lymnieris teaches that the passage from one state of being to another is a sacred time in every mortal's life. He is thought to have originally been a <Link to="/monster/planetar">planetar</Link>, as evidenced by the empyreal lord's tall stature, emerald green skin, and four white wings. His hard, radiant body is always coated in a thin sheen of perspiration, and he carries no weapons, instead wielding in one of his delicate hands a great white shield made of celestial ivory.</p>
<p>Lymnieris and his agents sometimes come to the aid of good-hearted virgins pressed into marriage or threatened with being deflowered against their will, as well as those devotees who wish to fulfill their sexual desires but who are restrained by culture or tradition. Any individual on the threshold of a major personal change may call on Lymnieris for aid. Prostitutes who work lawfully and willingly out of love for their profession also worship Lymnieris, and those forced into carnal service pray to him for salvation.</p>
<p>Lymnieris lives in a palace made of blue agate in Heaven, where he often entertains the visiting Arshea.</p>
</>};
const _lythertida = {hasJL:true,title: "Lythertida", jsx: <><div className="jumpList" id="faith-lythertida-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-lythertida-associated-with-lythertida">Associated with Lythertida</InnerLink></li><li><InnerLink toTop to="faith-lythertida-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Lythertida</div><div className="sub">The Voiceless Tragedy</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Lythertida" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Community,Death,Good,Healing" s="Agathion,Family,Friendship,Restoration" v="v" w={<><Link to="/rule/unarmed_strike">Unarmed strike</Link></>} />
<FaithInfo pan="empyreal" aoc="Idealism, potential, young death" symbol="Eye with a single tear" animal="Hummingbird" color="Blue, green" />
<h2 id="faith-lythertida-associated-with-lythertida" data-hash-target>Associated with Lythertida</h2>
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
<h2 id="faith-lythertida-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>The Voiceless Tragedy and her celestial agents watch over and console the frightened spirits of the prematurely deceased.</p>
</>};
const _maat = {hasJL:true,title: "Maat", jsx: <><div className="jumpList" id="faith-maat-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-maat-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Maat</div><div className="sub">The Feather of Truth</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 70</Link></p>
<Floater format="faithhead" w="Maat" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Knowledge,Law,Protection,Void,Weather" s="Inevitable,Judgment,Purity,Seasons,Stars,Thought" w="Starknife" />
<FaithInfo pan="osirion" aoc="Justice, law, order, truth" symbol="Blue ostrich feather" animal="Leopard" />
<h2 id="faith-maat-description" data-hash-target>Description</h2>
<p>When the universe was created, it was given an innate harmony, and the goddess Maat is the guardian of this cosmic order. She is a deity of balance, justice, law, and truth, and is responsible for the uniform movement of the celestial bodies through the sky and the ordered procession of seasons. Ancient Osirians believed that the legitimacy and efficacy of a pharaoh's reign were dependent on upholding the concepts embodied by Maat, and to prevent the universe from dissolving into chaos, this order must be constantly renewed and preserved by both humans and the gods.</p>
<p>Maat is the daughter of <Link to="/faith/ra">Ra</Link>, sister of <Link to="/faith/bastet">Bastet</Link>, <Link to="/faith/hathor">Hathor</Link>, and <Link to="/faith/sekhmet">Sekhmet</Link>, and the wife of <Link to="/faith/thoth">Thoth</Link>. Maat presides over the councils of the gods, being impartial, honest, and fair, and she assists <Link to="/faith/pharasma">Pharasma</Link> in the judgment of souls as they pass on into the afterlife. As the upholder of cosmic order, Maat is opposed to both <Link to="/faith/set">Set</Link> and <Link to="/faith/apep">Apep</Link>, who work to bring about chaos and entropy. Maat usually appears as a woman with a blue ostrich feather on her head. She is often depicted with winged arms, holding an ankh and a was scepter, symbols of life and power, respectively. Her sacred animal is the leopard, because the pattern on its coat represents the stars in the night sky. Paladins often worship Maat as the embodiment of justice, and monks and oracles revere the cosmic truth she embodies.</p>
</>};
const _maeha = {hasJL:true,title: "Maeha", jsx: <><div className="jumpList" id="faith-maeha-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-maeha-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-maeha-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Maeha</div><div className="sub">The Father of False Words</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 110</Link></p>
<Floater format="faithhead" w="Maeha" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Darkness,Evil,Law,Void" s="Isolation,Loss,Night,Stars" w="Net" />
<FaithInfo pan="asura" aoc="Abduction, isolation, propaganda" />
<h2 id="faith-maeha-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_maeha deity="Maeha" />
<h2 id="faith-maeha-description" data-hash-target>Description</h2>
<p>Maeha, the Father of False Words, gathers abandoned demiplanes into an astral constellation known as the Haven of Lost Hope. He appears as a night-black serpent with a row of 13 whispering faces along his upper belly.</p>
</>};
const _magdh = {hasJL:true,title: "Magdh", jsx: <><div className="jumpList" id="faith-magdh-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-magdh-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-magdh-associated-with-magdh">Associated with Magdh</InnerLink></li><li><InnerLink toTop to="faith-magdh-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Magdh</div><div className="sub">The Three</div></div>
<p><strong>Sources</strong> <Link to="/source/the_first_world_realm_of_the_fey">The First World, Realm of the Fey pg. 28</Link></p>
<Floater format="faithhead" w="Magdh" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Knowledge,Law,Luck,Rune" s="Curse,Fate,Thought,Wards" w="Scythe" />
<FaithInfo pan="eldest" aoc="Complexity, fate, triplets" symbol="Green three-pointed knot" animal="Multi-headed animals" color="Blue, green" />
<h2 id="faith-magdh-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_magdh deity="Magdh" />
<h2 id="faith-magdh-associated-with-magdh" data-hash-target>Associated with Magdh</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetype<ul>
<li>Monk<ul>
<li><Link to="/arc-monk/nornkith">Nornkith</Link></li>
</ul>
</li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/shaper_of_reality">Shaper of Reality</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/fey_friend">Fey Friend</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/threefold_face">Threefold Face</Link></li>
<li><Link to="/spell/threefold_form">Threefold Form</Link></li>
<li><Link to="/spell/threefold_sight">Threefold Sight</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Rod<ul>
<li><Link to="/magic-rod/rod_of_the_thriceborn_normal">Rod of the Thriceborn (normal)</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/charm_of_the_thriceborn">Charm of the Thriceborn</Link></li>
<li><Link to="/magic-wondrous/ribbon_of_the_three">Ribbon of the Three</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-magdh-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/legacy_of_the_first_world">Legacy of the First World pg. 25</Link></p>
<h4 id="faith-magdh-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/threefold_aspect">Threefold Aspect</Link> can be prepared as a 4th-level spell</li>
<li><Link to="/spell/threefold_face">Threefold Face</Link> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/threefold_sight">Threefold Sight</Link> can be prepared as a 3rd-level spell</li>
</ul>
<blockquote>
<h4 id="faith-magdh-cleric">Cleric</h4>
<ul>
<li><Link to="/spell/moment_of_prescience">Moment of Prescience</Link> can be prepared as a 8th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-magdh-description" data-hash-target>Description</h2>
<p>If Pharasma is the goddess of fate, then Magdh is the patron of foreknowledge - and the complications that arise from it. While other Eldest focus on gathering or controlling secrets, time, or forbidden information, Magdh watches the endless tangled lines and interplay between rippling realities, following chains of events back to their origins and into strange culminations on distant planes. She is a seer among seers, the mother of paradox, and even the other Eldest sometimes beseech her for interpretations of her maddeningly opaque visions, for it's said that in her forest pools Magdh has glimpsed the ends of all things, including the Eldest themselves.</p>
<p>Magdh, often known simply as the Three, takes the form of a robed humanoid woman with three faces set equidistantly around her head, the hair framing those faces by turns black, red, and blonde. These faces swivel to address the object of her attention at seemingly random intervals, sometimes mid-sentence, spinning her head in complete circles without apparent ill effect. Though not actually a collective consciousness like <Link to="/faith/shyka">Shyka</Link>, Madgh's faces appear to represent different aspects of her personality, though not always the same one; a supplicant who notices the red-haired face radiating maternal affection in one interaction might attempt to curry favor with it the next time, only to find it personifying rage or humor. When necessary, Magdh has even been known to split into three separate women in order to accomplish some task, yet the Eldest often seems reserved or less lucid for a time following such separations.</p>
</>};
const _magrim = {hasJL:true,title: "Magrim", jsx: <><div className="jumpList" id="faith-magrim-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-magrim-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-magrim-paladin-code">Paladin Code</InnerLink></li><li><InnerLink toTop to="faith-magrim-associated-with-magrim">Associated with Magrim</InnerLink></li><li><InnerLink toTop to="faith-magrim-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Magrim</div><div className="sub">The Taskmaster</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Magrim" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Earth,Law,Repose,Rune" s="Ancestors,Inevitable,Souls,Wards" w="light_&gt;Hammer" />
<FaithInfo pan="dwarf" aoc="Death, fate, underworld" symbol="Rune-carved cave entrance" animal="Mole" color="Black, white" cow="Highhelm, Larrad, Janderhoff, Rolgrimmdur, Tar-Kazmukh, Undercroft" nat="Five Kings Mountains, dwarf" />
<h2 id="faith-magrim-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_magrim deity="Magrim" />
<h2 id="faith-magrim-paladin-code" data-hash-target>Paladin Code</h2>
<p>Magrim places order and unchanging dependability above benevolence, but as the keeper of the dwarven afterlife and patron of the dead, he also insists on respect and security for the tombs of his faithful and those buried in keeping with his teachings. Thus, a small number of holy warriors periodically arise from the ranks of his most devout agents to protect tombs from the ravages of undead and prevent the spread of undeath from interfering with their demigod's goals. While all paladins of Magrim serve the demigod in their own way, each is also dedicated to this code.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Paladin Creed"><IonItem color="light" slot="header"><IonLabel>Paladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>The dead have earned their peace. I shall see them put to rest with respect, and do my utmost to keep their graves and tombs honored and undisturbed.</li>
<li>Should some force or custom insist on treating the graves of the passed as anything other than a place of quiet memorial, I shall do all in my power to end this practice.</li>
<li>The undead have stepped out of the natural order of life and death, and they threaten the sanctity of the grave. I shall seek to destroy them when possible, and keep them from the resting places of others.</li>
<li>Rituals, magic, and tortures that damage the soul undo the work of the Taskmaster. I will destroy those who use these methods, and seek to repair those who have fallen victim to these crimes.</li>
<li>Though I shall not do the work for them, I shall aid others in completing tasks that are important to them whenever it is possible and moral, so that they will not go to the grave with unfinished business.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-magrim-associated-with-magrim" data-hash-target>Associated with Magrim</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/gifted_medium">Gifted Medium</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/invigorating_repose">Invigorating Repose</Link></li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-magrim-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 43</Link></p>
<h4 id="faith-magrim-cleric-oracle-warpriest">Cleric, Oracle, Warpriest</h4>
<ul>
<li><Link to="/spell/arcane_mark">Arcane Mark</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/disrupt_undead">Disrupt Undead</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/symbol_of_mirroring">Symbol of Mirroring</Link> can be prepared as a 2nd-level spell</li>
<li><Link to="/spell/brand_greater">Brand, Greater</Link> can be prepared as a 4th-level spell</li>
<li><Link to="/spell/firebrand">Firebrand</Link> can be prepared as a 7th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-magrim-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 42</Link><br/>Known as the Taskmaster, Magrim oversees ensuring that dwarven souls have appropriate, fulfilling tasks in life and are prepared for the next step of their existence after death. When dwarves fall short of this state of readiness, Magrim seeks to reshape them through whatever means are necessary to allow them to fulfill their roles. In life, the purpose of these tasks is to build something great and feel satisfaction in having done so, while the labors Magrim provides in the afterlife are meant to give the souls of departed dwarves eternal purpose and contentment.</p>
<p>Magrim is not a divinity who revels in complex plans or obscure destinies, instead preferring to act as straightforwardly as possible. As a lawgiver and overseer of the dead, Magrim believes in ensuring that all creatures have the tools needed to do all the things asked of them. While Torag created the dwarven race at his forge and sends them riddles and omens to help guide them, it was the more staid Magrim who taught the first dwarves how to properly commune with their gods.</p>
<p>Magrim is also the keeper of a series of named runes, which he uses to judge the qualities and temper of a dwarven soul before bringing it before <Link to="/faith/pharasma">Pharasma</Link>. Each rune has its own power related to a specific concept and, on rare occasions, Magrim loans such runes out to his most faithful followers to aid them in accomplishing specific tasks. However, most runes in the possession of his church are holy runeplates, infused with the power of runes as taught to his followers, but not the true runes Magrim carries for his own use.</p>
<p>Magrim is depicted as an ancient dwarf with black iron skin and molten orange eyes. His head is bald, and the white hair of his beard is woven into multiple braids of varying thickness. He wears a thick blacksmith's apron made of stone and holds a red-hot blacksmith's hammer in his rune-carved stone blacksmith's gloves.</p>
</>};
const _mahathallah = {hasJL:true,title: "Mahathallah", jsx: <><div className="jumpList" id="faith-mahathallah-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mahathallah-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mahathallah-associated-with-mahathallah">Associated with Mahathallah</InnerLink></li><li><InnerLink toTop to="faith-mahathallah-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mahathallah</div><div className="sub">Dowager of Illusions</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_99_dance_of_the_damned">Pathfinder #99: Dance of the Damned pg. 74</Link></p>
<Floater format="faithhead" w="Mahathallah" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Death,Evil,Law,Trickery" s="Deception,Devil (Evil),Devil (Law),Thievery,Undead" w="Net" />
<FaithInfo pan="queens" aoc="Death, fate, vanity" symbol="Bejeweled skeletal hand" animal="Dragonfly" color="Gold, ivory" />
<h2 id="faith-mahathallah-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mahathallah deity="Mahathallah" />
<h2 id="faith-mahathallah-associated-with-mahathallah" data-hash-target>Associated with Mahathallah</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/create_drug">Create Drug</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_99_dance_of_the_damned">Pathfinder #99: Dance of the Damned pg. 75</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li><Link to="/monster/forlarren">Forlarren</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/achaierai">Achaierai</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_viii">Summon Monster VIII</Link></strong><ul>
<li><Link to="/monster/cabal_devil">Cabal Devil</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-mahathallah-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_99_dance_of_the_damned">Pathfinder #99: Dance of the Damned pg. 74</Link></p>
<h4 id="faith-mahathallah-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/ghost_sound">Ghost Sound</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/prestidigitation">Prestidigitation</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/disguise_self">Disguise Self</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/minor_image">Minor Image</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/major_image">Major Image</Link> can be prepared as a 3rd-level spell</li>
</ul>
<h2 id="faith-mahathallah-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 68</Link><br/>Mahathallah knows she will die - she has seen it.</p>
<p>As a powerful psychopomp in the courts of the Boneyard, she aided Pharasma in judging countless souls. Generations, entire millennia, and whole worlds of spirits passed through her court en route to their afterlives. Mortals called Mahathallah the Maiden of Mists, whose gaze pierced any veil and whose whisper parted any fog. She never sought praise, but she came to be worshiped nonetheless as one of the mysterious leaders of her kind: a psychopomp usher. Though her mistress, <Link to="/faith/pharasma">Pharasma</Link>, the Lady of Graves, never said as much, she was pleased. Mahathallah, however, could never entirely accept the prayers offered in her name. Her faithful claimed she knew every beginning, every act, and every end, but that wasn't true. Mahathallah knew of every mortal's demise and could predict the dooms of far greater beings - but to her own end she was utterly blind.</p>
<p>Eventually, Pharasma pulled back the illusions of time and revealed Mahathallah's final moment. The Maiden of Mists had never understood the fear mortals associated with death, so she was unprepared for the terror she would face upon witnessing the end of her own immortality.</p>
<p>And Mahathallah fled.</p>
<p>Ultimately, Mahathallah's flight drove her to one of existence's deepest pits: Hell itself. Only Mahathallah knows what <Link to="/faith/asmodeus">Asmodeus</Link> promised, but the Prince of Darkness calmed her as no other could. Ancient as only a deity can be, Mahathallah now turns her vision to the service of Hell, the Maiden of Mists no longer, but the Dowager of Illusions.</p>
<p>Mahathallah numbers among the nobility of Hell as the most elusive of the four demigoddesses known as the Queens of the Night. Her appearance endlessly shifts between that of a youthful, though cadaverous, angel wearing a dusk-hued burial gown and that of a rotting crone trailing tatters and shattered wings. This cycle of decay and regeneration advances erratically, sometimes taking as long as a day or as little as a moment. Although typically cold and dispassionate, Mahathallah's state of mind seems to affect her appearance, youth being the mask of her anger and age that of her nihilistic wisdom. Ever-changing, Mahathallah is impossible to depict accurately. Artists often represent her as a vaguely feminine figure cloaked in somber mists, or they portray her by her symbol alone - a glaring eye surrounded by an assortment of occult sigils.</p>
</>};
const _malacoda = {hasJL:true,title: "Malacoda", jsx: <><div className="jumpList" id="faith-malacoda-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-malacoda-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-malacoda-associated-with-malacoda">Associated with Malacoda</InnerLink></li><li><InnerLink toTop to="faith-malacoda-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Malacoda</div><div className="sub">Despoiler of Horizons</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Malacoda" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Law,Strength,War" s="Devil (Evil),Devil (Law),Ferocity,Tactics,Tyranny" w="Bastard sword" />
<FaithInfo pan="malebranche" aoc="Conquest, cruelty, martial skill" symbol="Scorpions on a sword" animal="Scorpion" color="Green, silver" />
<h2 id="faith-malacoda-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_malacoda deity="Malacoda" />
<h2 id="faith-malacoda-associated-with-malacoda" data-hash-target>Associated with Malacoda</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-malacoda-description" data-hash-target>Description</h2>
<p>The Despoiler of Horizons is known to have conquered eight worlds and has devotees among the most politically powerful individuals on Golarion.</p>
</>};
const _malthus = {hasJL:true,title: "Malthus", jsx: <><div className="jumpList" id="faith-malthus-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-malthus-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-malthus-associated-with-malthus">Associated with Malthus</InnerLink></li><li><InnerLink toTop to="faith-malthus-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Malthus</div><div className="sub">The Five-Beaked</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Malthus" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Artifice,Evil,Knowledge,Law" s="Construct,Devil (Evil),Devil (Law),Memory,Toil" w="Light crossbow" />
<FaithInfo pan="dukes" aoc="Architecture, expansion, waste" symbol="Five crossed arrows" animal="Parrot" color="Blue, red" />
<h2 id="faith-malthus-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_malthus deity="Malthus" />
<h2 id="faith-malthus-associated-with-malthus" data-hash-target>Associated with Malthus</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-malthus-description" data-hash-target>Description</h2>
<p>From his fortress-tower, Malthus the Five-Beaked oversees arms trade between Erebus and Phlegethon and obsesses over magical artillery and similar siege weaponry.</p>
</>};
const _mammon = {hasJL:true,title: "Mammon", jsx: <><div className="jumpList" id="faith-mammon-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mammon-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mammon-associated-with-mammon">Associated with Mammon</InnerLink></li><li><InnerLink toTop to="faith-mammon-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mammon</div><div className="sub">The Argent Prince</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Mammon" m="Mammon" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Artifice,Earth,Evil,Law" s="Construct,Devil (Evil),Devil (Law),Metal,Toil" w="Shortspear" />
<FaithInfo pan="devil" otherPan={["kobold"]} aoc="Avarice, watchfulness, wealth" symbol="Devil-faced coin" animal="Rat" color="Gold, silver" />
<h2 id="faith-mammon-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mammon deity="Mammon" />
<h2 id="faith-mammon-associated-with-mammon" data-hash-target>Associated with Mammon</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/flames_of_hell">Flames of Hell</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-mammon-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 71</Link><br/>In all greed rings Mammon's voice. For centuries after the Exodus, the battles between Hell and the celestial realm raged. Countless scores were annihilated in battles throughout the multiverse, but noteworthy among these conflicts was the Battle of the Triune Star. <Link to="/faith/asmodeus">Asmodeus's</Link> emissary, the beautiful fallen angel Mammon, strove to turn the newly discovered proteans against the Prince of Darkness's foes. But the hosts of <Link to="/faith/sarenrae">Sarenrae</Link> surprised proud Mammon, and although he and his hordes fought fiercely, in the end the archdevil was cut down. Falling upon the vast treasure he had brought to coerce the proteans' aid, Mammon died that day, and his body was left to drift in the primal chaos.</p>
<p>Centuries passed before Mammon's body and lost treasure were recovered by agents of <Link to="/faith/mephistopheles">Mephistopheles</Link> and returned to Hell. At Asmodeus's order, Mammon was carried to the vaults beneath the city of Dis, where the archdevils laid their comrade's striking corpse to rest amid vast riches. Yet as the infernal lords departed, a voice from within the tomb stopped them. Somehow, the magical trove he floated upon for ages, the fury of the Maelstrom, and the power of Hell combined to remake Mammon as an animating spirit. Mammon collected the gems and riches of his burial treasures, creating from them a gleaming and infinitely changeable new form to serve as his body. Intrigued by this strange resurrection, Asmodeus supplied Mammon with vast wealth from the depths of Nessus and remade Mammon's crypt into a new realm, the Hellish vault of Erebus.</p>
<p>After millennia, Mammon adapted to his current state; he now delights in taking any form composed of riches. The vaults of Erebus have grown vast: every type of treasure imaginable fills the realm and contributes to his body. At the heart of Erebus hangs the Argent Prince, a fiendishly beautiful, silvery representation of Mammon's former angelic form. When attending councils with his peers, Mammon instructs a contingent of servants to carry an ark filled with specially chosen riches to Nessus, allowing the archdevil to assume exceptionally majestic forms before his peers.</p>
</>};
const _marishi = {hasJL:true,title: "Marishi", jsx: <><div className="jumpList" id="faith-marishi-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-marishi-associated-with-marishi">Associated with Marishi</InnerLink></li><li><InnerLink toTop to="faith-marishi-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Marishi</div><div className="sub">The Festival Queen</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Marishi" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Good,Healing,Strength" s="Azata (Chaos),Azata (Good),Competition,Resolve,Restoration,Revelry" w="Spiked gauntlet" />
<FaithInfo pan="empyreal" aoc="Athletics, contests, sports" symbol="Maypole with 7 streamers" animal="Horse" color="Gold, silver" />
<h2 id="faith-marishi-associated-with-marishi" data-hash-target>Associated with Marishi</h2>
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
<h2 id="faith-marishi-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>Contests, feats of strength, and athletics are the purview of Marishi. Her followers encourage boisterous competition and fair bouts.</p>
</>};
const _matravash = {hasJL:true,title: "Matravash", jsx: <><div className="jumpList" id="faith-matravash-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-matravash-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Matravash</div><div className="sub">The Wide Water</div></div>
<p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 43</Link></p>
<Floater format="faithhead" w="Matravash" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LN" g="Unknown" d="Community,Law,Travel,Water" s="Cooperation,Loyalty,Trade" w="Whip" />
<FaithInfo pan="other" aoc="The Matra River" symbol="Lotus blossom floating on a winding river" animal="Fish" cow="Radripal" nat="Vudra" />
<h2 id="faith-matravash-description" data-hash-target>Description</h2>
<p>Matravash is the goddess of the eponymous Matra River, which flows nearly 2,500 miles through Vudra and serves as the primary means of travel into the nation's heart from the west. She is seen as a facilitator of civilization, for the river connects communities and allows for the easy sharing of ideas, efficiency in trade, and ultimately passage into the greater waterway of the Obari Ocean - a symbol to Matravash's faithful of the Great Beyond as the final destination of the River of Souls.</p>
<p>The Wide Water is closely associated with lotus blossoms, which grow in abundance on her calm waters, especially in the warm estuaries near the river's delta. The Azvadeva Pujila speaks of the river's origins, when the entire length of the waterway was rife with deadly rapids. Entranced by the beauty of the lotus blossoms in sheltered eddies, Matravash calmed herself to accommodate the flourishing plants, and found that the travelers who began to ply her waters were welcome visitors. Thus did both Matravash and the lotuses earn their reputation as peaceful, calm, and contemplative entities.</p>
<p>Despite her position as a goddess of law, Matravash is often seen as a friend to the oppressed, for the Matra offers those without hope in their current homes an escape route which can take them to better places and new opportunities, and her priesthood is scrupulous about not revealing the whereabouts of fugitives who have broken no laws. As with any river fed by heavy seasonal rains such as Vudra's annual monsoons, the Matra swells in its banks regularly, and those who live on or near the water are accustomed to flooding. Matravash tends to these river dwellers closely, setting into motion seeming coincidences that keep those unprepared for such forces of nature out of harm's way. In populated areas, Matravash restrains her waters to rejuvenate the soil of the flood plain without overexerting herself and disrupting the lives of those with whom she has formed an almost symbiotic relationship. Thus are floods seen as the river's gift to farmers rather than the wrath of an angry goddess; expected cycles of ebbing and flowing associated with health and fertility rather than natural disasters.</p>
</>};
const _mazludeh = {hasJL:true,title: "Mazludeh", jsx: <><div className="jumpList" id="faith-mazludeh-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mazludeh-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mazludeh</div><div className="sub">Mother of Hearth and Wall</div></div>
<p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 23</Link></p>
<Floater format="faithhead" w="Mazludeh" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Artifice,Community,Good,Knowledge" s="Agathion,Archon (Good),Azata (Good),Cooperation,Family,Memory" v="v" w={<><Link to="/eq-armor/heavy_wooden_shield">Heavy shield</Link></>} />
<FaithInfo pan="other" aoc="Balance, community, negotiation, and twilight" symbol="Seven eggs encircled by a snake eating its own tail" animal="Anaconda" />
<h2 id="faith-mazludeh-description" data-hash-target>Description</h2>
<p>Once the empyreal lord of community stewardship and loving sacrifice, Mazludeh was popular in the ancient city-state of Udo when the Age of Darkness fell. Her people cried out to her for protection, and the Mother of Hearth and Wall spurred her fellow empyreal lords to cooperate despite their philosophical differences, saving untold millions. With the signing of the Celestial Concordance, Mazludeh found herself in the role of the newly formed nation's matron goddess.</p>
<p>Mazludeh acts as a guardian of knowledge, protector of settlements, and guiding hand for those who strengthen their community, either literally by creating strong walls, dwellings, and monuments, or figuratively as parents, guards, and especially educators. Her clergy serve not just as spiritual guides, but often as city planners, architects, archivists, engineers, and farmers, all the while striving to maintain a careful balance between the needs of individuals and the needs of the entire community. Her worshipers depict her most frequently as an enormous serpent whose shaggy mane is heavy with figs or eggs, or as a medusa-like woman with serpents for hair, leading many scholars to speculate her divine agency predates humanity, and that she may have once been worshipped by serpentfolk or lizardfolk in a bygone age.</p>
</>};
const _mazmezz = {hasJL:true,title: "Mazmezz", jsx: <><div className="jumpList" id="faith-mazmezz-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mazmezz-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mazmezz-associated-with-mazmezz">Associated with Mazmezz</InnerLink></li><li><InnerLink toTop to="faith-mazmezz-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mazmezz</div><div className="sub">The Creeping Queen</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Mazmezz" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Animal,Chaos,Destruction,Evil" s="Catastrophe,Demon (Chaos),Demon (Evil),Insect&#42;,Rage,Venom" w="Net" />
<FaithInfo pan="demon" aoc="Bindings, driders, vermin" symbol="Skull in spiderweb" animal="Spider" color="Black, white" />
<h2 id="faith-mazmezz-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mazmezz deity="Mazmezz" />
<h2 id="faith-mazmezz-associated-with-mazmezz" data-hash-target>Associated with Mazmezz</h2>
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
<h2 id="faith-mazmezz-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 72</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 20</Link><br/>Mazmezz appears as a hideous tangle of spidery legs - far more limbs than any worldly spider could command. Some legs end in claws, others in pincers, and still others in spinnerets. At their center, a sickening clot of wriggling hair writhes around a roughly spherical body, with the only concession toward a "front" being an immense spider's mouth surrounded by thrashing pedipalps and filled with fangs.</p>
<p>Mazmezz has the ability to wrap herself in gauzy swaths of webbing that can magically alter her form to anything she can imagine. She often chooses the form of a beautiful woman or female drider when she deals with victims she wishes to capture and keep as trophies in her horrific harem. Yet when punishing foes or in battle, the Creeping Queen reverts to her nauseating true form, in which she is capable of making a bewildering number of attacks, lashing out with her multitude of web-tangled limbs at every creature within her considerable reach.</p>
<p>She can make only one bite attack per round, but in addition to injecting a paralytic toxin, she can use this attack to lay eggs within her victims. When the eggs hatch, the writhing spiders that matured within burst from her victims' bodies, causing great agony. The multitudinous offspring create swarming hordes capable of consuming flesh and bone with alarming speed.</p>
</>};
const _menxyr = {hasJL:true,title: "Menxyr", jsx: <><div className="jumpList" id="faith-menxyr-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-menxyr-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-menxyr-nascent-demon-lords">Nascent Demon Lords</InnerLink></li><li><InnerLink toTop to="faith-menxyr-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Menxyr</div><div className="sub">The Coffin Groom</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Menxyr" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Death,Evil,Trickery" s="Demon (Chaos),Demon (Evil),Lust,Murder,Undead" w="Heavy pick" />
<FaithInfo pan="nDemon" aoc="Grave robbing, necrophilia" symbol="Skull with wedding veil" animal="Maggot" color="Brown, green" />
<h2 id="faith-menxyr-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_menxyr deity="Menxyr" />
<h2 id="faith-menxyr-nascent-demon-lords" data-hash-target>Nascent Demon Lords</h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 124</Link></p>
<p>With very few exceptions, a demon lord is never born fully formed. Instead, each must build power and resources during an extended period of transformation. Demons in this transitional stage are known as nascent demon lords.</p>
<p>At any one time, there exist hundreds - if not thousands - of nascent demon lords in the Abyss. All nascent demon lords are chaotic evil and range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by demon lords, manifesting as spell-like abilities usable twice per day each.</p>
</blockquote>
<h2 id="faith-menxyr-description" data-hash-target>Description</h2>
<p>Cadaverous Menxyr, known to many as the Coffin Groom, stands nearly 12 feet tall but weighs barely 100 pounds. Despite his emaciated and seemingly fragile frame, which he can fold up to appear like little more than a tangled mess of old bones, he has great strength. He can pull forth bones from living creatures, animate the dead to serve his foul lusts, and even climb inside the bodies of the freshly dead to animate them and seduce those who mourn the loss of a loved one.</p>
</>};
export default {jezelda:_jezelda,jiraviddain:_jiraviddain,jubilex:_jubilex,jyotah:_jyotah,kabriri:_kabriri,kaikyton:_kaikyton,kalma:_kalma,kazutal:_kazutal,kelinahat:_kelinahat,kelizandri:_kelizandri,kelksiomides:_kelksiomides,keltheald:_keltheald,kerkamoth:_kerkamoth,ketephys:_ketephys,khepri:_khepri,kitumu:_kitumu,kofusachi:_kofusachi,kols:_kols,korada:_korada,kostchtchie:_kostchtchie,kroakoth:_kroakoth,kroina:_kroina,kunkarna:_kunkarna,kurgess:_kurgess,lady_nanbyo:_lady_nanbyo,laivatiniel:_laivatiniel,lalaci:_lalaci,lamashtu:_lamashtu,lanishra:_lanishra,lao_shu_po:_lao_shu_po,libicocco:_libicocco,lissala_pre_earthfall:_lissala_pre_earthfall,lissala:_lissala,llamolaek:_llamolaek,lorcan:_lorcan,lorris:_lorris,lorthact:_lorthact,losarkur:_losarkur,lymnieris:_lymnieris,lythertida:_lythertida,maat:_maat,maeha:_maeha,magdh:_magdh,magrim:_magrim,mahathallah:_mahathallah,malacoda:_malacoda,malthus:_malthus,mammon:_mammon,marishi:_marishi,matravash:_matravash,mazludeh:_mazludeh,mazmezz:_mazmezz,menxyr:_menxyr}