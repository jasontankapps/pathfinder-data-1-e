import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Practice martial art stances and routines."} basicBenefit={"Gain a +4 profane bonus to CMD."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/bear's endurance› 2/day",icons1:["magic"],boon2:"‹spell/divine power› 2/day",icons2:["magic"],boon3:"‹spell/transformation› 2/day",icons3:["magic"]}}} type="oni_daimyo" />;
};

export default Info;
