import {IonAccordionGroup,IonAccordion,IonItem,IonLabel,IonIcon} from '@ionic/react';
import Link, {ThLink} from '../../components/Link';
import ScrollContainer from '../../components/ScrollContainer';
import InnerLink from '../../components/InnerLink';
import Tabular from '../../components/Tabular';
import Floater from '../../components/Floater';
import FaithInfo from '../../components/FaithInfo';
import Obedience_mephistopheles from '../../components/obediences/mephistopheles';
import Obedience_mestama from '../../components/obediences/mestama';
import Obedience_milani from '../../components/obediences/milani';
import Obedience_minderhal from '../../components/obediences/minderhal';
import Obedience_mneoc from '../../components/obediences/mneoc';
import Obedience_moloch from '../../components/obediences/moloch';
import Obedience_monad from '../../components/obediences/monad';
import Obedience_morrobahn from '../../components/obediences/morrobahn';
import Obedience_mother_vulture from '../../components/obediences/mother_vulture';
import Obedience_mrtyu from '../../components/obediences/mrtyu';
import Obedience_murnath from '../../components/obediences/murnath';
import Obedience_muronna from '../../components/obediences/muronna';
import Obedience_mursha from '../../components/obediences/mursha';
import Obedience_naderi from '../../components/obediences/naderi';
import Obedience_nalmungder from '../../components/obediences/nalmungder';
import Obedience_nameless from '../../components/obediences/nameless';
import Obedience_narakaas from '../../components/obediences/narakaas';
import Obedience_narriseminek from '../../components/obediences/narriseminek';
import Obedience_nataka from '../../components/obediences/nataka';
import Obedience_nergal from '../../components/obediences/nergal';
import Obedience_nethys from '../../components/obediences/nethys';
import Obedience_ng from '../../components/obediences/ng';
import Obedience_nightripper from '../../components/obediences/nightripper';
import Obedience_nivi_rhombodazzle from '../../components/obediences/nivi_rhombodazzle';
import Obedience_nocticula_redeemed from '../../components/obediences/nocticula_redeemed';
import Obedience_nocticula from '../../components/obediences/nocticula';
import Obedience_norgorber from '../../components/obediences/norgorber';
import Obedience_nurgal from '../../components/obediences/nurgal';
import Obedience_oaur_ooung from '../../components/obediences/oaur_ooung';
import Obedience_olheon from '../../components/obediences/olheon';
import Obedience_onamahli from '../../components/obediences/onamahli';
import Obedience_onmyuza from '../../components/obediences/onmyuza';
const _mephistopheles = {hasJL:true,title: "Mephistopheles", jsx: <><div className="jumpList" id="faith-mephistopheles-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mephistopheles-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mephistopheles-associated-with-mephistopheles">Associated with Mephistopheles</InnerLink></li><li><InnerLink toTop to="faith-mephistopheles-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mephistopheles</div><div className="sub">The Crimson Son</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_102_breaking_the_bones_of_hell">Pathfinder #102: Breaking the Bones of Hell pg. 70</Link></p>
<Floater format="faithhead" w="Mephistopheles" m="Mephistopheles" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Knowledge,Law,Rune" s="Devil (Evil),Devil (Law),Language,Memory,Thought" w="Trident" />
<FaithInfo pan="devil" aoc="Contracts, devils, secrets" symbol="Trident and ring" animal="Mockingbird" color="Red, yellow" />
<h2 id="faith-mephistopheles-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mephistopheles deity="Mephistopheles" />
<h2 id="faith-mephistopheles-associated-with-mephistopheles" data-hash-target>Associated with Mephistopheles</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/flames_of_hell">Flames of Hell</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/seers_bane">Seer's Bane</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_102_breaking_the_bones_of_hell">Pathfinder #102: Breaking the Bones of Hell pg. 72</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/monster/guardian_scroll">Guardian Scroll</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_viii">Summon Monster VIII</Link></strong><ul>
<li><Link to="/monster/contract_devil">Contract Devil (Phistophilus)</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_ix">Summon Monster IX</Link></strong><ul>
<li><Link to="/monster/heresy_devil">Heresy Devil (Ayngavhaul)</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-mephistopheles-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_102_breaking_the_bones_of_hell">Pathfinder #102: Breaking the Bones of Hell pg. 72</Link></p>
<h4 id="faith-mephistopheles-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/message">Message</Link> can be prepared as a 0-level spell</li>
<li><Link to="/spell/undetectable_alignment">Undetectable Alignment</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/false_vision">False Vision</Link> can be prepared as a 5th-level spell</li>
</ul>
<h2 id="faith-mephistopheles-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 74</Link><br/>Mephistopheles offers the world to those willing to pay his price. The Seneschal of Hell and manipulator of humanity, the Lord of the Eighth has the magic and resources to grant nearly anything a mortal might imagine. However, Mephistopheles signs each of his contracts in mortal blood and ends every deal richer in souls. Few can deny the deadly temptations and fiery rhetoric of Hell's most fervent apostle, who is also known as the Crimson Son, the Devil King, and the Merchant of Souls.</p>
<p>When Asmodeus arrived in what would become Hell, he began to survey his newly claimed land. In creating Hell's layers, he stripped the scorched skin off the land, molded it into a being of ashes and hellfire, and called it Mephistopheles. The primogenial devil, Mephistopheles knew the will of the Pit and that it welcomed the hordes of fallen angels, and so he revealed to Asmodeus the secrets that would make his empire the ordered and unconquerable dominion he envisioned. Countless ages later, the Crimson Son continues to serve his creator obediently, his insight into Hell's domains allowing him to foresee changes in the planar terrain, the genesis of new diabolical breeds, and the shifting whims of the infernal realm.</p>
<p>Forceful and proud, Mephistopheles exudes charisma and can charm a creature with but a gesture. He has skin the color of embers over Hell's scarred plains and elaborate horns and wings in triplicate like some infernal solar. Having stripped the belongings from mortals unable to fulfill their bargains, Mephistopheles wears fantastic jewels and the robes of an exotic prince. He looks like an emissary of some decadent and darkly fantastic empire, which is, after a fashion, true. Never far from the Crimson Son's hand is his adamantine quill, Visineir, said to have been scratched from the pit of Nessus by the dragon god Dahak.</p>
</>};
const _mestama = {hasJL:true,title: "Mestama", jsx: <><div className="jumpList" id="faith-mestama-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mestama-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mestama-associated-with-mestama">Associated with Mestama</InnerLink></li><li><InnerLink toTop to="faith-mestama-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mestama</div><div className="sub">The Mother of Witches</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Mestama" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Charm,Evil,Trickery" s="Deception,Demon (Chaos),Demon (Evil),Lust,Thievery" w="Punching dagger" />
<FaithInfo pan="demon" aoc="Cruelty, deception, hags" symbol="Eye on three sharp stones" animal="Black widow" color="Black, red" />
<h2 id="faith-mestama-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mestama deity="Mestama" />
<h2 id="faith-mestama-associated-with-mestama" data-hash-target>Associated with Mestama</h2>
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
<h2 id="faith-mestama-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 77</Link><br/>Patron of hags, vengeful widows, and witches, Mestama takes great delight in murdering young women on the eve of their wedding day so she can take their forms and wed their husbands-to-be. At the height of such a marriage's consummation, she returns to her true form (that of a fanged crone with sunken black eyes, talons, raven wings, and a donkey's tail), and she castrates the new husband and vanishes. Those who survive often receive visits decades later from twisted and hideous half-fiends - their sons or daughters, sent by Mestama to finish off the job and murder their fathers.</p>
<p>Patron of hags, vengeful widows, and witches, Mestama takes great delight in murdering young women on the eve of their wedding day so she can take their forms and wed their husbands-to-be. At the height of such a marriage's consummation, she returns to her true form (that of a fanged crone with sunken black eyes, talons, raven wings, and a donkey's tail), and she castrates the new husband and vanishes. Those who survive often receive visits decades later from twisted and hideous half-fiends - their sons or daughters, sent by Mestama to finish off the job and murder their fathers.</p>
<p>Mestama prefers to use stealth, subtlety, and unexpected violence in combat, striking from hiding to inflict horrific, bleeding mutilations before vanishing once more. Her mere presence complicates cooperation and antagonizes those already in pain, so that wounds are difficult to heal, and often those who seek to provide aid and comfort to those in agony find themselves in greater peril when their own magic or aid turns back on them in horrific ways. Despite Mestama's brutal skill and cackling glee in combat, she much prefers to deal with her enemies via subtler methods. Deception is her preference, working from within a group to turn its members against each other and manipulating events and relationships so that support structures collapse and good intentions inevitably result in atrocities that are disturbingly easy to accept as deliberate treacheries.</p>
</>};
const _mhar = {hasJL:true,title: "Mhar", jsx: <><div className="jumpList" id="faith-mhar-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mhar-associated-with-mhar">Associated with Mhar</InnerLink></li><li><InnerLink toTop to="faith-mhar-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mhar</div><div className="sub">The World Thunder</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 68</Link></p>
<Floater format="faithhead" w="Mhar" m="Mhar" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Chaos,Destruction,Earth,Fire" s="Ash,Catastrophe,Caves,Smoke" w="Heavy pick" />
<FaithInfo pan="old" aoc="Caverns, mountains, volcanoes" symbol="Shattered triangular rune" animal="None" color="Black, orange" />
<h2 id="faith-mhar-associated-with-mhar" data-hash-target>Associated with Mhar</h2>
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
<h2 id="faith-mhar-description" data-hash-target>Description</h2>
<p>The ancient entity known as Mhar first attempted to enter Golarion eons ago, using the planet's crust as a womb. The attempt to manifest failed for unknown reasons; perhaps the alignment of the planets was not right, or perhaps other entities acted to still the birth before it came to term. Yet Mhar's cult believes not that their god failed to be born, but rather that its gestation is merely one measured in eons. The cult further believes that the time for Mhar's birth draws near, and that when the Great Old One &mdash; said to dwell deep under the tallest mountain in the Inner Sea region, a peak in the Kodar Mountains known as Mhar Massif &mdash; finally wakens, it will transform much of northern Avistan into a new realm of fire and ash that will spread across world. The time of this birth, the cult believes, can be predicted by a sudden increase in the number of violent, fatal earthquakes and sudden instances of volcanism throughout the world, and some of Mhar's more powerful worshipers seek to hasten that birth by triggering their own tectonic disasters in key places.</p>
<p>Mhar's true shape is unknown, for the deity technically has yet to enter existence. In images created by its cult, the Great Old One is generally depicted as a volcano-shaped leviathan, its caldera surrounded by huge fangs of molten lava and its slopes bearing forests of terrifying, razor sharp crystal limbs.</p>
</>};
const _milani = {hasJL:true,title: "Milani", jsx: <><div className="jumpList" id="faith-milani-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-milani-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-milani-associated-with-milani">Associated with Milani</InnerLink></li><li><InnerLink toTop to="faith-milani-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Milani</div><div className="sub">The Everbloom</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 71</Link></p>
<Floater format="faithhead" w="Milani" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CG" g="Unknown" d="Chaos,Good,Healing,Liberation,Protection" s="Azata (Chaos),Azata (Good),Defense,Freedom,Purity,Restoration,Revolution,Riot" i="Clandestine,Sedition" w="Morningstar" />
<FaithInfo pan="other" aoc="Devotion, hope, uprisings" symbol="Rose on bloody street" animal="Mouse" color="Red, white" cow="Cheliax, Galt, Irrisen, Isger, Rahadoum" nat="half-elf" />
<h2 id="faith-milani-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_milani deity="Milani" />
<h2 id="faith-milani-associated-with-milani" data-hash-target>Associated with Milani</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Cleric<ul>
<li><Link to="/arc-cleric/crusader">Crusader</Link></li>
<li><Link to="/arc-cleric/divine_strategist">Divine Strategist</Link></li>
<li><Link to="/arc-cleric/hidden_priest">Hidden Priest</Link></li>
</ul>
</li>
<li>Ranger<ul>
<li><Link to="/arc-ranger/urban_ranger">Urban Ranger</Link></li>
<li><Link to="/arc-ranger/wilderness_medic">Wilderness Medic</Link></li>
</ul>
</li>
<li>Rogue<ul>
<li><Link to="/arc-rogue/kintargo_rebel">Kintargo Rebel</Link></li>
</ul>
</li>
<li>Warpriest<ul>
<li><Link to="/arc-warpriest/champion_of_the_faith">Champion of the Faith</Link></li>
</ul>
</li>
</ul>
</li>
<li>Prestige Class<ul>
<li><Link to="/pclass/rose_warden">Rose Warden</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/split_second_defense">Split-Second Defense</Link></li>
<li><Link to="/trait/talented_organizer">Talented Organizer</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/beacon_of_hope">Beacon of Hope</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/martyrs_bargain">Martyr's Bargain</Link></li>
<li><Link to="/spell/martyrs_last_blessing">Martyr's Last Blessing</Link></li>
<li><Link to="/spell/peasant_armaments">Peasant Armaments</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Armor<ul>
<li><Link to="/magic-armor/milanite_armor">Milanite Armor</Link></li>
</ul>
</li>
<li>Weapons<ul>
<li><Link to="/magic-weapon/enduring_bloom">Enduring Bloom</Link></li>
<li><Link to="/magic-weapon/everbloom_thorn">Everbloom Thorn</Link></li>
<li><Link to="/magic-weapon/everblooms_rose">Everbloom's Rose</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_68_the_shackled_hut">Pathfinder #68: The Shackled Hut pg. 69</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_i">Summon Monster I</Link></strong><ul>
<li><Link to="/monster/great_horned_owl">Great Horned Owl</Link> (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/monster/hound_archon">Hound Archon</Link> - CG</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-milani-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 74</Link></p>
<h4 id="faith-milani-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/coordinated_effort">Coordinated Effort</Link> can be prepared as a 3rd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/good_hope">Good Hope</Link> can be prepared as a 3rd-level spell</li>
</ul>
<blockquote>
<h4 id="faith-milani-inquisitor">Inquisitor</h4>
<ul>
<li><em>Good Hope</em> can be prepared as a 3rd-level spell</li>
</ul>
<h4 id="faith-milani-ranger">Ranger</h4>
<ul>
<li><em>Coordinated Effort</em> can be prepared as a 3rd-level spell</li>
<li><em>Good Hope</em> can be prepared as a 3rd-level spell</li>
<li><Link to="/spell/remove_fear">Remove Fear</Link> can be prepared as a 1st-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/imbue_with_spell_ability">Imbue with Spell Ability</Link> can be prepared as a 3rd-level spell<blockquote>
<h3 id="faith-milani-other-rules">Other Rules</h3>
</blockquote>
</li>
</ul>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 72</Link></p>
<ul>
<li>Milani's priests understand that a revolutionary's work is often rewarded with death, and they accept that they may one day be called to die for a cause. Fortunately, the goddess teaches that the truly devout who are martyred saving other people from death or tyranny will rise again in some way - perhaps even immediately, though being reborn in the faith is much more likely.</li>
<li>Some priests claim to be the incarnations of past followers of the goddess, able to access memories of past lives with the proper magic and meditation. A follower born after Milani ascended to godhood (about a century ago) can attempt to search for his past lives' memories by casting legend lore, which Milani grants only for this purpose to clerics, inquisitors, and warpriests as a 4th-level divine spell. The first time a caster attempts this use of the spell, he rolls 1d4-1 to determine the number of specific followers of Milani whose memories he accesses; each time he uses the spell, it reveals only information known to those individuals. If the result of the roll is 0, the caster can access no memories, either because he is not a reincarnated follower of Milani or because the goddess has not made his past lives' memories available.</li>
</ul>
</blockquote>
<h2 id="faith-milani-description" data-hash-target>Description</h2>
<p>Milani is relatively a new god, having ascended to full divinity only in the last century. Born a half-elf in a community of Forlorn elves over 2 millennia ago, Milani was raised to believe that the elves would one day return to restore true civilization to Golarion. When the demon <Link to="/faith/treerazer">Treerazer</Link> attacked Kyonin and the elves did not return to stop him, she embraced her human heritage and used her skills as a ranger to strike at Treerazer's minions. For this, the living god <Link to="/faith/aroden">Aroden</Link> blessed her and tasked her with protecting isolated human settlements. As Aroden's champion, she famously defended the common folk against monsters, barbarians, oppressive lords, and diabolists for nearly a century. In reward for her service, Aroden sainted her and restored her youth. She spent the subsequent centuries crafting visions to inspire mortals to greatness. Upon Aroden's death, bearing a tiny portion of the Last Azlanti's power and maintaining part of his realm allowed her to gain a foothold on divinity.</p>
<p>Also known as the Everbloom, Milani is an outgoing goddess who still clearly remembers mortal life. Her religion is young and small enough for her to take a personal interest in the lives of her followers. Milani's ability to directly intervene in the mortal world is constrained, but she offers advice flavored with familiarity and jokes whenever she is able. She sees every object as a tool for fighting oppression, from a common <Link to="/eq-weapon/scythe">scythe</Link> that can cut through binding ropes to a printing press than can subvert a tyrant's reputation. She also teaches that a common purpose makes the whole greater than the sum of the individual parts - whether that purpose is to start a revolution, drive out an unscrupulous lender, or just get through a rough spot in a marriage. A person must recognize and take advantage of her strengths, acknowledge and compensate for her faults, and push past despair to victory.</p>
<p>Milani manifests as a half-elven woman in the prime of life with stark white hair and white swan's wings. She is usually dressed as a ranger, clad in homemade light armor made of leather and wood, and she carries a morningstar and shield. In art, she is usually shown breaking chains, slaying fiends, and leading peasants to overwhelm evil-looking knights.</p>
</>};
const _minderhal = {hasJL:true,title: "Minderhal", jsx: <><div className="jumpList" id="faith-minderhal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-minderhal-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-minderhal-associated-with-minderhal">Associated with Minderhal</InnerLink></li><li><InnerLink toTop to="faith-minderhal-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Minderhal</div><div className="sub">He Who Makes and Unmakes</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_93_forge_of_the_giant_god">Pathfinder #93: Forge of the Giant God pg. 70, 74-75</Link></p>
<Floater format="faithhead" w="Minderhal" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Artifice,Earth,Evil,Law,Strength" s="Construct,Devil (Evil),Devil (Law),Ferocity,Metal,Petrification&#42;,Resolve,Toil" w="Warhammer" />
<FaithInfo pan="giant" aoc="Creation, justice, giants, strength" symbol="Anvil on a cave floor in front of a triangular background with a moon, a planet, and a star, respectively, at the corners" animal="Cave bear" color="Brown, gray" />
<h2 id="faith-minderhal-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_minderhal deity="Minderhal" />
<h2 id="faith-minderhal-associated-with-minderhal" data-hash-target>Associated with Minderhal</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/vurra_of_the_maker">Vurra of the Maker</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/great_elder_iuu">Great Elder Iuu</Link> (Herald)›</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_vii">Summon Monster VII</Link></strong><ul>
<li><Link to="/monster/stone_giant">Stone Giant</Link> (<Link to="/template/fiendish">fiendish</Link> or <Link to="/template/resolute">resolute</Link>)</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-minderhal-unique-spell-rules">Unique Spell Rules</h3>
<h4 id="faith-minderhal-clericwarpriest">Cleric/Warpriest</h4>
<ul>
<li><Link to="/spell/repel_metal_or_stone">Repel Metal or Stone</Link> can be prepared as an 8th-level spell</li>
<li><Link to="/spell/spike_growth">Spike Growth</Link> can be prepared as a 3rd-level spell</li>
<li><Link to="/spell/stone_tell">Stone Tell</Link> can be prepared as a 6th-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/gravel_vortex">Gravel Vortex</Link> can be prepared as a 4th-level spell</li>
</ul>
<h2 id="faith-minderhal-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_93_forge_of_the_giant_god">Pathfinder #93: Forge of the Giant God pg. 71</Link><br/>Also known as the Lord of Giants, the Maker, or (more formally) He Who Makes and Unmakes, Minderhal treasures his worshipers as if he had crafted them out of raw stone with his own hands. He is filled with contempt toward those who have turned their backs on him, like a master sculptor condemning a journeyman who dared strike out on her own without his explicit blessing. Communications with his faithful are slow and ponderous; each word is assigned great weight and laden with context about the past and the future.</p>
<p>Minderhal instructs his followers with well-worn adages, wise parables, and poignant philosophical questions that can be answered only after long introspection. Faith, history, knowledge, and works of skilled craftsmanship are respected. Superiors and existing practices should not be challenged; if there is a conflict, it is better to exile yourself with dignity than to shame yourself and your tribe by violating a taboo or disputing a tradition.</p>
<p>Minderhal's stone giant worshipers prefer to portray him as a bearded, strong, and wise elder giant, carving his image in soft stone to capture his strength and the nuances of his power. At the height of his popularity, he was depicted either as a powerful crafter and builder or as a raging, rocky colossus. Evil tribes tend to show him with narrowed eyes, clenched hands, and a frowning mouth, representing his scrutiny, swift discipline, and admonishments.</p>
</>};
const _mneoc = {hasJL:true,title: "Mneoc", jsx: <><div className="jumpList" id="faith-mneoc-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mneoc-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mneoc-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mneoc</div><div className="sub">Grandfather Scab</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Mneoc" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Death,Evil,Liberation,Rune" s="Daemon,Fear,Isolation,Undead" w="Dagger" />
<FaithInfo pan="daemon" aoc="Aging pains, organ failure, senility" symbol="Cracked mirror" animal="Vulture" color="Gray, white" />
<h2 id="faith-mneoc-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mneoc deity="Mneoc" />
<h2 id="faith-mneoc-description" data-hash-target>Description</h2>
<p>Mneoc, Grandfather Scab, looks like an elderly frost giant whose flensed flesh and exposed bones are carved with runes.</p>
</>};
const _moloch = {hasJL:true,title: "Moloch", jsx: <><div className="jumpList" id="faith-moloch-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-moloch-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-moloch-associated-with-moloch">Associated with Moloch</InnerLink></li><li><InnerLink toTop to="faith-moloch-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Moloch</div><div className="sub">The Ashen Bull</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_105_the_inferno_gate">Pathfinder #105: The Inferno Gate pg. 68</Link></p>
<Floater format="faithhead" w="Moloch" m="Moloch" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Evil,Fire,Law,War" s="Ash,Devil (Evil),Devil (Law),Smoke,Tactics" w="Whip" />
<FaithInfo pan="devil" aoc="Fire, obedience, war" symbol="Bull's head with flame" animal="Bull" color="Orange, yellow" />
<h2 id="faith-moloch-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_moloch deity="Moloch" />
<h2 id="faith-moloch-associated-with-moloch" data-hash-target>Associated with Moloch</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Trait<ul>
<li><Link to="/trait/flames_of_hell">Flames of Hell</Link></li>
</ul>
</li>
<li>Feat<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/molech">Molech</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_105_the_inferno_gate">Pathfinder #105: The Inferno Gate pg. 73</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li><Link to="/monster/phantom_armor_guardian">Phantom Armor (Guardian)</Link> - LE</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_vi">Summon Monster VI</Link></strong><ul>
<li><Link to="/monster/warmonger_devil">Warmonger Devil (Levaloch)</Link></li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_viii">Summon Monster VIII</Link></strong><ul>
<li><Link to="/monster/tophet">Tophet</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-moloch-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/pathfinder_105_the_inferno_gate">Pathfinder #105: The Inferno Gate pg. 72</Link></p>
<h4 id="faith-moloch-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/pyrotechnics">Pyrotechnics</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/flame_arrow">Flame Arrow</Link> can be prepared as a 3rd-level spell</li>
</ul>
<h2 id="faith-moloch-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 80</Link><br/>Moloch is an embodiment of the most devastating, inhuman aspects of war - a creature of fearsome spiked armor encrusted with the blood of countless opponents. His helm is shaped like a powerful bull skull bearing a pair of bladed horns. Upon his chest he wears the severed wings of the angel Imopheil, who once sought to harrow Hell, and upon his mighty arms clawed gauntlets. He exerts the strength of a titan to heft the thorned sword Ramithaine and the wicked battleaxe Goreletch. He never removes his armor, and on the rare occasions when it becomes damaged, nothing can be seen beneath but flames and the suggestion of fire-charred bones.</p>
</>};
const _monad = {hasJL:true,title: "Monad", jsx: <><div className="jumpList" id="faith-monad-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-monad-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-monad-associated-with-monad">Associated with Monad</InnerLink></li><li><InnerLink toTop to="faith-monad-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Monad</div><div className="sub">The Condition of All</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 11</Link></p>
<Floater format="faithhead" w="Monad" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Artifice,Darkness,Knowledge,Void" v="v" w={<><Link to="/rule/unarmed_strike">Unarmed strike</Link></>} />
<FaithInfo pan="aeon" aoc="Creation, the infinite, and truth" symbol="Spiral galaxy" />
<h2 id="faith-monad-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_monad deity="Monad" />
<h2 id="faith-monad-associated-with-monad" data-hash-target>Associated with Monad</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Class<ul>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-monad-description" data-hash-target>Description</h2>
<p>The Monad is less a being than an ancient design that touches upon and is reflected in all corners of existence. It is intrinsically without form, operating almost exclusively through the host of aeons for which it is the guiding force, originating spirit, and nexus of thought. In fact, due to the way the Monad creates, reabsorbs, and reshapes the aeons' quintessence, it behaves as much like a plane as a deity, seeming to exist and act outside even the cycle of souls. To aeons, the Monad isn't merely an expression of the void that predated the cosmos, creation itself, the future infinity, and the truth that binds existence: it actually is all of those things.</p>
<p>The Monad's goals appear fixated on the cosmic status quo. On one hand, the entity seems content so long as the planes are in balance with each other. On the other hand, countless aeons seem to police the multiverse and sustain it based on some inscrutable model that most other beings describe as slightly out of sync with the gods' designs. Some have speculated that the Monad isn't simply reality's figurative immune system but rather is from a previous existence that it aims to recreate with subtle nudges that interact with the present reality's needs in alien ways.</p>
<p>The Monad is an unlikely divine patron. Without approaching the level of detachment and selflessness of an aeon, a mortal worshipper cannot hope to connect with the Monad on anything more than a philosophical level. However, a rare few can tap into the Condition of All, experiencing flashes of insight and wordless directives as if these contemplatives were fledgling aeons. It is unclear if the Monad is even cognizant of its worshippers, though as long as a priest remains centered, honors its vague orders, and works to maintain balance, she can draw upon her patron for spellcasting and even greater boons.</p>
</>};
const _mordiggian = {hasJL:true,title: "Mordiggian", jsx: <><div className="jumpList" id="faith-mordiggian-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mordiggian-associated-with-mordiggian">Associated with Mordiggian</InnerLink></li><li><InnerLink toTop to="faith-mordiggian-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mordiggian</div><div className="sub">The Charnel God</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 69</Link></p>
<Floater format="faithhead" w="Mordiggian" m="Mordiggian" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Darkness,Death,Evil" s="Entropy,Loss,Night,Undead" w="Scimitar" />
<FaithInfo pan="old" aoc="Darkness, ghouls, voices of the dead" symbol="Bloody fangs surrounded by darkness" />
<h2 id="faith-mordiggian-associated-with-mordiggian" data-hash-target>Associated with Mordiggian</h2>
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
<h2 id="faith-mordiggian-description" data-hash-target>Description</h2>
<p>In ancient times, Mordiggian was the god of ghouls, yet as these undead spread throughout the countless worlds, many of them lost their way and fell into decadence. These ghouls have forgotten the Charnel God, and only pockets of those from Leng who have not degenerated maintain the ancient rites today.</p>
<p>Mordiggian's primary worshipers in the modern era are humans who venerate him as a death god, yet to the untrained eye, these men and women are little more than ghouls themselves. Using vile rituals and surgical practices, they transform their limbs and visages into ghoulish countenances. In cities where such grotesqueries would cause incident, his worshipers wear heavy cloaks and silver masks to hide their shapes. Mordiggian's temples are grand mausoleum-cathedrals placed in positions of prominence in their cities. Cities that host such temples have no graveyards of their own, for the priests of Mordiggian collect the bodies of the dead and place them, free of charge, into their sacred vaults for "disposal." As such, undead and corpse-borne disease are rare contagions in cities under Mordiggian's care, yet sometimes his priests are too eager in gathering the "dead," and have been known to take away those in comas or deathlike trances from which they could have recovered.</p>
<p>Mordiggian is a living cloud of darkness, capable of congealing and coalescing all or portions of his form within the inky depths to serve his needs, whether he's manifesting a long, grasping limb to pluck a ripened morsel from a coffin-platter, or visiting his wrath upon those who dare to tread upon halls where only the dead may walk. The Charnel God's favored form is that of an immense worm with a set of grasping tentacles arrayed around a central maw; this fanged maw appears often in the god's symbology</p>
</>};
const _morrobahn = {hasJL:true,title: "Morrobahn", jsx: <><div className="jumpList" id="faith-morrobahn-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-morrobahn-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-morrobahn-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Morrobahn</div><div className="sub">The Parasite Seed</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 120</Link></p>
<Floater format="faithhead" w="Morrobahn" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Travel" s="Exploration,Fear,Feather,Fur" w="Heavy flail" />
<FaithInfo pan="kyton" aoc="Invasiveness, proliferation, redundancy" />
<h2 id="faith-morrobahn-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_morrobahn deity="Morrobahn" />
<h2 id="faith-morrobahn-description" data-hash-target>Description</h2>
<p>The Parasite Seed knows that redundancy is the only insurance. Across countless expanses, it has cultivated perfect beings - perfect singers, perfect reproducers, perfect killers. Now it seeks to propagate them to new homes, assuring that no one calamity can wipe out said perfection.</p>
</>};
const _mother_vulture = {hasJL:true,title: "Mother Vulture", jsx: <><div className="jumpList" id="faith-mother_vulture-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mother_vulture-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mother_vulture-associated-with-mother-vulture">Associated with Mother Vulture</InnerLink></li><li><InnerLink toTop to="faith-mother_vulture-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mother Vulture</div><div className="sub">The Flesheater</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 12</Link></p>
<Floater format="faithhead" w="Mother Vulture~Mother%20Vulture" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Animal,Destruction,Healing,Repose" w="Sickle" />
<FaithInfo pan="psychopomp" aoc="Consumption, renewal, and transformation" symbol="Two crossed diagonal lines with an empty circle above and a filled circle below" />
<h2 id="faith-mother_vulture-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mother_vulture deity="Mother Vulture" />
<h2 id="faith-mother_vulture-associated-with-mother-vulture" data-hash-target>Associated with Mother Vulture</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Classes<ul>
<li><Link to="/pclass/mortal_usher">Mortal Usher</Link></li>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-mother_vulture-description" data-hash-target>Description</h2>
<p>Few things dwell willingly in the Rasputitase, a realm of muck, massive trees, and jagged islands in the Boneyard's Spirelands, save for the most reclusive of Pharasma's ushers and her immediate servants. Mother Vulture reflects the duality of rot: the creation and new life that arises from destruction. She is a merciless and unrepentant killer, but also a thoughtful mother, embracing newborns and blessing midwives with long lives and eager students. With her two heads - masked save for her cavernous mouths - Mother Vulture devours the bodies of Pharasma's enemies to birth neutral-aligned outsiders to serve the Boneyard. Her gruesome feasts leave fertile soil and renewed potential in her wake, and as matron of transformation, she also measures those seeking redemption in life.</p>
<p>The Flesheater usually appears as a young, blind mother, but her natural form is barely humanoid and repulsive to behold. Her masked heads are barely supported by her two distended necks, their weight forcing her to hunch low to the ground. She conceals her body beneath four black-feathered wings, which she unfurls when feeding upon new flesh.</p>
</>};
const _mrtyu = {hasJL:true,title: "Mrtyu", jsx: <><div className="jumpList" id="faith-mrtyu-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mrtyu-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mrtyu-associated-with-mrtyu">Associated with Mrtyu</InnerLink></li><li><InnerLink toTop to="faith-mrtyu-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mrtyu</div><div className="sub">Death's Consort</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 12</Link></p>
<Floater format="faithhead" w="Mrtyu" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Charm,Death,Repose,War" w="Greatsword" />
<FaithInfo pan="psychopomp" aoc="Poetry, trauma, and war" symbol="A circle with five curved lines extending from it" />
<h2 id="faith-mrtyu-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mrtyu deity="Mrtyu" />
<h2 id="faith-mrtyu-associated-with-mrtyu" data-hash-target>Associated with Mrtyu</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Classes<ul>
<li><Link to="/pclass/mortal_usher">Mortal Usher</Link></li>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-mrtyu-description" data-hash-target>Description</h2>
<p>Mrtyu was the first mortal to die with love on his lips, and Pharasma found the concept intriguing. She wooed the soldier's soul, and through him she came to understand the emotions of the living. Death's Consort is a being of strong passions - a commodity often in short supply in the Boneyard - and embraces the souls of those who died in the grips of extreme emotion. He is the usher of soldiers and murder victims, but also those who die of suicide, and Mrtyu feels the rising of each <Link to="/template/ghost">ghost</Link>, <Link to="/monster/wight">wight</Link>, and other malcontent undead as the pang of personal failure. As much a fighter as a lover, the usher also commands Pharasma's defenses, often working alongside the <Link to="/faith/pale_horse">Pale Horse</Link> to hunt those few who would make an enemy of the Gray Lady.</p>
<p>Still resembling his mortal origins, Mrtyu appears as a beautiful young man bearing deep and dark sunken eyes, adorned in rock-rose blossoms and perpetually bleeding from a large wound in his stomach. He carries a basket of fresh fruit or flowers in one hand, and his rusted greatsword, <em>Ardor,</em> in the other. He maintains his realm, the Garden Anima, among Pharasma's Court as a quiet refuge for souls who need time to reflect and talk after particularly traumatic deaths. While he can occasionally be found at Pharasma's side, the usher's intimate connection with the goddess is more an emotional one than a physical one.</p>
</>};
const _murnath = {hasJL:true,title: "Murnath", jsx: <><div className="jumpList" id="faith-murnath-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-murnath-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-murnath-nascent-demon-lords">Nascent Demon Lords</InnerLink></li><li><InnerLink toTop to="faith-murnath-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Murnath</div><div className="sub">The Horned Rat</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Murnath" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Animal,Chaos,Earth,Evil" s="Caves,Demon (Chaos),Demon (Evil),Fur,Metal" w="Short sword" />
<FaithInfo pan="nDemon" aoc="Rats, sewers" symbol="Horned rat with long tail" animal="Rat" color="Brown, gray" />
<h2 id="faith-murnath-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_murnath deity="Murnath" />
<h2 id="faith-murnath-nascent-demon-lords" data-hash-target>Nascent Demon Lords</h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 124</Link></p>
<p>With very few exceptions, a demon lord is never born fully formed. Instead, each must build power and resources during an extended period of transformation. Demons in this transitional stage are known as nascent demon lords.</p>
<p>At any one time, there exist hundreds - if not thousands - of nascent demon lords in the Abyss. All nascent demon lords are chaotic evil and range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by demon lords, manifesting as spell-like abilities usable twice per day each.</p>
</blockquote>
<h2 id="faith-murnath-description" data-hash-target>Description</h2>
<p>Lumbering Murnath, the Horned Rat, dwells in the foul sewers below the Abyssal city of Yanaron. Served by rats, chaotic evil wererats, and sewer-dwelling beasts, Murnath himself appears as a muscular horned rat the size of a horse, with a series of thin venomous spines at the tip of his tail and paws that bear a hideous resemblance to human hands.</p>
</>};
const _muronna = {hasJL:true,title: "Muronna", jsx: <><div className="jumpList" id="faith-muronna-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-muronna-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-muronna-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Muronna</div><div className="sub">The Dark Mother</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 126</Link></p>
<Floater format="faithhead" w="Muronna" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Darkness,Evil,Sun,Trickery" s="Day,Deception,Night,Thievery" w="Kusarigama" />
<FaithInfo pan="oni" aoc="Eclipses, sunsets, unseen things" />
<h2 id="faith-muronna-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_muronna deity="Muronna" />
<h2 id="faith-muronna-description" data-hash-target>Description</h2>
<p>The Dark Mother appears as a lithe <Link to="/monster/ogre_mage">ogre mage</Link> with gray skin. Rumor holds that she dwells in an underground complex somewhere below Minkai's capital of Kasai.</p>
</>};
const _mursha = {hasJL:true,title: "Mursha", jsx: <><div className="jumpList" id="faith-mursha-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-mursha-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-mursha-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Mursha</div><div className="sub">Beastmaster</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 130</Link></p>
<Floater format="faithhead" w="Mursha" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Animal,Evil,Law,Trickery" s="Deception,Fear,Fur,Tyranny" w="Kukri" />
<FaithInfo pan="rakshasa" aoc="N/A" />
<h2 id="faith-mursha-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_mursha deity="Mursha" />
<h2 id="faith-mursha-description" data-hash-target>Description</h2>
<p>An enormous rakshasa who dwarfs all but the largest fiends, Mursha the Beastmaster has four heads: one bear, one panther, one shark, and one jackal. It's said that with a command he can bring droves of one or all of those beasts to do his bidding.</p>
</>};
const _myr = {hasJL:true,title: "Myr", jsx: <><div className="jumpList" id="faith-myr-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-myr-associated-with-myr">Associated with Myr</InnerLink></li><li><InnerLink toTop to="faith-myr-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Myr</div><div className="sub">The Guide of Perfection</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_123_the_flooded_cathedral">Pathfinder #123: The Flooded Cathedral pg. 71</Link></p>
<Floater format="faithhead" w="Myr" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Glory,Good,Law,Nobility,Strength" s="Ancestors,Archon (Good),Archon (Law),Heroism,Honor,Leadership,Resolve" w="Longsword" />
<FaithInfo pan="azlanti" aoc="Charity, lineage, and physical perfection" symbol="Branching tree and its roots" />
<h2 id="faith-myr-associated-with-myr" data-hash-target>Associated with Myr</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/shared_ancestors">Shared Ancestors</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-myr-description" data-hash-target>Description</h2>
<p>Myr represents the quest for perfection and respect for the ancestors who put individuals on their current paths. She teaches that a person's body and life are gifts to be cherished if one means to serve as a positive force in the world, and that dedicating one's life to amazing accomplishments honors one's lineage.</p>
<p>In Azlanti society, many people prayed to Myr for the health of their children and their bloodlines. As the aristocracy became more prominent and noble heritage became a seeming prerequisite to enjoy the fruits of the empire, people flocked to churches of Myr in hopes of tracing their lineage back to some of the fabled founders of the Azlanti people. The Azlanti also worshiped Myr for her devotion to charity. In the purest sense, Myr represented the ideal that humanity, when most physically able and endowed with the greatest resources, should serve those less fortunate. She taught that those who had the most had the most to give and should provide for others to the best of their ability.</p>
<p>Toward the end of the Azlanti empire, a growing number of citizens, - particularly athletes, warriors, and those who wished to be athletes or warriors - began to worship Myr because of the desire to improve their physical forms, eschewing her more studious or pure elements.</p>
<p>While Myr is passionately in love with <Link to="/faith/elion">Elion</Link> and misses him while he's on his frequent, long journeys, she is quietly thankful for the more stable household that results when he's not at home.</p>
</>};
const _naderi = {hasJL:true,title: "Naderi", jsx: <><div className="jumpList" id="faith-naderi-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-naderi-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-naderi-associated-with-naderi">Associated with Naderi</InnerLink></li><li><InnerLink toTop to="faith-naderi-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Naderi</div><div className="sub">The Lost Maiden</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 77</Link></p>
<Floater format="faithhead" w="Naderi" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Charm,Nobility,Repose,Water" s="Love,Lust,Martyr,Souls" w="Dagger" />
<FaithInfo pan="other" aoc="Drowning, romantic tragedy, suicide" symbol="Ornate golden dagger" animal="Swan" color="Blue, red" cow="Galt, Nidal, Taldor, Qadira, Ustalav" nat="Taldan" />
<h2 id="faith-naderi-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_naderi deity="Naderi" />
<h2 id="faith-naderi-associated-with-naderi" data-hash-target>Associated with Naderi</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/empty_heart_full_heart">Empty Heart, Full Heart</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/heros_release_pendant">Hero's Release Pendant</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-naderi-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_faiths">Inner Sea Faiths pg. 80</Link></p>
<h4 id="faith-naderi-cleric-inquisitor-warpriest">Cleric, Inquisitor, Warpriest</h4>
<ul>
<li><Link to="/spell/confusion_lesser">Confusion, Lesser</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/crushing_despair">Crushing Despair</Link> can be prepared as a 3rd-level spell</li>
<li><Link to="/spell/suffocation">Suffocation</Link> can be prepared as a 5th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-naderi-description" data-hash-target>Description</h2>
<p>Three centuries ago, as one of <Link to="/faith/shelyn">Shelyn's</Link> divine servitors, Naderi learned that a pair of lovers in Taldor who had long entreated the Eternal Rose for protection were quickly losing hope. She appeared in person to them in the mist of a great waterfall, affirming love's transcendence over mortal obstacles. Further, to hearten the lovers, she explained that love is one of the few bonds that sometimes endures beyond the end of mortal life, drawing souls together in the afterlife. To her shock, the young lovers took her words quite literally; they embraced and threw themselves into the falls, giving her thanks for showing them a way to truly be together at last.</p>
<p>This sacrifice propelled the dismayed Naderi - who had not intended to drive the lovers to their deaths - into godhood as the patron of suicide, especially for the cause of love. Her ascension burned away those elements of her nature not connected to this area of concern. Most forms of beauty ceased to touch her, though the beauty of love and the allure of tragic romance still called to her. Much of her capacity for true happiness was left behind as well, leaving her able to experience only bittersweet joy. Terrified of the changes she felt within herself, and believing she had betrayed Shelyn by accidentally turning two of her followers to her own worship and simultaneously driving them to suicide, Naderi fled Shelyn's realm.</p>
<p>Shelyn pursued, not out of anger, but out of concern, but Naderi eluded her. Over the centuries, the Eternal Rose has repeatedly attempted to reach Naderi, for she feels the Lost Maiden's nature gradually taking on a darker cast and is determined not to lose another loved one the way she lost her brother <Link to="/faith/zon_kuthon">Zon-Kuthon</Link>. Meanwhile, the dark gods <Link to="/faith/urgathoa">Urgathoa</Link> and <Link to="/faith/zyphus">Zyphus</Link> court Naderi, hoping to encourage the flowering of the more nihilistic side of her personality. Naderi herself remains a precariously balanced figure, clinging to the memory of the light and love and beauty she experienced as Shelyn's servitor, while struggling with a growing conviction that love is only ever consummated in death, and a burgeoning fascination with the aesthetics of suicide. She appears as a dark-haired young woman with large, haunted eyes, clad in waterlogged white garments and carrying a dagger.</p>
</>};
const _nalinivati = {hasJL:true,title: "Nalinivati", jsx: <><div className="jumpList" id="faith-nalinivati-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nalinivati-associated-with-nalinivati">Associated with Nalinivati</InnerLink></li><li><InnerLink toTop to="faith-nalinivati-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nalinivati</div><div className="sub">The Serpent's Kiss</div></div>
<p><strong>Sources</strong> <Link to="/source/dragon_empires_gazetteer">Dragon Empires Gazetteer pg. 58</Link></p>
<Floater format="faithhead" w="Nalinivati" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Charm,Magic,Nobility,Rune,Scalykind" s="Arcane,Aristocracy,Captivation&#42;,Divine,Leadership,Love,Lust,Rites&#42;,Wards" w="Urumi" />
<FaithInfo pan="tian" aoc="Fertility, nagaji, snakes, sorcery" symbol="Snake coiled in a lotus flower" animal="Snake" cow="Dtang Ma, Nagajor, Xa Hoi, Xidao" nat="Naga" />
<h2 id="faith-nalinivati-associated-with-nalinivati" data-hash-target>Associated with Nalinivati</h2>
<blockquote>
<h3 id="faith-nalinivati-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/legacy_of_dragons">Legacy of Dragons pg. 31</Link></p>
<h4 id="faith-nalinivati-cleric-inquisitor-oracle-warpriest">Cleric, Inquisitor, Oracle, Warpriest</h4>
<ul>
<li><Link to="/spell/tail_strike">Tail Strike</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-nalinivati-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/dragon_empires_gazetteer">Dragon Empires Gazetteer pg. 61</Link><br/>Nalinivati was the legendary first queen of Nagajor, who gave birth to the varied <Link to="/family/naga">naga</Link> races in ages past. A powerful sorceress, Nalinivati used her own sorcery to ascend to godhood. Called the Queen of Nagas, Nalinivati is the goddess of sorcery and snakes, and is the patron goddess of the nagaji. Also known as the Serpent's Kiss, Nalinivati is a goddess of fertility as well, and has been romantically linked with <Link to="/faith/daikitsu">Daikitsu</Link>, though the two goddesses neither confirm nor deny the rumors. Her worship is most widespread in Nagajor, but sorcerers, nagas, smitten lovers, and snake cults throughout Tian Xia venerate her. Nalinivati appears as an immense naga with brilliantly colored hair and scales. She is often depicted in art as emerging from an egg, or as guarding a clutch of eggs.</p>
</>};
const _nalmungder = {hasJL:true,title: "Nalmungder", jsx: <><div className="jumpList" id="faith-nalmungder-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nalmungder-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nalmungder-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nalmungder</div><div className="sub">He Who Waits Below the Stairs</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 318</Link></p>
<Floater format="faithhead" w="Nalmungder" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Darkness,Earth,Evil,Trickery" s="Caves,Daemon,Deception,Loss" w="Sickle" />
<FaithInfo pan="daemon" aoc="Basements, closets, delusions of safety" symbol="Stairs down into darkness" animal="Spider" color="Black, brown" />
<h2 id="faith-nalmungder-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nalmungder deity="Nalmungder" />
<h2 id="faith-nalmungder-description" data-hash-target>Description</h2>
<p>Nalmungder, He Who Waits Below the Stairs, dwells in a lightless realm snaking below other harbingers' domains. He appears as a shapeless mass of darkness and teeth.</p>
</>};
const _nameless = {hasJL:true,title: "Nameless", jsx: <><div className="jumpList" id="faith-nameless-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nameless-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nameless-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nameless</div><div className="sub">Upon an Empty Throne</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 132</Link></p>
<Floater format="faithhead" w="Nameless" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Artifice,Evil,Nobility,Strength" s="Sahkil" w="Longsword" />
<FaithInfo pan="sahkil" aoc="Delusions of authority, doubt, torment" />
<h2 id="faith-nameless-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nameless deity="Nameless" />
<h2 id="faith-nameless-description" data-hash-target>Description</h2>
<p>Nameless manifests as a lingering thought in the back of one's mind, a misheard sound, or a vague sense of movement out of the corner of one's eye. Upon an Empty Throne seeks to crush those who aspire to power, and doesn't bother to discriminate between the righteous and the wicked.</p>
</>};
const _narakaas = {hasJL:true,title: "Narakaas", jsx: <><div className="jumpList" id="faith-narakaas-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-narakaas-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-narakaas-associated-with-narakaas">Associated with Narakaas</InnerLink></li><li><InnerLink toTop to="faith-narakaas-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Narakaas</div><div className="sub">The Cleansing Sentence</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 13</Link></p>
<Floater format="faithhead" w="Narakaas" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Death,Magic,Repose,Rune" w="Greataxe" />
<FaithInfo pan="psychopomp" aoc="Atonement, difficult choices, and pain" symbol="A vertical line intersected by two diagonal lines and capped with a circle" />
<h2 id="faith-narakaas-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_narakaas deity="Narakaas" />
<h2 id="faith-narakaas-associated-with-narakaas" data-hash-target>Associated with Narakaas</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Classes<ul>
<li><Link to="/pclass/mortal_usher">Mortal Usher</Link></li>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-narakaas-description" data-hash-target>Description</h2>
<p>A composite entity, Narakaas is born from the untold pieces of souls cleaved off as mortals grew and discarded parts of themselves. They reflect personal choices, sacrifice of self, and countless little deaths that come before a soul finally arrives in the Boneyard. They understand that a broken thing - especially one repaired - is not less valuable but simply different, and sometimes even more precious for the history it now embodies. In mortals, such personal change is difficult and almost always accompanied by physical and emotional pain, and many souls wind up straddling two extremes or failing to complete their transformation before they die. The Cleansing Sentence offers such souls the option to endure terrible pain or perform onerous tasks to prove their commitment to redemption or damnation. They are also the psychopomp who judges good mortals driven to terrible deeds by their beliefs and convictions and tests their mettle to see where their souls truly belong.</p>
<p>Narakaas represents the acceptance of pain and the growth it fosters; they don't revel in pain, and entities that do - such as <Link to="/family/kyton">kytons</Link> - are anathema to the Cleansing Sentence. Shockingly optimistic given their purview, Narakaas believes in the power of redemption, and they have turned a number of kytons to the Boneyard's cause. The Cleansing Sentence manifests as an androgynous, humanoid form with stag-like legs, assembled from thousands of smaller pieces held together by a golden light. Nothing beyond simple, expressionless eyes and tear-stained streaks mar their otherwise featureless face. Their divine realm, Menagerel, is likewise patchwork, assembled from a thousand painful memories of home.</p>
</>};
const _narriseminek = {hasJL:true,title: "Narriseminek", jsx: <><div className="jumpList" id="faith-narriseminek-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-narriseminek-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-narriseminek-associated-with-narriseminek">Associated with Narriseminek</InnerLink></li><li><InnerLink toTop to="faith-narriseminek-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Narriseminek</div><div className="sub">The Crownless, the Maker of Kings</div></div>
<p><strong>Sources</strong> <Link to="/source/concordance_of_rivals">Concordance of Rivals pg. 14</Link></p>
<Floater format="faithhead" w="Narriseminek" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Chaos,Knowledge,Liberation,Madness" w="Handaxe" />
<FaithInfo pan="protean" aoc="Ascendance, keketars, and revelations" symbol="Imentesh head wreathed in a circle of flame" />
<h2 id="faith-narriseminek-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_narriseminek deity="Narriseminek" />
<h2 id="faith-narriseminek-associated-with-narriseminek" data-hash-target>Associated with Narriseminek</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Prestige Class<ul>
<li><Link to="/pclass/proctor">Proctor</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-narriseminek-description" data-hash-target>Description</h2>
<p>Narriseminek, sometimes called Intercessor of the Speakers, often manifests as a <Link to="/monster/naunet">naunet</Link>, <Link to="/monster/imentesh">imentesh</Link>, or <Link to="/monster/keketar">keketar</Link> protean, with a circular scar or burn upon its head as if it had been mutilated by a molten crown. Their rarely observed true form is that of a golden, iridescent protean with empty eye sockets, crowned with a drifting halo of dozens of burning eyes. They rarely deal with non-proteans, as they are largely occupied with exalting lesser proteans into keketars or <Link to="/monster/izfiitar">izfiitars</Link> as well as granting philosophy-altering revelations to entire choruses at a time.</p>
<p>The clergy of the Crownless focus on prophecy and transformation, spending their time divining the future and using transformative magic to alter their bodies and those of any other willing creatures - an act which the Maker of Kings supports. Members of Narriseminek's clergy have even been known to physically embody their own patron.</p>
<p>The domain of Narriseminek, whose name is sung and largely incomprehensible to non-proteans, is more commonly known as the Drifting Mountain of Narriseminek the Crownless. A massive, miles-wide concretion of stone and crystal with myriad constellation islands, it pulses with a subtle heartbeat and contains a great subterranean temple of the proteans' dualistic divinity. At the heart of this domain is a mysterious artifact known as the <em>Singing-Luminous Eye of the Speakers.</em></p>
</>};
const _nataka = {hasJL:true,title: "Nataka", jsx: <><div className="jumpList" id="faith-nataka-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nataka-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nataka-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nataka</div><div className="sub">The Red King</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 126</Link></p>
<Floater format="faithhead" w="Nataka" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Destruction,Evil,Fire,Weather" s="Arson,Catastrophe,Seasons,Smoke" w="Scimitar" />
<FaithInfo pan="oni" aoc="Drought, forest fires, perfume" />
<h2 id="faith-nataka-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nataka deity="Nataka" />
<h2 id="faith-nataka-description" data-hash-target>Description</h2>
<p>To the Red King, there is no perfume sweeter than smoke. He appears as a towering, handsome <Link to="/monster/fire_yai">fire yai</Link> with two mouths and four eyes, and he dwells in a scorched valley that lies in the mountainous border region between Dtang Ma and Xa Hoi.</p>
</>};
const _neith = {hasJL:true,title: "Neith", jsx: <><div className="jumpList" id="faith-neith-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-neith-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Neith</div><div className="sub">Ruler of Arrows</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 65</Link></p>
<Floater format="faithhead" w="Neith" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Animal,Artifice,Good,War,Water" s="Agathion,Construct,Feather,Fur,Oceans,Tactics" w="Shortbow" />
<FaithInfo pan="osirion" aoc="Hunting, war, weaving" symbol="A shield and two crossed arrows" animal="Bee" />
<h2 id="faith-neith-description" data-hash-target>Description</h2>
<p>Neith is a goddess of war and hunting, but also of domestic arts such as weaving. She stands guard over the bodies of fallen soldiers and is responsible for teaching humanity how to make the weapons of war. From her loom, she also weaves bandages and shrouds for wounded or slain warriors, and in this aspect she is venerated as a funerary goddess. Neith is the protector of the stomach, and guards the canopic jar that holds this organ. A divinity of creation, Neith is said to weave the world on her loom every day, though <Link to="/faith/ptah">Ptah</Link> and <Link to="/faith/ra">Ra</Link> are more usually venerated as creators.</p>
<p>Neith is also a water deity, and as <Link to="/faith/wadjet">Wadjet</Link> is the embodiment of the River Sphinx, Neith is goddess of the oceans that surround Osirion. While on a long hunt in the desert, Neith encountered <Link to="/faith/set">Set</Link>, and their liaison resulted in the birth of a son, the crocodile god <Link to="/faith/sobek">Sobek</Link>. Neith is respected for her wisdom, and on many occasions has served as a mediator between <Link to="/faith/horus">Horus</Link> and Set. Neith appears as a woman wearing a red deshret crown. She is occasionally depicted wearing armor, and always carries a bow and arrows.</p>
<p>Hunters, rangers, sailors, smiths, soldiers, and warriors all worship Neith as their patron. Clerics of Neith are usually skilled smiths or weavers, or both, and like their goddess, they do not marry.</p>
</>};
const _nephthys = {hasJL:true,title: "Nephthys", jsx: <><div className="jumpList" id="faith-nephthys-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nephthys-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nephthys</div><div className="sub">Mistress of the Mansion</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_80_empty_graves">Pathfinder #80: Empty Graves pg. 71</Link></p>
<Floater format="faithhead" w="Nephthys" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Chaos,Charm,Community,Darkness,Protection" s="Cooperation,Defense,Lust,Night,Protean,Purity" w="Light mace" />
<FaithInfo pan="osirion" aoc="Mourning, night, protection of the dead" symbol="A basket atop a palace" animal="Kite" />
<h2 id="faith-nephthys-description" data-hash-target>Description</h2>
<p>The ancient Osirians placed great importance on the safety of their deceased loved ones, and Nephthys was a funerary deity who protected the dead and mourned their loss. In particular, Nephthys is the guardian of the lungs and the canopic jar that contains them. As her husband and brother <Link to="/faith/set">Set</Link> is the god of darkness and deserts, Nephthys is the goddess of night and the edge of the desert, the border between civilization and wilderness.</p>
<p>Nephthys is the sister of <Link to="/faith/isis">Isis</Link> and <Link to="/faith/osiris">Osiris</Link> and the sister-wife of Set. Following Osiris's murder at the hands of Set, Nephthys grieved along with Isis, and helped her sister gather the scattered pieces of Osiris's dismembered body. She also nursed and protected the young <Link to="/faith/horus">Horus</Link>. Although she is Set's wife, Nephthys does not normally support her husband, instead siding with Isis and Osiris in most conflicts. Having conceived no children with Set, Nephthys plied Osiris with wine and seduced him, later giving birth to a son, <Link to="/faith/anubis">Anubis</Link>. Nephthys appears as a woman with winged arms wearing a headdress in the shape of a basket atop a tower - a representation of the hieroglyphic symbol of her name, and also her holy symbol.</p>
<p>Nephthys does not usually have temples of her own, though she is often represented in churches of Anubis, Isis, and Osiris, or more rarely, alongside her husband Set in his temples. These small shrines are available for worshipers to leave their goddess small offerings and offer her prayers. Clerics of Nephthys assist other priests at funerals and work as professional mourners, even working closely with the church of <Link to="/faith/pharasma">Pharasma</Link> when needed.</p>
</>};
const _nergal = {hasJL:true,title: "Nergal", jsx: <><div className="jumpList" id="faith-nergal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nergal-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nergal-associated-with-nergal">Associated with Nergal</InnerLink></li><li><InnerLink toTop to="faith-nergal-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nergal</div><div className="sub">The Slow Death</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 326</Link></p>
<Floater format="faithhead" w="Nergal" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Death,Evil,Law,War" s="Blood,Devil (Evil),Devil (Law),Murder,Venom" w="Spiked chain" />
<FaithInfo pan="dukes" aoc="Atrocity, pestilence, war" symbol="Sun rising over battlefield" animal="Jackal" color="Black, tan" />
<h2 id="faith-nergal-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nergal deity="Nergal" />
<h2 id="faith-nergal-associated-with-nergal" data-hash-target>Associated with Nergal</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Feats"><IonItem color="light" slot="header"><IonLabel>Feats</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/feat/hellish_shackles">Hellish Shackles</Link></li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-nergal-description" data-hash-target>Description</h2>
<p>Nergal - also known as the Slow Death - is the lesser half of a bisected god of war. Nergal maintains a seething jealousy for his more powerful counterpart, the demon lord <Link to="/faith/nurgal">Nurgal</Link>.</p>
</>};
const _neshen = {hasJL:true,title: "Neshen", jsx: <><div className="jumpList" id="faith-neshen-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-neshen-associated-with-neshen">Associated with Neshen</InnerLink></li><li><InnerLink toTop to="faith-neshen-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Neshen</div><div className="sub">Knight of the Steel Lash</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Neshen" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Good,Law,Liberation,Strength" s="Archon (Good),Archon (Law),Freedom,Judgment,Resolve" w="Ranseur" />
<FaithInfo pan="empyreal" aoc="Penitence, repentance, suffering" symbol="Coiled steel lash" animal="Ram" color="Iron gray, red" />
<h2 id="faith-neshen-associated-with-neshen" data-hash-target>Associated with Neshen</h2>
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
<h2 id="faith-neshen-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>Neshen's followers are those who desire to turn their lives around and embrace the path of light. The Knight of the Steel Lash may require them to undergo physical duress and difficult obedience, in a process that can take years, but those who come to him eventually reach their coveted atonement.</p>
</>};
const _nethys = {hasJL:true,title: "Nethys", jsx: <><div className="jumpList" id="faith-nethys-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nethys-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nethys-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-nethys-associated-with-nethys">Associated with Nethys</InnerLink></li><li><InnerLink toTop to="faith-nethys-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nethys</div><div className="sub">The All-Seeing Eye</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 100</Link></p>
<Floater format="faithhead" w="Nethys" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Destruction,Knowledge,Magic,Protection,Rune" s="Aeon,Arcane,Catastrophe,Defense,Divine,Education (Knowledge),Rites&#42;,Solitude,Thought,Wards" i="Clandestine,Fate,Heresy,Possession,Sedition,Zeal" w="Quarterstaff" o={<>Priests are forbidden from using <Link to="/spell/imbue_with_spell_ability">imbue with spell ability</Link> (or similar spells that grant spellcasting abilities) on living targets that cannot normally use spells or use spell-like abilities; it is considered an unworthy sharing of blessed magic.</>} t="Forbiddance" />
<FaithInfo pan="core" otherPan={["ascended","elf","gnome","kobold"]} aoc="Magic" realm="Ahkanefti, Maelstrom" minions={<><Link to="/family/aeon">aeons</Link>, elementals, <Link to="/family/sphinx">sphinxes</Link></>} herald={<><Link to="/monster/arcanotheign">Arcanotheign</Link> (a feminine cloud of energy)</>} temple="cathedrals, libraries, towers" days="Abjurant Day (traditional day for the testing of apprentices, November 8), Evoking Day (festival of fireworks and trading of spells, November 18), Transmutatum (day of reflection; November 28)" symbol="Two-toned mask" animal="Zebra" color="Black, white" cow="Absalom, Geb, Katapesh, Kyonin, Nex, Numeria, Osirion, Thuvia" nat="Garundi" />
<h2 id="faith-nethys-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nethys deity="Nethys" />
<h2 id="faith-nethys-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 78</Link><br/>Nethys grants a permanent +1 untyped bonus to Intelligence.</p>
</blockquote>
<h2 id="faith-nethys-associated-with-nethys" data-hash-target>Associated with Nethys</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Class Options"><IonItem color="light" slot="header"><IonLabel>Class Options</IonLabel></IonItem><div slot="content">
<ul>
<li>Archetypes<ul>
<li>Bard<ul>
<li><Link to="/arc-bard/magician">Magician</Link></li>
</ul>
</li>
<li>Cleric<ul>
<li><Link to="/arc-cleric/cloistered_cleric">Cloistered Cleric</Link></li>
</ul>
</li>
<li>Magus<ul>
<li><Link to="/arc-magus/staff_magus">Staff Magus</Link></li>
</ul>
</li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/arcane_depth">Arcane Depth</Link></li>
<li><Link to="/trait/magic_is_life">Magic Is Life</Link></li>
<li><Link to="/trait/thirst_for_knowledge">Thirst for Knowledge</Link></li>
<li><Link to="/trait/underlying_principles">Underlying Principles</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/arcane_insight">Arcane Insight</Link></li>
<li><Link to="/feat/forceful_channel">Forceful Channel</Link></li>
<li><Link to="/feat/magical_epiphany">Magical Epiphany</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Spells"><IonItem color="light" slot="header"><IonLabel>Spells</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/spell/channel_the_gift">Channel the Gift</Link></li>
<li><Link to="/spell/fractions_of_heal_and_harm">Fractions of Heal and Harm</Link></li>
<li><Link to="/spell/medusas_bane">Medusa's Bane</Link></li>
<li><Link to="/spell/spell_gauge">Spell Gauge</Link></li>
<li><Link to="/spell/spell_scourge">Spell Scourge</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Altar<ul>
<li><Link to="/magic-altar/altar_of_nethys">Altar of Nethys</Link></li>
</ul>
</li>
<li>Armor<ul>
<li><Link to="/magic-armor/all_seeing_armor">All-Seeing Armor</Link></li>
</ul>
</li>
<li>Rings<ul>
<li><Link to="/magic-ring/nethysian_ring_of_minor_spell_storing">Nethysian Ring of Minor Spell Storing</Link></li>
<li><Link to="/magic-ring/ring_of_wizardry_type_1">Ring of Wizardry (type I)</Link></li>
<li><Link to="/magic-ring/ring_of_wizardry_type_2">Ring of Wizardry (type II)</Link></li>
<li><Link to="/magic-ring/ring_of_wizardry_type_3">Ring of Wizardry (type III)</Link></li>
<li><Link to="/magic-ring/ring_of_wizardry_type_4">Ring of Wizardry (type IV)</Link></li>
</ul>
</li>
<li>Staff<ul>
<li><Link to="/magic-staff/staff_of_nethys">Staff of Nethys</Link></li>
</ul>
</li>
<li>Weapon<ul>
<li><Link to="/magic-weapon/quarterstaff_of_entwined_serpents">Quarterstaff of Entwined Serpents</Link></li>
</ul>
</li>
<li>Wondrous Items<ul>
<li><Link to="/magic-wondrous/mask_of_conflicting_energies">Mask of Conflicting Energies</Link></li>
<li><Link to="/magic-wondrous/spellsight_bracer">Spellsight Bracer</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
<IonAccordion value="Monsters"><IonItem color="light" slot="header"><IonLabel>Monsters</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/monster/arcanotheign">Arcanotheign</Link> (Herald)›</li>
<li><Link to="/monster/burleev">Burleev</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_41_the_thousand_fangs_below">Pathfinder #41: The Thousand Fangs Below pg. 73</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li><Link to="/monster/blink_dog">Blink Dog</Link> [^T]</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/cloaker">Cloaker</Link> [^T]</li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-nethys-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 107</Link></p>
<h4 id="faith-nethys-bard">Bard</h4>
<ul>
<li><Link to="/spell/imbue_with_spell_ability">Imbue with Spell Ability</Link> can be prepared as a 3rd-level spell</li>
<li><Link to="/spell/arcane_lock">Arcane Lock</Link> can be prepared as a 2nd-level spell</li>
</ul>
</blockquote>
<ul>
<li><Link to="/spell/permanency">Permanency</Link> can be prepared as a 4th-level spell</li>
</ul>
<blockquote>
<h4 id="faith-nethys-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/arcane_mark">Arcane Mark</Link> can be prepared as a 0-level spell</li>
<li><em>Arcane Lock</em> can be prepared as a 2nd-level spell</li>
<li><Link to="/spell/foxs_cunning">Fox's Cunning</Link> can be prepared as a 2nd-level spell</li>
<li><em>Permanency</em> can be prepared as a 5th-level spell</li>
</ul>
<h4 id="faith-nethys-sorcerer-wizard">Sorcerer, Wizard</h4>
</blockquote>
<ul>
<li><Link to="/spell/imbue_with_spell_ability">Imbue with Spell Ability</Link> can be prepared as a 4th-level spell</li>
</ul>
<h2 id="faith-nethys-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 101</Link><br/>Nethys's only concern is magic - its use, creation, and innovation. He is aware of his mortal worshipers and rewards their devotion with divine power, but not for their use of magic alone. When some mortal tyrant outlaws the use of magic, Nethys expects his followers to intervene, though he issues no call to crusade. Likewise, those who perceive new avenues of magic and pursue them gain his favor, regardless of the nature or purpose of the magic. His total awareness means he sees every success and every failure, from the first cantrip learned by a fledgling hedge wizard to the rudiments of star-exploding magic developed on the farthest-flung planet.</p>
<p>Other gods may take parental roles toward their churches, but Nethys acts more like the volatile but dispassionate guardian of an estate, unconcerned about individual heirs as long as the vast legacy of the family continues. Queries made of the All-Seeing Eye via <Link to="/spell/commune">commune</Link> and similar spells always give accurate information, but his tone might range from amused to cold to disappointed to enraged, seemingly without rhyme or reason. Other deities have tried to stabilize or cure his shattered mind and violent mood swings, but he inevitably perceives any progress as a depletion of his energy and negates their efforts. His allies have learned to tolerate his ever-changing nature, keeping him at a respectful arm's length for the sake of his knowledge.</p>
<p>Nethys is a proponent of magic for all purposes, even frivolous or wasteful ones. Magic is an infinite resource that permeates all dimensions, and thus he insists there is no need to limit its use for fear of its eventual depletion. He sees magic-drained places like the Mana Wastes as aberrations, tumors in the world that can be excised, though dealing with them is not a high priority unless they begin to grow and threaten the healthy flow of magic elsewhere. Nethys isn't averse to technology unless it interferes with or supplants magic; indeed, he relishes the blending of technology and magic.</p>
<p>Nethys normally appears as a male human crackling with power, one side of him burned and broken, the other half calm and serene. This duality is usually emphasized in artwork, which often depicts the god releasing terrible magic from his broken side even as he casts spells from his good side to heal the wounds he just caused. Though he is generally depicted as Garundi, some regional temples deviate from this by showing him as a member of a prominent local race or as an Azlanti.</p>
<section data-footnotes>
<h3 id="faith-nethys-label">Footnotes</h3>
<ol>
<li id="faith-nethys-T">
<p>This creature is summoned with the <Link to="/template/celestial">celestial</Link> template if you are good, or with the <Link to="/template/fiendish">fiendish</Link> template if you are evil; you may choose either if you are neutral. <InnerLink id="backlink-faith-nethys-ref-T-1" data-hash-target to="faith-nethys-ref-T-1" aria-label="Back to reference T-1">↩</InnerLink> <InnerLink id="backlink-faith-nethys-ref-T-2" data-hash-target to="faith-nethys-ref-T-2" aria-label="Back to reference T-2">↩<sup>2</sup></InnerLink></p>
</li>
</ol>
</section>
</>};
const _ng = {hasJL:true,title: "Ng", jsx: <><div className="jumpList" id="faith-ng-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ng-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-ng-associated-with-ng">Associated with Ng</InnerLink></li><li><InnerLink toTop to="faith-ng-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ng</div><div className="sub">The Hooded</div></div>
<p><strong>Sources</strong> <Link to="/source/the_first_world_realm_of_the_fey">The First World, Realm of the Fey pg. 30</Link></p>
<Floater format="faithhead" w="Ng" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Knowledge,Magic,Travel,Weather" s="Exploration,Seasons,Thought,Trade" w="Gauntlet" />
<FaithInfo pan="eldest" aoc="Seasons, secrets, wanderers" symbol="Silver hood containing stars and a comet" animal="Migratory animals" color="Silver" />
<h2 id="faith-ng-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_ng deity="Ng" />
<h2 id="faith-ng-associated-with-ng" data-hash-target>Associated with Ng</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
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
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-ng-description" data-hash-target>Description</h2>
<p>Taciturn and mysterious, Ng the Hooded is the patron of those wanderers who - unlike happy-go-lucky <Link to="/faith/desna">Desnans</Link> - understand the seriousness of what they do, cognizant of the physical dangers of the open road as well as the larger metaphysical dangers such freedom represents. As with every traveler met on a lonely road far from civilization, the Lord of the Crossroads is an enigma. While many Eldest and gods like <Link to="/faith/norgorber">Norgorber</Link> concern themselves with secrets, Ng's are perhaps the greatest, as even his most steadfast worshipers have no idea what he truly is, nor what ends he might be pursuing. Indeed, the Hooded rarely acknowledges his worshipers at all, leading some to question whether he's actually responsible for granting spells to those who pray to him.</p>
<p>Ng always appears as a humanoid figure draped in flowing silver robes that cover his entire body save for his hands, and whose cowl shields his face in perpetual darkness. Though generally thought of as male, the Eldest is similar to <Link to="/faith/the_lantern_king">the Lantern King</Link> in that the only marker of gender is his voice, which always sounds detached and dispassionate. The only visible part of his body is his hands, always garbed in delicate silver gloves, and those who have noted signs of his passing find just the swishing trail of robes, with no sign of footprints.</p>
</>};
const _nhimbaloth = {hasJL:true,title: "Nhimbaloth", jsx: <><div className="jumpList" id="faith-nhimbaloth-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nhimbaloth-associated-with-nhimbaloth">Associated with Nhimbaloth</InnerLink></li><li><InnerLink toTop to="faith-nhimbaloth-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nhimbaloth</div><div className="sub">The Empty Death</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 69</Link></p>
<Floater format="faithhead" w="Nhimbaloth" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Death,Evil,Plant,Void" s="Dark Tapestry,Decay,Entropy,Fear,Isolation,Undead" w="light_&gt;Flail" />
<FaithInfo pan="outer" aoc="Despair, ghosts, swamps" symbol="Dripping skull with jaw stuffed with wet moss" />
<h2 id="faith-nhimbaloth-associated-with-nhimbaloth" data-hash-target>Associated with Nhimbaloth</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/unspeakable_bond">Unspeakable Bond</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/dreamed_secrets">Dreamed Secrets</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-nhimbaloth-description" data-hash-target>Description</h2>
<p>When mortals die, their souls slip from the flesh and enter the River of Souls, where they are eventually carried to <Link to="/faith/pharasma">Pharasma's</Link> Boneyard to be judged. Yet this river, as with any river, is not wholly without peril. Predators hunt the metaphysical banks and depths of the River of Souls, eager to pluck out and devour drifting souls before they can be sent on to their final rewards. Mysterious Nhimbaloth feeds upon those predators, and revels in the digestion of souls already being digested in the gullets of those who would deem themselves the hunters of the dead.</p>
<p>Nhimbaloth's presence is most often felt in tangled swamps, desolate shorelines, or remote stretches of river. Her cultists hold that <Link to="/monster/will_o_wisp">will-o'-wisps</Link> are her eyes and believe that the fear one endures when one knows death is near is her breath. While those who die know grief and pain, their souls can one day go on to be something greater. But those touched by Nhimbaloth know only the agony of death. They do not go on. They simply end.</p>
<p>The Empty Death is shapeless, yet evidence of her presence can be seen in the tortured, faceless undead that often haunt places she has brushed against. Wildlife rows more antagonistic in these areas, and plants grow strangely hateful to the eye and eager to tear the flesh. Strange markings on riverbanks or island shores &mdash; clusters of seven perfectly spaced divots of crumbling dry earth &mdash; are thought to be her fingerprints. Where Nhimbaloth has hunted, the world itself recoils.</p>
</>};
const _nightripper = {hasJL:true,title: "Nightripper", jsx: <><div className="jumpList" id="faith-nightripper-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nightripper-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nightripper-nascent-demon-lords">Nascent Demon Lords</InnerLink></li><li><InnerLink toTop to="faith-nightripper-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nightripper</div><div className="sub">The Promise of Pain</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Nightripper" m="Nightripper" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Darkness,Evil,Strength" s="Demon (Chaos),Demon (Evil),Ferocity,Loss,Murder" w="Bastard sword" />
<FaithInfo pan="nDemon" aoc="Botched executions, pits" symbol="Knife-fingered bone hand" animal="Trap-door spider" color="Black, red" />
<h2 id="faith-nightripper-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nightripper deity="Nightripper" />
<h2 id="faith-nightripper-nascent-demon-lords" data-hash-target>Nascent Demon Lords</h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 124</Link></p>
<p>With very few exceptions, a demon lord is never born fully formed. Instead, each must build power and resources during an extended period of transformation. Demons in this transitional stage are known as nascent demon lords.</p>
<p>At any one time, there exist hundreds - if not thousands - of nascent demon lords in the Abyss. All nascent demon lords are chaotic evil and range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by demon lords, manifesting as spell-like abilities usable twice per day each.</p>
</blockquote>
<h2 id="faith-nightripper-description" data-hash-target>Description</h2>
<p>The prolific killer known as Nightripper claimed to have murdered 953 innocents, and it took 13 attempts to finally execute him. He retains his living memories still in his role as <Link to="/faith/lamashtu">Lamashtu's</Link> favored torturer and assassin. He appears as a hideously burned and mutilated sword-wielding human wrapped in blood-soaked strips of black cloth.</p>
</>};
const _nivi_rhombodazzle = {hasJL:true,title: "Nivi Rhombodazzle", jsx: <><div className="jumpList" id="faith-nivi_rhombodazzle-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nivi_rhombodazzle-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nivi_rhombodazzle-associated-with-nivi-rhombodazzle">Associated with Nivi Rhombodazzle</InnerLink></li><li><InnerLink toTop to="faith-nivi_rhombodazzle-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nivi Rhombodazzle</div><div className="sub">The Gray Polychrome</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 184</Link></p>
<Floater format="faithhead" w="Nivi Rhombodazzle~Nivi%20Rhombodazzle" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="N" g="Unknown" d="Community,Earth,Luck,Trickery" s="Caves,Deception,Fate,Thievery" i="Recovery" w="Light hammer" />
<FaithInfo pan="other" otherPan={["gnome"]} aoc="Gems, stealth, gambling" symbol="Seven-pipped gem die" animal="Mole" color="Gray, red" cow="Dwimovel, Darklands" nat="Gnome" />
<h2 id="faith-nivi_rhombodazzle-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nivi_rhombodazzle deity="Nivi Rhombodazzle" />
<h2 id="faith-nivi_rhombodazzle-associated-with-nivi-rhombodazzle" data-hash-target>Associated with Nivi Rhombodazzle</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits"><IonItem color="light" slot="header"><IonLabel>Traits</IonLabel></IonItem><div slot="content">
<ul>
<li><Link to="/trait/agent_of_chance">Agent of Chance</Link></li>
</ul>
</div></IonAccordion>
<IonAccordion value="Magic Items"><IonItem color="light" slot="header"><IonLabel>Magic Items</IonLabel></IonItem><div slot="content">
<ul>
<li>Wondrous Item<ul>
<li><Link to="/magic-wondrous/rhombocrystal">Rhombocrystal</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion>
</IonAccordionGroup></div>
<blockquote>
<h3 id="faith-nivi_rhombodazzle-unique-spell-rules">Unique Spell Rules</h3>
<p><strong>Sources</strong> <Link to="/source/faiths_of_golarion">Faiths of Golarion pg. 49</Link></p>
<h4 id="faith-nivi_rhombodazzle-cleric-warpriest">Cleric, Warpriest</h4>
<ul>
<li><Link to="/spell/expeditious_excavation">Expeditious Excavation</Link> can be prepared as a 1st-level spell</li>
<li><Link to="/spell/invisibility_greater">Invisibility, Greater</Link> can be prepared as a 4th-level spell</li>
</ul>
</blockquote>
<h2 id="faith-nivi_rhombodazzle-description" data-hash-target>Description</h2>
<p>According to legend, Nivi Rhombodazzle was a gnome who loved the thrill of high-stakes gambling. While she was successful more often than not, she discovered, as most gamblers do, that luck inevitably runs out. Nivi's love of gambling was born not from the rush of victory, but from the excitement of the bet itself, an attitude that ultimately brought her into a situation where her debts outweighed her charms. Keeping one step ahead of her creditors, Nivi fled beneath the earth and into the Darklands. While the exact details of her early adventures underground are shrouded in mystery (mystery that some say is perpetuated by Nivi herself), what is known is that she ultimately became the first member of the <Link to="/race/svirfneblin">svirfneblin</Link> race. Whether her transformation into a svirfneblin was a result of strange eldritch energies in the Darklands, or was part of the blessing she received when she was granted divinity by <Link to="/faith/torag">Torag</Link> in exchange for a special gemstone, is unknown.</p>
<p>Some of Nivi's most fervent, if desperate, worshippers include those unfortunate <Link to="/race/gnome">gnomes</Link> who have begun to succumb to the Bleaching due to a lack of novelty and excitement in their lives. These unfortunate souls often turn to the Gray Polychrome in the hope that a divinity whose faith and existence are founded upon chance can provide them with new and exciting experiences. Some of Nivi's worshippers who have suffered the Bleaching repeat second-hand legends passed down by gnome storytellers that Nivi suffered the Bleaching during her time in the Darklands before becoming a svirfneblin; these stories often allude to the idea that even if a gnome cannot come back from the Bleaching, she might achieve new life as a svirfneblin with Nivi's blessing.</p>
<p>Nivi Rhombodazzle appears as a svirfneblin with gray hair, dressed in gray and red, and covered in precious jewelry made from gems. Her favor and disfavor take the form of wild strings of fortune or misfortune, though most followers accept that sometimes Nivi might cause failure without malice, just to make life more interesting.</p>
</>};
const _nocticula_redeemed = {hasJL:true,title: "Nocticula (Redeemed)", jsx: <><div className="jumpList" id="faith-nocticula_redeemed-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nocticula_redeemed-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nocticula_redeemed-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nocticula (Redeemed)</div><div className="sub">The Redeemer Queen</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_144_midwives_to_death">Pathfinder #144: Midwives to Death pg. 78</Link></p>
<Floater format="faithhead" w="Nocticula (Redeemed)~Nocticula%20(Redeemed)" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CN" g="Unknown" d="Artifice,Chaos,Darkness,Travel,Void" s="Exploration,Isolation,Moon,Night,Revelry" w="dagger" />
<FaithInfo pan="other" aoc="Artists, exiles, midnight" symbol="moon with a pair of smirking lips and a seven-pointed crown" animal="bat" color="blue, white" cow="New Thassilon, Varisia" nat="risen demon lord" />
<h2 id="faith-nocticula_redeemed-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nocticula_redeemed deity="Nocticula (Redeemed)" />
<h2 id="faith-nocticula_redeemed-description" data-hash-target>Description</h2>
<p>Outsiders lack something inherent to the mortal condition: free will. When an outsider is created, it is an extension of its home plane, whether it's a personification of fire or water, good or evil, law or chaos. Only outsiders born on the Material Plane can make their own choices and forge their own destinies. Yet as in any set of rules, there are exceptions, and one of the most striking is the recent rise of Nocticula from the rank of demon lord to full deity.</p>
<p>No one event triggered Nocticula's rise from evil. For thousands of years, she served as a patron of assassins and a paragon of destructive lust, yet for many of those centuries she also served as a potent guard against the proliferation of demonic lords - her realm in the Abyss was quite literally built upon the corpses of demon lords she'd slain. Likewise, her rise into the role of Redeemer Queen was built upon these corpses, for with each demon lord she destroyed, she gained not only power, but the conviction to turn against her own nature.</p>
<p>Whether her full-fledged divinity was caused by her final flight from the evil of the Abyss, the cumulative karma built up from the defeat of so many demon lords, or the metaphysical support of mortal believers is irrelevant to the fact that today, Nocticula exists as a power of her own, separate from the Abyss and no longer a mere demon. Among her first acts upon becoming a deity was the creation of her planar realm - an archipelago of islands extending from the shores of the Boundless Azure Ocean in Elysium into the churning waters of the Maelstrom. This realm, known as Midnight's Palette, is inspired in some part by her prior realm in the Abyss, yet whereas the components of the Midnight Isles were formed from the bodies of slaughtered demon lords, the lands of Midnight's Palette took their shapes from the artistic works of 24 of Nocticula's most devoted worshippers. In time, as her faith grows, more isles will doubtless form from the talents of her faithful.</p>
<p>Those who venerated Nocticula as a demon lord find themselves faced with a difficult choice. Some certainly followed their goddess and sought to change their ways, but many have stubbornly refused to give up their love of murder and hedonism. These worshippers have gravitated to other demon lords, particularly to <Link to="/faith/shax">Shax</Link>, <Link to="/faith/socothbenoth">Socothbenoth</Link>, and <Link to="/faith/zura">Zura</Link>. Nocticula's old realm of the Midnight Isles remains under the control of <Link to="/faith/shamira">Shamira</Link>, who is the most likely candidate to ascend from nascent demon lord to full demon lord and fill the vacancy Nocticula left behind. Shamira bears no ill will toward her prior mistress, but other demon lords and their cults are eager for vengeance, if only out of fear that they themselves might someday "lose their way" from the pleasures of violence and sin.</p>
<p>The faith of the Redeemer Queen is spreading quickly, particularly through New Thassilon, where one-time Runelord Sorshen functions as Nocticula's most powerful supporter. What role the faith has to play in the world at large remains to be seen, but as long as despots suppress artistic integrity, as long as society rejects eccentrics, and as long as those who find nothing to fear from the darkest reaches of the night endure, her religion will only grow.</p>
</>};
const _nocticula = {hasJL:true,title: "Nocticula", jsx: <><div className="jumpList" id="faith-nocticula-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nocticula-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nocticula-associated-with-nocticula">Associated with Nocticula</InnerLink></li><li><InnerLink toTop to="faith-nocticula-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nocticula</div><div className="sub">Our Lady in Shadow</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Nocticula" m="Nocticula" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Charm,Darkness,Evil" s="Demon (Chaos),Demon (Evil),Loss,Lust,Night,Shadow (Darkness)" w="Hand crossbow" />
<FaithInfo pan="demon" aoc="Assassins, darkness, lust" symbol="Thorny pointed crown" animal="Bat" color="Black, pink" />
<h2 id="faith-nocticula-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nocticula deity="Nocticula" />
<h2 id="faith-nocticula-associated-with-nocticula" data-hash-target>Associated with Nocticula</h2>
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
<h2 id="faith-nocticula-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 80</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 21</Link><br/>The first <Link to="/monster/succubus">succubus</Link> is a beautiful but deadly creature. Lady Nocticula is fond of wearing her dark hair in complex styles. Her eyes are devoid of pupils, her fingers are tipped with talons, and her legs end in stony hooves that weep molten iron. Bat-like wings covered with glowing runes and three tails ending in stingers complete her demonic appearance. Yet, she typically appears to unsuspecting folk as a particularly beautiful woman or handsome man in order to lure them into her clutches.</p>
<p>Even demon lords aren't safe from her deadly temptations; the number of demon lords she's seduced and then assassinated is impressive. Among her greatest triumphs was Vyriavaxus, the demon lord of shadows, from whom she won the grudging loyalty of the shadow demons. Other notable victims include several of her prior competitors for the position of Queen of the Succubi, including Marah (once a demigoddess of shame and scandal) and Alinythia (a demon lord of harpies, music, and seduction, and the most powerful demon lord she's slain). Her first such victim, Nahyndri, was a demigod of gems, prisons, and slavery; it was his attempt to enslave Nocticula that resulted in his death at her hands - an event that opened her eyes to the startling fact that she had the power to murder her demonic brothers and sisters. From that first death, Nocticula's lust for slaying rivals has only grown. When they die at her hands, something in her nature disrupts what usually happens to dead demon lords - rather than their essence merging with the quintessence of the Rift of Repose, her victims' energy and lives form islands in her realm of the Midnight Isles.</p>
<p>A cult of heretics preaches that Nocticula is working toward her own redemption, slaying demon lords in a bid to ascend to true divinity as a goddess of artists, outcasts, and the glories of midnight. Though the Cult of the Redeemer Queen's claims are open to dispute (particularly for those who worship Nocticula in her more traditional role as a demon lord of assassins, darkness, and lust), the cult's clerics not only continue to gain divine support from their goddess but also seem to be thriving. Their good fortune suggests there may be more than blind faith at work, and that Nocticula is indeed on the verge of being the next demon lord to attain full divinity.</p>
</>};
const _norgorber = {hasJL:true,title: "Norgorber", jsx: <><div className="jumpList" id="faith-norgorber-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-norgorber-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-norgorber-divine-gift">Divine Gift</InnerLink></li><li><InnerLink toTop to="faith-norgorber-antipaladin-code">Antipaladin Code</InnerLink></li><li><InnerLink toTop to="faith-norgorber-divine-fighting-technique">Divine Fighting Technique</InnerLink></li><li><InnerLink toTop to="faith-norgorber-associated-with-norgorber">Associated with Norgorber</InnerLink></li><li><InnerLink toTop to="faith-norgorber-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Norgorber</div><div className="sub">The Reaper of Reputation</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 108</Link></p>
<Floater format="faithhead" w="Norgorber" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NE" g="Unknown" d="Charm,Death,Evil,Knowledge,Trickery" s="Alchemy (Artifice)&#42;,Captivation&#42;,Daemon,Deception,Espionage (Knowledge),Espionage (Trickery),Greed,Memory,Murder,Shadow (Death),Thievery,Thought" i="Clandestine,Crime,Execution,Fate,Heresy,Politics,Possession,Secrets,Sedition,Sin,Torture,Vengeance" w="Short sword" />
<FaithInfo pan="core" otherPan={["ascended","halfling","taldan"]} aoc="Greed, murder, poison, secrets" realm="Duskfathom, Axis" ally={["Calistria"]} rel="Cayden Cailean (ascended brother), Iomedae (ascended sister)" enemy={["Abadar","Cayden Cailean","Iomedae","Irori","Gorum"]} minions={<><Link to="/monster/jorogumo">jorogumos</Link>, <Link to="/monster/soul_eater">soul eaters</Link>, <Link to="/monster/xill">xills</Link></>} herald={<><Link to="/monster/the_stabbing_beast">the Stabbing Beast</Link> (a scorpion-like humanoid)</>} temple="hidden complexes, thieves' guilds, warehouses" days="Ascendance Day (celebration of Norgorber's ascension to divinity, traditionally worshiped on the winter solstice)" symbol="One-eyed mask" animal="Spider" color="Black, gray" cow="Absalom, Galt, Nex, Osirion, River Kingdoms, The Shackles, Taldor, Varisia" nat="Taldan" />
<h2 id="faith-norgorber-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_norgorber deity="Norgorber" />
<h2 id="faith-norgorber-divine-gift" data-hash-target><Link to="/rule/divine_gifts">Divine Gift</Link></h2>
<blockquote>
<p><strong>Sources</strong> <Link to="/source/planar_adventures">Planar Adventures pg. 78</Link><br/>Norgorber grants a permanent +1 untyped bonus to Dexterity.</p>
</blockquote>
<h2 id="faith-norgorber-antipaladin-code" data-hash-target>Antipaladin Code</h2>
<p>Antipaladins who serve Norgorber are secretive and cunning. They prefer to strike from the shadows, even when the odds are already in their favor. They rely on traps, tricks, ambushes, and poison to weaken their foes. Their code reflects a cold and honest assessment of the human condition, and its tenets include the following adages.</p>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Antipaladin Creed"><IonItem color="light" slot="header"><IonLabel>Antipaladin Creed</IonLabel></IonItem><div slot="content">
<ul>
<li>Innocence is ignorance, and ignorance is weakness. I will seek to shed my own ignorance, and encourage ignorance in my enemies.</li>
<li>I do not take credit, nor do I accept blame. I work always in the shadows.</li>
<li>A fair fight is not worth fighting. I will take every advantage I can. No tool is beneath me.</li>
<li>Cold eyes, cold heart. My enemies can expect no mercy from me.</li>
<li>Everyone is expendable, and I will sacrifice them all as necessary.</li>
<li>Each life I take shapes the future to my lord's desires.</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-norgorber-divine-fighting-technique" data-hash-target><Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link></h2>
<blockquote>
<h3 id="faith-norgorber-norgorbers-silent-shiv">Norgorber's Silent Shiv</h3>
<p><strong>Sources</strong> <Link to="/source/divine_anthology">Divine Anthology</Link></p>
<p>Entombed within a volume known as The Reaper's Hand, the divine fighting techniques of Norgorber are among the most elusive in the Inner Sea region, but are theorized to cover the techniques that acolytes of Father Skinsaw use to move and strike unseen. Copies of this manual are rare, and those who spill its secrets to anyone unworthy often meet a swift and bloody end at the hands of the faith's inquisitors.</p>
<p><strong>Optional Replacement:</strong> A neutral evil rogue of at least 2nd level who worships Norgorber can replace a <Link to="/ability/rogue_talents">rogue talent</Link> with the following initial benefit.</p>
<p><strong>Initial Benefit:</strong> Whenever you attack an opponent that is completely unaware of your presence (such as when you are using the Stealth skill or invisible), your attack deals damage as if you were <Link to="/misc/one_size_category_larger">one size category larger</Link>. This benefit applies only to the first attack that you make against the target, and only with attacks made with light or one-handed weapons intended for creatures of your size (including thrown attacks).</p>
<p><strong>Advanced Prerequisite:</strong> <Link to="/feat/divine_fighting_technique">Divine Fighting Technique</Link>, 10 ranks in Stealt/stealth).</p>
<p><strong>Optional Advanced Replacement:</strong> A neutral evil rogue of at least 10th level who worships Norgorber can replace an <Link to="/ability/advanced_rogue_talents">advanced rogue talent</Link> with the following advanced benefit without meeting its prerequisites.</p>
<p><strong>Advanced Benefit:</strong> At the start of each round, choose one opponent that you can see and attempt a Stealth check as a swift action. If the result of your check exceeds the target's CMD, treat the target as if it were completely unaware of your presence for the purpose of the initial benefit of this divine fighting technique. If you beat the target's CMD by 5 or more, you also treat it as being completely unaware of your presence for the purposes of all class features and feats you have.</p>
</blockquote>
<h2 id="faith-norgorber-associated-with-norgorber" data-hash-target>Associated with Norgorber</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Summon Spells"><IonItem color="light" slot="header"><IonLabel>Summon Spells</IonLabel></IonItem><div slot="content">
<p><strong>Sources</strong> <Link to="/source/pathfinder_59_the_price_of_infamy">Pathfinder #59: The Price of Infamy pg. 75</Link></p>
<p>Worshippers may summon these additional creatures.</p>
<ul>
<li><strong className="hl"><Link to="/spell/summon_monster_iii">Summon Monster III</Link></strong><ul>
<li>Human <Link to="/template/lycanthrope">Natural Wererat</Link> <Link to="/template/rogue">Rogue 2</Link> (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_iv">Summon Monster IV</Link></strong><ul>
<li><Link to="/monster/choker">Choker</Link> (<Link to="/subtype/extraplanar">extraplanar</Link>)</li>
</ul>
</li>
<li><strong className="hl"><Link to="/spell/summon_monster_v">Summon Monster V</Link></strong><ul>
<li><Link to="/monster/shadow_mastiff">Shadow Mastiff</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-norgorber-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 109</Link><br/>Norgorber is one of the Ascended, a mortal who triumphed in the Test of the <em>Starstone</em> and took the mantle of the god of killers and spies. Little is known of his life as a mortal, for he has concealed this information so others can't use it against him - possibly murdering those who knew him. He has wiped knowledge of his past from even the memories of the other gods, becoming an enigma to all. Only his most favored worshipers know enough about his goals to help bring his plans to fruition in the world, and sometimes he wipes the knowledge from their minds when their tasks are done to better preserve his secrets. Some sages believe that if Norgorber's true nature were discovered, he would be undone - perhaps as a side effect of his passing the Test of the <em>Starstone,</em> or perhaps as fallout from some sacrifice he made for greater power. He is subtle, devious, and cunning, a cold killer who hides in shadows and trades on his power and information. He is a master of secrets, a true gamesman, and he welcomes all into his church - for eventually, all have secrets for which they would kill.</p>
<p>In artwork, Norgorber is most often represented only by his holy symbol: a featureless black mask, often polished to a mirror sheen. Some artists evoke his presence with a black mask-like badge or an empty black glove, and worshipers have been known to nail a black glove to a door as a warning to someone who has offended the cult. He is sometimes shown as an invisible man dressed in the garb of a thief, or a hooded, spectre-like figure with an obscured face and sinister black gloves. Those who try to paint or sculpt him as a recognizable figure, even if the image is purely from the artist's imagination and not based on any knowledge or insight, find their hands fumbling and their work increasingly erratic. If they persist, their motor control is often permanently afflicted. Wiser priests of his church say this is because if the god blotted out only accurate depictions of him, mortals could deduce his true appearance by determining what they are not allowed to paint, so instead he hinders all attempts to portray his visage. When he manifests to mortals, he appears to be a normal human dressed in brown and black, of average height and build, always with his face concealed or entirely invisible, and vaguely threatening even when speaking pleasantly.</p>
<p>Norgorber has four aspects, all of them sinister. He is the Reaper of Reputation, god of secrets; the Gray Master, god of thieves; Blackfingers, god of poisons; and Father Skinsaw, god of murder. Members of Norgorber's cult usually align themselves with one of his four aspects, though some temples venerate all of them. The faithful are all Sons and Daughters of the Mask, and the different branches of the church might work together toward some secret plan orchestrated by the god and his direct agents, though in many respects they operate like four distinct churches of different deities. The faithful mask themselves and hide their identities from their fellow congregants as scrupulously as they do from their victims.</p>
</>};
const _nulgreth = {hasJL:true,title: "Nulgreth", jsx: <><div className="jumpList" id="faith-nulgreth-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nulgreth-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nulgreth</div><div className="sub">The Blood God</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Nulgreth" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Strength,War" s="Blood,Demon (Chaos),Demon (Evil),Ferocity,Rage" w="Orc double axe" />
<FaithInfo pan="orc" aoc="Anger, rage, strength" symbol="Bloody double-axe" animal="Wolverine" color="Green, red" />
<h2 id="faith-nulgreth-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/belkzen_hold_of_the_orc_hordes">Belkzen, Hold of the Orc Hordes pg. 29</Link><br/>Orcs believe that the essence of a creature is contained in its blood, and for the orc race, that essence is anger. The Blood God is credited with giving orcs their innate ferocity, which when kindled like an ember becomes an uncontrollable inferno of rage. Nulgreth eschews ranged combat, preferring to look his opponents in the eyes and feel their blood splatter on him as he kills them. He makes no complex schemes or long-term plans. He knows only bloodlust, and through his gifts of strength and rage, he impels orcs to wage bloody warfare across Golarion.</p>
<p>Nulgreth is depicted as an orc barbarian with blood-red skin. Indeed, most images of Nulgreth are painted in blood; devotees color themselves so to emulate the Blood God, using red ochre when fresh blood isn't available. Nulgreth is always in the throes of rage. Though none question his prowess in battle, Nulgreth's need for immediate gratification often conflicts with the carefully considered plans of his brothers <Link to="/faith/lanishra">Lanishra</Link>, <Link to="/faith/sezelrian">Sezelrian</Link>, and <Link to="/faith/varg">Varg</Link>.</p>
</>};
const _nurgal = {hasJL:true,title: "Nurgal", jsx: <><div className="jumpList" id="faith-nurgal-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nurgal-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-nurgal-associated-with-nurgal">Associated with Nurgal</InnerLink></li><li><InnerLink toTop to="faith-nurgal-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nurgal</div><div className="sub">The Shining Scourge</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 320</Link></p>
<Floater format="faithhead" w="Nurgal" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Fire,Sun" s="Ash,Day,Demon (Chaos),Demon (Evil),Smoke,Thirst›&#42;" w="Heavy mace" />
<FaithInfo pan="demon" aoc="Deserts, senseless warfare, the sun" symbol="Lion jaws around the sun" animal="Lion" color="Yellow, orange" />
<h2 id="faith-nurgal-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_nurgal deity="Nurgal" />
<h2 id="faith-nurgal-associated-with-nurgal" data-hash-target>Associated with Nurgal</h2>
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
<h2 id="faith-nurgal-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 83</Link>, <Link to="/source/book_of_the_damned___volume_2_lords_of_chaos">Book of the Damned - Volume 2: Lords of Chaos pg. 22</Link><br/>Not all who worship the sun do so with joy and kindness in their hearts. Those who venerate the Shining Scourge do so out of fear or awe, and they view those who revere the sun out of admiration or adoration as fools. Nurgal embodies the destructive aspects of the sun, and his minions walk without fear in the full light of day. His lower body is that of a golden lion with a draconic tail. Nurgal's head is that of a lion as well, and he can use the blinding light that spews from his eyes and mouth to blind his enemies both physically and spiritually. His torso is deeply tanned and masculine, and he is rarely seen without a heavy mace, the head of which appears to be a miniature sun held in one four-fingered, taloned hand. This mace can deal horrific damage, scorching flesh and drawing moisture from the body so that those slain by the weapon instantly rise as sun-blackened undead slaves of the Shining Scourge.</p>
<p>Nurgal's faith was quite strong in ancient Azlant, and in that era, Nurgal was more than a mere demon lord - he was a full-fledged deity whose militaristic cult held significant positions of power throughout the continent of that ancient empire. His clashes with his ultimate nemesis, the moon goddess <Link to="/faith/acavna">Acavna</Link>, were legendary. With Nurgal epitomizing the senseless brutality of warfare and Acavna personifying the necessity of defensive tactics against such onslaughts, one could not be faulted for assuming the two deities were equally balanced, one existing so the other could exist - much as how every coin has two faces, or in the way that darkness cannot exist without light. This assumption was shattered during the Eversiege of Aucharan. At its climax Acavna cut Nurgal in twain with her sword. The defeated deity howled as his unevenly bisected body tumbled into the gulf of the Maelstrom, his position of power among Azlant's gods forever destroyed. The lesser of his halves plummeted into Hell and became the infernal duke <Link to="/faith/nergal">Nergal</Link>, while the greater half, which retained the name Nurgal in its original spelling, fell into the Abyss and became a demon lord.</p>
</>};
const _nyarlathotep_black_pharaoh = {hasJL:true,title: "Nyarlathotep (Black Pharaoh)", jsx: <><div className="jumpList" id="faith-nyarlathotep_black_pharaoh-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nyarlathotep_black_pharaoh-associated-with-nyarlathotep-black-pharaoh">Associated with Nyarlathotep (Black Pharaoh)</InnerLink></li><li><InnerLink toTop to="faith-nyarlathotep_black_pharaoh-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nyarlathotep</div><div className="sub">Black Pharaoh</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 70</Link></p>
<Floater format="faithhead" w="Nyarlathotep" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Knowledge,Magic,Trickery" s="Arcane,Divine,Memory,Thought›, plus two more associated with the Trickery domain (Ambush, Deception, Espionage, Greed, Innuendo, and Thievery)" w="Quarterstaff" t="Myriad" o={<>Nyarlathotep has thousands of forms, but the three most prominent are the Black Pharaoh, the <Link to="/faith/nyarlathotep_faceless_sphinx">Faceless Sphinx</Link>, and the <Link to="/faith/nyarlathotep_haunter_of_the_dark">Haunter of the Dark</Link>.</>} />
<FaithInfo pan="outer" aoc="Conspiracies, dangerous secrets, forbidden magic" symbol="Inverted ankh" animal="Panther" color="Black, red" />
<h2 id="faith-nyarlathotep_black_pharaoh-associated-with-nyarlathotep-black-pharaoh" data-hash-target>Associated with Nyarlathotep (Black Pharaoh)</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/unspeakable_bond">Unspeakable Bond</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/dreamed_secrets">Dreamed Secrets</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-nyarlathotep_black_pharaoh-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_46_wake_of_the_watcher">Pathfinder #46: Wake of the Watcher pg. 66</Link><br/>Said to possess a thousand different forms, the god Nyarlathotep is unusual among the Outer Gods in that he seems to possesses a singular desire to toy with and cause discord among mortal races, rather than leaving this to his cultists. Scholars of the Dark Tapestry believe that Nyarlathotep himself is the prime mover in preparing countless worlds for the devastating return of the Great Old Ones, nudging events along in subtle ways to encourage various apocalyptic ends.</p>
<p>It is said that one can see Nyarlathotep's influence in every major disaster or calamity if one looks hard enough, and that he has had a hand in guiding entire societies into peril. Some believe that it was his advice that moved Taldor to launch the Armies of Exploration that would ultimately presage that nation's fall from glory, and that led the dwarves of Dongun Hold to invent the first firearm. Certainly his influence can be seen throughout the history of Osirion, a culture he seems particularly interested in.</p>
<p>Each of Nyarlathotep's forms is associated with its own distinct cult, and has a different symbol, favored weapon, and special domain (and associated subdomains). The god's two most well-known manifestations are the Haunter of the Dark (a bat-like entity with a tri-lobed burning eye) and the Black Pharaoh (a humanoid form that has links to Ancient Osirion as well as to many modern witch cults).</p>
</>};
const _nyarlathotep_faceless_sphinx = {hasJL:true,title: "Nyarlathotep (Faceless Sphinx)", jsx: <><div className="jumpList" id="faith-nyarlathotep_faceless_sphinx-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nyarlathotep_faceless_sphinx-associated-with-nyarlathotep-faceless-sphinx">Associated with Nyarlathotep (Faceless Sphinx)</InnerLink></li><li><InnerLink toTop to="faith-nyarlathotep_faceless_sphinx-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nyarlathotep</div><div className="sub">Faceless Sphinx</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_65_into_the_nightmare_rift">Pathfinder #65: Into the Nightmare Rift pg. 41</Link></p>
<Floater format="faithhead" w="Nyarlathotep" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Air,Chaos,Evil,Knowledge,Magic" s="Arcane,Cloud,Divine,Memory,Thought,Wind" w="Punching dagger" t="Myriad" o={<>Nyarlathotep has thousands of forms, but the three most prominent are the <Link to="/faith/nyarlathotep_black_pharaoh">Black Pharaoh</Link>, the Faceless Sphinx, and the <Link to="/faith/nyarlathotep_haunter_of_the_dark">Haunter of the Dark</Link>.</>} />
<FaithInfo pan="outer" aoc="Conspiracies, dangerous secrets, forbidden magic" symbol="Image of a featureless face" />
<h2 id="faith-nyarlathotep_faceless_sphinx-associated-with-nyarlathotep-faceless-sphinx" data-hash-target>Associated with Nyarlathotep (Faceless Sphinx)</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/unspeakable_bond">Unspeakable Bond</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/dreamed_secrets">Dreamed Secrets</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-nyarlathotep_faceless_sphinx-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_46_wake_of_the_watcher">Pathfinder #46: Wake of the Watcher pg. 66</Link><br/>Said to possess a thousand different forms, the god Nyarlathotep is unusual among the Outer Gods in that he seems to possesses a singular desire to toy with and cause discord among mortal races, rather than leaving this to his cultists. Scholars of the Dark Tapestry believe that Nyarlathotep himself is the prime mover in preparing countless worlds for the devastating return of the Great Old Ones, nudging events along in subtle ways to encourage various apocalyptic ends.</p>
<p>It is said that one can see Nyarlathotep's influence in every major disaster or calamity if one looks hard enough, and that he has had a hand in guiding entire societies into peril. Some believe that it was his advice that moved Taldor to launch the Armies of Exploration that would ultimately presage that nation's fall from glory, and that led the dwarves of Dongun Hold to invent the first firearm. Certainly his influence can be seen throughout the history of Osirion, a culture he seems particularly interested in.</p>
<p>Each of Nyarlathotep's forms is associated with its own distinct cult, and has a different symbol, favored weapon, and special domain (and associated subdomains). The god's two most well-known manifestations are the Haunter of the Dark (a bat-like entity with a tri-lobed burning eye) and the Black Pharaoh (a humanoid form that has links to Ancient Osirion as well as to many modern witch cults).</p>
</>};
const _nyarlathotep_haunter_of_the_dark = {hasJL:true,title: "Nyarlathotep (Haunter of the Dark)", jsx: <><div className="jumpList" id="faith-nyarlathotep_haunter_of_the_dark-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-nyarlathotep_haunter_of_the_dark-associated-with-nyarlathotep-haunter-of-the-dark">Associated with Nyarlathotep (Haunter of the Dark)</InnerLink></li><li><InnerLink toTop to="faith-nyarlathotep_haunter_of_the_dark-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Nyarlathotep</div><div className="sub">Haunter of the Dark</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_109_in_search_of_sanity">Pathfinder #109: In Search of Sanity pg. 70</Link></p>
<Floater format="faithhead" w="Nyarlathotep" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Darkness,Evil,Knowledge,Magic" s="Arcane,Divine,Memory,Thought›, plus two more associated with the Darkness domain (Loss, Moon, Night, and Shadow)" w="Dagger" t="Myriad" o={<>Nyarlathotep has thousands of forms, but the three most prominent are the <Link to="/faith/nyarlathotep_black_pharaoh">Black Pharaoh</Link>, the <Link to="/faith/nyarlathotep_faceless_sphinx">Faceless Sphinx</Link>, and the Haunter of the Dark.</>} />
<FaithInfo pan="outer" aoc="Conspiracies, dangerous secrets, forbidden magic" symbol="Circle with wing-like arms" animal="Bat" color="Black, gold" />
<h2 id="faith-nyarlathotep_haunter_of_the_dark-associated-with-nyarlathotep-haunter-of-the-dark" data-hash-target>Associated with Nyarlathotep (Haunter of the Dark)</h2>
<div className="constrained"><IonAccordionGroup expand="inset"><IonAccordion value="Traits and Feats"><IonItem color="light" slot="header"><IonLabel>Traits and Feats</IonLabel></IonItem><div slot="content">
<ul>
<li>Traits<ul>
<li><Link to="/trait/unspeakable_bond">Unspeakable Bond</Link></li>
</ul>
</li>
<li>Feats<ul>
<li><Link to="/feat/dreamed_secrets">Dreamed Secrets</Link></li>
</ul>
</li>
</ul>
</div></IonAccordion></IonAccordionGroup></div>
<h2 id="faith-nyarlathotep_haunter_of_the_dark-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_46_wake_of_the_watcher">Pathfinder #46: Wake of the Watcher pg. 66</Link><br/>Said to possess a thousand different forms, the god Nyarlathotep is unusual among the Outer Gods in that he seems to possesses a singular desire to toy with and cause discord among mortal races, rather than leaving this to his cultists. Scholars of the Dark Tapestry believe that Nyarlathotep himself is the prime mover in preparing countless worlds for the devastating return of the Great Old Ones, nudging events along in subtle ways to encourage various apocalyptic ends.</p>
<p>It is said that one can see Nyarlathotep's influence in every major disaster or calamity if one looks hard enough, and that he has had a hand in guiding entire societies into peril. Some believe that it was his advice that moved Taldor to launch the Armies of Exploration that would ultimately presage that nation's fall from glory, and that led the dwarves of Dongun Hold to invent the first firearm. Certainly his influence can be seen throughout the history of Osirion, a culture he seems particularly interested in.</p>
<p>Each of Nyarlathotep's forms is associated with its own distinct cult, and has a different symbol, favored weapon, and special domain (and associated subdomains). The god's two most well-known manifestations are the Haunter of the Dark (a bat-like entity with a tri-lobed burning eye) and the Black Pharaoh (a humanoid form that has links to Ancient Osirion as well as to many modern witch cults).</p>
</>};
const _oaur_ooung = {hasJL:true,title: "Oaur-Ooung", jsx: <><div className="jumpList" id="faith-oaur_ooung-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-oaur_ooung-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-oaur_ooung-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Oaur-Ooung</div><div className="sub">The Blistering Womb</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 328</Link></p>
<Floater format="faithhead" w="Oaur-Ooung" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Evil,Plant,Water" s="Decay,Fear,Growth,Oceans" w="Trident" />
<FaithInfo pan="qlip" aoc="Tainted oceans, vile fecundity" symbol="Jellyfish shaped rune" animal="None" color="Blue" />
<h2 id="faith-oaur_ooung-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_oaur_ooung deity="Oaur-Ooung" />
<h2 id="faith-oaur_ooung-description" data-hash-target>Description</h2>
<p>Pallid and poisonous, Oaur-Ooung is an aquatic fungoid horror of eyes and gasping throats whose floating roots dangle miles below her like the twitching tendrils of the largest jellyfish imaginable. <Link to="/faith/cyth_vsug">Cyth-V'sug</Link> is believed to have been spawned from one of her blisterwombs. A new blisterwomb is said to be growing upon Oaur-Ooung's flank - her biggest and most disgusting yet.</p>
</>};
const _olheon = {hasJL:true,title: "Olheon", jsx: <><div className="jumpList" id="faith-olheon-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-olheon-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-olheon-associated-with-olheon">Associated with Olheon</InnerLink></li><li><InnerLink toTop to="faith-olheon-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Olheon</div><div className="sub">The Just Arbiter</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Olheon" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LG" g="Unknown" d="Good,Law,Nobility,Protection" s="Archon (Good),Archon (Law),Defense,Hubris (Nobility)&#42;,Leadership,Martyr" w="Halberd" />
<FaithInfo pan="empyreal" aoc="Deservedness, nobility, rulership" symbol="Figure framed by branches" animal="Wolf" color="Blue, gold" />
<h2 id="faith-olheon-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_olheon deity="Olheon" />
<h2 id="faith-olheon-associated-with-olheon" data-hash-target>Associated with Olheon</h2>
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
<h2 id="faith-olheon-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 19</Link><br/>It is said that Olheon knows the lineage of every noble soul in existence. She tracks the passage of power - and the responsibilities such power brings with it - from parent to child, ruler to heir, and dynasty to dynasty. Whether power transfers legitimately through inheritance or election or forcibly through coup or rebellion, Olheon sees the change and judges accordingly.</p>
<p>The Just Arbiter is among the most magnificent empyreal lords to behold. Olheon stands over 16 feet tall, towering over most mortals, and her blue eyes blaze in a face of burnished gold. She wears a heavy silver breastplate and greaves, but her gauntleted hands and forearms are stained crimson, as if she had plunged her armored fists into pools of fresh blood. In one hand she carries a ruby-bladed halberd even taller than herself; in the other hand, she bears a heavy golden seal of office affirming her charge.</p>
<p>Olheon despises tyrants and boils at the sight of legitimate rulers who, through weakness or ignorance, cause hardship and unjust living conditions for those under their dominion. She works through her subjects and divine minions to teach those who can be taught and to punish those who cannot. Officials, noble rulers, and even parents all look to Olheon for guidance, and they are in turn judged according to their actions.</p>
<p>Olheon occupies the northern wing of the Courts of Accord, where the magical scrying mirrors hung in her vast Hall of Thrones display scenes of accession and rulership throughout the multiverse.</p>
</>};
const _omrataji = {hasJL:true,title: "Omrataji", jsx: <><div className="jumpList" id="faith-omrataji-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-omrataji-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Omrataji</div><div className="sub">The Spirit in Silver</div></div>
<p><strong>Sources</strong> <Link to="/source/distant_shores">Distant Shores pg. 43</Link></p>
<Floater format="faithhead" w="Omrataji" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Artifice,Earth,Good,Nobility" s="Friendship,Leadership,Metal,Toil" w="Spiked chain" />
<FaithInfo pan="other" aoc="Silver, silverwork, and silver mining" symbol="A shimmering silver star" animal="Mole" cow="Radripal" nat="Vudra" />
<h2 id="faith-omrataji-description" data-hash-target>Description</h2>
<p>Omrataji is the god of silver and all those who work with it, from the miners who pull it from the earth to the artisans who shape it. Followers of Omrataji believe silver is the most valuable of elements, because of its effectiveness in defeating evil outsiders, vampires, and lycanthropes. Omrataji has become a patron of crusades against such evils, not by fighting them directly - though he isn't against such action in times of need - but rather by ensuring those who oppose them have access to the finest of weapons needed to defeat them. Despite his reputation as a crusader deity, Omrataji's main focus is as a god of crafting and the relationships that arise within the silver industry.</p>
<p>Omrataji's followers believe that the act of trading, sharing, or otherwise passing silver from one person to another is a gesture of friendship, camaraderie, and charity, even if such practical transactions are part of a financial arrangement rather than acts of altruism. One of the most common axioms spoken by Omrataji's faithful is, "May the silver flow freely from your purse," indicating that the speaker wishes wealth, communion, and generosity upon the subject of his blessing. Omrataji's followers aren't naive about the power of wealth to divide and oppress, but they do maintain optimism that commerce can be purified into something that uplifts everyone in society, rather than being used as a tool to reduce the power of the already powerless. They attempt to teach others to manage their resources well and navigate the nation's economic systems with a sense of confidence.</p>
<p>In Radripal, where the silver industry has for so long been a tool of the city's corrupt rulers, Omrataji's faithful ever prepare for an eventual revolt against the rakshasas. The underground movement's leadership believes that the people hold the power to cut off the flow of silver from Lord Akashar and his cronies rather than the other way around. Omrataji, for his part, urges temperance and an attempt to show evildoers the error of their ways rather than allowing their passions to lead them to outright rebellion.</p>
</>};
const _onamahli = {hasJL:true,title: "Onamahli", jsx: <><div className="jumpList" id="faith-onamahli-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-onamahli-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-onamahli-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Onamahli</div><div className="sub">The Twice Pure</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 110</Link></p>
<Floater format="faithhead" w="Onamahli" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="LE" g="Unknown" d="Charm,Evil,Law,Madness" s="Fear,Insanity,Lust,Nightmare" w="Urumi" />
<FaithInfo pan="asura" aoc="Beauty, double standards, self-mutalation" />
<h2 id="faith-onamahli-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_onamahli deity="Onamahli" />
<h2 id="faith-onamahli-description" data-hash-target>Description</h2>
<p>Once the herald of a departed goddess of beauty, Onamahli tore herself in half in a vain attempt to match impossible expectations and fled screaming incoherently. Onamahli is known now as the Twice Pure, and her two halves compete with one another to this day, contemplating the paradoxes of competing divine truths.</p>
</>};
const _ondisso = {hasJL:true,title: "Ondisso", jsx: <><div className="jumpList" id="faith-ondisso-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ondisso-associated-with-ondisso">Associated with Ondisso</InnerLink></li><li><InnerLink toTop to="faith-ondisso-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ondisso</div><div className="sub">The Stalwart Stair</div></div>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 322</Link></p>
<Floater format="faithhead" w="Ondisso" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="NG" g="Unknown" d="Good,Liberation,Protection,Strength" s="Agathion,Defense,Purity,Resolve" w="Light crossbow" />
<FaithInfo pan="empyreal" aoc="Elevation, incorruptibility, resisting temptation" symbol="Stairs rising to the sun" animal="Bee" color="Blue, yellow" />
<h2 id="faith-ondisso-associated-with-ondisso" data-hash-target>Associated with Ondisso</h2>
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
<h2 id="faith-ondisso-description" data-hash-target>Description</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_the_righteous">Chronicle of the Righteous pg. 54</Link><br/>The Stalwart Stair teaches mortals to rise above temptation and to strive for previously unknown heights of personal strength and morality.</p>
</>};
const _ongalte = {hasJL:true,title: "Ongalte", jsx: <><div className="jumpList" id="faith-ongalte-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-ongalte-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Ongalte</div><div className="sub">Death of Divinity</div></div>
<p><strong>Sources</strong> <Link to="/source/pathfinder_144_midwives_to_death">Pathfinder #144: Midwives to Death pg. 75-76</Link></p>
<Floater format="faithhead" w="Ongalte" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Death,Evil" s="Entropy,Murder" w="greataxe" o="Ongalte can grant up to 8th-level spells." />
<FaithInfo pan="iblydan" aoc="Deicide" cow="None" nat="cyclops" />
<div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="faith-ongalte--table-0"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats"><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><td><p>Inquisitors of Ongalte can prepare <Link to="/spell/bleed_glory">Bleed Glory</Link> as a 2nd-level spell, and <Link to="/spell/steal_power">Steal Power</Link> as a 4th-level spell.</p>
<p>When casting <em>bleed glory,</em> <Link to="/spell/mythic_severance">mythic severance</Link>, <em>steal power,</em> or any other spell that specifically harms mythic creatures, the clerics, inquisitors, and oracles of Ongalte are treated as mythic sources for the purpose of resisting the spells' effects.</p>
</td></tr></tbody></table></ScrollContainer></div><h2 id="faith-ongalte-description" data-hash-target>Description</h2>
<p>Following Earthfall, the cyclopes shared their wealth of food, knowledge, and prophecy with the humans of Iblydos, together forging great societies. However, the cyclopes' numbers, intellect, and prophetic power dwindled over the millennia, all as smaller humanoids rose to become hero-gods. While most cyclopes blame their own past decadence for their dwindling power, some have concluded that the humans' exploitation of cyclopean gifts has reduced the giants to their sorry state. To the latter group, there is but one answer: destroy the hero-gods and those who aid them.</p>
<p>Defying ancient conventions, Ongalte (CE female <Link to="/template/advanced">advanced</Link> <Link to="/monster/cyclops">cyclops</Link> bloodrager 10) invoked her own myth-speaking. She attained mythic power by setting fire to the cyclopean temple at Hoimpeia and letting it collapse on herself and her giant colleagues. She emerged from the smoldering rubble unscathed a day later. Axe in hand, she has since hunted and killed three hero-gods, forcing the remaining godlings to exercise extreme caution. Unable to kill the hero-gods in their citadels, Ongalte instead encourages her followers to discredit them, undermining their followings and engineering their exile from the cities they rule. As a result, Ongalte's followers are often those who feel wronged by the hero-gods, passed over by cyclopes, or simply denied what they feel due by the mythic oligarchies. Where opportunity allows, they murder aspiring hero-gods and cyclopes outright. Otherwise, they frame their victims or provoke them into public outbursts to demonstrate the hero-gods' moral depravity.</p>
<p>Ongalte largely works alone, though she has attempted to court the favor of the hero-eating behemoth Ousmariku on several occasions, only to be chased off by the beast. She also used her own power of myth-speaking to uplift her lieutenant Ytildos. Whether he grew wise to Ongalte's intention to kill him last, or simply embraced the cyclops's pessimistic outlook, Ytildos defected in 4698 AR, abandoning his patron to become the hero-god of reefs and shipwrecks.</p>
</>};
const _onmyuza = {hasJL:true,title: "Onmyuza", jsx: <><div className="jumpList" id="faith-onmyuza-jumplist"><h2>Jump to:</h2><ul><li><InnerLink toTop to="faith-onmyuza-obedience-feats">Obedience Feats</InnerLink></li><li><InnerLink toTop to="faith-onmyuza-description">Description</InnerLink></li></ul></div><div className="headerLike"><div>Onmyuza</div><div className="sub">Dancer in Flesh</div></div>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 126</Link></p>
<Floater format="faithhead" w="Onmyuza" />
<div style={{clear:"both"}}></div>
<Tabular format="faithdata" a="CE" g="Unknown" d="Chaos,Charm,Evil,Rune" s="Language,Lust,Revelry,Wards" w="Kerambit" />
<FaithInfo pan="oni" aoc="Orgies, sake, tattoos" />
<h2 id="faith-onmyuza-obedience-feats" data-hash-target>Obedience Feats</h2>
<Obedience_onmyuza deity="Onmyuza" />
<h2 id="faith-onmyuza-description" data-hash-target>Description</h2>
<p>Enthralling Onmyuza, the so-called Dancer in Flesh, revels in all things physical; even the most jaded, debauched reveler would blush at the extremes she takes for granted. She dwells in a hidden underground complex below the metropolis of Goka and appears as a beautiful and heavily tattooed three-eyed <Link to="/monster/ogre_mage">ogre mage</Link> (although her third eye is held shut by three golden rings that pierce both eyelids).</p>
</>};
export default {mephistopheles:_mephistopheles,mestama:_mestama,mhar:_mhar,milani:_milani,minderhal:_minderhal,mneoc:_mneoc,moloch:_moloch,monad:_monad,mordiggian:_mordiggian,morrobahn:_morrobahn,mother_vulture:_mother_vulture,mrtyu:_mrtyu,murnath:_murnath,muronna:_muronna,mursha:_mursha,myr:_myr,naderi:_naderi,nalinivati:_nalinivati,nalmungder:_nalmungder,nameless:_nameless,narakaas:_narakaas,narriseminek:_narriseminek,nataka:_nataka,neith:_neith,nephthys:_nephthys,nergal:_nergal,neshen:_neshen,nethys:_nethys,ng:_ng,nhimbaloth:_nhimbaloth,nightripper:_nightripper,nivi_rhombodazzle:_nivi_rhombodazzle,nocticula_redeemed:_nocticula_redeemed,nocticula:_nocticula,norgorber:_norgorber,nulgreth:_nulgreth,nurgal:_nurgal,nyarlathotep_black_pharaoh:_nyarlathotep_black_pharaoh,nyarlathotep_faceless_sphinx:_nyarlathotep_faceless_sphinx,nyarlathotep_haunter_of_the_dark:_nyarlathotep_haunter_of_the_dark,oaur_ooung:_oaur_ooung,olheon:_olheon,omrataji:_omrataji,onamahli:_onamahli,ondisso:_ondisso,ongalte:_ongalte,onmyuza:_onmyuza}