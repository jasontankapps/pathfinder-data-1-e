import {IonRippleEffect} from '@ionic/react';
import Link from '../../components/Link';
import Pair from '../../components/AbPair';
import Ability from '../../components/Ability';
import {Block,Row,Cell} from '../../components/Block';
import ScrollContainer from '../../components/ScrollContainer';
import Tabular from '../../components/Tabular';
import Icons from '../../components/Icons';
const _not_found = {title: "Unknown", jsx: <><h2 id="tech-misc-not_found-error">Error</h2>
<p>Unable to find the requested technological equipment.</p>
</>};
const _access_card_brown = {title: "Access Card (brown)", jsx: <><h2 id="tech-misc-access_card_brown-access-card">Access card</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 39</Link></p>
<Tabular format="techslot" v="v" p="3-1,000 gp (see below)" s="none" w="x" c="x" u="x" />
<p>An access card is a small strip of stiff plastic with a color-coded stripe on one side. Some access cards are further decorated with names or titles written in Androffan, or even photographs of long-dead crew members.</p>
<p><Icons id="tech-misc-access_card_brown-power-icons" wrapper="prefixIcon" list={["power"]} /> An access card functions as a key - when swiped through an electronic lock (a <strong className="hl">move action</strong>), an access card unlocks any lock of its <Link to="/rule/color_code">color code</Link> or a color code of a lower rating. Although access cards do not consume energy themselves, they work in only electronic locks that currently have power.</p>
<p>Among certain societies in Numeria, access cards are also used as decorations, worn as affectations, and incorporated into ceremonial regalia.</p>
<p><Icons id="tech-misc-access_card_brown-info-icons" wrapper="prefixIcon" list={["info"]} /> Access cards must be encoded to specific locks before they can function. Often, all of the doors in a complex are keyed to a unique set of cards that don't work on doors found in other complexes, much like a skeleton key might open all the doors in one castle but none in another.</p>
<p><Icons id="tech-misc-access_card_brown-info-icons" wrapper="prefixIcon" list={["info"]} /> Coding an access card for specific locks requires a <Link to="/tech-misc/lock_coder_brown">lock coder</Link>. Some access cards could be worth far more than the prices listed above if they're specifically encoded to locks that protect more valuable or significant contents.</p>
<ScrollContainer id="tech-misc-access_card_brown--table-0"><table>
<thead>
<tr>
<th>Card</th>
<th>Price</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>3 gp</td>
</tr>
<tr>
<td>Black</td>
<td>10 gp</td>
</tr>
<tr>
<td>White</td>
<td>40 gp</td>
</tr>
<tr>
<td>Gray</td>
<td>90 gp</td>
</tr>
<tr>
<td>Green</td>
<td>160 gp</td>
</tr>
<tr>
<td>Red</td>
<td>250 gp</td>
</tr>
<tr>
<td>Blue</td>
<td>360 gp</td>
</tr>
<tr>
<td>Orange</td>
<td>490 gp</td>
</tr>
<tr>
<td>Prismatic</td>
<td>1,000 gp</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>15 (brown), <strong className="hl">DC</strong> 16 (black), <strong className="hl">DC</strong> 17 (white), <strong className="hl">DC</strong> 18 (gray), <strong className="hl">DC</strong> 19 (green), <strong className="hl">DC</strong> 20 (red), <strong className="hl">DC</strong> 21 (blue), <strong className="hl">DC</strong> 22 (orange), <strong className="hl">DC</strong> 23 (prismatic)</>} p="1 gp, 5 sp (brown), 5 gp (black), 20 gp (white), 45 gp (gray), 80 gp (green), 125 gp (red), 180 gp (blue), 245 gp (orange), 500 gp (prismatic)" v="v" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _e_pick_brown = {title: "E-pick (brown)", jsx: <><h2 id="tech-misc-e_pick_brown-e-pick">E-pick</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 43</Link></p>
<Tabular format="techslot" v="v" p="30-10,000 gp (see below)" s="none" w="1" c="10" u="1 charge" />
<p>An <em>e-pick</em> (short for "electronic lock pick") is a small device that can be used to unlock and disable electronic locks and devices, much in the same way that a set of <Link to="/eq-misc/thieves_tools">thieves' tools</Link> can be used to dismantle mechanical locks and devices. Brown e-picks allow a user to make <Link to="/skill/disable_device">Disable Device</Link> checks against electronic devices without penalty; those of higher ratings also grant a competence bonus (as indicated below).</p>
<ScrollContainer id="tech-misc-e_pick_brown--table-0"><table>
<thead>
<tr>
<th>Color</th>
<th>Price</th>
<th>Bonus</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>30 gp</td>
<td>+0</td>
</tr>
<tr>
<td>Black</td>
<td>100 gp</td>
<td>+1</td>
</tr>
<tr>
<td>White</td>
<td>400 gp</td>
<td>+2</td>
</tr>
<tr>
<td>Gray</td>
<td>900 gp</td>
<td>+3</td>
</tr>
<tr>
<td>Green</td>
<td>1,600 gp</td>
<td>+4</td>
</tr>
<tr>
<td>Red</td>
<td>2,500 gp</td>
<td>+5</td>
</tr>
<tr>
<td>Blue</td>
<td>3,600 gp</td>
<td>+6</td>
</tr>
<tr>
<td>Orange</td>
<td>4,900 gp</td>
<td>+7</td>
</tr>
<tr>
<td>Prismatic</td>
<td>10,000 gp</td>
<td>+10</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>21 (brown), <strong className="hl">DC</strong> 24 (black), <strong className="hl">DC</strong> 25 (white), <strong className="hl">DC</strong> 26 (gray), <strong className="hl">DC</strong> 27 (green), <strong className="hl">DC</strong> 28 (red), <strong className="hl">DC</strong> 29 (blue), <strong className="hl">DC</strong> 30 (orange), <strong className="hl">DC</strong> 31 (prismatic)</>} v="v" p="15 gp (brown), 50 gp (black), 200 gp (white), 450 gp (gray), 800 gp (green), 1,250 gp (red), 1,800 gp (blue), 2,450 gp (orange), 5,000 gp (prismatic)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _lock_coder_brown = {title: "Lock Coder (brown)", jsx: <><h2 id="tech-misc-lock_coder_brown-lock-coder">Lock coder</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 49</Link></p>
<Tabular format="techslot" v="v" p="600-200,000 gp (see below)" s="none" w="5" c="10" u="10 charges" />
<p>A <em>lock coder</em> is a bulky device capable of encoding an <Link to="/tech-misc/access_card_brown">access card</Link> with the capability to open specific electronic locks of a rating equal to or lower than its own. The device can also be used to encode an electronic lock to a different color code of access, allowing it to be opened by lower-rated <em>access cards.</em></p>
<p><Icons id="tech-misc-lock_coder_brown-power-icons" wrapper="prefixIcon" list={["power"]} /> A <em>lock coder</em> can code any color access equal to or lower than its color. Encoding an <em>access card</em> or an electronic lock requires a successful <Link to="/skill/disable_device">Disable Device</Link> check as if the user were attempting to disable an electronic device. The DC to encode a lock or card to a specific color code is given on the table below (these DCs are equal to the DCs required to use Disable Device to pick the locks). It takes 1 minute to use a <em>lock coder.</em> The user can take 20 on this check if the <em>lock coder</em> isn't <Link to="/rule/timeworn">timeworn</Link>. An <Link to="/tech-misc/e_pick_brown">e-pick</Link> can be used with a <em>lock coder</em> to increase the chance of success; for locks with a higher color rating, an e-pick is all but required even for the most gifted of technicians.</p>
<ScrollContainer id="tech-misc-lock_coder_brown--table-0"><table>
<thead>
<tr>
<th>Color</th>
<th>Price</th>
<th>Encode</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>600 gp</td>
<td>DC 20</td>
</tr>
<tr>
<td>Black</td>
<td>2,000 gp</td>
<td>DC 25</td>
</tr>
<tr>
<td>White</td>
<td>8,000 gp</td>
<td>DC 30</td>
</tr>
<tr>
<td>Gray</td>
<td>18,000 gp</td>
<td>DC 35</td>
</tr>
<tr>
<td>Green</td>
<td>32,000 gp</td>
<td>DC 40</td>
</tr>
<tr>
<td>Red</td>
<td>50,000 gp</td>
<td>DC 45</td>
</tr>
<tr>
<td>Blue</td>
<td>72,000 gp</td>
<td>DC 50</td>
</tr>
<tr>
<td>Orange</td>
<td>98,000 gp</td>
<td>DC 55</td>
</tr>
<tr>
<td>Prismatic</td>
<td>200,000 gp</td>
<td>DC 60</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>23 (brown), <strong className="hl">DC</strong> 24 (black), <strong className="hl">DC</strong> 25 (white), <strong className="hl">DC</strong> 26 (gray), <strong className="hl">DC</strong> 27 (green), <strong className="hl">DC</strong> 28 (red), <strong className="hl">DC</strong> 29 (blue), <strong className="hl">DC</strong> 30 (orange), <strong className="hl">DC</strong> 31 (prismatic)</>} v="v" p="300 gp (brown),1,000 gp (black), 4,000 gp (white), 9,000 gp (gray), 16,000 gp (green), 25,000 gp (red), 36,000 gp (blue), 49,000 gp (orange), 100,000 gp (prismatic)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _battery = {title: "Battery", jsx: <><h2 id="tech-misc-battery-battery">Battery</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 39</Link></p>
<Tabular format="techslot" p="100" s="none" w="1" c="x" u="x" />
<p>Most Numerian technological items are powered by electricity. While one can use the electricity provided by a <Link to="/tech-artifact/generator">generator</Link>, these are rare, expensive, and rarely portable. It's more common and practical to charge such items with batteries.</p>
<p>A battery looks like a small silver disk that's etched with strange lines - the people of Numeria have taken to calling batteries "silverdisks" and sometimes use them as coins.</p>
<p><Icons id="tech-misc-battery-info-icons" wrapper="prefixIcon" list={["info"]} /> A battery contains 10 charges when full; to charge an item with a battery, one simply slips the disk-shaped device into the proper slot on the item. The battery's charge instantly fully depletes, and the item's internal capacitors fill with 10 charges as it does so. If the item had fewer than 10 open slots in its capacity, the excess charges the battery once held are lost.</p>
<p>A battery can be kept within an object indefinitely, or it can be ejected from the object for the purposes of recharging it or storing it elsewhere without affecting the item's charge. Inserting or ejecting a battery is a <strong className="hl">move action</strong>.</p>
<p><Icons id="tech-misc-battery-warning-icons" wrapper="prefixIcon" list={["warning"]} /> Placing a battery in a generator's charging slot can recharge it. However, each time a battery is recharged, there's a 20% chance that the battery is destroyed in the process. A destroyed battery is worth only 10 gp.</p>
<p>The bulk of Numerian "silverdisks" in circulation today are destroyed batteries; one can tell a functional battery from a destroyed one by the way the circuitry seems to shimmer slightly when reflecting light. The circuitry in a charged battery glows with a soft blue radiance equal to that of a <Link to="/eq-misc/candle">candle</Link>.</p>
<Tabular format="techcraft" c="25" p="50" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _power_cable = {title: "Power cable", jsx: <><h2 id="tech-misc-power_cable-power-cable">Power cable</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 51</Link></p>
<Tabular format="techslot" p="500" s="none" w="1" c="x" u="x" />
<p>A power cable is a short length of flexible cord (typically no more than 5 feet long) that can be used to attach a technological device to a <Link to="/tech-artifact/power_generator">power generator</Link>.</p>
<p><Icons id="tech-misc-power_cable-info-icons" wrapper="prefixIcon" list={["info"]} /> It takes a <strong className="hl">move action</strong> to attach a cable to a generator or a device - thus, it takes a full round to fully connect the two together. Once connected, the item draws power from the generator rather than from its internal battery stores. If an item can be recharged, it automatically replenishes its missing charges from the generator (up to the generator's available yield for that hour). This process is instantaneous.</p>
<Tabular format="techcraft" c="20" p="250" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _power_receiver = {title: "Power receiver", jsx: <><h2 id="tech-misc-power_receiver-power-receiver">Power receiver</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 51</Link></p>
<Tabular format="techslot" p="5000" s="none" w="1" c="x" u="x" />
<p>A <em>power receiver</em> is a device that attaches to any technological item's battery slot. The <em>power receiver</em> is then set to the same frequency as a nearby <Link to="/tech-artifact/power_generator">power generator</Link> capable of broadcasting power, after which the device draws power from the generator as if it were attached via a <Link to="/tech-misc/power_cable">power cable</Link>. The generator determines the range at which the device can draw power; this <Link to="/misc/signal">signal</Link> can be enhanced by a <Link to="/tech-misc/signal_booster">signal booster</Link> or blocked by a <Link to="/tech-misc/signal_jammer">signal jammer</Link>.</p>
<Tabular format="techcraft" c="30" p="2500" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _cylex = {title: "Cylex", jsx: <><h2 id="tech-misc-cylex-cylex">Cylex</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 43</Link></p>
<Tabular format="techslot" p="3600" s="none" w="1" c="x" u="disposable" />
<p>Cylex is an exceptionally stable form of explosive that can be shaped at room temperature, like soft clay. Neon green in color, a single charge of cylex can be triggered to explode by using a <Link to="/tech-misc/detonator">detonator</Link> or applying 10 or more points of electricity damage to it in a single action.</p>
<p><Icons id="tech-misc-cylex-boom-icons" wrapper="prefixIcon" list={["boom"]} /> When detonated, a single use of cylex explodes in a 40-foot-radius <Link to="/misc/spread">spread</Link> and deals 6d6 points of bludgeoning damage and 6d6 points of fire damage to all creatures and objects in the area of effect. A successful DC 17 Reflex saving throw halves the damage.</p>
<Tabular format="techcraft" c="26" p="1800" r={<><Link to="/feat/craft_technological_arms_and_armor">Craft Technological Arms and Armor</Link>, <Link to="/rule/crafting_laboratories">military lab</Link></>} />
</>};
const _detonator = {title: "Detonator", jsx: <><h2 id="tech-misc-detonator-detonator">Detonator</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 43</Link></p>
<Tabular format="techslot" p="500" s="none" w="1" c="10" u="1 charge" />
<p>A detonator is a small device that can be used to trigger <Link to="/tech-cyber/cranial_bomb">cranial bombs</Link>, <Link to="/tech-misc/cylex">cylex</Link>, and other explosives remotely.</p>
<p>While an explosive is being set, the user can key the explosive to a detonator with a <strong className="hl">standard action</strong> that costs the detonator one charge. Once the explosive is keyed, as a <strong className="hl">standard action</strong> the user can push a button to trigger the explosive.</p>
<p>A typical detonator has a <Link to="/misc/signal">signal</Link> range of 1,000 feet, though some may have a reduced range (intentionally or otherwise) and others might be enhanced by a <Link to="/tech-misc/signal_booster">signal booster</Link>.</p>
<Tabular format="techcraft" c="23" p="250" r={<><Link to="/feat/craft_technological_arms_and_armor">Craft Technological Arms and Armor</Link>, <Link to="/rule/crafting_laboratories">military lab</Link></>} />
</>};
const _chemalyzer = {title: "Chemalyzer", jsx: <><h2 id="tech-misc-chemalyzer-chemalyzer">Chemalyzer</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 40</Link></p>
<Tabular format="techslot" p="2500" s="none" w="8" c="10" u="1 charge" />
<p><Icons id="tech-misc-chemalyzer-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A <em>chemalyzer</em> is a handheld unit with an extendable wand tipped with a sampling nozzle. It grants a +5 competence bonus on all <Link to="/skill/craft">Craft</Link> (alchemy) or <Link to="/skill/knowledge_engineering">Knowledge (engineering)</Link> checks to identify an unknown pharmaceutical, poison, chemical, or substance. It cannot aid in the identification of magical effects or items like potions.</p>
<Tabular format="techcraft" c="25" p="1250" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _clonepod = {title: "Clonepod", jsx: <><h2 id="tech-misc-clonepod-clonepod">Clonepod</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 42</Link></p>
<Tabular format="techslot" p="60000" s="none" w="95" c="200" u="20 charges" />
<p>A <em>clonepod</em> looks like a human-sized capsule with a blue window at head height and a bank of touch-sensitive screens and buttons at chest height. A small slot situated below the window can accept genetic material (fingernails, hair clippings, skin samples, and so forth).</p>
<p><Icons id="tech-misc-clonepod-info-icons" wrapper="prefixIcon" list={["info"]} /> When genetic material is placed in the slot, the <em>clonepod</em> immediately atomizes the sample and processes the genetic information. At this point, activating the <em>clonepod</em> causes its interior to flood with blue biotic fluid, which is then supersaturated with a combination of proteins, nanites, and other materials. Over the course of the next 12 hours, the <em>clonepod</em> works nonstop to produce an exact replica of the creature from which the genetic material was harvested, as the creature was when the sample was taken.</p>
<p><Icons id="tech-misc-clonepod-warning-icons" wrapper="prefixIcon" list={["warning"]} /> A <em>clonepod</em> can only duplicate a Medium or smaller creature - attempts to clone a larger creature result in a hideous, partially formed monstrosity that heaves and gasps a few times before dying.</p>
<p><Icons id="tech-misc-clonepod-info-icons" wrapper="prefixIcon" list={["info"]} /> The completed clone can remain in stasis inside the pod indefinitely as long as the seals are not broken. The clone created is alive, yet has no mind until a <Link to="/tech-misc/neurocam">neurocam</Link> is used to upload a mind into the clone's brain. A clone has the same Strength, Dexterity, and Constitution scores of the original body. A clone that is awoken before any mind is uploaded into it has no Intelligence score, and its Wisdom and Charisma scores are both 1.</p>
<p><Icons id="tech-misc-clonepod-info-icons" wrapper="prefixIcon" list={["info"]} /> Uploading a mind from a <em>neurocam</em> into a clone takes 10 minutes. If the mind belonged to the same creature that was used to grow the clone, it immediately comes back to life as if under the effects of a <Link to="/spell/clone">clone</Link> spell (including 2 <Link to="/rule/negative_levels">negative levels</Link> or 2 points of <Link to="/rule/constitution_damage">Constitution damage</Link>) - provided the user's soul has not yet passed to the Boneyard and been judged. It possesses the same Intelligence, Wisdom, and Charisma of the original mind, all of that creature's skills, and most of the memories and personality of the creature (though there may be gaps or differences).</p>
<p><Icons id="tech-misc-clonepod-warning-icons" wrapper="prefixIcon" list={["warning"]} /> A mind uploaded into a clone after its soul has been judged results in a soulless approximation of the original. Such a creature has its Charisma permanently reduced by 2 points (which cannot be restored), and has no ability to grow more powerful or gain levels (similar to a <Link to="/spell/simulacrum">simulacrum</Link>).</p>
<p><Icons id="tech-misc-clonepod-warning-icons" wrapper="prefixIcon" list={["warning"]} /> If the clone's body and mind are not from the same source, all six ability scores are permanently reduced by 2 points.</p>
<Tabular format="techcraft" c="25" p="30000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">nanotech lab</Link></>} />
</>};
const _cortex_gun_mark_i = {title: "Cortex Gun (mark I)", jsx: <><h2 id="tech-misc-cortex_gun_mark_i-cortex-gun">Cortex gun</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 42</Link></p>
<Tabular format="techslot" v="v" p="30,250-151,250 gp (see below)" s="none" w="1" c="1 nanite canister" u="disposable" />
<p>A <em>cortex gun</em> is an incredibly powerful device filled with nanites programmed for physical and mental enhancement. The gun is shaped like a hefty syringe with a handle and a small touch screen on which parameters can be programmed and adjusted to focus the nanites on a specific ability to augment.</p>
<p><Icons id="tech-misc-cortex_gun_mark_i-warning-icons" wrapper="prefixIcon" list={["warning"]} /> It can be programmed to enhance a Strength, Dexterity, Constitution, Intelligence, Wisdom, or Charisma score. Setting a <em>cortex gun</em> to affect one of these six abilities requires a character with the <Link to="/feat/technologist">Technologist</Link> feat succeeding at a DC 20 <Link to="/skill/linguistics">Linguistics</Link> check. On a failure, the programming is scrambled and non-functional until properly set.</p>
<p><Icons id="tech-misc-cortex_gun_mark_i-info-icons" wrapper="prefixIcon" list={["info"]} /> When a <em>cortex gun</em> is found as treasure, roll 1d8 to determine which ability score it's programmed to, with a result of 7-8 indicating that it's currently scrambled.</p>
<p><Icons id="tech-misc-cortex_gun_mark_i-info-icons" wrapper="prefixIcon" list={["info"]} /> A <em>cortex gun</em> is used by placing the tip against the target's forehead and pulling the trigger as a <strong className="hl">full-round action</strong> that provokes attacks of opportunity. This causes an <Link to="/eq-material/adamantine">adamantine</Link> needle to bore into the skull; the target must then succeed at a DC 25 Will saving throw to resist being <Link to="/misc/stunned">stunned</Link> for 2d6 rounds. On a success, he's merely <Link to="/misc/staggered">staggered</Link> for 1d4 rounds. If the <em>cortex gun's</em> programming was scrambled, the nanites die without doing any harm or aid to the target.</p>
<p><Icons id="tech-misc-cortex_gun_mark_i-boost-icons" wrapper="prefixIcon" list={["boost"]} /> If the <em>cortex gun</em> was properly programmed to one of the six ability scores, the nanites swiftly disperse through the user's body, enhancing and augmenting that ability score over the course of several days. These augmentations are inherent bonuses, and increase the ability score by 1 every 24 hours that pass until the <em>cortex gun's</em> maximum bonus is reached.</p>
<p><Icons id="tech-misc-cortex_gun_mark_i-info-icons" wrapper="prefixIcon" list={["info"]} /> A <em>cortex gun</em> can only function on living corporeal creatures, but a living creature with a bonus granted by a <em>cortex gun</em> that dies and becomes undead retains that bonus in undeath.</p>
<p>A <em>cortex gun</em> can only be used once before it becomes useless. The final total inherent bonus granted by the <em>cortex gun</em>, as well as its price, cost to create, and Craft DC are as follows.</p>
<ScrollContainer id="tech-misc-cortex_gun_mark_i--table-0"><table>
<thead>
<tr>
<th>Model</th>
<th>Price</th>
<th>Inherent Bonus</th>
</tr>
</thead>
<tbody><tr>
<td>Mark I</td>
<td>30,250 gp</td>
<td>+1</td>
</tr>
<tr>
<td>Mark II</td>
<td>60,500 gp</td>
<td>+2</td>
</tr>
<tr>
<td>Mark III</td>
<td>90,750 gp</td>
<td>+3</td>
</tr>
<tr>
<td>Mark IV</td>
<td>121,000 gp</td>
<td>+4</td>
</tr>
<tr>
<td>Mark V</td>
<td>151,250 gp</td>
<td>+5</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>27 (mark I), <strong className="hl">DC</strong> 29 (mark II), <strong className="hl">DC</strong> 31 (mark III), <strong className="hl">DC</strong> 33 (mark IV), <strong className="hl">DC</strong> 35 (mark V)</>} v="v" p="15,125 gp (mark I), 30,250 gp (mark II), 45,375 gp (mark III), 60,500 gp (mark IV), 75,625 gp (mark V)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">nanotech lab</Link></>} />
</>};
const _envoys_mouthpiece = {title: "Envoy's mouthpiece", jsx: <><h2 id="tech-misc-envoys_mouthpiece-envoys-mouthpiece">Envoy's mouthpiece</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_86_lords_of_rust">Pathfinder #86: Lords of Rust pg. 62</Link></p>
<Tabular format="techslot" p="2000" s="headband" w="1" c="10" u="1/hour" />
<p>Originally worn by translators, messengers, and diplomats, these objects were always constructed to appear elegant and beautiful. An <em>envoy's mouthpiece</em> is a circlet worn across the mouth, with slender arms that reach along the jaw to wrap around the wearer's skull and hold the device in place. Two thin earpieces extend up from the band to slip unobtrusively into the user's ears once a <em>mouthpiece</em> is donned.</p>
<p><Icons id="tech-misc-envoys_mouthpiece-info-icons" wrapper="prefixIcon" list={["info"]} /> When created, an <em>envoy's mouthpiece</em> is encoded with a specific single language. Whenever the language is spoken within 30 feet of the wearer, the <em>mouthpiece</em> translates that language into Androffan. In addition, any words spoken in Androffan by the wearer are transformed by the <em>mouthpiece</em> into the encoded language, allowing conversation to take place between the wearer and speakers of the encoded language. An <em>envoy's mouthpiece</em> cannot be used to translate languages other than the one it has been programmed to translate, but a newly created <em>mouthpiece</em> could, in theory, translate languages into something other than Androffan.</p>
<p><Icons id="tech-misc-envoys_mouthpiece-info-icons" wrapper="prefixIcon" list={["info"]} /> An <em>envoy's mouthpiece</em> automatically records any words spoken through it, allowing anything said through the device to be replayed through its earpiece at the touch of a button on the lower right side. Up to 30 continuous hours can be recorded in this manner. Holding the button down for a full round erases any currently stored conversations.</p>
<Tabular format="techcraft" c="28" p="1000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _filter_mask = {title: "Filter mask", jsx: <><h2 id="tech-misc-filter_mask-filter-mask">Filter mask</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 44</Link></p>
<Tabular format="techslot" p="4500" s="none" w="1" c="10" u="1 charge/hour" />
<p>A <em>filter mask</em> is a clear plastic shield worn over the entire face. The mask has ionized filters and scrubbers that purify the air the user breathes in and give the <em>mask</em> an unintentionally fearsome look.</p>
<p><Icons id="tech-misc-filter_mask-def-icons" wrapper="prefixIcon" list={["def"]} /> While the <em>mask</em> has power, the wearer is completely immune to inhaled toxins or diseases. Even when the <em>mask</em> has no power, it grants the wearer a +3 resistance bonus on all saving throws made to resist airborne toxins and diseases.</p>
<Tabular format="techcraft" c="24" p="2250" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _goo_tube = {title: "Goo tube", jsx: <><h2 id="tech-misc-goo_tube-goo-tube">Goo tube</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 45</Link></p>
<Tabular format="techslot" p="6" s="none" w="0.1" c="x" u="disposable" />
<p><em>Goo tubes</em> are a form of preserved food. A single <em>goo tube</em> is a malleable cylinder with a cap on one end; when it's opened and squeezed, the colorful, goopy contents are extruded. Although the texture and appearance of this <em>goo</em> is unappetizing, the paste is actually quite tasty, and comes in a mind-boggling assortment of flavors. A symbol on the side of the <em>tube</em> often grants a clue as to what flavor may be contained within, but these symbols can sometimes be counter-intuitive.</p>
<p><Icons id="tech-misc-goo_tube-aid-icons" wrapper="prefixIcon" list={["aid"]} /> The contents of a single <em>goo tube</em> can provide nourishment for a day for one Medium-size creature.</p>
<Tabular format="techcraft" c="14" p="3" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _medlance = {title: "Medlance", jsx: <><h2 id="tech-misc-medlance-medlance">Medlance</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 49</Link></p>
<Tabular format="techslot" p="500" s="none" w="x" c="10 uses" u="disposable" />
<p>This wand-like device contains a reservoir at one end and a small pad at the other.</p>
<p><Icons id="tech-misc-medlance-touch-icons" wrapper="prefixIcon" list={["touch"]} /> A <em>medlance</em> can be filled with a single dose of liquid, such as a pharmaceutical, a potion, or a poison. It can then be used to administer the liquid to a creature - if the target does not wish to be injected with the <em>medlance's</em> contents, the wielder must succeed at a touch attack to dispense it as a <strong className="hl">standard action</strong>. Otherwise, administering liquid via a <em>medlance</em> is a <strong className="hl">move action</strong>.</p>
<p><Icons id="tech-misc-medlance-info-icons" wrapper="prefixIcon" list={["info"]} /> A <em>medlance</em> doesn't use charges, but after being used to administer 10 injections, its internal sterilization mechanisms are depleted and the device becomes useless.</p>
<Tabular format="techcraft" c="23" p="250" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _mindmelder = {title: "Mindmelder", jsx: <><h2 id="tech-misc-mindmelder-mindmelder">Mindmelder</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_90_the_divinity_drive">Pathfinder #90: The Divinity Drive pg. 61</Link></p>
<Tabular format="techslot" p="30000" s="head" w="3" c="10" u="1/hour" />
<p>A <em>mindmelder</em> resembles a bulky helm designed to cover the skull, ears, and eyes of the wearer.</p>
<p><Icons id="tech-misc-mindmelder-aid-icons" wrapper="prefixIcon" list={["aid"]} /> When worn, it projects the user's thoughts into a virtual reality created from the user's mind, memories, and personality. As long as the user wears the <em>mindmelder,</em> his actual physical body is <Link to="/misc/helpless">helpless</Link> and can take no actions. While in this virtual world, the user can rest and relax, gaining the benefits of such relaxation at a rapidly increased rate, as if under the effects of a <Link to="/spell/nap_stack">nap stack</Link> spell. A creature may enjoy the benefits granted by this effect without that spell's normal once-per-week limitation.</p>
<p><Icons id="tech-misc-mindmelder-info-icons" wrapper="prefixIcon" list={["info"]} /> A <em>mindmelder</em> can also be used to enter established virtual realities stored in a computer within 60 feet.</p>
<Tabular format="techcraft" c="32" p="15000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _nanite_canister = {title: "Nanite canister", jsx: <><h2 id="tech-misc-nanite_canister-nanite-canister">Nanite canister</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 50</Link></p>
<Tabular format="techslot" p="500" s="none" w="1" c="x" u="disposable" />
<p>A nanite canister is used to power technological devices that use nanites - such items generally don't require other sources of power, as the nanites themselves do the bulk of the work when the object is activated. The canister contains a small, independent power source and a supply of nanites. A single canister contains enough nanites to provide 10 charges for a nanotech item or weapon.</p>
<Tabular format="techcraft" c="25" p="250" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">nanotech lab</Link></>} />
</>};
const _nanite_hypogun_brown = {title: "Nanite Hypogun (brown)", jsx: <><h2 id="tech-misc-nanite_hypogun_brown-nanite-hypogun">Nanite hypogun</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 50</Link></p>
<Tabular format="techslot" v="v" p="1,000-178,000 gp (see below)" s="none" w="1" c="1 nanite canister" u="1 charge or 5 charges" />
<p>Nanite hypoguns inject specialized nanites into a creature's body to heal many sorts of physical and mental injuries.</p>
<p><Icons id="tech-misc-nanite_hypogun_brown-zap-info-icons" wrapper="prefixIcon" list={["zap","info"]} /> Injecting someone with a nanite hypogun requires a touch attack. Nine categories of nanite hypogun exist along the color code scale, as detailed below.</p>
<p><Icons id="tech-misc-nanite_hypogun_brown-aid-icons" wrapper="prefixIcon" list={["aid"]} /> All nanite hypoguns have two settings. On the primary setting, the hypogun heals an amount of hit point damage determined by its color. Each use of a hypogun on its primary setting consumes 1 charge. On the secondary setting, a dose from a nanite hypogun has a different effect determined by its color - these effects mimic specific restorative spells as indicated on the chart below. Each use of a hypogun on its secondary setting consumes 5 charges.</p>
<p><Icons id="tech-misc-nanite_hypogun_brown-info-icons" wrapper="prefixIcon" list={["info"]} /> Although they are not magical, nanite hypoguns have an effective caster level for the purposes of determining the potency of their effects as required by special circumstances (such as determining if a disease is cured, or if damage caused by a <Link to="/monster/clay_golem">clay golem's</Link> <em>cursed wound</em> ability can be healed).</p>
<p>A nanite hypogun functions only on a living, corporeal creature. It has no effect on undead creatures whatsoever.</p>
<ScrollContainer id="tech-misc-nanite_hypogun_brown--table-0"><table>
<thead>
<tr>
<th>Color</th>
<th>Price</th>
<th>Primary Effect</th>
<th>Secondary Effect</th>
<th>CL</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>1,000 gp</td>
<td>1d8+1 healing</td>
<td className="ion-activatable"><Link to="/spell/remove_sickness">Remove sickness<IonRippleEffect /></Link></td>
<td>1st</td>
</tr>
<tr>
<td>Black</td>
<td>6,000 gp</td>
<td>2d8+3 healing</td>
<td className="ion-activatable"><Link to="/spell/lesser_restoration">Lesser restoration<IonRippleEffect /></Link></td>
<td>3rd</td>
</tr>
<tr>
<td>White</td>
<td>15,000 gp</td>
<td>3d8+5 healing</td>
<td className="ion-activatable"><Link to="/spell/remove_disease">Remove disease<IonRippleEffect /></Link></td>
<td>5th</td>
</tr>
<tr>
<td>Gray</td>
<td>28,000 gp</td>
<td>4d8+7 healing</td>
<td className="ion-activatable"><Link to="/spell/neutralize_poison">Neutralize poison<IonRippleEffect /></Link></td>
<td>7th</td>
</tr>
<tr>
<td>Green</td>
<td>45,000 gp</td>
<td>5d8+9 healing</td>
<td className="ion-activatable"><Link to="/spell/breath_of_life">Breath of life<IonRippleEffect /></Link></td>
<td>9th</td>
</tr>
<tr>
<td>Red</td>
<td>66,000 gp</td>
<td>6d8+11 healing</td>
<td className="ion-activatable"><Link to="/spell/heal">Heal<IonRippleEffect /></Link></td>
<td>11th</td>
</tr>
<tr>
<td>Blue</td>
<td>91,000 gp</td>
<td>7d8+13 healing</td>
<td className="ion-activatable"><Link to="/spell/regenerate">Regenerate<IonRippleEffect /></Link></td>
<td>13th</td>
</tr>
<tr>
<td>Orange</td>
<td>125,000 gp</td>
<td>8d8+15 healing</td>
<td className="ion-activatable"><Link to="/spell/greater_restoration">Greater restoration<IonRippleEffect /></Link></td>
<td>15th</td>
</tr>
<tr>
<td>Prismatic</td>
<td>178,000 gp</td>
<td>9d8+17 healing</td>
<td className="ion-activatable"><Link to="/spell/true_resurrection">True resurrection<IonRippleEffect /></Link></td>
<td>16th</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>27 (brown), <strong className="hl">DC</strong> 28 (black), <strong className="hl">DC</strong> 29 (white), <strong className="hl">DC</strong> 30 (gray), <strong className="hl">DC</strong> 31 (green), <strong className="hl">DC</strong> 32 (red), <strong className="hl">DC</strong> 33 (blue), <strong className="hl">DC</strong> 34 (orange), <strong className="hl">DC</strong> 35 (prismatic)</>} v="v" p="500 gp (brown),3,000 gp (black), 7,500 gp (white), 14,000 gp (gray), 22,500 gp (green), 33,000 gp (red), 45,500 gp (blue), 62,500 gp (orange), 89,000 gp (prismatic)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">nanotech lab</Link></>} />
</>};
const _neurocam = {title: "Neurocam", jsx: <><h2 id="tech-misc-neurocam-neurocam">Neurocam</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 50</Link></p>
<Tabular format="techslot" p="36000" s="head" w="2" c="1" u="disposable" />
<p>A <em>neurocam</em> consists of a strange helmet covered in flashing lights and adjustable straps with an intricate blinder that covers the eyes.</p>
<p><Icons id="tech-misc-neurocam-info-icons" wrapper="prefixIcon" list={["info"]} /> This device is used to make a duplicate of a creature's mind, copying and storing all the knowledge, memories, and personality of a living creature. A <em>neurocam</em> can be adjusted to fit the head of any creature of size Tiny to Large. A <em>neurocam</em> interfaces with the subject's brain via a modulated beam of light that is transmitted through the optic nerves and several fine sensors that must press against the user's skull.</p>
<p><Icons id="tech-misc-neurocam-info-icons" wrapper="prefixIcon" list={["info"]} /> Storing a person's mind takes 10 minutes of uninterrupted use; any interruption scrambles the pattern and ruins the <em>neurocam.</em> This process does not harm the target. An unwilling subject can attempt a DC 20 Will saving throw to resist a <em>neurocam;</em> if the subject is successful, the <em>neurocam's</em> contents are scrambled and the device is ruined.</p>
<p><Icons id="tech-misc-neurocam-info-icons" wrapper="prefixIcon" list={["info"]} /> A <em>neurocam</em> can store only one personality. Once used, it cannot store another even after the contents are uploaded elsewhere. A personality stored in a <em>neurocam</em> is effectively put into stasis - the mind does not age, nor does it gain new experiences or knowledge. It's cut off from the world, and though it experiences strange dreams, it isn't aware of the passage of time. If the <em>neurocam</em> is destroyed, the stored personality vanishes; however, loss of power does not harm a stored personality.</p>
<p><Icons id="tech-misc-neurocam-warning-icons" wrapper="prefixIcon" list={["warning"]} /> A stored personality can be uploaded only once. It can be uploaded into a blank clone in a <Link to="/tech-misc/clonepod">clonepod</Link>. Additional processes to upload a stored personality into a robot or an AI core exist but are complex and often drive the stored personality insane.</p>
<Tabular format="techcraft" c="28" p="18000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _nutrient_training_node = {title: "Nutrient training node", jsx: <><h2 id="tech-misc-nutrient_training_node-nutrient-training-node">Nutrient training node</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_87_the_choking_tower">Pathfinder #87: The Choking Tower pg. 61</Link></p>
<Tabular format="techslot" p="30000" s="none" w="25" c="100" u="1 charge" />
<p>One side of this foot-square metal box is covered with tiny hoses that undulate slightly, as if testing the air. A short spigot protrudes from the opposite side. The other four sides of the box are covered with panels that flash and hum in a repeating pattern.</p>
<p><Icons id="tech-misc-nutrient_training_node-aid-icons" wrapper="prefixIcon" list={["aid"]} /> This device operates as a nutrient dispenser. Once per day, when any panel is pushed as a <strong className="hl">full-round action</strong>, the <em>node</em> extrudes a dollop of nutrient paste from the spigot. This paste contains sufficient nutrients to sustain a single Medium or smaller creature for one day. For 24 hours after use, the tiny hoses take in trace amounts of air, dirt, or any other nearby substances and the <em>node</em> processes the matter into more nutrient paste.</p>
<p><Icons id="tech-misc-nutrient_training_node-info-icons" wrapper="prefixIcon" list={["info"]} /> The default nutrient paste is foul-tasting. However, if the panels are pushed in a fashion that matches the repeating pattern flashing on the box (Intelligence DC 10), the <em>node</em> introduces nanites that render the paste delicious. On subsequent days, the flashing pattern becomes more complex - the Intelligence check's DC increases by 2 after each success. When an Intelligence check is failed, the machine produces foul-tasting paste and the Intelligence DC resets to 10 on the following day.</p>
<p><Icons id="tech-misc-nutrient_training_node-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A creature that eats delicious paste from the same <em>node</em> for 6 consecutive days benefits from an accumulation of intellect-enhancing nanites and receives a permanent +1 inherent bonus to Intelligence. The same creature can benefit from a nutrient <em>training node</em> in this manner only once; further paste has no effect.</p>
<p><em>Nodes</em> that train other abilities, such as those that train Strength, are also rumored to exist.</p>
<Tabular format="techcraft" c="30" p="15000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">nanotech lab</Link></>} />
</>};
const _proximity_helmet = {title: "Proximity helmet", jsx: <><h2 id="tech-misc-proximity_helmet-proximity-helmet">Proximity helmet</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_85_fires_of_creation">Pathfinder #85: Fires of Creation pg. 61</Link></p>
<Tabular format="techslot" p="4000" s="head" w="2" c="10" u="1 charge/hour" />
<p>This open-faced, blue polymer helmet includes a nylon strap and adjustable tinted visor capable of hiding all but the wearer's mouth and chin.</p>
<p><Icons id="tech-misc-proximity_helmet-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The interior of the tinted faceplate provides a heads-up display when activated, with each charge providing enough power to function for 1 hour of continuous use. During this time, the helmet's external motion sensors pick up on sudden movements and subtle visual cues, granting the wearer a +5 competence bonus on <Link to="/skill/perception">Perception</Link> checks to notice moving targets within 60 feet.</p>
<p><Icons id="tech-misc-proximity_helmet-info-icons" wrapper="prefixIcon" list={["info"]} /> A secondary setting on the helmet adds an audible alarm that creates a loud chirping sound near the wearer's ear whenever a Small or larger corporeal creature approaches within 60 feet. Reduce this distance by 20 feet for each interposing closed door and by 20 feet for each substantial interposing wall. This noise is loud enough to waken the wearer from sleep, but not loud enough to awaken nearby sleepers.</p>
<Tabular format="techcraft" c="20" p="2000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _skillchip_mark_i = {title: "Skillchip (mark I)", jsx: <><h2 id="tech-misc-skillchip_mark_i-skillchip">Skillchip</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 52</Link></p>
<Tabular format="techslot" v="v" p="400-10,000 gp (see below)" s="skillslot" w="x" c="x" u="x" />
<p>A <em>skillchip</em> contains a wealth of knowledge and lore concerning a single skill. <em>Skillchips</em> for skills like Craft, Knowledge, Perform, and Profession that have multiple subcategories each encode only one subcategory; a user can have a <Link to="/skill/knowledge_engineering">Knowledge (engineering)</Link> <em>skillchip,</em> but there are no general Knowledge or Craft <em>skillchips.</em> In order for a user to access a <em>skillchip's</em> lore, it must be inserted into an active <Link to="/tech-cyber/skillslot">skillslot</Link>.</p>
<p><Icons id="tech-misc-skillchip_mark_i-boost-icons" wrapper="prefixIcon" list={["boost"]} /> The magnitude of the bonus granted by a <em>skillchip</em> varies, ranging from a +2 enhancement bonus to a +10 enhancement bonus, as summarized on the following table.</p>
<ScrollContainer id="tech-misc-skillchip_mark_i--table-0"><table>
<thead>
<tr>
<th>Model</th>
<th>Price</th>
<th>Bonus</th>
</tr>
</thead>
<tbody><tr>
<td>Mark I</td>
<td>400 gp</td>
<td>+2</td>
</tr>
<tr>
<td>Mark II</td>
<td>1,600 gp</td>
<td>+4</td>
</tr>
<tr>
<td>Mark III</td>
<td>3,600 gp</td>
<td>+6</td>
</tr>
<tr>
<td>Mark IV</td>
<td>6,400 gp</td>
<td>+8</td>
</tr>
<tr>
<td>Mark V</td>
<td>10,000 gp</td>
<td>+10</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>24 (mark I), <strong className="hl">DC</strong> 26 (mark II), <strong className="hl">DC</strong> 28 (mark III), <strong className="hl">DC</strong> 30 (mark IV), <strong className="hl">DC</strong> 32 (mark V)</>} v="v" p="200 gp (mark I), 800 gp (mark II), 1,800 gp (mark III), 3,200 gp (mark IV), 5,000 gp (mark V)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, at least 10 ranks in skill to be encoded, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _trauma_pack = {title: "Trauma pack", jsx: <><h2 id="tech-misc-trauma_pack-trauma-pack">Trauma pack</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 52</Link></p>
<Tabular format="techslot" p="1500" s="none" w="5" c="5" u="1 charge (disposable)" />
<p>This small box of emergency medical gear can be used to augment a creature's <Link to="/skill/heal">Heal</Link> skill to allow for enhanced healing. A full <em>trauma pack</em> has enough supplies to be used 5 times before it is depleted.</p>
<p><Icons id="tech-misc-trauma_pack-aid-icons" wrapper="prefixIcon" list={["aid"]} /> When using a <em>trauma pack</em> to provide healing, attempt a DC 15 Heal check as a <strong className="hl">standard action</strong>. If he succeeds, the <em>pack</em> provides 1d8+1 points of healing. For every 5 points by which the Heal check's result exceeds the DC, it provides an additional 1d8+1 points of healing.</p>
<Tabular format="techcraft" c="20" p="750" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _trauma_pack_plus = {title: "Trauma pack plus", jsx: <><h2 id="tech-misc-trauma_pack_plus-trauma-pack-plus">Trauma pack plus</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 52</Link></p>
<Tabular format="techslot" p="11250" s="none" w="5" c="5" u="1 charge (disposable)" />
<p><Icons id="tech-misc-trauma_pack_plus-aid-icons" wrapper="prefixIcon" list={["aid"]} /> A <em>trauma pack plus</em> functions as a <Link to="/tech-misc/trauma_pack">trauma pack</Link>, except that it's advanced chemicals and tools allow someone to restore a recently slain creature to life if the healing provided by the <em>trauma pack plus</em> is administered within 1 round of the target's death, as <Link to="/spell/breath_of_life">breath of life</Link>.</p>
<p><Icons id="tech-misc-trauma_pack_plus-aid-icons" wrapper="prefixIcon" list={["aid"]} /> A <em>trauma pack</em> heals 2d8+2 points of damage on a successful DC 15 <Link to="/skill/heal">Heal</Link> check. For every 5 points by which the result exceeds the DC, the <em>pack</em> provides an additional 2d8+2 points of healing.</p>
<Tabular format="techcraft" c="26" p="5625" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _veemod_brown = {title: "Veemod (brown)", jsx: <><h2 id="tech-misc-veemod_brown-veemod">Veemod</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 53</Link></p>
<Tabular format="techslot" v="v" p="200-50,000 gp (see below)" s="veemod goggles" w="x" c="x" u="varies" />
<p><Icons id="tech-misc-veemod_brown-info-icons" wrapper="prefixIcon" list={["info"]} /> A <em>veemod</em> ("vision enhancement module") is a narrow crystalline strip that slots into a set of <Link to="/tech-misc/veemod_goggles">veemod goggles</Link> to enhance the goggles' use. Inserting a <em>veemod</em> into a pair of goggles is a <strong className="hl">standard action</strong> that provokes attacks of opportunity. Veemods are color-coded items, and provide the following benefits.</p>
<Ability id="brown-veemod" icon={["def"]}>
<Pair single id="brown-veemod">Brown Veemod</Pair>
<Pair title="Ability">This <em>veemod</em> darkens the goggles' lenses, providing a +1 circumstance bonus on all saving throws against bright light effects that cause <Link to="/misc/dazzled">dazzling</Link> or <Link to="/misc/blindness">blindness</Link>. When worn, they also allow creatures impacted by <Link to="/umr/light_blindness">light blindness</Link> or <Link to="/umr/light_sensitivity">light sensitivity</Link> to see normally in areas of bright light.</Pair>
</Ability>
<Ability id="black-veemod" icon={["boost"]}>
<Pair single id="black-veemod">Black Veemod</Pair>
<Pair title="Ability">A black <em>veemod</em> enhances vision, and by blinking twice rapidly, the wearer can magnify what she's seeing. Blinking twice again restores normal vision. This grants a +2 competence bonus on all <Link to="/skill/perception">Perception</Link> checks.</Pair>
</Ability>
<Ability id="white-veemod" icon={["boost"]}>
<Pair single id="white-veemod">White Veemod</Pair>
<Pair title="Ability">This <em>veemod</em> is similar to a black <em>veemod,</em> except that magnification is much stronger, granting a +5 competence bonus on Perception checks.</Pair>
</Ability>
<Ability id="gray-veemod" icon={["power"]}>
<Pair single id="gray-veemod">Gray Veemod</Pair>
<Pair title="Ability">This <em>veemod</em> grants low-light vision.</Pair>
</Ability>
<Ability id="green-veemod" icon={["boost"]}>
<Pair single id="green-veemod">Green Veemod</Pair>
<Pair title="Ability">This <em>veemod</em> magnifies vision even more than a white <em>veemod,</em> granting a +10 competence bonus on Perception checks.</Pair>
</Ability>
<Ability id="red-veemod" icon={["power"]}>
<Pair single id="red-veemod">Red Veemod</Pair>
<Pair title="Ability">This <em>veemod</em> grants darkvision to a range of 60 feet.</Pair>
</Ability>
<Ability id="blue-veemod" icon={["power","def"]}>
<Pair single id="blue-veemod">Blue Veemod</Pair>
<Pair title="Ability">This <em>veemod</em> dramatically extends the scope of peripheral vision, granting the effects of <Link to="/umr/all_around_vision">all-around vision</Link> - the wearer cannot be <Link to="/rule/flanked">flanked</Link>.</Pair>
</Ability>
<Ability id="orange-veemod" icon={["power"]}>
<Pair single id="orange-veemod">Orange Veemod</Pair>
<Pair title="Ability">The wearer can <Link to="/umr/see_in_darkness">see in darkness</Link> of any kind, including magical darkness.</Pair>
</Ability>
<Ability id="prismatic-veemod" icon={["power"]}>
<Pair single id="prismatic-veemod">Prismatic Veemod</Pair>
<Pair title="Ability"><p>This <em>veemod</em> allows the user to see through solid objects. Vision range is 20 feet, with the wearer seeing as if he were looking at something in normal light even if there is no illumination.</p>
<p><Link to="/umr/x_ray_vision">X-ray vision</Link> can penetrate 20 feet of cloth, wood, or similar animal or vegetable material. It can see through up to 10 feet of stone and some metals. It can see through up to 10 inches of iron, steel, copper, brass, or similar metals. It cannot see through lead, gold, platinum, plutonium, or <Link to="/eq-material/skymetal">skymetals</Link> at all.</p>
<p>It's possible to scan an area of up to 100 square feet in 1 round. Secret compartments are 90% likely to be located by x-ray scanning.</p>
</Pair>
</Ability>
<ScrollContainer id="tech-misc-veemod_brown--table-0"><table>
<thead>
<tr>
<th>Color</th>
<th>Effect</th>
<th>Usage</th>
<th>Price</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>Flash protection</td>
<td>1 charge/day</td>
<td>200 gp</td>
</tr>
<tr>
<td>Black</td>
<td>Magnification +2</td>
<td>1 charge/day</td>
<td>400 gp</td>
</tr>
<tr>
<td>White</td>
<td>Magnification +5</td>
<td>1 charge/day</td>
<td>2,500 gp</td>
</tr>
<tr>
<td>Gray</td>
<td>Low-Light Vision</td>
<td>1 charge/hour</td>
<td>6,000 gp</td>
</tr>
<tr>
<td>Green</td>
<td>Magnification +10</td>
<td>1 charge/day</td>
<td>10,000 gp</td>
</tr>
<tr>
<td>Red</td>
<td>Darkvision</td>
<td>1 charge/hour</td>
<td>12,000 gp</td>
</tr>
<tr>
<td>Blue</td>
<td>All-around vision</td>
<td>1 charge/hour</td>
<td>20,000 gp</td>
</tr>
<tr>
<td>Orange</td>
<td>See in darkness</td>
<td>1 charge /hour</td>
<td>30,000 gp</td>
</tr>
<tr>
<td>Prismatic</td>
<td>X-ray vision</td>
<td>1 charge/round</td>
<td>50,000 gp</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>27 (brown), <strong className="hl">DC</strong> 28 (black), <strong className="hl">DC</strong> 29 (white), <strong className="hl">DC</strong> 30 (gray), <strong className="hl">DC</strong> 31 (green), <strong className="hl">DC</strong> 32 (red), <strong className="hl">DC</strong> 33 (blue), <strong className="hl">DC</strong> 34 (orange), <strong className="hl">DC</strong> 35 (prismatic)</>} v="v" p="100 gp (brown),200 gp (black), 1,250 gp (white), 3,000 gp (gray), 5,000 gp (green), 6,000 gp (red), 10,000 gp (blue), 15,000 gp (orange), 25,000 gp (prismatic)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _veemod_goggles = {title: "Veemod goggles", jsx: <><h2 id="tech-misc-veemod_goggles-veemod-goggles">Veemod goggles</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 53</Link></p>
<Tabular format="techslot" p="1000" s="eyes" w="x" c="10" u="varies" />
<p>These goggles come in a variety of colors and shapes, but most are sleek and streamlined in appearance. The primary use for these goggles is to enhance vision via the application of a "vision enhancement module," or "veemod." A pair of <em>veemod goggles</em> can be fitted with only one <em>veemod</em> at a time; attaching a <Link to="/tech-misc/veemod_brown">veemod</Link> is a <strong className="hl">standard action</strong> that provokes an attack of opportunity.</p>
<p><em>Veemod goggles</em> consume charges only when a <em>veemod</em> is installed. The rate at which a <em>veemod</em> uses charges depends on the <em>veemod</em> installed.</p>
<Tabular format="techcraft" c="25" p="500" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _camera = {title: "Camera", jsx: <><h2 id="tech-misc-camera-camera">Camera</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 40</Link></p>
<Tabular format="techslot" p="3000" s="none" w="3" c="20" u="1 charge/hour" />
<p>This handheld device can capture still photographs or record video. The device uses a charge when activated and consumes an additional charge each hour; during that hour, individual photographs or video recordings do not consume additional charges. Images and videos captured by a camera can be displayed on the camera's palm-sized screen. A camera can hold up to 20 hours of video footage and 200 photographs.</p>
<Tabular format="techcraft" c="25" p="1500" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _chipfinder_brown = {title: "Chipfinder (brown)", jsx: <><h2 id="tech-misc-chipfinder_brown-chipfinder">Chipfinder</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 40</Link></p>
<Tabular format="techslot" v="v" p="500-76,500 gp (see below)" s="none" w="4" c="10" u="1 charge/hour" />
<p>A <em>chipfinder</em> is a handheld device fitted with a circular screen. When a <em>chipfinder</em> is activated, all active <Link to="/tech-misc/tracker_chip">tracker chips</Link> within a certain radius appear as glowing dots on the screen, indicating the direction and approximate distance to each installed <em>tracker chip,</em> as well identification number for each chip. The screen can filter out unwanted data to make it easier to track a specific chip.</p>
<p><Icons id="tech-misc-chipfinder_brown-info-icons" wrapper="prefixIcon" list={["info"]} /> Chipfinders are color-coded items; the higher the <em>chipfinder's</em> color rating, the longer its range. This range is a <Link to="/misc/signal">signal</Link>, and can be enhanced by a <Link to="/tech-misc/signal_booster">signal booster</Link> or blocked by a solid enough barrier.</p>
<ScrollContainer id="tech-misc-chipfinder_brown--table-0"><table>
<thead>
<tr>
<th>Color</th>
<th>Price</th>
<th>Range</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>500 gp</td>
<td>60 feet</td>
</tr>
<tr>
<td>Black</td>
<td>3,000 gp</td>
<td>300 feet</td>
</tr>
<tr>
<td>White</td>
<td>7,500 gp</td>
<td>1,000 feet</td>
</tr>
<tr>
<td>Gray</td>
<td>14,000 gp</td>
<td>1 mile</td>
</tr>
<tr>
<td>Green</td>
<td>22,500 gp</td>
<td>5 miles</td>
</tr>
<tr>
<td>Red</td>
<td>33,000 gp</td>
<td>10 miles</td>
</tr>
<tr>
<td>Blue</td>
<td>45,500 gp</td>
<td>50 miles</td>
</tr>
<tr>
<td>Orange</td>
<td>60,000 gp</td>
<td>100 miles</td>
</tr>
<tr>
<td>Prismatic</td>
<td>76,500 gp</td>
<td>500 miles</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>23 (brown), <strong className="hl">DC</strong> 24 (black), <strong className="hl">DC</strong> 25 (white), <strong className="hl">DC</strong> 26 (gray), <strong className="hl">DC</strong> 27 (green), <strong className="hl">DC</strong> 28 (red), <strong className="hl">DC</strong> 29 (blue), <strong className="hl">DC</strong> 30 (orange), <strong className="hl">DC</strong> 31 (prismatic)</>} v="v" p="500 gp (brown),1,500 gp (black), 3,750 gp (white), 7,000 gp (gray), 11,250 gp (green), 16,500 gp (red), 22,750 gp (blue), 30,000 gp (orange), 38,250 gp (prismatic)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _commset = {title: "Commset", jsx: <><h2 id="tech-misc-commset-commset">Commset</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 42</Link></p>
<Tabular format="techslot" p="6000" s="none" w="2" c="10" u="1 charge/hour" />
<p>This handheld device allows for communication between two <em>commset</em> users. A <em>commset</em> carries audio and visual <Link to="/misc/signal">signals</Link>, and includes a built-in <Link to="/tech-misc/camera">camera</Link> that can record all communications being broadcast.</p>
<p><Icons id="tech-misc-commset-info-icons" wrapper="prefixIcon" list={["info"]} /> Communication between two commsets requires both users to tune their individual devices to the same frequency. A <em>commset</em> has a range of 1 mile - beyond this range, communication is impossible without enhancing the signal strength with a <Link to="/tech-misc/signal_booster">signal booster</Link>.</p>
<p>The price and cost listed for this item are for a single <em>commset.</em></p>
<Tabular format="techcraft" c="27" p="3000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _emergency_beacon = {title: "Emergency beacon", jsx: <><h2 id="tech-misc-emergency_beacon-emergency-beacon">Emergency beacon</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 44</Link></p>
<Tabular format="techslot" p="900" s="none" w="10" c="30" u="1 charge" />
<p>An emergency beacon is a small, pod-shaped device that emits a bright red flash from a dome on its top once every 6 seconds when activated. The beacon also transmits its location. Any device capable of receiving <Link to="/misc/signal">signals</Link> of any sort can pick up a beacon's signal, which can then be tracked back to the source with a successful DC 15 <Link to="/skill/knowledge_engineering">Knowledge (engineering)</Link> or <Link to="/skill/survival">Survival</Link> check.</p>
<p>A beacon's transmissions have a range of 100 miles over flat terrain, but this range is halved in forests or hills, and quartered in mountainous terrain or through water.</p>
<Tabular format="techcraft" c="25" p="450" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _emergency_raft = {title: "Emergency raft", jsx: <><h2 id="tech-misc-emergency_raft-emergency-raft">Emergency raft</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 44</Link></p>
<Tabular format="techslot" p="3600" s="none" w="10" c="10" u="1 charge" />
<p>An emergency raft initially looks like a bright red plastic cylinder, 6 inches wide and 2 feet long. When activated, it rapidly inflates into a tough little boat that measures 10 feet long, 4 feet wide, and 2 feet deep. It can hold four Medium creatures. The raft comes with two pairs of collapsible, dense plastic oars to row with.</p>
<p>The raft can be commanded to compact back into its portable shape at a touch of a button, as long as no foreign objects or creatures remain inside. An emergency raft only consumes charges when commanded to unfold or compact.</p>
<Tabular format="techcraft" c="24" p="1800" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _emergency_shelter = {title: "Emergency shelter", jsx: <><h2 id="tech-misc-emergency_shelter-emergency-shelter">Emergency shelter</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 44</Link></p>
<Tabular format="techslot" p="18000" s="none" w="15" c="60" u="1 charge/hour" />
<p>An emergency shelter is a small, 2-foot-long egg-shaped device that can be activated with the touch of a button (a <strong className="hl">standard action</strong>). Once activated, the shelter rapidly unfolds and inflates into a 10-foot-radius hut capable of providing shelter for up to six Medium creatures. This process takes 1 minute to complete.</p>
<p>The shelter includes pneumatic spike anchors that can attach it to any ground cover of <Link to="/rule/hardness">hardness</Link> 8 or less. Several windows allow those inside to see outside. The interior contains several fluorescent lights.</p>
<p><Icons id="tech-misc-emergency_shelter-protect-icons" wrapper="prefixIcon" list={["protect"]} /> The shelter can withstand winds of up to 120 mph, and provides excellent insulation for those inside, maintaining a temperature between 50 and 80 degrees Fahrenheit. A small combination heater/air scrubber set on the floor near the entrance to the shelter controls the temperature and purifies any noxious external air into breathable air. </p>
<p><Icons id="tech-misc-emergency_shelter-def-info-icons" wrapper="prefixIcon" list={["def","info"]} /> The hut has fire <Link to="/umr/resistance">resistance</Link> 20, cold resistance 20, and acid resistance 10. The dense plastic walls have hardness 8 and 10 hit points. The hut cannot float on water. The door is self-sealing, allowing anyone inside an emergency shelter to live in inhospitable conditions with ease for as long as the power holds out.</p>
<p><Icons id="tech-misc-emergency_shelter-warning-icons" wrapper="prefixIcon" list={["warning"]} /> As long as no foreign objects or creatures remain inside an emergency shelter, it can be commanded at the touch of a button to compact back down into its portable shape over the course of 1 minute. After this point, the device consumes 1 charge over the course of 8 hours resetting its internal structure, limiting its deployment to 3 times a day at most.</p>
<Tabular format="techcraft" c="27" p="9000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _fire_extinguisher = {title: "Fire extinguisher", jsx: <><h2 id="tech-misc-fire_extinguisher-fire-extinguisher">Fire extinguisher</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 44</Link></p>
<Tabular format="techslot" p="6000" s="none" w="7" c="10 (disposable)" u="1 charge" />
<p>This cylindrical device has a nozzle at one end and a handle on one side.</p>
<p><Icons id="tech-misc-fire_extinguisher-cone-lower-icons" wrapper="prefixIcon" list={["cone","lower"]} /> When activated as a <strong className="hl">standard action</strong>, a fire extinguisher creates a 15-foot cone of misty vapor that swiftly extinguishes fires within its area of effect. Against magical fire effects, such as those created by a <Link to="/spell/wall_of_fire">wall of fire</Link> or similar spell, the fire extinguisher only extinguishes the part of the larger effect its vapors directly contact. Continual magic flames, such as those of a <Link to="/magic-enh/flaming">flaming</Link> weapon or fire creature, are suppressed for 6 rounds before they automatically reignite.</p>
<p>To extinguish an instantaneous fire effect or spell, the wielder must use a <Link to="/rule/readied_action">readied action</Link> with the fire extinguisher to counter the effect; this can cancel the entire effect, provided the source of the effect is in the extinguisher's area of effect.</p>
<p><Icons id="tech-misc-fire_extinguisher-warning-icons" wrapper="prefixIcon" list={["warning"]} /> When used against a creature of the fire subtype, a blast from a fire extinguisher deals 4d6 points of damage (Reflex DC 15 halves). A breathing creature exposed to a direct blast from a fire extinguisher is not harmed as long as the area is relatively well-ventilated - using a fire extinguisher in a confined area with poor or no ventilation can result in slow <Link to="/rule/suffocation">suffocation</Link> (at the GM's discretion).</p>
<Tabular format="techcraft" c="26" p="3000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _flashlight = {title: "Flashlight", jsx: <><h2 id="tech-misc-flashlight-flashlight">Flashlight</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 45</Link></p>
<Tabular format="techslot" p="30" s="none" w="1" c="10" u="1 charge/8 hours" />
<p><Icons id="tech-misc-flashlight-power-cone-icons" wrapper="prefixIcon" list={["power","cone"]} /> When activated, a flashlight creates a beam of normal light in a 60-foot cone. It also increases the <Link to="/rule/light_level">light level</Link> in the area beyond this initial cone by one step, out to a 120-foot cone. It does not increase the light level in normal light or bright light. A flashlight has no effect in areas of magical darkness.</p>
<Tabular format="techcraft" c="16" p="15" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _force_field = {title: "Force Field", jsx: <><h2 id="tech-misc-force_field-force-field">Force field</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 45</Link></p>
<Tabular format="techslot" v="v" p="4,000-220,000 gp (see below)" s="wrists" w="1" c="10-50 (see below)" u="1 charge/minute" />
<p><Icons id="tech-misc-force_field-down-def-icons" wrapper="prefixIcon" list={["down","def"]} /> Force fields are powered by a surprisingly light pair of slender, silvery bracelets. When activated as a <strong className="hl">standard action</strong>, dozens of tiny biofeedback needles pierce the wearer's arms to interface with the nervous system; this process is somewhat painful and the wearer must succeed at a DC 15 Fortitude save to avoid being <Link to="/misc/dazed">dazed</Link> for 1 round as the force field is activated. Once active, the device generates an invisible and intangible field of force around the target. The force field blocks solids and liquids, but not gases or light (including laser beams). The user of a force field can still breathe, but she cannot eat or drink.</p>
<p>Activating a force field is a <strong className="hl">standard action</strong> that consumes 1 charge, after which point the field consumes 1 additional charge every minute it remains active. While a force field is active, the user gains a number of temporary hit points that varies depending on the force field's power. All damage dealt to the wearer of a force field is subtracted from the temporary hit points it grants first. As long as the force field is active, the wearer is immune to critical hits (but not <Link to="/misc/precision_damage">precision-based damage</Link>, such as <Link to="/ability/sneak_attack">sneak attacks</Link>).</p>
<p><Icons id="tech-misc-force_field-warning-icons" wrapper="prefixIcon" list={["warning"]} /> A force field has <Link to="/umr/fast_healing">fast healing</Link> that replenishes its temporary hit points at a fixed rate each round, but if the force field's temporary hit points are ever reduced to 0, the force field shuts down and cannot be reactivated for 24 hours. Force fields are automatically reduced to 0 hp by <Link to="/spell/disintegrate">disintegration</Link> effects.</p>
<p>A force field can be deactivated as a <strong className="hl">free action</strong>.</p>
<p>The price, charge capacity, amount of temporary hit points granted, and rate of fast healing these temporary hit points have varies according to the force field's color code, as detailed below.</p>
<ScrollContainer id="tech-misc-force_field--table-0"><table>
<thead>
<tr>
<th>Color</th>
<th>Price</th>
<th>Capacity</th>
<th>Temp HP</th>
<th>Fast Healing</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>4,000 gp</td>
<td>10</td>
<td>5</td>
<td>1</td>
</tr>
<tr>
<td>Black</td>
<td>20,000 gp</td>
<td>15</td>
<td>10</td>
<td>2</td>
</tr>
<tr>
<td>White</td>
<td>40,000 gp</td>
<td>20</td>
<td>15</td>
<td>3</td>
</tr>
<tr>
<td>Gray</td>
<td>60,000 gp</td>
<td>25</td>
<td>20</td>
<td>4</td>
</tr>
<tr>
<td>Green</td>
<td>80,000 gp</td>
<td>30</td>
<td>25</td>
<td>5</td>
</tr>
<tr>
<td>Red</td>
<td>100,000 gp</td>
<td>35</td>
<td>30</td>
<td>6</td>
</tr>
<tr>
<td>Blue</td>
<td>120,000 gp</td>
<td>40</td>
<td>35</td>
<td>7</td>
</tr>
<tr>
<td>Orange</td>
<td>140,000 gp</td>
<td>45</td>
<td>40</td>
<td>8</td>
</tr>
<tr>
<td>Prismatic</td>
<td>220,000 gp</td>
<td>50</td>
<td>60</td>
<td>10</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>27 (brown), <strong className="hl">DC</strong> 28 (black), <strong className="hl">DC</strong> 29 (white), <strong className="hl">DC</strong> 30 (gray), <strong className="hl">DC</strong> 31 (green), <strong className="hl">DC</strong> 32 (red), <strong className="hl">DC</strong> 33 (blue), <strong className="hl">DC</strong> 34 (orange), <strong className="hl">DC</strong> 35 (prismatic)</>} v="v" p="2,000 gp (brown),10,000 gp (black), 20,000 gp (white), 30,000 gp (gray), 40,000 gp (green), 50,000 gp (red), 60,000 gp (blue), 70,000 gp (orange), 110,000 gp (prismatic)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">graviton lab</Link></>} />
</>};
const _gravity_clip = {title: "Gravity clip", jsx: <><h2 id="tech-misc-gravity_clip-gravity-clip">Gravity clip</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 46</Link></p>
<Tabular format="techslot" p="2000" s="none" w="x" c="10" u="1 charge/round" />
<p>A <em>gravity clip</em> is a small, disc-shaped device that can be attached to any melee weapon. Once mounted, the <em>clip</em> modulates the weapon's mass on the moment of impact, via the manipulation of the gravity fields around the weapon.</p>
<p><Icons id="tech-misc-gravity_clip-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Each successful hit against a target consumes a charge from a <em>gravity clip</em> and causes the damage from the hit to resolve as if the weapon were <Link to="/misc/one_size_category_larger">one size category larger</Link> than its actual size. This effect does not stack with similar effects, such as those granted by the spell <Link to="/spell/lead_blades">lead blades</Link>.</p>
<Tabular format="techcraft" c="26" p="1000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">graviton lab</Link></>} />
</>};
const _grip_of_death = {title: "Grip of death", jsx: <><h2 id="tech-misc-grip_of_death-grip-of-death">Grip of death</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_88_valley_of_the_brain_collectors">Pathfinder #88: Valley of the Brain Collectors pg. 72</Link></p>
<Tabular format="techslot" p="90000" s="none" w="1" c="10" u="1 charge/round" o="moderate necromancy and transmutation" />
<p>This black, wand-like object creates a narrow gravitational field that affects both body and soul.</p>
<p><Icons id="tech-misc-grip_of_death-magic-boost-icons" wrapper="prefixIcon" list={["magic","boost"]} /> It duplicates the effects of <em>telekinesis,</em> but only to create a sustained force (maximum 250 lbs.) toward or away from the wielder, or to perform a <Link to="/rule/bull_rush">bull rush</Link>, <Link to="/rule/drag">drag</Link>, or <Link to="/rule/steal">steal</Link> combat maneuver (CMB +15).</p>
<p><Icons id="tech-misc-grip_of_death-lower-icons" wrapper="prefixIcon" list={["lower"]} /> The <em>grip of death</em> can perform combat maneuvers on incorporeal undead. If the user performs a successful combat maneuver against a living creature using the <em>grip of death,</em> the target gains 1 <Link to="/rule/negative_level">negative level</Link> as a portion of its soul is wrenched from its body. A living creature killed in this way becomes a <Link to="/monster/spectre">spectre</Link>. Otherwise, the negative levels fade after 10 hours.</p>
<Tabular format="techcraft" c="32" p="45000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/feat/craft_wondrous_item">Craft Wondrous Item</Link>, <Link to="/rule/crafting_laboratories">graviton lab</Link>, <Link to="/spell/enervation">enervation</Link>, <Link to="/spell/telekinesis">telekinesis</Link></>} />
</>};
const _grippers = {title: "Grippers", jsx: <><h2 id="tech-misc-grippers-grippers">Grippers</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 47</Link></p>
<Tabular format="techslot" p="100" s="none" w="5" c="x" u="x" />
<p><em>Grippers</em> are powerful, long-handled tools that resemble a blacksmith's tongs. Once they're set, they can be locked into place to grip an object.</p>
<p><Icons id="tech-misc-grippers-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Used when attempting to pry open a stuck object (in a manner similar to the use of a <Link to="/eq-misc/crowbar">crowbar</Link>), <em>grippers</em> grant a +2 circumstance bonus on Strength checks. When used to attach two devices, a set of <em>grippers</em> holds on with an effective Strength score of 24.</p>
<p><Icons id="tech-misc-grippers-melee-icons" wrapper="prefixIcon" list={["melee"]} /> Applying <em>grippers</em> to a creature and then locking the <em>grippers</em> to crush flesh and bone is a <strong className="hl">standard action</strong> that provokes an attack of opportunity and also requires a successful melee attack with an <Link to="/misc/improvised_weapon">improvised weapon</Link>. Once locked, the <em>grippers</em> deal 1d4+7 points of damage.</p>
<Tabular format="techcraft" c="14" p="50" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _hologram_generator_brown = {title: "Hologram Generator (brown)", jsx: <><h2 id="tech-misc-hologram_generator_brown-hologram-generator">Hologram generator</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 47</Link></p>
<Tabular format="techslot" v="v" p="500-90,000 gp (see below)" s="none" w="1" c="10-90 (see below)" u="1 charge/round" />
<p>A <em>hologram generator</em> is a handheld device with a long, thin barrel. It manipulates photons and sound waves to produce highly realistic images and sounds, similar in nature to those generated by <Link to="/spelldef/figment">figment</Link> <Link to="/spelldef/illusion">illusions</Link>.</p>
<p><Icons id="tech-misc-hologram_generator_brown-info-icons" wrapper="prefixIcon" list={["info"]} /> Before a <em>hologram generator</em> can generate an image, though, it must store the image in its memory. The maximum size and maximum number of images a generator can store vary according to its color, but storing an image is a <strong className="hl">standard action</strong> regardless of the strength of the generator. More powerful generators can store moving images and sounds, or even generate illusions that interact with their environments.</p>
<p><Icons id="tech-misc-hologram_generator_brown-warning-icons" wrapper="prefixIcon" list={["warning"]} /> Once a <em>hologram generator's</em> memory is full, additional images overwrite existing images as chosen by the user at the time of their recording.</p>
<p><Icons id="tech-misc-hologram_generator_brown-info-icons" wrapper="prefixIcon" list={["info"]} /> Generating a <em>hologram</em> is a <strong className="hl">standard action</strong>. If the <em>hologram generator</em> is then left alone, it continues to project the image until it depletes its charges. Alternatively, the user can aim the <em>hologram</em> at a different location as a <strong className="hl">move action</strong>.</p>
<p>A <em>hologram generator</em> is a color-coded item, and the particulars of its abilities, including its energy capacity, the range at which it can create its <em>holograms,</em> and the Will save DC to disbelieve the <em>hologram</em> if it is interacted with, vary as detailed below.</p>
<Block>
<Row><Cell>Brown Hologram Generator</Cell><Cell>Can create only a static, motionless image no larger than a Small creature, and can store only one such image.</Cell></Row>
<Row><Cell>Black Hologram Generator</Cell><Cell>Can create a static, motionless image no larger than a Medium creature, and can store three images.</Cell></Row>
<Row><Cell>White Hologram Generator</Cell><Cell>Can create a static, motionless image no larger than a Large creature, and can store five images.</Cell></Row>
<Row><Cell>Gray Hologram Generator</Cell><Cell>This functions as a white <em>hologram generator</em> (and can store up to seven images), but can also store up to 1 minute of moving imagery as well. A moving <em>hologram</em> can move anywhere in range of the generator, as long as the user continues to take a <strong className="hl">move action</strong> each round to aim and direct the motion. An unattended generator's <em>hologram</em> cannot leave its imagery, but it can be mobile in that area.</Cell></Row>
<Row><Cell>Green Hologram Generator</Cell><Cell>This functions as a gray <em>hologram generator,</em> except that it can incorporate sound as well, with all appropriate sound coming from the image. It can store up to nine images or 2 minutes of moving imagery. It can store images equal in size to a Huge or smaller creature.</Cell></Row>
<Row><Cell>Red Hologram Generator</Cell><Cell>This functions as a green <em>generator,</em> except that it can create two images within range simultaneously. Directing these images is a <strong className="hl">free action</strong>. It can store up to 11 images or 3 minutes of moving imagery.</Cell></Row>
<Row><Cell>Blue Hologram Generator</Cell><Cell>This functions as a red <em>generator,</em> except that it can create three images simultaneously, can store up to 13 images, and can play up to 4 minutes of moving imagery.</Cell></Row>
<Row><Cell>Orange Hologram Generator</Cell><Cell>This functions as a blue <em>generator,</em> except that it can create up to four images simultaneously, can store up to 15 images, and can play up to 4 minutes of moving imagery. In addition, it can store images equal in size to a Gargantuan or smaller creature.</Cell></Row>
<Row><Cell>Prismatic Hologram Generator</Cell><Cell>This functions as an orange <em>generator.</em> As long as only one image is created, the image is further enhanced by graviton fields, which give it the ability to interact with the environment. (Such images still last for only 4 minutes.) A barrier generated by a prismatic <em>hologram generator</em> has <Link to="/rule/hardness">hardness</Link> 10 and 50 hit points (break DC 28).<br/><br/><Icons id="tech-misc-hologram_generator_brown-melee-icons" wrapper="prefixIcon" list={["melee"]} /> A creature generated in this manner can be directed to attack targets. The creature can make only one attack per round regardless of its appearance, attacking at the wielder's base attack bonus modified by the wielder's Intelligence score. On a successful hit, the <em>hologram</em> deals 2d6+6 points of force damage, regardless of the <em>hologram's</em> size.</Cell></Row></Block>
<ScrollContainer id="tech-misc-hologram_generator_brown--table-0"><table>
<thead>
<tr>
<th>Color</th>
<th>Price</th>
<th>Capacity</th>
<th>Range</th>
<th>Will</th>
</tr>
</thead>
<tbody><tr>
<td>Brown</td>
<td>500 gp</td>
<td>10</td>
<td>100 ft.</td>
<td>DC 11</td>
</tr>
<tr>
<td>Black</td>
<td>1,000 gp</td>
<td>20</td>
<td>200 ft.</td>
<td>DC 13</td>
</tr>
<tr>
<td>White</td>
<td>2,000 gp</td>
<td>30</td>
<td>300 ft.</td>
<td>DC 14</td>
</tr>
<tr>
<td>Gray</td>
<td>4,000 gp</td>
<td>40</td>
<td>400 ft.</td>
<td>DC 16</td>
</tr>
<tr>
<td>Green</td>
<td>30,000 gp</td>
<td>50</td>
<td>500 ft.</td>
<td>DC 17</td>
</tr>
<tr>
<td>Red</td>
<td>40,000 gp</td>
<td>60</td>
<td>600 ft.</td>
<td>DC 19</td>
</tr>
<tr>
<td>Blue</td>
<td>50,000 gp</td>
<td>70</td>
<td>700 ft.</td>
<td>DC 20</td>
</tr>
<tr>
<td>Orange</td>
<td>60,000 gp</td>
<td>80</td>
<td>800 ft.</td>
<td>DC 22</td>
</tr>
<tr>
<td>Prismatic</td>
<td>90,000 gp</td>
<td>90</td>
<td>900 ft.</td>
<td>DC 23</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>26 (brown), <strong className="hl">DC</strong> 27 (black), <strong className="hl">DC</strong> 28 (white), <strong className="hl">DC</strong> 29 (gray), <strong className="hl">DC</strong> 30 (green), <strong className="hl">DC</strong> 31 (red), <strong className="hl">DC</strong> 32 (blue), <strong className="hl">DC</strong> 33 (orange), <strong className="hl">DC</strong> 34 (prismatic)</>} v="v" p="250 gp (brown),500 gp (black), 1,000 gp (white), 2,000 gp (gray), 15,000 gp (green), 20,000 gp (red), 25,000 gp (blue), 30,000 gp (orange), 45,000 gp (prismatic)" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link> (<em>prismatic hologram generator</em> requires a graviton lab)</>} />
</>};
const _inertial_dampening_belt = {title: "Inertial dampening belt", jsx: <><h2 id="tech-misc-inertial_dampening_belt-inertial-dampening-belt">Inertial dampening belt</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 48</Link></p>
<Tabular format="techslot" p="10000" s="none" w="2" c="20" u="see text" />
<p><Icons id="tech-misc-inertial_dampening_belt-def-icons" wrapper="prefixIcon" list={["def"]} /> When activated, an <em>inertial dampening belt</em> anchors the wearer in place, protecting her against outside forces. This effect gives the wearer a +4 bonus to her combat maneuver defense against <Link to="/rule/bull_rush">bull rush</Link>, <Link to="/rule/reposition">reposition</Link>, and <Link to="/rule/trip">trip</Link> attempts, consuming 1 charge per minute. If the wearer falls from a height of greater than 10 feet, the <em>inertial dampening belt</em> automatically activates just prior to impact and reduces the falling damage by half, consuming 1 charge per die of falling damage. If the <em>belt</em> has insufficient charges to reduce the entire amount of damage, the damage is not reduced for the excess dice. Damage from landing on hazardous objects such as spikes is not reduced.</p>
<Tabular format="techcraft" c="28" p="5000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">graviton lab</Link></>} />
</>};
const _ion_tape = {title: "Ion tape", jsx: <><h2 id="tech-misc-ion_tape-ion-tape">Ion tape</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 48</Link></p>
<Tabular format="techslot" p="100" s="none" w="1" c="x" u="disposable" />
<p><em>Ion tape</em> is a ribbon of material tightly wound around a spindle. A roll of <em>ion tape</em> fits in the palm of a hand and comes in a wide range of colors. A single roll contains 50 feet of <em>tape.</em> A single strip of <em>tape</em> is easy to cut through or tear.</p>
<p><Icons id="tech-misc-ion_tape-info-icons" wrapper="prefixIcon" list={["info"]} /> When wrapped around an object, it has a weak adhesive that keeps it in place. When <em>ion tape</em> is exposed to an electrical charge of any power (including a jolt from a <Link to="/tech-misc/zipstick">zipstick</Link>), the <em>tape</em> bonds together into a single mass of plastic-like material, gaining <Link to="/rule/hardness">hardness</Link> 8 and 30 hit points. When used to bind a creature, a few strips of activated <em>ion tape</em> require a successful DC 28 Strength check to break. A second jolt from an electrical source causes the <em>tape</em> to revert to its weaker ribbon condition, at which point it can be torn free easily.</p>
<p>A strip of <em>ion tape</em> can hold about 5 pounds of weight normally, but when activated via a jolt, a single hardened strip can support up to 300 pounds of weight. The uses for <em>ion tape</em> are many - it can be used to construct basic objects (such as a ladder), patch holes, bind prisoners, and so on.</p>
<Tabular format="techcraft" c="14" p="50" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _jetpack = {title: "Jetpack", jsx: <><h2 id="tech-misc-jetpack-jetpack">Jetpack</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 48</Link></p>
<Tabular format="techslot" p="18000" s="shoulders" w="10" c="100" u="1 charge/round" />
<p>A jetpack consists of a pair of cylindrical tanks worn on a shoulder harness with a pair of motion-sensitive rings worn on the thumbs that are used as wireless thrust and attitude controls.</p>
<p><Icons id="tech-misc-jetpack-power-icons" wrapper="prefixIcon" list={["power"]} /> The jetpack can be activated as a <strong className="hl">swift action</strong> and grants a fly speed of 60 feet with poor maneuverability. If the wearer successfully hovers near ground level, she obscures visibility as though she had the <Link to="/feat/hover">Hover</Link> feat. The exhaust isn't hot or concentrated enough to be used as a weapon.</p>
<p><Icons id="tech-misc-jetpack-boost-icons" wrapper="prefixIcon" list={["boost"]} /> A jetpack can be operated in overdrive, giving the wearer a fly speed of 90 feet with clumsy maneuverability and consuming twice as many charges per round.</p>
<p>While it is normally possible to wear an item in the <Link to="/rule/shoulders_slot">shoulders slot</Link> as well as an item on the back, a jetpack's bulk precludes the wearer also using a <Link to="/eq-misc/backpack">backpack</Link>, <Link to="/magic-wondrous/handy_haversack">handy haversack</Link>, or other items worn on the back.</p>
<Tabular format="techcraft" c="26" p="9000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">military lab</Link></>} />
</>};
const _laser_sight = {title: "Laser sight", jsx: <><h2 id="tech-misc-laser_sight-laser-sight">Laser sight</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 48</Link></p>
<Tabular format="techslot" p="8000" s="none" w="1" c="10" u="1 charge/hour" />
<p><Icons id="tech-misc-laser_sight-boost-icons" wrapper="prefixIcon" list={["boost"]} /> This small, cylindrical device can be attached to the barrel of any firearm. When activated, it emits a low-power laser beam that paints a small red dot on the target. This effect grants the user a +1 circumstance bonus on all attack rolls made with that weapon. Further, a laser sight reduces the penalty for firing into melee by 2.</p>
<Tabular format="techcraft" c="24" p="4000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _lighter = {title: "Lighter", jsx: <><h2 id="tech-misc-lighter-lighter">Lighter</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 49</Link></p>
<Tabular format="techslot" p="10" s="none" w="x" c="10" u="1 charge" />
<p>This small handheld tool creates a tiny open flame when activated. Once triggered, a lighter's flame (which gives illumination as a <Link to="/eq-misc/candle">candle</Link>) continues to burn as long as the lighter's trigger is depressed, consuming energy at the rate of 1 charge per hour. The flame can be used to light larger items on fire, but is not large enough to cause significant damage on its own.</p>
<Tabular format="techcraft" c="11" p="5" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _magboots = {title: "Magboots", jsx: <><h2 id="tech-misc-magboots-magboots">Magboots</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 49</Link></p>
<Tabular format="techslot" p="5000" s="feet" w="6" c="10" u="1 charge/hour" />
<p><Icons id="tech-misc-magboots-boost-icons" wrapper="prefixIcon" list={["boost"]} /> These clunky-looking boots have powerful electromagnets built into their soles that activate and deactivate automatically as the wearer flexes her foot, allowing her to walk on a metal surface with relative ease in zero gravity. They grant a +10 circumstance bonus on all <Link to="/skill/climb">Climb</Link> checks made while scaling metal surfaces.</p>
<Tabular format="techcraft" c="20" p="2500" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">graviton lab</Link></>} />
</>};
const _motion_tracker = {title: "Motion tracker", jsx: <><h2 id="tech-misc-motion_tracker-motion-tracker">Motion tracker</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 49</Link></p>
<Tabular format="techslot" p="10000" s="none" w="2" c="20" u="1 charge" />
<p>This handheld device has a circular screen and several swiveling, dish-shaped objects on flexible stalks that writhe about like short snakes.</p>
<p><Icons id="tech-misc-motion_tracker-info-boost-icons" wrapper="prefixIcon" list={["info","boost"]} /> The device monitors and interprets motion in a 30-foot radius, but must be deployed in a sweeping motion to function - this is a <strong className="hl">move action</strong> that consumes a charge. When used, the device grants a +10 circumstance bonus on <Link to="/skill/perception">Perception</Link> checks against moving objects within 30 feet that are size Tiny or larger.</p>
<Tabular format="techcraft" c="25" p="5000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _quantum_box = {title: "Quantum box", jsx: <><h2 id="tech-misc-quantum_box-quantum-box">Quantum box</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 51</Link></p>
<Tabular format="techslot" p="40000" s="none" w="2" c="10" u="10 charges" />
<p><Icons id="tech-misc-quantum_box-power-info-icons" wrapper="prefixIcon" list={["power","info"]} /> This silvery box holds up to 1 cubic foot of items or material. <em>Quantum boxes</em> always exist as a pair. When activated as a <strong className="hl">standard action</strong>, a <em>quantum box</em> connects to its mate, at which point they trade contents. A <em>quantum box</em> must be activated again to switch the contents back. Effects that prevent dimensional travel block activation of a <em>quantum box,</em> but items that block <Link to="/misc/signal">signals</Link> do not. This effect works only if both <em>quantum boxes</em> are located on the same plane.</p>
<Tabular format="techcraft" c="32" p="20000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">graviton lab</Link></>} />
</>};
const _radiation_detector = {title: "Radiation detector", jsx: <><h2 id="tech-misc-radiation_detector-radiation-detector">Radiation detector</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 51</Link></p>
<Tabular format="techslot" p="2000" s="none" w="3" c="10" u="1 charge/hour" />
<p><Icons id="tech-misc-radiation_detector-info-aura-icons" wrapper="prefixIcon" list={["info","aura"]} /> This device measures <Link to="/rule/radiation">radiation</Link> levels in a 120-foot-radius circle, as the <Link to="/spell/detect_radiation">detect radiation</Link> spell. When activated, the device makes a soft clicking sound that changes in volume and frequency according to the radiation level encountered. A small screen on the top of the handheld device indicates the approximate source and strength of radiation in these areas, with red areas indicating severe radiation, yellow high radiation, green medium radiation, and blue low radiation. Areas with less radiation don't register on the device's screen.</p>
<Tabular format="techcraft" c="27" p="1000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _robojack = {title: "Robojack", jsx: <><h2 id="tech-misc-robojack-robojack">Robojack</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 51</Link></p>
<Tabular format="techslot" p="30000" s="none" w="3" c="10" u="1 charge" />
<p>A <em>robojack</em> is a strange, rod-like device that can be used to usurp control of an otherwise functional robot.</p>
<p><Icons id="tech-misc-robojack-zap-icons" wrapper="prefixIcon" list={["zap"]} /> In order to gain control of a robot, the wielder must first make a ranged touch attack against a target robot within a range of 60 feet. If the attack is successful, the robot must succeed at a DC 14 Will saving throw to prevent the <em>robojack</em> from linking to the robot's command processor.</p>
<p><Icons id="tech-misc-robojack-power-icons" wrapper="prefixIcon" list={["power"]} /> On a subsequent turn after a link is established, the wielder can issue a command to the robot as a <strong className="hl">standard action</strong> - each attempt to do so consumes 1 charge from the <em>robojack,</em> and the robot gets a new DC 14 Will saving throw to resist following each command. The wielder must be within 60 feet of the robot and must issue the command in a language understood by the robot. The types of commands he can issue are similar to those allowed by a <Link to="/spell/suggestion">suggestion</Link> spell - once a command is successfully issued, the robot does its best to carry out the orders over the course of the next hour. This does not drain further charges from the <em>robojack.</em></p>
<Tabular format="techcraft" c="29" p="15000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">military lab</Link></>} />
</>};
const _signal_booster = {title: "Signal booster", jsx: <><h2 id="tech-misc-signal_booster-signal-booster">Signal booster</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 51</Link></p>
<Tabular format="techslot" p="9000" s="none" w="7" c="10" u="1 charge/hour" />
<p>This spherical object is the size of a human head. When it's activated, several panels on its surface fold back and extend dozens of arms tipped with cup-shaped flashing lights.</p>
<p><Icons id="tech-misc-signal_booster-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Once activated, a <em>signal booster</em> amplifies the strength of any <Link to="/misc/signal">signal</Link>-based technology effect within 600 feet, doubling the effective range of the signal. For example, a <Link to="/tech-misc/commset">commset</Link> normally has a range of 1 mile, but in the area of effect of a <em>signal booster,</em> this range increases to 2 miles.</p>
<Tabular format="techcraft" c="24" p="4500" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _signal_jammer = {title: "Signal jammer", jsx: <><h2 id="tech-misc-signal_jammer-signal-jammer">Signal jammer</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 52</Link></p>
<Tabular format="techslot" p="10000" s="none" w="8" c="24" u="1 charge/hour" />
<p><Icons id="tech-misc-signal_jammer-lower-aura-icons" wrapper="prefixIcon" list={["lower","aura"]} /> This small device emits a low, hissing sound when activated. While active, a white noise generator creates a 60-foot-radius <Link to="/misc/spread">spread</Link> in which all <Link to="/misc/signal">signals</Link> are completely blocked.</p>
<Tabular format="techcraft" c="26" p="5000" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _tracker_chip = {title: "Tracker chip", jsx: <><h2 id="tech-misc-tracker_chip-tracker-chip">Tracker chip</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 52</Link></p>
<Tabular format="techslot" p="500" s="none" w="x" c="x" u="x" />
<p><Icons id="tech-misc-tracker_chip-info-icons" wrapper="prefixIcon" list={["info"]} /> A <em>tracker chip</em> appears to be a bit of metal the size of a small fingernail. Before a <em>tracker chip</em> activates, it must be implanted in a living creature just under the skin. This procedure takes 1 minute to perform. As part of the installation process, the installer attempts a <Link to="/skill/heal">Heal</Link> check, the result of which is the DC of noticing the implant. Once a <em>chip</em> is implanted, its ingenious bioelectric circuits are powered by nerve impulses in the implanted creature's body.</p>
<p><Icons id="tech-misc-tracker_chip-warning-icons" wrapper="prefixIcon" list={["warning"]} /> Noticing an implanted <em>tracker chip</em> requires a <strong className="hl">full-round action</strong> to search the target creature and a successful <Link to="/skill/perception">Perception</Link> check equal to 10 + the result of the Heal check used to implant the <em>chip.</em> Extracting an installed <em>tracker chip</em> is a <strong className="hl">standard action</strong> that requires a slashing weapon or tool and deals 1 point of damage. Once installed, the <em>tracker chip</em> emits a signal that can be detected by any <Link to="/tech-misc/chipfinder_brown">chipfinder</Link> in range. If removed from a body or its host dies, an activated <em>tracker chip</em> retains enough of a charge to continue to be detected by a <em>chipfinder</em> for 1 week.</p>
<Tabular format="techcraft" c="26" p="250" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _zipstick = {title: "Zipstick", jsx: <><h2 id="tech-misc-zipstick-zipstick">Zipstick</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 53</Link></p>
<Tabular format="techslot" p="20" s="none" w="1" c="10" u="1 charge" />
<p><Icons id="tech-misc-zipstick-touch-info-icons" wrapper="prefixIcon" list={["touch","info"]} /> A <em>zipstick</em> is a small pen-like device used to administer a small jolt of electricity. This jolt is enough to cause 1 point of nonlethal damage with a successful touch attack. A <em>zipstick</em> is used most often to activate or deactivate items that function on ion-bonding technology, such as <Link to="/tech-misc/ion_tape">ion tape</Link>.</p>
<Tabular format="techcraft" c="18" p="10" r={<><Link to="/feat/craft_technological_item">Craft Technological Item</Link>, <Link to="/rule/crafting_laboratories">production lab</Link></>} />
</>};
const _access_card_blue = {..._access_card_brown, title: "Access Card (blue)"};
const _access_card_black = {..._access_card_brown, title: "Access Card (black)"};
const _access_card_gray = {..._access_card_brown, title: "Access Card (gray)"};
const _access_card_green = {..._access_card_brown, title: "Access Card (green)"};
const _access_card_orange = {..._access_card_brown, title: "Access Card (orange)"};
const _access_card_prismatic = {..._access_card_brown, title: "Access Card (prismatic)"};
const _access_card_red = {..._access_card_brown, title: "Access Card (red)"};
const _access_card_white = {..._access_card_brown, title: "Access Card (white)"};
const _e_pick = {..._e_pick_brown, title: "E-pick"};
const _e_pick_blue = {..._e_pick_brown, title: "E-pick (blue)"};
const _e_pick_black = {..._e_pick_brown, title: "E-pick (black)"};
const _e_pick_gray = {..._e_pick_brown, title: "E-pick (gray)"};
const _e_pick_green = {..._e_pick_brown, title: "E-pick (green)"};
const _e_pick_orange = {..._e_pick_brown, title: "E-pick (orange)"};
const _e_pick_prismatic = {..._e_pick_brown, title: "E-pick (prismatic)"};
const _e_pick_red = {..._e_pick_brown, title: "E-pick (red)"};
const _e_pick_white = {..._e_pick_brown, title: "E-pick (white)"};
const _lock_coder_blue = {..._lock_coder_brown, title: "Lock Coder (blue)"};
const _lock_coder_black = {..._lock_coder_brown, title: "Lock Coder (black)"};
const _lock_coder_gray = {..._lock_coder_brown, title: "Lock Coder (gray)"};
const _lock_coder_green = {..._lock_coder_brown, title: "Lock Coder (green)"};
const _lock_coder_orange = {..._lock_coder_brown, title: "Lock Coder (orange)"};
const _lock_coder_prismatic = {..._lock_coder_brown, title: "Lock Coder (prismatic)"};
const _lock_coder_red = {..._lock_coder_brown, title: "Lock Coder (red)"};
const _lock_coder_white = {..._lock_coder_brown, title: "Lock Coder (white)"};
const _silverdisk = {..._battery, title: "Silverdisk"};
const _cortex_gun_mark_ii = {..._cortex_gun_mark_i, title: "Cortex Gun (mark II)"};
const _cortex_gun_mark_iii = {..._cortex_gun_mark_i, title: "Cortex Gun (mark III)"};
const _cortex_gun_mark_iv = {..._cortex_gun_mark_i, title: "Cortex Gun (mark IV)"};
const _cortex_gun_mark_v = {..._cortex_gun_mark_i, title: "Cortex Gun (mark V)"};
const _nanite_hypogun_blue = {..._nanite_hypogun_brown, title: "Nanite Hypogun (blue)"};
const _nanite_hypogun_black = {..._nanite_hypogun_brown, title: "Nanite Hypogun (black)"};
const _nanite_hypogun_gray = {..._nanite_hypogun_brown, title: "Nanite Hypogun (gray)"};
const _nanite_hypogun_green = {..._nanite_hypogun_brown, title: "Nanite Hypogun (green)"};
const _nanite_hypogun_orange = {..._nanite_hypogun_brown, title: "Nanite Hypogun (orange)"};
const _nanite_hypogun_prismatic = {..._nanite_hypogun_brown, title: "Nanite Hypogun (prismatic)"};
const _nanite_hypogun_red = {..._nanite_hypogun_brown, title: "Nanite Hypogun (red)"};
const _nanite_hypogun_white = {..._nanite_hypogun_brown, title: "Nanite Hypogun (white)"};
const _skillchip_mark_ii = {..._skillchip_mark_i, title: "Skillchip (mark II)"};
const _skillchip_mark_iii = {..._skillchip_mark_i, title: "Skillchip (mark III)"};
const _skillchip_mark_iv = {..._skillchip_mark_i, title: "Skillchip (mark IV)"};
const _skillchip_mark_v = {..._skillchip_mark_i, title: "Skillchip (mark V)"};
const _veemod_blue = {..._veemod_brown, title: "Veemod (blue)"};
const _veemod_black = {..._veemod_brown, title: "Veemod (black)"};
const _veemod_gray = {..._veemod_brown, title: "Veemod (gray)"};
const _veemod_green = {..._veemod_brown, title: "Veemod (green)"};
const _veemod_orange = {..._veemod_brown, title: "Veemod (orange)"};
const _veemod_prismatic = {..._veemod_brown, title: "Veemod (prismatic)"};
const _veemod_red = {..._veemod_brown, title: "Veemod (red)"};
const _veemod_white = {..._veemod_brown, title: "Veemod (white)"};
const _chipfinder_blue = {..._chipfinder_brown, title: "Chipfinder (blue)"};
const _chipfinder_black = {..._chipfinder_brown, title: "Chipfinder (black)"};
const _chipfinder_gray = {..._chipfinder_brown, title: "Chipfinder (gray)"};
const _chipfinder_green = {..._chipfinder_brown, title: "Chipfinder (green)"};
const _chipfinder_orange = {..._chipfinder_brown, title: "Chipfinder (orange)"};
const _chipfinder_prismatic = {..._chipfinder_brown, title: "Chipfinder (prismatic)"};
const _chipfinder_red = {..._chipfinder_brown, title: "Chipfinder (red)"};
const _chipfinder_white = {..._chipfinder_brown, title: "Chipfinder (white)"};
const _force_field_brown = {..._force_field, title: "Force Field (brown)"};
const _force_field_blue = {..._force_field, title: "Force Field (blue)"};
const _force_field_black = {..._force_field, title: "Force Field (black)"};
const _force_field_gray = {..._force_field, title: "Force Field (gray)"};
const _force_field_green = {..._force_field, title: "Force Field (green)"};
const _force_field_orange = {..._force_field, title: "Force Field (orange)"};
const _force_field_prismatic = {..._force_field, title: "Force Field (prismatic)"};
const _force_field_red = {..._force_field, title: "Force Field (red)"};
const _force_field_white = {..._force_field, title: "Force Field (white)"};
const _hologram_generator_blue = {..._hologram_generator_brown, title: "Hologram Generator (blue)"};
const _hologram_generator_black = {..._hologram_generator_brown, title: "Hologram Generator (black)"};
const _hologram_generator_gray = {..._hologram_generator_brown, title: "Hologram Generator (gray)"};
const _hologram_generator_green = {..._hologram_generator_brown, title: "Hologram Generator (green)"};
const _hologram_generator_orange = {..._hologram_generator_brown, title: "Hologram Generator (orange)"};
const _hologram_generator_prismatic = {..._hologram_generator_brown, title: "Hologram Generator (prismatic)"};
const _hologram_generator_red = {..._hologram_generator_brown, title: "Hologram Generator (red)"};
const _hologram_generator_white = {..._hologram_generator_brown, title: "Hologram Generator (white)"};
export default {not_found:_not_found,access_card_brown:_access_card_brown,e_pick_brown:_e_pick_brown,lock_coder_brown:_lock_coder_brown,battery:_battery,power_cable:_power_cable,power_receiver:_power_receiver,cylex:_cylex,detonator:_detonator,chemalyzer:_chemalyzer,clonepod:_clonepod,cortex_gun_mark_i:_cortex_gun_mark_i,envoys_mouthpiece:_envoys_mouthpiece,filter_mask:_filter_mask,goo_tube:_goo_tube,medlance:_medlance,mindmelder:_mindmelder,nanite_canister:_nanite_canister,nanite_hypogun_brown:_nanite_hypogun_brown,neurocam:_neurocam,nutrient_training_node:_nutrient_training_node,proximity_helmet:_proximity_helmet,skillchip_mark_i:_skillchip_mark_i,trauma_pack:_trauma_pack,trauma_pack_plus:_trauma_pack_plus,veemod_brown:_veemod_brown,veemod_goggles:_veemod_goggles,camera:_camera,chipfinder_brown:_chipfinder_brown,commset:_commset,emergency_beacon:_emergency_beacon,emergency_raft:_emergency_raft,emergency_shelter:_emergency_shelter,fire_extinguisher:_fire_extinguisher,flashlight:_flashlight,force_field:_force_field,gravity_clip:_gravity_clip,grip_of_death:_grip_of_death,grippers:_grippers,hologram_generator_brown:_hologram_generator_brown,inertial_dampening_belt:_inertial_dampening_belt,ion_tape:_ion_tape,jetpack:_jetpack,laser_sight:_laser_sight,lighter:_lighter,magboots:_magboots,motion_tracker:_motion_tracker,quantum_box:_quantum_box,radiation_detector:_radiation_detector,robojack:_robojack,signal_booster:_signal_booster,signal_jammer:_signal_jammer,tracker_chip:_tracker_chip,zipstick:_zipstick,access_card_blue:_access_card_blue,access_card_black:_access_card_black,access_card_gray:_access_card_gray,access_card_green:_access_card_green,access_card_orange:_access_card_orange,access_card_prismatic:_access_card_prismatic,access_card_red:_access_card_red,access_card_white:_access_card_white,e_pick:_e_pick,e_pick_blue:_e_pick_blue,e_pick_black:_e_pick_black,e_pick_gray:_e_pick_gray,e_pick_green:_e_pick_green,e_pick_orange:_e_pick_orange,e_pick_prismatic:_e_pick_prismatic,e_pick_red:_e_pick_red,e_pick_white:_e_pick_white,lock_coder_blue:_lock_coder_blue,lock_coder_black:_lock_coder_black,lock_coder_gray:_lock_coder_gray,lock_coder_green:_lock_coder_green,lock_coder_orange:_lock_coder_orange,lock_coder_prismatic:_lock_coder_prismatic,lock_coder_red:_lock_coder_red,lock_coder_white:_lock_coder_white,silverdisk:_silverdisk,cortex_gun_mark_ii:_cortex_gun_mark_ii,cortex_gun_mark_iii:_cortex_gun_mark_iii,cortex_gun_mark_iv:_cortex_gun_mark_iv,cortex_gun_mark_v:_cortex_gun_mark_v,nanite_hypogun_blue:_nanite_hypogun_blue,nanite_hypogun_black:_nanite_hypogun_black,nanite_hypogun_gray:_nanite_hypogun_gray,nanite_hypogun_green:_nanite_hypogun_green,nanite_hypogun_orange:_nanite_hypogun_orange,nanite_hypogun_prismatic:_nanite_hypogun_prismatic,nanite_hypogun_red:_nanite_hypogun_red,nanite_hypogun_white:_nanite_hypogun_white,skillchip_mark_ii:_skillchip_mark_ii,skillchip_mark_iii:_skillchip_mark_iii,skillchip_mark_iv:_skillchip_mark_iv,skillchip_mark_v:_skillchip_mark_v,veemod_blue:_veemod_blue,veemod_black:_veemod_black,veemod_gray:_veemod_gray,veemod_green:_veemod_green,veemod_orange:_veemod_orange,veemod_prismatic:_veemod_prismatic,veemod_red:_veemod_red,veemod_white:_veemod_white,chipfinder_blue:_chipfinder_blue,chipfinder_black:_chipfinder_black,chipfinder_gray:_chipfinder_gray,chipfinder_green:_chipfinder_green,chipfinder_orange:_chipfinder_orange,chipfinder_prismatic:_chipfinder_prismatic,chipfinder_red:_chipfinder_red,chipfinder_white:_chipfinder_white,force_field_brown:_force_field_brown,force_field_blue:_force_field_blue,force_field_black:_force_field_black,force_field_gray:_force_field_gray,force_field_green:_force_field_green,force_field_orange:_force_field_orange,force_field_prismatic:_force_field_prismatic,force_field_red:_force_field_red,force_field_white:_force_field_white,hologram_generator_blue:_hologram_generator_blue,hologram_generator_black:_hologram_generator_black,hologram_generator_gray:_hologram_generator_gray,hologram_generator_green:_hologram_generator_green,hologram_generator_orange:_hologram_generator_orange,hologram_generator_prismatic:_hologram_generator_prismatic,hologram_generator_red:_hologram_generator_red,hologram_generator_white:_hologram_generator_white}