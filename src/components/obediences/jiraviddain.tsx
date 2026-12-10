import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Pray on the frailty of flesh while you cut yourself."} basicBenefit={"Gain a +4 profane bonus on saves against disease."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/death knell› 1/day",icons1:["magic"],boon2:"‹spell/heal› 1/day",icons2:["magic"],boon3:"‹spell/symbol of vulnerability› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
