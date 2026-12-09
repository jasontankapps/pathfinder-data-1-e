import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={129} basicObedience={"Study texts on the tactics of war, particularly those involving the use of powerful magic."} basicBenefit={"Gain a +1 profane bonus to your Armor Class."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/aid› 2/day",boon2:"‹spell/curse terrain› 2/day",boon3:"‹spell/greater heroism› 2/day"}}} type="qlippoth_lord" />;
};

export default Info;
