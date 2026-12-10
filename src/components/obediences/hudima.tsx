import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Spread slander and lies about a member of your family to anyone who will listen."} basicBenefit={"Gain a +4 profane bonus on saving throws against compulsions."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/mirror image› 2/day",icons1:["magic"],boon2:"‹spell/glibness› 2/day",icons2:["magic"],boon3:"‹spell/twin form› 2/day",icons3:["magic"]}}} type="rakshasa_immortal" />;
};

export default Info;
