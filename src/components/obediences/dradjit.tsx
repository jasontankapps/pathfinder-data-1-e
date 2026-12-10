import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Pierce your skin with a sharpened dragon's tooth and bask in the power that the pain brings you."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that deal piercing damage."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/spiritual weapon› 2/day",icons1:["magic"],boon2:"‹feat/extended› ‹spell/greater magic fang› 2/day",icons2:["magic"],boon3:"‹spell/form of the dragon I› 2/day",icons3:["magic"]}}} type="rakshasa_immortal" />;
};

export default Info;
