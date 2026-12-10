import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Offer a sacrifice to a dead or non-existent god in the temple of a nonevil deity."} basicBenefit={"Gain a +4 profane bonus on saving throws against divine spells."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/death knell› 2/day",icons1:["magic"],boon2:"‹spell/phantasmal killer› 2/day",icons2:["magic"],boon3:"‹spell/mass suggestion› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
