import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Obsess on revenge against one who wronged you."} basicBenefit={"Gain a +2 profane bonus on ‹skill/Bluff› and ‹skill/Stealth› checks."} benefitIcons={["boost","def"]} fiendish={{simple:{boon1:"‹spell/summon monster VI› 2/day",icons1:["magic"],boon2:"‹spell/phantasmal killer› 2/day",icons2:["magic"],boon3:"‹spell/mislead› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;
