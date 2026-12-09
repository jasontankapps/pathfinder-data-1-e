import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Study those presently or recently around you and envision using your life force to rip through their pathetic flesh."} basicBenefit={"Gain a +4 profane bonus on saving throws against force effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/detect thoughts› 2/day",boon2:"‹spell/mind probe› 2/day",boon3:"‹spell/dream scan› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
