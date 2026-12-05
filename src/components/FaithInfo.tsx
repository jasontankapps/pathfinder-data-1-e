import { FC, useContext, ReactNode, Fragment as F } from 'react';
import { IdContext } from './contexts';
import { convertTextToLink } from './convertLinks';
import Link from './Link';

type Pantheon = "core" | "tian" | "aeon" | "devil" | "ascended" | "asura" | "azlanti" | "daemon" | "dead" | "osirion" | "demon" | "nDemon" | "dwarf" | "eldest" | "elemental" | "elf" | "empyreal" | "giant" | "gnome" | "godclaw" | "goblin" | "old" | "halfling" | "horsemen" | "iblydan" | "dukes" | "kobold" | "kyton" | "malebranche" | "oni" | "orc" | "outer" | "inevitable" | "protean" | "psychopomp" | "qlip" | "queens" | "rakshasa" | "sahkil" | "sandpoint" | "scale" | "taldan" | "vudrani" | "other";

interface BaseProps {
	pan: Pantheon
	otherPan?: Pantheon[]
	aoc: ReactNode
	realm?: ReactNode
	ally?: string[]
	rel?: ReactNode
	enemy?: string[]
	minions?: ReactNode
	herald?: ReactNode
	temple?: ReactNode
	days?: ReactNode
	symbol?: ReactNode
	animal?: ReactNode
	color?: ReactNode
	cow?: ReactNode
	nat?: ReactNode
}

type FaithInfoProps = BaseProps;

const getPantheon = (pantheon: Pantheon) => {
	switch (pantheon) {
		case "core":
			return "Core Deities";
		case "tian":
			return "Deities of Tian Xia";
		case "aeon":
			return "Aeon";
		case "devil":
			return "Archdevils";
		case "ascended":
			return "Ascended Pantheon";
		case "asura":
			return "Asura Ranas";
		case "azlanti":
			return "Azlanti Pantheon";
		case "daemon":
			return "Daemon Harbingers";
		case "dead":
			return "Dead Deities";
		case "osirion":
			return "Deities of Ancient Osirion";
		case "demon":
			return "Demon Lords";
		case "nDemon":
			return "Nascent Demon Lords";
		case "dwarf":
			return "Dwarven Deities";
		case "eldest":
			return <Link to="/rule/the_eldest">The Eldest</Link>;
		case "elemental":
			return "Elemental Lords";
		case "elf":
			return "Elven Deities";
		case "empyreal":
			return "Empyreal Lords";
		case "giant":
			return "Giant Deities";
		case "gnome":
			return "Gnomish Deities";
		case "godclaw":
			return "The Godclaw";
		case "goblin":
			return "Goblin Hero-Gods";
		case "old":
			return "Great Old Ones";
		case "halfling":
			return "Halfling Deities";
		case "horsemen":
			return "Horsemen";
		case "iblydan":
			return "Iblydan Hero-Gods";
		case "dukes":
			return "Infernal Dukes";
		case "kobold":
			return "Kobold Deities";
		case "kyton":
			return "Kyton Demagogues";
		case "malebranche":
			return "Malebranche";
		case "oni":
			return "Oni Daimyo";
		case "orc":
			return "Orc Deities";
		case "outer":
			return "Outer Gods";
		case "inevitable":
			return "Primal Inevitable";
		case "protean":
			return "Protean Lord";
		case "psychopomp":
			return "Psychopomp Usher";
		case "qlip":
			return "Qlippoth Lords";
		case "queens":
			return "Queens of the Night";
		case "rakshasa":
			return "Rakshasa Immortals";
		case "sahkil":
			return "Sahkil Tormentors";
		case "sandpoint":
			return "Sandpoint Pantheon";
		case "scale":
			return "Scalefolk Deities";
		case "taldan":
			return "Taldan Pantheon";
		case "vudrani":
			return "Vudrani Pantheon";
		case "other":
			return "Other Deities/Faiths";
	}
	return `ERROR (${pantheon})`;
};

const faithLinks = (gods: string[], incomingid: string) => (
	gods.map((god, i) => {
		const id = incomingid + "-faithlink-" + god;
		const link = convertTextToLink(god);
		return (<F key={id}>{i ? ", " : ""}<Link to={"/faith/" + link}>{god}</Link></F>);
	})
);

const FaithInfo: FC<FaithInfoProps> = (props) => {
	const {
		pan, otherPan, aoc, realm, ally, rel, enemy,
		minions, herald, temple, days, symbol,
		animal, color, cow, nat
	} = props;
	const cId = useContext(IdContext) + "infoblock";
	return (<>
		<div className="simpleStatblock hlBlock stripedAlternate constrained">
			<p><b>Pantheon</b> {getPantheon(pan)}</p>
			{ otherPan ? <p><b>Other Pantheons</b> {
				otherPan.map(
					(p, i) => <F key={cId + "-otherpan-" + p}>{i ? ", " : ""}{getPantheon(p)}</F>
				)
			}</p> : ""}
			{ aoc ? <p><b>Areas of Concern</b> {aoc}</p> : "" }
			{ realm ? <p><b>Realm</b> {realm}</p> : "" }
			{ ally ? <p><b>Allies</b> {faithLinks(ally, cId)}</p> : "" }
			{ rel ? <p><b>Relations</b> {rel}</p> : "" }
			{ enemy ? <p><b>Enemies</b> {faithLinks(enemy, cId)}</p> : "" }
			{ minions ? <p><b>Minions</b> {minions}</p> : "" }
			{ herald ? <p><b>Herald</b> {herald}</p> : "" }
			{ temple ? <p><b>Temples</b> {temple}</p> : "" }
			{ days ? <p><b>Holy/Unholy Days</b> {days}</p> : "" }
			{ symbol ? <p><b>Symbol</b> {symbol}</p> : "" }
			{ animal ? <p><b>Sacred Animal(s)</b> {animal}</p> : "" }
			{ color ? <p><b>Sacred Color(s)</b> {color}</p> : "" }
			{ cow ? <p><b>Centers of Worship</b> {cow}</p> : "" }
			{ nat ? <p><b>Nationality</b> {nat}</p> : "" }
		</div>
	</>);
};

export default FaithInfo;
