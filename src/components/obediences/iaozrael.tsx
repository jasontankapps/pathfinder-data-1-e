import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Place a black stone over an open flame to heat it, all the while chanting war cries against all that is good."} basicBenefit={"Gain a +4 profane bonus on saves against compulsions."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/glibness› 1/day",icons1:["magic"],boon2:"‹spell/blasphemy› 1/day",icons2:["magic"],boon3:"‹spell/overwhelming presence› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
