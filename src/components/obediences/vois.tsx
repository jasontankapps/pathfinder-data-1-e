import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Swallow a toad whole, and bask in the croaking sounds it makes in your throat while it travels to your stomach."} basicBenefit={"Gain a +4 profane bonus on saving throws against sonic effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/stinking cloud› 1/day",icons1:["magic"],boon2:"‹spell/resonating word› 1/day",icons2:["magic"],boon3:"‹spell/shambler› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
