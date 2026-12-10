import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Light a scented torch and meditate on its smoke."} basicBenefit={"Gain a +4 profane bonus on saves against fire effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/scorching ray› 2/day",icons1:["magic"],boon2:"‹spell/fire shield› 2/day",icons2:["magic"],boon3:"‹spell/sirocco› 2/day",icons3:["magic"]}}} type="rakshasa_immortal" />;
};

export default Info;
