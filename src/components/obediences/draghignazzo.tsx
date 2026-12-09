import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Lie prostrate in an area with the most bustling activity you can find."} basicBenefit={"Gain a +4 profane bonus on saving throws against magical sleep effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/hold person› 2/day",boon2:"‹spell/summon monster IV› 2/day",boon3:"‹spell/disintegrate› 2/day"}}} type="malebranche" />;
};

export default Info;
