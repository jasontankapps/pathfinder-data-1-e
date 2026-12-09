import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Burn a small model of a building, and meditate on the smoke."} basicBenefit={"Gain a +4 profane bonus on saving throws against fire effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/augury› 2/day",boon2:"‹spell/volcanic storm› 2/day",boon3:"‹spell/major curse› 2/day"}}} type="oni_daimyo" />;
};

export default Info;
