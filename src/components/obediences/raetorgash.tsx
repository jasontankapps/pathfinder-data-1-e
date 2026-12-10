import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Spend an hour cleaning and considering your collection of skulls."} basicBenefit={"Gain a +4 profane bonus on saving throws to resist energy drain and negative energy effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/vampiric touch› 1/day",icons1:["magic"],boon2:"‹spell/destruction› 1/day",icons2:["magic"],boon3:"‹spell/energy drain› 1/day",icons3:["magic"]}}} type="kyton_demagogue" />;
};

export default Info;
