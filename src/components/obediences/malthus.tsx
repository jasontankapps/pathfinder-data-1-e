import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Shoot or throw 26 flaming projectiles into the sky."} basicBenefit={"Gain a +4 profane bonus on Reflex saving throws to avoid physical dangers."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/flame arrow› 1/day",icons1:["magic"],boon2:"‹spell/rampart› 1/day",icons2:["magic"],boon3:"‹spell/wall of suppression› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
