import { IonAccordion, IonIcon, IonItem, IonLabel } from '@ionic/react';
import { informationCircleOutline } from 'ionicons/icons';
import { ReactNode, useContext } from 'react';
import { IconType } from './getIcon';
import { IdContext, TitleContext } from './contexts';
import convertLinks, { convertTextToLink } from './convertLinks';
import AccordionGroup from './AccordionGroup';
import Link from './Link';
import Ability from './Ability';
import Pair from './AbPair';
import Icons from './Icons';
import Markdown from './Markdown';
import './obediences/obedience.css';

const convertLinksAndNewlines = (input: string) => {
	return convertLinks(input).split("~~~").join("\n\n");
}

interface SourceObject {
	source?: string
	sourcePage?: string | number
}
export interface Boons extends SourceObject {
	boon1: string
	icons1?: IconType[]
	boon2: string
	icons2?: IconType[]
	// The third sentinel boon has a chance of being a React element
	boon3: string | ReactNode
	icons3?: IconType[]
}
interface Simple extends SourceObject {
	simple: Boons
	exalted?: never
	evangelist?: never
	sentinel?: never
}
export interface Full extends SourceObject {
	exalted: Boons
	evangelist: Boons
	sentinel: Boons
	simple?: never
}
interface TrioProps extends Full {
	id: string
}
interface BoonContentProps extends Boons {
	id: string
}
interface SingleProps extends BoonContentProps {
	title: string
}
interface Info {
	title: string
	content: string
}
type Types = "oni_daimyo" | "infernal_duke" | "sahkil_tormentor" | "kyton_demagogue" | "rakshasa_immortal" | "qlippoth_lord" | "asura_rana" | "daemon_harbinger" | "nascent_demon_lord" | "malebranche";

interface ObedienceProps {
	source: string
	type?: Types
	sourcePage: string | number
	basicObedience: string
	basicBenefit: string
	benefitIcons: IconType[]
	fey?: Simple
	celestial?: Simple
	deific?: Full
	monitor?: Simple
	fiendish?: Full | Simple
	demonic?: Simple
	info?: Info
}

const BoonContent = (props: BoonContentProps) => {
	const {boon1, boon2, boon3, icons1, icons2, icons3, id: bId} = props;
	const id = useContext(IdContext) + "-Obediences-" + bId + "-";
	return (
		<div slot="content">
			<div className="boonHeader">First Boon</div>
			<div className="boon">
				{icons1 ? <Icons id={id+"icon-1"} wrapper="postfixIcon" list={icons1} /> : ""}
				<Markdown>{convertLinksAndNewlines(boon1)}</Markdown>
			</div>
			<div className="boonHeader">Second Boon</div>
			<div className="boon">
				{icons2 ? <Icons id={id+"icon-2"} wrapper="postfixIcon" list={icons2} /> : ""}
				<Markdown>{convertLinksAndNewlines(boon2)}</Markdown>
			</div>
			<div className="boonHeader">Third Boon</div>
			<div className="boon">
				{icons3 ? <Icons id={id+"icon-3"} wrapper="postfixIcon" list={icons3} /> : ""}
				{
					// The third sentinel boon has a chance of being a React element
					(typeof boon3 === "string")
						? <Markdown>{convertLinksAndNewlines(boon3)}</Markdown>
						: boon3
				}
			</div>
		</div>
	);
};

const Trio = (props: TrioProps) => {
	const {id, exalted, evangelist, sentinel} = props;
	return (
		<AccordionGroup id={id + "-triple-boon"}>
			<IonAccordion value="exalted">
				<IonItem slot="header" color="light" className="endAlign">
					<IonLabel>Exalted Boons</IonLabel>
				</IonItem>
				<BoonContent {...exalted} id="exalted" />
			</IonAccordion>
			<IonAccordion value="evangelist">
				<IonItem slot="header" color="light" className="endAlign">
					<IonLabel>Evangelist Boons</IonLabel>
				</IonItem>
				<BoonContent {...evangelist} id="evangelist" />
			</IonAccordion>
			<IonAccordion value="sentinel">
				<IonItem slot="header" color="light" className="endAlign">
					<IonLabel>Sentinel Boons</IonLabel>
				</IonItem>
				<BoonContent {...sentinel} id="sentinel" />
			</IonAccordion>
		</AccordionGroup>
	);
};

const Single = (props: SingleProps) => {
	const {id, title, ...etc} = props;
	return (
		<AccordionGroup id={id + "-singular-boon"}>
			<IonAccordion value="exalted">
				<IonItem slot="header" color="light" className="endAlign">
					<IonLabel>{title}</IonLabel>
				</IonItem>
				<BoonContent {...etc} id={id + "-singular"} />
			</IonAccordion>
		</AccordionGroup>
	);
};

const BaseType = ({title, content}: {title: string, content: ReactNode}) => {
	return (
		<AccordionGroup id={"base-type-" + title}>
			<IonAccordion value={"type-"+title}>
				<IonItem color="light" slot="header" className="endAlign">
					<IonLabel color="tertiary">{title}</IonLabel>
					<IonIcon icon={informationCircleOutline} slot="start" color="tertiary" />
				</IonItem>
				<div slot="content">
					{content}
				</div>
			</IonAccordion>
		</AccordionGroup>
	);
};

const Type = ({type}: {type: Types}) => {
	switch(type) {
		case "oni_daimyo":
			return <BaseType title="Oni Daimyo" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 127</Link></p>
				<p>The most powerful <Link to="/family/oni">oni</Link>, the oni daimyo, hold their domains in isolated regions of the Material Plane. While they have transcended their lesser incarnations to become something close to demigods in stature, they do not flaunt their power and prefer to dwell in remote corners of the massive land of Tian Xia.</p>
				<p>Oni daimyo are always evil in alignment but can be chaotic, lawful, or neutral. They range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by fiendish demigods, manifesting as spell-like abilities usable twice per day each.</p>
			</>} />;
		case "infernal_duke":
			return <BaseType title="Infernal Dukes" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 116</Link></p>
				<p>The Lords of Hell, the Dukes of Perdition, and the Princes of Damnation are all names for the infamous nobility of the Pit: the elite caste of devilkind known as the infernal dukes.</p>
				<p>All infernal dukes are lawful evil and range in power from CR 26 to CR 27. The boons they grant are less complex than those granted by archdevils, manifesting as spell-like abilities usable once per day each.</p>
			</>} />;
		case "sahkil_tormentor":
			return <BaseType title="Sahkil Tormenters" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 133</Link></p>
				<p><Link to="/family/sahkil">Sahkil</Link> tormentors hold dominion over mortal fears and suffering. All are chaotic evil and range in power from CR 21 to CR 25. Their boons are less complex than those of other demigods, manifesting as spell-like abilities usable twice per day each.</p>
			</>} />;
		case "kyton_demagogue":
			return <BaseType title="Kyton Demagogues" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 121</Link></p>
				<p>The principals of the <Link to="/family/kyton">kyton</Link> race number among the planes' most audacious explorers, artistes, and scientists. Constrained by neither morals nor taboos, kyton demagogues pursue perfection in myriad profane fields. Lost limbs and lives mean little to the kyton demagogue - only the next boundary to shatter and the promise of what could be. The kyton demagogues are legion, but nine of those best known to Golarion's cultic scholars are presented here.</p>
				<p>Kyton demagogues are far less likely than other fiendish demigods to flaunt their power. All kyton demagogues are lawful evil and range in power from CR 26 to CR 30. The boons they grant are less complex than those granted by other fiendish demigods, manifesting as spell-like abilities each usable once per day.</p>
			</>} />;
		case "rakshasa_immortal":
			return <BaseType title="Rakshasa Immortals" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 131</Link></p>
				<p>Once in a great while, a <Link to="/monster/rakshasa">rakshasa</Link> achieves a purity of evil that allows it to break free from the cycle of death and reincarnation and transcend its own mortality. The power of such rakshasas approaches that of the gods they think they are.</p>
				<p>The rakshasa immortals do not present themselves as having traditional areas of concern, for each of these immortals is concerned primarily with its own glory and power. And while each rakshasa immortal has its own unique appearance and personality, they have little interest in diversification among their faithful. All rakshasa immortals are lawful evil and range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by other fiendish demigods, manifesting as spell-like abilities usable twice per day each.</p>
			</>} />;
		case "qlippoth_lord":
			return <BaseType title="Qlippoth Lords" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 129</Link></p>
				<p>Qlippoth lords are always chaotic evil and range in power from CR 21 to CR 25. It's quite likely that more powerful creatures akin to demigods in stature may still exist in the deepest parts of the Abyss, but such qlippoth demigods remain theoretical for now, and they do not maintain active cults on mortal worlds. The boons qlippoth lords grant are less complex than those granted by fiendish demigods, manifesting as spell-like abilities usable twice per day each.</p>
			</>} />;
		case "asura_rana":
			return <BaseType title="Asura Ranas" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 111</Link></p>
				<p>Over time, the mightiest of the asuras complete enough cycles of reincarnation and build upon the atrocities committed over multiple lives to incarnate into the most powerful of their kind: the asura ranas.</p>
				<p>Asura ranas are lawful evil demigods that range in power from CR 26 to CR 30. Each asura rana detailed below is given an obedience, but the boons they grant are less complex than those granted by archdevils, manifesting as spell-like abilities usable once per day each.</p>
			</>} />;
		case "daemon_harbinger":
			return <BaseType title="Daemon Harbingers" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 115</Link></p>
				<p>Abaddon's unique <Link to="/family/daemon">daemons</Link> take on a host of titles, customized to their methods and vanity. These harbingers enjoy sweeping influence among daemons as favored advisors, and they work to cultivate their own cults on Abaddon and beyond.</p>
				<p>Daemon harbingers are neutral evil demigods that range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by the Horsemen themselves, manifesting as spell-like abilities usable twice per day each.</p>
			</>} />;
		case "nascent_demon_lord":
			return <BaseType title="Nascent Demon Lords" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 125</Link></p>
				<p>With very few exceptions, a demon lord is never born fully formed. Instead, each must build power and resources during an extended period of transformation. Demons in this transitional stage are known as nascent demon lords.</p>
				<p>At any one time, there exist hundreds - if not thousands - of nascent demon lords in the Abyss. All nascent demon lords are chaotic evil and range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by demon lords, manifesting as spell-like abilities usable twice per day each.</p>
			</>} />;
		case "malebranche":
			return <BaseType title="Malebranche" content={<>
				<p><strong>Sources</strong> <Link to="/source/book_of_the_damned">Book of the Damned pg. 123</Link></p>
				<p>Malebranche are horned devils transformed so as to conquer a mortal world in Hell's name. Many malebranche exist in Hell's ranks, and they occupy a tier of power just below infernal dukes. All malebranche are lawful evil and range in power from CR 21 to CR 25. The boons they grant are less complex than those granted by archdevils, manifesting as spell-like abilities usable twice per day each.</p>
			</>} />;
	}
	return <p>ERROR</p>;
};

export const Obediences = (props: ObedienceProps) => {
	const {
		basicObedience, basicBenefit, source, sourcePage,
		benefitIcons, type, fey, celestial, deific, monitor,
		fiendish, demonic, info
	} = props;
	const deity = useContext(TitleContext);
	return (<>
		<p>A number of feats exist that offer benefits to worshippers of a deity. These vary from faith to faith.</p>
		<div className="constrained">
			<AccordionGroup id="obedience-benefits">
				<IonAccordion value="basic">
					<IonItem color="light" slot="header">
						<IonLabel color="tertiary">Basic Obedience</IonLabel>
					</IonItem>
					<div slot="content">
						<p><strong>Sources</strong> <Link to={"/source/" + convertTextToLink(source)}>{source} pg. {sourcePage}</Link></p>
						<Ability id="basic-obedience" icon={benefitIcons}>
							<Pair title="Obedience"><Markdown>{convertLinksAndNewlines(basicObedience)}</Markdown></Pair>
							<Pair title="Benefit"><Markdown>{convertLinksAndNewlines(basicBenefit)}</Markdown></Pair>
						</Ability>
					</div>
				</IonAccordion>
			</AccordionGroup>
			{fey ? (<>
				{fey.source ? (
					<p><strong>Sources</strong> <Link to={
						"/source/" + convertTextToLink(fey.source)
					}>{fey.source} pg. {fey.sourcePage}</Link></p>
				) : ""}
				<p>{deity} offers boons through the <Link to="/feat/fey_obedience">Fey Obedience</Link> feat and the <Link to="/pclass/feysworn">Feysworn</Link> prestige class.</p>
				<Single {...fey.simple} title="Boons" id="fey" />
			</>) : ""}
			{celestial ? (<>
				{celestial.source ? (
					<p><strong>Sources</strong> <Link to={
						"/source/" + convertTextToLink(celestial.source)
					}>{celestial.source} pg. {celestial.sourcePage}</Link></p>
				) : ""}
				<p>{deity} offers boons through the <Link to="/feat/celestial_obedience">Celestial Obedience</Link> feat and the <Link to="/pclass/mystery_cultist">Mystery Cultist</Link> prestige class.</p>
				<Single {...celestial.simple} title="Boons" id="celestial" />
			</>) : ""}
			{deific ? (<>
				{deific.source ? (
					<p><strong>Sources</strong> <Link to={
						"/source/" + convertTextToLink(deific.source)
					}>{deific.source} pg. {deific.sourcePage}</Link></p>
				) : ""}
				<p>{deity}{celestial ? " also" : ""} offers boons through the <Link to="/feat/deific_obedience">Deific Obedience</Link> feat and the <Link to="/pclass/exalted">Exalted</Link>, <Link to="/pclass/evangelist">Evangelist</Link>, and <Link to="/pclass/sentinel">Sentinel</Link> prestige classes.</p>
				<Trio {...deific} id="deific" />
			</>) : ""}
			{monitor ? (<>
				{monitor.source ? (
					<p><strong>Sources</strong> <Link to={
						"/source/" + convertTextToLink(monitor.source)
					}>{monitor.source} pg. {monitor.sourcePage}</Link></p>
				) : ""}
				<p>{deity}{deific ? " also" : ""} offers boons through the <Link to="/feat/monitor_obedience">Monitor Obedience</Link> feat and the <Link to="/pclass/proctor">Proctor</Link> prestige class.</p>
				<Single {...monitor.simple} title="Boons" id="monitor" />
			</>) : ""}
			{fiendish ? (<>
				{fiendish.source ? (
					<p><strong>Sources</strong> <Link to={
						"/source/" + convertTextToLink(fiendish.source)
					}>{fiendish.source} pg. {fiendish.sourcePage}</Link></p>
				) : ""}
				<p>{deity}{deific ? " also" : ""} offers {fiendish.simple ? "a limited amount of " : ""}boons through the <Link to="/feat/fiendish_obedience">Fiendish Obedience</Link> feat{fiendish.simple ? "" : " and its associated prestige classes"}.</p>
				{fiendish.simple ? <Single {...fiendish.simple} title="Simple Boons" id="fiendish1" /> : <Trio {...fiendish} id="fiendish3" />}
			</>) : ""}
			{demonic ? (<>
				{demonic.source ? (
					<p><strong>Sources</strong> <Link to={
						"/source/" + convertTextToLink(demonic.source)
					}>{demonic.source} pg. {demonic.sourcePage}</Link></p>
				) : ""}
				<p>{deity}{(deific || fiendish) ? " additionally" : ""} offers boons through the <Link to="/feat/demonic_obedience">Demonic Obedience</Link> feat and the <Link to="/pclass/demoniac">Demoniac</Link> prestige class.</p>
				<Single {...demonic.simple} title="Boons" id="demonic" />
			</>) : ""}
			{type ? <Type type={type} /> : ""}
			{info ? (
				<AccordionGroup id="deity-info">
					<IonAccordion value="basic">
						<IonItem color="light" slot="header">
							<IonLabel color="tertiary">{info.title}</IonLabel>
						</IonItem>
						<div slot="content">
							<Markdown>{info.content}</Markdown>
						</div>
					</IonAccordion>
				</AccordionGroup>
			) : ""}
		</div>
	</>);
};

export default Obediences;
