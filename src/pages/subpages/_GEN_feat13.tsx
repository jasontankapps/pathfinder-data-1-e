import {IonRippleEffect,IonIcon} from '@ionic/react';
import Link, {ThLink} from '../../components/Link';
import ScrollContainer from '../../components/ScrollContainer';
import InnerLink from '../../components/InnerLink';
const _raging_throw = {title: "Raging Throw", jsx: <><h2 id="feat-raging_throw-raging-throw">Raging Throw</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 114</Link></p>
<p>You expend some of your rage to throw one opponent at another.<br/><strong>Prerequisites:</strong> Str 13, Con 13, rage class feature, <Link to="/feat/improved_bull_rush">Improved Bull Rush</Link>, <Link to="/feat/power_attack">Power Attack</Link>, base attack bonus +6.<br/><strong>Benefit:</strong> While raging, when you attempt a <Link to="/rule/bull_rush">bull rush</Link> combat maneuver, you can spend 1 additional round of your rage as a swift action to add your Constitution bonus on your combat maneuver check to the bull rush. Further, if you bull rush an opponent into a square another creature occupies or into a solid object, the opponent and the creature or object take bludgeoning damage equal to your Strength modifier + your Constitution modifier.</p>
</>};
const _raging_vitality = {title: "Raging Vitality", jsx: <><h2 id="feat-raging_vitality-raging-vitality">Raging Vitality</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>While raging, you are full of vigor and health.<br/><strong>Prerequisites:</strong> Con 15, rage class feature.<br/><strong>Benefit:</strong> Whenever you are raging, the morale bonus to your Constitution increases by +2. Your rage does not end if you become <Link to="/misc/unconscious">unconscious</Link>. While unconscious you must still expend rounds of rage per day each round.</p>
</>};
const _rahadoumi_exorcist = {title: "Rahadoumi Exorcist", jsx: <><h2 id="feat-rahadoumi_exorcist-rahadoumi-exorcist">Rahadoumi Exorcist</h2>
<p><strong>Sources</strong> <Link to="/source/haunted_heroes_handbook">Haunted Heroes Handbook pg. 7</Link></p>
<p>You can stagger incorporeal and possessed creatures through sheer force of will.<br/><strong>Prerequisites:</strong> <Link to="/feat/iron_will">Iron Will</Link>, can't have a patron deity.<br/><strong>Benefit:</strong> As a full-round action, you can recite the Laws of Man with such force and dedication that you stagger those creatures that prey upon the bodies, minds, and souls of mortals. When you use this ability, you must target one creature within 30 feet to which you have line of sight. A successful Will save (DC = 10 + 1/2 your Hit Dice + your Charisma modifier) negates the effects of this feat. An incorporeal undead creature that fails its save against this effect is <Link to="/misc/staggered">staggered</Link>. If you target a possessed creature, the possessing entity must succeed at a Will save to resist being staggered for 1 round. If it is staggered, the creature it possesses can immediately attempt a new saving throw to end the possession effect (possession effects that don't allow saving throws to resist them cannot be ended by Rahadoumi Exorcist, but the feat can still stagger a possessed creature). You can use this ability a number of times per day equal to 3 + your Charisma modifier.</p>
</>};
const _raking_claws = {title: "Raking Claws", jsx: <><h2 id="feat-raking_claws-raking-claws">Raking Claws</h2>
<p><strong>Sources</strong> <Link to="/source/wilderness_origins">Wilderness Origins pg. 9</Link></p>
<p>Your claws cause bleeding wounds.<br/><strong>Prerequisites:</strong> Base attack bonus +8, <Link to="/class/shifter">shifter</Link>, wild shape class feature.<br/><strong>Benefit:</strong> Whenever you deal piercing or slashing damage with your primary natural weapons, your opponent takes 1d6 points of <Link to="/rule/bleed">bleed</Link> damage at the start of his turn each round, in addition to the damage dealt by the attack. Bleed damage can be stopped with a successful DC 15 Heal skill check or any magical healing.</p>
</>};
const _rallying_blow = {title: "Rallying Blow", jsx: <><h2 id="feat-rallying_blow-rallying-blow">Rallying Blow</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_81_shifting_sands">Pathfinder #81: Shifting Sands pg. 73</Link></p>
<p>When you strike true in battle, you wash away allies' fear.<br/><strong>Prerequisites:</strong> Aura of courage.<br/><strong>Benefit:</strong> When you confirm a critical hit against an enemy, any fear effect affecting allies within 30 feet is reduced by one step. <Link to="/misc/panicked">Panicked</Link> becomes <Link to="/misc/frightened">frightened</Link>, frightened becomes <Link to="/misc/shaken">shaken</Link>, and shaken is removed. In addition, any ally suffering other effects from a failed save against a fear effect, such as the <Link to="/rule/paralysis">paralysis</Link> from a <Link to="/monster/mummy">mummy's</Link> despair aura, receives a new save against the effect at the original DC.</p>
</>};
const _ranged_disable = {title: "Ranged Disable", jsx: <><h2 id="feat-ranged_disable-ranged-disable">Ranged Disable</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 89</Link></p>
<p>You can disable devices with ranged weapons.<br/><strong>Prerequisites:</strong> <Link to="/feat/far_shot">Far Shot</Link>, <Link to="/feat/weapon_focus">Weapon Focus</Link>, Disable Device 9 ranks.<br/><strong>Benefit:</strong> As a full-round action, you can attempt a <Link to="/skill/disable_device">Disable Device</Link> check with a ranged weapon you have chosen with Weapon Focus. You can use this ability against only a simple device (one that would normally take a full-round action to disable), and you can't use it if the device has any <Link to="/rule/cover">cover</Link> or <Link to="/rule/concealment">concealment</Link>. This use of the ranged weapon deals no damage to the device, but it allows you to attempt a Disable Device check instead. You treat the ranged attack as if you were using tools inappropriate for the job, taking a -4 penalty on your Disable Device check. You also apply any range penalty for the weapon to the Disable Device check, but you do not gain any bonuses that would normally apply on attack rolls on the Disable Device check.</p>
</>};
const _ranged_disarm = {title: "Ranged Disarm", jsx: <><h2 id="feat-ranged_disarm-ranged-disarm-combat-targeting">Ranged Disarm (Combat, Targeting)</h2>
<p><strong>Sources</strong> <Link to="/source/ranged_tactics_toolbox">Ranged Tactics Toolbox pg. 8</Link></p>
<p>A well-placed shot disarms your foe.<br/><strong>Prerequisites:</strong> Dex 13, <Link to="/feat/deadly_aim">Deadly Aim</Link>, base attack bonus +1.<br/><strong>Benefit:</strong> As a full-round action, you can attempt to perform a <Link to="/rule/disarm">disarm</Link> combat maneuver with any ranged weapon at a -2 penalty. Add your Dexterity modifier to your CMB in place of your Strength modifier and apply range penalties to your combat maneuver check, doubling the penalties from range increments. If your target is more than 30 feet away, you take an additional -2 penalty. If the disarm attempt is successful, the target also takes damage as if you had made a successful attack with that weapon. You cannot be disarmed by failing this disarm attempt.</p>
</>};
const _ranged_feint = {title: "Ranged Feint", jsx: <><h2 id="feat-ranged_feint-ranged-feint-combat">Ranged Feint (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 89</Link></p>
<p>You can mislead foes about your aim with ranged attacks.<br/><strong>Prerequisites:</strong> Base attack bonus +2, Bluff 3 ranks.<br/><strong>Benefit:</strong> You can <Link to="/rule/feint">feint</Link> with a ranged weapon by throwing a thrown weapon or firing one arrow, bolt, bullet, or other piece of ammunition; this feint takes the same action as normal to feint, but depending on your weapon, you might have to reload or draw another weapon afterward. When you successfully use a ranged feint, you deny that enemy its Dexterity bonus to AC against your ranged attacks as well as your melee attacks for the same duration as normal. If your feints normally deny a foe its Dexterity bonus to AC against attacks other than your own, this applies only against others' melee attacks.<br/><strong>Normal:</strong> You can feint only with a melee weapon, and only against a creature you threaten with that weapon.</p>
</>};
const _ranged_study = {title: "Ranged Study", jsx: <><h2 id="feat-ranged_study-ranged-study">Ranged Study</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 155</Link></p>
<p>You can use a limited form of studied combat and studied strike with a weapon of your choice.<br/><strong>Prerequisites:</strong> <Link to="/feat/weapon_focus">Weapon Focus</Link> with the chosen weapon, studied combat class feature.<br/><strong>Benefit:</strong> Choose one kind of ranged weapon. You gain the bonuses for studied combat with your chosen weapon and can use studied strike with your chosen weapon as long as the target of your studied strike is within 30 feet of you.<br/><strong>Normal:</strong> You gain the bonuses for studied combat and can use studied strike only with melee weapons.</p>
</>};
const _ranged_trip = {title: "Ranged Trip", jsx: <><h2 id="feat-ranged_trip-ranged-trip-combat-targeting">Ranged Trip (Combat, Targeting)</h2>
<p><strong>Sources</strong> <Link to="/source/ranged_tactics_toolbox">Ranged Tactics Toolbox pg. 9</Link></p>
<p>A shot to the leg causes your foe to fall prone.<br/><strong>Prerequisites:</strong> Dex 13, <Link to="/feat/deadly_aim">Deadly Aim</Link>, base attack bonus +1.<br/><strong>Benefit:</strong> As a full-round action, you can attempt to perform a <Link to="/rule/trip">trip</Link> combat maneuver with any ranged weapon at a -2 penalty. Add your Dexterity modifier to your CMB in place of your Strength modifier and apply range penalties to your combat maneuver check, doubling the penalties from range increments. If your target is more than 30 feet away, you take an additional -2 penalty. If the trip attempt is successful, the target also takes damage as if you had made a successful attack with that weapon. You can't be knocked prone by failing the trip attempt.</p>
</>};
const _rapid_focus_shift = {title: "Rapid Focus Shift", jsx: <><h2 id="feat-rapid_focus_shift-rapid-focus-shift">Rapid Focus Shift</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 138</Link></p>
<p>You can move mental focus from one implement to another more quickly than usual.<br/><strong>Prerequisites:</strong> Caster level 5th, mental focus class ability.<br/><strong>Benefit:</strong> Once per day, you can take a full-round action to shift mental focus from one <Link to="/ability/implements">implement</Link> to another. You must be undisturbed and able to concentrate. If you take any damage during the transfer, you must succeed at a <Link to="/rule/concentration">concentration</Link> check (DC = 10 + the number of points of damage taken) to complete the transfer. If you fail this check, you lose the points of mental focus instead of moving them from one implement to the other.<br/><strong>Normal:</strong> Shifting focus between two implements takes 1 minute of quiet contemplation.<br/><strong>Special:</strong> You can take this feat multiple times. Each time you do, you gain an additional daily use of Rapid Focus Shift.</p>
</>};
const _rapid_grappler = {title: "Rapid Grappler", jsx: <><h2 id="feat-rapid_grappler-rapid-grappler-combat">Rapid Grappler (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 114</Link></p>
<p>You are a quick hand at grappling.<br/><strong>Prerequisites:</strong> Dex 13, <Link to="/feat/greater_grapple">Greater Grapple</Link>, <Link to="/feat/improved_grapple">Improved Grapple</Link>, <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>, base attack bonus +9 or monk level 9th.<br/><strong>Benefit:</strong> Whenever you use Greater Grapple to successfully maintain a <Link to="/rule/grapple">grapple</Link> as a move action, you can then spend a swift action to make a grapple combat maneuver check at a -5 penalty.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-rapid_grappler--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-rapid_grappler-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>You can spend 2 stamina points to gain a +2 bonus on a grapple check made as a swift action with this feat.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _rapid_recovery = {title: "Rapid Recovery", jsx: <><h2 id="feat-rapid_recovery-rapid-recovery">Rapid Recovery</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_85_fires_of_creation">Pathfinder #85: Fires of Creation pg. 72</Link>, <Link to="/source/people_of_the_stars">People of the Stars pg. 7</Link></p>
<p>When you heal damage with your nanite surge, you also remove harmful effects.<br/><strong>Prerequisites:</strong> <Link to="/feat/rapid_repair">Rapid Repair</Link>, Con 13, nanite surge ability.<br/><strong>Benefit:</strong> When you heal damage using Rapid Repair, you remove any and all of the following conditions: blinded, confused, dazzled, deafened, shaken, sickened, and staggered. You cannot cure blindness or deafness caused by loss of sensory organs.</p>
</>};
const _rapid_reload = {title: "Rapid Reload", jsx: <><h2 id="feat-rapid_reload-rapid-reload-combat">Rapid Reload (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 115</Link>, <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 288</Link>, <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 132</Link></p>
<p>Choose a type of crossbow (<Link to="/eq-weapon/hand_crossbow">hand</Link>, <Link to="/eq-weapon/light_crossbow">light</Link>, <Link to="/eq-weapon/heavy_crossbow">heavy</Link>) or a single type of one-handed or two-handed firearm that you are proficient with. You can reload such a weapon quickly.<br/><strong>Prerequisites:</strong> Weapon Proficiency (crossbow type chosen) or <Link to="/feat/exotic_weapon_proficiency">Exotic Weapon Proficiency</Link> (firearm).<br/><strong>Benefit:</strong> The time required for you to reload your chosen type of weapon is reduced to a free action (for a hand or light crossbow), a move action (for heavy crossbow or one-handed firearm), or a standard action (two-handed firearm). Reloading a crossbow or firearm still provokes attacks of opportunity.</p>
<p>If you have selected this feat for a hand crossbow or light crossbow, you may fire that weapon as many times in a full-attack action as you could attack if you were using a bow.</p>
<p><strong>Normal:</strong> A character without this feat needs a move action to reload a hand or light crossbow, a standard action to reload a one-handed firearm, or a full-round action to load a heavy crossbow or a two-handed firearm.</p>
<p><strong>Special:</strong> You can gain Rapid Reload multiple times. Each time you take the feat, it applies to a new type of crossbow or a new type of firearm.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-rapid_reload--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-rapid_reload-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When reloading a crossbow or firearm, you can spend 5 stamina points to reduce the reload time by one step; a standard action becomes a move action, a move action becomes a swift action, and a swift action becomes a free action. The weapon you are reloading doesn't need to be the one you chose when you took this feat. If the weapon already has a reload time of one free action, when you make a full attack with the weapon, you can spend 2 stamina points to gain a +1 bonus on all damage rolls with the weapon during that full attack.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-rapid_reload--table-1"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Rapid Reload</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>You can reload any type of weapon with astounding speed.<br/><strong>Prerequisites:</strong> Rapid Reload.<br/><strong>Benefit:</strong> You gain the benefits of Rapid Reload with all crossbows and firearms, not just the one you originally chose when you gained that feat. As a swift action, you can expend one use of mythic power to gain the ability to reload crossbows and firearms without provoking attacks of opportunity for 1 minute.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional elephant"><ScrollContainer id="feat-rapid_reload--table-2"><table><tbody><tr><ThLink scope="row" to="/rule/the_elephant_in_the_room"><IonIcon aria-label="The Elephant in the Room" icon="/icons/elephant.svg" /></ThLink><td><p><strong>Sources</strong> <Link to="/source/the_elephant_in_the_room_feat_taxes_in_pathfinder">The Elephant in the Room: Feat Taxes in Pathfinder</Link><br/>Choose the crossbows or thrown <Link to="/ability/weapon_groups">weapon groups</Link> listed under the fighter's Weapon Training class feature. You can reload such weapons quickly.<br/><strong>Prerequisites:</strong> Proficiency with at least one weapon from the selected weapon group.<br/><strong>Benefit:</strong> The time required for you to reload a weapon from the selected group is reduced to a free action (for a hand crossbow, light crossbow, <Link to="/eq-weapon/sling">sling</Link>, or <Link to="/eq-weapon/halfling_sling_staff">halfling sling staff</Link>) or a move action (for a heavy crossbow). Reloading no longer provokes an attack of opportunity. For all these weapons but the heavy crossbow, you may fire that weapon as many times in a full-attack action as you could attack if you were using a bow.</p>
<p><strong>Normal:</strong> A character without this feat needs a move action to reload a hand crossbow, light crossbow, sling, or halfling sling staff, or a full-round action to load a heavy crossbow.</p>
<p><strong>Special:</strong> You can gain Rapid Reload multiple times. Each time you take the feat, it applies to a new weapon group.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _rapid_repair = {title: "Rapid Repair", jsx: <><h2 id="feat-rapid_repair-rapid-repair">Rapid Repair</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_85_fires_of_creation">Pathfinder #85: Fires of Creation pg. 72</Link>, <Link to="/source/people_of_the_stars">People of the Stars pg. 7</Link></p>
<p>You can use your nanite surge to repair damage.<br/><strong>Prerequisites:</strong> Wis 13, nanite surge ability.<br/><strong>Benefit:</strong> You can use your nanite surge ability to heal a number of hit points equal to your character level, instead of its usual effects.</p>
</>};
const _rapid_shot = {title: "Rapid Shot", jsx: <><h2 id="feat-rapid_shot-rapid-shot-combat">Rapid Shot (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 132</Link></p>
<p>You can make an additional ranged attack.<br/><strong>Prerequisites:</strong> <Link to="/feat/point_blank_shot">Point-Blank Shot</Link>.<br/><strong>Benefit:</strong> When making a full-attack action with a ranged weapon, you can fire one additional time this round at your highest bonus. All of your attack rolls take a -2 penalty when using Rapid Shot.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-rapid_shot--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-rapid_shot-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When using this feat, you can spend a number of stamina points up to the number of shots taken using this feat. If you do, you decrease the penalty of a single Rapid Shot ranged attack by 2 for each stamina point you spent.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-rapid_shot--table-1"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Rapid Shot</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>You can fire many times each round with amazing precision.<br/><strong>Prerequisites:</strong> Rapid Shot.<br/><strong>Benefit:</strong> When using Rapid Shot, you can either ignore the feat's -2 penalty on attack rolls or make two additional attacks instead of one.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional elephant"><ScrollContainer id="feat-rapid_shot--table-2"><table><tbody><tr><ThLink scope="row" to="/rule/the_elephant_in_the_room"><IonIcon aria-label="The Elephant in the Room" icon="/icons/elephant.svg" /></ThLink><td><p><strong>Sources</strong> <Link to="/source/the_elephant_in_the_room_feat_taxes_in_pathfinder">The Elephant in the Room: Feat Taxes in Pathfinder</Link><br/>You can make an additional ranged attack.<br/><strong>Prerequisites:</strong> Dex 13, <Link to="/feat/precise_shot">Precise Shot</Link>.<br/><strong>Benefit:</strong> When making a full-attack action with a ranged weapon, you can fire one additional time this round at your highest bonus. All of your attack rolls take a -2 penalty when using Rapid Shot.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _rat_catcher = {title: "Rat Catcher", jsx: <><h2 id="feat-rat_catcher-rat-catcher-combat">Rat Catcher (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_streets">Heroes of the Streets pg. 29</Link></p>
<p>You have a great deal of experience dealing with the subterranean pests common in cities.<br/><strong>Prerequisites:</strong> Knowledge (dungeoneering) 1 rank, base attack bonus +1.<br/><strong>Benefit:</strong> You gain a +1 dodge bonus against attacks made by creatures at least two size categories smaller than yourself, and gain a +1 bonus to attack and damage rolls against such creatures. Additionally, you take only half damage from swarm attacks, and as a full-round action can make a single attack with a natural or bludgeoning weapon against an adjacent swarm. If the attack hits, you deal half damage to the target, even if the swarm is small enough to normally be immune to such attacks.</p>
</>};
const _rat_stack = {title: "Rat Stack", jsx: <><h2 id="feat-rat_stack-rat-stack-combat-teamwork">Rat Stack (Combat, Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_beast">Blood of the Beast pg. 23</Link></p>
<p>You coordinate efficiently in tight spaces.<br/><strong>Prerequisites:</strong> Dex 13, swarming racial trait.<br/><strong>Benefit:</strong> You can occupy the same square with up to two other creatures that also have this feat. If all participants also have the <Link to="/feat/tunnel_rat">Tunnel Rat</Link> feat, up to four creatures can share the same space.</p>
</>};
const _ray_shield = {title: "Ray Shield", jsx: <><h2 id="feat-ray_shield-ray-shield-combat">Ray Shield (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>You can even deflect rays with your shield.<br/><strong>Prerequisites:</strong> Dex 15, <Link to="/feat/missile_shield">Missile Shield</Link>, <Link to="/feat/spellbreaker">Spellbreaker</Link>.<br/><strong>Benefit:</strong> You must be using a <Link to="/eq-armor/light">light</Link>, <Link to="/eq-armor/heavy">heavy</Link>, or <Link to="/eq-armor/tower_shield">tower shield</Link> to use this feat. Once per round when you would normally be hit with a ranged touch attack (including rays and similar magical effects), you may deflect it so that you take no damage from it. Your shield suffers the full effects of the spell or effect, if applicable.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-ray_shield--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-ray_shield-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>You can spend 2 stamina points to gain the effect of this feat while preventing the spell or effect from affecting your shield.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _razortusk = {title: "Razortusk", jsx: <><h2 id="feat-razortusk-razortusk">Razortusk</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>Your powerful jaws and steely teeth are deadly enough to give you a bite attack.<br/><strong>Prerequisites:</strong> <Link to="/race/half_orc">Half-orc</Link>.<br/><strong>Benefit:</strong> You can make a bite attack for 1d4 points of damage, plus your Strength modifier. You're considered proficient in this attack and can apply feats or effects appropriate to natural attacks to it. If used as part of a full attack action, the bite is considered a secondary attack and is made at your full base attack bonus -5, and adds half your Strength modifier to damage.</p>
</>};
const _reach_defense = {title: "Reach Defense", jsx: <><h2 id="feat-reach_defense-reach-defense-combat">Reach Defense (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/dragonslayers_handbook">Dragonslayer's Handbook pg. 25</Link></p>
<p>You are proficient at avoiding polearms and long-limbed creatures.<br/><strong>Prerequisites:</strong> Dex 15<br/><strong>Benefit:</strong> You gain a +2 dodge bonus to Armor Class against attacks of opportunity from opponents that are not adjacent to you.<br/><strong>Special:</strong> This feat counts as <Link to="/feat/dodge">Dodge</Link> for the purposes of qualifying for the <Link to="/feat/mobility">Mobility</Link> and <Link to="/feat/spring_attack">Spring Attack</Link> feats.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-reach_defense--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-reach_defense-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/armor_masters_handbook">Armor Master's Handbook pg. 21</Link><br/>You can spend 5 stamina points to grant the benefit of this feat to any adjacent allies for 1 round.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _reach_spell = {title: "Reach Spell", jsx: <><h2 id="feat-reach_spell-reach-spell-metamagic">Reach Spell (Metamagic)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>Your spells go farther than normal.<br/><strong>Benefit:</strong> You can alter a spell with a range of touch, close, or medium to increase its <Link to="/rule/range">range</Link> to a higher range category, using the following order: touch, close, medium, and long. A reach spell uses up a spell slot one level higher than the spell's actual level for each increase in range category. For example, a spell with a range of touch increased to long range uses up a spell slot three levels higher. Spells modified by this feat that require melee touch attacks instead require ranged touch attacks.</p>
<p>Spells that do not have a range of touch, close, or medium do not benefit from this feat.</p>
</>};
const _reach_spell_like_ability = {title: "Reach Spell-Like Ability", jsx: <><h2 id="feat-reach_spell_like_ability-reach-spell-like-ability-monster">Reach Spell-Like Ability (Monster)</h2>
<p><strong>Sources</strong> <Link to="/source/horror_adventures">Horror Adventures pg. 91</Link></p>
<p>You can use a spell-like ability at a greater range.<br/><strong>Prerequisites:</strong> Spell-like ability at caster level 4th or higher.<br/><strong>Benefit:</strong> Choose one of your spell-like abilities, subject to the restrictions described in this feat. You can use the chosen spell-like ability as a reach spell-like ability three times per day (or less, if the ability is normally usable only once or twice per day).</p>
<p>When you use a reach spell-like ability, it can alter a spell-like ability with a range of touch, close, or medium to increase its <Link to="/rule/range">range</Link> to a higher range category, using the following order: touch, close, medium, and long. You can select a spell-like ability that duplicates a spell only if its level is less than or equal to 1/2 its caster level (round down) - 1 per increase in range category. For example, a spell-like ability with a range of touch can be increased to long range only if it duplicates a spell with a level less than or equal to 1/2 your caster level (round down) - 3. For a summary, see the table below. Reach spell-like abilities that normally require melee touch attacks instead require ranged touch attacks.</p>
<p>Spell-like abilities that do not have a range of touch, close, or medium do not benefit from this feat.</p>
<p><strong>Special:</strong> This feat can be taken multiple times. Each time it is taken, you can apply it to a different spell-like ability.</p>
<ScrollContainer id="feat-reach_spell_like_ability--table-0"><table>
<thead>
<tr>
<th>Level</th>
<th>0</th>
<th>1st</th>
<th>2nd</th>
<th>3rd</th>
<th>4th</th>
<th>5th</th>
<th>6th</th>
<th>7th</th>
<th>8th</th>
<th>9th</th>
</tr>
</thead>
<tbody><tr>
<td>2nd</td>
<td>+1</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>4th</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>6th</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>8th</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>10th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>12th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>14th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>16th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
<td>-</td>
</tr>
<tr>
<td>18th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
<td>-</td>
</tr>
<tr>
<td>20th</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+3</td>
<td>+2</td>
<td>+1</td>
</tr>
</tbody></table></ScrollContainer>
</>};
const _reactive_arcane_shield = {title: "Reactive Arcane Shield", jsx: <><h2 id="feat-reactive_arcane_shield-reactive-arcane-shield">Reactive Arcane Shield</h2>
<p><strong>Sources</strong> <Link to="/source/melee_tactics_toolbox">Melee Tactics Toolbox pg. 15</Link></p>
<p>Your arcane shield responds to threats even if you're caught off guard.<br/><strong>Prerequisites:</strong> <Link to="/feat/arcane_shield">Arcane Shield</Link>, arcane spellcaster, caster level 12th.<br/><strong>Benefit:</strong> If you are aware of an attack against you that has already been declared and you choose to use the Arcane Shield feat, the immediate action to activate the feat occurs before the attack roll against you is resolved. In addition, all adjacent allies also gain the feat's deflection bonus to AC for 1 round.</p>
</>};
const _reactive_healing = {title: "Reactive Healing", jsx: <><h2 id="feat-reactive_healing-reactive-healing">Reactive Healing</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 155</Link></p>
<p>You can channel healing energy in response to an attack that would knock you unconscious.<br/><strong>Prerequisites:</strong> <Link to="/feat/quick_channel">Quick Channel</Link> or <Link to="/feat/quicken_spell">Quicken Spell</Link>; <Link to="/ability/channel_energy">channel energy</Link> or <Link to="/ability/lay_on_hands">lay on hands</Link> class feature.<br/><strong>Benefit:</strong> When the damage from an attack or an effect would reduce you to 0 or fewer hit points, you can expend one use of channel energy (of a form that would heal you) or lay on hands as an immediate action to heal yourself. The healing affects only you, even if it would normally affect others.</p>
</>};
const _reactive_reversion = {title: "Reactive Reversion", jsx: <><h2 id="feat-reactive_reversion-reactive-reversion">Reactive Reversion</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 24</Link></p>
<p>You can reactively change back to your natural form.<br/><strong>Prerequisites:</strong> Dex 13, change shape ability, leshy subtype.<br/><strong>Benefit:</strong> You can shift from your alternate form to your natural form as an immediate action using change shape.<br/><strong>Normal:</strong> Leshys can shift between forms as a swift action using change shape.</p>
</>};
const _read_spell_traces = {title: "Read Spell Traces", jsx: <><h2 id="feat-read_spell_traces-read-spell-traces">Read Spell Traces</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 90</Link></p>
<p>You can identify spells by the lingering traces they leave.<br/><strong>Benefit:</strong> When using <Link to="/spell/identify">identify</Link> or any spell of a higher level that normally allows you to detect the school and aura strength of an active spell, if you exceed the DC by 10 or more, you also learn the exact spell. If the spell you are using would already allow you to learn the exact spell from its aura, you can attempt to identify the spell from the traces in a lingering aura, though you take a -10 penalty on such an attempt. When using <Link to="/spell/greater_detect_magic">greater detect magic</Link> to attempt to identify unique magical signatures, you receive a +2 bonus on your Knowledge (arcana) checks.</p>
<p>In addition, you gain a +2 bonus on saving throws against <Link to="/spell/magic_aura">magic aura</Link> and other spells and effects that conceal a spell's true aura unless you succeed at a saving throw.</p>
</>};
const _read_the_room = {title: "Read the Room", jsx: <><h2 id="feat-read_the_room-read-the-room">Read the Room</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_taverns">Inner Sea Taverns pg. 59</Link></p>
<p>You can gain some insight into the mood of a crowd with just a look.<br/><strong>Prerequisites:</strong> <Link to="/feat/drunken_sing_along">Drunken Sing-Along</Link>, Diplomacy 1 rank, Perform (sing) 1 rank, Sense Motive 1 rank.<br/><strong>Benefit:</strong> Before you use the Drunken Sing-Along feat, you can attempt a DC 20 Sense Motive check as a free action to pick the exact right song for that crowd. If you are successful, you gain a +4 circumstance bonus on your next Diplomacy check to gather information in that tavern.</p>
</>};
const _ready_for_anything = {title: "Ready for Anything", jsx: <><h2 id="feat-ready_for_anything-ready-for-anything-combat">Ready for Anything (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 90</Link></p>
<p>You never let down your guard.<br/><strong>Prerequisites:</strong> <Link to="/feat/alertness">Alertness</Link>, <Link to="/feat/improved_initiative">Improved Initiative</Link>, <Link to="/feat/lightning_reflexes">Lightning Reflexes</Link>, <Link to="/feat/quick_draw">Quick Draw</Link>, base attack bonus +6 or <Link to="/ability/uncanny_dodge">uncanny dodge</Link> class feature.<br/><strong>Benefit:</strong> You can always act in the surprise round even if you fail a Perception check to notice foes, but you are still considered <Link to="/rule/flat_footed">flat-footed</Link> until you take an action.</p>
</>};
const _ready_for_battle = {title: "Ready for Battle", jsx: <><h2 id="feat-ready_for_battle-ready-for-battle">Ready for Battle</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 138</Link></p>
<p>Your implanted trick spurs the body in battle.<br/><strong>Prerequisites:</strong> Mesmerist trick class feature.<br/><strong>Benefit:</strong> When you implant a trick, the subject gains a +2 morale bonus on initiative checks until the trick is triggered or its duration ends.</p>
</>};
const _ready_for_pain = {title: "Ready for Pain", jsx: <><h2 id="feat-ready_for_pain-ready-for-pain">Ready for Pain</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 138</Link></p>
<p>Your implanted trick hardens the body against damage.<br/><strong>Prerequisites:</strong> Mesmerist trick class feature.<br/><strong>Benefit:</strong> When you implant a trick, you can grant the subject DR 1/- against nonlethal damage until the trick is triggered or its duration ends. This DR increases by 1 for every 5 mesmerist levels you possess.</p>
</>};
const _realistic_likeness = {title: "Realistic Likeness", jsx: <><h2 id="feat-realistic_likeness-realistic-likeness">Realistic Likeness</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 193</Link></p>
<p>When you are in human form, you can take the shape of a specific individual.<br/><strong>Prerequisites:</strong> <Link to="/race/kitsune">Kitsune</Link>.<br/><strong>Benefit:</strong> You can precisely mimic the physical features of any individual you have encountered. When you use your racial change shape ability, you can attempt to take the form of an individual, granting you a +10 circumstance bonus on Disguise checks made to fool others with your impersonation.</p>
</>};
const _reap_the_infirm = {title: "Reap the Infirm", jsx: <><h2 id="feat-reap_the_infirm-reap-the-infirm-combat">Reap the Infirm (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/villain_codex">Villain Codex pg. 68</Link></p>
<p>You can use a creature's diseased state against it.<br/><strong>Prerequisites:</strong> Base attack bonus +3.<br/><strong>Benefit:</strong> When you hit a diseased creature with a weapon attack, you deal an additional 1d6 points of damage. This is <Link to="/misc/precision_damage">precision damage</Link>. Additionally, you gain a +2 bonus on combat maneuver checks against diseased creatures.</p>
</>};
const _rebounding_leap = {title: "Rebounding Leap", jsx: <><h2 id="feat-rebounding_leap-rebounding-leap-combat">Rebounding Leap (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 115</Link></p>
<p>Your riding and lancing expertise allows you to enter and leave the saddle with great speed.<br/><strong>Prerequisites:</strong> [Leaping lance class feature]<Link to="/arc-fighter/dragoon">dragoon</Link>, Acrobatics 5 ranks, Ride 11 ranks.<br/><strong>Benefit:</strong> When you succeed at the Acrobatics check to jump as part of your leaping lance class feature, you can remount your steed as a swift action.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-rebounding_leap--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-rebounding_leap-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When attempting an Acrobatics check to jump as part of your leaping lance class feature, you can spend up to 5 stamina points to gain a bonus on that check equal to the number of stamina points you spent.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _rebuffing_reduction = {title: "Rebuffing Reduction", jsx: <><h2 id="feat-rebuffing_reduction-rebuffing-reduction-combat">Rebuffing Reduction (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 115</Link></p>
<p>Your damage reduction can turn the force of blows back on your enemies.<br/><strong>Prerequisites:</strong> Str 13, damage reduction, <Link to="/feat/improved_bull_rush">Improved Bull Rush</Link>, <Link to="/feat/power_attack">Power Attack</Link>, base attack bonus +1.<br/><strong>Benefit:</strong> Whenever an opponent that is adjacent to you fails to penetrate your DR with a melee attack, you can spend an immediate action to attempt a <Link to="/rule/bull_rush">bull rush</Link> combat maneuver against that opponent. If you succeed, you cannot move with the opponent.<br/><strong>Normal:</strong> A bull rush combat maneuver is a standard action.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-rebuffing_reduction--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-rebuffing_reduction-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you succeed at a bull rush combat maneuver check with this feat, you can spend 2 stamina points to move up to 5 feet with the target.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _recalcitrant = {title: "Recalcitrant", jsx: <><h2 id="feat-recalcitrant-recalcitrant">Recalcitrant</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_115_trail_of_the_hunted">Pathfinder #115: Trail of the Hunted pg. 74</Link></p>
<p>You are determined to maintain your own will and bow to no one.<br/><strong>Prerequisites:</strong> <Link to="/feat/iron_will">Iron Will</Link>, <Link to="/race/hobgoblin">hobgoblin</Link>.<br/><strong>Benefit:</strong> Add 2 to the DCs of checks to intimidate you. While you are subject to a <Link to="/spell/charm_person">charm person</Link>, <Link to="/spell/dominate_person">dominate person</Link>, or other charm or compulsion effect, orders to perform normal or benign actions are treated as actions you wouldn't normally do. Orders to perform actions you wouldn't normally do are treated as obviously harmful or self-destructive.<br/><strong>Normal:</strong> While you are under certain charm or compulsion spell effects, commands to perform actions you wouldn't ordinarily do, including obviously harmful or self-destructive acts, allow a new saving throw or end the effect entirely, as described in the spell.</p>
</>};
const _recall_ammunition = {title: "Recall Ammunition", jsx: <><h2 id="feat-recall_ammunition-recall-ammunition-combat-grit">Recall Ammunition (Combat, Grit)</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 4</Link></p>
<p>You use your innate magical abilities to instantly recall a missed shot.<br/><strong>Prerequisites:</strong> <Link to="/feat/amateur_gunslinger">Amateur Gunslinger</Link> feat or grit class feature, base attack bonus +9, Spellcraft 5 ranks.<br/><strong>Benefit:</strong> After missing with a ranged weapon attack using a firearm, you can spend 2 grit points as an immediate action to recall the shot. If you do so, the ammunition from the missed shot is magically loaded back into the firearm and is ready to fire again immediately.</p>
</>};
const _reckless_aim = {title: "Reckless Aim", jsx: <><h2 id="feat-reckless_aim-reckless-aim-combat">Reckless Aim (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_fiends">Blood of Fiends pg. 25</Link></p>
<p>Your lack of regard for others proves a boon when you fire projectiles into melee.<br/><strong>Prerequisites:</strong> <Link to="/feat/point_blank_shot">Point-Blank Shot</Link>, <Link to="/feat/precise_shot">Precise Shot</Link>.<br/><strong>Benefit:</strong> When you shoot or throw ranged weapons at an opponent engaged in melee, you can choose to take a -1 penalty to your AC and gain a +2 competence bonus on your attack roll. However, when you roll a natural 1 on a ranged attack roll made with this bonus, you automatically hit a random adjacent creature that threatens your intended target.</p>
</>};
const _reckless_moves = {title: "Reckless Moves", jsx: <><h2 id="feat-reckless_moves-reckless-moves-betrayal-teamwork">Reckless Moves (Betrayal, Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/champions_of_corruption">Champions of Corruption pg. 21</Link></p>
<p>You and your teammates push and pull each other to maintain your balance in precarious circumstances.<br/><strong>Prerequisites:</strong> Acrobatics 3 ranks.<br/><strong>Benefit:</strong> If you are adjacent to an ally who also has this feat, you can initiate this feat as a free action to use the ally as a counterweight to improve your balance, which requires you to push or pull her slightly. You gain a +4 bonus on Acrobatics, Climb, and Stealth checks until you cease using this feat as a free action or you move away from the ally. The abettor is kept off balance and takes a -2 penalty on Acrobatics, Climb, and Stealth checks as long as this feat remains in effect. You can initiate this feat as an immediate action while you are falling or being knocked prone in order to switch places with the abettor, moving her into your former space and moving yourself into her former space. If you do, you and the abettor each end this movement <Link to="/rule/prone">prone</Link> unless you succeed at an Acrobatics check with a DC of 20 (the bonuses and penalties for this feat apply). If you were falling, the abettor is <Link to="/rule/falling">falling</Link> instead. If you or the abettor were climbing, the other person must succeed at a Climb check against the surface's normal DC to grab on and avoid falling. Switching places provokes attacks of opportunity for the abettor only.</p>
</>};
const _reckless_rage = {title: "Reckless Rage", jsx: <><h2 id="feat-reckless_rage-reckless-rage">Reckless Rage</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 155</Link></p>
<p>Your boundless rage grants your blows extra strength, though at the expense of accuracy.<br/><strong>Prerequisites:</strong> <Link to="/feat/power_attack">Power Attack</Link>; rage or <Link to="/ability/raging_song">raging song</Link> class feature.<br/><strong>Benefit:</strong> When you use Power Attack while raging or while using raging song, you take an additional -1 penalty on melee attack rolls and combat maneuver checks, and you gain an additional +2 bonus on melee damage rolls. Modify this damage bonus appropriately based on the type of weapon you are using, as normal for Power Attack.</p>
</>};
const _recovered_rage = {title: "Recovered Rage", jsx: <><h2 id="feat-recovered_rage-recovered-rage">Recovered Rage</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 155</Link></p>
<p>You regain rounds of rage or raging performance when you drop a foe.<br/><strong>Prerequisites:</strong> Rage or <Link to="/ability/raging_song">raging song</Link> class feature.<br/><strong>Benefit:</strong> Whenever you reduce a foe to 0 or fewer hit points while you are raging or using raging song, you regain 1 round of rage or raging song (your choice if you have both abilities), as long as the number of Hit Dice that foe possesses are equal to or greater than 1/2 your character level. You cannot use this feat to regain more rounds of rage or raging song each day than your daily maximum number of rounds, nor can you ever exceed your maximum number of rounds.</p>
</>};
const _recruits = {title: "Recruits", jsx: <><h2 id="feat-recruits-recruits">Recruits</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 134</Link>, <Link to="/source/cohorts_and_companions">Cohorts and Companions pg. 30</Link></p>
<p>Be they students, retainers, new recruits to your order, or neophyte members of your faith, you have access to a small set of dedicated servants.<br/><strong>Prerequisites:</strong> Cha 13, character level 5th.<br/><strong>Benefit:</strong> You gain a number of cohorts (as per the <Link to="/feat/leadership">Leadership</Link> feat) that represent NPCs you are responsible for instructing and overseeing. You have a number of such cohorts equal to half your character level. Unlike normal cohorts, these recruits must be at least 4 levels lower than your level. Since these recruits must spend most of their time studying and gaining experience, only one recruit can travel with you at a time (though they all gain experience at the same rate, as those not present are assumed to be studying and growing independently). Whenever you are in a major town or city, you can exchange the recruit currently accompanying you for a different member of your recruits.</p>
<p>As recruits are busy learning and studying the basics of their careers, those not traveling with you can't engage in mundane or magical crafting or Profession checks. Recruits not traveling with you can, however, serve as managers for your holdings if you are using the <Link to="/rule/downtime">downtime</Link> rules. If a recruit dies, you take only a -1 penalty to your Leadership score.</p>
<p><strong>Special:</strong> The Recruits feat counts as the Leadership feat for purposes of fulfilling prerequisites. A character cannot have both Leadership and Recruits. A character with Recruits who later qualifies for Leadership can exchange this feat for Leadership immediately upon qualifying (selecting one minor cohort to become a full cohort, while the rest move on).</p>
</>};
const _red_mantis_collaborator = {title: "Red Mantis Collaborator", jsx: <><h2 id="feat-red_mantis_collaborator-red-mantis-collaborator">Red Mantis Collaborator</h2>
<p><strong>Sources</strong> <Link to="/source/agents_of_evil">Agents of Evil pg. 13</Link></p>
<p>You pass along private details to the <Link to="/rule/red_mantis">Red Mantis</Link>, and they protect you in return.<br/><strong>Prerequisites:</strong> <Link to="/feat/associate">Associate</Link> (Red Mantis).<br/><strong>Benefit:</strong> The Red Mantis can help you hide from trouble in one of their secret safe houses. Anyone attempting Diplomacy or Survival checks to locate you during this time takes a -10 penalty, and anyone attempting to scry upon you or magically divine your location must first succeed at a caster level check (DC = 15 + your character level). You can stay in a Mantis safe house for up to 1 day per character level before you are forced to vacate.</p>
</>};
const _redeemed_kobold = {title: "Redeemed Kobold", jsx: <><h2 id="feat-redeemed_kobold-redeemed-kobold">Redeemed Kobold</h2>
<p><strong>Sources</strong> <Link to="/source/kobolds_of_golarion">Kobolds of Golarion pg. 25</Link></p>
<p>The purity you have found in the teachings of good dragonkind colors your scales and grants you confidence.<br/><strong>Prerequisites:</strong> Good alignment, <Link to="/race/kobold">kobold</Link>.<br/><strong>Benefit:</strong> Your scales take on a metallic sheen appropriate for that of a good-aligned metallic dragon who shares any existing energy affinity you possess, or whom you have chosen to emulate. You gain a +2 circumstance bonus on Diplomacy checks when interacting with good creatures.</p>
<p>In addition, your Charisma is considered 2 points higher for the purposes of <Link to="/ability/channel_positive_energy">channeling positive energy</Link>.</p>
</>};
const _redemption = {title: "Redemption", jsx: <><h2 id="feat-redemption-redemption-story">Redemption (Story)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_campaign">Ultimate Campaign pg. 71</Link></p>
<p>Your past failure haunts you and drives you on.<br/><strong>Prerequisites:</strong> You must have lost class features by violating the code of conduct of a class that possesses such a code, or have the Dishonored Family <Link to="/rule/birth_circumstances_and_more">background</Link>.<br/><strong>Benefit:</strong> As an immediate action, you can add a +1 bonus to the result of an ability check, attack roll, saving throw, or skill check you have just rolled by becoming <Link to="/misc/shaken">shaken</Link> for 1 minute. You must choose before the result is revealed.<br/><strong>Goal:</strong> Regain any lost class features and complete a quest to prove your worth. In the course of completing this quest, you must decisively defeat a challenging foe. The quest should relate in some fashion to the transgression that removed your class abilities or led to you being disgraced.<br/><strong>Completion Benefit:</strong> You gain the ability to reroll a failed saving throw once per day. You must keep the result of the second roll, even if it is lower.</p>
</>};
const _redirect_attack = {title: "Redirect Attack", jsx: <><h2 id="feat-redirect_attack-redirect-attack-combat">Redirect Attack (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/melee_tactics_toolbox">Melee Tactics Toolbox pg. 7</Link></p>
<p>When you dodge an attack, you can deflect it toward another opponent.<br/><strong>Prerequisites:</strong> Dex 15, Int 15, <Link to="/feat/dodge">Dodge</Link>.<br/><strong>Benefit:</strong> Once per turn, when an opponent only you threaten fails an attack against you, you can redirect the attack to target another foe. The new target must be adjacent to you and within reach of the opponent that missed you. Attempt a combat maneuver check; if the result exceeds both the Combat Maneuver Defense of the opponent who missed you and the Armor Class of the new target, the attack strikes and deals its normal damage.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-redirect_attack--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-redirect_attack-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/armor_masters_handbook">Armor Master's Handbook pg. 21</Link><br/>You can spend up to 5 stamina points to grant yourself a bonus on the combat maneuver check equal to the number of stamina points you spent.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _redirected_shot = {title: "Redirected Shot", jsx: <><h2 id="feat-redirected_shot-redirected-shot-combat-grit">Redirected Shot (Combat, Grit)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_combat">Inner Sea Combat pg. 17</Link></p>
<p>You can redirect your allies' poorly aimed ranged attacks with incredible accuracy.<br/><strong>Prerequisites:</strong> <Link to="/feat/amateur_gunslinger">Amateur Gunslinger</Link> or the grit class feature, <Link to="/feat/deadly_aim">Deadly Aim</Link>, <Link to="/feat/precise_shot">Precise Shot</Link>.<br/><strong>Benefit:</strong> As long as you have at least 1 grit point, after an ally has made a ranged attack roll but before the results of the roll have been revealed, you can fire a loaded firearm at the volley as it moves toward its target, redirecting its path. Make an attack roll using your highest attack bonus, and use your result in place of your ally's original attack roll. On a successful hit, your ally's attack deals damage as normal. You may perform this action a number of times per round up to your Wisdom bonus (minimum 1).</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-redirected_shot--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-redirected_shot-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/weapon_masters_handbook">Weapon Master's Handbook pg. 25</Link><br/>By spending 4 stamina points, you can use this feat an additional time per round.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _redistributed_might = {title: "Redistributed Might", jsx: <><h2 id="feat-redistributed_might-redistributed-might-combat">Redistributed Might (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 26</Link></p>
<p>You've gained enough control over your body to translate strength into swiftness.<br/><strong>Prerequisites:</strong> Con 13, Wis 13, <Link to="/feat/exotic_weapon_proficiency">Exotic Weapon Proficiency</Link> (aldori dueling sword), <Link to="/feat/iron_will">Iron Will</Link>, base attack bonus +4.<br/><strong>Benefit:</strong> Whenever an effect would grant you an enhancement or morale bonus to your Strength score (such as via <Link to="/spell/bulls_strength">bull's strength</Link> or a <Link to="/class/skald">skald's</Link> inspired rage performance), you can instead apply that bonus to your Dexterity score. You make this choice when you first gain the bonus. The bonus type does not change.</p>
</>};
const _reflexive_caster = {title: "Reflexive Caster", jsx: <><h2 id="feat-reflexive_caster-reflexive-caster">Reflexive Caster</h2>
<p><strong>Sources</strong> <Link to="/source/dirty_tactics_toolbox">Dirty Tactics Toolbox pg. 13</Link></p>
<p>You are ready to defend yourself with a spell at a moment's notice.<br/><strong>Prerequisites:</strong> <Link to="/feat/combat_reflexes">Combat Reflexes</Link>, caster level 5th.<br/><strong>Benefit:</strong> If you fail a Perception check that results in you being unable to act in a surprise round, you still roll initiative normally. You can act on your initiative count in the surprise round, but can only take a standard action to cast an abjuration spell that targets only yourself.</p>
</>};
const _reflexive_crystalline_dust = {title: "Reflexive Crystalline Dust", jsx: <><h2 id="feat-reflexive_crystalline_dust-reflexive-crystalline-dust">Reflexive Crystalline Dust</h2>
<p><strong>Sources</strong> <Link to="/source/plane_hoppers_handbook">Plane-Hopper's Handbook pg. 15</Link></p>
<p>Vigilance has taught you to manifest your crystalline dust the instant you sense danger.<br/><strong>Prerequisites:</strong> <Link to="/feat/swift_crystalline_dust">Swift Crystalline Dust</Link>, <Link to="/race/aphorite">aphorite</Link>, crystalline dust racial trait.<br/><strong>Benefit:</strong> You can activate your crystalline dust ability as an immediate action when you are targeted by an attack.</p>
</>};
const _reflexive_interception = {title: "Reflexive Interception", jsx: <><h2 id="feat-reflexive_interception-reflexive-interception-combat">Reflexive Interception (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 219</Link></p>
<p>The animal can defend its master with lightning speed.<br/><strong>Prerequisites:</strong> <Link to="/feat/intercept_blow">Intercept Blow</Link>, base attack bonus +3, <Link to="/sidekick/animal_companion">animal companion</Link>, <Link to="/ability/evasion">evasion</Link>.<br/><strong>Benefit:</strong> Whenever the animal companion is adjacent to its master and its master is attempts a Reflex save, the animal companion can expend an attack of opportunity as a free action, even if it isn't its turn, to attempt a Reflex save to intervene. When using this ability, the animal companion loses the benefits of evasion (and <Link to="/ability/improved_evasion">improved evasion</Link> if it has it), but if the animal companion succeeds at its saving throw, its master gains the benefit of the animal companion's evasion (or improved evasion if it has it).</p>
</>};
const _reflexive_trick = {title: "Reflexive Trick", jsx: <><h2 id="feat-reflexive_trick-reflexive-trick-trick">Reflexive Trick (Trick)</h2>
<p><strong>Sources</strong> <Link to="/source/psychic_anthology">Psychic Anthology pg. 17</Link></p>
<p>You are able to implant tricks in yourself in the blink of an eye.<br/><strong>Prerequisites:</strong> Mesmerist tricks class feature.<br/><strong>Benefit:</strong> Whenever the triggering condition for one mesmerist trick that you have not implanted in yourself occurs, you can implant that trick in yourself as an immediate action. You can then immediately trigger the mesmerist trick as if it were implanted in you when the triggering condition occurred. You can't use this ability if you have already implanted the maximum number of mesmerist tricks in yourself.</p>
</>};
const _regenerate_muscles = {title: "Regenerate Muscles", jsx: <><h2 id="feat-regenerate_muscles-regenerate-muscles">Regenerate Muscles</h2>
<p><strong>Sources</strong> <Link to="/source/monster_codex">Monster Codex pg. 224</Link></p>
<p>You use your powerful metabolism to temporarily increase the strength of your muscles, but doing so costs you your regeneration powers.<br/><strong>Prerequisites:</strong> <Link to="/feat/power_attack">Power Attack</Link>, <Link to="/umr/regeneration">regeneration</Link>, <Link to="/monster/troll">troll</Link>.<br/><strong>Benefit:</strong> As a free action, you can make your regeneration stop working for 1 minute and gain a +2 enhancement bonus to your Strength. You lose your regeneration ability while you benefit from this bonus to Strength and for 1 minute afterward. You can end this ability early as a free action. You can activate this ability only if your regeneration is functioning.</p>
</>};
const _reinforced_crafting = {title: "Reinforced Crafting", jsx: <><h2 id="feat-reinforced_crafting-reinforced-crafting-item-creation">Reinforced Crafting (Item Creation)</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_wastes">People of the Wastes pg. 27</Link></p>
<p>Your magical creations are hardier than most.<br/><strong>Prerequisites:</strong> <Link to="/feat/craft_magic_arms_and_armor">Craft Magic Arms and Armor</Link>, ability to cast <Link to="/spell/make_whole">make whole</Link> or <Link to="/spell/mending">mending</Link>.<br/><strong>Benefit:</strong> When you craft a magic weapon, magic armor, or magic shield, you can add a fortifying element to the item. This increases the item's total construction cost by 10%. If it's a weapon, when it becomes <Link to="/misc/broken">broken</Link>, the penalty to attack and damage rolls is reduced to -1 (this can never reduce a broken weapon's penalty to attack and damage to 0 or a positive number). If it's a suit of armor or a shield, when it becomes broken, the bonus it grants to AC is reduced by one-quarter, rounding down. Other drawbacks of the broken condition to weapons, armor, and shields still apply as normal.<br/><strong>Normal:</strong> A broken weapon imposes a -2 penalty on attack and damage rolls. The bonus a broken suit of armor or a broken shield grants to AC is halved.</p>
</>};
const _reject_poison = {title: "Reject Poison", jsx: <><h2 id="feat-reject_poison-reject-poison">Reject Poison</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 215</Link>, <Link to="/source/faiths_of_corruption">Faiths of Corruption pg. 24</Link></p>
<p>You are a careful poisoner, and know how to protect yourself against exposure to the ill effects of most substances.<br/><strong>Prerequisites:</strong> Con 13, <Link to="/ability/poison_use">poison use</Link> class feature, worshiper of <Link to="/faith/norgorber">Norgorber</Link>.<br/><strong>Benefit:</strong> Whenever you fail the initial saving throw against poison, you have a 20% chance of naturally rejecting the toxin, negating its effects and wasting its use.</p>
</>};
const _relentless_cheer = {title: "Relentless Cheer", jsx: <><h2 id="feat-relentless_cheer-relentless-cheer-teamwork">Relentless Cheer (Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_races">Inner Sea Races pg. 208</Link></p>
<p>Your undying optimism keeps you and your companions going even when things get rough.<br/><strong>Prerequisites:</strong> <Link to="/race/halfling">Halfling</Link>, fearless and halfling luck racial traits.<br/><strong>Benefit:</strong> Adjacent allies who also have this feat gain a +1 morale bonus on all saving throws. This bonus increases to +3 on saving throws against fear.</p>
</>};
const _relentless_shot = {title: "Relentless Shot", jsx: <><h2 id="feat-relentless_shot-relentless-shot-combat">Relentless Shot (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ranged_tactics_toolbox">Ranged Tactics Toolbox pg. 7</Link></p>
<p>You keep your aim steady on a downed foe.<br/><strong>Prerequisites:</strong> <Link to="/feat/point_blank_shot">Point-Blank Shot</Link>, base attack bonus +6.<br/><strong>Benefit:</strong> When you successfully <Link to="/rule/trip">trip</Link> an opponent within 30 feet with a ranged attack, you threaten that opponent until your next turn. You can make attacks of opportunity against that opponent with ranged weapons. This effect ends if you attack another target or the opponent moves from its current square.<br/><strong>Normal:</strong> While wielding a ranged weapon, you threaten no squares and cannot make attacks of opportunity with that weapon.</p>
</>};
const _relic_breaker = {title: "Relic Breaker", jsx: <><h2 id="feat-relic_breaker-relic-breaker-combat">Relic Breaker (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/path_of_the_hellknight">Path of the Hellknight pg. 39</Link></p>
<p>You are furious when destroying dangerous objects.<br/><strong>Prerequisites:</strong> Str 13, <Link to="/feat/gate_breaker">Gate Breaker</Link>, <Link to="/feat/improved_sunder">Improved Sunder</Link>, <Link to="/feat/power_attack">Power Attack</Link>, base attack bonus +1.<br/><strong>Benefit:</strong> Whenever you <Link to="/rule/sunder">sunder</Link> a held object, its bearer must succeed at a Reflex saving throw or the bearer <Link to="/rule/catch_on_fire">catches on fire</Link> (taking 1d6 points of fire damage immediately, and an additional 1d6 points of fire damage each subsequent round the creature fails a Reflex saving throw). When your total Hit Dice reach 5, this damage increases by 1d6, and it increases by 1d6 every 5 levels thereafter, to a maximum of 5d6 at 20th level. The saving throw's DC is equal to 10 + 1/2 your HD + your Charisma modifier.</p>
</>};
const _relic_familiarity = {title: "Relic Familiarity", jsx: <><h2 id="feat-relic_familiarity-relic-familiarity">Relic Familiarity</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_dragons">Legacy of Dragons pg. 19</Link></p>
<p>Your clan had an impressive collection of ancient artifacts, and you often see things on your journey that remind you of items in the clan hoard.<br/><strong>Prerequisites:</strong> <Link to="/race/wyvaran">Wyvaran</Link>.<br/><strong>Benefit:</strong> You gain a +2 bonus on Appraise checks to determine an item's value and on Spellcraft checks to determine an item's magic properties. For every 5 points by which you exceed the DC, you can determine additional details about the item at the GM's discretion, such as its country of origin, the crafter's race, techniques employed in its creation, or whether it has any historical significance.</p>
</>};
const _religious_pilgrim = {title: "Religious Pilgrim", jsx: <><h2 id="feat-religious_pilgrim-religious-pilgrim">Religious Pilgrim</h2>
<p><strong>Sources</strong> <Link to="/source/osirion_land_of_the_pharaohs">Osirion, Land of the Pharaohs pg. 29</Link></p>
<p>You are a religious pilgrim who often journeys great distances to holy sites of your faith. You take solace in fulfilling your religious purpose and vows, and those you meet respect your dedication and faithfulness.<br/><strong>Prerequisites:</strong> Knowledge (geography) 2 ranks, Knowledge (religion) 4 ranks.<sup><InnerLink showBacklink="backlink-feat-religious_pilgrim-ref-P-1" id="feat-religious_pilgrim-ref-P-1" data-hash-target to="feat-religious_pilgrim-P">1</InnerLink></sup><br/><strong>Benefit:</strong> You gain a +1 bonus to Will saves, Diplomacy checks, and Survival checks. If you are good, this is a sacred bonus; if you are evil, it's profane. Neutral characters must choose when taking this feat whether the bonus is sacred or profane (if you <Link to="/ability/channel_energy">channel positive or negative energy</Link> you must choose the same type as your channeling type). These bonuses increase to +2 if you are on ground that is consecrated to your faith (under the effects of <Link to="/spell/consecrate">consecrate</Link>, <Link to="/spell/desecrate">desecrate</Link>, <Link to="/spell/hallow">hallow</Link>, or <Link to="/spell/unhallow">unhallow</Link> cast by someone of your religion).</p>
<p>You may purchase non-magical religious items (including holy water) at a 20% discount.</p>
<section data-footnotes>
<h3 id="feat-religious_pilgrim-label">Footnotes</h3>
<ol>
<li id="feat-religious_pilgrim-P">
<p>This source was printed for 3.5; Pathfinder Society play reduced the skill rank prerequisites by 3. consult your GM if you wish to use the lower prerequisites. <InnerLink id="backlink-feat-religious_pilgrim-ref-P-1" data-hash-target to="feat-religious_pilgrim-ref-P-1" aria-label="Back to reference P-1">↩</InnerLink></p>
</li>
</ol>
</section>
</>};
const _remote_bomb = {title: "Remote Bomb", jsx: <><h2 id="feat-remote_bomb-remote-bomb">Remote Bomb</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>You can set off your delayed bombs at great distances.<br/><strong>Prerequisites:</strong> Delayed bomb discovery.<br/><strong>Benefit:</strong> The maximum delay for your <Link to="/discovery/delayed_bomb">delayed bombs</Link> increases to a number of minutes equal to your level.</p>
<p>If you have line of effect to your delayed bomb, you may detonate it earlier than its preset time by making a DC 20 Intelligence check; the DC increases by +1 for every 10 feet of distance between you and the bomb.</p>
</>};
const _rending_claws = {title: "Rending Claws", jsx: <><h2 id="feat-rending_claws-rending-claws-combat">Rending Claws (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>Your claw attacks do greater harm to your enemy.<br/><strong>Prerequisites:</strong> Str 13, two claw natural weapon attacks, base attack bonus +6.<br/><strong>Benefit:</strong> If you hit a creature with two claw attacks in the same turn, the second claw attack deals an additional 1d6 points of damage. This damage is <Link to="/misc/precision_damage">precision damage</Link> and is not multiplied on a critical hit. You can use this feat once per round.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-rending_claws--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-rending_claws-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you make two claw attacks but hit with only one, you can spend 5 stamina points to deal the precision damage granted by this feat anyway.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _rending_fury = {title: "Rending Fury", jsx: <><h2 id="feat-rending_fury-rending-fury-combat">Rending Fury (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>You easily tear your enemies limb from limb with your natural attacks.<br/><strong>Prerequisites:</strong> Base attack bonus +6, <Link to="/umr/rend">rend</Link> special attack.<br/><strong>Benefit:</strong> You deal rend damage if you hit with half the normal natural attacks your rend requires. For example, a <Link to="/family/troll">troll</Link> that has this feat can rend when it hits with one claw attack, while a <Link to="/monster/girallon">girallon</Link> that has this feat must hit one target with two claw attacks to rend. You can only make this rend attack once per round.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-rending_fury--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-rending_fury-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you make a rend attack, you can spend up to 5 stamina points to deal an amount of additional damage equal to double the number of stamina points you spent.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _rending_swarm = {title: "Rending Swarm", jsx: <><h2 id="feat-rending_swarm-rending-swarm-combat-teamwork">Rending Swarm (Combat, Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_beast">Blood of the Beast pg. 23</Link></p>
<p>Together, you and your allies tear through enemies' defenses.<br/><strong>Prerequisites:</strong> Dex 15, <Link to="/feat/rat_stack">Rat Stack</Link>, swarming racial trait.<br/><strong>Benefit:</strong> You gain a +1 bonus on all melee damage rolls for each allied creature you share a square with that also has this feat.</p>
<p>If two or more allies sharing a square have this feat and hit the same adjacent creature in a round, they tear it in different directions, dealing additional damage at the end of the round. This rend attack deals an amount of damage equal to 1d6 + the highest Strength modifier of all qualifying allies in the same square who struck the target this round.</p>
</>};
const _renown = {title: "Renown", jsx: <><h2 id="feat-renown-renown">Renown</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_society_primer">Pathfinder Society Primer pg. 9</Link></p>
<p>Word of your pre-Pathfinder accomplishments precedes you, and you know how to make the most of your previous reputation.<br/><strong>Benefit:</strong> When in a settlement of 5,000 people or more, treat your <Link to="/rule/reputation_and_fame">Fame</Link> score as 2 higher for the purposes of qualifying for <Link to="/rule/faction_prestige">Prestige Awards</Link> or purchasing equipment.</p>
<p>This feat doesn't grant you any additional Prestige Points.</p>
<p><strong>Normal:</strong> Your Fame score is determined by the total number of Prestige Points earned over the course of your career.</p>
</>};
const _repast_of_heroes = {title: "Repast of Heroes", jsx: <><h2 id="feat-repast_of_heroes-repast-of-heroes">Repast of Heroes</h2>
<p><strong>Sources</strong> <Link to="/source/wilderness_origins">Wilderness Origins pg. 12</Link></p>
<p>Your natural spells are significantly increased, enabling you to feed and heal others.<br/><strong>Prerequisites:</strong> Con 15, character level 8th, <Link to="/race/ghoran">ghoran</Link>, natural magic racial trait.<br/><strong>Benefit:</strong> Once per week, you can cast <Link to="/spell/heroes_feast">heroes' feast</Link> as a spell-like ability with a caster level equal to your character level. If you do so, you lose access to the spells normally granted by the natural magic racial trait for the next 48 hours.</p>
</>};
const _repositioning_strike = {title: "Repositioning Strike", jsx: <><h2 id="feat-repositioning_strike-repositioning-strike-combat">Repositioning Strike (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>Your critical hits can move your foes where you wish.<br/><strong>Prerequisites:</strong> Int 13, <Link to="/feat/combat_expertise">Combat Expertise</Link>, <Link to="/feat/improved_reposition">Improved Reposition</Link>, base attack bonus +9.<br/><strong>Benefit:</strong> Whenever you score a critical hit with a melee attack, you can move your opponent, in addition to the normal damage dealt by the attack. If your confirmation roll exceeds your opponent's CMD, you may move your opponent as if from the <Link to="/rule/reposition">reposition</Link> combat maneuver. This does not provoke an attack of opportunity.<br/><strong>Normal:</strong> You must perform a reposition combat maneuver to reposition an opponent.<br/><strong>Special:</strong> You can only apply the effects of one of the following feats to a given critical hit: <Link to="/feat/bull_rush_strike">Bull Rush Strike</Link>, <Link to="/feat/disarming_strike">Disarming Strike</Link>, Repositioning Strike, <Link to="/feat/sundering_strike">Sundering Strike</Link>, or <Link to="/feat/tripping_strike">Tripping Strike</Link>. You may choose to use this feat after you make your confirmation roll.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-repositioning_strike--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-repositioning_strike-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you fail to confirm a critical hit with a melee attack, you can spend 2 stamina points to attempt to reposition the target anyway. If you do, reroll the confirmation roll and use it to determine if the reposition attempt exceeds the opponent's CMD. This reroll is used only for the reposition combat maneuver; it can't cause the critical hit to be confirmed. You still can't make the attempt if the target is immune to critical hits.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _resilient_armor = {title: "Resilient Armor", jsx: <><h2 id="feat-resilient_armor-resilient-armor">Resilient Armor</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 155</Link></p>
<p>When you enhance your armor or shield, you gain a measure of damage reduction.<br/><strong>Prerequisites:</strong> Divine bond (armor or shield), or sacred armor class feature.<br/><strong>Benefit:</strong> While your armor or shield is under the effect of your divine bond or your sacred armor ability, you gain an amount of damage reduction equal to your armor's enhancement bonus (including the bonus from your divine bond or sacred armor) against the first attack to strike you in each round. An <Link to="/eq-material/adamantine">adamantine</Link> weapon overcomes this damage reduction, but any attack against you made with such a weapon does not count against this effect's duration.</p>
</>};
const _resilient_brute = {title: "Resilient Brute", jsx: <><h2 id="feat-resilient_brute-resilient-brute">Resilient Brute</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 57</Link></p>
<p>You absorb punishment others find deadly.<br/><strong>Prerequisites:</strong> <Link to="/race/half_orc">Half-orc</Link> or <Link to="/race/orc">orc</Link>.<br/><strong>Benefit:</strong> Once per day, when a creature confirms a critical hit against you, you may treat half the damage as nonlethal damage. You cannot use this ability if you are immune to nonlethal damage. When your base attack bonus reaches +10, you may use this ability an additional time per day.</p>
</>};
const _resilient_eidolon = {title: "Resilient Eidolon", jsx: <><h2 id="feat-resilient_eidolon-resilient-eidolon">Resilient Eidolon</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>Your link with your eidolon is strong enough that it can remain with you for a short time after you fall unconscious or are killed.<br/><strong>Prerequisites:</strong> Eidolon class feature.<br/><strong>Benefit:</strong> If you are knocked unconscious, fall asleep, or are killed, your <Link to="/sidekick/eidolon">eidolon</Link> remains for a number of rounds equal to your summoner level before it is banished. If you are brought back to consciousness before this duration expires, your eidolon is not banished. If the duration expires before you are brought back to consciousness, your eidolon is banished normally.<br/><strong>Normal:</strong> An eidolon is immediately banished when its summoner is unconscious, asleep, or killed.</p>
</>};
const _resistance_mastery = {title: "Resistance Mastery", jsx: <><h2 id="feat-resistance_mastery-resistance-mastery-item-mastery">Resistance Mastery (Item Mastery)</h2>
<p><strong>Sources</strong> <Link to="/source/magic_tactics_toolbox">Magic Tactics Toolbox pg. 30</Link></p>
<p>You can protect yourself from harm by using abjuration magic items.<br/><strong>Prerequisites:</strong> Use Magic Device 3 ranks, base Fortitude saving throw bonus +3.<br/><strong>Benefit:</strong> Once per day, you can meditate for 10 minutes in order to use magic armor or a wondrous item that has an abjuration spell of 2nd level or higher listed in its construction requirements and that occupies a slot on your body to gain a defensive benefit. This benefit can be either a +1 resistance bonus on all saving throws or 5 points of energy resistance against one energy type (acid, cold, electricity, fire, or sonic). This benefit lasts for 24 hours. You must wear the item in order to gain this benefit; if the item is removed before this feat's benefit ends, the benefit is immediately lost and cannot be regained until 24 hours have passed since the feat's last activation. The resistance bonus granted by this feat increases by 1 or the energy resistance increases by 5 when your base Fortitude save bonus reaches +6, +9, and +12. You can gain only one benefit from this feat at a time.</p>
</>};
const _resisting_grappler = {title: "Resisting Grappler", jsx: <><h2 id="feat-resisting_grappler-resisting-grappler-combat">Resisting Grappler (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/monster_hunters_handbook">Monster Hunter's Handbook pg. 7</Link></p>
<p>You are especially adept at fighting off the grabbing appendages of aberrations and other tentacled horrors.<br/><strong>Prerequisites:</strong> Dex 13.<br/><strong>Benefit:</strong> When a creature hits you with a melee attack and attempts to use the <Link to="/umr/grab">grab</Link> ability, it provokes an attack of opportunity from you unless it has the <Link to="/feat/improved_grapple">Improved Grapple</Link> feat. If you hit the opponent with your attack, treat the damage you deal as 5 higher when calculating the penalty on the attacker's combat maneuver check to grapple you.<br/><strong>Normal:</strong> Creatures using the grab ability does not provoke attacks of opportunity.</p>
</>};
const _resolute_rager = {title: "Resolute Rager", jsx: <><h2 id="feat-resolute_rager-resolute-rager">Resolute Rager</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 142</Link></p>
<p>Fear passes quickly while you are raging.<br/><strong>Prerequisites:</strong> <Link to="/race/orc">Orc</Link>, rage class feature.<br/><strong>Benefit:</strong> While raging, when under the effect of a fear effect that allows a saving throw, you can make a new saving throw against that fear effect at the start of each of your turns before acting. If you make the new save, the fear effect ends.</p>
</>};
const _respectful_prey = {title: "Respectful Prey", jsx: <><h2 id="feat-respectful_prey-respectful-prey">Respectful Prey</h2>
<p><strong>Sources</strong> <Link to="/source/haunted_heroes_handbook">Haunted Heroes Handbook pg. 5</Link></p>
<p>You have learned to assuage monstrous predators with special offerings.<br/><strong>Benefit:</strong> A number of times per day equal to 3 + your Wisdom modifier, you can prepare a special offering. This takes 5 minutes and at least 5 gp worth of foodstuffs, spices, and other ingredients; a prepared offering lasts 8 hours before spoiling. You can present this offering to a non-humanoid creature (even one which doesn't normally consume food) as a standard action. The offering's ingredients must be worth at least 5 gp &times; the creature's CR. This offering improves its attitude toward you by one step unless it succeeds at a Will save (DC = 10 + 1/2 your level + your Wisdom modifier). This attitude adjustment lasts only 5 minutes unless the creature's attitude is adjusted further during that time, such as via the Diplomacy skill. A specific creature cannot be affected by an offering made in this way more than once per 24 hours.</p>
</>};
const _restoration_mastery = {title: "Restoration Mastery", jsx: <><h2 id="feat-restoration_mastery-restoration-mastery-item-mastery">Restoration Mastery (Item Mastery)</h2>
<p><strong>Sources</strong> <Link to="/source/magic_tactics_toolbox">Magic Tactics Toolbox pg. 31</Link></p>
<p>You can heal more than just injuries of the flesh.<br/><strong>Prerequisites:</strong> Heal 5 ranks, Use Magic Device 5 ranks, base Fortitude saving throw bonus +3.<br/><strong>Benefit:</strong> You can cause an item that has a conjuration (healing) spell of 2nd level or higher listed in its construction requirements to cast <Link to="/spell/lesser_restoration">lesser restoration</Link>. If you have 9 ranks in both Heal and Use Magic Device, you can instead cause an item that has a conjuration (healing) spell of 3rd level or higher listed in its construction requirements to cast either <Link to="/spell/remove_blindness_deafness">remove blindness/deafness</Link> or <Link to="/spell/remove_paralysis">remove paralysis</Link>. You can use this feat once per day, plus an additional time per day when your base Fortitude save bonus reaches +9 and +12.</p>
</>};
const _restorative_vigor = {title: "Restorative Vigor", jsx: <><h2 id="feat-restorative_vigor-restorative-vigor-combat">Restorative Vigor (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/healers_handbook">Healer's Handbook pg. 15</Link></p>
<p>You can recover from additional kinds of damage using your vigor.<br/><strong>Prerequisites:</strong> Con 15, <Link to="/feat/combat_vigor">Combat Vigor</Link>, character level 8th.<br/><strong>Benefit:</strong> Your vigor pool gains 1 vigor point. Whenever you spend vigor points, you can recover from 1d3 points of ability score damage from one physical ability score (Strength, Dexterity, or Constitution) instead of regaining 1d6 hit points. You can choose separately for each vigor point spent. For example, if you spend 2 vigor points, you could regain 2d6 hit points; recover 2d3 points of ability damage from up to two physical ability scores total; or regain 1d6 hit points and recover from 1d3 points of ability damage from one physical ability score.</p>
</>};
const _retributive_kick = {title: "Retributive Kick", jsx: <><h2 id="feat-retributive_kick-retributive-kick-weapon-mastery">Retributive Kick (Weapon Mastery)</h2>
<p><strong>Sources</strong> <Link to="/source/weapon_masters_handbook">Weapon Master's Handbook pg. 22</Link></p>
<p>You can use your weapon attacks to set up a foe for an unarmed strike.<br/><strong>Prerequisites:</strong> <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>, base attack bonus +5, weapon training class feature with a melee weapon.<br/><strong>Benefit:</strong> When you make a full attack with an appropriate melee weapon and your first attack misses or is blocked, deflected, parried, or otherwise caused to not hit the target, you can immediately make an unarmed attack against the same target with the same attack bonus. You then cannot make any more attacks as part of that full attack.</p>
</>};
const _retributive_summoning = {title: "Retributive Summoning", jsx: <><h2 id="feat-retributive_summoning-retributive-summoning">Retributive Summoning</h2>
<p><strong>Sources</strong> <Link to="/source/plane_hoppers_handbook">Plane-Hopper's Handbook pg. 6</Link></p>
<p>Your training in counterspelling summons is so extensive that you can redirect some of your foes' power to call forth your own allies.<br/><strong>Prerequisites:</strong> <Link to="/feat/spell_focus">Spell Focus</Link> (conjuration) or counter summons class feature.</p>
<p>When you successfully <Link to="/rule/counterspells">counter</Link> a summoning spell with <Link to="/spell/dispel_magic">dispel magic</Link> or your own <Link to="/spell/summon_monster">summon monster</Link> spell, you can immediately summon nonevil creatures as if you had just finished casting a summon monster spell of 2 levels lower than the countered summoning spell.</p>
</>};
const _returning_throw = {title: "Returning Throw", jsx: <><h2 id="feat-returning_throw-returning-throw-combat-teamwork">Returning Throw (Combat, Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_races">Inner Sea Races pg. 208</Link></p>
<p>You have turned your deadly childhood games into a tactical advantage.<br/><strong>Prerequisites:</strong> <Link to="/feat/point_blank_shot">Point-Blank Shot</Link>, <Link to="/feat/precise_shot">Precise Shot</Link>, Sleight of Hand 3 ranks, goblinoid subtype.<br/><strong>Benefit:</strong> Whenever an ally who also has this feat makes an attack with a thrown weapon and misses the target by 4 or less, you can catch the weapon as an immediate action. Both you and your ally must be within 30 feet of the target, and you must be able to trace a line from any part of your space to any part of your ally's space so that the line passes through the target's space. As part of the action to catch the weapon, you can throw it at the target of the original attack. If your target has never seen you perform this maneuver before, it is denied its Dexterity bonus to AC against your attack. You must have at least one hand free to use this feat. You must be aware of the attack and not <Link to="/rule/flat_footed">flat-footed</Link>.</p>
</>};
const _revelation_strike = {title: "Revelation Strike", jsx: <><h2 id="feat-revelation_strike-revelation-strike-combat">Revelation Strike (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>Your unarmed strike brings a revelation down upon your foe.<br/><strong>Prerequisites:</strong> Revelation class feature, <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>.<br/><strong>Benefit:</strong> When you gain this feat, choose one revelation that you can use to affect no more than one opponent. If you make a successful unarmed strike against an opponent, in addition to dealing your unarmed strike damage, you can use a swift action to deliver the effects of the chosen revelation to that opponent. Doing so provokes no attacks of opportunity.<br/><strong>Special:</strong> You can take this feat multiple times. Each time you take it, you apply it to a different qualifying revelation.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-revelation_strike--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-revelation_strike-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>After hitting with an unarmed strike, you can spend 2 stamina points to apply the effects of your chosen revelation as a free action instead of a swift action. If the chosen revelation has unlimited daily uses, this combat trick costs 5 stamina points instead.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _revered_guidance = {title: "Revered Guidance", jsx: <><h2 id="feat-revered_guidance-revered-guidance">Revered Guidance</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_angels">Blood of Angels pg. 25</Link></p>
<p>You were selected by your celestial ancestor to be a guide for a chosen people, and serve as a beacon of hope in times of despair.<br/><strong>Prerequisites:</strong> <Link to="/race/aasimar">Aasimar</Link>, must be taken at 1st level.<br/><strong>Benefit:</strong> Select one of the following creature subtypes: dwarf, elf, gnome, halfling, human, or orc. You gain a +4 racial bonus on Diplomacy checks made to influence creatures of the selected subtype.</p>
</>};
const _reverse_somersault_throw = {title: "Reverse Somersault Throw", jsx: <><h2 id="feat-reverse_somersault_throw-reverse-somersault-throw-combat">Reverse Somersault Throw (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/martial_arts_handbook">Martial Arts Handbook pg. 24</Link></p>
<p>You drag your opponent off balance, then use his momentum to fling him over your head.<br/><strong>Prerequisites:</strong> Str 13, <Link to="/feat/improved_drag">Improved Drag</Link>, <Link to="/feat/power_attack">Power Attack</Link>.<br/><strong>Benefit:</strong> When you succeed at a <Link to="/rule/drag">drag</Link> combat maneuver check, at the end of your movement, you can fall <Link to="/rule/prone">prone</Link> to launch your target over your head. If you do, you move the target of your drag combat maneuver into the space adjacent to you that is opposite its position at the end of your movement, and the target falls prone in that square or squares. You can't use this ability to move a creature into a square that is occupied by a solid object or obstacle. If there would not be enough room for the creature in its new position, the ability fails and the creature is not moved.</p>
</>};
const _reverse_feint = {title: "Reverse-Feint", jsx: <><h2 id="feat-reverse_feint-reverse-feint-combat">Reverse-Feint (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 142</Link></p>
<p>You can goad an opponent into attacking you in order to make your counter attack all the more powerful.<br/><strong>Prerequisites:</strong> <Link to="/feat/toughness">Toughness</Link>, base attack bonus +1, <Link to="/race/orc">orc</Link>.<br/><strong>Benefit:</strong> As a move action, you can leave a gap in your defenses for one adjacent opponent to use. If the opponent attacks you on its next turn, it gains a +4 bonus on its attack roll. Whether or not the opponent successfully hits, you may attack it as an immediate action with a single melee attack, gaining a +2 bonus on your attack roll.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-reverse_feint--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-reverse_feint-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>You can spend 2 stamina points to make the attack granted by this feat as a free action rather than an immediate action. You can still make the attack only once per use of this feat.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _reviving_channel = {title: "Reviving Channel", jsx: <><h2 id="feat-reviving_channel-reviving-channel">Reviving Channel</h2>
<p><strong>Sources</strong> <Link to="/source/distant_realms">Distant Realms pg. 33</Link></p>
<p>You can target an unconscious ally to gain additional benefit from your channeled energy.<br/><strong>Prerequisites:</strong> <Link to="/ability/channel_energy">Channel energy</Link> 3d6.<br/><strong>Benefit:</strong> When you use channel energy, you can focus on one creature within range that would be healed by your channel energy whose hit points are below 0. When you do so, no other creatures are healed, but the target creature is restored to 0 hit points before the normal healing takes effect.</p>
</>};
const _reward_of_grace = {title: "Reward of Grace", jsx: <><h2 id="feat-reward_of_grace-reward-of-grace">Reward of Grace</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>When you lay on hands, divine energy ripples through you, granting you grace.<br/><strong>Prerequisites:</strong> <Link to="/ability/lay_on_hands">Lay on hands</Link> class feature.<br/><strong>Benefit:</strong> Each time you use your lay on hands ability, you gain a +1 sacred bonus on all attack rolls for 1 round.</p>
</>};
const _reward_of_life = {title: "Reward of Life", jsx: <><h2 id="feat-reward_of_life-reward-of-life">Reward of Life</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>When you lay on hands, you are also healed.<br/><strong>Prerequisites:</strong> <Link to="/ability/lay_on_hands">Lay on hands</Link> class feature.<br/><strong>Benefit:</strong> Each time you use your lay on hands ability to heal a creature other than yourself, you heal a number of hit points equal to your Charisma bonus. This ability has no effect if you use lay on hands to harm undead.</p>
</>};
const _reward_of_the_faithful = {title: "Reward of the Faithful", jsx: <><h2 id="feat-reward_of_the_faithful-reward-of-the-faithful">Reward of the Faithful</h2>
<p><strong>Sources</strong> <Link to="/source/divine_anthology">Divine Anthology pg. 11</Link></p>
<p>Your intense belief in your deity allows you to benefit more from divine magic he or she provides.<br/><strong>Prerequisites:</strong> Knowledge (religion) 1 rank, alignment must match that of your worshiped deity.<br/><strong>Benefit:</strong> Whenever you are the only target of a divine spell cast by a follower of your chosen deity other than you, the spell's caster level is treated as though it were 2 higher than it actually is. Additionally, whenever you regain hit points as a result of a worshiper of your deity other than you <Link to="/ability/channel_energy">channeling energy</Link> or casting a <em>cure</em> spell, you regain 1 additional hit point per die rolled for the healing gained.</p>
</>};
const _rhabdomancy = {title: "Rhabdomancy", jsx: <><h2 id="feat-rhabdomancy-rhabdomancy">Rhabdomancy</h2>
<p><strong>Sources</strong> <Link to="/source/occult_origins">Occult Origins pg. 24</Link></p>
<p>You have mastered the art of casting sticks, rods, or arrows to uncover secrets and find lost things, gaining insight from the way these objects fall.<br/><strong>Prerequisites:</strong> Knowledge (nature) 3 ranks, Survival 3 ranks.<br/><strong>Benefit:</strong> You can perform the <Link to="/skill/dowsing">dowsing</Link> occult skill unlock even if you can't use psychic magic. If you can cast psychic spells or have the <Link to="/feat/psychic_sensitivity">Psychic Sensitivity</Link> feat, you can use dowsing one additional time per day.</p>
<p>Spending 1 minute casting sticks prior to attempting a Survival check grants you a +2 insight bonus on the check. In addition, you can cast sticks or rods while casting a spell that locates a creature or object (including scrying effects) to increase the caster level of that spell by 1.</p>
</>};
const _rhetorical_flourish = {title: "Rhetorical Flourish", jsx: <><h2 id="feat-rhetorical_flourish-rhetorical-flourish">Rhetorical Flourish</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>You rapidly change topics and employ confusing rhetoric to distract people from your true intent.<br/><strong>Prerequisites:</strong> Cha 13, <Link to="/feat/persuasive">Persuasive</Link>.<br/><strong>Benefit:</strong> When using the Diplomacy skill to make a request or change a creature's attitude, you can use verbal misdirection. To do so, make a Bluff check against that creature. If you succeed, you gain a +4 bonus on your next Diplomacy check against that creature if the check is made within the next minute. If you fail by 5 or more, you instead take a -2 penalty on your next Diplomacy check against that creature.</p>
<p>Alternatively, you can use this feat to retry a single failed Diplomacy check against a creature. You take a -4 penalty on your Bluff check when using Rhetorical Flourish in this way. If you succeed, rather than gaining this feat's normal bonus, you can retry your last Diplomacy check against the creature if that check was made in the past minute.</p>
<div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-rhetorical_flourish--table-0"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Rhetorical Flourish</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>You're supremely skilled at using verbal misdirection and<br/><strong>Prerequisites:</strong> Rhetorical Flourish.<br/><strong>Benefit:</strong> When you successfully use Rhetorical Flourish against a non-mythic creature, the bonus on your Diplomacy check increases by your tier. If the target is a mythic creature, you instead increase the bonus by half your tier.</p>
<p>You can expend one use of mythic power to reroll a single failed Bluff check. You must take the new result even if it is lower.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _rhino_charge = {title: "Rhino Charge", jsx: <><h2 id="feat-rhino_charge-rhino-charge-combat">Rhino Charge (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/sargava_the_lost_colony">Sargava, the Lost Colony pg. 24</Link></p>
<p>Your charges are both violent and unpredictable.<br/><strong>Prerequisites:</strong> <Link to="/feat/power_attack">Power Attack</Link>, <Link to="/feat/improved_bull_rush">Improved Bull Rush</Link>, base attack bonus +5.<br/><strong>Benefit:</strong> You may ready a <Link to="/rule/charge">charge</Link>, though you may only move up to your speed on the charge.<br/><strong>Normal:</strong> Charging is a full-round action and allows you to move twice your speed.</p>
</>};
const _ricochet_shot_deed = {title: "Ricochet Shot Deed", jsx: <><h2 id="feat-ricochet_shot_deed-ricochet-shot-deed-grit">Ricochet Shot Deed (Grit)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>You can ricochet a firearm shot off the wall and still hit your target.<br/><strong>Prerequisites:</strong> Grit class feature or <Link to="/feat/amateur_gunslinger">Amateur Gunslinger</Link> feat, <Link to="/feat/blind_fight">Blind-Fight</Link>.<br/><strong>Benefit:</strong> You can fire a shot at a wall or piece of solid terrain, and have it ricochet off. When you do, use the square immediately in front of the wall or piece of solid terrain to determine line of sight to a target, and this square is considered the new origin square of the attack. Use that square to determine the effects of <Link to="/rule/cover">cover</Link>, and your own square to determine the effects of <Link to="/rule/concealment">concealment</Link>. You can make this shot as long as you have at least 1 grit point. When making this shot, you can spend 1 grit point to ignore the effects of all cover or concealment. You must choose to spend the grit point before you make the attack roll.</p>
</>};
const _ricochet_splash_weapon = {title: "Ricochet Splash Weapon", jsx: <><h2 id="feat-ricochet_splash_weapon-ricochet-splash-weapon">Ricochet Splash Weapon</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>Even when your <Link to="/rule/throw_splash_weapon">thrown splash weapons</Link> miss, they are especially dangerous.<br/><strong>Prerequisites:</strong> Dex 13, <Link to="/feat/throw_anything">Throw Anything</Link>.<br/><strong>Benefit:</strong> Whenever your splash weapon misses and the misdirection roll indicates it lands in a square occupied by a creature, you may make an attack roll (at a -5 penalty) as if you had thrown the splash weapon at that creature. If this attack roll succeeds, the splash weapon hits and the creature takes full damage instead of splash damage. Squares adjacent to this creature still take splash damage as normal.<br/><strong>Normal:</strong> A <Link to="/rule/throw_splash_weapon">thrown splash weapon</Link> that misses deals splash damage in the square where it lands and in adjacent squares.</p>
</>};
const _ricochet_toss = {title: "Ricochet Toss", jsx: <><h2 id="feat-ricochet_toss-ricochet-toss-weapon-mastery">Ricochet Toss (Weapon Mastery)</h2>
<p><strong>Sources</strong> <Link to="/source/weapon_masters_handbook">Weapon Master's Handbook pg. 21</Link></p>
<p>You are able to angle your thrown weapon attacks in such a way that the weapon ricochets and immediately returns to you.<br/><strong>Prerequisites:</strong> <Link to="/feat/quick_draw">Quick Draw</Link>, base attack bonus +6, weapon training class feature with a ranged weapon.<br/><strong>Benefit:</strong> When you make a ranged attack with an appropriate thrown weapon, the weapon returns to your hand immediately after the attack is resolved. This ability does not allow bullets, thrown ammunition such as darts or shuriken, or thrown splash weapons to return to you. Improvised thrown weapons don't return to you unless you have the <Link to="/feat/throw_anything">Throw Anything</Link> feat.</p>
</>};
const _ride_by_attack = {title: "Ride-By Attack", jsx: <><h2 id="feat-ride_by_attack-ride-by-attack-combat">Ride-By Attack (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 132</Link></p>
<p>While mounted and charging, you can move, strike at a foe, and then continue moving.<br/><strong>Prerequisites:</strong> Ride 1 rank, <Link to="/feat/mounted_combat">Mounted Combat</Link>.<br/><strong>Benefit:</strong> When you are mounted and use the <Link to="/rule/charge">charge</Link> action, you may move and attack as if with a standard charge and then move again (continuing the straight line of the charge). Your total movement for the round can't exceed double your mounted speed. You and your mount do not provoke an attack of opportunity from the opponent that you attack.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-ride_by_attack--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-ride_by_attack-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>After making a mounted charge attack using this feat, you can spend 5 stamina points to change the direction of your movement instead of continuing to move in a straight line.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-ride_by_attack--table-1"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Ride-By Attack</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>You can make multiple attacks as you ride past your enemies.<br/><strong>Prerequisites:</strong> Ride-By Attack].<br/><strong>Benefit:</strong> When you successfully strike an opponent as part of a Ride-By Attack, you can continue to make attacks against successive targets. You can make one additional attack per 3 tiers you possess, but you can't make more attacks than you could if you were making a full attack. Successive attacks use the lower bonus for multiple attacks, as when making a full attack. You must move at least 10 feet between each attack.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _righteous_healing = {title: "Righteous Healing", jsx: <><h2 id="feat-righteous_healing-righteous-healing">Righteous Healing</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>Your healing spells are more potent when you have a judgment active.<br/><strong>Prerequisites:</strong> Judgment class feature.<br/><strong>Benefit:</strong> If you cast a <em>cure</em> spell while you have a judgment active, each target regains 1 extra hit point from the <em>cure</em> spell + 1 hit point per three inquisitor levels you possess.</p>
</>};
const _righteous_orator = {title: "Righteous Orator", jsx: <><h2 id="feat-righteous_orator-righteous-orator">Righteous Orator</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_high_court">Heroes of the High Court pg. 20</Link></p>
<p>You know words are weapons, and you allow no evil creature to best you in a social setting.<br/><strong>Prerequisites:</strong> Diplomacy 3 ranks, smite evil class feature.<br/><strong>Benefit:</strong> While in a verbal debate, such as a court proceeding, negotiation, or <Link to="/rule/verbal_duels">verbal duel</Link>, you can target another creature participating in the debate as a swift action and expend one of your uses of smite evil. If you target a creature that is not evil, your smite is wasted with no effect. If the target is evil, you add your level in the class granting the smite evil feature as a bonus on your Diplomacy checks and on your Sense Motive checks against deceit attempted by the target. You also gain a morale bonus equal to your Charisma modifier on Will saves against effects originating from the target. This effect remains until you or the target is no longer actively participating in the verbal debate.</p>
</>};
const _rime_spell = {title: "Rime Spell", jsx: <><h2 id="feat-rime_spell-rime-spell-metamagic">Rime Spell (Metamagic)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>Creatures damaged by your spells with the cold descriptor become entangled.<br/><strong>Benefit:</strong> The frost of your cold spell clings to the target, impeding it for a short time. A rime spell causes creatures that takes cold damage from the spell to become <Link to="/rule/entangled">entangled</Link> for a number of rounds equal to the original level of the spell.</p>
<p>This feat only affects spells with the cold descriptor. A rime spell uses up a spell slot one level higher than the spell's actual level.</p>
</>};
const _riptide_attack = {title: "Riptide Attack", jsx: <><h2 id="feat-riptide_attack-riptide-attack-combat">Riptide Attack (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 215</Link>, <Link to="/source/faiths_of_balance">Faiths of Balance pg. 24</Link></p>
<p>You can immediately drag opponents you successfully trip.<br/><strong>Prerequisites:</strong> <Link to="/feat/improved_drag">Improved Drag</Link>, <Link to="/feat/improved_trip">Improved Trip</Link>, worshiper of <Link to="/faith/gozreh">Gozreh</Link>.<br/><strong>Benefit:</strong> Whenever you succeed at a <Link to="/rule/trip">trip</Link> combat maneuver, you can automatically attempt a <Link to="/rule/drag">drag</Link> combat maneuver against your tripped target as a swift action.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-riptide_attack--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-riptide_attack-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/weapon_masters_handbook">Weapon Master's Handbook pg. 25</Link><br/>By spending 4 stamina points, you can attempt a drag combat maneuver check against any opponent that you successfully trip using Riptide Attack as a free action instead of a swift action.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _risky_striker = {title: "Risky Striker", jsx: <><h2 id="feat-risky_striker-risky-striker-combat">Risky Striker (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 67</Link></p>
<p>You can make yourself a little more vulnerable to larger creatures in order to land a devastating blow.<br/><strong>Prerequisites:</strong> Base attack bonus +1, <Link to="/race/halfling">halfling</Link>.<br/><strong>Benefit:</strong> You can choose to take a -1 penalty to AC to gain a +2 bonus on melee damage rolls against creatures two or more size categories larger than you. When your base attack bonus reaches +4 and every 4 levels thereafter, the penalty increases by -1 and the damage bonus increases by 2. The bonus damage is multiplied in the case of a critical hit. You can only choose to use this feat when you declare that you are making an attack action or a full-attack action with a melee weapon. The effects last until your next turn.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-risky_striker--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-risky_striker-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When using this feat, you can spend 5 stamina points to gain the bonus on damage rolls against creatures one or more size categories larger than you. This benefit ends when you stop using this feat or after 1 minute, whichever comes first.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _ritual_hex = {title: "Ritual Hex", jsx: <><h2 id="feat-ritual_hex-ritual-hex">Ritual Hex</h2>
<p><strong>Sources</strong> <Link to="/source/occult_origins">Occult Origins pg. 24</Link></p>
<p>You are well versed in ancient secrets and forbidden curses, and know how to petition powers with which you are already in contact for additional knowledge.<br/><strong>Prerequisites:</strong> Knowledge (arcana) 4 ranks, Knowledge (history) 4 ranks, hex class feature.<br/><strong>Benefit:</strong> You learn to perform a special <Link to="/rule/occult_rituals">occult ritual</Link> known as Beseeching the Patron, which temporarily grants you a hex you don't already know how to use. You always believe that your ritual is a success, so the GM should roll the required skill checks in secret, revealing the result only when you try to use your newly acquired hex.</p>
<h3 id="feat-ritual_hex-beseeching-the-patron">Beseeching the Patron</h3>
<p><strong>School</strong> divination; <strong>Level</strong> 4<br/><strong>Casting Time</strong> 40 minutes<br/><strong>Components</strong> V, F (a book of occult lore worth at least 150 gp)<br/><strong>Skill Checks</strong> Knowledge (arcana) DC 20, 2 successes; Knowledge (history) DC 20, 2 successes<br/><strong>Range</strong> personal<br/><strong>Duration</strong> 24 hours<br/><strong>Saving Throw</strong> no; <strong>SR</strong> no</p>
<p><strong>Backlash</strong> The caster is fatigued for 1 hour.</p>
<p><strong>Failure</strong> All of the caster's spells suffer a 10% spell failure chance for 24 hours.</p>
<p><strong>Effect:</strong> The caster gains access to one additional hex for which she qualifies. This ritual can be used to acquire a <Link to="/ability/major_hexes">major hex</Link> (increasing the DCs of the ritual's skill checks by 10) or <Link to="/ability/grand_hexes">grand hex</Link> (increasing the DCs by 20) if desired. The caster can have only one additional hex from this ritual at a time.</p>
</>};
const _ritual_mask = {title: "Ritual Mask", jsx: <><h2 id="feat-ritual_mask-ritual-mask">Ritual Mask</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 125</Link>, <Link to="/source/arcane_anthology">Arcane Anthology pg. 15</Link></p>
<p>You can use your mask to enhance your occult powers.<br/><strong>Prerequisites:</strong> <Link to="/feat/nameless_one">Nameless One</Link>, ability to cast one or more occult rituals.<br/><strong>Benefit:</strong> While benefiting from the Nameless One feat, your masked identity affords you a greater spiritual connection when you act as the primary caster for an <Link to="/rule/occult_rituals">occult ritual</Link> you know. For any such occult ritual, you can attempt all required skill checks, even if untrained in such a skill. If you are trained in such a skill, you instead gain a +3 bonus on your skill check.</p>
<p>In addition, if you have the spirit class feature (as per the <Link to="/class/shaman">shaman</Link> or <Link to="/class/medium">medium</Link> class), you can use the ritualistic focus afforded by this feat to enhance your connection to spirits with which you have communed. Once per day, when you use a supernatural ability granted to you by your spirit (such as a shaman's spirit's hex or spirit abilities, or a medium's spirit powers), you increase your effective class level by 1 when determining the effects of that supernatural ability.</p>
</>};
const _ritualistic_preparation = {title: "Ritualistic Preparation", jsx: <><h2 id="feat-ritualistic_preparation-ritualistic-preparation">Ritualistic Preparation</h2>
<p><strong>Sources</strong> <Link to="/source/arcane_anthology">Arcane Anthology pg. 5</Link></p>
<p>You have learned to access preparation rituals from spellbooks from which you can't otherwise benefit.<br/><strong>Prerequisites:</strong> Knowledge (arcana) 1 rank, Linguistics 1 rank, Spellcraft 1 rank, ability to cast <Link to="/spell/read_magic">read magic</Link>.<br/><strong>Benefit:</strong> You can treat <Link to="/main/equipment_spellbooks">spellbooks</Link> with preparation rituals as if they were prayer books or meditation books.<br/><strong>Special:</strong> A character with this feat can take the <Link to="/feat/avid_spellbook_reader">Avid Spellbook Reader</Link> feat even if she does not meet its prerequisites. Doing so allows her to benefit from the preparation rituals from two spellbooks, though she must still sacrifice spell slots to benefit from preparation rituals when treating such books as meditation books.</p>
</>};
const _rival = {title: "Rival", jsx: <><h2 id="feat-rival-rival-story">Rival (Story)</h2>
<p><strong>Sources</strong> <Link to="/source/spymasters_handbook">Spymaster's Handbook pg. 16</Link></p>
<p>You have a rival, and the two of you try to sabotage, humiliate, or otherwise defeat each other without allowing anyone else to interfere.<br/><strong>Prerequisites:</strong> You must have at least one enemy who wishes to outdo you. If you have multiple rivals, the GM may keep the specific rival secret, or have many of your enemies work together against you. If your rival is not already a challenging foe, it either advances to become one or allies itself with others one or more creatures who are.<br/><strong>Benefit:</strong> Your striving pushes you to become ever more skillful. When you gain this feat, and every 2 character levels thereafter, either you gain 1 skill point or your <Link to="/rule/fame">Fame</Link> score increases by 1.<br/><strong>Goal:</strong> Thwart your rival without anyone else directly interfering. Achieving your rival's goal before her in a manner that humiliates her or completely steals her glory through your direct actions also qualifies.<br/><strong>Completion Benefit:</strong> Once per day, you can take 20 on a single skill check as a standard action if the skill check is one that would allow you to take 20.</p>
</>};
const _river_raider = {title: "River Raider", jsx: <><h2 id="feat-river_raider-river-raider-combat">River Raider (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 117</Link>, <Link to="/source/people_of_the_river">People of the River pg. 24</Link></p>
<p>You're skilled at creeping up on watercraft without being noticed and getting the jump on their occupants.<br/><strong>Benefit:</strong> You gain a +2 bonus on Swim and Stealth checks while swimming in calm or rough water (but not while swimming in stormy water). In addition, if you're able to act in a surprise round and you start the surprise round in water, you can take both a move and a standard action. You still cannot take a full-round action during the surprise round.<br/><strong>Normal:</strong> You can take only a move or a standard action if you can act in the surprise round.</p>
</>};
const _riving_strike = {title: "Riving Strike", jsx: <><h2 id="feat-riving_strike-riving-strike-combat">Riving Strike (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 155</Link></p>
<p>When you infuse your weapon with arcane might, your attacks make foes more susceptible to magic.<br/><strong>Prerequisites:</strong> <Link to="/feat/arcane_strike">Arcane Strike</Link>, ability to cast arcane spells.<br/><strong>Benefit:</strong> If you have a weapon that is augmented by your Arcane Strike feat, when you damage a creature with an attack made with that weapon, that creature takes a -2 penalty on saving throws against spells and spell-like abilities. This effect lasts for 1 round.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-riving_strike--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-riving_strike-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you use this feat, you can spend up to 3 stamina points to increase the duration of the effect by 1 round for each stamina point spent.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _robots_bane = {title: "Robot's Bane", jsx: <><h2 id="feat-robots_bane-robots-bane">Robot's Bane</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 6</Link></p>
<p>You have trained to avoid the attacks and effects employed by robots and technology and to combat them effectively.<br/><strong>Prerequisites:</strong> Knowledge (engineering) 5 ranks<br/><strong>Benefit:</strong> You gain a +1 bonus on attack and damage rolls against creatures with the robot subtype. Additionally, you gain a +1 dodge bonus to your AC and a +1 bonus on saving throws against attacks and effects from robots. If you have at least 11 ranks in Knowledge (engineering), these bonuses increase to +2. If you have at least 17 ranks in Knowledge (engineering), these bonuses increase to +3.<br/><strong>Special:</strong> If you have constructs as a <Link to="/ability/favored_enemy">favored enemy</Link>, you can use your favored enemy bonus toward constructs in place of the bonus granted by this feat if it's larger. These bonuses do not stack with those granted by other abilities that allow you to add your favored enemy bonus to AC or on saving throws.</p>
</>};
const _robust_stench = {title: "Robust Stench", jsx: <><h2 id="feat-robust_stench-robust-stench">Robust Stench</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 10</Link></p>
<p>Your questionable hygiene choices may offend your allies, but exposure has inured them to other, deadlier effects.<br/><strong>Prerequisites:</strong> <Link to="/race/goblin">Goblin</Link>.<br/><strong>Benefit:</strong> Allies within 5 feet of you receive a +2 morale bonus on Fortitude saving throws. This bonus ends as soon as they move more than 5 feet away from you. This bonus applies only to allies you have fought alongside at least once before.</p>
</>};
const _roll_with_it = {title: "Roll With It", jsx: <><h2 id="feat-roll_with_it-roll-with-it-combat">Roll With It (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/goblins_of_golarion">Goblins of Golarion pg. 25</Link></p>
<p>You know how to take a hit, even if your reaction sends you bouncing and flying out of battle while shrieking at the top of your lungs.<br/><strong>Prerequisites:</strong> <Link to="/race/goblin">Goblin</Link>, Acrobatics 1 rank.<br/><strong>Benefit:</strong> If you are struck by a melee weapon you can try to convert some or all of that damage into movement that sends you off in an uncontrolled bouncing roll. To do so, you must make an <Link to="/skill/acrobatics">Acrobatics</Link> check (DC = 5 + the damage dealt from the attack) as an immediate action. If you succeed in this check, you take no damage from the actual attack but instead convert that damage into movement with each point equating to 1 foot of movement. For example, if you would have taken 6 points of damage, you would convert that into 6 feet of movement. You immediately move in a straight line in a direction of your choice this number of feet (rounded up to the nearest 5-foot-square), halting if you reach a distance equal to your actual speed. If this movement would make you strike an object or creature of your size or larger, the movement immediately ends, you take 1d4 points of damage, and fall <Link to="/rule/prone">prone</Link> in that square. This involuntary movement provokes attacks of opportunity normally if you move through threatened squares, but does not provoke an attack of opportunity from the creature that struck you in the first place.</p>
<p>You are <Link to="/misc/staggered">staggered</Link> for 1 round after you attempt to use this feat, whether or not you succeed.</p>
</>};
const _rouse_emotions = {title: "Rouse Emotions", jsx: <><h2 id="feat-rouse_emotions-rouse-emotions">Rouse Emotions</h2>
<p><strong>Sources</strong> <Link to="/source/cohorts_and_companions">Cohorts and Companions pg. 7</Link></p>
<p>You can sway the hearts of an entire crowd with your art, or turn them against your enemies.<br/><strong>Prerequisites:</strong> Cha 13, <Link to="/feat/charming_performance">Charming Performance</Link>, Perform (any) 5 ranks, <Link to="/ability/bardic_performance">bardic performance</Link> or <Link to="/ability/raging_song">raging song</Link>.<br/><strong>Benefit:</strong> You can use Charming Performance on all creatures within 60 feet. In addition to swaying the crowd's starting attitude toward a single person, you may choose to sway the crowd's attitude toward a well-defined group with which they are familiar (such as a specific nation, organization, or religion). An attempt to rouse emotions about a group takes a -5 penalty due to the difficulty of creating strong feelings toward an entire group rather than a specific individual. The DC for this check is 30 + 1 for every five people in the crowd to be affected. You can't use Rouse Emotions to change a crowd's attitude by more than one step, or to make it helpful or hostile.</p>
</>};
const _rubble_skirmisher = {title: "Rubble Skirmisher", jsx: <><h2 id="feat-rubble_skirmisher-rubble-skirmisher-combat">Rubble Skirmisher (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 117</Link></p>
<p>You use difficult terrain to your advantage when performing combat maneuvers.<br/><strong>Prerequisites:</strong> Dex 13, <Link to="/feat/nimble_moves">Nimble Moves</Link>, base attack bonus +2.<br/><strong>Benefit:</strong> When you are in a square that has naturally occurring <Link to="/rule/difficult_terrain">difficult terrain</Link> (bushes, rubble, undergrowth, and so forth), you gain a +2 circumstance bonus on combat maneuver checks and to your CMD.</p>
</>};
const _rugged_northerner = {title: "Rugged Northerner", jsx: <><h2 id="feat-rugged_northerner-rugged-northerner">Rugged Northerner</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 133</Link>, <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 288</Link></p>
<p>You live a hard life in a cold climate, and after enduring the hardships of many brutal winters, you've gained some benefit from the frozen environs.<br/><strong>Prerequisites:</strong> Con 13, Survival 1 rank.<br/><strong>Benefit:</strong> You treat <Link to="/rule/cold">extreme cold conditions</Link> as severe cold, and severe cold as cold weather conditions. You are not impacted at all by normal cold weather conditions. In addition, you do not become fatigued by frostbite or hypothermia.</p>
</>};
const _run = {title: "Run", jsx: <><h2 id="feat-run-run">Run</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 132</Link></p>
<p>You are swift of foot.<br/><strong>Benefit:</strong> When running, you move five times your normal speed (if wearing medium, light, or no armor and carrying no more than a medium load) or four times your speed (if wearing heavy armor or carrying a heavy load). If you make a jump after a running start (see the <Link to="/skill/acrobatics">Acrobatics</Link> skill description), you gain a +4 bonus on your Acrobatics check. While running, you retain your Dexterity bonus to your Armor Class.<br/><strong>Normal:</strong> You move four times your speed while running (if wearing medium, light, or no armor and carrying no more than a medium load) or three times your speed (if wearing heavy armor or carrying a heavy load), and you lose your Dexterity bonus to AC.</p>
<div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-run--table-0"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Run</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>You run with preternatural speed and endurance.<br/><strong>Prerequisites:</strong> Run.<br/><strong>Benefit:</strong> When running, you move seven times your normal speed if wearing medium, light, or no armor and carrying no more than a medium load, or six times your speed if wearing heavy armor or carrying a heavy load. When making a jump after a running start, you gain an additional bonus equal to your tier + 4 on your Acrobatics check.</p>
<p>You can run normally for a number of rounds equal to your Constitution score plus your tier, but after that you must succeed at Constitution checks to continue running.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _runic_charge = {title: "Runic Charge", jsx: <><h2 id="feat-runic_charge-runic-charge-combat">Runic Charge (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_wastes">People of the Wastes pg. 5</Link></p>
<p>You can deliver touch spells with frightful ferocity.<br/><strong>Prerequisites:</strong> Caster level 5th.<br/><strong>Benefit:</strong> As long as two of your hands are free, you can cast a spell with a range of touch and deliver the spell to a single target as part of a <Link to="/rule/charge">charge</Link> action. When you do so, you gain a +2 bonus on caster level checks to overcome the target's spell resistance, and the critical threat range of that touch attack is 19-20. This increased threat range does not stack with similar abilities such as <Link to="/feat/improved_critical">Improved Critical</Link>.</p>
</>};
const _rushing_winds = {title: "Rushing Winds", jsx: <><h2 id="feat-rushing_winds-rushing-winds-combat">Rushing Winds (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_ancients">Blood of the Ancients pg. 29</Link></p>
<p>You can fly through the air at high speed, creating a column of wind in your path that destabilizes other fliers.<br/><strong>Prerequisites:</strong> <Link to="/feat/turbulent_takeoff">Turbulent Takeoff</Link>, Fly 10 ranks.<br/><strong>Benefit:</strong> As a full-round action, you can fly up to twice your Fly speed in a straight line, creating a shockwave of rushing winds around you as you move. Each flying creature you pass adjacent to as part of this movement must succeed at a DC 25 Fly check or be blown back 1d6&times;10 feet and take 2d6 points of nonlethal damage due to battering and buffeting. Creatures that fail this check by 5 or more also lose 1d4&times;10 feet of altitude, and creatures that fail this check by 10 or more plummet to the ground.</p>
</>};
const _ruthless_opportunist = {title: "Ruthless Opportunist", jsx: <><h2 id="feat-ruthless_opportunist-ruthless-opportunist-combat-teamwork">Ruthless Opportunist (Combat, Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_races">Inner Sea Races pg. 208</Link></p>
<p>Your timing and fierceness take the enemy by surprise.<br/><strong>Prerequisites:</strong> <Link to="/race/human">Human</Link> (Chelaxian).<br/><strong>Benefit:</strong> When a Chelish ally with this feat hits with an attack of opportunity against an enemy both you and that ally are threatening, you gain a +2 circumstance bonus on your melee attack rolls against that enemy for 1 round.</p>
</>};
const _sabotage_magic_item = {title: "Sabotage Magic Item", jsx: <><h2 id="feat-sabotage_magic_item-sabotage-magic-item">Sabotage Magic Item</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 90</Link></p>
<p>You can cause magic items to suffer mishaps.<br/><strong>Prerequisites:</strong> <Link to="/feat/magical_aptitude">Magical Aptitude</Link>, Disable Device 5 ranks, Use Magic Device 5 ranks.<br/><strong>Benefit:</strong> You can attempt a <Link to="/skill/use_magic_device">Use Magic Device</Link> check to sabotage a magic item rather than to activate it, with the same DC as activating it blindly. If you succeed at the check, you define a condition under which the magic item will suffer a mishap, either dealing 2d6 points of damage to the creature attempting to use the magic item and failing to perform its desired function or else affecting the wrong target. The condition must be either an audible or a visual trigger, as defined by the <Link to="/spell/magic_mouth">magic mouth</Link> spell. If you fail the check, you suffer a mishap instead, just as if you had failed to activate the item blindly by 10 or more.</p>
</>};
const _sabotage_specialist = {title: "Sabotage Specialist", jsx: <><h2 id="feat-sabotage_specialist-sabotage-specialist">Sabotage Specialist</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 90</Link></p>
<p>You have an amazing knack for sabotaging devices.<br/><strong>Prerequisites:</strong> <Link to="/feat/deft_hands">Deft Hands</Link>, Disable Device 5 ranks.<br/><strong>Benefit:</strong> When you use the Disable Device skill to rig simple or tricky devices (such as a saddle or wagon wheel) to work normally for a while and then fail or fall off some time later, you can designate the time the device will fail, up to 60 minutes after you successfully sabotaged it. The device fails 1d6-3 rounds after the designated time (a result of -1 or -2 means it fails 1 round or 2 rounds before the designated time).<br/><strong>Normal:</strong> You can use the Disable Device skill to rig simple devices such as saddles or wagon wheels to work normally for a while and then fail or fall off some time later (usually after 1d4 rounds or minutes of use).</p>
</>};
const _sabotaging_sunder = {title: "Sabotaging Sunder", jsx: <><h2 id="feat-sabotaging_sunder-sabotaging-sunder-combat">Sabotaging Sunder (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 90</Link></p>
<p>Your can quickly sabotage a foe's worn or carried equipment.<br/><strong>Prerequisites:</strong> Str 13, <Link to="/feat/improved_sunder">Improved Sunder</Link>, <Link to="/feat/power_attack">Power Attack</Link>, Disable Device 7 ranks.<br/><strong>Benefit:</strong> As a standard action, you can sabotage an item worn by a foe with a special <Link to="/rule/sunder">sunder</Link> combat maneuver. You use this maneuver in melee to sabotage an item that is neither held nor hidden in a bag, pack, or other container. You must have at least one hand free to perform this combat maneuver, and doing so provokes an attack of opportunity from the creature against whom you are performing the maneuver, even though you have the Improved Sunder feat.</p>
<p>When attempting the combat maneuver check, use your ranks in Disable Device in place of your base attack bonus and your Dexterity modifier in place of your Strength modifier. Any bonuses on combat maneuver checks specifically to sunder (such as the bonus granted by Improved Sunder) also apply to this maneuver, and any bonuses your target gains to CMD against sundering attempts also protect her from this maneuver. If you succeed at the check, instead of dealing damage, you sabotage the chosen item, causing it to gain the <Link to="/misc/broken">broken</Link> condition. If the item was already broken, you instead destroy the item or cause it to fall off. Items immune to sunder are also immune to this special combat maneuver, and this still can't destroy or remove an item such as an artifact that can normally be destroyed or removed only by specific means.</p>
<p><strong>Normal:</strong> A successful sunder attempt deals weapon damage to the sundered item.</p>
</>};
const _sacred_geometry = {title: "Sacred Geometry", jsx: <><h2 id="feat-sacred_geometry-sacred-geometry">Sacred Geometry</h2>
<p><strong>Sources</strong> <Link to="/source/occult_mysteries">Occult Mysteries pg. 49</Link></p>
<p>You can use your mathematical prowess to add metamagic effects to your spells without using a higher-level spell slot.<br/><strong>Prerequisites:</strong> Int 13, Knowledge (engineering) 2 ranks<br/><strong>Benefit:</strong> When you take this feat, select two <Link to="/main/metamagic_feat">metamagic feats</Link> you do not yet have. When casting a spell, you can perform the steps below to spontaneously apply the effects of either or both of these metamagic feats, as well as any other metamagic feats you have, to the spell without expending a higher-level spell slot. Using a feat in this way increases the spell's casting time to the casting time it would take if the character were a sorcerer or bard (sorcerers and bards using this ability increase the spell's casting time <Link to="/rule/cast_a_spell_2">by two categories</Link>); applying the <Link to="/feat/quicken_spell">Quicken Spell</Link> metamagic effect negates the increased casting time but still contributes to the modified spell's effective spell level. You can take this feat more than once; each time, select two additional metamagic feats, adding their effects to the list of possible effects you can apply to spells with this ability.</p>
<p>When casting a spell using Sacred Geometry, first determine the effective spell level of the modified spell you are attempting to cast (calculated as normal for a spell modified by metamagic feats). You can apply any number of metamagic effects to a single spell, provided you are able to cast spells of the modified spell's effective spell level.</p>
<ScrollContainer id="feat-sacred_geometry--table-0"><table>
<thead>
<tr>
<th>Effec&shy;tive Spell Level</th>
<th>Prime Constants</th>
</tr>
</thead>
<tbody><tr>
<td>1st</td>
<td>3, 5, 7</td>
</tr>
<tr>
<td>2nd</td>
<td>11, 13, 17</td>
</tr>
<tr>
<td>3rd</td>
<td>19, 23, 29</td>
</tr>
<tr>
<td>4th</td>
<td>31, 37, 41</td>
</tr>
<tr>
<td>5th</td>
<td>43, 47, 53</td>
</tr>
<tr>
<td>6th</td>
<td>59, 61, 67</td>
</tr>
<tr>
<td>7th</td>
<td>71, 73, 79</td>
</tr>
<tr>
<td>8th</td>
<td>83, 89, 97</td>
</tr>
<tr>
<td>9th</td>
<td>101, 103, 107</td>
</tr>
</tbody></table></ScrollContainer>
<p>Refer to the Prime Constants table to determine the prime constants that can be used to cast a spell of the desired effective spell level. Then roll a number of d6s equal to the number of ranks you possess in Knowledge (engineering). Perform some combination of addition, subtraction, multiplication, and division upon the numbers rolled that gives rise to one of the relevant prime constants. If you can produce one of the relevant prime constants, the spell takes effect with the declared metamagic effects, and you expend a spell slot of the unaltered spell's level. If you are unsuccessful, you fail to cast the spell, the action used to cast the spell is lost, and the spell slot is used up. The DC of any <Link to="/rule/concentration">concentration</Link> check to cast a spell affected by this feat uses the effective spell level used to determine the prime constants, even though a successful casting of the spell does not expend a higher-level spell slot.</p>
<p>For example, suppose Ezren wants to add the <Link to="/feat/enlarged">enlarged</Link> and <Link to="/feat/empowered">empowered</Link> effects to the <Link to="/spell/magic_missile">magic missile</Link> he just cast. He adds the total level increases of the metamagic effects to the spell level: 2 [empower] + 1 [enlarge] + 1 [magic missile's base level] = 4, so the spell's effective level is 4. Ezren refers to the Prime Constants table, and determines that the prime constants for that effective spell level are 31, 37, and 41.</p>
<p>Since Ezren has 5 ranks in Knowledge (engineering), he rolls 5d6. The results of his dice pool are 6, 6, 4, 3 and 1. He then performs the following operations to give rise to one of the prime constants he needs: (6 &times; 6) + (4 - 3) &times; 1 = 37. Note that he could also combine the numbers as follows: ([6 + 6] &times; 3) + 4 + 1 = 41. He has produced one of the prime constants for the desired effective spell level, so his empowered enlarged magic missile takes effect after the full-round casting time, and uses only a 1st-level spell slot. If the result of Ezren's dice pool were 1, 1, 2, and 5, he would have been unable to produce any of the relevant prime constants. His attempt would have been unsuccessful, and he would have expended a full-round action and his prepared 1st-level magic missile spell with no effect.</p>
</>};
const _sacred_pyromania = {title: "Sacred Pyromania", jsx: <><h2 id="feat-sacred_pyromania-sacred-pyromania">Sacred Pyromania</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_golarion">Heroes of Golarion pg. 10</Link></p>
<p>Your faith in Sarenrae and the power of flame allows you to lace fire with holy power and burn things that normally can't be burned.<br/><strong>Prerequisites:</strong> <Link to="/race/goblin">Goblin</Link>, worshiper of <Link to="/faith/sarenrae">Sarenrae</Link>.<br/><strong>Benefit:</strong> Whenever you make an attack or cast a spell that deals fire damage, the fire damage applies to incorporeal creatures, regardless of whether the fire is magical. An incorporeal creature's 50% reduction in damage from corporeal sources does not apply to any fire damage that you deal.</p>
</>};
const _sacred_summons = {title: "Sacred Summons", jsx: <><h2 id="feat-sacred_summons-sacred-summons">Sacred Summons</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>The minions of your divine patrons stand ready to answer your call.<br/><strong>Prerequisites:</strong> Aura class feature, ability to cast <Link to="/spell/summon_monster">summon monster</Link>.<br/><strong>Benefit:</strong> When using <em>summon monster</em> to summon creatures whose alignment subtype or subtypes exactly match your aura, you may cast the spell as a standard action instead of with a casting time of 1 round.</p>
</>};
const _sacrificial_adept = {title: "Sacrificial Adept", jsx: <><h2 id="feat-sacrificial_adept-sacrificial-adept">Sacrificial Adept</h2>
<p><strong>Sources</strong> <Link to="/source/horror_adventures">Horror Adventures pg. 92</Link></p>
<p>The deaths of living, sentient creatures fuel your spells and heighten their potency.<br/><strong>Prerequisites:</strong> Knowledge (arcana) 4 ranks, Knowledge (planes) 4 ranks, Knowledge (religion) 4 ranks, Spellcraft 4 ranks, ability to cast 3rd-level spells, evil alignment.<br/><strong>Benefit:</strong> By partaking in a heinous ritual that takes at least 10 minutes to complete and which requires you to perform a successful <Link to="/misc/coup_de_grace">coup de grace</Link> upon a sacrifice, you can enhance the power of a single spell you know or have prepared for the next 24 hours, regardless of how many times you cast it within that period. Your sacrifice must be a sentient creature with a total number of Hit Dice greater than or equal to your caster level, and it must die from your <em>coup de grace;</em> if it doesn't die or comes back to life, you lose all benefits related to that sacrifice.</p>
<p>After successfully performing the ritual, you choose the spell that the ritual enhances and gain your choice of a +2 bonus to any attack rolls and combat maneuvers made with that spell or a +2 bonus on caster level checks to overcome spell resistance with that spell for 24 hours.</p>
<p>You can perform this ritual a number of times per day equal to your Charisma modifier, but you cannot affect the same spell more than once at a time.</p>
</>};
const _sacrificial_aid = {title: "Sacrificial Aid", jsx: <><h2 id="feat-sacrificial_aid-sacrificial-aid-teamwork">Sacrificial Aid (Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/antiheros_handbook">Antihero's Handbook pg. 10</Link></p>
<p>You convince an ally to help you disable a trap, but the ally takes the damage if you fail.<br/><strong>Benefit:</strong> When you attempt to disable a trap, an ally who also has this feat can bolster your efforts. The ally rolls 1d20 and adds either her total bonus on Disable Device checks or her character level, whichever is higher; if the result of the ally's roll is 10 or greater, you gain a +4 bonus on your Disable Device check. If you trigger the trap, your ally is the target of the trap's effects. In the case of a trap with multiple targets, your ally takes the effects both for herself and for you (potentially taking damage twice or attempting saving throws twice).<br/><strong>Normal:</strong> You can use the <Link to="/rule/aid_another">aid another</Link> action only if you are able to attempt the skill check in question. The bonus provided is only +2.</p>
</>};
const _sacrificial_potency = {title: "Sacrificial Potency", jsx: <><h2 id="feat-sacrificial_potency-sacrificial-potency">Sacrificial Potency</h2>
<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 179</Link></p>
<p>Your powers wax with the deaths of mortals.<br/><strong>Prerequisites:</strong> One or more racial spell-like abilities, outsider with the evil subtype.<br/><strong>Benefit:</strong> Whenever you perform a <Link to="/misc/coup_de_grace">coup de grace</Link> that kills a creature, choose a racial spell-like ability you have that is usable a limited number of times per day (but not more limited, such as once per week or once per month). The spell-like ability's spell level must be equal to or less than half the victim's Hit Dice. You regain a use of that spell-like ability. This has no effect if you haven't expended any uses of that spell-like ability.</p>
<p>In addition, you can gain this benefit when an ally within 30 feet performs a <em>coup de grace</em> that kills its victim. The ally must openly proclaim that the killing is done in your name. This otherwise acts as if you had performed the <em>coup de grace</em> yourself.</p>
<p>You can gain this feat's benefit only once every 24 hours.</p>
</>};
const _sacrificial_ritualist = {title: "Sacrificial Ritualist", jsx: <><h2 id="feat-sacrificial_ritualist-sacrificial-ritualist">Sacrificial Ritualist</h2>
<p><strong>Sources</strong> <Link to="/source/horror_adventures">Horror Adventures pg. 92</Link></p>
<p>Your magical power used to originate in yourself, but now you draw it from others.<br/><strong>Prerequisites:</strong> <Link to="/feat/mutilating_ritualist">Mutilating Ritualist</Link>, Knowledge (arcana) 4 ranks, Knowledge (religion) 4 ranks, Spellcraft 4 ranks.<br/><strong>Benefit:</strong> You can improve your ability to cast an <Link to="/rule/occult_rituals">occult ritual</Link> by powering it with the blood of creatures. When you begin the occult ritual with the death of a sentient creature (or number of sentient creatures with a total number of Hit Dice equal to twice the effective level of the ritual), you and all secondary casters gain a +4 bonus on all skill checks necessary to complete the occult ritual. This feat's sacrifices are in addition to any sacrifices normally required to complete the ritual.</p>
</>};
const _saddle_shrieker = {title: "Saddle Shrieker", jsx: <><h2 id="feat-saddle_shrieker-saddle-shrieker-combat">Saddle Shrieker (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/goblins_of_golarion">Goblins of Golarion pg. 25</Link></p>
<p>You sometimes get carried away when encouraging your mount to fight.<br/><strong>Prerequisites:</strong> <Link to="/race/goblin">Goblin</Link>, Ride 1 rank.<br/><strong>Benefit:</strong> You can choose to take a -1 penalty on all attack rolls and combat maneuver checks to grant your mount a +1 bonus on all attack rolls and damage rolls made with natural weapons. These effects affect you and your mount for 1 round. When your base attack bonus reaches +4, and every 4 points thereafter, this penalty increases by -1 and the bonus to your mount's attack and damage increases by +1 to a maximum of +5. You must choose to use this feat before making an attack roll.</p>
</>};
const _sages_guidance = {title: "Sage's Guidance", jsx: <><h2 id="feat-sages_guidance-sages-guidance-familiar">Sage's Guidance (Familiar)</h2>
<p><strong>Sources</strong> <Link to="/source/familiar_folio">Familiar Folio pg. 19</Link></p>
<p>Your familiar's keen observations help you defeat foes.<br/><strong>Prerequisites:</strong> Must have a familiar with the <Link to="/arc-familiar/sage">sage</Link> archetype.<br/><strong>Benefit:</strong> When your <Link to="/sidekick/familiar">familiar</Link> succeeds at a Knowledge check to identify a hazard or an opponent's weaknesses and abilities, you gain a +2 insight bonus on attacks and skill checks against the opponent or hazard for 1 round. If your familiar is sharing a space with the opponent or hazard, this bonus is granted to all allies who can see and understand the familiar.</p>
</>};
const _sahir_afiyun = {title: "Sahir-Afiyun", className: "simple firstColumnStart lastColumnStart", jsx: <><h2 id="feat-sahir_afiyun-sahir-afiyun">Sahir-Afiyun</h2>
<p><strong>Sources</strong> <Link to="/source/black_markets">Black Markets pg. 18</Link>, <Link to="/source/dark_markets___a_guide_to_katapesh">Dark Markets - A Guide to Katapesh pg. 56</Link></p>
<p>You have intertwined your familiarities with pesh and magic to unlock strange powers.<br/><strong>Prerequisites:</strong> <Link to="/feat/spell_focus">Spell Focus</Link> (any), ability to cast 2nd-level spells.<br/><strong>Benefit:</strong> When you consume <Link to="/drug/pesh">pesh</Link>, you take 1 fewer point of Constitution or Wisdom damage (your choice). In addition, you add spells below to your own class spell list or list of spells known. You can add one spell from the highest level you can cast; you can instead add two spells to your list of spells known, but both of these spells must be at least 1 level lower than the highest-level spell you can cast for that class. If you have more than one spellcasting class, choose one and add the sahir-afiyun spell or spells to that class's spell list or list of spells known.</p>
<p>All sahir-afiyun spells require 1 dose of pesh as a material component, either replacing the existing material component, or as part of the material component if the existing component costs more.</p>
<ScrollContainer id="feat-sahir_afiyun--table-0"><table>
<thead>
<tr>
<th>Spell</th>
<th>Level</th>
<th>School</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td className="ion-activatable"><Link to="/spell/alleviate_addiction">Alleviate Addiction<IonRippleEffect /></Link></td>
<td>1</td>
<td>conjuration (healing)</td>
<td>Ignore the effects of addictions.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/confusion_lesser">Confusion, Lesser<IonRippleEffect /></Link></td>
<td>1</td>
<td>enchantment (compulsion) [mind-affecting]</td>
<td>One creature is confused for 1 round.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/night_blindness">Night Blindness<IonRippleEffect /></Link></td>
<td>1</td>
<td>necromancy [curse]</td>
<td>Impair target's vision as if it were darker.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/pesh_vigor">Pesh Vigor<IonRippleEffect /></Link></td>
<td>1</td>
<td>transmutation</td>
<td>Increase target's strength with consumption of pesh.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/ray_of_sickening">Ray of Sickening<IonRippleEffect /></Link></td>
<td>1</td>
<td>necromancy</td>
<td>Ray makes subject sickened.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/remove_fear">Remove Fear<IonRippleEffect /></Link></td>
<td>1</td>
<td>abjuration</td>
<td>Suppresses fear or gives +4 on saves against fear for one subject + one per four levels.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/sleep">Sleep<IonRippleEffect /></Link></td>
<td>1</td>
<td>enchantment (compulsion) [mind-affecting]</td>
<td>Puts 4 HD of creatures into magical slumber.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/augury">Augury<IonRippleEffect /></Link></td>
<td>2</td>
<td>divination</td>
<td>Learns whether an action will be good or bad.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/calm_emotions">Calm Emotions<IonRippleEffect /></Link></td>
<td>2</td>
<td>enchantment (compulsion) [emotion, mind-affecting]</td>
<td>Calms creatures, negating emotion effects.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/euphoric_cloud">Euphoric Cloud<IonRippleEffect /></Link></td>
<td>2</td>
<td>conjuration (creation) [poison]</td>
<td>Fog obscures vision and fascinates living creatures.</td>
</tr>
<tr>
<td>Suffocation, Slow</td>
<td>2</td>
<td>necromancy [death]</td>
<td>Overdose someone with pesh, causing them to slowly suffocate.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/contact_high">Contact High<IonRippleEffect /></Link></td>
<td>3</td>
<td>transmutation</td>
<td>Duplicate a drug's effects on others.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/deep_slumber">Deep Slumber<IonRippleEffect /></Link></td>
<td>3</td>
<td>enchantment (compulsion) [mind-affecting]</td>
<td>Puts 10 HD of creatures to sleep.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/imbue_with_addiction">Imbue With Addiction<IonRippleEffect /></Link></td>
<td>3</td>
<td>transmutation</td>
<td>Target becomes addicted to a drug.</td>
</tr>
<tr>
<td>Pesh Addiction, Lesser</td>
<td>3</td>
<td>necromancy</td>
<td>Force someone to use pesh.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/absorbing_inhalation">Absorbing Inhalation<IonRippleEffect /></Link></td>
<td>4</td>
<td>transmutation [air]</td>
<td>Completely inhale a cloud-like effect, keeping it stored harmlessly in your body.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/confusion">Confusion<IonRippleEffect /></Link></td>
<td>4</td>
<td>enchantment (compulsion) [mind-affecting]</td>
<td>Subjects behave oddly for 1 round/level.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/divination">Divination<IonRippleEffect /></Link></td>
<td>4</td>
<td>divination</td>
<td>Provides useful advice for specific proposed actions.</td>
</tr>
<tr>
<td>Pesh Addiction</td>
<td>5</td>
<td>necromancy</td>
<td>As Pesh Addiction, Lesser except it has no HD limit and does not allow a saving throw.</td>
</tr>
<tr>
<td>Suffocation, Instant</td>
<td>5</td>
<td>necromancy [death]</td>
<td>Slay someone through pesh suffocation.</td>
</tr>
<tr>
<td className="ion-activatable"><Link to="/spell/symbol_of_sleep">Symbol of Sleep<IonRippleEffect /></Link></td>
<td>5</td>
<td>enchantment (compulsion) [mind-affecting]</td>
<td>Triggered rune puts nearby creatures into catatonic slumber.</td>
</tr>
</tbody></table></ScrollContainer>
<blockquote>
<h3 id="feat-sahir_afiyun-pesh-addiction">Pesh Addiction</h3>
<p><strong>Sources</strong> <Link to="/source/dark_markets___a_guide_to_katapesh">Dark Markets - A Guide to Katapesh pg. 57</Link><br/><strong>School</strong> <Link to="/spelldef/necromancy">necromancy</Link>; <strong>Level</strong> sahir-afiyun 5<br/><strong>Casting Time</strong> 10 minutes<br/><strong>Components</strong> V, M (a dose of pesh)<br/><strong>Range</strong> close (25 ft. + 5 ft./2 levels)<br/><strong>Target</strong> one living creature<br/><strong>Duration</strong> 1 day/level or until discharged (D)<br/><strong>Saving Throw</strong> none; <strong>Spell Resistance</strong> yes</p>
<p>This spell functions like <Link to="/spell/geas_quest">geas/quest</Link>, except the only allowed command is "use <Link to="/drug/pesh">pesh</Link> or refined pesh."</p>
<h3 id="feat-sahir_afiyun-pesh-addiction-lesser">Pesh Addiction, Lesser</h3>
<p><strong>Sources</strong> <Link to="/source/dark_markets___a_guide_to_katapesh">Dark Markets - A Guide to Katapesh pg. 57</Link><br/><strong>School</strong> <Link to="/spelldef/necromancy">necromancy</Link>; <strong>Level</strong> sahir-afiyun 3<br/><strong>Casting Time</strong> 1 round<br/><strong>Components</strong> V, M (a dose of pesh whey)<br/><strong>Range</strong> close (25 ft. + 5 ft./2 levels)<br/><strong>Target</strong> one living creature with 7 HD or less<br/><strong>Duration</strong> 1 day/level or until discharged (D)<br/><strong>Saving Throw</strong> Will negates; <strong>Spell Resistance</strong> yes</p>
<p>This spell functions like <Link to="/spell/lesser_geas">lesser geas</Link>, except the only allowed command is "use <Link to="/drug/pesh">pesh</Link> or refined pesh."</p>
<h3 id="feat-sahir_afiyun-suffocation-instant">Suffocation, Instant</h3>
<p><strong>Sources</strong> <Link to="/source/dark_markets___a_guide_to_katapesh">Dark Markets - A Guide to Katapesh pg. 57</Link><br/><strong>School</strong> <Link to="/spelldef/necromancy">necromancy</Link> [<Link to="/spelldef/death">death</Link>]; <strong>Level</strong> sahir-afiyun 5<br/><strong>Casting Time</strong> 1 standard action<br/><strong>Components</strong> V, S<br/><strong>Range</strong> touch<br/><strong>Target</strong> living creature touched<br/><strong>Duration</strong> instantaneous<br/><strong>Saving Throw</strong> Fortitude partial; <strong>Spell Resistance</strong> yes</p>
<p>This spell functions like <Link to="/spell/slay_living">slay living</Link>, and kills by immediate suffocation. Creatures that do not need to breathe are immune to this spell. The target is considered to have taken a dose of <Link to="/drug/pesh">pesh</Link> for the purpose of addiction and withdrawal effects.</p>
<h3 id="feat-sahir_afiyun-suffocation-slow">Suffocation, Slow</h3>
<p><strong>Sources</strong> <Link to="/source/dark_markets___a_guide_to_katapesh">Dark Markets - A Guide to Katapesh pg. 57</Link><br/><strong>School</strong> <Link to="/spelldef/necromancy">necromancy</Link> [<Link to="/spelldef/death">death</Link>]; <strong>Level</strong> sahir-afiyun 2<br/><strong>Casting Time</strong> 1 standard action<br/><strong>Components</strong> V, S<br/><strong>Range</strong> touch<br/><strong>Target</strong> living creature touched<br/><strong>Duration</strong> 1 minute/level<br/><strong>Saving Throw</strong> Fortitude negates; <strong>Spell Resistance</strong> yes</p>
<p>The target is unable to breathe and is treated as if she is holding her breath (see the <Link to="/rule/suffocation">rules for suffocation</Link>). Strong stimulants, effects that increase the target's Constitution, or physical trauma (such as taking 10 or more points of damage from a single attack) negate the spell immediately. Creatures that do not need to breathe are immune to this spell. The target is considered to have taken a dose of <Link to="/drug/pesh">pesh</Link> for the purpose of addiction and withdrawal effects. Canny sahir use this spell to subtly kill enemies, as the spell mimics a pesh overdose.</p>
</blockquote>
<p><strong>Special:</strong> You can gain this feat multiple times. Its effects do not stack. Each time you take the feat, add one or more sahir-afiyun spells to your spell list.</p>
</>};
const _sand_strike = {title: "Sand Strike", jsx: <><h2 id="feat-sand_strike-sand-strike-combat">Sand Strike (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_from_the_fringe">Heroes from the Fringe pg. 9</Link></p>
<p>You can incorporate sand as part of your unarmed fighting techniques.<br/><strong>Prerequisites:</strong> <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>, <Link to="/race/dwarf">dwarf</Link>, proficiency with the <Link to="/eq-weapon/cestus">cestus</Link>.<br/><strong>Benefit:</strong> You can take 1 minute to tightly embed sand into the joints and crevices of a pair of cestuses you wear. While they have sand embedded in them, the cestuses gain +1 hardness and +5 hit points. While wearing cestuses embedded with sand, you can perform a <Link to="/rule/dirty_trick">dirty trick</Link> combat maneuver to <Link to="/misc/blind">blind</Link> a foe in place of one of your melee attacks without provoking an attack of opportunity. Doing so causes the cestuses to no longer have sand embedded in them. You can embed a single cestus with sand as a full-round action, but you take a -4 penalty on the dirty trick combat maneuver check using a single cestus.</p>
</>};
const _sandwalker = {title: "Sandwalker", jsx: <><h2 id="feat-sandwalker-sandwalker">Sandwalker</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_fire_players_guide">Legacy of Fire Player's Guide pg. 20</Link></p>
<p>You are at home on the shifting waves of sand.<br/><strong>Prerequisites:</strong> Dex 13, Con 13.<br/><strong>Benefit:</strong> When <Link to="/rule/desert_terrain">desert terrain</Link> would reduce your overland movement speed to 1/2 normal, you can move at 3/4 your normal speed. You gain a +2 bonus to Survival checks to find food and water, and to checks to avoid getting lost in a desert.</p>
</>};
const _saoc_brethren_initiate = {title: "Saoc Brethren Initiate", jsx: <><h2 id="feat-saoc_brethren_initiate-saoc-brethren-initiate">Saoc Brethren Initiate</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_ancients">Blood of the Ancients pg. 10</Link></p>
<p>You follow the ancient teachings of the Saoc Brethren, adopting a multidisciplinary approach to charting and predicting <Link to="/rule/astrological_events">astrological events</Link>. This insight allows you to easily locate and apply the effects of celestial phenomena.<br/><strong>Prerequisites:</strong> Knowledge (arcana) 1 rank, Knowledge (nature) 1 rank, Knowledge (planes) 1 rank.<br/><strong>Benefit:</strong> Gain a +3 bonus on skill checks to detect an astrological event. All bonuses you gain from astrological events are increased by 1, and any penalties are decreased by 1 (to a minimum penalty of -1).</p>
</>};
const _saoc_brethren_scholar = {title: "Saoc Brethren Scholar", jsx: <><h2 id="feat-saoc_brethren_scholar-saoc-brethren-scholar">Saoc Brethren Scholar</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_ancients">Blood of the Ancients pg. 10</Link></p>
<p>You have learned to draw additional power from celestial phenomena, harnessing their influence for longer than their natural duration.<br/><strong>Prerequisites:</strong> <Link to="/feat/saoc_brethren_initiate">Saoc Brethren Initiate</Link>, Knowledge (arcana) 5 ranks, Knowledge (nature) 5 ranks, Knowledge (planes) 5 ranks.<br/><strong>Benefit:</strong> You increase the duration of effects caused by <Link to="/rule/astrological_events">astrological events</Link>. The duration of effects that last less than a day is increased by 50%, while those that last 24 hours or longer last 1 additional day.</p>
</>};
const _sap_adept = {title: "Sap Adept", jsx: <><h2 id="feat-sap_adept-sap-adept-combat">Sap Adept (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>You know just where to hit to knock the sense out of your foe.<br/><strong>Prerequisites:</strong> <Link to="/ability/sneak_attack">Sneak attack</Link> +1d6.<br/><strong>Benefit:</strong> Whenever you use a bludgeoning weapon to deal nonlethal sneak attack damage, you gain a bonus on your damage roll equal to the number of sneak attack damage dice you rolled.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-sap_adept--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-sap_adept-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you use this feat, you can spend a number of stamina points equal to the number of sneak attack dice you roll to increase the amount of nonlethal damage dealt by double the number of stamina points you spent.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _sap_master = {title: "Sap Master", jsx: <><h2 id="feat-sap_master-sap-master-combat">Sap Master (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>You knock the sense out of foes with a well-timed surprise attack.<br/><strong>Prerequisites:</strong> <Link to="/ability/sneak_attack">Sneak attack</Link> +3d6, <Link to="/feat/sap_adept">Sap Adept</Link>.<br/><strong>Benefit:</strong> Whenever you use a bludgeoning weapon to deal nonlethal sneak attack damage to a <Link to="/rule/flat_footed">flat-footed</Link> opponent, roll your sneak attack dice twice, totaling the results as your nonlethal sneak attack damage for that attack.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-sap_master--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-sap_master-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>You can spend 10 stamina points to use this feat on one attack against an opponent you are flanking, instead of one that is flat-footed.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _savage_critical = {title: "Savage Critical", jsx: <><h2 id="feat-savage_critical-savage-critical">Savage Critical</h2>
<p><strong>Sources</strong> <Link to="/source/monster_codex">Monster Codex pg. 153</Link></p>
<p>You are able to land critical hits precisely, dealing devastating damage.<br/><strong>Prerequisites:</strong> Str 19, <Link to="/monster/ogre">ogre</Link>, <Link to="/ability/sneak_attack">sneak attack</Link> +2d6.<br/><strong>Benefit:</strong> When you hit a creature using the <Link to="/feat/vital_strike">Vital Strike</Link> feat or confirm a critical hit against an opponent, add your sneak attack damage to the damage from the attack. This feat has no effect on attacks that already allow you to add sneak attack damage.</p>
</>};
const _savage_display = {title: "Savage Display", jsx: <><h2 id="feat-savage_display-savage-display-combat-performance">Savage Display (Combat, Performance)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>With your victory and a roar, you push yourself on with increased savagery.<br/><strong>Prerequisites:</strong> <Link to="/feat/dazzling_display">Dazzling Display</Link>.<br/><strong>Benefit:</strong> When you spend a swift action to make a <Link to="/rule/performance_combat">performance combat</Link> check, you gain a +2 bonus on your performance combat check and gain a +1d6 bonus on damage rolls until the end of your next turn. This extra damage is not <Link to="/misc/precision_damage">precision damage</Link>.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-savage_display--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-savage_display-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When using this feat, you can spend 2 stamina points to gain a +2d6 bonus on damage rolls (instead of +1d6).</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _savage_leap = {title: "Savage Leap", jsx: <><h2 id="feat-savage_leap-savage-leap-combat">Savage Leap (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/martial_arts_handbook">Martial Arts Handbook pg. 23</Link></p>
<p>You leap into the air while holding your opponent and slam him to the ground.<br/><strong>Prerequisites:</strong> <Link to="/feat/improved_grapple">Improved Grapple</Link>, <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>, <Link to="/feat/savage_slam">Savage Slam</Link>, base attack bonus +12 or monk level 10th.<br/><strong>Benefit:</strong> When you use Savage Slam, you can move yourself and your target up to half your speed before releasing the grapple. You provoke attacks of opportunity from this movement, but your target does not. If your target takes damage from Savage Slam, the target is <Link to="/misc/shaken">shaken</Link> for 1 round. You become <Link to="/rule/flat_footed">flat-footed</Link> until the start of your next turn if you move before using Savage Slam in this way.</p>
</>};
const _savage_slam = {title: "Savage Slam", jsx: <><h2 id="feat-savage_slam-savage-slam-combat">Savage Slam (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/martial_arts_handbook">Martial Arts Handbook pg. 23</Link></p>
<p>Using your lock on the enemy's body, you forcefully hurl your opponent to the ground.<br/><strong>Prerequisites:</strong> <Link to="/feat/improved_grapple">Improved Grapple</Link>, <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>.<br/><strong>Benefit:</strong> When you begin your turn grappling an opponent, instead of attempting a combat maneuver check to maintain the grapple, you can try to viciously slam your opponent down. As a standard action, you can attempt a <Link to="/rule/grapple">grapple</Link> combat maneuver check against the opponent. If you succeed, you release your grapple and the opponent falls <Link to="/rule/prone">prone</Link> in an unoccupied square of your choice adjacent to you. If you attempt to throw your foe into a hazardous location, such as a <Link to="/spell/wall_of_fire">wall of fire</Link> or a pit, the target receives a +4 bonus to its CMD against your attempt. As long as the opponent lands on solid ground or a solid object, it takes damage equal to your unarmed strike's damage.</p>
</>};
const _savage_surge = {title: "Savage Surge", jsx: <><h2 id="feat-savage_surge-savage-surge-combat-performance">Savage Surge (Combat, Performance)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_combat">Inner Sea Combat pg. 12</Link></p>
<p>You can channel your rage into crowd-pleasing displays of brutality that aid you in the arena.<br/><strong>Prerequisites:</strong> <Link to="/feat/intimidating_prowess">Intimidating Prowess</Link>, rage class feature.<br/><strong>Benefit:</strong> When attempting a <Link to="/rule/performance_combat">performance combat</Link> check while raging, you may, as a free action, expend a number of your daily rounds of rage up to half your <Link to="/class/barbarian">barbarian</Link> level to create a display of savagery. You gain a bonus on the performance combat check equal to half the number of rounds expended, rounded down. If you expend all your remaining rounds of rage in this manner, thus ending your rage, you gain an additional +2 bonus on the check.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-savage_surge--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-savage_surge-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/weapon_masters_handbook">Weapon Master's Handbook pg. 25</Link><br/>You can spend stamina points instead of rounds of rage when using Savage Surge.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _saving_shield = {title: "Saving Shield", jsx: <><h2 id="feat-saving_shield-saving-shield-combat">Saving Shield (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>You deflect attacks that could mean your ally's death.<br/><strong>Prerequisites:</strong> <Link to="/feat/shield_proficiency">Shield Proficiency</Link>.<br/><strong>Benefit:</strong> Whenever an adjacent ally is the target of an attack, you can, as an immediate action, grant that adjacent ally a +2 shield bonus to AC. You must be wielding a <Link to="/eq-armor/light_shield">light shield</Link>, <Link to="/eq-armor/heavy_shield">heavy shield</Link>, or <Link to="/eq-armor/tower_shield">tower shield</Link> to use this feat.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-saving_shield--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-saving_shield-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you use this feat, you can spend 2 stamina points to increase the shield bonus granted to your ally by an amount equal to the enhancement bonus of the shield you are using.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-saving_shield--table-1"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Saving Shield</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>Shielding a comrade from harm gives you a chance to strike back.<br/><strong>Prerequisites:</strong> Saving Shield.<br/><strong>Benefit:</strong> The shield bonus you grant an ally with Saving Shield increases to +3. If you use Saving Shield to successfully negate an attack against an adjacent ally, you can immediately make an attack of opportunity against the attacker so long as it is within your melee reach.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _saviors_arrow = {title: "Savior's Arrow", jsx: <><h2 id="feat-saviors_arrow-saviors-arrow">Savior's Arrow</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 215</Link></p>
<p>Calling on the power of Erastil, you can fire an arrow that heals instead of harms.<br/><strong>Prerequisites:</strong> Ability to cast <em>cure</em> spells, proficient with longbow, worshiper of <Link to="/faith/erastil">Erastil</Link>.<br/><strong>Benefit:</strong> Once per day when you cast a <Link to="/main/cure_spells">cure spell</Link>, you can replace the normal somatic component with drawing a <Link to="/eq-weapon/longbow">longbow</Link> to create a shaft of green glowing light. When you fire the bow as a part of casting the spell and hit your target with a ranged touch attack, the green shaft of light cures the target as if it were touched by the <em>cure</em> spell.</p>
</>};
const _scale_and_skin = {title: "Scale and Skin", jsx: <><h2 id="feat-scale_and_skin-scale-and-skin">Scale and Skin</h2>
<p><strong>Sources</strong> <Link to="/source/magic_tactics_toolbox">Magic Tactics Toolbox pg. 5</Link></p>
<p>When you are changed by magic, your skin also toughens.<br/><strong>Prerequisites:</strong> Con 13.<br/><strong>Benefit:</strong> Whenever a transmutation spell or spell-like ability affects you, your natural armor bonus increases by 1. If you have no natural armor bonus to Armor Class, treat your natural armor bonus as 0 for the purposes of this feat. The bonus to your natural armor bonus increases by 2 if the caster level of the effect is 10th or higher.</p>
</>};
const _scaled_disciple = {title: "Scaled Disciple", jsx: <><h2 id="feat-scaled_disciple-scaled-disciple">Scaled Disciple</h2>
<p><strong>Sources</strong> <Link to="/source/kobolds_of_golarion">Kobolds of Golarion pg. 25</Link></p>
<p>Your draconic heritage manifests as divine power.<br/><strong>Prerequisites:</strong> Ability to spontaneously cast divine spells, <Link to="/race/kobold">kobold</Link>.<br/><strong>Benefit:</strong> You gain a +1 bonus to your caster level when casting spells included in the <Link to="/domain/dragon">Dragon</Link> domain or subdomains. Your spontaneous divine spellcasting qualifies in place of arcane casting for the <Link to="/pclass/dragon_disciple">dragon disciple</Link> prestige class, and you may increase spellcasting in your spontaneous divine class as you progress in dragon disciple levels. Add the bonus spells gained from the blood of dragons ability to those you can cast as divine spells.</p>
</>};
const _scapegoat = {title: "Scapegoat", jsx: <><h2 id="feat-scapegoat-scapegoat">Scapegoat</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_coven">Blood of the Coven pg. 20</Link></p>
<p>Your calloused soul attracts curses, even those afflicting others, and you have grown resistant to their effects.<br/><strong>Prerequisites:</strong> <Link to="/feat/great_fortitude">Great Fortitude</Link> or <Link to="/feat/iron_will">Iron Will</Link>.<br/><strong>Benefit:</strong> You gain a +2 bonus on saving throws against curses. Once per day as a standard action, you can touch a creature suffering from a curse effect in an attempt to remove that curse from its target. You must attempt a character level check against the DC of the curse effect you wish to absorb. If you succeed, the curse is removed from the target but immediately affects you instead as if you were the original target and had failed your initial saving throw against the curse; you are subject to the curse's effects, removal conditions, and remaining duration.</p>
</>};
const _scarlet_rose_devotion = {title: "Scarlet Rose Devotion", jsx: <><h2 id="feat-scarlet_rose_devotion-scarlet-rose-devotion"><Link to="/rule/aff_scarred_ladies">Scarlet Rose</Link> Devotion</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 85</Link></p>
<p>Through the bond of sisterhood, you can inspire your allies to overcome terrible threats.<br/><strong>Prerequisites:</strong> <Link to="/feat/bodyguard">Bodyguard</Link>, <Link to="/feat/combat_reflexes">Combat Reflexes</Link>, Perform (oratory) 3 ranks, any good alignment.<br/><strong>Benefit:</strong> Whenever an ally within 30 feet attempts a saving throw, you can attempt a DC 10 Perform (oratory) check as an immediate action. If you are successful, the ally gains a +2 morale bonus on her saving throw. This ability has no effect if your ally cannot hear you speak or understand your words.</p>
</>};
const _scarred_legion = {title: "Scarred Legion", jsx: <><h2 id="feat-scarred_legion-scarred-legion-teamwork">Scarred Legion (Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/monster_codex">Monster Codex pg. 164</Link></p>
<p>Your ritual scars make you more fearsome, and allies with similar scars grow bolder when they're near you.<br/><strong>Benefit:</strong> You gain a +2 bonus on Intimidate checks. You also gain a +2 morale bonus on Will saving throws while adjacent to an ally with this feat. When you charge, if you started the charge adjacent to an ally with this feat, you retain the bonus on Will saves until the start of your next turn.</p>
</>};
const _scarring_spell = {title: "Scarring Spell", jsx: <><h2 id="feat-scarring_spell-scarring-spell-metamagic">Scarring Spell (Metamagic)</h2>
<p><strong>Sources</strong> <Link to="/source/occult_adventures">Occult Adventures pg. 139</Link></p>
<p>Your emotion-affecting magic causes psychic trauma in your opponents.<br/><strong>Benefit:</strong> When a creature fails a saving throw against a scarring spell, for the next 24 hours that creature takes a -2 penalty on saving throws against emotion and fear effects you create, and a -1 penalty on saving throws against other emotion and fear effects. Penalties from multiple scarring spells don't stack. This metamagic feat can be applied only to spells with the emotion or fear descriptor. A scarring spell uses up a spell slot 1 level higher than the spell's actual level.</p>
</>};
const _scarring_spell_like_ability = {title: "Scarring Spell-Like Ability", jsx: <><h2 id="feat-scarring_spell_like_ability-scarring-spell-like-ability-monster">Scarring Spell-Like Ability (Monster)</h2>
<p><strong>Sources</strong> <Link to="/source/horror_adventures">Horror Adventures pg. 92</Link></p>
<p>Your spell-like ability leaves mental scars.<br/><strong>Prerequisites:</strong> Spell-like ability at caster level 4th or higher.<br/><strong>Benefit:</strong> Choose one of your spell-like abilities, subject to the restrictions described in this feat. You can use the chosen spell-like ability as a scarring spell-like ability three times per day (or less, if the ability is normally usable only once or twice per day).</p>
<p>When you use a scarring spell-like ability, a target that fails its saving throw against the spell-like ability takes a -2 penalty on saving throws against emotion and fear effects you create, and a -1 penalty on saving throws against other emotion and fear effects, for the next 24 hours. If the spell-like ability doesn't allow a saving throw, you can't choose to enhance it with this feat. Penalties from multiple scarring spell-like abilities don't stack. This feat can be applied only to spell-like abilities with the emotion or fear descriptor.</p>
<p>You can only select a spell-like ability duplicating a spell with a level less than or equal to 1/2 your caster level (round down) - 1</p>
<p><strong>Special:</strong> This feat can be taken multiple times. Each time it is taken, you can apply it to a different spell-like ability.</p>
<ScrollContainer id="feat-scarring_spell_like_ability--table-0"><table>
<thead>
<tr>
<th>Spell Level</th>
<th>Caster Level</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>2nd</td>
</tr>
<tr>
<td>1st</td>
<td>4th</td>
</tr>
<tr>
<td>2nd</td>
<td>6th</td>
</tr>
<tr>
<td>3rd</td>
<td>8th</td>
</tr>
<tr>
<td>4th</td>
<td>10th</td>
</tr>
<tr>
<td>5th</td>
<td>12th</td>
</tr>
<tr>
<td>6th</td>
<td>14th</td>
</tr>
<tr>
<td>7th</td>
<td>16th</td>
</tr>
<tr>
<td>8th</td>
<td>18th</td>
</tr>
<tr>
<td>9th</td>
<td>20th</td>
</tr>
</tbody></table></ScrollContainer>
</>};
const _scavengers_eye = {title: "Scavenger's Eye", jsx: <><h2 id="feat-scavengers_eye-scavengers-eye">Scavenger's Eye</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 165</Link></p>
<p>Your gaze is naturally drawn to valuable glittering objects.<br/><strong>Prerequisites:</strong> <Link to="/race/tengu">Tengu</Link>.<br/><strong>Benefit:</strong> You gain a +2 bonus on <Link to="/skill/appraise">Appraise</Link> checks. You may determine the most valuable item in a hoard as a standard action and gain an additional +2 bonus on the Appraise check to do so. In addition, if you fail an Appraise check by 5 or more, you treat the check as if you had failed by less than 5.<br/><strong>Normal:</strong> Determining the most valuable object in a treasure hoard takes 1 full-round action.</p>
</>};
const _scavengers_luck = {title: "Scavenger's Luck", jsx: <><h2 id="feat-scavengers_luck-scavengers-luck">Scavenger's Luck</h2>
<p><strong>Sources</strong> <Link to="/source/technology_guide">Technology Guide pg. 7</Link></p>
<p>You coax better behavior out of timeworn technology.<br/><strong>Prerequisites:</strong> Knowledge (engineering) 1 rank<br/><strong>Benefit:</strong> When your check for using a piece of <Link to="/rule/timeworn_technology">timeworn technology</Link> results in a glitch, you can roll again. You must choose to reroll before determining the specific glitch, and must take the second result, even if it's worse. When you use timeworn technology, it doesn't automatically glitch on a natural 1.</p>
</>};
const _scholar = {title: "Scholar", jsx: <><h2 id="feat-scholar-scholar">Scholar</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 125</Link>, <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 288</Link></p>
<p>You have graduated from one of the many colleges, universities, and specialized schools of higher learning scattered throughout the Inner Sea region.<br/><strong>Benefit:</strong> Pick any two Knowledge skills. You gain a +2 bonus on checks with these two skills. If you have 10 or more ranks in one of these Knowledge skills, the bonus increases to +4 for that skill.<br/><strong>Special:</strong> This feat is unaffiliated; a creature need not be affiliated with the <Link to="/rule/magaambya">Magaambya</Link> to select this feat.</p>
</>};
const _school_familiar = {title: "School Familiar", jsx: <><h2 id="feat-school_familiar-school-familiar">School Familiar</h2>
<p><strong>Sources</strong> <Link to="/source/familiar_folio">Familiar Folio pg. 14</Link></p>
<p>Your familiar is tied to your school specialization.<br/><strong>Prerequisites:</strong> <Link to="/sidekick/familiar">Familiar</Link> effective level 5th, specialized arcane school class feature.<br/><strong>Benefit:</strong> You can apply the <Link to="/arc-familiar/school_familiar">school familiar</Link> archetype to your familiar.</p>
</>};
const _school_strike = {title: "School Strike", jsx: <><h2 id="feat-school_strike-school-strike-combat">School Strike (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>You focus the secrets of your school of wizardry into your unarmed strike.<br/><strong>Prerequisites:</strong> Wizard school class feature, <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>.<br/><strong>Benefit:</strong> When you gain this feat, choose one <Link to="/ability/arcane_schools">arcane school</Link> power that you can use to affect no more than one opponent. If you make a successful unarmed strike against an opponent, in addition to dealing your unarmed strike damage, you can use a swift action to deliver the effects of the chosen school power to that opponent. Doing so provokes no attacks of opportunity.<br/><strong>Special:</strong> You can take this feat multiple times. Each time you take it, you apply it to a different qualifying arcane school power.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-school_strike--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-school_strike-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>After hitting with an unarmed strike, you can spend 2 stamina points to apply the effects of your chosen arcane school power as a free action instead of a swift action.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _schooled_resolve = {title: "Schooled Resolve", jsx: <><h2 id="feat-schooled_resolve-schooled-resolve">Schooled Resolve</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_night">Blood of the Night pg. 28</Link></p>
<p>Your intensive combat training to fight vampiric forces allows you to fight off their mental spells and effects using your resistance to fear.<br/><strong>Prerequisites:</strong> Bravery class feature.<br/><strong>Benefit:</strong> You add your bravery bonus on Will saves against mind-affecting spells and effects from <Link to="/template/vampire">vampires</Link>. This does not stack with the normal bravery bonus on saves against fear effects.</p>
</>};
const _scion_of_the_land = {title: "Scion of the Land", jsx: <><h2 id="feat-scion_of_the_land-scion-of-the-land-teamwork">Scion of the Land (Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 117</Link>, <Link to="/source/heroes_of_the_wild">Heroes of the Wild pg. 19</Link></p>
<p>You are strongly linked to natural terrain and to others who share your link.<br/><strong>Prerequisites:</strong> Survival 1 rank.<br/><strong>Benefit:</strong> When traveling through terrain in which you can leave no trail and be impossible to track (as a result of <Link to="/ability/favored_terrain">favored terrain</Link>, trackless step, or a similar class feature), you grant that ability to allies within 60 feet who also have this feat.</p>
<p>If an ally within 60 feet who has this feat is also able to move normally through the current terrain without leaving tracks, you gain a +1 bonus on Knowledge (nature), Perception, and Survival checks while in that terrain.</p>
</>};
const _scion_of_the_lost_empire = {title: "Scion of the Lost Empire", jsx: <><h2 id="feat-scion_of_the_lost_empire-scion-of-the-lost-empire-teamwork">Scion of the Lost Empire (Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_races">Inner Sea Races pg. 208</Link></p>
<p>Though you might not be able to trace your lineage back to Azlant, you can feel the ancient power in your blood whenever you're near others like yourself.<br/><strong>Prerequisites:</strong> <Link to="/race/human">Human</Link> (Chelaxian or Taldan).<br/><strong>Benefit:</strong> While you're adjacent to an ethnically Chelish or Taldan ally who also has this feat, you gain a +2 competence bonus on a single attack roll, saving throw, ability check, or skill check as an immediate action. You must choose to use this ability before making the roll.</p>
</>};
const _scorching_weapons = {title: "Scorching Weapons", jsx: <><h2 id="feat-scorching_weapons-scorching-weapons-combat">Scorching Weapons (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 130</Link></p>
<p>Elemental fire stirs within your body, boiling your blood and rendering you resistant to flame.<br/><strong>Prerequisites:</strong> <Link to="/race/ifrit">Ifrit</Link>.<br/><strong>Benefit:</strong> You gain a +2 bonus on saving throws against fire attacks and spells with the fire descriptor or light descriptor. As a swift action, you can make up to two held manufactured metallic weapons become red-hot for 1 round, dealing 1 additional point of fire damage with a successful hit. This does not stack with other effects that add fire damage to weapons, such as the <Link to="/magic-enh/flaming">flaming</Link> weapon special ability.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-scorching_weapons--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-scorching_weapons-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you use this feat to make one or more metallic weapons red hot for 1 round, you can spend 2 stamina points to increase the additional fire damage to 2 points, and have that damage stack with other effects that add fire damage to a weapon (such as the <em>flaming</em> weapon special ability).</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _scorpion_style = {title: "Scorpion Style", jsx: <><h2 id="feat-scorpion_style-scorpion-style-combat">Scorpion Style (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 132</Link></p>
<p>You can perform an unarmed strike that greatly hampers your target's movement.<br/><strong>Prerequisites:</strong> <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>.<br/><strong>Benefit:</strong> To use this feat, you must make a single unarmed attack as a standard action. If this unarmed attack hits, you deal damage normally, and the target's base land speed is reduced to 5 feet for a number of rounds equal to your Wisdom modifier unless it makes a Fortitude saving throw (DC 10 + 1/2 your character level + your Wis modifier).</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-scorpion_style--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-scorpion_style-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you hit with an unarmed attack using this feat and the target successfully saves against the effect, you can spend 2 stamina points to reduce the target's movement speed by half for 1 round.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-scorpion_style--table-1"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Scorpion Style</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>Your unarmed strikes can induce a near-crippling lethargy in your enemies.<br/><strong>Prerequisites:</strong> Scorpion Style.<br/><strong>Benefit:</strong> Whenever you are using Scorpion Style, you add your tier to the number of rounds the target's base land speed is reduced. You can expend one use of mythic power when making your attack to slow your target, as the spell <Link to="/spell/slow">slow</Link>, unless it succeeds at a Fortitude save (DC 10 + 1/2 your character level + your Wisdom modifier). The slowing effect supersedes the normal speed penalty of your Scorpion Strike, but lasts for an equal number of rounds.</p>
</td></tr></tbody></table></ScrollContainer></div><div className="sideNoteWrap constrained roundish singular optional elephant"><ScrollContainer id="feat-scorpion_style--table-2"><table><tbody><tr><ThLink scope="row" to="/rule/the_elephant_in_the_room"><IonIcon aria-label="The Elephant in the Room" icon="/icons/elephant.svg" /></ThLink><td><p><strong>Sources</strong> <Link to="/source/the_elephant_in_the_room_feat_taxes_in_pathfinder">The Elephant in the Room: Feat Taxes in Pathfinder</Link><br/>This feat has been removed, replaced with the new <Link to="/rule/scorpion_stance">Scorpion Stance</Link> feat.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _scouting_summons = {title: "Scouting Summons", jsx: <><h2 id="feat-scouting_summons-scouting-summons-metamagic">Scouting Summons (Metamagic)</h2>
<p><strong>Sources</strong> <Link to="/source/monster_summoners_handbook">Monster Summoner's Handbook pg. 14</Link></p>
<p>Your experiments with the connection between summoners and the creatures they summon have taught you to see through the eyes of a summoned creature for a short time.<br/><strong>Prerequisites:</strong> <Link to="/feat/spell_focus">Spell Focus</Link> (conjuration), ability to cast <Link to="/spell/magic_jar">magic jar</Link>.<br/><strong>Benefit:</strong> When casting a conjuration (summoning) spell that summons a single creature, you can possess the creature as per <em>magic jar</em> (but with no receptacle necessary). If the creature takes damage while you possess it, you must succeed at a <Link to="/rule/concentration">concentration</Link> check (DC equal to the amount of damage taken) or be ejected from the creature immediately. If the creature takes enough damage to reduce it to 0 hit points or fewer, you are immediately ejected from the creature and take an amount of damage equal to double the level of the spell slot used to summon that creature. A scouting summons spell takes up a spell slot 2 levels higher than the spell's actual level.</p>
</>};
const _scribe_scroll = {title: "Scribe Scroll", jsx: <><h2 id="feat-scribe_scroll-scribe-scroll-item-creation">Scribe Scroll (Item Creation)</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 132</Link></p>
<p>You can create magic scrolls.<br/><strong>Prerequisites:</strong> Caster level 1st.<br/><strong>Benefit:</strong> You can create a scroll of any spell that you know. Scribing a scroll takes 2 hours if its base price is 250 gp or less, otherwise scribing a scroll takes 1 day for each 1,000 gp in its base price. To scribe a scroll, you must use up raw materials costing half of this base price. See the <Link to="/rule/magic_item_creation">magic item creation rules</Link> for more information.</p>
</>};
const _scribe_spell_equation = {title: "Scribe Spell Equation", jsx: <><h2 id="feat-scribe_spell_equation-scribe-spell-equation">Scribe Spell Equation</h2>
<p><strong>Sources</strong> <Link to="/source/plane_hoppers_handbook">Plane-Hopper's Handbook pg. 15</Link></p>
<p>You pluck runes and glyphs from your crystalline dust and arrange them into an equation that holds magic for later use.<br/><strong>Prerequisites:</strong> <Link to="/feat/scribe_scroll">Scribe Scroll</Link>, <Link to="/race/aphorite">aphorite</Link>, caster level 5th, crystalline dust racial trait.<br/><strong>Benefit:</strong> You manipulate the runes and glyphs of your crystalline dust into an equation that describes a specific spell. This process is identical to scribing a scroll, except that the spell is stored as a specific pattern in your crystalline dust, visible only to you. You can activate the spell in the same way you would activate a scroll, except that you need only one hand free to trace the final glyph in the equation, releasing the spell. The cost of materials to store a spell equation is the same price as scribing an equivalent scroll. You can have one spell equation stored at a time, plus one additional spell when your character level reaches 10th, 15th, and 20th levels.</p>
</>};
const _scrutinize_spell = {title: "Scrutinize Spell", jsx: <><h2 id="feat-scrutinize_spell-scrutinize-spell">Scrutinize Spell</h2>
<p><strong>Sources</strong> <Link to="/source/path_of_the_hellknight">Path of the Hellknight pg. 39</Link></p>
<p>You can quickly size up spellcasters to gain an advantage when counterspelling their spells.<br/><strong>Prerequisites:</strong> Spellcraft 1 rank.<br/><strong>Benefit:</strong> When you witness a creature casting a spell, you can attempt a <Link to="/skill/spellcraft">Spellcraft</Link> check to determine what sort of spellcaster the target is - specifically, what the target's class is. The DC of this skill check is equal to 10 + the spellcaster's Hit Dice. If the target has levels in multiple spellcasting classes, succeeding at this check reveals what class spell list the spell came from. If the result of the check is high enough that it would identify the spell being cast (DC = 15 + the spell's level), you also identify the spell.</p>
<p>Once you have identified the target's class, you can add your Wisdom or Charisma modifier (whichever is higher) to Spellcraft checks to identify all spells the target casts from that class's spell list. Additionally, after you have determined the target's spellcasting class, you can attempt an <Link to="/skill/intimidate">Intimidate</Link> check as a free action to demoralize the target, gaining a bonus equal to your Wisdom or Charisma modifier (whichever is highest).</p>
</>};
const _sculpting_the_river = {title: "Sculpting the River", jsx: <><h2 id="feat-sculpting_the_river-sculpting-the-river-combat-combination">Sculpting the River (Combat, Combination)</h2>
<p><strong>Sources</strong> <Link to="/source/martial_arts_handbook">Martial Arts Handbook pg. 27</Link></p>
<p>Your deft strikes and canny positioning control the flow of combat.<br/><strong>Prerequisites:</strong> <Link to="/feat/dodge">Dodge</Link>, <Link to="/feat/improved_unarmed_strike">Improved Unarmed Strike</Link>, base attack bonus +6 or monk level 6th.<br/><strong>Benefit:</strong> When you deal damage with an unarmed attack to an opponent you have already damaged this round, you can impose a -1 penalty on that target's attacks against creatures other than you. The penalties stack and remain until the target misses an attack or the start of your next turn, whichever comes first.</p>
</>};
const _scurrying_swarmer = {title: "Scurrying Swarmer", jsx: <><h2 id="feat-scurrying_swarmer-scurrying-swarmer-combat">Scurrying Swarmer (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/dirty_tactics_toolbox">Dirty Tactics Toolbox pg. 23</Link></p>
<p>You abandon all notion of personal space when in danger, scurrying about your allies in search of the best vantage point from which to strike at your foes.<br/><strong>Prerequisites:</strong> <Link to="/race/ratfolk">Ratfolk</Link>, swarming racial trait.<br/><strong>Benefit:</strong> You can use your swarming racial trait to enter the square of any willing ally that is the same size as you or up to one size category larger, granting you the benefits of the swarming racial trait as if your ally were also a ratfolk with the swarming racial trait. Your ally gains no benefits from sharing its space with you unless it also has the swarming racial trait. Additionally, you treat any ally who shares its space with you as having the same <Link to="/main/teamwork_feat">teamwork feats</Link> that you do for the purpose of determining whether you gain a bonus from teamwork feats. Your ally doesn't gain any of the bonuses from these feats unless she actually has the teamwork feats. You and your ally's positioning and actions must still meet the prerequisites listed in a teamwork feat's description in order to gain the teamwork feat's listed bonus, but your ally is considered to be adjacent to you while you share her space for the purpose of determining whether you or your ally gains a benefit.</p>
</>};
const _scuttle = {title: "Scuttle", jsx: <><h2 id="feat-scuttle-scuttle">Scuttle</h2>
<p><strong>Sources</strong> <Link to="/source/giant_hunters_handbook">Giant Hunter's Handbook pg. 23</Link></p>
<p>You know how to keep your head down and crawl away undetected by larger foes.<br/><strong>Benefit:</strong> You can crawl at half your normal speed and can take a 5-foot step when crawling. When crawling, you don't provoke attacks of opportunity from opponents that are one or more size categories larger than you.<br/><strong>Normal:</strong> You can crawl 5 feet as a move action, and crawling provokes attacks of opportunity.</p>
</>};
const _sea_hunter = {title: "Sea Hunter", jsx: <><h2 id="feat-sea_hunter-sea-hunter-combat">Sea Hunter (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 195</Link></p>
<p>Your blows knock swimming opponents off balance.<br/><strong>Prerequisites:</strong> <Link to="/feat/combat_expertise">Combat Expertise</Link>, merfolk.<br/><strong>Benefit:</strong> When you make a successful melee attack against a swimming target, as a free action you can attempt to knock the target off balance. Treat this as a <Link to="/rule/trip">trip</Link> combat maneuver. If you succeed, the target is considered <Link to="/rule/off_balance">off-balance</Link> until it recovers its balance, usually by making a Swim check on its turn. This feat has no effect on creatures with a swim speed, those using magic such as freedom of movement, and creatures that can't be tripped.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-sea_hunter--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-sea_hunter-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 130</Link><br/>When you successfully knock a target off balance while using this feat, you can spend up to 5 stamina points to apply a penalty on the target's Swim checks to recover its balance from the effect equal to the number of stamina points you spent.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _sea_legs = {title: "Sea Legs", jsx: <><h2 id="feat-sea_legs-sea-legs">Sea Legs</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 117</Link></p>
<p>You have a sailor's instincts for moving about while aboard seagoing vessels.<br/><strong>Prerequisites:</strong> Profession (sailor) 5 ranks.<br/><strong>Benefit:</strong> You gain a +2 bonus on Acrobatics, Climb, and Swim checks.</p>
</>};
const _searing_distraction = {title: "Searing Distraction", jsx: <><h2 id="feat-searing_distraction-searing-distraction-combat">Searing Distraction (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_darklands">Heroes of the Darklands pg. 5</Link></p>
<p>You harry your foes with the light and heat of your weapon.<br/><strong>Prerequisites:</strong> <Link to="/feat/catch_off_guard">Catch Off-Guard</Link>.<br/><strong>Benefit:</strong> When you make an attack using a light source such as a <Link to="/eq-misc/sunrod">sunrod</Link> or <Link to="/eq-misc/torch">torch</Link> as an <Link to="/misc/improvised_weapon">improvised weapon</Link>, the target must succeed at a Fortitude save or be <Link to="/misc/dazzled">dazzled</Link> for 1 round. On a critical hit, the target is instead <Link to="/misc/blinded">blinded</Link> for 1 round. The DC of the effect is 10 + half your character level + your Dexterity modifier. Blind targets are immune to this effect.</p>
</>};
const _seasoned_flier = {title: "Seasoned Flier", jsx: <><h2 id="feat-seasoned_flier-seasoned-flier">Seasoned Flier</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_wilderness">Ultimate Wilderness pg. 13</Link></p>
<p>You have trained long and hard at flight.<br/><strong>Prerequisites:</strong> Dex 15, Fly 5 ranks, fly speed, <Link to="/race/gathlain">gathlain</Link>.<br/><strong>Benefit:</strong> Your maneuverability while flying improves to average.</p>
</>};
const _second_chance = {title: "Second Chance", jsx: <><h2 id="feat-second_chance-second-chance-combat">Second Chance (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>Quick reflexes turn missed strikes into second chances.<br/><strong>Prerequisites:</strong> Int 13, <Link to="/feat/combat_expertise">Combat Expertise</Link>, base attack bonus +6.<br/><strong>Benefit:</strong> When making a full attack, if you miss on your first attack, you can forgo making any other attacks for the rest of your turn to reroll that attack at your highest base attack bonus.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-second_chance--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-second_chance-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 131</Link><br/>You can select this feat even if you don't meet the ability score prerequisite (Intelligence 13). You gain the benefits of this feat only as long as you have at least 1 stamina point in your stamina pool. After you use Second Chance, you can spend 5 stamina points to still make an attack at your second-highest attack bonus after rerolling your first attack.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _second_wind = {title: "Second Wind", jsx: <><h2 id="feat-second_wind-second-wind-combat-performance">Second Wind (Combat, Performance)</h2>
<p><strong>Sources</strong> <Link to="/source/people_of_the_river">People of the River pg. 15</Link></p>
<p>The roar of the crowd strengthens your resolve.<br/><strong>Prerequisites:</strong> <Link to="/feat/endurance">Endurance</Link>.<br/><strong>Benefit:</strong> When you spend a swift action to attempt a <Link to="/rule/performance_combat">performance combat</Link> check, you gain a +2 bonus on your performance combat check, and if you are <Link to="/misc/shaken">shaken</Link>, <Link to="/misc/sickened">sickened</Link>, or <Link to="/misc/fatigued">fatigued</Link>, these conditions are suppressed until the end of your next turn.</p>
</>};
const _secret_capital = {title: "Secret Capital", jsx: <><h2 id="feat-secret_capital-secret-capital">Secret Capital</h2>
<p><strong>Sources</strong> <Link to="/source/andoran_birthplace_of_freedom">Andoran, Birthplace of Freedom pg. 35</Link></p>
<p>You have access to family connections and secret funds you can use to make things happen more easily.<br/><strong>Prerequisites:</strong> Int 13, member of the Seven Houses.<br/><strong>Benefit:</strong> When you use gp to <Link to="/rule/gaining_capital">buy capital</Link> using the <Link to="/rule/downtime">downtime</Link> rules, you pay only 75% of the normal cost.</p>
</>};
const _secret_language = {title: "Secret Language", jsx: <><h2 id="feat-secret_language-secret-language-teamwork">Secret Language (Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/cohorts_and_companions">Cohorts and Companions pg. 23</Link></p>
<p>You and your allies have worked out a complex set of codes and phrases that allow you to secretly pass information back and forth.<br/><strong>Prerequisites:</strong> Bluff 1 rank, Linguistics 1 rank, Sense Motive 1 rank.<br/><strong>Benefit:</strong> You gain a +5 circumstance bonus on Bluff checks made to pass secret messages to other characters that have this feat, and can communicate as much information as you could normally say in one round as a swift action.</p>
</>};
const _secret_of_magical_discipline = {title: "Secret of Magical Discipline", jsx: <><h2 id="feat-secret_of_magical_discipline-secret-of-magical-discipline">Secret of Magical Discipline</h2>
<p><strong>Sources</strong> <Link to="/source/chronicle_of_legends">Chronicle of Legends pg. 9</Link></p>
<p>Your study and devotion to magic allows you to access spells beyond your ken.<br/><strong>Prerequisites:</strong> Secret class feature.<br/><strong>Benefit:</strong> Once per day, you can cast any spell as if it were one of your prepared spells or spells known. This action expends either a spell slot or a prepared spell of the same spell level. Casting a spell this way always has a minimum casting time of 1 full round.<br/><strong>Special:</strong> You can gain this feat multiple times. Each time you take the feat, you can use this ability one additional time per day.</p>
</>};
const _secret_signs = {title: "Secret Signs", jsx: <><h2 id="feat-secret_signs-secret-signs">Secret Signs</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 288</Link>, <Link to="/source/pathfinder_campaign_setting">Pathfinder Campaign Setting pg. 57</Link></p>
<p>You are particularly adept at communicating with others via innuendo, gestures, and secret hand signs.<br/><strong>Prerequisites:</strong> Int 13.<br/><strong>Benefit:</strong> You gain a +4 bonus on Bluff checks made to pass secret messages. In addition, you are adept at hiding the somatic components of spellcasting. If you cast a spell that has only somatic components, an observer must make a Perception check opposed by your Sleight of Hand check to notice your spellcasting. Spellcraft checks made to identify any spell you cast that has somatic components take a -2 penalty.</p>
</>};
const _secret_stash_deed = {title: "Secret Stash Deed", jsx: <><h2 id="feat-secret_stash_deed-secret-stash-deed-grit">Secret Stash Deed (Grit)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 116</Link></p>
<p>You are so skilled at stashing small packets of firearm ammunition and black powder on your person that you sometimes surprise yourself when you find them.<br/><strong>Prerequisites:</strong> Grit class feature or <Link to="/feat/amateur_gunslinger">Amateur Gunslinger</Link> feat, Sleight of Hand 1 rank.<br/><strong>Benefit:</strong> Spend 1 grit point while in combat to recover either 1 bullet and 1 dose of black powder or 1 alchemical cartridge from a hidden stash on your person that you had, until now, forgotten about. If the bullet and black powder or the alchemical cartridges are normal shot, you do not need to pay for the ammunition. If you want to recover any other kind of ammunition, you must pay for it with gold pieces from your character's wealth. The grit cost of this deed cannot be decreased by the <Link to="/feat/signature_deed">Signature Deed</Link> feat, the true grit class feature, or any other similar effect that reduces the number of grit points you spend to use a deed. You also gain a +4 bonus on any <Link to="/skill/sleight_of_hand">Sleight of Hand</Link> checks made while gambling.</p>
</>};
const _secured_armor = {title: "Secured Armor", jsx: <><h2 id="feat-secured_armor-secured-armor-armor-mastery-combat">Secured Armor (Armor Mastery, Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/armor_masters_handbook">Armor Master's Handbook pg. 17</Link></p>
<p>You are adept at using your armor to cover your most vulnerable areas.<br/><strong>Prerequisites:</strong> Base attack bonus +11 or fighter level 8th, armor training class feature, proficiency with medium or heavy armor.<br/><strong>Benefit:</strong> When you are hit by a confirmed critical hit or a <Link to="/ability/sneak_attack">sneak attack</Link>, there is a 25% chance that the critical hit or sneak attack is negated and damage is instead rolled normally.<br/><strong>Special:</strong> This chance stacks with the <Link to="/magic-enh/light_fortification">light fortification</Link> and <Link to="/magic-enh/moderate_fortification">moderate fortification</Link> armor special abilities.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-secured_armor--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-secured_armor-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/armor_masters_handbook">Armor Master's Handbook pg. 21</Link><br/>If you fail to negate a critical hit against you, you can spend 5 stamina points to cause the attack to deal half damage.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _seductive_channel = {title: "Seductive Channel", jsx: <><h2 id="feat-seductive_channel-seductive-channel">Seductive Channel</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 215</Link></p>
<p>Even your healing is seductive.<br/><strong>Prerequisites:</strong> <Link to="/ability/channel_positive_energy">Channel positive energy</Link> class feature, worshiper of <Link to="/faith/calistria">Calistria</Link>.<br/><strong>Benefit:</strong> When you channel positive energy, those you heal can choose to take additional healing equal to your Charisma bonus (minimum 1), but in return they take a -2 penalty on Will saves against your charms, compulsions, and emotion effects and on Sense Motive checks against your Bluff checks. This penalty lasts for 24 hours. A creature cannot benefit from this feat again for the duration of this penalty.</p>
</>};
const _seeds_of_doubt = {title: "Seeds of Doubt", jsx: <><h2 id="feat-seeds_of_doubt-seeds-of-doubt">Seeds of Doubt</h2>
<p><strong>Sources</strong> <Link to="/source/faiths_and_philosophies">Faiths and Philosophies pg. 7</Link></p>
<p>You have learned to plant the seeds of your own doubt in the minds of others by way of your hexes.<br/><strong>Prerequisites:</strong> Hex class feature, <Link to="/feat/divine_defiance">Divine Defiance</Link>.<br/><strong>Benefit:</strong> As long as a creature is subject to one of your hexes, it gains a +1 luck bonus on Will saving throws and can't help but doubt and resist divine magic. Whenever an affected creature is subject to a divine spell or spell-like ability granted by a divine spellcasting class, that creature must attempt a saving throw if at all possible, even if the effect is harmless, cast by an ally, or cast by the creature itself.</p>
</>};
const _seeker_of_the_eternal_emperor = {title: "Seeker of the Eternal Emperor", jsx: <><h2 id="feat-seeker_of_the_eternal_emperor-seeker-of-the-eternal-emperor">Seeker of the Eternal Emperor</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_high_court">Heroes of the High Court pg. 18</Link></p>
<p>You lend some of your oracular powers to the leaders of Po Li in their search for the reborn Eternal Emperor, learning useful techniques to extend your divinations.<br/><strong>Prerequisites:</strong> <Link to="/feat/enlarge_spell">Enlarge Spell</Link> or <Link to="/feat/extend_spell">Extend Spell</Link>, oracle's curse class feature.<br/><strong>Benefit:</strong> Treat your oracle level as 1 lower (minimum 1st level) when determining the effects of your oracle's curse. You don't require additional time to spontaneously cast divination spells modified by the Enlarge Spell or Extend Spell metamagic feats.<br/><strong>Normal:</strong> Applying a metamagic feat to a spontaneously cast spell increases the casting time of the spell.</p>
</>};
const _seeking_spell = {title: "Seeking Spell", jsx: <><h2 id="feat-seeking_spell-seeking-spell-metamagic">Seeking Spell (Metamagic)</h2>
<p><strong>Sources</strong> <Link to="/source/ranged_tactics_toolbox">Ranged Tactics Toolbox pg. 13</Link></p>
<p>You can cast spells that bend around barriers to reach their intended destination.<br/><strong>Benefit:</strong> A seeking spell's range can bend around obstacles to reach the intended target. You can define the route yourself or unambiguously identify a target and allow the spell to determine its own path. However, the spell fails if it would have to travel farther than its maximum range to reach the identified target. A ranged attack roll made to deliver a seeking spell is not subject to <Link to="/rule/cover">cover</Link> or <Link to="/rule/concealment">concealment</Link>. In order to benefit from this feat, the selected spell must have a range greater than touch and target one or more creatures, or it must require the caster to make a ranged touch attack. A seeking spell uses up a spell slot 2 levels higher than the spell's actual level.</p>
</>};
const _seen_and_unseen = {title: "Seen and Unseen", jsx: <><h2 id="feat-seen_and_unseen-seen-and-unseen">Seen and Unseen</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 47</Link></p>
<p>Your anonymity makes you difficult to find through magical or mundane means, and you have learned how to combat both of your progenitor races.<br/><strong>Prerequisites:</strong> <Link to="/feat/exiles_path">Exile's Path</Link>, character level 5th, <Link to="/race/half_elf">half-elf</Link>.<br/><strong>Benefit:</strong> You gain a +2 bonus on all saving throws against scrying or divination effects. Additionally, you gain a +2 bonus on all Stealth checks, and elves, half-elves, and humans take a -4 penalty on all efforts to track you through the Survival skill.</p>
</>};
const _seeping_darkness = {title: "Seeping Darkness", jsx: <><h2 id="feat-seeping_darkness-seeping-darkness-teamwork">Seeping Darkness (Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_races">Inner Sea Races pg. 209</Link></p>
<p>Your innate magical darkness seeps through your skin and strengthens when you're near another creature whose soul is as wicked as yours.<br/><strong>Prerequisites:</strong> <Link to="/race/drow">Drow</Link>, darkness racial spell-like ability.<br/><strong>Benefit:</strong> Whenever you're adjacent to a drow ally who also has this feat, you can spend a move action to gain <Link to="/rule/concealment">concealment</Link> (20% miss chance) for 1 round.</p>
</>};
const _seething_hatred = {title: "Seething Hatred", jsx: <><h2 id="feat-seething_hatred-seething-hatred-combat">Seething Hatred (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 155</Link></p>
<p>You've learned to channel your hatred of a particular type of creature into a devastating strike.<br/><strong>Prerequisites:</strong> Studied target class feature.<br/><strong>Benefit:</strong> Select a creature type from the Ranger <Link to="/ability/favored_enemies">Favored Enemies</Link> table. When you designate a creature of this type as your studied target and hit it with a melee or ranged weapon attack, your favored target bonus on damage rolls against it is doubled.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-seething_hatred--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-seething_hatred-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 131</Link><br/>You can spend 5 stamina points to change your favored enemy type to any other favored enemy on the Ranger Favored Enemies table. This change lasts until the start of your next turn.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _seize_advantage = {title: "Seize Advantage", jsx: <><h2 id="feat-seize_advantage-seize-advantage-combat">Seize Advantage (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_class_guide">Advanced Class Guide pg. 156</Link></p>
<p>You can take advantage of your foes when they overcommit on their attacks.<br/><strong>Prerequisites:</strong> <Link to="/swashdeed/opportune_parry_and_riposte">Opportune parry and riposte</Link> deed.<br/><strong>Benefit:</strong> When your foe is using <Link to="/feat/power_attack">Power Attack</Link> and you successfully use the <em>opportune parry and riposte</em> deed to parry its attack and then respond with a riposte, you add your foe's current bonus on damage rolls from Power Attack to your own damage roll, but you do not take the penalty to hit from your foe's Power Attack.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-seize_advantage--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-seize_advantage-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 131</Link><br/>When you make a riposte using this feat, you can spend up to 5 stamina points to increase the damage of the riposte by double the number of stamina points you spent.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _seize_the_moment = {title: "Seize the Moment", jsx: <><h2 id="feat-seize_the_moment-seize-the-moment-combat-teamwork">Seize the Moment (Combat, Teamwork)</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_combat">Ultimate Combat pg. 118</Link></p>
<p>You and your allies are poised to pounce whenever one of you scores a telling blow.<br/><strong>Prerequisites:</strong> <Link to="/feat/combat_reflexes">Combat Reflexes</Link>, <Link to="/feat/improved_critical">Improved Critical</Link>.<br/><strong>Benefit:</strong> When an ally who also has this feat confirms a critical hit against an opponent that you also threaten, you can make an attack of opportunity against that opponent.</p>
<div className="sideNoteWrap constrained roundish singular optional stamina"><ScrollContainer id="feat-seize_the_moment--table-0"><table><tbody><tr><ThLink scope="row" to="/feat/combat_stamina" rowSpan={2}><IonIcon aria-label="Combat Tricks and Stamina" icon="/icons/shield-bash.svg" /></ThLink><th scope="col" id="feat-seize_the_moment-combat_trick" data-hash-target>Combat Trick</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/pathfinder_unchained">Pathfinder Unchained pg. 131</Link><br/>When an ally with this feat threatens a critical hit but fails to confirm it, you can spend 5 stamina points to make your attack of opportunity anyway.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _selective_channeling = {title: "Selective Channeling", jsx: <><h2 id="feat-selective_channeling-selective-channeling">Selective Channeling</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 132</Link></p>
<p>You can choose whom to affect when you channel energy.<br/><strong>Prerequisites:</strong> Cha 13, <Link to="/ability/channel_energy">channel energy</Link> class feature.<br/><strong>Benefit:</strong> When you channel energy, you can choose a number of targets in the area up to your Charisma modifier. These targets are not affected by your channeled energy.<br/><strong>Normal:</strong> All targets in a 30-foot <Link to="/misc/burst">burst</Link> are affected when you channel energy. You can only choose whether or not you are affected.</p>
<div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-selective_channeling--table-0"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Selective Channeling</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>When you exclude creatures from your channel, you empower those you do affect.<br/><strong>Prerequisites:</strong> Selective Channeling.<br/><strong>Benefit:</strong> When you channel energy, the damage you heal or deal increases by a number of points equal to twice the number of targets you excluded from your channeled energy. You can expend one use of mythic power to increase the number of targets you exclude from your channeled energy by half your tier.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _selective_spell = {title: "Selective Spell", jsx: <><h2 id="feat-selective_spell-selective-spell-metamagic">Selective Spell (Metamagic)</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_players_guide">Advanced Player's Guide pg. 168</Link></p>
<p>Your allies need not fear friendly fire.<br/><strong>Prerequisites:</strong> Spellcraft 10 ranks.<br/><strong>Benefit:</strong> When casting a selective spell with an area effect and a duration of instantaneous, you can choose a number of targets in the area equal to the ability score modifier used to determine bonus spells of the same type (Charisma for antipaladins, bards, bloodragers, mediums, mesmerists, oracles, paladins, skalds, sorcerers, and summoners; Intelligence for arcanists, occultists, psychics, witches, and wizards; Wisdom for adepts, clerics, druids, hunters, inquisitors, rangers, shamans, spiritualists, and warpriests). These targets are excluded from the effects of your spell. A selective spell uses up a spell slot one level higher than the spell's actual level.</p>
<p>Spells that do not have an area of effect do not benefit from this feat.</p>
</>};
const _self_exiled_noble = {title: "Self-Exiled Noble", jsx: <><h2 id="feat-self_exiled_noble-self-exiled-noble-story">Self-Exiled Noble (Story)</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_high_court">Heroes of the High Court pg. 5</Link></p>
<p>You chose to leave nobility behind.<br/><strong>Prerequisites:</strong> You must have intentionally left your noble family and changed your name or appearance afterward.<br/><strong>Benefit:</strong> You gain a +2 bonus on Disguise checks, and Disguise is a class skill for you. You gain a +1 bonus on attack rolls and damage rolls against members of your former family.<br/><strong>Goal:</strong> Escape your former name by establishing your own noble legacy. In addition, you must decisively defeat a challenging foe from your former family who may wish to return you to your old home.<br/><strong>Completion Benefit:</strong> Your bonus on attack rolls and damage rolls from this feat increases to +2 and applies to anyone who threatens your allies or your new noble legacy.</p>
</>};
const _selfish_channel = {title: "Selfish Channel", jsx: <><h2 id="feat-selfish_channel-selfish-channel">Selfish Channel</h2>
<p><strong>Sources</strong> <Link to="/source/legacy_of_the_first_world">Legacy of the First World pg. 23</Link></p>
<p>You can hoard channeled energy for yourself.<br/><strong>Prerequisites:</strong> <Link to="/ability/channel_energy">Channel energy</Link> class feature.<br/><strong>Benefit:</strong> Whenever you channel positive energy to heal creatures, you regain half again as many hit points (+50%) as normal if you're the only creature healed by the channeled energy (either because there are no other living creatures within the area or because you exclude them with <Link to="/feat/selective_channeling">Selective Channeling</Link> or a similar effect).<br/><strong>Special:</strong> If you are healed by negative energy, this feat applies when you channel negative energy and you're the only creature healed by the channeled energy.</p>
</>};
const _self_sufficient = {title: "Self-Sufficient", jsx: <><h2 id="feat-self_sufficient-self-sufficient">Self-Sufficient</h2>
<p><strong>Sources</strong> <Link to="/source/prpg_core_rulebook">PRPG Core Rulebook pg. 133</Link></p>
<p>You know how to get along in the wild and how to effectively treat wounds.<br/><strong>Benefit:</strong> You get a +2 bonus on all Heal checks and Survival checks. If you have 10 or more ranks in one of these skills, the bonus increases to +4 for that skill.</p>
<div className="sideNoteWrap constrained roundish singular optional mythic"><ScrollContainer id="feat-self_sufficient--table-0"><table><tbody><tr><ThLink scope="row" to="/rule/mythic_feats" rowSpan={2}><IonIcon aria-label="Mythic Rules" icon="/icons/ancient-sword.svg" /></ThLink><th scope="col">Mythic Self-Sufficient</th></tr><tr><td><p><strong>Sources</strong> <Link to="/source/mythic_adventures">Mythic Adventures pg. 72</Link><br/>Independence comes naturally to you, and you have mastered taking care of yourself.<br/><strong>Prerequisites:</strong> Self-Sufficient.<br/><strong>Benefit:</strong> The bonus on Heal and Survival skill checks from Self-Sufficient increases by 2. In addition, you can expend one use of mythic power to treat a Heal or Survival check as if you had rolled a natural 20. You must decide to use this ability before making the roll.</p>
</td></tr></tbody></table></ScrollContainer></div></>};
const _sense_allies = {title: "Sense Allies", jsx: <><h2 id="feat-sense_allies-sense-allies">Sense Allies</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_from_the_fringe">Heroes from the Fringe pg. 21</Link></p>
<p>Wildborn who grow up together are closely attuned to the presence of others and carry this skill throughout their lives.<br/><strong>Prerequisites:</strong> Perception 3 ranks, wildborn <Link to="/race/half_elf">half-elf</Link>.<br/><strong>Benefit:</strong> You are aware of the location of all allies within 60 feet, even if they are hiding, invisible, or otherwise could not normally be detected.</p>
</>};
const _sense_assumptions = {title: "Sense Assumptions", jsx: <><h2 id="feat-sense_assumptions-sense-assumptions">Sense Assumptions</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 91</Link></p>
<p>You can easily intuit an opponent's preconceptions.<br/><strong>Prerequisites:</strong> Sense Motive 3 ranks.<br/><strong>Benefit:</strong> You can attempt a Sense Motive check to intuit some of another person's assumptions after 1 minute of conversation. The DC equals 20, or 10 + the target's Bluff modifier, whichever is higher. If you succeed, you learn whether or not a falsehood of your choice related to the topic of conversation would impose a penalty on Bluff checks to convince the target of that falsehood's truth. If you fail by 4 or less, you learn nothing. If you fail by 5 or more, the target realizes you are trying to glean information from it. You can retry this check, but the DC increases by 5 for each previous failure on this check against that target.</p>
</>};
const _sense_link = {title: "Sense Link", jsx: <><h2 id="feat-sense_link-sense-link">Sense Link</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_magic">Ultimate Magic pg. 155</Link></p>
<p>When you and your eidolon share senses, your combined minds grant you exceptional powers of observation.<br/><strong>Prerequisites:</strong> Bond senses class feature.<br/><strong>Benefit:</strong> When sharing the senses of your eidolon, you gain a +4 competence bonus on Perception checks for the duration of your bond senses ability.</p>
</>};
const _sense_loyalties = {title: "Sense Loyalties", jsx: <><h2 id="feat-sense_loyalties-sense-loyalties">Sense Loyalties</h2>
<p><strong>Sources</strong> <Link to="/source/spymasters_handbook">Spymaster's Handbook pg. 9</Link></p>
<p>You can quickly sense a target's relationship to some specific god, patron, or government, and use that knowledge to manipulate them.<br/><strong>Prerequisites:</strong> Knowledge (nobility) 1 rank, Knowledge (religion) 1 rank.<br/><strong>Benefit:</strong> After 1 hour or more of interaction, you can attempt a DC 20 Sense Motive check to get a hunch in order to intuit what god, government, leader, or patron a creature is loyal to or worships. You must understand the language the creature is speaking, and if it's of a different type than you, you take a -5 penalty on the check. If the creature is attempting to conceal its loyalties, it attempts a Bluff check. If the result of the Bluff check is higher than 20, that result becomes the DC of your Sense Motive check. On a success, you learn whether the creature has a patron god, a witch patron, or a government to which it is strongly loyal. You can attempt to name one specific god, patron, or government for every 2 ranks you have in Sense Motive by introducing them into the conversation as subjects, as noted below.</p>
<p>You can use this ability only if you observe the creature in an environment where loyalty to a god, government, leader, or patron is being discussed. If this isn't already occurring, you can introduce the topic, but doing so may expose your interest. In this case, the creature you are observing and any other creatures able to hear you bring up the topic of loyalty to a god, government, leader, or patron can attempt Sense Motive checks (opposed by a Bluff check from you, which the GM rolls in secret). On a success, the creature realizes you are interested in determining the observed creature's specific loyalty. If you are attempting to determine whether the observed creature's loyalty is to a specific god, government, or leader as noted above, creatures who succeed at the Sense Motive check are aware of the specific god, government, leader, or patron about which you are interesting in learning.</p>
</>};
const _sense_magical_interrogation = {title: "Sense Magical Interrogation", jsx: <><h2 id="feat-sense_magical_interrogation-sense-magical-interrogation">Sense Magical Interrogation</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_high_court">Heroes of the High Court pg. 21</Link></p>
<p>You have developed an uncanny sixth sense for detecting when your words are subject to magical scrutiny.<br/><strong>Prerequisites:</strong> Sense Motive 3 ranks, Spellcraft 3 ranks.<br/><strong>Benefit:</strong> Whenever you are subject to a spell, spell-like ability, or supernatural ability that can discern whether or not you are telling the truth, you are automatically aware of such magic. You are not immune to such spells or abilities, but you can choose to remain silent or avoid answering questions. If you concentrate as a full-round action, you detect the source of the spell or ability and can attempt a Spellcraft check to determine the exact spell, spell-like ability, or supernatural ability being used (DC = 15 + the spell level, or 15 + 1/2 the caster level for a non-spell effect).</p>
</>};
const _sense_metals_and_minerals = {title: "Sense Metals and Minerals", jsx: <><h2 id="feat-sense_metals_and_minerals-sense-metals-and-minerals">Sense Metals and Minerals</h2>
<p><strong>Sources</strong> <Link to="/source/heroes_of_the_darklands">Heroes of the Darklands pg. 5</Link></p>
<p>You have a sixth sense for the valuable treasures of the earth<br/><strong>Benefit:</strong> You gain a +4 bonus on Perception checks to notice natural deposits of precious metals or minerals, and a +4 bonus on Appraise checks to determine their worth. By spending 5 minutes scrutinizing a discovered vein of metals or minerals, you can determine the worth of the full vein to within 1,000 gp, to a maximum of 50,000 gp.</p>
</>};
const _sense_relationships = {title: "Sense Relationships", jsx: <><h2 id="feat-sense_relationships-sense-relationships">Sense Relationships</h2>
<p><strong>Sources</strong> <Link to="/source/ultimate_intrigue">Ultimate Intrigue pg. 91</Link></p>
<p>You can quickly sense relationships between others and use that knowledge to manipulate them.<br/><strong>Prerequisites:</strong> <Link to="/feat/street_smarts">Street Smarts</Link>.<br/><strong>Benefit:</strong> After 1 minute or more of interaction or observation, you can attempt a DC 20 Sense Motive check to get a hunch in order to intuit the relationship between any two creatures interacting with one another. If you don't understand the language they are speaking, you take a -5 penalty on the check, and if the creatures are a different type than you, you take an additional -5 penalty on the check.</p>
<p>If you succeed at this check by 5 or more, for the next hour, you gain a +2 bonus on Bluff checks to lie about one of the creatures to the other and on Diplomacy checks to request that one act against the other. If you fail the check, you cannot attempt this ability on the same creatures again until you gain an additional rank in Sense Motive.</p>
</>};
const _sensory_control = {title: "Sensory Control", jsx: <><h2 id="feat-sensory_control-sensory-control-meditation">Sensory Control (Meditation)</h2>
<p><strong>Sources</strong> <Link to="/source/blood_of_the_beast">Blood of the Beast pg. 29</Link></p>
<p>Meditation focuses your powers of observation.<br/><strong>Prerequisites:</strong> Wis 15, <Link to="/feat/blind_fight">Blind-Fight</Link>, <Link to="/feat/meditation_master">Meditation Master</Link>.<br/><strong>Benefit:</strong> For 24 hours after you meditate, you gain <Link to="/umr/low_light_vision">low-light vision</Link> and <Link to="/umr/scent">scent</Link>, as per the universal monster abilities. If you already have low-light vision, you gain the ability to see three times as far as a human in conditions of dim light for 24 hours. If you already have scent, the range at which you detect smells using scent doubles for 24 hours (60 feet normally, 30 feet upwind, and 120 feet downwind).<br/><strong>Special:</strong> A monk with this feat can select <Link to="/feat/improved_blind_fight">Improved Blind-Fight</Link> as a bonus feat beginning at 6th level, and <Link to="/feat/greater_blind_fight">Greater Blind-Fight</Link> as a bonus feat beginning at 10th level. He doesn't need to meet the prerequisites of those feats.</p>
</>};
const _serpent_lash = {title: "Serpent Lash", jsx: <><h2 id="feat-serpent_lash-serpent-lash-combat">Serpent Lash (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/rival_guide">Rival Guide pg. 23</Link>, <Link to="/source/osirion_land_of_the_pharaohs">Osirion, Land of the Pharaohs pg. 29</Link></p>
<p>You are adept at vexing multiple foes with your whip.<br/><strong>Prerequisites:</strong> <Link to="/feat/weapon_finesse">Weapon Finesse</Link>, proficient in <Link to="/eq-weapon/whip">whip</Link>.<br/><strong>Benefit:</strong> As a standard action, you can make a <Link to="/rule/disarm">disarm</Link> or <Link to="/rule/trip">trip</Link> maneuver with your whip. If it succeeds, you can make an additional disarm or trip maneuver with the same bonus against a target adjacent to the first and also within your whip's reach.</p>
<p>In addition, you can use your whip to perform <Link to="/rule/reposition">reposition</Link> maneuvers, though you take a -4 penalty on your CMB and you may only move the target toward you from its original position.</p>
</>};
const _serpentine_compression = {title: "Serpentine Compression", jsx: <><h2 id="feat-serpentine_compression-serpentine-compression">Serpentine Compression</h2>
<p><strong>Sources</strong> <Link to="/source/monster_codex">Monster Codex pg. 200</Link></p>
<p>You can squeeze through small areas thanks to your slippery scales and lithe musculature.<br/><strong>Prerequisites:</strong> <Link to="/monster/serpentfolk">Serpentfolk</Link>.<br/><strong>Benefit:</strong> You gain the <Link to="/umr/compression">compression</Link> universal monster ability, allowing you to move through an area as small as one-quarter your space without <Link to="/misc/squeezing">squeezing</Link>, or one-eighth your space when squeezing.</p>
</>};
const _serrens_masterstroke = {title: "Serren's Masterstroke", jsx: <><h2 id="feat-serrens_masterstroke-serrens-masterstroke-combat">Serren's Masterstroke (Combat)</h2>
<p><strong>Sources</strong> <Link to="/source/adventurers_guide">Adventurer's Guide pg. 26</Link></p>
<p>When bypassing a foe's defenses while feinting, you can deal devastating damage.<br/><strong>Prerequisites:</strong> <Link to="/feat/exotic_weapon_proficiency">Exotic Weapon Proficiency</Link> (Aldori dueling sword), <Link to="/feat/weapon_focus">Weapon Focus</Link> (Aldori dueling sword), base attack bonus +6.<br/><strong>Benefit:</strong> Once per round when you hit a foe you have successfully <Link to="/rule/feint">feinted</Link> against via a melee attack using an <Link to="/eq-weapon/aldori_dueling_sword">Aldori dueling sword</Link>, you deal an extra 2d6 points of <Link to="/misc/precision_damage">precision damage</Link>. When your base attack bonus reaches +11, this damage bonus increases to +3d6, and at base attack bonus +16, it increases to +4d6. This precision damage does not stack with damage from <Link to="/ability/sneak_attack">sneak attack</Link>, a vigilante's sudden strike, or similar effects. Any effect which protects against sneak attack damage also protects against this additional damage.</p>
</>};
const _servant_in_the_house_of_truth = {title: "Servant in the House of Truth", jsx: <><h2 id="feat-servant_in_the_house_of_truth-servant-in-the-house-of-truth-origin">Servant in the House of Truth (Origin)</h2>
<p><strong>Sources</strong> <Link to="/source/pathfinder_139_the_dead_road">Pathfinder #139: The Dead Road pg. 73</Link></p>
<p>Your creator was a scholar and a seeker of lore, and your memories are filled with the feel of papyrus and ink.<br/><strong>Prerequisites:</strong> <Link to="/race/shabti">Shabti</Link>.<br/><strong>Benefit:</strong> Whenever you attempt a check for a Knowledge skill in which you have ranks, you can roll the check twice and use the better of the two results.</p>
</>};
const _shade_of_the_uskwood = {title: "Shade of the Uskwood", jsx: <><h2 id="feat-shade_of_the_uskwood-shade-of-the-uskwood">Shade of the Uskwood</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_world_guide">Inner Sea World Guide pg. 288</Link>, <Link to="/source/pathfinder_campaign_setting">Pathfinder Campaign Setting pg. 111</Link></p>
<p>Ordained as one of the sinister albino <Link to="/class/druid">druids</Link> who dwell within the heart of the Uskwood, you carry with you into the wider world a powerful effigy of hair, twigs, and blood that crawls with the deepening cold of the Midnight Lord's hallowed hunting grounds.<br/><strong>Prerequisites:</strong> Neutral evil, patron deity <Link to="/faith/zon_kuthon">Zon-Kuthon</Link>.<br/><strong>Benefit:</strong> Add the following spells to your druid spell list. 0-<Link to="/spell/disrupt_undead">disrupt undead</Link>, <Link to="/spell/ray_of_frost">ray of frost</Link>; 1st-<Link to="/spell/ghost_sound">ghost sound</Link>, <Link to="/spell/touch_of_fatigue">touch of fatigue</Link>; 2nd-<Link to="/spell/chill_touch">chill touch</Link>, <Link to="/spell/spectral_hand">spectral hand</Link>; 3rd-<Link to="/spell/ghoul_touch">ghoul touch</Link>, <Link to="/spell/invisibility">invisibility</Link>; 4th-<Link to="/spell/displacement">displacement</Link>, <Link to="/spell/ray_of_exhaustion">ray of exhaustion</Link>; 5th-<Link to="/spell/animate_dead">animate dead</Link>, <Link to="/spell/phantasmal_killer">phantasmal killer</Link>; 6th-<Link to="/spell/nightmare">nightmare</Link>, <Link to="/spell/waves_of_fatigue">waves of fatigue</Link>; 7th-<Link to="/spell/circle_of_death">circle of death</Link>, <Link to="/spell/shadow_walk">shadow walk</Link>; 8th-<Link to="/spell/mass_invisibility">mass invisibility</Link>, <Link to="/spell/waves_of_exhaustion">waves of exhaustion</Link>; 9th-<Link to="/spell/horrid_wilting">horrid wilting</Link>, <Link to="/spell/weird">weird</Link>.</p>
<p>Remove all spells with the fire descriptor from all your spell lists (not just your <Link to="/main/druid_spell">druid spell list</Link>). You cannot cast any spells with the fire descriptor, nor activate them off scrolls, wands, or any other magic devices. In addition, you may not use wild shape to take the form of any creature with the fire subtype.</p>
<p><strong>Special:</strong> As part of this feat, you create a personal Umbrae-Token that ties your soul and your doings to the fell power of the Uskwood. This potent object is treated as a wooden unholy symbol that radiates faint necromancy magic. If your Umbrae-Token is ever destroyed, your connection to the shadowy heart of the Uskwood is severed and all benefits of this feat are lost until another is created. This process requires a journey to the Uskwood and an <Link to="/spell/atonement">atonement</Link> spell cast by a fellow worshiper of Zon-Kuthon.</p>
</>};
const _shadow_caster = {title: "Shadow Caster", jsx: <><h2 id="feat-shadow_caster-shadow-caster">Shadow Caster</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 105</Link></p>
<p>Your command over shadow and darkness create longer-lasting spell effects.<br/><strong>Prerequisites:</strong> Caster level 1st, <Link to="/race/drow">drow</Link>.<br/><strong>Benefit:</strong> When you cast spells of the shadow subschool or spells with the darkness or shadow descriptor, you are considered two levels higher when determining the duration of those spells.</p>
</>};
const _shadow_dodge = {title: "Shadow Dodge", jsx: <><h2 id="feat-shadow_dodge-shadow-dodge">Shadow Dodge</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_gods">Inner Sea Gods pg. 216</Link>, <Link to="/source/faiths_of_corruption">Faiths of Corruption pg. 24</Link></p>
<p>You use shadows to confound your enemies' senses.<br/><strong>Prerequisites:</strong> Dex 13, worshiper of <Link to="/faith/norgorber">Norgorber</Link>.<br/><strong>Benefit:</strong> You can use the light around you to move back and forth from shadow to light again, and your sudden shifting confuses your enemies' eyes. Each time you move a distance equal to or greater than your speed in areas of normal light or <Link to="/rule/dim_light">dim light</Link>, you gain a +3 dodge bonus to AC until the start of your next turn. Enemies who do not use sight in order to perceive you or are using true seeing or a similar effect ignore this AC bonus. This feat is ineffective in areas of darkness or bright light, where one cannot readily shift between light and shadow.</p>
</>};
const _shadow_gambit = {title: "Shadow Gambit", jsx: <><h2 id="feat-shadow_gambit-shadow-gambit">Shadow Gambit</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_magic">Inner Sea Magic pg. 15</Link></p>
<p>You can tap into the Plane of Shadow to momentarily lend reality to one of your illusion (figment) spells.<br/><strong>Prerequisites:</strong> <Link to="/feat/spell_focus">Spell Focus</Link> (illusion), caster level 5th.<br/><strong>Benefit:</strong> As a standard action, you can draw upon energies from the Plane of Shadow to cause an ongoing figment spell you cast to damage a foe as if the illusion were real. The illusion must be one you retain ongoing control of, such as <Link to="/spell/minor_image">minor image</Link>, and the target must be both visible to you and within or adjacent to the area of your illusion. Using this feat immediately ends the figment's duration.</p>
<p>You must either make a melee touch attack or give the target a saving throw (Fortitude or Reflex) to resist the damage (see below). If you choose a melee touch attack, you use your own melee touch attack bonus, and if you miss, the spell deals no damage. If you choose to allow the target a saving throw, a successful save means it takes half damage. The shadowy attack deals 1d6 points of damage per spell level. If the target disbelieves or sees through the illusion, reduce the damage by half.</p>
<p>The shadowy attack can deal acid, bludgeoning, cold, electricity, fire, piercing, or slashing damage, but the damage must be appropriate to the illusion. For example, an illusory wall that collapses deals bludgeoning damage with a Fortitude save for half, an illusory swordsman strikes with a melee touch attack deals slashing damage, and an illusory wall of fire deals fire damage with a Reflex save for half.</p>
</>};
const _shadow_ghost = {title: "Shadow Ghost", jsx: <><h2 id="feat-shadow_ghost-shadow-ghost">Shadow Ghost</h2>
<p><strong>Sources</strong> <Link to="/source/advanced_race_guide">Advanced Race Guide pg. 112</Link></p>
<p>You can move between the Shadow Plane and the Material Plane more often.<br/><strong>Prerequisites:</strong> <Link to="/race/fetchling">Fetchling</Link>, shadow walk spell-like ability.<br/><strong>Benefit:</strong> You gain the ability to use <em>shadow walk</em> an additional time each day.<br/><strong>Special:</strong> You may select this feat multiple times. Its effects stack.</p>
</>};
const _shadow_grasp = {title: "Shadow Grasp", jsx: <><h2 id="feat-shadow_grasp-shadow-grasp-metamagic">Shadow Grasp (Metamagic)</h2>
<p><strong>Sources</strong> <Link to="/source/inner_sea_magic">Inner Sea Magic pg. 15</Link></p>
<p>Your darkness spells have substance and bind your foes.<br/><strong>Prerequisites:</strong> <Link to="/feat/tenebrous_spell">Tenebrous Spell</Link>, <Link to="/feat/umbral_spell">Umbral Spell</Link>.<br/><strong>Benefit:</strong> When you cast a spell with the darkness descriptor that affects an area, creatures in the area are <Link to="/rule/entangled">entangled</Link>. If the spell allows a saving throw, a successful save negates the entangle effect. If the spell does not normally allow a save, a creature can make a Reflex save (DC = the spell's DC if it had a saving throw) to negate the effect. If the spell allows spell resistance, failing to overcome a creature's spell resistance means it is not entangled.</p>
<p>An entangled creature remains so as long as it is in the area of the spell and for 1 round after it leaves. A creature that leaves and reenters the area must make a new saving throw to avoid becoming entangled. Creatures that succeed at a save to resist being entangled do not have to make additional saves if they stay within the darkened area.</p>
<p>You are never impeded by the effects of your spells modified by this feat. A Shadow Grasp spell uses up a slot one level higher than the spell's actual level.</p>
</>};
export default {raging_throw:_raging_throw,raging_vitality:_raging_vitality,rahadoumi_exorcist:_rahadoumi_exorcist,raking_claws:_raking_claws,rallying_blow:_rallying_blow,ranged_disable:_ranged_disable,ranged_disarm:_ranged_disarm,ranged_feint:_ranged_feint,ranged_study:_ranged_study,ranged_trip:_ranged_trip,rapid_focus_shift:_rapid_focus_shift,rapid_grappler:_rapid_grappler,rapid_recovery:_rapid_recovery,rapid_reload:_rapid_reload,rapid_repair:_rapid_repair,rapid_shot:_rapid_shot,rat_catcher:_rat_catcher,rat_stack:_rat_stack,ray_shield:_ray_shield,razortusk:_razortusk,reach_defense:_reach_defense,reach_spell:_reach_spell,reach_spell_like_ability:_reach_spell_like_ability,reactive_arcane_shield:_reactive_arcane_shield,reactive_healing:_reactive_healing,reactive_reversion:_reactive_reversion,read_spell_traces:_read_spell_traces,read_the_room:_read_the_room,ready_for_anything:_ready_for_anything,ready_for_battle:_ready_for_battle,ready_for_pain:_ready_for_pain,realistic_likeness:_realistic_likeness,reap_the_infirm:_reap_the_infirm,rebounding_leap:_rebounding_leap,rebuffing_reduction:_rebuffing_reduction,recalcitrant:_recalcitrant,recall_ammunition:_recall_ammunition,reckless_aim:_reckless_aim,reckless_moves:_reckless_moves,reckless_rage:_reckless_rage,recovered_rage:_recovered_rage,recruits:_recruits,red_mantis_collaborator:_red_mantis_collaborator,redeemed_kobold:_redeemed_kobold,redemption:_redemption,redirect_attack:_redirect_attack,redirected_shot:_redirected_shot,redistributed_might:_redistributed_might,reflexive_caster:_reflexive_caster,reflexive_crystalline_dust:_reflexive_crystalline_dust,reflexive_interception:_reflexive_interception,reflexive_trick:_reflexive_trick,regenerate_muscles:_regenerate_muscles,reinforced_crafting:_reinforced_crafting,reject_poison:_reject_poison,relentless_cheer:_relentless_cheer,relentless_shot:_relentless_shot,relic_breaker:_relic_breaker,relic_familiarity:_relic_familiarity,religious_pilgrim:_religious_pilgrim,remote_bomb:_remote_bomb,rending_claws:_rending_claws,rending_fury:_rending_fury,rending_swarm:_rending_swarm,renown:_renown,repast_of_heroes:_repast_of_heroes,repositioning_strike:_repositioning_strike,resilient_armor:_resilient_armor,resilient_brute:_resilient_brute,resilient_eidolon:_resilient_eidolon,resistance_mastery:_resistance_mastery,resisting_grappler:_resisting_grappler,resolute_rager:_resolute_rager,respectful_prey:_respectful_prey,restoration_mastery:_restoration_mastery,restorative_vigor:_restorative_vigor,retributive_kick:_retributive_kick,retributive_summoning:_retributive_summoning,returning_throw:_returning_throw,revelation_strike:_revelation_strike,revered_guidance:_revered_guidance,reverse_somersault_throw:_reverse_somersault_throw,reverse_feint:_reverse_feint,reviving_channel:_reviving_channel,reward_of_grace:_reward_of_grace,reward_of_life:_reward_of_life,reward_of_the_faithful:_reward_of_the_faithful,rhabdomancy:_rhabdomancy,rhetorical_flourish:_rhetorical_flourish,rhino_charge:_rhino_charge,ricochet_shot_deed:_ricochet_shot_deed,ricochet_splash_weapon:_ricochet_splash_weapon,ricochet_toss:_ricochet_toss,ride_by_attack:_ride_by_attack,righteous_healing:_righteous_healing,righteous_orator:_righteous_orator,rime_spell:_rime_spell,riptide_attack:_riptide_attack,risky_striker:_risky_striker,ritual_hex:_ritual_hex,ritual_mask:_ritual_mask,ritualistic_preparation:_ritualistic_preparation,rival:_rival,river_raider:_river_raider,riving_strike:_riving_strike,robots_bane:_robots_bane,robust_stench:_robust_stench,roll_with_it:_roll_with_it,rouse_emotions:_rouse_emotions,rubble_skirmisher:_rubble_skirmisher,rugged_northerner:_rugged_northerner,run:_run,runic_charge:_runic_charge,rushing_winds:_rushing_winds,ruthless_opportunist:_ruthless_opportunist,sabotage_magic_item:_sabotage_magic_item,sabotage_specialist:_sabotage_specialist,sabotaging_sunder:_sabotaging_sunder,sacred_geometry:_sacred_geometry,sacred_pyromania:_sacred_pyromania,sacred_summons:_sacred_summons,sacrificial_adept:_sacrificial_adept,sacrificial_aid:_sacrificial_aid,sacrificial_potency:_sacrificial_potency,sacrificial_ritualist:_sacrificial_ritualist,saddle_shrieker:_saddle_shrieker,sages_guidance:_sages_guidance,sahir_afiyun:_sahir_afiyun,sand_strike:_sand_strike,sandwalker:_sandwalker,saoc_brethren_initiate:_saoc_brethren_initiate,saoc_brethren_scholar:_saoc_brethren_scholar,sap_adept:_sap_adept,sap_master:_sap_master,savage_critical:_savage_critical,savage_display:_savage_display,savage_leap:_savage_leap,savage_slam:_savage_slam,savage_surge:_savage_surge,saving_shield:_saving_shield,saviors_arrow:_saviors_arrow,scale_and_skin:_scale_and_skin,scaled_disciple:_scaled_disciple,scapegoat:_scapegoat,scarlet_rose_devotion:_scarlet_rose_devotion,scarred_legion:_scarred_legion,scarring_spell:_scarring_spell,scarring_spell_like_ability:_scarring_spell_like_ability,scavengers_eye:_scavengers_eye,scavengers_luck:_scavengers_luck,scholar:_scholar,school_familiar:_school_familiar,school_strike:_school_strike,schooled_resolve:_schooled_resolve,scion_of_the_land:_scion_of_the_land,scion_of_the_lost_empire:_scion_of_the_lost_empire,scorching_weapons:_scorching_weapons,scorpion_style:_scorpion_style,scouting_summons:_scouting_summons,scribe_scroll:_scribe_scroll,scribe_spell_equation:_scribe_spell_equation,scrutinize_spell:_scrutinize_spell,sculpting_the_river:_sculpting_the_river,scurrying_swarmer:_scurrying_swarmer,scuttle:_scuttle,sea_hunter:_sea_hunter,sea_legs:_sea_legs,searing_distraction:_searing_distraction,seasoned_flier:_seasoned_flier,second_chance:_second_chance,second_wind:_second_wind,secret_capital:_secret_capital,secret_language:_secret_language,secret_of_magical_discipline:_secret_of_magical_discipline,secret_signs:_secret_signs,secret_stash_deed:_secret_stash_deed,secured_armor:_secured_armor,seductive_channel:_seductive_channel,seeds_of_doubt:_seeds_of_doubt,seeker_of_the_eternal_emperor:_seeker_of_the_eternal_emperor,seeking_spell:_seeking_spell,seen_and_unseen:_seen_and_unseen,seeping_darkness:_seeping_darkness,seething_hatred:_seething_hatred,seize_advantage:_seize_advantage,seize_the_moment:_seize_the_moment,selective_channeling:_selective_channeling,selective_spell:_selective_spell,self_exiled_noble:_self_exiled_noble,selfish_channel:_selfish_channel,self_sufficient:_self_sufficient,sense_allies:_sense_allies,sense_assumptions:_sense_assumptions,sense_link:_sense_link,sense_loyalties:_sense_loyalties,sense_magical_interrogation:_sense_magical_interrogation,sense_metals_and_minerals:_sense_metals_and_minerals,sense_relationships:_sense_relationships,sensory_control:_sensory_control,serpent_lash:_serpent_lash,serpentine_compression:_serpentine_compression,serrens_masterstroke:_serrens_masterstroke,servant_in_the_house_of_truth:_servant_in_the_house_of_truth,shade_of_the_uskwood:_shade_of_the_uskwood,shadow_caster:_shadow_caster,shadow_dodge:_shadow_dodge,shadow_gambit:_shadow_gambit,shadow_ghost:_shadow_ghost,shadow_grasp:_shadow_grasp}