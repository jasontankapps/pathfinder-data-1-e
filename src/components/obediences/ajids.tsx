import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Mutilate the corpse of a defeated enemy."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that cause fatigue or exhaustion."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/blood armor› 2/day",boon2:"‹spell/hunger for flesh› 2/day",boon3:"‹spell/decapitate› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
