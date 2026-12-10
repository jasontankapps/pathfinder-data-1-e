import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Bury a key in the earth, and meditate over the site before retrieving the key."} basicBenefit={"Gain a +4 profane bonus on saves against earth effects and being knocked prone."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/knock› 2/day",icons1:["magic"],boon2:"‹spell/malfunction› 2/day",icons2:["magic"],boon3:"‹spell/move earth› 2/day",icons3:["magic"]}}} type="oni_daimyo" />;
};

export default Info;
