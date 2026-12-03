import Link from '../../components/Link';
import ScrollContainer from '../../components/ScrollContainer';
import Tabular from '../../components/Tabular';
import Icons from '../../components/Icons';
const _not_found = {title: "Unknown", jsx: <><h2 id="tech-pharma-not_found-error">Error</h2>
<p>Unable to find the requested pharmaceutical.</p>
</>};
const _azonite_pellets = {title: "Azonite Pellets", jsx: <><h2 id="tech-pharma-azonite_pellets-azonite-pellets">Azonite Pellets</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_89_palace_of_fallen_stars">Pathfinder #89: Palace of Fallen Stars pg. 62</Link></p>
<Tabular format="techprice" p="100" />
<p>The crew of the <em>Divinity</em> did their best to avoid exposure to <Link to="/rule/radiation">radiation</Link>, but during a multi-year exploration of uncharted space, accidents will happen. <em>Azonite pellets</em> were the typical answer to radiation exposure - a less expensive alternative to <Link to="/tech-pharma/cureall">cureall</Link>.</p>
<p><Icons id="tech-pharma-azonite_pellets-def-icons" wrapper="prefixIcon" list={["def"]} /> An <em>azonite pellet</em> grants a +5 bonus on all saving throws against radiation for 1 hour. Taking multiple <em>pellets</em> resets the duration, but doesn't increase the bonus.</p>
<p><Icons id="tech-pharma-azonite_pellets-aid-icons" wrapper="prefixIcon" list={["aid"]} /> Taking 5 <em>pellets</em> at once instantly cures all <Link to="/rule/strength_damage">Strength damage</Link> caused by <Link to="/rule/radiation">radiation poisoning</Link>, but doesn't cure Strength damage caused by any other effect. <em>Azonite pellets</em> can't cure Constitution drain caused by radiation.</p>
<Tabular format="techcraft" c="22" p="50" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _baseline = {title: "Baseline", jsx: <><h2 id="tech-pharma-baseline-baseline">Baseline</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 33</Link></p>
<Tabular format="techprice" p="2250" />
<p>An injection of <em>baseline</em> floods the brain with neuroinhibitors that purge the mind of excess emotion.</p>
<p><Icons id="tech-pharma-baseline-def-icons" wrapper="prefixIcon" list={["def"]} /> <em>Baseline</em> has an onset time of 10 minutes. When it takes effect, <em>baseline</em> renders the recipient immune to insanity, mind-affecting effects, and morale bonuses for 1 hour, as well as suppressing (but not removing) any such active, ongoing effects. It can be resisted with a successful DC 14 Fortitude saving throw.</p>
<p><Icons id="tech-pharma-baseline-info-icons" wrapper="prefixIcon" list={["info"]} /> Once a creature has been affected by <em>baseline,</em> it cannot be affected by additional doses for 24 hours.</p>
<Tabular format="techcraft" c="26" p="1125" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _cardioamp = {title: "Cardioamp", jsx: <><h2 id="tech-pharma-cardioamp-cardioamp">Cardioamp</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 33</Link></p>
<Tabular format="techprice" p="4550" />
<p><Icons id="tech-pharma-cardioamp-aid-icons" wrapper="prefixIcon" list={["aid"]} /> This potent drug can revive a recently deceased victim. If administered to a corpse within 1 minute of death, the victim can immediately attempt a Fortitude saving throw (DC = 15 + 1 per round since death occurred) to be restored to life, automatically stabilizing at -1 hit point.</p>
<p><Icons id="tech-pharma-cardioamp-boost-icons" wrapper="prefixIcon" list={["boost"]} /> Multiple doses injected within this 1-minute period can grant the deceased additional attempts at revival; each additional dose grants a cumulative +2 bonus to the Fortitude saving throw.</p>
<p><Icons id="tech-pharma-cardioamp-down-info-icons" wrapper="prefixIcon" list={["down","info"]} /> As with most other effects that revive the dead, a creature restored to life in this manner gains 1 <Link to="/rule/negative_level">negative level</Link>. <em>Cardioamp</em> only works on bodies that are relatively intact. Bodies that have been dismembered, horribly burned, or otherwise mutilated (at the GM's discretion) cannot be revived by <em>cardioamp,</em> but bodies slain by death effects can be.</p>
<p><Icons id="tech-pharma-cardioamp-warning-icons" wrapper="prefixIcon" list={["warning"]} /> <em>Cardioamp</em> can be deadly if injected into a living creature. A living creature injected with <em>cardioamp</em> must succeed at a DC 16 Fortitude saving throw to resist taking 3d6 points of <Link to="/rule/constitution_damage">Constitution damage</Link> from a sudden heart attack. If the save is successful, the Constitution damage is negated but the victim becomes <Link to="/misc/sickened">sickened</Link> for 1d6 rounds. The effect when injected in a living creature is a poison effect.</p>
<Tabular format="techcraft" c="30" p="2275" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _cureall = {title: "Cureall", jsx: <><h2 id="tech-pharma-cureall-cureall">Cureall</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 33</Link></p>
<Tabular format="techprice" p="1400" />
<p><Icons id="tech-pharma-cureall-aid-icons" wrapper="prefixIcon" list={["aid"]} /> A dose of <em>cureall</em> allows the target to attempt an additional saving throw against a single disease or poison effect currently afflicting him. This additional saving throw counts for the total number of successful saves needed to recover from the disease or poison. If the target is suffering from multiple afflictions, a single dose of <em>cureall</em> works against only the effect with the highest save DC currently afflicting him.</p>
<p><Icons id="tech-pharma-cureall-aid-icons" wrapper="prefixIcon" list={["aid"]} /> <em>Cureall</em> also restores 1d4 points of ability damage or 1 point of <Link to="/rule/ability_drain">ability drain</Link> that has been inflicted by a disease or poison, even if the user doesn't succeed at the save. A dose cures any ability drain before curing ability damage. If the target is suffering from drain or damage to multiple ability scores, the <em>cureall</em> cures the score with the most damage or drain (or randomly selects one if multiple scores have equal drain or damage).</p>
<Tabular format="techcraft" c="25" p="700" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _hemochem_grade_i = {title: "Hemochem (grade I)", jsx: <><h2 id="tech-pharma-hemochem_grade_i-hemochem">Hemochem</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 34</Link>  </p>
<Tabular format="techprice" p="250 gp (Grade I), 500 gp (Grade II), 750 gp (Grade III), 1,000 gp (Grade IV), 1,250 gp (Grade V)" v="v" />
<p><Icons id="tech-pharma-hemochem_grade_i-aid-icons" wrapper="prefixIcon" list={["aid"]} /> <em>Hemochem</em> stops bleeding and promotes healing. A single dose of <em>hemochem</em> grants <Link to="/umr/fast_healing">fast healing</Link> for 1 minute. Multiple doses injected do not stack, but they do reset the duration of the fast healing back to 1 minute.</p>
<p>Five grades of <em>hemochem</em> exist; the fast healing granted by a dose depends on the pharmaceutical's grade, as detailed below.</p>
<ScrollContainer id="tech-pharma-hemochem_grade_i--table-0"><table>
<thead>
<tr>
<th>Grade</th>
<th>Fast Healing</th>
</tr>
</thead>
<tbody><tr>
<td>Grade I</td>
<td>1</td>
</tr>
<tr>
<td>Grade II</td>
<td>2</td>
</tr>
<tr>
<td>Grade III</td>
<td>3</td>
</tr>
<tr>
<td>Grade IV</td>
<td>4</td>
</tr>
<tr>
<td>Grade V</td>
<td>5</td>
</tr>
</tbody></table></ScrollContainer>
<Tabular format="techcraft" c={<>23 (Grade I), <strong className="hl">DC</strong> 24 (Grade II), <strong className="hl">DC</strong> 25 (Grade III), <strong className="hl">DC</strong> 26 (Grade IV), <strong className="hl">DC</strong> 27 (Grade V)</>} p="125 gp (Grade I), 250 gp (Grade II), 375 gp (Grade III), 500 gp (Grade IV), 625 gp (Grade V)" v="v" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _hype = {title: "Hype", jsx: <><h2 id="tech-pharma-hype-hype">Hype</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 34</Link></p>
<Tabular format="techprice" p="250" />
<p>A synthetic adrenaline derivative once used by soldiers, <em>hype</em> boosts perception and reaction time but comes with some nasty side effects.</p>
<p><Icons id="tech-pharma-hype-boost-down-icons" wrapper="prefixIcon" list={["boost","down"]} /> This pharmaceutical has an onset time of 1 round and its effects last for 1 hour. It provides a +5 competence bonus on <Link to="/skill/perception">Perception</Link> checks and increases the user's base land speed by 10 feet, but the user takes a -4 penalty on <Link to="/rule/concentration">concentration</Link> checks and on all Intelligence-, Wisdom-, and Charisma-based skill checks (with the exception of Perception).</p>
<Tabular format="techcraft" c="24" p="125" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _soothe = {title: "Soothe", jsx: <><h2 id="tech-pharma-soothe-soothe">Soothe</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_86_lords_of_rust">Pathfinder #86: Lords of Rust pg. 63</Link></p>
<Tabular format="techprice" p="200" />
<p>This strange, pink, gel-like substance is generally contained in a small glass jar that holds 1 dose. A single dose of <em>soothe</em> dulls pain and creates a euphoric sensation, particularly when applied to an open wound.</p>
<p><Icons id="tech-pharma-soothe-aid-def-icons" wrapper="prefixIcon" list={["aid","def"]} /> Rubbing a dose of <em>soothe</em> onto one's skin or imbibing the faintly citrus-flavored stuff cures 1 point of damage, but rubbing a dose onto a wound received in the last minute heals the user of 1d8 points of damage. In addition, for the next minute, the user becomes immune to <Link to="/rule/bleed">bleed</Link> damage and gains a +2 morale bonus on saving throws against fear effects.</p>
<p><Icons id="tech-pharma-soothe-warning-icons" wrapper="prefixIcon" list={["warning"]} /> As a somewhat unusual and disturbing side effect, wounds healed by <em>soothe</em> tend to form raw, unsightly scars, giving the appearance of the wound still being fresh but disturbingly bloodless. <em>Soothe</em> has a further side effect - the stuff is slightly addictive, and those who use it run the danger of developing a habit.</p>
<p><Icons id="tech-pharma-soothe-info-icons" wrapper="prefixIcon" list={["info"]} /> <em>Soothe's</em> side effect of transforming wounds into raw, ugly scar tissue tends to make those who abuse the drug-like pharmaceutical increasingly into hideous monstrosities over time. In fact, some subcultures, like the Smilers of Scrapwall, use this side effect to make themselves appear more ferocious, and openly encourage self-mutilation followed by healing via of this strange substance.</p>
<Tabular format="techcraft" c="20" p="100" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _torpinal = {title: "Torpinal", jsx: <><h2 id="tech-pharma-torpinal-torpinal">Torpinal</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 34</Link></p>
<Tabular format="techprice" p="300" />
<p><em>Torpinal</em> is a serum that makes the injected subject more cooperative during interrogation. It has a 1-minute onset time. The effects of a single dose of <em>torpinal</em> can be resisted with a successful DC 12 Will saving throw. Additional dose can be used, and often are when the subject succeeds at a save against <em>torpinal.</em> Each dose administered within a 1-minute period forces a new saving throw to resist the effects, with the DC increasing by 2 per additional dose (to a maximum of DC 22).</p>
<p><Icons id="tech-pharma-torpinal-lower-icons" wrapper="prefixIcon" list={["lower"]} /> A victim that succumbs to <em>torpinal</em> becomes highly suggestible to revealing truthful information for 10 minutes. Whenever the victim is posed a question during this time, the victim must succeed at a Will saving throw (DC = the DC of the dose of <em>torpinal</em> the victim failed his saving throw against) to resist replying to the question in as truthful a manner as he can. The victim isn't compelled to follow any suggestions other than the one to answer questions truthfully.</p>
<p>A victim under the effects of <em>torpinal</em> takes a -10 penalty on <Link to="/skill/bluff">Bluff</Link> checks, making it difficult to lie even if successfully saving against the <em>torpinal's</em> ongoing effects. <em>Torpinal</em> is a poison and mind-affecting effect.</p>
<Tabular format="techcraft" c="25" p="150" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _universal_serum = {title: "Universal Serum", jsx: <><h2 id="tech-pharma-universal_serum-universal-serum">Universal Serum</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_85_fires_of_creation">Pathfinder #85: Fires of Creation pg. 61</Link></p>
<Tabular format="techprice" p="400" />
<p>A viscous, blue serum fills the receptacle attached behind the nozzle of this metallic injector. Three small panels on the side of the injector light up one at a time when touched: selecting a color (red, blue, or green) is a <strong className="hl">swift action</strong>. The injector contains only 1 dose of <em>universal serum.</em></p>
<p><Icons id="tech-pharma-universal_serum-aid-boost-down-icons" wrapper="prefixIcon" list={["aid","boost","down"]} /> Injecting the <em>serum</em> is a <strong className="hl">standard action</strong> that heals the recipient of 1d8 points of damage and has an additional effect depending upon the current color selection. Red grants the recipient a +4 enhancement bonus to Constitution. Blue grants the recipient a +4 enhancement bonus to Strength. Green grants the recipient a +4 enhancement bonus to Dexterity. The enhancement bonus lasts for 3 minutes, after which the recipient of the <em>serum</em> becomes <Link to="/misc/fatigued">fatigued</Link> for 1 hour.</p>
<p><Icons id="tech-pharma-universal_serum-warning-icons" wrapper="prefixIcon" list={["warning"]} /> If the recipient receives more than 1 dose of <em>universal serum</em> in a 24-hour period, the healing effect still occurs but no enhancement bonus is granted; instead, the recipient immediately becomes fatigued for 1 hour.</p>
<Tabular format="techcraft" c="25" p="200" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _vitality_serum = {title: "Vitality Serum", jsx: <><h2 id="tech-pharma-vitality_serum-vitality-serum">Vitality Serum</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_85_fires_of_creation">Pathfinder #85: Fires of Creation pg. 61</Link></p>
<Tabular format="techprice" p="500" />
<p><Icons id="tech-pharma-vitality_serum-def-aid-icons" wrapper="prefixIcon" list={["def","aid"]} /> The glass receptacle of this injector contains 1 dose of a bright-yellow serum. When injected into a creature (this is a <strong className="hl">standard action</strong>), the substance grants immunity to low <Link to="/rule/radiation">radiation</Link> for 1 hour, and a +5 alchemical bonus on all saving throws against other radiation effects for that duration. In addition, it heals 1d4 points of <Link to="/rule/strength_damage">Strength damage</Link> caused by <Link to="/rule/radiation">radiation poisoning</Link>.</p>
<p><em>Vitality serum</em> cannot cure Constitution drain caused by radiation poisoning.</p>
<Tabular format="techcraft" c="25" p="250" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _vive = {title: "Vive", jsx: <><h2 id="tech-pharma-vive-vive">Vive</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 34</Link></p>
<Tabular format="techprice" p="200" />
<p><em>Vive</em> revitalizes the body at the cost of mental acuity.</p>
<p><Icons id="tech-pharma-vive-aid-icons" wrapper="prefixIcon" list={["aid"]} /> This pharmaceutical has an onset time of 1 minute. It eliminates <Link to="/misc/fatigue">fatigue</Link> and <Link to="/misc/exhaustion">exhaustion</Link> and heals 1d4 points of <Link to="/rule/ability_damage">ability damage</Link> to a physical ability score (Strength, Dexterity, or Constitution) of the target's choice.</p>
<p><Icons id="tech-pharma-vive-down-warning-icons" wrapper="prefixIcon" list={["down","warning"]} /> The first dose taken in a 24-hour period deals 1d2 points of ability damage to Intelligence and Wisdom; additional doses in that period deal 1d4 points of ability damage instead. <em>Vive</em> can be resisted with a successful DC 12 Fortitude saving throw.</p>
<Tabular format="techcraft" c="22" p="100" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _zortaphen = {title: "Zortaphen", jsx: <><h2 id="tech-pharma-zortaphen-zortaphen">Zortaphen</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 34</Link></p>
<Tabular format="techprice" p="2250" />
<p><Icons id="tech-pharma-zortaphen-warning-def-icons" wrapper="prefixIcon" list={["warning","def"]} /> <em>Zortaphen</em> is a powerful anesthetic. A creature that takes a dose of <em>zortaphen</em> must succeed at a DC 15 Fortitude saving throw or become <Link to="/misc/unconscious">unconscious</Link> for 1 hour; the unconsciousness takes effect 1d6 rounds after the failed save. A creature under the effects of <em>zortaphen</em> is numbed as well, making it immune to pain effects while sleeping. Damage inflicted on someone put to sleep with <em>zortaphen</em> does not cause the sleeper to awaken. Awakening someone early requires a successful DC 20 <Link to="/skill/heal">Heal</Link> check and a <strong className="hl">full-round action</strong>. <em>Zortaphen</em> is a poison and sleep effect.</p>
<p><Icons id="tech-pharma-zortaphen-warning-icons" wrapper="prefixIcon" list={["warning"]} /> <em>Zortaphen</em> can be dangerous if too much is taken at once. A skilled character can use a successful DC 15 Heal check to keep someone under the effects of <em>zortaphen</em> unconscious indefinitely by injecting a new dose every hour. On a failed Heal check or if a second dose is administered without attempting a Heal check, a victim already under the effects of <em>zortaphen</em> must succeed at a DC 15 Fortitude save or take 1d6 points of <Link to="/rule/constitution_damage">Constitution damage</Link>.</p>
<Tabular format="techcraft" c="22" p="1125" r={<><Link to="/feat/craft_pharmaceutical">Craft Pharmaceutical</Link>, <Link to="/rule/crafting_laboratories">medical lab</Link></>} />
</>};
const _hemochem_grade_ii = {..._hemochem_grade_i, title: "Hemochem (grade II)"};
const _hemochem_grade_iii = {..._hemochem_grade_i, title: "Hemochem (grade III)"};
const _hemochem_grade_iv = {..._hemochem_grade_i, title: "Hemochem (grade IV)"};
const _hemochem_grave_v = {..._hemochem_grade_i, title: "Hemochem (grade V)"};
export default {not_found:_not_found,azonite_pellets:_azonite_pellets,baseline:_baseline,cardioamp:_cardioamp,cureall:_cureall,hemochem_grade_i:_hemochem_grade_i,hype:_hype,soothe:_soothe,torpinal:_torpinal,universal_serum:_universal_serum,vitality_serum:_vitality_serum,vive:_vive,zortaphen:_zortaphen,hemochem_grade_ii:_hemochem_grade_ii,hemochem_grade_iii:_hemochem_grade_iii,hemochem_grade_iv:_hemochem_grade_iv,hemochem_grave_v:_hemochem_grave_v}