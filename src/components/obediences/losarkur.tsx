import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Hand-feed raw meat to a beast, and rub the ensuing blood around your eyes like kohl."} basicBenefit={"Gain a +4 profane bonus on saving throws against fear effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/beast shape I› 1/day",icons1:["magic"],boon2:"‹spell/summon monster VII› 1/day",icons2:["magic"],boon3:"‹spell/dominate monster› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
