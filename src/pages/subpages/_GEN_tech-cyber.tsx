import Link from '../../components/Link';
import ScrollContainer from '../../components/ScrollContainer';
import Tabular from '../../components/Tabular';
import Icons from '../../components/Icons';
const _not_found = {title: "Unknown", jsx: <><h2 id="tech-cyber-not_found-error">Error</h2>
<p>Unable to find the requested cybertech.</p>
</>};
const _cybernetic_legs = {title: "Cybernetic Legs", jsx: <><h2 id="tech-cyber-cybernetic_legs-cybernetic-legs">Cybernetic Legs</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 37</Link></p>
<Tabular format="techslot" p="8500" s="legs" w="12" i="28" m="4" />
<p>A cybernetic leg completely replaces a normal leg, from the hip to the foot. It can take the place of a leg lost to a severing wound. The leg is fully functional and no different in appearance from a regular leg, although <Link to="/tech-cyber/cyberart">cyberart</Link> can be added to the leg at no additional cost.</p>
<p><Icons id="tech-cyber-cybernetic_legs-info-boost-def-icons" wrapper="prefixIcon" list={["info","boost","def"]} /> A cybernetic leg does not increase a user's Strength score. If both legs are replaced, they increase the user's base land speed by 10 feet and grant a +5 bonus to CMD against <Link to="/rule/trip">trip</Link> attempts and a +5 circumstance bonus on <Link to="/skill/acrobatics">Acrobatics</Link> checks.</p>
<p>The listed price, implantation, and install DC are for having two legs installed. A single cybernetic leg costs half the price and half the listed implantation value, but no significant bonus is granted to a creature with only one cybernetic leg. Both legs (or all legs, in the case of multilegged creatures) must be replaced for the above benefits to take effect.</p>
<Tabular format="techcraft" c="25" p="4250" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _cranial_bomb = {title: "Cranial Bomb", jsx: <><h2 id="tech-cyber-cranial_bomb-cranial-bomb">Cranial Bomb</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 35</Link></p>
<Tabular format="techslot" p="4500" s="head" w="0.5" i="25" m="1" />
<p>A <em>cranial bomb</em> is a bomb implanted at the base of the skull that explodes when remotely activated by a <Link to="/tech-misc/detonator">detonator's</Link> signal. Though normally implanted, a <em>cranial bomb</em> can also be detonated outside of a body.</p>
<p><Icons id="tech-cyber-cranial_bomb-warning-icons" wrapper="prefixIcon" list={["warning"]} /> If detonated while implanted, it deals 2d6 points of bludgeoning damage and 2d6 points of fire damage, and the recipient must succeed at a Fortitude saving throw (DC = 10 + the damage dealt) or be instantly slain. Creatures killed in this manner cannot be revived by <Link to="/spell/breath_of_life">breath of life</Link> or <Link to="/spell/raise_dead">raise dead</Link>.</p>
<p><Icons id="tech-cyber-cranial_bomb-boom-icons" wrapper="prefixIcon" list={["boom"]} /> If detonated outside a body, the bomb instead creates a small explosion, dealing the damage detailed above in a 5-foot-radius <Link to="/misc/burst">burst</Link> (Reflex DC 13 half).</p>
<Tabular format="techcraft" c="20" p="2250" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _cybernetic_eyes = {title: "Cybernetic Eyes", jsx: <><h2 id="tech-cyber-cybernetic_eyes-cybernetic-eyes">Cybernetic Eyes</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 37</Link></p>
<Tabular format="techslot" p="4000" s="eyes" w="1" i="28" m="1" />
<p>A cybernetic eye can be enhanced by <Link to="/tech-cyber/cyberart">cyberart</Link> for no additional cost, giving it an unusual color or pattern.</p>
<p><Icons id="tech-cyber-cybernetic_eyes-boost-def-icons" wrapper="prefixIcon" list={["boost","def"]} /> When a pair of eyes is installed, the user gains a +2 circumstance bonus on <Link to="/skill/perception">Perception</Link> checks and a +4 resistance bonus on saving throws against <Link to="/misc/blindness">blindness</Link> or visual effects. The bonus on Perception checks stacks with circumstance bonuses on Perception checks from other cybernetic sources.</p>
<p><Icons id="tech-cyber-cybernetic_eyes-info-icons" wrapper="prefixIcon" list={["info"]} /> A pair of cybernetic eyes can be further enhanced by one <Link to="/tech-misc/veemod_brown">veemod</Link> at a price equal to twice the veemod's normal price.</p>
<p><Icons id="tech-cyber-cybernetic_eyes-info-icons" wrapper="prefixIcon" list={["info"]} /> The listed price, implantation value, and install DC are for having two eyes installed. A single cybernetic eye costs half the price and half the listed implantation value, but a creature must replace all of its eyes to receive the benefits above.</p>
<Tabular format="techcraft" c="28" p="2000" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _optical_turrets = {title: "Optical Turrets", jsx: <><h2 id="tech-cyber-optical_turrets-optical-turrets">Optical Turrets</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_88_valley_of_the_brain_collectors">Pathfinder #88: Valley of the Brain Collectors pg. 75</Link></p>
<Tabular format="techslot" p="6000" s="eyes" w="x" i="30" m="2" />
<p><Icons id="tech-cyber-optical_turrets-def-icons" wrapper="prefixIcon" list={["def"]} /> These cybernetic implants replace the recipient's eyes with turrets containing multiple lenses, such as one finds on an optical microscope. In addition to providing normal vision, the implants can rapidly adjust to varying light levels, making the wearer immune to both the <Link to="/misc/blinded">blinded</Link> and <Link to="/misc/dazzled">dazzled</Link> conditions.</p>
<p><Icons id="tech-cyber-optical_turrets-info-icons" wrapper="prefixIcon" list={["info"]} /> If the wearer is willing or helpless, additional lenses can be added (or removed) from the <em>optical turrets</em> with 1 minute's work. Each of the three turrets can hold one <Link to="/rule/eyes_slot">eyes slot</Link> magic item. These lenses do not count against the wearer's limit of one eyes slot item, but only one function can be active at a time. The wearer can change which of the installed lenses is active (or deactivate them all) as a <strong className="hl">swift action</strong>.</p>
<Tabular format="techcraft" c="30" p="3000" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _cybernetic_ears = {title: "Cybernetic Ears", jsx: <><h2 id="tech-cyber-cybernetic_ears-cybernetic-ears">Cybernetic Ears</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 37</Link></p>
<Tabular format="techslot" p="4000" s="ears" w="1" i="28" m="1" />
<p>A cybernetic ear can be enhanced by <Link to="/tech-cyber/cyberart">cyberart</Link> at no additional cost, giving it an unusual color or shape.</p>
<p><Icons id="tech-cyber-cybernetic_ears-boost-def-icons" wrapper="prefixIcon" list={["boost","def"]} /> When a pair of ears is installed, the user gains a +2 circumstance bonus on <Link to="/skill/perception">Perception</Link> checks. This bonus stacks with circumstance bonuses on Perception checks from other cybernetic senses. Cybernetic ears grant a +4 resistance bonus on all saving throws against sonic effects.</p>
<p>The listed price, implantation value, and install DC are for having both ears installed. A single cybernetic ear costs half the price and half the listed implantation value, but a creature must replace all of its ears to receive the benefits above.</p>
<Tabular format="techcraft" c="28" p="2000" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _skillslot = {title: "Skillslot", jsx: <><h2 id="tech-cyber-skillslot-skillslot">Skillslot</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 38</Link></p>
<Tabular format="techslot" p="2000" s="brain" w="1" i="30" m="1" />
<p>A <em>skillslot</em> is implanted into the target's brain, leaving a small port at the base of the skull. This port is covered with a flap of skin when not in use. Once installed, a <em>skillslot</em> has no effect until a <Link to="/tech-misc/skillchip_mark_i">skillchip</Link> is inserted into the port.</p>
<p><Icons id="tech-cyber-skillslot-info-icons" wrapper="prefixIcon" list={["info"]} /> An inserted <em>skillchip</em> enhances the user's ability in the skill encoded on the chip; the magnitude to which the skill is enhanced depends on the power of the <em>skillchip.</em> This does not grant ranks in the associated skill.</p>
<p><Icons id="tech-cyber-skillslot-warning-icons" wrapper="prefixIcon" list={["warning"]} /> It takes 10 minutes for a <em>skillchip</em> to adjust itself to a new <em>skillslot;</em> during this time, the user takes a -2 penalty on all skill checks as distracting sensations flood his mind. When a <em>skillchip</em> is removed, its benefits end immediately, but the wearer suffers no ill effects.</p>
<Tabular format="techcraft" c="28" p="1000" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _frenzychip = {title: "Frenzychip", jsx: <><h2 id="tech-cyber-frenzychip-frenzychip">Frenzychip</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 37</Link></p>
<Tabular format="techslot" p="36400" s="brain" w="x" i="32" m="1" />
<p>A <em>frenzychip</em> is installed into a creature's brain. Successful implantation leaves no trace of the operation. Once in place, a <em>frenzychip</em> patches directly in to the patient's motor skills and emotions.</p>
<p><Icons id="tech-cyber-frenzychip-boost-def-icons" wrapper="prefixIcon" list={["boost","def"]} /> As long as she's not <Link to="/misc/fatigued">fatigued</Link> or <Link to="/misc/exhausted">exhausted</Link>, the user of a <em>frenzychip</em> can activate it as a <strong className="hl">swift action</strong>. While active, it grants a +2 morale bonus to Strength and Dexterity, a +1 morale bonus on Reflex saving throws, and a -2 penalty on Will saving throws.</p>
<p><Icons id="tech-cyber-frenzychip-info-down-icons" wrapper="prefixIcon" list={["info","down"]} /> The user may use a <em>frenzychip</em> for up to 10 rounds per day, though the rounds need not be consecutive. Once the effects end, she becomes fatigued for twice as many rounds as she was under the <em>frenzychip's</em> effects.</p>
<Tabular format="techcraft" c="30" p="18200" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _dermal_plating_mark_i = {title: "Dermal Plating (mark I)", jsx: <><h2 id="tech-cyber-dermal_plating_mark_i-dermal-plating">Dermal Plating</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 37</Link></p>
<Tabular format="techslot" p="4,000-100,000 gp (see below)" v="v" s="body" w="5" i="24-32 (see below)" m="2-10 (see below)" />
<p><Icons id="tech-cyber-dermal_plating_mark_i-def-icons" wrapper="prefixIcon" list={["def"]} /> <em>Dermal plating</em> consists of sheets of highly resistant bioplastics anchored directly onto the patient's skin. These armored plates grant an enhancement bonus to natural armor; this bonus influences other elements of the <em>dermal plating,</em> as detailed below.</p>
<ScrollContainer id="tech-cyber-dermal_plating_mark_i--table-0"><table>
<thead>
<tr>
<th>Plating</th>
<th>En&shy;hance&shy;ment</th>
<th>Price</th>
<th>Im&shy;plan&shy;tation</th>
<th>Install</th>
</tr>
</thead>
<tbody><tr>
<td>Mark I</td>
<td>+1</td>
<td>4,000 gp</td>
<td>2</td>
<td>DC 24</td>
</tr>
<tr>
<td>Mark II</td>
<td>+2</td>
<td>16,000 gp</td>
<td>4</td>
<td>DC 26</td>
</tr>
<tr>
<td>Mark III</td>
<td>+3</td>
<td>36,000 gp</td>
<td>4</td>
<td>DC 28</td>
</tr>
<tr>
<td>Mark IV</td>
<td>+4</td>
<td>64,000 gp</td>
<td>8</td>
<td>DC 30</td>
</tr>
<tr>
<td>Mark V</td>
<td>+5</td>
<td>100,000 gp</td>
<td>10</td>
<td>DC 32</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>24 (Mark I), <strong className="hl">DC</strong> 25 (Mark II), <strong className="hl">DC</strong> 26 (Mark III), <strong className="hl">DC</strong> 27 (Mark IV), <strong className="hl">DC</strong> 28 (Mark V)</>} p="2,000 gp (Mark I), 8,000 gp (Mark II), 18,000 gp (Mark III), 32,000 gp (Mark IV), 50,000 gp (Mark V)" v="v" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _cyberfiber_muscles_mark_i = {title: "Cyberfiber Muscles (mark I)", jsx: <><h2 id="tech-cyber-cyberfiber_muscles_mark_i-cyberfiber-muscles">Cyberfiber Muscles</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 36</Link></p>
<Tabular format="techslot" s="body" v="v" p="8,000-72,000 gp (see below)" w="10" i="24-36 (see below)" m="2-8 (see below)" />
<p><em>Cyberfiber muscles</em> are powerful synthetic muscles that augment but do not replace existing muscle mass in a creature. Once installed, <em>cyberfiber muscles</em> grant an enhancement bonus to Strength. This enhancement bonus alters price, implantation value, install DCs, and Craft DCs as listed below.</p>
<ScrollContainer id="tech-cyber-cyberfiber_muscles_mark_i--table-0"><table>
<thead>
<tr>
<th>Cyber&shy;fiber</th>
<th>En&shy;hance&shy;ment</th>
<th>Price</th>
<th>Implan&shy;ta&shy;tion</th>
<th>Install</th>
</tr>
</thead>
<tbody><tr>
<td>Mark I</td>
<td>+2 Str</td>
<td>8,000 gp</td>
<td>2</td>
<td>DC 24</td>
</tr>
<tr>
<td>Mark II</td>
<td>+4 Str</td>
<td>32,000 gp</td>
<td>4</td>
<td>DC 28</td>
</tr>
<tr>
<td>Mark III</td>
<td>+6 Str</td>
<td>72,000 gp</td>
<td>8</td>
<td>DC 36</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>24 (Mark I), <strong className="hl">DC</strong> 28 (Mark II), <strong className="hl">DC</strong> 32 (Mark III)</>} p="4,000 gp (Mark I), 16,000 gp (Mark II), 36,000 gp (Mark III)" v="v" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _thoracic_nanite_chamber_mark_i = {title: "Thoracic Nanite Chamber (mark I)", jsx: <><h2 id="tech-cyber-thoracic_nanite_chamber_mark_i-thoracic-nanite-chamber">Thoracic Nanite Chamber</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 38</Link></p>
<Tabular format="techslot" p="8,000-72,000 gp (see below)" v="v" s="body" w="5" i="24-36 (see below)" m="2-8 (see below)" />
<p>A thoracic nanite chamber augments the vital organs within a creature's chest, particularly its heart, lungs, and pulmonary system.</p>
<p><Icons id="tech-cyber-thoracic_nanite_chamber_mark_i-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Once installed, a thoracic nanite chamber grants an enhancement bonus to Constitution. This enhancement bonus alters the implant's price, implantation value, install DCs, and Craft DCs as listed below.</p>
<ScrollContainer id="tech-cyber-thoracic_nanite_chamber_mark_i--table-0"><table>
<thead>
<tr>
<th>Chamber</th>
<th>En&shy;hance&shy;ment</th>
<th>Price</th>
<th>Im&shy;plan&shy;ta&shy;tion</th>
<th>Install</th>
</tr>
</thead>
<tbody><tr>
<td>Mark I</td>
<td>+2 Con</td>
<td>8,000 gp</td>
<td>2</td>
<td>DC 24</td>
</tr>
<tr>
<td>Mark II</td>
<td>+4 Con</td>
<td>32,000 gp</td>
<td>4</td>
<td>DC 28</td>
</tr>
<tr>
<td>Mark III</td>
<td>+6 Con</td>
<td>72,000 gp</td>
<td>8</td>
<td>DC 36</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>24 (Mark I), <strong className="hl">DC</strong> 28 (Mark II), <strong className="hl">DC</strong> 32 (Mark III)</>} p="4,000 gp (Mark I), 16,000 gp (Mark II), 36,000 gp (Mark III)" v="v" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _wirejack_tendons_mark_i = {title: "Wirejack Tendons (mark I)", jsx: <><h2 id="tech-cyber-wirejack_tendons_mark_i-wirejack-tendons">Wirejack Tendons</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 38</Link></p>
<Tabular format="techslot" p="8,000-72,000 gp (see below)" v="v" s="body" w="10" i="24-36 (see below)" m="2-8 (see below)" />
<p><em>Wirejack tendons</em> not only strengthen and enhance existing reflexes, but also enhance the transmission of nerve impulses to surrounding musculature.</p>
<p><Icons id="tech-cyber-wirejack_tendons_mark_i-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Once installed, <em>wirejack tendons</em> grant an enhancement bonus to Dexterity. This enhancement bonus alters the price, implantation values, install DCs, and Craft DCs of the implant as listed below.</p>
<ScrollContainer id="tech-cyber-wirejack_tendons_mark_i--table-0"><table>
<thead>
<tr>
<th>Wirejack</th>
<th>En&shy;hance&shy;ment</th>
<th>Price</th>
<th>Im&shy;plan&shy;ta&shy;tion</th>
<th>Install</th>
</tr>
</thead>
<tbody><tr>
<td>Mark I</td>
<td>+2 Dex</td>
<td>2</td>
<td>8,000 gp</td>
<td>DC 24</td>
</tr>
<tr>
<td>Mark II</td>
<td>+4 Dex</td>
<td>4</td>
<td>32,000 gp</td>
<td>DC 28</td>
</tr>
<tr>
<td>Mark III</td>
<td>+6 Dex</td>
<td>8</td>
<td>72,000 gp</td>
<td>DC 36</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>24 (Mark I), <strong className="hl">DC</strong> 28 (Mark II), <strong className="hl">DC</strong> 32 (Mark III)</>} p="4,000 gp (Mark I), 16,000 gp (Mark II), 36,000 gp (Mark III)" v="v" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _biofilter = {title: "Biofilter", jsx: <><h2 id="tech-cyber-biofilter-biofilter">Biofilter</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 35</Link></p>
<Tabular format="techslot" p="16000" s="body" w="2" i="25" m="3" />
<p><Icons id="tech-cyber-biofilter-def-roll-icons" wrapper="prefixIcon" list={["def","roll"]} /> A nanite matrix is installed in the kidneys and liver to help purge the body of toxins. A biofilter provides a +4 competence bonus on saving throws against disease and poison. In addition, when the user attempts such a saving throw, she rolls twice and takes the higher result.</p>
<Tabular format="techcraft" c="25" p="8000" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _cybernetic_arm = {title: "Cybernetic Arm", jsx: <><h2 id="tech-cyber-cybernetic_arm-cybernetic-arm">Cybernetic Arm</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 36</Link></p>
<Tabular format="techslot" p="4750" s="arm" w="9" i="28" m="2" />
<p>A cybernetic arm completely replaces a normal arm, from the shoulder to the hand. It can take the place of an arm lost to a severing wound. The arm is fully functional and no different in appearance from a regular arm, although <Link to="/tech-cyber/cyberart">cyberart</Link> can be added to the arm at no additional cost. A cybernetic arm does not increase a user's Strength score.</p>
<p><Icons id="tech-cyber-cybernetic_arm-boost-icons" wrapper="prefixIcon" list={["boost"]} /> If a creature has two cybernetic arms, it can <Link to="/rule/carrying_capacity">lift and carry</Link> double the normal maximum weight for that creature's Strength and size, and it gains a +5 circumstance bonus on <Link to="/skill/climb">Climb</Link> checks.</p>
<p><Icons id="tech-cyber-cybernetic_arm-def-icons" wrapper="prefixIcon" list={["def"]} /> A character who wields a one-handed or light weapon with a cybernetic arm gains a +5 bonus to CMD against <Link to="/rule/disarm">disarm</Link> attempts; two cybernetic arms do not increase this bonus, but do allow the bonus to apply to two-handed weapons.</p>
<Tabular format="techcraft" c="25" p="2375" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _implanted_weaponry = {title: "Implanted Weaponry", jsx: <><h2 id="tech-cyber-implanted_weaponry-implanted-weaponry">Implanted Weaponry</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 38</Link></p>
<Tabular format="techslot" p="10000" s="arm" w="1" i="26" m="2" />
<p><Icons id="tech-cyber-implanted_weaponry-melee-ranged-icons" wrapper="prefixIcon" list={["melee","ranged"]} /> A single light melee weapon or one-handed firearm can be implanted in an arm or cybernetic arm. Melee weapons extend or retract as a <strong className="hl">swift action</strong>. Ranged weapons fire through a port on the palm or back of the wrist. Either type of weapon has statistics identical to its normal form.</p>
<p><Icons id="tech-cyber-implanted_weaponry-down-icons" wrapper="prefixIcon" list={["down"]} /> Firearms reload through a breach in the arm, increasing the reloading time of the weapon to a <strong className="hl">full-round action</strong>, or doubling reloading times that already take a full round or longer.</p>
<p><Icons id="tech-cyber-implanted_weaponry-def-icons" wrapper="prefixIcon" list={["def"]} /> Implanted weapons are well concealed; detecting one requires a thorough search (<Link to="/skill/perception">Perception</Link> DC 25). Implanted weaponry can be damaged or destroyed by <Link to="/rule/sunder">sundering</Link>, but cannot be <Link to="/rule/disarm">disarmed</Link>.</p>
<p><Icons id="tech-cyber-implanted_weaponry-boost-info-icons" wrapper="prefixIcon" list={["boost","info"]} /> Weaponry installed in a cybernetic arm does not count against a creature's implantation limit. The cost, price, and weight of the weapon to be implanted are added to the cost, price, and weight listed in this stat block.</p>
<Tabular format="techcraft" c="25" p="5000" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link>, weapon to be implanted</>} />
</>};
const _cyberart = {title: "Cyberart", jsx: <><h2 id="tech-cyber-cyberart-cyberart">Cyberart</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 36</Link></p>
<Tabular format="techslot" p="100" s="none" w="1" i="20" m="0" />
<p>Cyberart is the least invasive of all cybertech. This implant is similar in appearance to a tattoo, except that it can glow softly if desired, providing illumination equal to that provided by a <Link to="/eq-misc/candle">candle</Link>. Some cyberart is animated, providing a short looping scene that replays over and over. Cyberart is installed in a body with a small metallic stylus that injects low-grade nanites into a body part; the quality of the art relies on the installer's <Link to="/skill/craft">Craft</Link> (painting or tattoo) check.</p>
<Tabular format="techcraft" c="20" p="50" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _implant_mesh = {title: "Implant Mesh", jsx: <><h2 id="tech-cyber-implant_mesh-implant-mesh">Implant Mesh</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_89_palace_of_fallen_stars">Pathfinder #89: Palace of Fallen Stars pg. 63</Link></p>
<Tabular format="techslot" p="5000" s="none" w="x" i="30" m="2" />
<p>An <em>implant mesh</em> is a cybernetic augmentation that enhanced other cybernetic implants, notably those that heighten their wearers' physical abilities.</p>
<p><Icons id="tech-cyber-implant_mesh-warning-icons" wrapper="prefixIcon" list={["warning"]} /> If used to enhance <Link to="/tech-cyber/cyberfiber_muscles_mark_i">cyberfiber muscles</Link>, a <Link to="/tech-cyber/thoracic_nanite_chamber_mark_i">thoracic nanite chamber</Link>, or <Link to="/tech-cyber/wirejack_tendons_mark_i">wirejack tendons</Link>, an <em>implant mesh</em> must be installed on that piece of cyberware before the item is implanted in a body. If the check to implant the <em>mesh</em> into the other cybernetic item fails, the <em>implant mesh</em> is destroyed.</p>
<p><Icons id="tech-cyber-implant_mesh-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Once a piece of cybertech has been augmented by an <em>implant mesh,</em> that cybertech implant no longer counts as taking up a body slot for the purposes of installing other cybernetic devices into that slot.</p>
<p><Icons id="tech-cyber-implant_mesh-down-icons" wrapper="prefixIcon" list={["down"]} /> Enhancing a cybernetic device with an <em>implant mesh</em> doesn't alter the device's install DC, but does increase its implantation value by 2. For example, a <Link to="/tech-cyber/thoracic_nanite_chamber_mark_ii">mark II thoracic nanite chamber</Link> enhanced with an <em>implant mesh</em> could be implanted in a creature that already has <em>cyberfiber muscles</em> or <Link to="/tech-cyber/dermal_plating_mark_i">dermal plating</Link>, but the augmented <em>thoracic nanite chamber's</em> implantation value increases to 6.</p>
<Tabular format="techcraft" c="34" p="2500" r={<><Link to="/feat/craft_cybernetics">Craft Cybernetics</Link>, <Link to="/rule/crafting_laboratories">cybernetics lab</Link></>} />
</>};
const _dermal_plating_mark_ii = {..._dermal_plating_mark_i, title: "Dermal Plating (mark II)"};
const _dermal_plating_mark_iii = {..._dermal_plating_mark_i, title: "Dermal Plating (mark III)"};
const _dermal_plating_mark_iv = {..._dermal_plating_mark_i, title: "Dermal Plating (mark IV)"};
const _dermal_plating_mark_v = {..._dermal_plating_mark_i, title: "Dermal Plating (mark V)"};
const _cyberfiber_muscles_mark_ii = {..._cyberfiber_muscles_mark_i, title: "Cyberfiber Muscles (mark II)"};
const _cyberfiber_muscles_mark_iii = {..._cyberfiber_muscles_mark_i, title: "Cyberfiber Muscles (mark III)"};
const _thoracic_nanite_chamber_mark_ii = {..._thoracic_nanite_chamber_mark_i, title: "Thoracic Nanite Chamber (mark II)"};
const _thoracic_nanite_chamber_mark_iii = {..._thoracic_nanite_chamber_mark_i, title: "Thoracic Nanite Chamber (mark III)"};
const _wirejack_tendons_mark_ii = {..._wirejack_tendons_mark_i, title: "Wirejack Tendons (mark II)"};
const _wirejack_tendons_mark_iii = {..._wirejack_tendons_mark_i, title: "Wirejack Tendons (mark III)"};
export default {not_found:_not_found,cybernetic_legs:_cybernetic_legs,cranial_bomb:_cranial_bomb,cybernetic_eyes:_cybernetic_eyes,optical_turrets:_optical_turrets,cybernetic_ears:_cybernetic_ears,skillslot:_skillslot,frenzychip:_frenzychip,dermal_plating_mark_i:_dermal_plating_mark_i,cyberfiber_muscles_mark_i:_cyberfiber_muscles_mark_i,thoracic_nanite_chamber_mark_i:_thoracic_nanite_chamber_mark_i,wirejack_tendons_mark_i:_wirejack_tendons_mark_i,biofilter:_biofilter,cybernetic_arm:_cybernetic_arm,implanted_weaponry:_implanted_weaponry,cyberart:_cyberart,implant_mesh:_implant_mesh,dermal_plating_mark_ii:_dermal_plating_mark_ii,dermal_plating_mark_iii:_dermal_plating_mark_iii,dermal_plating_mark_iv:_dermal_plating_mark_iv,dermal_plating_mark_v:_dermal_plating_mark_v,cyberfiber_muscles_mark_ii:_cyberfiber_muscles_mark_ii,cyberfiber_muscles_mark_iii:_cyberfiber_muscles_mark_iii,thoracic_nanite_chamber_mark_ii:_thoracic_nanite_chamber_mark_ii,thoracic_nanite_chamber_mark_iii:_thoracic_nanite_chamber_mark_iii,wirejack_tendons_mark_ii:_wirejack_tendons_mark_ii,wirejack_tendons_mark_iii:_wirejack_tendons_mark_iii}