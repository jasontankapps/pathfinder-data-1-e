import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={129} basicObedience={"Drink fouled water, and maintain yourself on the edge of regurgitation for an hour."} basicBenefit={"Gain a +4 profane bonus on saving throws against poison effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/disfiguring touch› 2/day",boon2:"‹spell/poison› 2/day",boon3:"‹spell/greater contagion› 2/day"}}} type="qlippoth_lord" />;
};

export default Info;
