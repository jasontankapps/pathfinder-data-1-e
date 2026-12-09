import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Convince someone to perform a humiliating act."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Bluff› checks."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/detect thoughts› 2/day",boon2:"‹spell/mindwipe› 2/day",boon3:"‹spell/mass suggestion› 2/day"}}} type="sahkil_tormentor" />;
};

export default Info;
