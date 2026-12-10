import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Draft plans for a complex ambush or trap using blood as ink."} basicBenefit={"Gain a +2 profane bonus on Initiative checks."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/find traps› 2/day",icons1:["magic"],boon2:"‹spell/greater invisibility› 2/day",icons2:["magic"],boon3:"‹spell/blade barrier› 2/day",icons3:["magic"]}}} type="oni_daimyo" />;
};

export default Info;
