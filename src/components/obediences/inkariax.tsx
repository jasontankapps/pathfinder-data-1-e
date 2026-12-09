import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Inventory your collection of hoarded knickknacks, reciting your unique name for each item as you do."} basicBenefit={"Gain a +4 profane bonus on saving throws to resist effects that would petrify or paralyze you."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/sleet storm› 1/day",boon2:"‹spell/sequester› 1/day",boon3:"‹spell/microcosm› 1/day"}}} type="kyton_demagogue" />;
};

export default Info;
