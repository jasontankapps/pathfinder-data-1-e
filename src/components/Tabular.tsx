import { IonChip } from '@ionic/react';
import { FC, ReactNode, useContext } from 'react';
import { useLocation } from 'wouter';
import { useAppDispatch } from '../store/hooks';
import { goTo } from '../store/historySlice';
import ScrollContainer from './ScrollContainer';
import Link from './Link';
import translateGp from './translateGp';
import { convertTextToLink } from "./convertLinks";
import { IdContext } from './contexts';
import { Block, Cell, Row } from './Block';
import getLink from './getLink';

interface BaseProps {
	id?: string
	a?: ReactNode
	b?: ReactNode
	c?: ReactNode
	d?: ReactNode
	e?: ReactNode
	f?: ReactNode
	g?: ReactNode
	h?: ReactNode
	i?: ReactNode
	j?: ReactNode
	k?: ReactNode
	l?: ReactNode
	m?: ReactNode
	n?: ReactNode
	o?: ReactNode
	p?: ReactNode
	q?: ReactNode
	r?: ReactNode
	s?: ReactNode
	t?: ReactNode
	u?: ReactNode
	v?: ReactNode
	w?: ReactNode
	x?: ReactNode
	y?: ReactNode
	z?: ReactNode
}
type InfoProps = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j" | "k" | "l" | "m" | "n" | "o" | "p" | "q" | "r" | "s" | "t" | "u" | "v" | "w" | "x" | "y" | "z";

type Nav = (x: string) => void

interface FormatterProps extends BaseProps {
	id: string
	navigator: Nav
}

interface FormatProps {
	required: InfoProps[]
	possiblyRequired?: InfoProps[][]
	formatter: (x: FormatterProps) => ReactNode
	postFormatter?: (x: FormatterProps) => ReactNode
	className?: string
}

const translateWeight = (x: number) => {
	const y = Math.floor(x);
	if(y === x) {
		return x ? x.toLocaleString() : <>&mdash;</>;
	}
	const z = x - y;
	const fraction = (() => {
		switch(z) {
			case 0.5:
				return <>&frac12;</>;
			case 0.25:
				return <>&frac14;</>;
			case 0.33:
				return <>&#8531;</>;
			case 0.75:
				return <>&frac34;</>;
			case 0.1:
				return <>&#8530;</>;
			case 0.15:
				return <>&#179;&#8260;&#8322;&#8320;</>;
			case 0.2:
				return <>&#8533;</>;
			case 0.3:
				return <>&#179;&#8260;&#8321;&#8320;</>;
			case 0.05:
				return <>&#185;&#8260;&#8322;&#8320;</>;
			case 0.0166:
				return <>&#185;&#8260;&#8326;&#8320;</>;
			case 0.6:
				return <>&#8535;</>;
			case 0.4:
				return <>&#8534;</>;
		}
		console.log(x, y, z);
		return "ERROR";
	})();
	return <>{y ? y.toLocaleString() : ""}{fraction}</>;
};

const category = (i: string) => {
	switch(i) {
		case "one":
			return "One-Handed";
		case "two":
			return "Two-Handed";
		case "light":
			return "Light";
		case "ranged":
			return "Ranged";
		case "ammo":
			return "Ammunition";
		case "alch":
			return "Alchemical Weapon";
		case "oneF":
			return "One-Handed Firearm";
		case "twoF":
			return "Two-Handed Firearm";
		case "oneM":
			return "One-Handed Melee";
		case "twoM":
			return "Two-Handed Melee";
		case "lightM":
			return "Light Melee";
		case "oneR":
			return "One-Handed Ranged";
		case "twoR":
			return "Two-Handed Ranged";
	}
	return "";
};

const chipMaker = (id: string, protocol: string, chips: string[], navigator: Nav) => (
	chips.map((chip, i) => {
		const color = chip.slice(-1) === "*" ? "danger" : "primary";
		return (
			<IonChip
				color={color}
				key={`${id}-${protocol}-${chip}-${i}`}
				onClick={() => navigator(protocol + "/" + convertTextToLink(chip))}
			>{chip}</IonChip>
		);
	})
);

const FormatObject: { [x: string]: FormatProps } = {
	price: {
		required: ["p"],
		className: "startAlign",
		formatter: (props) => {
			// p=price
			return (
				<table><tbody>
					<tr><th scope="row" className="hl">Price</th><td>{
						props.v ? props.p : (translateGp(Number(props.p) || 0))
					}</td></tr>
				</tbody></table>
			);
		}
	},
	techprice: {
		// Redirects to price after changing the className
		required: ["p"],
		className: "startAlign spiky",
		formatter: (props) => FormatObject.price.formatter(props)
	},
	conmod: {
		required: ["a", "b", "c", "d"],
		className: "startAlign",
		formatter: (props) => {
			const {id, a, b, c, d} = props;
			// a=type b=price c=requirements d=CR increase
			return (
				<table><tbody>
					<tr>
						<th id={id + "-type"}>Type</th>
						<td headers={id + "-type"}>{a}</td>
						<th id={id + "-cost"} colSpan={2}>Cost</th>
						<td headers={id + "-cost"} className="nowrap">{b}</td>
					</tr>
					<tr><th scope="row" colSpan={3}>Requirements</th><td colSpan={2}>{c}</td></tr>
					<tr><th scope="row" colSpan={3}>CR Increase</th><td colSpan={2}>{d}</td></tr>
				</tbody></table>
			);
		}
	},
	reqcost: {
		required: ["a", "b"],
		className: "startAlign",
		formatter: (props) => {
			const {id, a, b} = props;
			// a=requirements b=price
			return (
				<table><tbody>
					<tr>
						<th id={id + "-req"}>Re&shy;quire&shy;ments</th>
						<td headers={id + "-req"}>{a}</td>
						<th id={id + "-cost"}>Cost</th>
						<td headers={id + "-cost"} className="nowrap">{b}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	alchstats: {
		required: ["a", "b"],
		className: "lessRound tipOnly flatStart startAlign",
		formatter: (props) => {
			const {id, a, b, c, d, e} = props;
			// a=price b=weight
			// c=eq- link type (misc or weapon)
			// d=equipment link text (‹link› format)
			// e=text of an equipment link
			const final = (c && d) ? (
				<tr>
					<th scope="row" colSpan={3}>Equipment Link</th>
					<td colSpan={2}><Link to={"/eq-" + c + "/" + convertTextToLink(d as string)}>{d}</Link></td>
				</tr>
			) : e ? (
				<tr>
					<th scope="row" colSpan={3}>Equipment Links</th>
					<td colSpan={2}>{e}</td>
				</tr>
			) : <></>;
			return (
				<table className="hl"><tbody>
					<tr>
						<th id={id + "-price"}>Price</th>
						<td headers={id + "-price"}>{a}</td>
						<th id={id + "-weight"} colSpan={((c && d) || e) ? 2 : 1}>Weight</th>
						<td headers={id + "-weight"}>{b === "x" ? <>&mdash;</> : b}</td>
					</tr>
					{final}
				</tbody></table>
			);
		}
	},
	powercomp: {
		required: ["a", "b", "c"],
		className: "startAlign",
		formatter: (props) => {
			const {id, a, b, c} = props;
			// a=doses needed b=spells it affects c=effects
			return (
				<table><tbody>
					<tr>
						<th id={id + "-doses"}>Doses</th>
						<td headers={id + "-doses"} colSpan={2}>{a}</td>
						<th id={id + "-spells"}>Spells</th>
						<td headers={id + "-spells"}>{b}</td>
					</tr>
					<tr>
						<th scope="row" colSpan={2}>Effects</th>
						<td colSpan={3}>{c}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	armor: {
		required: ["a", "b"],
		className: "tipOnly flatStart startAlign",
		formatter: props => {
			const {id, a, b, c, d, e} = props;
			// a b c? (d|e)?
			//
			// a = cost in gp
			// b = weight in lbs
			// c = 'x' indicates the above should be rendered verbatim,
			//     'M' indicates this is a modification to a base price
			// d = armor bonus
			// e = shield bonus
			const verbatim = c === "x";
			const mod = c === "M";
			const nB = Number(b) || 0;
			return (
				<table><tbody>
					<tr>
						<th id={id + "-cost"} className="hl">Price</th>
						<td headers={id + "-cost"}>{verbatim ? a : translateGp(Number(a), mod)}</td>
						<th id={id + "-weight"} className="hl">Weight</th>
						<td headers={id + "-weight"}>{
							verbatim ? b : (
								nB === nB ? `${nB.toLocaleString()} lb${nB === 1 ? "" : "s"}.` : <>&mdash;</>
							)
						}</td>
						{(d || e) ? <>
								<th id={id + "-bonus"}>{d ? "Armor" : "Shield"} Bonus</th>
								<td headers={id + "-bonus"} className="hl"><b>+{d || e}</b></td>
						</> : <></>}
					</tr>
				</tbody></table>
			);
		},
		postFormatter: props => {
			const {d, e, f, g, h, i, j} = props;
			// ((d|e) f g h (i j)?)?
			//
			// d = armor bonus
			// e = shield bonus
			// f = max dex bonus (or x)
			// g = armor check penalty (or x)
			// h = arcane spell failure chance (without the % sign, or x)
			// i = speed (3020, 2015, or 1510)
			// j = category (1 = light, 2 = med, 3 = heavy)
			if(!(d || e)) {
				return <></>;
			}
			return (
				<ul>
					<li><b>Max Dex Bonus:</b> {f === "x" ? <>&mdash;</> : `+${f}`}</li>
					<li><b>Armor Check Penalty:</b> {g === "x" ? <>&mdash;</> : g}</li>
					<li><b>Arcane Spell Failure Chance:</b> {h === "x" ? <>&mdash;</> : h}%</li>
					{(i || j) ? (
						<>
							<li><b>Speed:</b> {
								// Non-strict equality, on purpose
								i == 3020 ? "30 ft./20 ft." : (
									i == 2015 ? "20 ft./15 ft." : "15 ft/10 ft."
								)
							}</li>
							<li><b>Category:</b> {
								// Non-strict equality, on purpose
								j == 1 ? "Light" : (j == 2 ? "Medium" : "Heavy")
							} Armor</li>
						</>
					) : (<></>)}
				</ul>
			);
		}
	},
	weap1: {
		required: ["a", "b"],
		className: "startAlign",
		possiblyRequired: [
			["d","e","f","g","i","j"],
			["i","j"],
			["x","y","z"],
			["m","n"],
			["n","o"],
			["p","q"]
		],
		// a = price in gp
		// b = weight in lbs
		// c = 'x' indicates the above should be rendered verbatim,
		//     'M' indicates this is a modification to a base price
		// x,y,z = if present, represents a bundle (e.g. 20 arrows): size (x), price (y), weight (z)
		// d = damage (s[dmg]m[dmg] format or plain text)
		// e = critical
		// f = range (x = none)
		// g = damage type
		// h = special (ignored if not present)
		// i = category (light, one, two, ranged, ammo, alch, ?)
		// j = proficiency (S, M, E, ?)
		// k = if present (but not d..j,m..n), indicates a category,
		//       otherwise, indicates fighter weapon groups (ignored if not present)
		// m = misfire value (firearm)
		// n = capacity value (firearm or tech)
		// o = usage value (tech)
		// p = aura
		// q = caster level
		formatter: props => {
			const {id, a, b, c, d, k, p, q, x, y, z} = props;
			// a = cost in gp
			// b = weight in lbs
			// c = 'x' indicates the above should be rendered verbatim,
			//     'M' indicates this is a modification to a base price
			// d..g,i..j,m..n - if present, we add in weap2 fully
			// i..j - if present (but not d..g,m..n), we add in weap2.postFromatter only
			// k = if present (but not d..j,m..n), indicates a category
			// x,y,z = if present, represents the bundle size (x), price (y), and weight (z)
			const verbatim = c === "x";
			const price = Number(a) || 0;
			const weight = Number(b);
			const mod = c === "M";
			return (
				<table><tbody>
					<tr>
						<th id={id + "-cost"} className="hl">Price</th>
						<td headers={id + "-cost"}>{
							verbatim ? a : price === 0 ? <>&mdash;</> : translateGp(price, mod)
						}</td>
						<th id={id + "-weight"} className="hl">Weight</th>
						<td headers={id + "-weight"}>{
							verbatim ? b : (
								weight === weight ? <>
									{(mod && weight >= 0 ? "+" : "")}
									{translateWeight(weight)}
									{
										(mod && weight === 0) ? "" : (
											(weight <= 1 && weight >= -1) ? " lb." : " lbs."
										)
									}
								</> : <>&mdash;</>
							)
						}</td>
					</tr>
					{ x ? (
						<tr>
							<th scope="row" colSpan={2} className="hl">Bundle of {x}</th>
							<td colSpan={2}>{
								translateGp(Number(y))
							}; {
								translateWeight(Number(z))
							} lb{Number(z) > 1 ? "s" : ""}.</td>
						</tr>
					) : <></> }
					{ d ? FormatObject.weap2.formatter(props) : <></> }
					{ p ? (
						<tr>
							<th id={id + "-aura"} className="hl">Aura</th>
							<td headers={id + "-aura"}>{p}</td>
							<th id={id + "-cl"} className="hl">CL</th>
							<td headers={id + "-cl"}>{q}</td>
						</tr>
					) : <></> }
					{ !d && k ? (
						<tr>
							<th scope="row">Cate&shy;gory</th>
							<td colSpan={3}>{category(String(k)) || k}</td>
						</tr>
					) : <></> }
				</tbody></table>
			);
		},
		postFormatter: props => {
			// Pass to weap2 if needed
			if(props.i !== undefined) {
				return FormatObject.weap2.postFormatter!(props);
			}
			return <></>;
		}
	},
	weap2: {
		required: ["d","e","f","g","i","j"],
		className: "startAlign",
		formatter: props => {
			const {id, a, d, e, f, g, m, n, o} = props;
			// a = if present and true, this is already in a table
			//
			// d = damage (s[dmg]m[dmg] format or plain text)
			// e = critical
			// f = range (x = none)
			// g = damage type
			// m = misfire value (firearm)
			// n = capacity value (firearm or tech)
			// o = usage value (tech)
			let damage = d;
			let critical = e;
			let doubleflag: boolean | string[] = false;
			const range = Number(f);
			let mm = String(d).match(/^s(.+?)~m(.+?)$/);
			if(mm) {
				doubleflag = [mm[1], mm[2]];
				damage = mm[1] + " (small), " + mm[2] + " (medium)";
			}
			mm = String(e).match(/^(?:r(1[89]))?x([2-9])$/);
			if(mm) {
				critical = <>{mm[1] ? `${mm[1]}-20/` : ""}&times;{mm[2]}</>;
			} else if (critical && String(critical).includes("~~~")) {
				const [pre, post] = String(critical).split("~~~");
				critical = <>{pre}<br />{post}</>;
			}
			const core = (<>
				{ doubleflag ? <>
					<tr className="headerRowSpan">
						<th id={id + "-dmg"} className="hl" rowSpan={2}>Damage</th>
						<td headers={id + "-dmg"}>{doubleflag[0]} (small)</td>
						<th id={id + "-crit"} className="hl" rowSpan={2}>Criti&shy;cal</th>
						<td headers={id + "-crit"} className="ion-text-nowrap" rowSpan={2}>{critical}</td>
					</tr>
					<tr>
						<td headers={id + "-dmg"}>{doubleflag[1]} (medium)</td>
					</tr>
				</> : (
					<tr>
						<th id={id + "-dmg"} className="hl">Damage</th>
						<td headers={id + "-dmg"}>{damage}</td>
						<th id={id + "-crit"} className="hl">Criti&shy;cal</th>
						<td headers={id + "-crit"} className="ion-text-nowrap">{critical}</td>
					</tr>
				)}
				<tr>
					<th id={id + "-range"} className={f === "x" ? undefined : "hl"}>Range</th>
					<td headers={id + "-type"}>{
						(f === "x") ? <>&mdash;</> : (
							range === range ? `${range} ft.` : f
						)
					}</td>
					<th id={id + "-type"}>Dmg Type</th>
					<td headers={id + "-type"}>{g}</td>
				</tr>
				{m ? <>
					<tr>
						<th id={id + "-misf"}>Mis&shy;fire</th>
						<td headers={id + "-misf"}>{m}</td>
						<th id={id + "-cap"}>Capa&shy;city</th>
						<td headers={id + "-cap"}>{n}</td>
					</tr>
				</> : (o ? <>
					<tr>
						<th id={id + "-cap"}>Capa&shy;city</th>
						<td headers={id + "-cap"}>{n}</td>
						<th id={id + "-usage"}>Usage</th>
						<td headers={id + "-usage"}>{o}</td>
					</tr>
				</> : "")}
			</>);
			return a ? core : (
				<table><tbody>
					{core}
				</tbody></table>
			);
		},
		postFormatter: props => {
			const {h, i, j, k} = props;
			// h = special (ignored if not present)
			// i = category (light, one, two, ranged, ammo, alch, ?)
			// j = proficiency (S, M, E, ?)
			// k = weapon groups (ignored if not present)
			return (
				<ul>
					{ h ? <li><b className="hl">Special Qualities:</b> {h}</li> : <></> }
					<li><b>Weapon Category:</b> {category(String(i)) || i}</li>
					{ j === "X" ? <></> : 
						<li><b>Proficiency Type:</b> {
							j === "E" ? "Exotic" : (
								j === "M" ? "Martial" : (
									j === "S" ? "Simple" : j
								)
							)
						}</li>
					}
					{k ? (
						<li><b className="hl clean"><Link to="/ability/weapon_groups">Fighter Weapon Groups</Link></b> {k}</li>
					) : (<></>)}
				</ul>
			);
		}
	},
	misc: {
		required: [],
		className: "startAlign",
		formatter: props => {
			const {id: ID, a, b, c, d, e, f, g} = props;
			// a=price b=weight c=verbatim/modifier flag d=type of object
			//   e=accuracy (pathfinder guide) or deity (channel foci) or gather DC (herbalism)
			//   f=associated skill (pathfinder guide) or price of passage (transport) or yield (herbalism)
			//   g=DC of skill (pathfinder guide) or terrain (herbalism)
			//   h=preparation (herbalism)
			//   i=use (herbalism)
			//   j=use 2nd paragraph (herbalism)
			const cat = (() => {
				switch(d) {
					case "tools":
						return "Tools";
					case "gear":
						return "Adventuring Gear";
					case "atool":
						return "Alchemical Tools";
					case "rem":
						return "Alchemical Remedies";
					case "kits":
						return "Kits";
					case "bm":
						return "Black Market";
					case "animgear":
						return "Animal Gear";
					case "lodgserv":
						return "Lodging/Services";
					case "food":
						return "Food/Drink";
					case "cloth":
						return "Clothing";
					case "ent":
						return "Entertainment";
					case "conc":
						return "Concoctions";
					case "tinc":
						return "Tinctures";
					case "dragon":
						return "Dragoncraft";
					case "torture":
						return "Torture Implements";
					case "elfherb":
						return "Elven Herbs";
					case "pet":
						return "Mounts/Pets";
					case "trans":
						return "Transportation, " + e;
					case "guide":
						return <Link to="/rule/dungeon_guides">Dungeon Guides</Link>;
					case "foci":
						return <Link to="/rule/channel_foci">Channel Foci</Link>;
					case "herb":
						return <Link to="/rule/herbalism">Herbs</Link>;
					case "pc":
						return <Link to="/rule/pathfinder_chronicles">Pathfinder Chronicles</Link>;
				}
				return "";
			})();
			const id = ID + "-" + d;
			const verbatim = c === "x";
			const mod = c === "M";
			const price = verbatim ? a : translateGp(Number(a) || 0, mod);
			const weight = Number(b);
			const otherRows = (() => {
				switch(d) {
					case "foci":
						return (
							<tr>
								<th scope="row">Deity</th>
								<td colSpan={3}>{
									e ? <Link to={
										"/faith/"
										+ String(e)
											.toLowerCase()
											.replaceAll(" ", "_")
											.replaceAll("-", "_")
									}>{e}</Link> : "Any"
								}</td>
							</tr>
						);
					case "herb":
						if(f) {
							return (
								<tr>
									<th id={id + "-gather"}>Gather</th>
									<td headers={id + "-gather"}>DC {e}</td>
									<th id={id + "-yield"}>Yield</th>
									<td headers={id + "-yield"}>{f}</td>
								</tr>
							);
						}
						return (
							<tr>
								<th scope="row">Gather</th>
								<td colSpan={3}>DC {e}</td>
							</tr>
						)
					case "guide": {
						const skills: {[x: string]: [string, string]} = {
							ke: ["Knowledge (engineering)", "knowledge_engineering"],
							kr: ["Knowledge (religion)", "knowledge_religion"],
							po: ["Perform (oratory)", "perform"],
							kg: ["Knowledge (geography)", "knowledge_geography"]
						};
						const [title, url] = skills[String(f)] || ["knowledge", "ERROR"];
						return (
							<tr>
								<th scope="row">Asso&shy;ciated Skill</th>
								<td colSpan={3}><Link to={"/skill/" + url}>{title}</Link> (DC {g})</td>
							</tr>
						);
					}
				}
				return <></>
			})();
			return (
				<table><tbody>
					<tr>
						<th id={id + "-cost"} className="hl">Price</th>
						<td headers={id + "-cost"}>{price}</td>
						<th id={id + "-weight"} className={d === "guide" || d === "trans" ? undefined : "hl"}>{
							d === "guide" ? "Accuracy" : (
								d === "trans" ? "Price of Passage" : "Weight"
							)
						}</th>
						<td headers={id + "-weight"}>{
							d === "guide" ? (
								Number(e) === Number(e) ? (Number(e) < 0 ? e : <>+{e}</>) : "ERROR"
							) : ( d === "trans" ? (
								<>{
									Number(f) === Number(f) ? translateGp(Number(f) || 0) : <>&mdash;</>
								} (per mile)</>
							) : (
								verbatim ? b : (
									weight === weight ? (
										<>{
											mod && weight > 0 ? "+" : ""
										}{
											translateWeight(weight)
										}{
											(mod && weight === 0) ? "" : (weight <= 1 && weight > 0) ? " lb." : " lbs."
										}</>
									) : <>&mdash;</>
								)
							))
						}</td>
					</tr>
					<tr>
						<th scope="row" className="hl">Cate&shy;gory</th>
						<td colSpan={3}>{cat}</td>
					</tr>
					{otherRows}
				</tbody></table>
			);
		},
		postFormatter: props => {
			const {d, g, h, i, j} = props;
			switch(d) {
				case "herb": {
					return (
						<Block size="simple">
							<Row>
								<Cell>Terrain</Cell>
								<Cell>{g}</Cell>
							</Row>
							{h ? <Row>
								<Cell>Preparation</Cell>
								<Cell>{h}</Cell>
							</Row> : ""}
							{i ? <Row>
								<Cell>Use</Cell>
								<Cell>{i}{j ? <><br /><br />{j}</> : ""}</Cell>
							</Row> : ""}
						</Block>
					);
				}
			}
			return <></>;
		}
	},
	spontalch: {
		required: ["a", "b", "c", "d", "g"],
		className: "lessRound",
		formatter: props => {
			// a - recipe bits; b - /process; c - DC; d - time; e - tools text; f - tools eq-misc link; g - type
			// brim|lunary|phos|gold|salt|urea|myrrh|wine|real|mag|qs|dw|ci|bp|ge|mw|cs|silv|sp
			const {id: ID, a, b, c, d, e, f, g} = props;
			const id = ID + "-" + d + c + `${ID}-${d}-${c}-${g}`;
			const component = (d: string) => {
				switch(d) {
					case "brim":
						return "brimstone";
					case "lunary":
						return "dew of lunary";
					case "phos":
						return "phosphorus";
					case "wine":
						return "spirit of wine";
					case "real":
						return "realgar";
					case "mag":
						return "magnesium";
					case "qs":
						return "quicksilver";
					case "dw":
						return "darkwood";
					case "ci":
						return "cold iron";
					case "bp":
						return "black powder";
					case "ge":
						return "ginger extract";
					case "mw":
						return "mugwort extract";
					case "cs":
						return "cytillesh spores";
					case "silv":
						return "silver";
					case "sp":
						return "saltpeter";
				}
				return d;
			};
			const type = (() => {
				switch (g) {
					case "weapon":
					case "tool":
					case "remedy":
						return "alchemical " + g;
				}
				return g;
			})();
			const components = String(a).split("/").map((bit => {
				const [ , what, amount ] = bit.match(/(brim|lunary|phos|gold|salt|urea|myrrh|wine|real|mag|qs|dw|ci|bp|ge|mw|cs|silv|sp)([0-9]+)/) || ["ERROR", "0"];
				return `${amount} ${component(what)}`;
			})).join(" + ");
			const tools = e || (f ? (
				<Link to={"/eq-misc/" + convertTextToLink(String(f))}>{f}</Link>
			) : <>&mdash;</>);
			return (
				<table><tbody>
					<tr>
						<th scope="col" className="hl" colSpan={4}><Link to="/rule/spontaneous_alchemy">Spon&shy;tan&shy;eous Alchemy</Link> Recipe</th>
					</tr>
					<tr>
						<td className="ion-text-center" colSpan={4}>{components} / {b}</td>
					</tr>
					<tr>
						<th id={id + "-dc"} className="hl">Craft DC</th>
						<td headers={id + "-dc"}>{c}</td>
						<th id={id + "tools"}>Tools</th>
						<td headers={id + "-tools"}>{tools}</td>
					</tr>
					<tr>
						<th id={id + "-time"}>Time</th>
						<td headers={id + "-time"}>{d}</td>
						<th id={id + "type"} className="hl">Type</th>
						<td headers={id + "-type"}>{type}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	craft: {
		required: [ "a", "b" ],
		className: "backOnly",
		formatter: (props) => {
			const {a, b} = props;
			// a=craft DC, b=Craft subskill
			return (
				<table><tbody>
					<tr>
						<th scope="row">Con&shy;struc&shy;tion</th>
						<td><Link to="/skills/craft">Craft ({b})</Link> DC {a}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	craftalch: {
		required: [ "a" ],
		className: "backOnly",
		formatter: (props) => {
			return FormatObject.craft.formatter({b: "Alchemy", ...props})
		}
	},
	planet: {
		required: [ "a", "b", "c", "d", "e", "f", "g" ],
		className: "tipOnly flatStart startAlign",
		formatter: (props) => {
			const {id, a, b, c, d, e, f, g} = props;
			// a=name b=flavorful title d=diameter c=mass g=gravity e=atmosphere f=orbit
			return (
				<table><tbody>
					<tr><th scope="col" className="headerLike hl" colSpan={6}>{a}</th></tr>
					<tr><td colSpan={6} className="ion-text-center"><b>{b}</b></td></tr>
					<tr>
						<th id={id + "diameter"}>Dia&shy;meter</th>
						<td headers={id + "-diameter"}>&times;{d}</td>
						<th id={id + "-mass"}>Mass</th>
						<td headers={id + "-mass"}>&times;{c}</td>
						<th id={id + "grav"}>Grav&shy;ity</th>
						<td headers={id + "-grav"}>&times;{g}</td>
					</tr>
					<tr>
						<th id={id + "atmosphere"} colSpan={2}>Atmo&shy;sphere</th>
						<td headers={id + "-atmosphere"}>{e}</td>
						<th id={id + "-orbit"}>Orbit</th>
						<td headers={id + "-orbit"} colSpan={2}>{f}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	simple: {
		required: ["p", "w"],
		className: "startAlign",
		formatter: (props) => {
			const {id, p, w, v} = props;
			// p=price w=weight v=verbatim
			const price = v ? p : translateGp(Number(p) || 0);
			const weight = v ? w : (w === "w" ? <>&mdash;</> : translateWeight(Number(w)));
			return (
				<table><tbody>
					<tr>
						<th id={id + "-price"}>Price</th>
						<td headers={id + "-price"}>{price}</td>
						<th id={id + "-weight"}>Weight</th>
						<td headers={id + "-weight"}>{weight}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	siege: {
		required: ["p", "w", "a", "l", "s", "c"],
		className: "startAlign",
		formatter: (props) => {
			const {id, p, v, d, e, x, r, m, t, w, a, l, s, c, z} = props;
			// p=price (weight is always --) v=price should be printed verbatim
			//   d=damage e=critical x=range (text) r=range (ft) m=minimum range (ft)
			//   t=type w=crew a=aim l=load s=speed (ft) c=category z=size
			const range = x || (r ? (
				<>{r} ft.{
					m ? <> ({m} ft. min.)</> : ""
				}</>
			) : <>&mdash;</>);
			const category = (
				c === "i" ? "Indirect-Fire" : (
					c === "d" ? "Direct-Fire" : (
						c === "c" ? "Close Assault" : c
					)
				)
			) + (
				z ? ` (${
					z === "h" ? "Huge" : (
						z === "l" ? "Large" : (
							z === "g" ? "Gargantuan" : z
						)
					)
				})` : ""
			);
			return (
				<table><tbody>
					<tr>
						<th id={id + "-price"} className="hl">Price</th>
						<td headers={id + "-price"} colSpan={3}>{v ? p : translateGp(Number(p) || 0)}</td>
						<th id={id + "-weight"} className="hl">Weight</th>
						<td headers={id + "-weight"} colSpan={3}>&mdash;</td>
					</tr>
					<tr>
						<th id={id + "-price"} className="hl">Damage</th>
						<td headers={id + "-dmg"} colSpan={3}>{d || <>&mdash;</>}</td>
						<th id={id + "-crit"} className="hl">Cri&shy;tical</th>
						<td headers={id + "-crit"} colSpan={3}>{e || <>&mdash;</>}</td>
					</tr>
					<tr>
						<th id={id + "-range"} className="hl">Range</th>
						<td headers={id + "-range"} colSpan={5}>{range}</td>
						<th id={id + "-type"} className="hl">Type</th>
						<td headers={id + "-type"}>{t || <>&mdash;</>}</td>
					</tr>
					<tr>
						<th id={id + "-crew"}>Crew</th>
						<td headers={id + "-crew"}>{w}</td>
						<th id={id + "-aim"}>Aim</th>
						<td headers={id + "-aim"}>{a}</td>
						<th id={id + "-load"}>Load</th>
						<td headers={id + "-load"}>{l}</td>
						<th id={id + "-speed"}>Speed</th>
						<td headers={id + "-speed"}>{s} ft.</td>
					</tr>
					<tr>
						<th scope="row" colSpan={2} className="hl">Cate&shy;gory</th>
						<td colSpan={6}>{category}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	siegeammo: {
		required: ["p", "w"],
		className: "startAlign",
		formatter: (props) => {
			const {id, p, w} = props;
			// p=price w=weight
			return (
				<table><tbody>
					<tr>
						<th id={id + "-price"} className="hl">Price</th>
						<td headers={id + "-price"} colSpan={2}>{translateGp(Number(p) || 0)}</td>
						<th id={id + "-weight"} className="hl">Weight</th>
						<td headers={id + "-weight"}>{translateWeight(Number(w))} lbs.</td>
					</tr>
					<tr>
						<th scope="row" className="hl">Cate&shy;gory</th>
						<td colSpan={4}>Ammu&shy;ni&shy;tion (Siege En&shy;gine)</td>
					</tr>
				</tbody></table>
			);
		}
	},
	sbook: {
		required: ["v"],
		className: "startAlign lessRound",
		formatter: (props) => {
			const {o, p, v, r} = props;
			// o=opposition schools, p=protection, v=value, r=value w/prep ritual
			return (
				<table><tbody>
					{o ? <tr>
						<th scope="row" className="hl">Oppo&shy;si&shy;tion</th>
						<td>{o}</td>
					</tr> : ""}
					{p ? <tr>
						<th scope="row" className="hl">Pro&shy;tec&shy;tion</th>
						<td>{p}</td>
					</tr> : ""}
					<tr>
						<th scope="row" className="hl">Value</th>
						<td>{translateGp(Number(v) || 0)}{
							r ? ` (${translateGp(Number(r) || 0)} with the preparation ritual)` : ""
						}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	techarmor: {
		required: ["p","t","w","b","c","f"],
		possiblyRequired: [
			["y","u"]
		],
		className: "startAlign spiky",
		formatter: (props) => {
			const {id,p,w,b,d,c,f,y,u,v} = props;
			// p=price
			//   v=verbatim flag
			// w=weight
			// b=armor bonus
			// d=max dex bonus
			// c=armor check penalty
			// f=arcane spell failure chance
			// y=capacity
			// u=usage
			const nW = Number(w);
			const nB = Number(b);
			const acp = Number(c) || 0;
			return (
				<table><tbody>
					<tr>
						<th id={id + "-cost"} className="hl">Price</th>
						<td headers={id + "-cost"}>{v ? p : translateGp(Number(p))}</td>
						<th id={id + "-weight"} className="hl">Weight</th>
						<td headers={id + "-weight"}>{
							nW === nW ? <>{translateWeight(nW)} lb{nW >= 2 ? "s" : ""}.</> : <>&mdash;</>
						}</td>
						<th id={id + "-bonus"} className="hl">{d ? "Armor": "Shield"} Bonus</th>
						<td headers={id + "-bonus"}>{nB ? "+" : ""}{b}</td>
					</tr>{
						y ? <tr>
							<th id={id + "-capacity"}>Capa&shy;city</th>
							<td headers={id + "-capacity"}>{y}</td>
							<th id={id + "-use"} colSpan={2}>Usage</th>
							<td headers={id + "-use"} colSpan={2}>{u}</td>
						</tr> : <></>
					}{
						d ? <>
								<tr>
									<th id={id + "-dex"} colSpan={2}>Max Dex Bonus</th>
									<td headers={id + "-dex"}>+{d}</td>
									<th id={id + "-acp"} colSpan={2}>Armor Check Pen&shy;alty</th>
									<td headers={id + "-acp"}>{acp ? "-" : ""}{acp}</td>
								</tr>
								<tr>
									<th scope="row" colSpan={4}>Ar&shy;cane Spell Fail&shy;ure Chance</th>
									<td colSpan={2}>{f}%</td>
								</tr>
							</> : <>
								<tr>
									<th id={id + "-asfc"} colSpan={2}>Arcane Spell Fail&shy;ure Chance</th>
									<td headers={id + "-asfc"}>{f}%</td>
									<th id={id + "-acp"} colSpan={2}>Armor Check Pen&shy;alty</th>
									<td headers={id + "-acp"}>{acp ? "-" : ""}{acp}</td>
								</tr>
							</>
					}
				</tbody></table>
			);
		},
		postFormatter: props => {
			const {t,s,z} = props;
			// t=type
			// s=speed (30ft)
			// z=speed (20ft)
			const nS = Number(s);
			const nZ = Number(z);
			return (
				<ul>
					<li><b>Armor Type:</b> {t}</li>
					{
						(s || z) ?
							<li><b>Speed:</b> {s}{nS === nS ? " ft." : ""}/{z}{nZ === nZ ? " ft." : ""}</li>
						: <></>
					}
				</ul>
			);
		}
	},
	techcraft: {
		required: [ "c", "p", "r" ],
		className: "spiky",
		formatter: (props) => {
			const {id, c, p, r, v} = props;
			// c=craft dc
			// p=cost
			//     v=verbatim flag
			// r=requirements
			return (
				<table><tbody>
					<tr>
						<th id={id + "-construct"} className="hl">Con&shy;struc&shy;tion</th>
						<td headers={id + "-construct"}><b className="hl">Craft DC</b> {c}; <b className="hl">Cost</b> {
							v ? p : translateGp(Number(p))
						};<br />{r}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	techslot: {
		required: [ "s" ],
		// slot price weight capacity install usage implantation aura type/prof/dmg/dmg type/critical/range
		/*
		-ps (2)
		-psw (11)
		-psw cu (44)
		-psw cu o (1)
		-psw im (13)
		-sw (1)
		-sw cu (9)
		-sw cu im (1)
		-sw cu tfdgxr (1)
		-sw cu taeylz (1)
		*/
		possiblyRequired: [
			["p"],
			["p", "w"],
			["p", "w", "c", "u"],
			["p", "w", "c", "u", "o"],
			["p", "w", "i", "m"],
			["w"],
			["w", "c", "u"],
			["w", "c", "u", "i", "m"],
			["w", "c", "u", "t", "f", "d", "g", "x", "r"],
			["w", "c", "u", "t", "a", "e", "y", "l", "z"]
		],
		className: "startAlign spiky",
		formatter: (props) => {
			const {id, v, s, p, w, c, i, u, m, t, f, d, g, x, r, a, e, y, l, z, o} = props;
			// p=cost
			//     v=verbatim flag
			// s=slot
			// w=weight
			// c=capacity
			// i=install dc
			// m=implantation
			// t=type
			// f=proficiency
			// d=damage
			// g=damage type
			// x=critical
			// r=range
			// a=AC bonus
			// e=max dex bonus
			// y=armor check penalty
			// l=arcane spell failure chance
			// z=speed
			// o=aura
			const nW = Number(w);
			return (
				<table><tbody>
					{/*Price -- only on solo line when a 'weight' line is there to interfere*/
					(p && w) ? (<>
						<tr>
							<th scope="row" className="hl">Price</th>
							<td colSpan={3}>{v ? p : translateGp(Number(p) || 0)}</td>
						</tr>
					</>) : (/*Price, Slot*/ p ? /*No need to check w again!*/ (
						<tr>
							<th id={id + "-cap"} className="hl">Price</th>
							<td headers={id + "-cap"}>{v ? p : translateGp(Number(p) || 0)}</td>
							<th id={id + "-usage"} className="hl">Slot</th>
							<td headers={id + "-usage"}>{s}</td>
						</tr>
					) : <></>)}
					{/*Slot, Weight*/
					(w && s) ? (
						<tr>
							<th id={id + "-slot"} className="hl">Slot</th>
							<td headers={id + "-slot"}>{s}</td>
							<th id={id + "-weight"} className="hl">Weight</th>
							<td headers={id + "-weight"}>{
								nW ? translateWeight(nW) + ` lb${nW <= 1 ? "" : "s"}.` : <>&mdash;</>
							}</td>
						</tr>
					) : <></>}
					{/*Capacity, Usage*/
					(c && u) ? (
						<tr>
							<th id={id + "-cap"}>Cap&shy;acity</th>
							<td headers={id + "-cap"}>{c === "x" ? <>&mdash;</> : c}</td>
							<th id={id + "-usage"}>Usage</th>
							<td headers={id + "-usage"}>{u === "x" ? <>&mdash;</> : u}</td>
						</tr>
					) : <></>}
					{/*Install,Implanation*/
					(i && m) ? (
						<tr>
							<th id={id + "-install"}>In&shy;stall DC</th>
							<td headers={id + "-install"}>{i === "x" ? <>&mdash;</> : i}</td>
							<th id={id + "-imp"}>Im&shy;plan&shy;ta&shy;tion</th>
							<td headers={id + "-imp"}>{m === "x" ? <>&mdash;</> : m}</td>
						</tr>
					) : <></>}
					{/*Type,Proficiency,Damage,Damage Type,Critical*/
					(t && f && d && g && x && r) ? (<>
						<tr>
							<th id={id + "-dmg"} className="hl">Damage</th>
							<td headers={id + "-dmg"}>{d}</td>
							<th id={id + "-dmgtype"}>Dmg Type</th>
							<td headers={id + "-dmgtype"}>{g}</td>
						</tr>
						<tr>
							<th id={id + "-crit"}>Cri&shy;tical</th>
							<td headers={id + "-crit"}>{x}</td>
							<th id={id + "-range"} className="hl">Range</th>
							<td headers={id + "-range"}>{r} ft.</td>
						</tr>
					</>) : <></>}
					{/*Type,AC,MaxDex,ACP,ASFC%,Speed30/20*/
					(t && a && e && y && l && z) ? (
						<tr>
							<th id={id + "-ac"} className="hl">Armor Bonus</th>
							<td headers={id + "-ac"}><b>+{a}</b></td>
							<th id={id + "-act"}>Armor Type</th>
							<td headers={id + "-act"}>{t}</td>
						</tr>
					) : <></>}
					{/*Aura*/
					(o) ? (
						<tr>
							<th scope="row">Aura</th>
							<td>{o}</td>
						</tr>
					) : <></>}
				</tbody></table>
			);
		},
		postFormatter: props => {
			const {t,f,e,y,l,z} = props;
			// t=type
			// f=proficiency
			// e=max dex bonus
			// y=armor check penalty
			// l=arcane spell failure chance
			// z=speed
			return (t && f) ? (
				<ul>
					<li><b>Type:</b> {t}</li>
					<li><b>Proficiency:</b> {f}</li>
				</ul>
			) : ((e && y && l && z) ? (
				<ul>
					<li><b>Max Dex Bonus:</b> +{e}</li>
					<li><b>Armor Check Penalty:</b> -{y}</li>
					<li><b>Arcane Spell Failure Chance:</b> {l}%</li>
					<li><b>Speed 30ft/20ft:</b> {z}</li>
				</ul>
			) : <></>);
		}
	},
	techweap: {
		// Redirects to weap1 after changing the className
		required: ["a", "b"],
		className: "startAlign spiky",
		possiblyRequired: [
			["d","e","f","g","i","j"],
			["i","j"],
			["x","y","z"],
			["m","n"],
			["n","o"],
			["p","q"]
		],
		formatter: (props) => FormatObject.weap1.formatter(props),
		postFormatter: (props) => FormatObject.weap1.postFormatter!(props)
	},
	techgenerator: {
		required: ["y","f","h","p","e","r"],
		className: "startAlign spiky",
		formatter: (props) => {
			const {id, y,f,h,p,e,r} = props;
			// y=yield,f=fort,h=hardness,p=hp,e=explosion,r=perception penalty
			return (
				<table><tbody>
					<tr>
						<th id={id + "-yield"} className="hl">Yield</th>
						<td headers={id + "-yield"} colSpan={2}>{y}</td>
						<th id={id + "-ppen"} className="hl" colSpan={2}>Per&shy;cep&shy;tion Penalty</th>
						<td headers={id + "-ppen"}>{r === "0" ? "+" : "-"}{r}</td>
					</tr>
					<tr>
						<th id={id + "-fort"} className="hl">Fort</th>
						<td headers={id + "-fort"}>+{f}</td>
						<th id={id + "-hard"} className="hl">Hard&shy;ness</th>
						<td headers={id + "-hard"}>{h}</td>
						<th id={id + "hp"} className="hl">hp</th>
						<td headers={id + "-hp"}>{p}</td>
					</tr>
					<tr>
						<th scope="row" className="hl">Ex&shy;plo&shy;sion</th>
						<td colSpan={5}>{e}</td>
					</tr>
				</tbody></table>
			);
		}
	},
	faithhead: {
		required: ["w"],
		className: "lessRound backOnly",
		formatter: (props) => {
			const {w, m} = props;
			const [deity, link] = String(w).split("~");
			const [monster, mLink] = (m ? String(m) : "").split("~");
			return (
				<table className="hl"><tbody>
					<tr>
						<th scope="row">Pathfinder Wiki</th>
						<td><a href={
							"https://www.pathfinderwiki.com/wiki/" + (link || deity)
						} data-outgoing>{deity}</a></td>
					</tr>
					{m ? <tr>
						<th scope="row">Monster Link</th>
						<td><Link to={"/monster/" + (mLink || monster).toLowerCase()}>{monster}</Link></td>
					</tr> : <></>}
				</tbody></table>
			);
		}
	},
	faithdata: {
		required: ["a","g"],
		className: "startAlign",
		formatter: props => {
			const {id, a, g, d, s, i, w, v, navigator} = props;
			// a=alignment, g=gender, d=domains,comma,separated
			// s=subdomains,separated i=inquisitions,separated
			// w=favored weapon v=indicates weapon should be printed verbatim
			const subs = String(s);
			return (
				<table className="hl"><tbody>
					<tr>
						<th id={id + "-align"}>Align&shy;ment</th>
						<td headers={id + "-yield"}>{a}</td>
						<th id={id + "-gender"}>Gen&shy;der</th>
						<td headers={id + "-ppen"}>{g}</td>
					</tr>
					{d ? <tr>
						<th scope="row">Do&shy;mains</th>
						<td colSpan={3}><div className="chips">{
							chipMaker(id, "domain", String(d).split(","), navigator)
						}</div></td>
					</tr> : <></>}
					{s ? <tr>
						<th scope="row">Sub&shy;do&shy;mains</th>
						<td colSpan={3} className="subdomains"><div className="chips">{
							chipMaker(id, "domain", subs.split(","), navigator)
						}</div>{subs.includes("*") ? (
							<div className="chipNote">* Requires the <Link to="/trait/acolyte_of_apocrypha">Acolyte of Apocrypha</Link> trait.</div>
						) : <></>}</td>
					</tr> : <></>}
					{i ? <tr>
						<th scope="row">In&shy;qui&shy;si&shy;tions</th>
						<td colSpan={3}><div className="chips">{
							chipMaker(id, "inquisition", String(i).split(","), navigator)
						}</div></td>
					</tr> : <></>}
					{w ? <tr>
						<th scope="row" colSpan={2}>Favored Weapon</th>
						<td colSpan={2}>{
							v ? w : <Link to={"/eq-weapon/" + convertTextToLink(String(w))}>{w}</Link>
						}</td>
					</tr> : <></>}
				</tbody></table>
			);
		}
	}
};

type Format = keyof typeof FormatObject

interface TabularProps extends BaseProps {
	format: Format
}

const Tabular: FC<TabularProps> = (props) => {
	const {format, id, ...others} = props;
	const dispatch = useAppDispatch();
	const [, navigate] = useLocation();
	const cId = useContext(IdContext) + "-Tabular-" + format + (id ? "-" + id : "");
	const navigator = (to: string) => {
		const link = "/" + getLink(to);
		dispatch(goTo(link));
		navigate(link);
	};
	const object = FormatObject[format];
	if(!object) {
		return <p><strong>ERROR unknown &lt;Tabular&gt; format.</strong></p>;
	}
	const {required, possiblyRequired, formatter, className, postFormatter} = FormatObject[format];
	if(
		!required.every(x => others[x] !== undefined)
		|| (
			possiblyRequired && possiblyRequired.every(
				pr => !(
					pr.every(x => others[x] !== undefined)
					|| pr.every(x => others[x] === undefined)
				)
			)
		)
	) {
		return <p><strong>ERROR &lt;Tabular&gt; element missing required prop(s).</strong></p>;
	}
	return (
		<div className={"sideNoteWrap roundish noIcon" + (className ? " " + className : "")}>
			<ScrollContainer id={cId + "-scrollcontainer"}>
				{formatter({...others, id: cId, navigator})}
			</ScrollContainer>
			{postFormatter ? postFormatter({...others, id: cId, navigator}) : <></>}
		</div>
	);
};

export default Tabular
