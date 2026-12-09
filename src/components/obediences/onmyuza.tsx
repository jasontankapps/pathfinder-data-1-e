import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Lightly trace the lines of your tattoos with the tip of a needle dipped in sake."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that cause the confused, exhausted, or fatigued condition."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/unnatural lust› 2/day",boon2:"‹spell/spite› 2/day",boon3:"‹spell/mass suggestion› 2/day"}}} type="oni_daimyo" />;
};

export default Info;
