import { FC, ReactNode, Fragment as F, useContext } from 'react';
import { convertTextToLink, getCleanText } from './convertLinks';
import { IdContext } from './contexts';
import Link from './Link';

type Skills =
	"acro" | "app" | "bluff" | "climb" | "craft" | "diplo" |
	"dis" | "dd" | "ea" | "fly" | "ha" | "heal" | "intm" |
	"ka" | "kd" | "ke" | "kg" | "kh" | "kl" | "kna" | "kno" | "kp" | "kr" |
	"ling" | "per" | "perf" | "prof" | "ride" | "sm" | "soh" |
	"spc" | "stl" | "sur" | "swim" | "umd" |
	"perfOratory" | "profSailor" | "perfDance" | "perfAll";

type SkillProps = {[key in Skills]?: boolean};

type Alignments = "any" | "lg" | "ln" | "le" | "ng" | "n" | "ne" | "cg" | "cn" | "ce";

type AlignmentProps = {[key in Alignments]?: boolean};

const AlignmentTable: FC<AlignmentProps> = ({any, lg, ln, le, ng, n, ne, cg, cn, ce}) => {
	const lit = (al: any) => (any || al) ? {"data-lit": true} : {};
	return (
		<table className="basic alignment"><tbody>
			<tr><td {...lit(lg)}>LG</td><td {...lit(ln)}>LN</td><td {...lit(le)}>LE</td></tr>
			<tr><td {...lit(ng)}>NG</td><td {...lit(n)}>N</td><td {...lit(ne)}>NE</td></tr>
			<tr><td {...lit(cg)}>CG</td><td {...lit(cn)}>CN</td><td {...lit(ce)}>CE</td></tr>
		</tbody></table>
	);
};

interface OtherClassProps {
	al?: ReactNode
	noAlignmentTable?: boolean
	hd?: number
	wealth?: number
	parent?: ReactNode
	skp?: number
	skillNote?: ReactNode

	prereqs?: boolean
	noAlign?: boolean
	bab?: number
	feats?: string
	featText?: ReactNode
	skills?: string
	languages?: ReactNode
	spells?: ReactNode
	deity?: string
	deityText?: ReactNode
	armorprof?: string
	weaponprof?: string
	weaponprofText?: ReactNode
	race?: ReactNode
	special?: ReactNode
}

type ClassProps = AlignmentProps & SkillProps & OtherClassProps;

const ClassBlock: FC<ClassProps> = (props) => {
	const {
		al, any, noAlignmentTable, noAlign,
		lg, ln, le, ng, n, ne, cg, cn, ce,
		hd, wealth, parent, skp,
		acro, app, bluff, climb, craft, diplo,
		dis, dd, ea, fly, ha, heal, intm,
		ka, kd, ke, kg, kh, kl, kna, kno, kp, kr,
		ling, per, perf, prof, ride, sm, soh,
		spc, stl, sur, swim, umd, skillNote,
		perfOratory, profSailor, perfDance, perfAll,
		feats, featText, skills, languages, spells,
		special, bab, deity, deityText,
		armorprof, weaponprof, weaponprofText, race,
		prereqs
	} = props;
	const id = useContext(IdContext);
	//
	// CLASS SKILLS
	//
	const cha = [
		["Bluff", bluff],
		["Diplomacy", diplo],
		["Disguise", dis],
		["Handle Animal", ha],
		["Intimidate", intm],
		["Perform (any)", perf],
		["Perform« (dance)", perfDance],
		["Perform« (oratory)", perfOratory],
		["Perform« (all)", perfAll],
		["Use Magic Device", umd]
	].filter(x => x[1]).map(x => x[0]) as string[];
	const dex = [
		["Acrobatics", acro],
		["Disable Device", dd],
		["Escape Artist", ea],
		["Fly", fly],
		["Ride", ride],
		["Sleight of Hand", soh],
		["Stealth", stl]
	].filter(x => x[1]).map(x => x[0]) as string[];
	const int = [
		["Appraise", app],
		["Craft (any)", craft],
		["Knowledge (arcana)", ka],
		["Knowledge (dungeoneering)", kd],
		["Knowledge (engineering)", ke],
		["Knowledge (geography)", kg],
		["Knowledge (history)", kh],
		["Knowledge (local)", kl],
		["Knowledge (nature)", kna],
		["Knowledge (nobility)", kno],
		["Knowledge (planes)", kp],
		["Knowledge (religion)", kr],
		["Linguistics", ling],
		["Spellcraft", spc]
	].filter(x => x[1]).map(x => x[0]) as string[];
	const str = [
		["Climb", climb],
		["Swim", swim]
	].filter(x => x[1]).map(x => x[0]) as string[];
	const wis = [
		["Heal", heal],
		["Perception", per],
		["Profession (any)", prof],
		["Profession« (sailor)", profSailor],
		["Sense Motive", sm],
		["Survival", sur]
	].filter(x => x[1]).map(x => x[0]) as string[];
	const allClassSkills = [
		["(STR)", str], ["(DEX)", dex], ["(INT)", int], ["(WIS)", wis], ["(CHA)", cha]
	].filter(x => x[1].length > 0) as [string, string[]][];
	const [class1, class2] = prereqs ? [ "", undefined ] : [ "nw", "ne" ];
	return (
		<table className="class"><tbody>
			{prereqs ? <tr>
				<th scope="col" colSpan={2} className="hl ion-text-center nw ne">Requirements</th>
			</tr> : ""}
			{noAlign ? "" : <tr>
				<th scope="row" className={class1 + (prereqs ? (" hl" + ((bab || race || armorprof || weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText) ? "" : " sw")) : "")}>Alignment</th>
				<td colSpan={prereqs ? 1 : 2} className={class2 + ((prereqs || (bab || race || armorprof || weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText)) ? "" : " se")}>
					<div className="colFlex">
						<span>{al || "Any"}</span>
						{noAlignmentTable ? "" : <AlignmentTable {...{any, lg, ln, le, ng, n, ne, cg, cn, ce}} />}
					</div>
				</td>
			</tr>}
			{bab ? <tr>
				<th scope="row" className={"hl" + ((race || armorprof || weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText) ? "" : " sw")}>Base Attack Bonus</th>
				<td className={(race || armorprof || weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText) ? "" : "se"}>+{bab}</td>
			</tr> : ""}
			{race ? <tr>
				<th scope="row" className={"hl" + ((armorprof || weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText) ? "" : " sw")}>Race</th>
				<td className={(armorprof || weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText) ? "" : "se"}>{race}</td>
			</tr> : ""}
			{armorprof ? <tr>
				<th scope="row" className={"hl" + ((weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText) ? "" : " sw")}>Armor Proficiency</th>
				<td className={(weaponprof || weaponprofText || feats || featText || spells || skills || languages || special || deity || deityText) ? "" : "se"}>{armorprof}</td>
			</tr> : ""}
			{(weaponprofText || weaponprof) ? <tr>
				<th scope="row" className={"hl" + ((feats || featText || spells || skills || languages || special || deity || deityText) ? "" : " sw")}>Weapon Proficiency</th>
				<td className={(feats || featText || spells || skills || languages || special || deity || deityText) ? "" : "se"}>{
					weaponprofText
					|| <Link to={"/eq-weapon/" + convertTextToLink(weaponprof!)}>{weaponprof}</Link>
				}</td>
			</tr> : ""}
			{(feats || featText) ? <tr>
				<th scope="row" className={"hl" + ((spells || skills || languages || special || deity || deityText) ? "" : " sw")}>Feats</th>
				<td className={(spells || skills || languages || special || deity || deityText) ? "" : "se"}>{featText || feats!.split(",").map((f, i) => {
					const [feat, ex] = f.split("|");
					const extra = ex ? (" " + ex.replaceAll("&#91&", "[").replaceAll("&#93&", "]")) : "";
					return (
						<F key={`${id}-feats-${feat}-${extra}-${i}`}>{
							i ? ", " : ""
						}<Link to={"/feat/" + convertTextToLink(feat)}>{getCleanText(feat)}</Link>{extra}</F>
					);
				})}</td>
			</tr> : ""}
			{skills ? <tr>
				<th scope="row" className={"hl" + ((spells || languages || special || deity || deityText) ? "" : " sw")}>Skills</th>
				<td className={(languages || special || deity || deityText || spells) ? "" : "se"}>{skills}</td>
			</tr> : ""}
			{spells ? <tr>
				<th scope="row" className={"hl" + ((languages || special || deity || deityText) ? "" : " sw")}>Spellcasting Ability</th>
				<td className={(languages || special || deity || deityText) ? "" : "se"}>{spells}</td>
			</tr> : ""}
			{deity ? <tr>
				<th scope="row" className={"hl" + ((languages || special) ? "" : " sw")}>Must Worship</th>
				<td className={(languages || special) ? "" : "se"}><Link to={"/faith/" + convertTextToLink(deity)}>{deity}</Link></td>
			</tr> : (
				deityText ? <tr>
					<th scope="row" className={"hl" + ((languages || special) ? "" : " sw")}>Religion</th>
					<td className={(languages || special) ? "" : "se"}>{deityText}</td>
				</tr> : ""
			)}
			{languages ? <tr>
				<th scope="row" className={"hl" + (special ? "" : " sw")}>Languages</th>
				<td className={special ? "" : "se"}>{languages}</td>
			</tr> : ""}
			{special ? <tr>
				<th scope="row" className="hl sw">Other</th>
				<td className="se">{special}</td>
			</tr> : ""}
			{hd ? <tr>
				<th scope="row" className={noAlign ? "nw" : ""}>Hit Die</th>
				<td colSpan={2} className={noAlign ? "ne" : ""}>d{hd}</td>
			</tr> : ""}
			{parent ? <tr>
				<th scope="row">Parent Class(es)</th>
				<td colSpan={2}>{parent}</td>
			</tr> : ""}
			{wealth ? <tr>
				<th scope="row">Starting Wealth</th>
				<td colSpan={2}>{
					wealth
				}d6 &times; 10 gp (average {
					Math.floor(Number(wealth) * 10 * 7 / 2)
				} gp)</td>
			</tr> : ""}
			{skp ? <tr>
				<th scope="row">Skill Points per Level</th>
				<td colSpan={2}>{skp} + Int modifier</td>
			</tr> : ""}
			{allClassSkills.length ? <>
				<tr>
					<th scope="row" rowSpan={
						allClassSkills.length + (skillNote ? 1 : 0)
					} className="sw">Class Skills</th>
					<td>{allClassSkills[0][1].map((skill, i) => {
						return (
							<F key={`${id}-skillrow-x-${allClassSkills[0][0]}-${i}`}>{
								i ? ", " : ""
							}<Link to={"/skill/" + convertTextToLink(skill)}>{getCleanText(skill)}</Link></F>
						);
					})}</td>
					<td>{allClassSkills[0][0]}</td>
				</tr>
				{allClassSkills.slice(1).map((skillPair, j) => {
					const [stat, skills] = skillPair;
					return (
						<tr key={`${id}-skillrow-${j}`}>
							<td>{skills.map((skill, i) => (
								<F key={`${id}-skillrow-${j}-${stat}-${i}`}>{
									i ? ", " : ""
								}<Link to={"/skill/" + convertTextToLink(skill)}>{getCleanText(skill)}</Link></F>
							))}</td>
							<td className={
								(skillNote || j !== allClassSkills.length - 2) ? undefined : "se"
							}>{stat}</td>
						</tr>
					);
				})}
			</> : ""}
			{ skillNote ? <tr><td colSpan={2} className="se">{skillNote}</td></tr> : "" }
		</tbody></table>
	);
}

export default ClassBlock;
