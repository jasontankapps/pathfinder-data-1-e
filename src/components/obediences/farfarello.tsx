import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Contemplate the terror an army of your lord's spirits might wreak while reclining atop a grave."} basicBenefit={"Gain a +4 profane bonus on saving throws against death effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/fog cloud› 2/day",icons1:["magic"],boon2:"‹spell/solid fog› 2/day",icons2:["magic"],boon3:"‹spell/acid fog› 2/day",icons3:["magic"]}}} type="malebranche" />;
};

export default Info;
