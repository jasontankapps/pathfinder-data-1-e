import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Steal something of sentimental value, burn it, and place the ashes where the owner will find them."} basicBenefit={"Gain a +4 profane bonus on saving throws against fire effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/fireball› 1/day",icons1:["magic"],boon2:"‹spell/delayed blast fireball› 1/day",icons2:["magic"],boon3:"‹spell/meteor swarm› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
