import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"In a completely dark space, meditate on how you can shirk your duties to focus on your wants, or how you can intimidate another person to do something for you."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Intimidate› checks."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/bull's strength› 2/day",icons1:["magic"],boon2:"‹spell/confusion› 2/day",icons2:["magic"],boon3:"‹spell/move earth› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;
