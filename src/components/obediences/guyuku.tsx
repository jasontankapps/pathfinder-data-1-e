import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Perform a tea ceremony on the shore of an ocean or while blindfolded."} basicBenefit={"Gain a +4 profane bonus on saving throws against water-based effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/slipstream› 2/day",boon2:"‹spell/control water› 2/day",boon3:"‹spell/heroes' feast› 2/day"}}} type="oni_daimyo" />;
};

export default Info;
