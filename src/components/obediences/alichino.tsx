import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Tell a joke with a sadistic punch line involving abject violence or cruelty, and laugh maniacally at it until you're out of breath."} basicBenefit={"Gain a +4 bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/alter self› 2/day",boon2:"‹spell/confusion› 2/day",boon3:"‹spell/mass suggestion› 2/day"}}} type="malebranche" />;
};

export default Info;
