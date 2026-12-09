import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Stalk a child and make him witness or endure a horrifically brutal event. Promise him that you will return, and then release him with that haunting thought."} basicBenefit={"Gain a +2 profane bonus on Charisma-based skill checks."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/unnatural lust› 2/day",boon2:"‹spell/modify memory› 2/day",boon3:"‹spell/veil› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
