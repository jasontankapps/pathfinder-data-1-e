import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Spew blasphemies against a random good-aligned god and curse the names of all those you know who worship that deity."} basicBenefit={"Gain a +4 profane bonus on saving throws against language-dependent effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/hideous laughter› 2/day",boon2:"‹spell/unholy blight› 2/day",boon3:"‹spell/foster hatred› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
