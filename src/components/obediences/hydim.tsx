import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Consume 13 pages from a sacred text."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that cause exhaustion, fatigue, hunger, or pain."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹feat/extended› ‹spell/feast of ashes› 1/day",icons1:["magic"],boon2:"‹spell/insanity› 1/day",icons2:["magic"],boon3:"‹spell/maze of madness and suffering› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
