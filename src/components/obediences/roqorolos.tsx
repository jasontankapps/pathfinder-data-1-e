import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Consume at least a pint of brackish water."} basicBenefit={"Gain a +4 profane bonus on saving throws against water-based effects and effects that cause suffocation or drowning."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/slipstream› 2/day",icons1:["magic"],boon2:"‹spell/ride the waves› 2/day",icons2:["magic"],boon3:"‹spell/fluid form› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
