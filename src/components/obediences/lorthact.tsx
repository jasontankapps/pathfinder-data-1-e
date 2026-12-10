import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Work on a never-ending compendium of promises of pain to your enemies."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Knowledge› and ‹skill/Spellcraft› checks."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/secret page› 1/day",icons1:["magic"],boon2:"‹spell/vision› 1/day",icons2:["magic"],boon3:"‹spell/astral projection› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
